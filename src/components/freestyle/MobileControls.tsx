'use client'

import { Play, Pause, SkipForward, Stop } from '@phosphor-icons/react'
import { useFreestyleStore } from '@/stores/freestyle-store'

interface MobileControlsProps {
  isTimerRunning: boolean
  onPause: () => void
  onResume: () => void
  onNextRound: () => void
  onStop: () => void
}

export function MobileControls({ isTimerRunning, onPause, onResume, onNextRound, onStop }: MobileControlsProps) {
  const status = useFreestyleStore((s) => s.status)
  const currentRoundIndex = useFreestyleStore((s) => s.currentRoundIndex)
  const rounds = useFreestyleStore((s) => s.rounds)

  const isLastRound = currentRoundIndex >= rounds.length - 1

  if (status !== 'playing' && status !== 'paused' && status !== 'between-rounds') {
    return null
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden
      bg-[var(--surface-base)]/95 backdrop-blur-md border-t border-[var(--border-subtle)]
      pb-[env(safe-area-inset-bottom)]"
    >
      <div className="flex items-center justify-center gap-6 py-3 px-4">
        {/* Stop */}
        <button
          onClick={onStop}
          className="p-3 rounded-full bg-[var(--surface-overlay)] text-[var(--content-muted)]
            hover:text-[var(--error)] transition-colors"
          aria-label="Terminar sesión"
        >
          <Stop size={20} weight="fill" />
        </button>

        {/* Play/Pause */}
        <button
          onClick={status === 'paused' ? onResume : onPause}
          className="p-4 rounded-full bg-[var(--accent)] text-[var(--surface-base)]
            hover:opacity-90 transition-opacity"
          aria-label={status === 'paused' ? 'Reanudar' : 'Pausar'}
        >
          {status === 'paused' ? (
            <Play size={24} weight="fill" />
          ) : (
            <Pause size={24} weight="fill" />
          )}
        </button>

        {/* Next round */}
        <button
          onClick={onNextRound}
          disabled={isLastRound && status !== 'between-rounds'}
          className="p-3 rounded-full bg-[var(--surface-overlay)] text-[var(--content-muted)]
            hover:text-[var(--content-primary)] transition-colors
            disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Siguiente ronda"
        >
          <SkipForward size={20} weight="fill" />
        </button>
      </div>
    </div>
  )
}
