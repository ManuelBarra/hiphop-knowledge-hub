'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Crown, Check, ArrowUpRight, Loader2 } from 'lucide-react'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import { useUserProgress } from '@/lib/hooks/useUserProgress'
import { jomorEase } from '@/lib/motion'

function PricingContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { isPremium, isAuthenticated, isLoading } = useUserProgress()

  const [promoCode, setPromoCode] = useState('')
  const [isRedeeming, setIsRedeeming] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [promoSuccess, setPromoSuccess] = useState(false)

  // Auto-fill promo code from ?code= URL param (e.g. from QR codes)
  useEffect(() => {
    const codeParam = searchParams.get('code')
    if (codeParam) setPromoCode(codeParam.toUpperCase())
  }, [searchParams])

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
              El currículo es gratis.
              <br />
              <span className="text-[var(--accent)] italic">Siempre lo fue.</span>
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
                  <Check className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-light text-[var(--content-primary)] mb-2">Las 6 ramas, sin costo</h3>
                    <p className="text-sm text-[var(--content-secondary)] font-light leading-relaxed">
                      Todo el currículo — Toy, Writer, King y Legend — está abierto para cualquiera con cuenta.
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
                  <Check className="w-4 h-4 text-[var(--content-muted)] shrink-0 mt-0.5" />
                  <p className="text-sm text-[var(--content-secondary)] font-light">
                    El contenido se libera lección por lección a medida que avanzas — no por pago, por progreso.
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
                  <h3 className="text-xl font-light text-[var(--content-primary)] mb-2">Eres Hip Hop Head</h3>
                  <p className="text-sm text-[var(--content-muted)] font-light mb-6">
                    Tienes acceso lifetime a Hip Hop Heads. El currículo, como para todos, se va desbloqueando lección por lección.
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
                  <div className="border border-[var(--border-default)] rounded-xl p-8 text-center">
                    <Check className="w-8 h-8 text-[var(--accent)] mx-auto mb-4" />
                    <p className="text-sm text-[var(--content-secondary)] font-light mb-6">
                      No hay nada que pagar. Crea tu cuenta y empieza cuando quieras.
                    </p>
                    <Link
                      href={isAuthenticated ? '/doforlove' : '/auth/login?callbackUrl=/doforlove'}
                      className="inline-flex items-center justify-center gap-2 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-3 hover:opacity-90 transition-opacity w-full"
                    >
                      {isAuthenticated ? 'Ir a Do for Love' : 'Crear cuenta gratis'}
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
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
