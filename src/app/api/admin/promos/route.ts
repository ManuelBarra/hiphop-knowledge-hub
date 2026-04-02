// GET/POST/PATCH /api/admin/promos
import { NextResponse } from 'next/server'
import { randomBytes } from 'crypto'
import { prisma } from '@/lib/prisma'
import { logAdminAction, getAdminSession, adminSessionGuard } from '@/lib/admin'

const PROMO_COUNT_MIN = 1
const PROMO_COUNT_MAX = 100

function generateCode(): string {
  // Cryptographically secure: 6 bytes → 12 hex chars, uppercased
  return randomBytes(6).toString('hex').toUpperCase()
}

export async function GET(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const { searchParams } = new URL(req.url)
  const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '30')))
  const status = searchParams.get('status') || 'all'

  if (!['all', 'used', 'available'].includes(status)) {
    return NextResponse.json({ error: 'status debe ser: all, used o available' }, { status: 400 })
  }

  const where = {
    ...(status === 'used' ? { usedBy: { not: null } } : {}),
    ...(status === 'available' ? { usedBy: null } : {}),
  }

  const [codes, total] = await Promise.all([
    prisma.promoCode.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.promoCode.count({ where }),
  ])

  return NextResponse.json({
    codes,
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  })
}

export async function POST(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const adminSession = session as Exclude<typeof session, null | 'forbidden'>
  const body = await req.json()
  const count = typeof body.count === 'number' ? body.count : 10
  const batch = typeof body.batch === 'string' && body.batch.trim() ? body.batch.trim() : 'manual'
  const isArtist = body.isArtist === true

  if (!Number.isInteger(count) || count < PROMO_COUNT_MIN || count > PROMO_COUNT_MAX) {
    return NextResponse.json(
      { error: `count debe ser un entero entre ${PROMO_COUNT_MIN} y ${PROMO_COUNT_MAX}` },
      { status: 400 }
    )
  }

  const codes = Array.from({ length: count }, () => ({ code: generateCode(), batch, isArtist }))

  const created = await prisma.promoCode.createMany({ data: codes, skipDuplicates: true })

  await logAdminAction(adminSession.user.id, adminSession.adminEmail, 'GENERATE_PROMOS', 'promo', undefined, {
    requested: count,
    created: created.count,
    batch,
  })

  return NextResponse.json({ success: true, count: created.count })
}

export async function PATCH(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const adminSession = session as Exclude<typeof session, null | 'forbidden'>
  const body = await req.json()
  const { codeId, action } = body

  if (!codeId || !action) {
    return NextResponse.json({ error: 'codeId y action son requeridos' }, { status: 400 })
  }

  if (action !== 'deactivate') {
    return NextResponse.json({ error: 'action no válida' }, { status: 400 })
  }

  const existing = await prisma.promoCode.findUnique({ where: { id: codeId } })
  if (!existing) {
    return NextResponse.json({ error: 'Código no encontrado' }, { status: 404 })
  }

  if (existing.usedBy !== null) {
    return NextResponse.json({ error: 'El código ya fue usado o desactivado' }, { status: 409 })
  }

  await prisma.promoCode.update({
    where: { id: codeId },
    data: { usedBy: 'DEACTIVATED', usedAt: new Date() },
  })

  await logAdminAction(adminSession.user.id, adminSession.adminEmail, 'DEACTIVATE_PROMO', 'promo', codeId, {
    code: existing.code,
    batch: existing.batch,
  })

  return NextResponse.json({ success: true })
}
