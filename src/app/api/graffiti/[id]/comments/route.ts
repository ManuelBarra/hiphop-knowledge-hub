import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'
import { sanitizeText } from '@/lib/sanitize'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    // Rate limiting - 20 comentarios por minuto
    const identifier = getClientIdentifier(request, session.user.id)
    const rl = await rateLimiters.comments.check(`comments:${identifier}`)
    if (!rl.success) {
      return rateLimitResponse(rl)
    }

    const { id: pieceId } = await params
    const { text } = await request.json()

    if (!text?.trim() || text.trim().length > 500) {
      return NextResponse.json({ error: 'Comentario inválido' }, { status: 400 })
    }

    // Sanitizar texto para prevenir XSS
    const sanitizedText = sanitizeText(text.trim(), 500)

    if (!sanitizedText) {
      return NextResponse.json({ error: 'Comentario inválido después de sanitización' }, { status: 400 })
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
          userName: sanitizeText(session.user.name ?? 'Anónimo', 100),
          text: sanitizedText,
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
    return NextResponse.json(
      { error: 'No se pudo guardar el comentario. Intenta de nuevo.', code: 'COMMENT_SAVE_FAILED' },
      { status: 500 }
    )
  }
}
