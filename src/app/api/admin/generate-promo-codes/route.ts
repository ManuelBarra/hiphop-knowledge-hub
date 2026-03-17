// POST /api/admin/generate-promo-codes - Generate promo codes (admin only)
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

function generateCode(): string {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const segment = (len: number) =>
    Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `HHKH-${segment(4)}-${segment(4)}`
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    // Check admin role
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true }
    })

    if (user?.role !== 'admin') {
      return NextResponse.json({ error: 'Acceso denegado' }, { status: 403 })
    }

    const { count, batch = 'launch', isArtist = false } = await req.json() as { count: number; batch?: string; isArtist?: boolean }

    if (!count || typeof count !== 'number' || count < 1 || count > 1000) {
      return NextResponse.json({ error: 'count debe ser entre 1 y 1000' }, { status: 400 })
    }

    // Generate unique codes
    const codes: string[] = []
    const seen = new Set<string>()

    while (codes.length < count) {
      const code = generateCode()
      if (!seen.has(code)) {
        seen.add(code)
        codes.push(code)
      }
    }

    await prisma.promoCode.createMany({
      data: codes.map((code) => ({ code, batch, isArtist: Boolean(isArtist) })),
      skipDuplicates: true,
    })

    return NextResponse.json({ success: true, codes })
  } catch (error) {
    console.error('Generate promo codes error:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
