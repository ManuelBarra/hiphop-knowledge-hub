'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useFreestyleStore } from '@/stores/freestyle-store'

interface CoinTossProps {
  onComplete: () => void
}

export function CoinToss({ onComplete }: CoinTossProps) {
  const [isFlipping, setIsFlipping] = useState(false)
  const coinToss = useFreestyleStore((s) => s.coinToss)
  const result = useFreestyleStore((s) => s.coinTossResult)

  const handleFlip = () => {
    setIsFlipping(true)
    coinToss()
    setTimeout(() => {
      setIsFlipping(false)
    }, 1500)
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <h2 className="text-xl font-light text-[var(--content-secondary)]">
        Lanzamiento de moneda
      </h2>

      <AnimatePresence mode="wait">
        {!result && !isFlipping && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleFlip}
            className="w-28 h-28 rounded-full bg-gradient-to-br from-amber-400 to-amber-600
              flex items-center justify-center text-3xl font-bold text-amber-900
              shadow-lg hover:shadow-xl transition-shadow"
          >
            VS
          </motion.button>
        )}

        {isFlipping && (
          <motion.div
            className="w-28 h-28 rounded-full bg-gradient-to-br from-amber-400 to-amber-600
              flex items-center justify-center text-3xl font-bold text-amber-900 shadow-lg"
            animate={{
              rotateY: [0, 360, 720, 1080, 1440],
              scale: [1, 1.2, 1, 1.2, 1],
            }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          >
            ?
          </motion.div>
        )}

        {result && !isFlipping && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-amber-400 to-amber-600
              flex items-center justify-center text-3xl font-bold text-amber-900 shadow-lg">
              {result}
            </div>
            <p className="text-lg text-[var(--content-primary)]">
              <span className="font-bold text-[var(--accent)]">Rapper {result}</span> empieza
            </p>
            <button
              onClick={onComplete}
              className="px-6 py-2 bg-[var(--accent)] text-[var(--surface-base)] rounded-lg
                text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Continuar
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
