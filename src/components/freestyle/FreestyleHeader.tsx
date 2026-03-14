'use client'

import Link from 'next/link'
import { ArrowLeft, Pause, Play, X } from '@phosphor-icons/react'
import { useFreestyleStore } from '@/stores/freestyle-store'
import { RoundTimer } from './RoundTimer'

interface FreestyleHeaderProps {
  timeRemaining: number
  isTimerRunning: boolean
  onPause: () => void
  onResume: () => void
  onExit: () => void
}

export function FreestyleHeader({
  timeRemaining,
  isTimerRunning,
  onPause,
  onResume,
  onExit,
}: FreestyleHeaderProps) {
  const status = useFreestyleStore((s) => s.status)
  const currentRoundIndex = useFreestyleStore((s) => s.currentRoundIndex)
  const rounds = useFreestyleStore((s) => s.rounds)
  const mode = useFreestyleStore((s) => s.mode)
  const getCurrentRound = useFreestyleStore((s) => s.getCurrentRound)
  const currentRound = getCurrentRound()

  const isActive = status === 'playing' || status === 'paused' || status === 'between-rounds'

  return (
    <header className="sticky top-16 sm:top-[72px] lg:top-20 z-30 bg-[var(--surface-base)]/90 backdrop-blur-md border-b border-[var(--border-subtle)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Left: back / round info */}
          <div className="flex items-center gap-3">
            {!isActive ? (
              <Link
                href="/"
                className="flex items-center gap-1.5 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors text-sm"
              >
                <ArrowLeft size={16} />
                <span className="hidden sm:inline">Inicio</span>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider text-[var(--content-muted)]">
                  {mode === 'versus' ? 'VS' : 'Solo'}
                </span>
                <span className="text-xs text-[var(--content-secondary)]">
                  Ronda {currentRoundIndex + 1}/{rounds.length}
                </span>
                {currentRound && (
                  <span className="text-xs font-medium text-[var(--accent)]">
                    {currentRound.label}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Center: title or timer */}
          {isActive ? (
            <RoundTimer
              timeRemaining={timeRemaining}
              totalDuration={currentRound?.durationSeconds ?? 60}
              size="sm"
            />
          ) : (
            <h1 className="text-sm font-medium text-[var(--content-primary)]">
              Freestyle Trainer
            </h1>
          )}

          {/* Right: controls */}
          <div className="flex items-center gap-2">
            {isActive && (
              <>
                <button
                  onClick={status === 'paused' ? onResume : onPause}
                  className="p-2 rounded-lg hover:bg-[var(--surface-overlay)] transition-colors"
                  aria-label={status === 'paused' ? 'Reanudar' : 'Pausar'}
                >
                  {status === 'paused' ? (
                    <Play size={18} weight="fill" className="text-[var(--accent)]" />
                  ) : (
                    <Pause size={18} className="text-[var(--content-muted)]" />
                  )}
                </button>
                <button
                  onClick={onExit}
                  className="p-2 rounded-lg hover:bg-[var(--surface-overlay)] transition-colors"
                  aria-label="Salir"
                >
                  <X size={18} className="text-[var(--content-muted)]" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
