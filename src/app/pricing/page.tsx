'use client'

import { useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Crown, Check, ArrowUpRight, Zap, Lock, Loader2, X } from 'lucide-react'
import Link from 'next/link'
import { useUserProgress } from '@/lib/hooks/useUserProgress'
import { PREMIUM_PLAN } from '@/lib/stripe'
import { jomorEase } from '@/lib/motion'

function PricingContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { isPremium, isAuthenticated, isLoading } = useUserProgress()

  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [promoCode, setPromoCode] = useState('')
  const [isRedeeming, setIsRedeeming] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [promoSuccess, setPromoSuccess] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')

  const canceled = searchParams.get('canceled')

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      router.push('/auth/login?callbackUrl=/pricing')
      return
    }

    setIsCheckingOut(true)
    setCheckoutError('')

    try {
      const res = await fetch('/api/stripe/checkout', { method: 'POST' })
      const data = await res.json()

      if (!res.ok) {
        setCheckoutError(data.error || 'Error al iniciar el pago')
        return
      }

      if (data.url) {
        window.location.href = data.url
      }
    } catch {
      setCheckoutError('Error de conexión. Intenta de nuevo.')
    } finally {
      setIsCheckingOut(false)
    }
  }

  const handleRedeemCode = async () => {
    if (!promoCode.trim()) return

    if (!isAuthenticated) {
      router.push('/auth/login?callbackUrl=/pricing')
      return
    }

    setIsRedeeming(true)
    setPromoError('')
    setPromoSuccess(false)

    try {
      const res = await fetch('/api/promo/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: promoCode }),
      })

      const data = await res.json()

      if (!res.ok) {
        setPromoError(data.error || 'Código no válido')
        return
      }

      setPromoSuccess(true)
      setTimeout(() => router.push('/doforlove?premium=success'), 2000)
    } catch {
      setPromoError('Error de conexión. Intenta de nuevo.')
    } finally {
      setIsRedeeming(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-10 sm:pt-12 lg:pt-16 pb-16 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <Link
            href="/doforlove"
            className="inline-flex items-center gap-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 mb-8"
          >
            <span className="text-[11px] uppercase tracking-[0.1em]">← Do for Love</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: jomorEase }}
          >
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
              Acceso Premium
            </span>
            <h1 className="text-[clamp(2rem,5vw,5rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight mb-6">
              Premium para siempre.<br />
              <span className="text-[var(--accent)]">€10 único pago.</span>
            </h1>
            <p className="text-[var(--content-secondary)] font-light text-lg max-w-xl leading-relaxed">
              Sin suscripciones. Sin renovaciones. Un pago, acceso de por vida a todo el contenido King y Legend.
            </p>
          </motion.div>

          <div className="h-px bg-[var(--border-default)] mt-12" />
        </div>
      </section>

      {/* Canceled notice */}
      {canceled && (
        <section className="px-6 lg:px-12">
          <div className="max-w-[90rem] mx-auto">
            <div className="flex items-center gap-3 py-4 px-5 border border-orange-500/30 bg-orange-500/5 rounded-lg text-sm text-orange-400 font-light">
              <X className="w-4 h-4 shrink-0" />
              Pago cancelado. Puedes intentarlo de nuevo cuando quieras.
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className="px-6 lg:px-12 py-16">
        <div className="max-w-[90rem] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: jomorEase, delay: 0.2 }}
            >
              <div className="mb-8">
                <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
                  Incluye
                </span>
                <ul className="space-y-4">
                  {PREMIUM_PLAN.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span className="text-[var(--content-secondary)] font-light">{feature}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <span className="text-[var(--content-secondary)] font-light">Graffiti Wall sin límite de piezas</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <span className="text-[var(--content-secondary)] font-light">Quizzes desbloqueados en todos los niveles y ramas</span>
                  </li>
                </ul>
              </div>

              <div className="py-8 border-t border-[var(--border-subtle)]">
                <div className="flex items-start gap-3">
                  <Lock className="w-4 h-4 text-[var(--content-muted)] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-[var(--content-secondary)] font-light">
                      Toy y Writer son gratuitos para siempre. Premium desbloquea King y Legend — el nivel donde está la técnica real.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: jomorEase, delay: 0.3 }}
              className="space-y-6"
            >
              {isLoading ? (
                <div className="py-16 flex justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-[var(--content-muted)]" />
                </div>
              ) : isPremium ? (
                /* Already premium */
                <div className="border border-[var(--feedback-success)]/30 bg-[var(--feedback-success)]/5 rounded-xl p-8 text-center">
                  <Crown className="w-10 h-10 text-[var(--feedback-success)] mx-auto mb-4" />
                  <h3 className="text-xl font-light text-[var(--content-primary)] mb-2">Ya eres Premium</h3>
                  <p className="text-sm text-[var(--content-muted)] font-light mb-6">
                    Tienes acceso completo a todo el contenido de nivel King y Legend. Ya no hay puertas cerradas.
                  </p>
                  <Link
                    href="/doforlove"
                    className="inline-flex items-center gap-2 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-3 hover:opacity-90 transition-opacity"
                  >
                    Ir a Do for Love
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <>
                  {/* Payment card */}
                  <div className="border border-[var(--border-default)] rounded-xl p-8">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-[clamp(2.5rem,5vw,4rem)] font-extralight text-[var(--content-primary)] leading-none">€10</span>
                      <span className="text-[var(--content-muted)] font-light">de por vida</span>
                    </div>
                    <p className="text-sm text-[var(--content-muted)] font-light mb-8">
                      Pago único — nunca más te cobramos nada
                    </p>

                    <AnimatePresence>
                      {checkoutError && (
                        <motion.p
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-sm text-red-400 font-light mb-4"
                        >
                          {checkoutError}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <button
                      onClick={handleCheckout}
                      disabled={isCheckingOut}
                      className="w-full flex items-center justify-center gap-3 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-4 hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isCheckingOut ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Procesando…
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4" />
                          {isAuthenticated ? 'Activar con tarjeta' : 'Entrar para activar'}
                        </>
                      )}
                    </button>
                  </div>

                  {/* Promo code */}
                  <div className="border border-[var(--border-subtle)] rounded-xl p-8">
                    <p className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-4">
                      ¿Tienes un código?
                    </p>

                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => {
                          setPromoCode(e.target.value.toUpperCase())
                          setPromoError('')
                        }}
                        placeholder="HHKH-XXXX-XXXX"
                        className="flex-1 bg-[var(--surface-raised)] border border-[var(--border-subtle)] rounded-full px-5 py-3 text-sm font-light text-[var(--content-primary)] placeholder:text-[var(--content-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors font-mono tracking-wider"
                        onKeyDown={(e) => e.key === 'Enter' && handleRedeemCode()}
                      />
                      <button
                        onClick={handleRedeemCode}
                        disabled={isRedeeming || !promoCode.trim()}
                        className="flex items-center gap-2 text-sm font-light text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-5 py-3 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {isRedeeming ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Canjear'}
                      </button>
                    </div>

                    <AnimatePresence>
                      {promoError && (
                        <motion.p
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-sm text-red-400 font-light mt-3"
                        >
                          {promoError}
                        </motion.p>
                      )}
                      {promoSuccess && (
                        <motion.p
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-sm text-[var(--feedback-success)] font-light mt-3 flex items-center gap-2"
                        >
                          <Check className="w-4 h-4" />
                          ¡Código válido! Activando premium…
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function PricingPage() {
  return (
    <Suspense>
      <PricingContent />
    </Suspense>
  )
}
