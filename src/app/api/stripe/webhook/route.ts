// POST /api/stripe/webhook - Handle Stripe webhook events
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import Stripe from 'stripe'
import { getStripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  const body = await req.text()
  const headersList = await headers()
  const signature = headersList.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'No signature' }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    event = getStripe().webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Webhook error' }, { status: 400 })
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        await handleCheckoutComplete(session)
        break
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        console.error('Payment failed for user:', paymentIntent.metadata?.userId)
        break
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook processing error:', error)
    return NextResponse.json({ error: 'Processing error' }, { status: 500 })
  }
}

async function handleCheckoutComplete(session: Stripe.Checkout.Session) {
  const userId = session.metadata?.userId

  if (!userId) {
    console.error('Missing userId in checkout session metadata')
    return
  }

  const now = new Date()

  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: {
        isPremium: true,
        premiumGrantedAt: now,
        premiumSource: 'stripe',
      },
    }),
    prisma.premiumAccess.upsert({
      where: { userId },
      create: {
        userId,
        stripeSessionId: session.id,
        stripePaymentIntentId: session.payment_intent as string | undefined,
        source: 'stripe',
        grantedAt: now,
      },
      update: {
        stripeSessionId: session.id,
        stripePaymentIntentId: session.payment_intent as string | undefined,
        grantedAt: now,
      },
    }),
  ])
}
