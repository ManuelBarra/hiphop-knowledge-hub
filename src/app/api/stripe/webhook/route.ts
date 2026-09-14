// POST /api/stripe/webhook - Handle Stripe webhook events
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import Stripe from 'stripe'
import { getStripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import { sendPremiumWelcomeEmail } from '@/lib/email'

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

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice
        await handleInvoicePaymentSucceeded(invoice)
        break
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        await handleSubscriptionDeleted(subscription)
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

  // Retrieve subscription ID from session
  const subscriptionId = session.subscription as string | undefined

  // Use Stripe's actual billing period end (works for any interval — monthly today,
  // avoids hardcoding day counts that drift from what Stripe actually charges)
  let premiumExpiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000) // fallback: +30 days
  if (subscriptionId) {
    const subscription = await getStripe().subscriptions.retrieve(subscriptionId)
    const currentPeriodEnd = subscription.items.data[0]?.current_period_end
    if (currentPeriodEnd) {
      premiumExpiresAt = new Date(currentPeriodEnd * 1000)
    }
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: {
        isPremium: true,
        premiumGrantedAt: now,
        premiumSource: 'stripe',
        premiumExpiresAt,
      },
    }),
    prisma.premiumAccess.upsert({
      where: { userId },
      create: {
        userId,
        stripeSessionId: session.id,
        stripeSubscriptionId: subscriptionId,
        source: 'stripe',
        grantedAt: now,
        expiresAt: premiumExpiresAt,
      },
      update: {
        stripeSessionId: session.id,
        stripeSubscriptionId: subscriptionId,
        grantedAt: now,
        expiresAt: premiumExpiresAt,
      },
    }),
  ])

  // Retrieve user to get email and name for the welcome email
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { email: true, name: true }
  })

  if (user?.email) {
    await sendPremiumWelcomeEmail(user.email, user.name || undefined)
  }
}

async function handleInvoicePaymentSucceeded(invoice: Stripe.Invoice) {
  // Only handle renewal cycles, not the initial payment (handled by checkout.session.completed)
  if (invoice.billing_reason !== 'subscription_cycle') return

  const subscriptionId = invoice.parent?.subscription_details?.subscription as string | undefined
  if (!subscriptionId) return

  // Find user via PremiumAccess record
  const premiumAccess = await prisma.premiumAccess.findUnique({
    where: { stripeSubscriptionId: subscriptionId },
    select: { userId: true },
  })

  if (!premiumAccess) {
    console.error('No PremiumAccess found for subscription:', subscriptionId)
    return
  }

  const subscription = await getStripe().subscriptions.retrieve(subscriptionId)
  const currentPeriodEnd = subscription.items.data[0]?.current_period_end
  const newExpiry = currentPeriodEnd
    ? new Date(currentPeriodEnd * 1000)
    : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // fallback: +30 days

  await prisma.$transaction([
    prisma.user.update({
      where: { id: premiumAccess.userId },
      data: { premiumExpiresAt: newExpiry },
    }),
    prisma.premiumAccess.update({
      where: { stripeSubscriptionId: subscriptionId },
      data: { expiresAt: newExpiry },
    }),
  ])
}

async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  const premiumAccess = await prisma.premiumAccess.findUnique({
    where: { stripeSubscriptionId: subscription.id },
    select: { userId: true },
  })

  if (!premiumAccess) {
    console.error('No PremiumAccess found for deleted subscription:', subscription.id)
    return
  }

  await prisma.user.update({
    where: { id: premiumAccess.userId },
    data: {
      isPremium: false,
      premiumExpiresAt: null,
    },
  })
}
