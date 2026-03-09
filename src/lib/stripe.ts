// Stripe configuration - Hip Hop Knowledge Hub
import Stripe from 'stripe'

// Lazy initialization to avoid build-time errors
let stripeInstance: Stripe | null = null

export function getStripe(): Stripe {
  if (!stripeInstance) {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error('STRIPE_SECRET_KEY is not configured')
    }
    stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2026-01-28.clover',
      typescript: true,
    })
  }
  return stripeInstance
}

// Legacy export for backwards compatibility
export const stripe = {
  get instance() {
    return getStripe()
  }
}

export const PREMIUM_PLAN = {
  name: 'Premium — Para Siempre',
  price: 10, // €10 one-time
  priceId: process.env.STRIPE_PREMIUM_PRICE_ID,
  features: [
    'Lecciones nivel King y Legend',
    'Todo el contenido premium',
    'Certificados avanzados de todas las ramas',
    'Acceso de por vida — sin renovaciones',
  ],
}

export function canAccessLevel(isPremium: boolean, level: string): boolean {
  if (level === 'Toy' || level === 'Writer') return true
  return isPremium // King y Legend requieren premium
}
