// GET /api/admin/audit
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminSession, adminSessionGuard } from '@/lib/admin'

export async function GET(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const { searchParams } = new URL(req.url)
  const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '30')))
  const action = searchParams.get('action') || ''
  const period = searchParams.get('period') || ''

  const VALID_PERIODS = ['24h', '7d', '30d', '']
  if (!VALID_PERIODS.includes(period)) {
    return NextResponse.json({ error: 'period inválido' }, { status: 400 })
  }

  const now = new Date()
  const periodMap: Record<string, Date> = {
    '24h': new Date(now.getTime() - 24 * 60 * 60 * 1000),
    '7d': new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    '30d': new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000),
  }

  const where = {
    ...(action && { action }),
    ...(period && periodMap[period] ? { createdAt: { gte: periodMap[period] } } : {}),
  }

  const [logs, total] = await Promise.all([
    prisma.adminAuditLog.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.adminAuditLog.count({ where }),
  ])

  return NextResponse.json({
    logs,
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  })
}
