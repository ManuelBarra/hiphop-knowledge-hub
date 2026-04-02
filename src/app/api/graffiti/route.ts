import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'

// GET - List graffiti pieces
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const style = searchParams.get('style')
    const sort = searchParams.get('sort') || 'recent'
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where = style && style !== 'all' ? { style } : {}

    const orderBy = sort === 'popular'
      ? { likesCount: 'desc' as const }
      : { createdAt: 'desc' as const }

    const pieces = await prisma.graffitiPiece.findMany({
      where,
      orderBy,
      take: limit,
      skip: offset,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            progress: {
              select: {
                totalPoints: true,
              },
            },
          },
        },
        _count: {
          select: {
            likes: true,
            comments: true,
          },
        },
      },
    })

    // Get user's likes if authenticated
    const session = await auth()
    let userLikes: string[] = []

    if (session?.user?.id) {
      const likes = await prisma.graffitiLike.findMany({
        where: {
          userId: session.user.id,
          pieceId: { in: pieces.map(p => p.id) },
        },
        select: { pieceId: true },
      })
      userLikes = likes.map(l => l.pieceId)
    }

    // Calculate rank based on points
    const getRank = (points: number) => {
      if (points >= 5000) return 'Legend'
      if (points >= 2000) return 'King'
      if (points >= 500) return 'Writer'
      return 'Toy'
    }

    const formattedPieces = pieces.map(piece => ({
      id: piece.id,
      title: piece.title,
      thumbnail: piece.thumbnail || piece.imageData,
      style: piece.style,
      isHot: piece.isHot,
      likesCount: piece._count.likes,
      commentsCount: piece._count.comments,
      liked: userLikes.includes(piece.id),
      createdAt: piece.createdAt.toISOString(),
      artist: {
        id: piece.user.id,
        name: piece.user.name || 'Anonimo',
        rank: getRank(piece.user.progress?.totalPoints || 0),
      },
    }))

    const total = await prisma.graffitiPiece.count({ where })

    return NextResponse.json({
      pieces: formattedPieces,
      total,
      hasMore: offset + limit < total,
    })
  } catch (error) {
    console.error('Error fetching graffiti:', error)
    return NextResponse.json(
      { error: 'Error al cargar la galeria' },
      { status: 500 }
    )
  }
}

// POST - Create new graffiti piece
export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Debes iniciar sesion para guardar tu pieza' },
        { status: 401 }
      )
    }

    // Rate limiting - 5 uploads por minuto
    const identifier = getClientIdentifier(request, session.user.id)
    const rateLimitResult = await rateLimiters.graffitiUpload.check(`graffiti:${identifier}`)

    if (!rateLimitResult.success) {
      return rateLimitResponse(rateLimitResult)
    }

    const body = await request.json()
    const { title, imageData, thumbnail: clientThumbnail, style, challenge } = body

    if (!title || !imageData) {
      return NextResponse.json(
        { error: 'Titulo e imagen son requeridos' },
        { status: 400 }
      )
    }

    // Validate image data (should be base64)
    if (!imageData.startsWith('data:image/')) {
      return NextResponse.json(
        { error: 'Formato de imagen invalido' },
        { status: 400 }
      )
    }

    // Validate image size (max 5MB)
    const MAX_SIZE_MB = 5
    const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024
    const base64Data = imageData.split(',')[1] || ''
    const sizeInBytes = Math.ceil((base64Data.length * 3) / 4)

    if (sizeInBytes > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: `La imagen es demasiado grande. Maximo ${MAX_SIZE_MB}MB` },
        { status: 400 }
      )
    }

    // Usar el thumbnail comprimido generado en cliente (400px JPEG ~90% menor)
    // Si no viene del cliente, fallback a la imagen completa
    const thumbnail = (
      typeof clientThumbnail === 'string' && clientThumbnail.startsWith('data:image/')
    ) ? clientThumbnail : imageData

    // Create the piece
    const piece = await prisma.graffitiPiece.create({
      data: {
        userId: session.user.id,
        title,
        imageData,
        thumbnail,
        style: style || 'piece',
        challenge: challenge || null,
      },
    })

    // Award XP for creating a piece
    const XP_FOR_PIECE = 50

    const userProgress = await prisma.userProgress.update({
      where: { userId: session.user.id },
      data: {
        totalPoints: { increment: XP_FOR_PIECE },
        lastActivity: new Date(),
      },
      select: { id: true },
    })

    // Also update graffiti branch progress
    await prisma.branchProgress.upsert({
      where: {
        userProgressId_branchId: {
          userProgressId: userProgress.id,
          branchId: 'graffiti',
        },
      },
      update: {
        points: { increment: XP_FOR_PIECE },
      },
      create: {
        userProgressId: userProgress.id,
        branchId: 'graffiti',
        points: XP_FOR_PIECE,
      },
    })

    return NextResponse.json({
      success: true,
      piece: {
        id: piece.id,
        title: piece.title,
        style: piece.style,
      },
      xpEarned: XP_FOR_PIECE,
    })
  } catch (error) {
    console.error('Error creating graffiti:', error)
    return NextResponse.json(
      { error: 'Error al guardar la pieza' },
      { status: 500 }
    )
  }
}
