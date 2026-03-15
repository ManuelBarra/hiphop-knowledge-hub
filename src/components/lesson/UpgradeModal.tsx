'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Crown, Zap } from 'lucide-react'
import { jomorEase } from '@/lib/motion'

interface UpgradeModalProps {
  show: boolean
  promoCode: string
  promoError: string
  isRedeeming: boolean
  onClose: () => void
  onPromoCodeChange: (value: string) => void
  onRedeem: () => void
}

export function UpgradeModal({
  show,
  promoCode,
  promoError,
  isRedeeming,
  onClose,
  onPromoCodeChange,
  onRedeem,
}: UpgradeModalProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.3, ease: jomorEase }}
            className="relative bg-[var(--surface-base)] border border-[var(--border-subtle)] rounded-xl w-full max-w-md p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <Crown className="w-8 h-8 text-[var(--accent)] mb-4" />
            <h3 className="text-xl font-light text-[var(--content-primary)] mb-2">
              Contenido Premium
            </h3>
            <p className="text-sm text-[var(--content-muted)] font-light mb-8">
              Los niveles King y Legend requieren Premium. Activa tu acceso de por vida por €10
              único o introduce un código.
            </p>

            <a
              href="/pricing"
              className="flex items-center justify-center gap-2 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-3 hover:opacity-90 transition-opacity mb-4 w-full"
            >
              <Zap className="w-4 h-4" />
              Activar Premium — €10 de por vida
            </a>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-px bg-[var(--border-subtle)]" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-[var(--surface-base)] px-4 text-[10px] text-[var(--content-muted)] uppercase tracking-wider">
                  o introduce un código
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => onPromoCodeChange(e.target.value.toUpperCase())}
                placeholder="HHKH-XXXX-XXXX"
                className="flex-1 bg-[var(--surface-raised)] border border-[var(--border-subtle)] rounded-full px-4 py-2.5 text-sm font-light text-[var(--content-primary)] placeholder:text-[var(--content-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors font-mono tracking-wider"
                onKeyDown={(e) => e.key === 'Enter' && onRedeem()}
              />
              <button
                onClick={onRedeem}
                disabled={isRedeeming || !promoCode.trim()}
                className="text-sm font-light text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-4 py-2.5 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all disabled:opacity-40"
              >
                {isRedeeming ? '…' : 'OK'}
              </button>
            </div>

            {promoError && (
              <p className="text-sm text-red-400 font-light mt-3">{promoError}</p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
