'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSession } from 'next-auth/react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Check, Lightning, Crown, Star, Sparkle, SpinnerGap } from '@phosphor-icons/react'
import Link from 'next/link'

const plans = [
  {
    id: 'free',
    name: 'Toy',
    price: 0,
    description: 'Empieza tu journey en el Hip Hop',
    icon: Lightning,
    color: 'from-zinc-500 to-zinc-700',
    borderColor: 'border-zinc-500/50',
    features: [
      'Acceso a lecciones nivel Toy',
      'Quizzes basicos (5/mes)',
      'Graffiti Wall (3 piezas/mes)',
      'Leaderboard publico',
    ],
  },
  {
    id: 'writer',
    name: 'Writer',
    price: 9.99,
    description: 'Para estudiantes serios',
    icon: Star,
    color: 'from-purple-500 to-purple-700',
    borderColor: 'border-purple-500/50',
    popular: true,
    features: [
      'Todo lo de Toy +',
      'Lecciones nivel Writer',
      'Graffiti Wall ilimitado',
      'Quizzes ilimitados',
      'Certificados digitales',
      'Recursos premium',
    ],
  },
  {
    id: 'king',
    name: 'King',
    price: 19.99,
    description: 'Domina todas las ramas',
    icon: Crown,
    color: 'from-amber-500 to-amber-700',
    borderColor: 'border-amber-500/50',
    features: [
      'Todo lo de Writer +',
      'Lecciones nivel King',
      'Flow Analyzer (proximo)',
      'Crew System',
      'Soporte prioritario',
    ],
  },
  {
    id: 'legend',
    name: 'Legend',
    price: 29.99,
    description: 'Para verdaderos maestros',
    icon: Sparkle,
    color: 'from-rose-500 to-rose-700',
    borderColor: 'border-rose-500/50',
    features: [
      'Todo lo de King +',
      'Lecciones nivel Legend',
      'Mentoria 1-on-1 mensual',
      'Acceso anticipado',
      'Badge Legend exclusivo',
      'Contenido de artistas',
    ],
  },
]

function PricingContent() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState<string | null>(null)
  const [currentPlan, setCurrentPlan] = useState<string>('free')
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 5000)
    }
  }, [searchParams])

  useEffect(() => {
    if (session?.user) {
      fetch('/api/user/subscription')
        .then(res => res.json())
        .then(data => {
          if (data.plan) setCurrentPlan(data.plan)
        })
        .catch(console.error)
    }
  }, [session])

  const handleSubscribe = async (planId: string) => {
    if (status !== 'authenticated') {
      router.push('/auth/login?callbackUrl=/pricing')
      return
    }

    if (planId === 'free' || planId === currentPlan) return

    setLoading(planId)

    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: planId }),
      })

      const data = await res.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error(data.error || 'Error al crear checkout')
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert('Error al procesar. Intenta de nuevo.')
    } finally {
      setLoading(null)
    }
  }

  const handleManageSubscription = async () => {
    setLoading('manage')

    try {
      const res = await fetch('/api/stripe/portal', {
        method: 'POST',
      })

      const data = await res.json()

      if (data.url) {
        window.location.href = data.url
      }
    } catch (error) {
      console.error('Portal error:', error)
    } finally {
      setLoading(null)
    }
  }

  return (
    <>
      {/* Success Message */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-500/20 border border-green-500/50 text-green-400 px-4 py-3 text-center"
        >
          Suscripcion activada exitosamente. Bienvenido al siguiente nivel.
        </motion.div>
      )}

      <main className="max-w-7xl mx-auto px-4 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white mb-4"
          >
            Elige Tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Nivel</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-400 max-w-2xl mx-auto"
          >
            Desde Toy hasta Legend. Cada nivel desbloquea mas conocimiento,
            mas herramientas, y mas oportunidades de crecimiento.
          </motion.p>
        </div>

        {/* Current Plan Badge */}
        {session?.user && currentPlan !== 'free' && (
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-400 px-4 py-2 rounded-full text-sm">
              <Crown size={16} />
              Tu plan actual: <strong className="capitalize">{currentPlan}</strong>
            </span>
            <button
              onClick={handleManageSubscription}
              disabled={loading === 'manage'}
              className="ml-4 text-sm text-zinc-400 hover:text-white underline"
            >
              {loading === 'manage' ? 'Cargando...' : 'Administrar suscripcion'}
            </button>
          </div>
        )}

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            const isCurrentPlan = currentPlan === plan.id
            const isPlanLower = plans.findIndex(p => p.id === currentPlan) >= index

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-2xl border ${plan.borderColor} bg-zinc-900/50 backdrop-blur-sm p-6 flex flex-col ${
                  plan.popular ? 'ring-2 ring-purple-500' : ''
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      MAS POPULAR
                    </span>
                  </div>
                )}

                {/* Icon & Name */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4`}>
                  <Icon size={24} className="text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-zinc-400 mb-4">{plan.description}</p>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-black text-white">
                    ${plan.price}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-zinc-400 text-sm">/mes</span>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                      <Check size={16} className="text-green-500 mt-0.5 shrink-0" weight="bold" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={loading === plan.id || isCurrentPlan || (plan.id === 'free' && isPlanLower)}
                  className={`w-full py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                    isCurrentPlan
                      ? 'bg-zinc-700 text-zinc-400 cursor-not-allowed'
                      : plan.id === 'free'
                      ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                      : `bg-gradient-to-r ${plan.color} text-white hover:opacity-90`
                  }`}
                >
                  {loading === plan.id ? (
                    <SpinnerGap size={20} className="animate-spin" />
                  ) : isCurrentPlan ? (
                    'Plan Actual'
                  ) : plan.id === 'free' ? (
                    'Plan Gratuito'
                  ) : (
                    'Suscribirse'
                  )}
                </button>
              </motion.div>
            )
          })}
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-8">
            Preguntas Frecuentes
          </h2>
          <div className="space-y-4">
            <details className="group bg-zinc-900/50 rounded-xl border border-white/10 p-4">
              <summary className="cursor-pointer text-white font-medium flex items-center justify-between">
                Puedo cancelar en cualquier momento?
                <span className="text-zinc-400 group-open:rotate-180 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-zinc-400 text-sm">
                Si, puedes cancelar tu suscripcion cuando quieras desde el portal de facturacion.
                Mantendras acceso hasta el final del periodo pagado.
              </p>
            </details>
            <details className="group bg-zinc-900/50 rounded-xl border border-white/10 p-4">
              <summary className="cursor-pointer text-white font-medium flex items-center justify-between">
                Que metodos de pago aceptan?
                <span className="text-zinc-400 group-open:rotate-180 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-zinc-400 text-sm">
                Aceptamos todas las tarjetas de credito y debito principales a traves de Stripe.
                Tu informacion de pago esta 100% segura.
              </p>
            </details>
            <details className="group bg-zinc-900/50 rounded-xl border border-white/10 p-4">
              <summary className="cursor-pointer text-white font-medium flex items-center justify-between">
                Puedo cambiar de plan despues?
                <span className="text-zinc-400 group-open:rotate-180 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-zinc-400 text-sm">
                Absolutamente. Puedes subir o bajar de plan en cualquier momento.
                Los cambios se aplican inmediatamente y se prorratea el costo.
              </p>
            </details>
          </div>
        </div>
      </main>
    </>
  )
}

function PricingLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <div className="h-12 bg-zinc-800 rounded-lg w-64 mx-auto mb-4 animate-pulse" />
        <div className="h-6 bg-zinc-800 rounded-lg w-96 mx-auto animate-pulse" />
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-2xl border border-zinc-700 bg-zinc-900/50 p-6 animate-pulse">
            <div className="w-12 h-12 bg-zinc-800 rounded-xl mb-4" />
            <div className="h-6 bg-zinc-800 rounded w-24 mb-2" />
            <div className="h-4 bg-zinc-800 rounded w-32 mb-4" />
            <div className="h-10 bg-zinc-800 rounded mb-6" />
            <div className="space-y-2">
              {[1, 2, 3, 4].map((j) => (
                <div key={j} className="h-4 bg-zinc-800 rounded" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-white">
            HHKH
          </Link>
          <Link
            href="/doforlove"
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Volver al Hub
          </Link>
        </div>
      </header>

      <Suspense fallback={<PricingLoading />}>
        <PricingContent />
      </Suspense>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center text-zinc-500 text-sm">
          Hip Hop Knowledge Hub - Educacion Hip Hop para el mundo
        </div>
      </footer>
    </div>
  )
}
