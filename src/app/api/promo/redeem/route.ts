// POST /api/promo/redeem - Redeem a promo code for premium access
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const { code } = await req.json() as { code: string }

    if (!code || typeof code !== 'string') {
      return NextResponse.json({ error: 'Código requerido' }, { status: 400 })
    }

    const normalizedCode = code.trim().toUpperCase()

    // Check if user is already premium
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { isPremium: true, premiumExpiresAt: true }
    })

    const now = new Date()
    const isActivePremium = !!(
      user?.isPremium &&
      (!user.premiumExpiresAt || user.premiumExpiresAt > now)
    )

    if (isActivePremium) {
      return NextResponse.json({ error: 'Ya tienes acceso premium' }, { status: 400 })
    }

    // Find promo code
    const promoCode = await prisma.promoCode.findUnique({
      where: { code: normalizedCode }
    })

    if (!promoCode) {
      return NextResponse.json({ error: 'Código no válido' }, { status: 404 })
    }

    if (promoCode.usedBy) {
      return NextResponse.json({ error: 'Código ya utilizado' }, { status: 409 })
    }

    // Artist codes grant lifetime access; regular codes grant 1 year
    const isArtistCode = promoCode.isArtist
    const premiumExpiresAt = isArtistCode
      ? null
      : new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000)

    // Grant premium in a transaction
    await prisma.$transaction([
      prisma.promoCode.update({
        where: { id: promoCode.id },
        data: {
          usedBy: session.user.id,
          usedAt: now,
        }
      }),
      prisma.user.update({
        where: { id: session.user.id },
        data: {
          isPremium: true,
          premiumGrantedAt: now,
          premiumSource: 'promo_code',
          premiumExpiresAt,
        }
      }),
      prisma.premiumAccess.upsert({
        where: { userId: session.user.id },
        create: {
          userId: session.user.id,
          promoCode: normalizedCode,
          source: 'promo_code',
          grantedAt: now,
          expiresAt: premiumExpiresAt,
        },
        update: {
          promoCode: normalizedCode,
          grantedAt: now,
          expiresAt: premiumExpiresAt,
        }
      })
    ])

    return NextResponse.json({
      success: true,
      isLifetime: isArtistCode,
      premiumExpiresAt,
    })
  } catch (error) {
    console.error('Promo redeem error:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
