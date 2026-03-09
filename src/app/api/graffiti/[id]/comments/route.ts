import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    const { id: pieceId } = await params
    const { text } = await request.json()

    if (!text?.trim() || text.trim().length > 500) {
      return NextResponse.json({ error: 'Comentario inválido' }, { status: 400 })
    }

    const piece = await prisma.graffitiPiece.findUnique({ where: { id: pieceId } })
    if (!piece) {
      return NextResponse.json({ error: 'Pieza no encontrada' }, { status: 404 })
    }

    const [comment] = await prisma.$transaction([
      prisma.graffitiComment.create({
        data: {
          pieceId,
          userId: session.user.id,
          userName: session.user.name ?? 'Anónimo',
          text: text.trim(),
        },
      }),
      prisma.graffitiPiece.update({
        where: { id: pieceId },
        data: { commentsCount: { increment: 1 } },
      }),
    ])

    return NextResponse.json(comment, { status: 201 })
  } catch (error) {
    console.error('Error creating comment:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}
