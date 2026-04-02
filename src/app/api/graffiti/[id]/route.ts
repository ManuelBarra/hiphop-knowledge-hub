import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { deleteGraffitiImage } from '@/lib/supabase-storage'

// GET - Get single graffiti piece with full image
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const piece = await prisma.graffitiPiece.findUnique({
      where: { id },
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
        comments: {
          orderBy: { createdAt: 'desc' },
          take: 50,
        },
        _count: {
          select: {
            likes: true,
            comments: true,
          },
        },
      },
    })

    if (!piece) {
      return NextResponse.json(
        { error: 'Pieza no encontrada' },
        { status: 404 }
      )
    }

    // Check if current user liked
    const session = await auth()
    let liked = false

    if (session?.user?.id) {
      const userLike = await prisma.graffitiLike.findUnique({
        where: {
          userId_pieceId: {
            userId: session.user.id,
            pieceId: id,
          },
        },
      })
      liked = !!userLike
    }

    const getRank = (points: number) => {
      if (points >= 5000) return 'Legend'
      if (points >= 2000) return 'King'
      if (points >= 500) return 'Writer'
      return 'Toy'
    }

    return NextResponse.json({
      id: piece.id,
      title: piece.title,
      imageUrl: piece.imageUrl,
      thumbnailUrl: piece.thumbnailUrl,
      style: piece.style,
      challenge: piece.challenge,
      isHot: piece.isHot,
      likesCount: piece._count.likes,
      commentsCount: piece._count.comments,
      liked,
      createdAt: piece.createdAt.toISOString(),
      artist: {
        id: piece.user.id,
        name: piece.user.name || 'Anonimo',
        rank: getRank(piece.user.progress?.totalPoints || 0),
      },
      comments: piece.comments.map(c => ({
        id: c.id,
        userName: c.userName,
        text: c.text,
        createdAt: c.createdAt.toISOString(),
      })),
    })
  } catch (error) {
    console.error('Error fetching piece:', error)
    return NextResponse.json(
      { error: 'Error al cargar la pieza' },
      { status: 500 }
    )
  }
}

// DELETE - Delete own piece
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      )
    }

    const { id } = await params

    const piece = await prisma.graffitiPiece.findUnique({
      where: { id },
    })

    if (!piece) {
      return NextResponse.json(
        { error: 'Pieza no encontrada' },
        { status: 404 }
      )
    }

    if (piece.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'No puedes eliminar piezas de otros usuarios' },
        { status: 403 }
      )
    }

    // Delete from Supabase Storage (best-effort — don't fail if storage deletion fails)
    await Promise.allSettled([
      piece.imageUrl ? deleteGraffitiImage(piece.imageUrl) : Promise.resolve(),
      piece.thumbnailUrl ? deleteGraffitiImage(piece.thumbnailUrl) : Promise.resolve(),
    ])

    await prisma.graffitiPiece.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting piece:', error)
    return NextResponse.json(
      { error: 'Error al eliminar la pieza' },
      { status: 500 }
    )
  }
}
