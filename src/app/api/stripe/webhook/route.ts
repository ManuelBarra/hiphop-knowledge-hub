// POST /api/stripe/webhook - Handle Stripe webhook events
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import Stripe from 'stripe'
import { getStripe, getPlanByPriceId } from '@/lib/stripe'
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

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription
        await handleSubscriptionUpdate(subscription)
        break
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        await handleSubscriptionDeleted(subscription)
        break
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice
        await handlePaymentFailed(invoice)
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
  const subscriptionId = session.subscription as string

  if (!userId || !subscriptionId) {
    console.error('Missing userId or subscriptionId in checkout session')
    return
  }

  const subscriptionData = await getStripe().subscriptions.retrieve(subscriptionId)
  const priceId = subscriptionData.items.data[0]?.price.id
  const plan = getPlanByPriceId(priceId) || session.metadata?.plan || 'writer'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const periodEnd = (subscriptionData as any).current_period_end as number

  await prisma.subscription.upsert({
    where: { userId },
    create: {
      userId,
      stripeSubscriptionId: subscriptionId,
      stripePriceId: priceId,
      stripeCurrentPeriodEnd: new Date(periodEnd * 1000),
      status: subscriptionData.status,
      plan: plan,
    },
    update: {
      stripeSubscriptionId: subscriptionId,
      stripePriceId: priceId,
      stripeCurrentPeriodEnd: new Date(periodEnd * 1000),
      status: subscriptionData.status,
      plan: plan,
    }
  })
}

async function handleSubscriptionUpdate(subscription: Stripe.Subscription) {
  const userId = subscription.metadata?.userId
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const periodEnd = (subscription as any).current_period_end as number

  if (!userId) {
    // Try to find user by customer ID
    const customer = await getStripe().customers.retrieve(subscription.customer as string)
    if ('deleted' in customer) return

    const user = await prisma.user.findFirst({
      where: { stripeCustomerId: customer.id }
    })

    if (!user) {
      console.error('User not found for subscription update')
      return
    }

    const priceId = subscription.items.data[0]?.price.id
    const plan = getPlanByPriceId(priceId) || subscription.metadata?.plan || 'writer'

    await prisma.subscription.upsert({
      where: { userId: user.id },
      create: {
        userId: user.id,
        stripeSubscriptionId: subscription.id,
        stripePriceId: priceId,
        stripeCurrentPeriodEnd: new Date(periodEnd * 1000),
        status: subscription.status,
        plan: plan,
      },
      update: {
        stripePriceId: priceId,
        stripeCurrentPeriodEnd: new Date(periodEnd * 1000),
        status: subscription.status,
        plan: plan,
      }
    })
    return
  }

  const priceId = subscription.items.data[0]?.price.id
  const plan = getPlanByPriceId(priceId) || subscription.metadata?.plan || 'writer'

  await prisma.subscription.update({
    where: { userId },
    data: {
      stripePriceId: priceId,
      stripeCurrentPeriodEnd: new Date(periodEnd * 1000),
      status: subscription.status,
      plan: plan,
    }
  })
}

async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  await prisma.subscription.updateMany({
    where: { stripeSubscriptionId: subscription.id },
    data: {
      status: 'canceled',
      plan: 'free',
    }
  })
}

async function handlePaymentFailed(invoice: Stripe.Invoice) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const subscriptionId = (invoice as any).subscription as string | null

  if (subscriptionId) {
    await prisma.subscription.updateMany({
      where: { stripeSubscriptionId: subscriptionId },
      data: { status: 'past_due' }
    })
  }
}
