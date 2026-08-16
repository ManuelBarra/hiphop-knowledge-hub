// Stripe configuration - HH4LIFE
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
  name: 'Premium — Mensual',
  price: 3.99, // €3.99/mes
  priceId: process.env.STRIPE_MONTHLY_PRICE_ID,
  features: [
    'Acceso a las 6 ramas del currículo',
    'Desbloqueo progresivo lección por lección',
    'Certificados de todas las ramas',
    'Cancela cuando quieras',
  ],
}

export function canAccessLevel(): boolean {
  // El currículo es gratis para todos — el desbloqueo real es progresivo
  // por lección (ver src/lib/prerequisites.ts), no por pago.
  return true
}
