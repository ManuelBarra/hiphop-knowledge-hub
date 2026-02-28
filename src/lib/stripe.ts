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

// Planes de suscripcion
export const PLANS = {
  free: {
    name: 'Toy',
    description: 'Acceso basico para empezar tu journey',
    price: 0,
    priceId: null,
    features: [
      'Acceso a lecciones nivel Toy',
      'Quizzes basicos',
      'Graffiti Wall (3 piezas/mes)',
      'Leaderboard publico',
    ],
    limits: {
      lessonsPerMonth: 10,
      graffitiPieces: 3,
      quizAttempts: 5,
    }
  },
  writer: {
    name: 'Writer',
    description: 'Para estudiantes serios del Hip Hop',
    price: 9.99,
    priceId: process.env.STRIPE_WRITER_PRICE_ID,
    features: [
      'Todo lo de Toy +',
      'Lecciones nivel Writer',
      'Graffiti Wall ilimitado',
      'Quizzes ilimitados',
      'Certificados digitales',
      'Acceso a recursos premium',
    ],
    limits: {
      lessonsPerMonth: -1, // unlimited
      graffitiPieces: -1,
      quizAttempts: -1,
    }
  },
  king: {
    name: 'King',
    description: 'Domina todas las ramas del Hip Hop',
    price: 19.99,
    priceId: process.env.STRIPE_KING_PRICE_ID,
    features: [
      'Todo lo de Writer +',
      'Lecciones nivel King',
      'Flow Analyzer (proximo)',
      'Crew System',
      'Soporte prioritario',
    ],
    limits: {
      lessonsPerMonth: -1,
      graffitiPieces: -1,
      quizAttempts: -1,
    }
  },
  legend: {
    name: 'Legend',
    description: 'El nivel mas alto - para verdaderos maestros',
    price: 29.99,
    priceId: process.env.STRIPE_LEGEND_PRICE_ID,
    features: [
      'Todo lo de King +',
      'Lecciones nivel Legend',
      'Mentoria 1-on-1 mensual',
      'Acceso anticipado a features',
      'Badge Legend exclusivo',
      'Descuentos en merch',
      'Contenido exclusivo de artistas',
    ],
    limits: {
      lessonsPerMonth: -1,
      graffitiPieces: -1,
      quizAttempts: -1,
      mentorship: true,
    }
  }
} as const

export type PlanType = keyof typeof PLANS

// Obtener plan por priceId
export function getPlanByPriceId(priceId: string): PlanType | null {
  for (const [key, plan] of Object.entries(PLANS)) {
    if (plan.priceId === priceId) {
      return key as PlanType
    }
  }
  return null
}

// Verificar si un usuario puede acceder a un nivel
export function canAccessLevel(userPlan: PlanType, requiredLevel: string): boolean {
  const planHierarchy: PlanType[] = ['free', 'writer', 'king', 'legend']
  const levelToPlain: Record<string, PlanType> = {
    'Toy': 'free',
    'Writer': 'writer',
    'King': 'king',
    'Legend': 'legend'
  }

  const userPlanIndex = planHierarchy.indexOf(userPlan)
  const requiredPlanIndex = planHierarchy.indexOf(levelToPlain[requiredLevel] || 'free')

  return userPlanIndex >= requiredPlanIndex
}
