'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Cookie, X } from 'lucide-react'

const COOKIE_CONSENT_KEY = 'hhkh-cookie-consent'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Mostrar banner si no hay decisión guardada
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY)
    if (!consent) {
      // Delay para no interferir con la carga inicial
      const timer = setTimeout(() => setVisible(true), 2000)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted')
    setVisible(false)
  }

  const handleReject = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'rejected')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-[9999]"
        >
          <div className="relative bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl p-5 shadow-2xl backdrop-blur-sm">
            {/* Close button */}
            <button
              onClick={handleReject}
              className="absolute top-3 right-3 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-3 mb-4">
              <Cookie className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-medium text-[var(--content-primary)] mb-1">
                  Cookies
                </h3>
                <p className="text-xs text-[var(--content-secondary)] font-light leading-relaxed">
                  Usamos cookies esenciales para autenticación y preferencias de tema.
                  No usamos cookies de publicidad ni de seguimiento.{' '}
                  <Link
                    href="/privacidad#cookies"
                    className="text-[var(--accent)] hover:underline"
                  >
                    Más info
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleAccept}
                className="flex-1 text-xs font-medium text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-4 py-2.5 hover:opacity-90 transition-opacity"
              >
                Aceptar
              </button>
              <button
                onClick={handleReject}
                className="flex-1 text-xs font-medium text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-4 py-2.5 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
              >
                Solo esenciales
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
