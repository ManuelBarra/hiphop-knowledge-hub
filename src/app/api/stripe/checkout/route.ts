// POST /api/stripe/checkout - Create monthly subscription checkout session
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { getStripe, PREMIUM_PLAN } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'

export async function POST() {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    if (!PREMIUM_PLAN.priceId) {
      return NextResponse.json({ error: 'Price ID no configurado' }, { status: 500 })
    }

    // Check if already premium
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { stripeCustomerId: true, email: true, name: true, isPremium: true }
    })

    if (user?.isPremium) {
      return NextResponse.json({ error: 'Ya tienes acceso premium' }, { status: 400 })
    }

    // Get or create Stripe customer
    let customerId = user?.stripeCustomerId

    if (!customerId) {
      const customer = await getStripe().customers.create({
        email: user?.email || session.user.email!,
        name: user?.name || session.user.name || undefined,
        metadata: { userId: session.user.id }
      })

      customerId = customer.id

      await prisma.user.update({
        where: { id: session.user.id },
        data: { stripeCustomerId: customerId }
      })
    }

    // Create monthly subscription checkout session
    const checkoutSession = await getStripe().checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: PREMIUM_PLAN.priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXTAUTH_URL}/doforlove?premium=success`,
      cancel_url: `${process.env.NEXTAUTH_URL}/pricing?canceled=true`,
      metadata: {
        userId: session.user.id,
      },
      subscription_data: {
        metadata: {
          userId: session.user.id,
        },
      },
    })

    return NextResponse.json({ url: checkoutSession.url })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Error al crear sesion de checkout' },
      { status: 500 }
    )
  }
}
