'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Crown, Check, ArrowUpRight, Zap, Lock, Loader2, X } from 'lucide-react'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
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

  // Auto-fill promo code from ?code= URL param (e.g. from QR codes)
  useEffect(() => {
    const codeParam = searchParams.get('code')
    if (codeParam) setPromoCode(codeParam.toUpperCase())
  }, [searchParams])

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
      <PageHeader
        backHref="/doforlove"
        backLabel="Do It For Love"
        title="Siguiente nivel"
      />

      <section className="px-6 lg:px-12 py-12 sm:py-20 max-w-[90rem] mx-auto">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: jomorEase }}
            className="mb-12"
          >
            <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-extralight text-[var(--content-primary)] leading-[0.9] tracking-tight">
              Si esto te importa,
              <br />
              <span className="text-[var(--accent)] italic">invértete.</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-[1fr_400px] gap-16 lg:gap-24 items-start">
            {/* Features panel */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: jomorEase, delay: 0.2 }}
              className="space-y-12"
            >
              <div className="space-y-8">
                <div className="flex gap-4">
                  <Crown className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-light text-[var(--content-primary)] mb-2">Acceso a King y Legend</h3>
                    <p className="text-sm text-[var(--content-secondary)] font-light leading-relaxed">
                      Desbloquea el currículo avanzado de las 6 ramas. Sin límites de tiempo ni de nivel.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Zap className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-light text-[var(--content-primary)] mb-2">IA Mentors & Money Brain</h3>
                    <p className="text-sm text-[var(--content-secondary)] font-light leading-relaxed">
                      Usa Street Mentor para analizar tus rimas y Money Brain para entender el negocio real.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Check className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-light text-[var(--content-primary)] mb-2">Certificaciones Oficiales</h3>
                    <p className="text-sm text-[var(--content-secondary)] font-light leading-relaxed">
                      Genera certificados digitales verificados al completar cada rama del conocimiento.
                    </p>
                  </div>
                </div>
              </div>

              <div className="py-8 border-t border-[var(--border-subtle)]">
                <div className="flex items-start gap-3">
                  <Lock className="w-4 h-4 text-[var(--content-muted)] shrink-0 mt-0.5" />
                  <p className="text-sm text-[var(--content-secondary)] font-light">
                    Toy y Writer son gratuitos para siempre. Premium desbloquea King y Legend — el nivel donde está la técnica real.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CTA Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: jomorEase, delay: 0.3 }}
            >
              {isLoading ? (
                <div className="py-16 flex justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-[var(--content-muted)]" />
                </div>
              ) : isPremium ? (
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
                <div className="space-y-8">
                  {/* Payment card */}
                  <div className="border border-[var(--border-default)] rounded-xl p-8">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-[clamp(2.5rem,5vw,4rem)] font-extralight text-[var(--content-primary)] leading-none">€10</span>
                      <span className="text-[var(--content-muted)] font-light">/ año</span>
                    </div>
                    <p className="text-sm text-[var(--content-muted)] font-light mb-8">
                      Suscripción anual — cancela cuando quieras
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

                  {/* Promo Section - Hip Hop Head Highlight */}
                  <div className="p-8 rounded-2xl border border-[var(--accent)]/20 bg-gradient-to-br from-[var(--accent)]/[0.03] to-transparent">
                    <h3 className="text-base font-light text-[var(--accent)] mb-2 flex items-center gap-2">
                      ¿Tienes un código &quot;Hip Hop Head&quot;?
                    </h3>
                    <p className="text-xs text-[var(--content-muted)] font-light mb-5">
                      Si eres artista invitado, canjea tu invitación vitalicia aquí.
                    </p>
                    
                    <div className="flex flex-col gap-3">
                      <input
                        type="text"
                        placeholder="CÓDIGO DE INVITACIÓN"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                        className="w-full bg-[var(--surface-base)] border border-[var(--border-strong)] rounded-full px-5 py-3 text-sm tracking-widest text-[var(--content-primary)] focus:outline-none focus:border-[var(--accent)] transition-all uppercase placeholder:tracking-normal placeholder:text-zinc-700"
                        onKeyDown={(e) => e.key === 'Enter' && handleRedeemCode()}
                      />
                      <button
                        onClick={handleRedeemCode}
                        disabled={isRedeeming || !promoCode.trim()}
                        className="w-full py-3 rounded-full text-xs font-medium border border-[var(--accent)]/40 text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--gray-950)] transition-all flex items-center justify-center gap-2"
                      >
                        {isRedeeming ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Activar Invitación'}
                      </button>
                    </div>

                    <AnimatePresence>
                      {promoError && (
                        <motion.p
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-xs text-red-400 font-light mt-3"
                        >
                          {promoError}
                        </motion.p>
                      )}
                      {promoSuccess && (
                        <motion.p
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-xs text-[var(--accent)] font-light mt-3 flex items-center gap-2"
                        >
                          <Check className="w-3 h-3" />
                          ¡Código válido! Activando premium…
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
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
