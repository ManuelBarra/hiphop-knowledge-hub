'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from '@phosphor-icons/react'
import { useFreestyleStore } from '@/stores/freestyle-store'

interface BetweenRoundsProps {
  onContinue: () => void
}

export function BetweenRounds({ onContinue }: BetweenRoundsProps) {
  const currentRoundIndex = useFreestyleStore((s) => s.currentRoundIndex)
  const getCurrentRound = useFreestyleStore((s) => s.getCurrentRound)
  const rounds = useFreestyleStore((s) => s.rounds)
  const currentRound = getCurrentRound()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center min-h-[60vh] gap-8"
    >
      <div className="text-center">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--content-muted)]">
          Siguiente ronda
        </span>
        <p className="text-lg font-medium text-[var(--content-primary)] mt-1">
          {currentRoundIndex + 1} de {rounds.length}
        </p>
      </div>

      {currentRound && (
        <div className="text-center">
          <p className="text-3xl font-bold text-[var(--accent)]">
            {currentRound.label}
          </p>
          <p className="text-sm text-[var(--content-muted)] mt-2">
            {currentRound.durationSeconds} segundos
          </p>
        </div>
      )}

      <motion.button
        onClick={onContinue}
        className="px-8 py-3 bg-[var(--accent)] text-[var(--surface-base)] rounded-xl
          font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
        whileTap={{ scale: 0.97 }}
      >
        Empezar ronda
        <ArrowRight size={18} />
      </motion.button>
    </motion.div>
  )
}
