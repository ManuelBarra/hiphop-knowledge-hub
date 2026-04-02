// GET/PATCH/DELETE /api/admin/graffiti
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { logAdminAction, getAdminSession, adminSessionGuard } from '@/lib/admin'

export async function GET(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const { searchParams } = new URL(req.url)
  const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '20')))
  const style = searchParams.get('style') || ''
  const period = searchParams.get('period') || ''

  const VALID_STYLES = ['tag', 'throwup', 'piece', 'wildstyle', 'character']
  if (style && !VALID_STYLES.includes(style)) {
    return NextResponse.json({ error: 'Estilo inválido' }, { status: 400 })
  }

  const now = new Date()
  const periodFilter: { createdAt?: { gte: Date } } = {}
  if (period === 'today') {
    const start = new Date(now); start.setHours(0, 0, 0, 0)
    periodFilter.createdAt = { gte: start }
  } else if (period === 'week') {
    const start = new Date(now); start.setDate(start.getDate() - 7)
    periodFilter.createdAt = { gte: start }
  } else if (period === 'month') {
    const start = new Date(now); start.setMonth(start.getMonth() - 1)
    periodFilter.createdAt = { gte: start }
  } else if (period && !['today', 'week', 'month'].includes(period)) {
    return NextResponse.json({ error: 'period inválido' }, { status: 400 })
  }

  const where = {
    ...(style && { style }),
    ...periodFilter,
  }

  const [pieces, total] = await Promise.all([
    prisma.graffitiPiece.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        style: true,
        likesCount: true,
        commentsCount: true,
        isHot: true,
        createdAt: true,
        thumbnailUrl: true,
        user: { select: { name: true, email: true } },
      },
    }),
    prisma.graffitiPiece.count({ where }),
  ])

  return NextResponse.json({
    pieces,
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  })
}

export async function PATCH(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const adminSession = session as Exclude<typeof session, null | 'forbidden'>
  const body = await req.json()
  const { pieceId, isHot } = body

  if (!pieceId) return NextResponse.json({ error: 'pieceId requerido' }, { status: 400 })
  if (typeof isHot !== 'boolean') return NextResponse.json({ error: 'isHot debe ser boolean' }, { status: 400 })

  const existing = await prisma.graffitiPiece.findUnique({ where: { id: pieceId }, select: { id: true } })
  if (!existing) return NextResponse.json({ error: 'Pieza no encontrada' }, { status: 404 })

  await prisma.graffitiPiece.update({
    where: { id: pieceId },
    data: { isHot },
  })

  await logAdminAction(adminSession.user.id, adminSession.adminEmail, 'TOGGLE_HOT_GRAFFITI', 'graffiti', pieceId, { isHot })

  return NextResponse.json({ success: true })
}

export async function DELETE(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const adminSession = session as Exclude<typeof session, null | 'forbidden'>
  const { searchParams } = new URL(req.url)
  const pieceId = searchParams.get('id')
  if (!pieceId) return NextResponse.json({ error: 'id requerido' }, { status: 400 })

  const piece = await prisma.graffitiPiece.findUnique({
    where: { id: pieceId },
    select: { title: true, userId: true },
  })

  if (!piece) return NextResponse.json({ error: 'Pieza no encontrada' }, { status: 404 })

  await prisma.graffitiPiece.delete({ where: { id: pieceId } })

  await logAdminAction(adminSession.user.id, adminSession.adminEmail, 'DELETE_GRAFFITI', 'graffiti', pieceId, {
    title: piece.title,
    userId: piece.userId,
  })

  return NextResponse.json({ success: true })
}
