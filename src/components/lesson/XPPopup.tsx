'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Zap } from 'lucide-react'

interface XPPopupProps {
  show: boolean
  xp: number
}

export function XPPopup({ show, xp }: XPPopupProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.8 }}
          className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[var(--accent)] text-[var(--gray-950)] font-light py-3 px-6 rounded-full"
        >
          <span className="flex items-center gap-2 text-sm">
            <Zap className="w-4 h-4" />+{xp} XP ganados
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
