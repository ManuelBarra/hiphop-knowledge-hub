'use client'

/**
 * AgentOfferModal — Money Brain AI offer presentation component.
 *
 * Displays personalized premium upgrade offers triggered by the Money Brain agent.
 * Shows urgency indicators, the personalized message, and Stripe checkout CTA.
 * Designed to be minimally intrusive but highly converting.
 */

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { MoneyBrainOffer } from '@/lib/agents/core/agent-types'

interface AgentOfferModalProps {
  offer: (MoneyBrainOffer & { offerId?: string }) | null
  onAccept: () => void
  onDismiss: () => void
}

const OFFER_ICONS: Record<string, string> = {
  course_premium: '🎓',
  mentoria: '🎤',
  certificate: '🏆',
  community: '🌍',
  graffiti_skin: '🎨',
}

const URGENCY_COLORS: Record<string, string> = {
  high: '#ff4444',
  medium: '#ff8800',
  low: '#00cc88',
}

export function AgentOfferModal({ offer, onAccept, onDismiss }: AgentOfferModalProps) {
  const dismissRef = useRef<HTMLButtonElement>(null)

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && offer?.shouldOffer) onDismiss()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [offer, onDismiss])

  if (!offer?.shouldOffer) return null

  const icon = OFFER_ICONS[offer.offerType ?? 'course_premium'] ?? '🔥'
  const urgencyColor = URGENCY_COLORS[offer.urgency ?? 'low']

  return (
    <AnimatePresence>
      {offer.shouldOffer && (
        <>
          {/* Backdrop */}
          <motion.div
            id="agent-offer-backdrop"
            className="agent-offer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onDismiss}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(4px)',
              zIndex: 9998,
            }}
          />

          {/* Modal */}
          <motion.div
            id="agent-offer-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="offer-headline"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            style={{
              position: 'fixed',
              bottom: '2rem',
              right: '2rem',
              width: 'min(420px, calc(100vw - 2rem))',
              background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)',
              border: `1px solid ${urgencyColor}40`,
              borderRadius: '1.25rem',
              padding: '1.75rem',
              zIndex: 9999,
              boxShadow: `0 0 40px ${urgencyColor}20, 0 20px 60px rgba(0,0,0,0.5)`,
            }}
          >
            {/* Urgency indicator */}
            {offer.urgency === 'high' && (
              <motion.div
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: urgencyColor,
                }}
              />
            )}

            {/* Icon + Close */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <span style={{ fontSize: '2rem' }}>{icon}</span>
              <button
                ref={dismissRef}
                onClick={onDismiss}
                aria-label="Cerrar oferta"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#666',
                  fontSize: '1.25rem',
                  cursor: 'pointer',
                  lineHeight: 1,
                  padding: '0.25rem',
                }}
              >
                ✕
              </button>
            </div>

            {/* Headline */}
            <h3
              id="offer-headline"
              style={{
                fontSize: '1.15rem',
                fontWeight: 700,
                color: '#fff',
                marginBottom: '0.5rem',
                marginTop: 0,
                lineHeight: 1.3,
              }}
            >
              {offer.headline}
            </h3>

            {/* Message */}
            <p
              style={{
                fontSize: '0.9rem',
                color: '#aaa',
                marginBottom: '1.25rem',
                lineHeight: 1.5,
              }}
            >
              {offer.message}
            </p>

            {/* Agent signature */}
            <p
              style={{
                fontSize: '0.7rem',
                color: '#555',
                marginBottom: '1rem',
                fontStyle: 'italic',
              }}
            >
              💡 Money Brain AI — personalizado para tu progreso
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <motion.button
                id="agent-offer-accept-btn"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onAccept}
                style={{
                  flex: 1,
                  padding: '0.75rem 1rem',
                  background: `linear-gradient(135deg, ${urgencyColor} 0%, ${urgencyColor}cc 100%)`,
                  border: 'none',
                  borderRadius: '0.75rem',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  letterSpacing: '0.02em',
                }}
              >
                {offer.cta ?? 'Ver planes'}
              </motion.button>

              <motion.button
                id="agent-offer-dismiss-btn"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onDismiss}
                style={{
                  padding: '0.75rem 1rem',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '0.75rem',
                  color: '#888',
                  fontWeight: 500,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                }}
              >
                Ahora no
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
