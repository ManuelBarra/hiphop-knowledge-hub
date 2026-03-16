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
        artistProfile: { select: { id: true } },
      }
    })

    // Hip Hop Heads (users with artist profile) get premium access
    const isPremium = (user?.isPremium ?? false) || !!user?.artistProfile

    return NextResponse.json({
      isPremium,
      source: user?.premiumSource ?? (user?.artistProfile ? 'artist' : null),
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
