'use client'

import { useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Microphone, Fire, MaskHappy, Cube, Crown } from '@phosphor-icons/react'
import { useFreestyleStore } from '@/stores/freestyle-store'
import { getRoundTypeInfo } from '@/data/freestyle/rounds'
import { RoundTimer } from './RoundTimer'
import { WordDisplay } from './WordDisplay'

interface ActiveRoundProps {
  timeRemaining: number
  totalDuration: number
}

export function ActiveRound({ timeRemaining, totalDuration }: ActiveRoundProps) {
  const status = useFreestyleStore((s) => s.status)
  const getCurrentRound = useFreestyleStore((s) => s.getCurrentRound)
  const currentWord = useFreestyleStore((s) => s.currentWord)
  const currentTheme = useFreestyleStore((s) => s.currentTheme)
  const currentCharacter = useFreestyleStore((s) => s.currentCharacter)
  const currentObject = useFreestyleStore((s) => s.currentObject)
  const nextWord = useFreestyleStore((s) => s.nextWord)
  const currentRoundIndex = useFreestyleStore((s) => s.currentRoundIndex)

  const currentRound = getCurrentRound()
  const wordIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Auto-rotate words based on wordIntervalMs
  useEffect(() => {
    if (!currentRound) return
    const info = getRoundTypeInfo(currentRound.type)

    if (status === 'playing' && currentRound.wordIntervalMs && (info.hasWords || info.hasObject)) {
      wordIntervalRef.current = setInterval(() => {
        nextWord()
      }, currentRound.wordIntervalMs)
    }

    return () => {
      if (wordIntervalRef.current) {
        clearInterval(wordIntervalRef.current)
        wordIntervalRef.current = null
      }
    }
  }, [status, currentRound, nextWord])

  // Vibration on low time (mobile)
  useEffect(() => {
    if (timeRemaining <= 3 && timeRemaining > 0 && status === 'playing') {
      if (navigator.vibrate) {
        navigator.vibrate(100)
      }
    }
  }, [Math.ceil(timeRemaining), status])

  if (!currentRound) return null

  const info = getRoundTypeInfo(currentRound.type)
  const isPaused = status === 'paused'

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 px-4">
      {/* Paused overlay */}
      <AnimatePresence>
        {isPaused && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 bg-[var(--surface-base)]/80 backdrop-blur-sm
              flex items-center justify-center"
          >
            <p className="text-3xl font-bold text-[var(--content-muted)]">PAUSA</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Round type label */}
      <motion.div
        key={currentRoundIndex}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--content-muted)]">
          Ronda {currentRoundIndex + 1}
        </span>
        <p className="text-sm font-medium text-[var(--accent)] mt-1">
          {currentRound.label}
        </p>
      </motion.div>

      {/* Timer */}
      <RoundTimer
        timeRemaining={timeRemaining}
        totalDuration={totalDuration}
        size="lg"
      />

      {/* Content based on round type */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6 w-full">
        {/* Word display */}
        {info.hasWords && currentWord && (
          <WordDisplay word={currentWord} />
        )}

        {/* Theme display */}
        {info.hasTheme && currentTheme && (
          <div className="text-center">
            <p className="text-3xl sm:text-4xl font-bold text-[var(--content-primary)]">
              {currentTheme.name}
            </p>
            <p className="text-sm text-[var(--content-muted)] mt-2">
              {currentTheme.description}
            </p>
          </div>
        )}

        {/* Character display */}
        {info.hasCharacter && currentCharacter && (
          <div className="text-center space-y-4">
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-2xl font-bold text-[var(--accent)]">{currentCharacter.nameA}</p>
              </div>
              <MaskHappy size={32} className="text-[var(--content-muted)]" />
              <div className="text-left">
                <p className="text-2xl font-bold text-rose-400">{currentCharacter.nameB}</p>
              </div>
            </div>
            <p className="text-xs text-[var(--content-muted)]">{currentCharacter.context}</p>
          </div>
        )}

        {/* Object display */}
        {info.hasObject && currentObject && (
          <div className="text-center">
            <p className="text-6xl mb-2">{currentObject.emoji}</p>
            <p className="text-2xl font-bold text-[var(--content-primary)]">{currentObject.name}</p>
          </div>
        )}

        {/* Acapella / Free mode — minimal UI */}
        {currentRound.type === 'acapella' && (
          <div className="text-center">
            <Microphone size={48} weight="fill" className="text-[var(--accent)] mx-auto" />
            <p className="text-lg text-[var(--content-muted)] mt-4">Solo tu voz</p>
          </div>
        )}

        {currentRound.type === 'free' && (
          <div className="text-center">
            <Fire size={48} weight="fill" className="text-[var(--accent)] mx-auto" />
            <p className="text-lg text-[var(--content-muted)] mt-4">A sangre</p>
          </div>
        )}

        {/* Deluxe: shows word + theme + object */}
        {currentRound.type === 'deluxe' && (
          <div className="text-center">
            <Crown size={32} weight="fill" className="text-amber-400 mx-auto mb-2" />
            <p className="text-[10px] uppercase tracking-wider text-[var(--content-muted)]">
              Modo Deluxe
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
