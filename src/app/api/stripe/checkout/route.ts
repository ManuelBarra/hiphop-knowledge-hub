// POST /api/stripe/checkout - Create checkout session
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { getStripe, PLANS, PlanType } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const { plan } = await req.json() as { plan: PlanType }

    if (!plan || !PLANS[plan] || plan === 'free') {
      return NextResponse.json({ error: 'Plan invalido' }, { status: 400 })
    }

    const selectedPlan = PLANS[plan]

    if (!selectedPlan.priceId) {
      return NextResponse.json({ error: 'Price ID no configurado' }, { status: 500 })
    }

    // Get or create Stripe customer
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { stripeCustomerId: true, email: true, name: true }
    })

    let customerId = user?.stripeCustomerId

    if (!customerId) {
      const customer = await getStripe().customers.create({
        email: user?.email || session.user.email!,
        name: user?.name || session.user.name || undefined,
        metadata: {
          userId: session.user.id
        }
      })

      customerId = customer.id

      await prisma.user.update({
        where: { id: session.user.id },
        data: { stripeCustomerId: customerId }
      })
    }

    // Create checkout session
    const checkoutSession = await getStripe().checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: selectedPlan.priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXTAUTH_URL}/pricing?success=true&plan=${plan}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/pricing?canceled=true`,
      metadata: {
        userId: session.user.id,
        plan: plan,
      },
      subscription_data: {
        metadata: {
          userId: session.user.id,
          plan: plan,
        }
      },
      allow_promotion_codes: true,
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
