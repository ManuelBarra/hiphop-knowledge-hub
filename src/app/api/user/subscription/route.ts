// GET /api/user/subscription - Get current user subscription
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const subscription = await prisma.subscription.findUnique({
      where: { userId: session.user.id },
      select: {
        plan: true,
        status: true,
        stripeCurrentPeriodEnd: true,
      }
    })

    if (!subscription || subscription.status !== 'active') {
      return NextResponse.json({
        plan: 'free',
        status: 'active',
        periodEnd: null,
      })
    }

    return NextResponse.json({
      plan: subscription.plan,
      status: subscription.status,
      periodEnd: subscription.stripeCurrentPeriodEnd,
    })
  } catch (error) {
    console.error('Subscription fetch error:', error)
    return NextResponse.json(
      { error: 'Error al obtener suscripcion' },
      { status: 500 }
    )
  }
}
