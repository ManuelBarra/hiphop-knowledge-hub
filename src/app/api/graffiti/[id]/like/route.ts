import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'

// POST - Toggle like on a piece
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Debes iniciar sesion para dar like' },
        { status: 401 }
      )
    }

    // Rate limiting - 60 likes por minuto
    const identifier = getClientIdentifier(request, session.user.id)
    const rl = await rateLimiters.likes.check(`likes:${identifier}`)
    if (!rl.success) {
      return rateLimitResponse(rl)
    }

    const { id: pieceId } = await params

    // Check if piece exists
    const piece = await prisma.graffitiPiece.findUnique({
      where: { id: pieceId },
    })

    if (!piece) {
      return NextResponse.json(
        { error: 'Pieza no encontrada' },
        { status: 404 }
      )
    }

    // Check if user already liked
    const existingLike = await prisma.graffitiLike.findUnique({
      where: {
        userId_pieceId: {
          userId: session.user.id,
          pieceId,
        },
      },
    })

    if (existingLike) {
      // Remove like
      await prisma.graffitiLike.delete({
        where: { id: existingLike.id },
      })

      // Update likes count
      await prisma.graffitiPiece.update({
        where: { id: pieceId },
        data: { likesCount: { decrement: 1 } },
      })

      return NextResponse.json({
        liked: false,
        likesCount: piece.likesCount - 1,
      })
    } else {
      // Add like
      await prisma.graffitiLike.create({
        data: {
          userId: session.user.id,
          pieceId,
        },
      })

      // Update likes count
      const updated = await prisma.graffitiPiece.update({
        where: { id: pieceId },
        data: { likesCount: { increment: 1 } },
      })

      // Check if piece should be marked as hot (e.g., 50+ likes)
      if (updated.likesCount >= 50 && !updated.isHot) {
        await prisma.graffitiPiece.update({
          where: { id: pieceId },
          data: { isHot: true },
        })
      }

      // Award XP to piece creator for receiving a like
      if (piece.userId !== session.user.id) {
        await prisma.userProgress.update({
          where: { userId: piece.userId },
          data: { totalPoints: { increment: 5 } },
        })
      }

      return NextResponse.json({
        liked: true,
        likesCount: updated.likesCount,
      })
    }
  } catch (error) {
    console.error('Error toggling like:', error)
    return NextResponse.json(
      { error: 'Error al procesar el like' },
      { status: 500 }
    )
  }
}
