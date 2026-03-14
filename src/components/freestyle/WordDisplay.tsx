'use client'

import { AnimatePresence, motion } from 'framer-motion'
import type { FreestyleWord } from '@/types'

interface WordDisplayProps {
  word: FreestyleWord | null
  bpm?: number
}

export function WordDisplay({ word }: WordDisplayProps) {
  if (!word) return null

  const categoryColors: Record<string, string> = {
    sustantivo: 'text-[var(--accent)]',
    verbo: 'text-emerald-400',
    adjetivo: 'text-amber-400',
    lugar: 'text-sky-400',
    concepto: 'text-violet-400',
    hiphop: 'text-rose-400',
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <AnimatePresence mode="wait">
        <motion.div
          key={word.word}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="text-center"
        >
          <p className={`text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight ${categoryColors[word.category] ?? 'text-[var(--content-primary)]'}`}>
            {word.word}
          </p>
        </motion.div>
      </AnimatePresence>

      <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--content-muted)]">
        {word.category}
      </span>
    </div>
  )
}
