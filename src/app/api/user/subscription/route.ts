// GET /api/user/subscription - Get current user premium status
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        isPremium: true,
        premiumSource: true,
        premiumGrantedAt: true,
        premiumExpiresAt: true,
        trialEndsAt: true,
        artistProfile: { select: { id: true } },
      }
    })

    const now = new Date()
    const isInTrial = !!(user?.trialEndsAt && user.trialEndsAt > now)
    const isPaidPremium = !!(
      user?.isPremium &&
      (!user.premiumExpiresAt || user.premiumExpiresAt > now)
    )
    const isArtist = !!user?.artistProfile
    const isPremium = isPaidPremium || isArtist || isInTrial

    return NextResponse.json({
      isPremium,
      isInTrial,
      trialEndsAt: user?.trialEndsAt ?? null,
      premiumExpiresAt: user?.premiumExpiresAt ?? null,
      source: user?.premiumSource ?? (isArtist ? 'artist' : isInTrial ? 'trial' : null),
      grantedAt: user?.premiumGrantedAt ?? null,
    })
  } catch (error) {
    console.error('Subscription fetch error:', error)
    return NextResponse.json(
      { error: 'Error al obtener estado premium' },
      { status: 500 }
    )
  }
}
