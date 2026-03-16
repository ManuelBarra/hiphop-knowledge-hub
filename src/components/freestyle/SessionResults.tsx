'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trophy, ArrowClockwise, Gear } from '@phosphor-icons/react'
import { useFreestyleStore } from '@/stores/freestyle-store'

interface SessionResultsProps {
  onNewSession: () => void
  onReplay: () => void
}

export function SessionResults({ onNewSession, onReplay }: SessionResultsProps) {
  const rounds = useFreestyleStore((s) => s.rounds)
  const wordsUsed = useFreestyleStore((s) => s.wordsUsed)
  const mode = useFreestyleStore((s) => s.mode)
  const coinTossResult = useFreestyleStore((s) => s.coinTossResult)
  const beatId = useFreestyleStore((s) => s.beatId)
  const totalDuration = rounds.reduce((sum, r) => sum + r.durationSeconds, 0)

  // Save session to DB when results screen mounts (fire and forget)
  useEffect(() => {
    if (totalDuration < 10) return
    fetch('/api/tools/freestyle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        beatId,
        durationSec: totalDuration,
        wordsUsed: Array.from(wordsUsed),
        mode,
        roundTypes: rounds.map((r) => r.type),
      }),
    }).catch(() => {})
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const minutes = Math.floor(totalDuration / 60)
  const seconds = totalDuration % 60

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto text-center space-y-8"
    >
      {/* Trophy */}
      <div>
        <Trophy size={64} weight="fill" className="text-amber-400 mx-auto" />
        <h2 className="text-2xl font-bold text-[var(--content-primary)] mt-4">
          Sesión completada
        </h2>
        <p className="text-sm text-[var(--content-muted)] mt-1">Eso es práctica real. Aquí se crece.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-subtle)]">
          <p className="text-2xl font-bold text-[var(--accent)]">{rounds.length}</p>
          <p className="text-xs text-[var(--content-muted)]">Rondas</p>
        </div>
        <div className="p-4 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-subtle)]">
          <p className="text-2xl font-bold text-[var(--accent)]">
            {minutes}:{seconds.toString().padStart(2, '0')}
          </p>
          <p className="text-xs text-[var(--content-muted)]">Duración</p>
        </div>
        <div className="p-4 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-subtle)]">
          <p className="text-2xl font-bold text-[var(--accent)]">{wordsUsed.size}</p>
          <p className="text-xs text-[var(--content-muted)]">Palabras</p>
        </div>
        <div className="p-4 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-subtle)]">
          <p className="text-2xl font-bold text-[var(--accent)] capitalize">{mode}</p>
          <p className="text-xs text-[var(--content-muted)]">Modo</p>
        </div>
      </div>

      {/* Round breakdown */}
      <div className="space-y-2 text-left">
        <p className="text-xs uppercase tracking-wider text-[var(--content-muted)]">Rondas</p>
        {rounds.map((round, i) => (
          <div
            key={`${round.type}-${i}`}
            className="flex items-center justify-between p-3 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-subtle)]"
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[var(--content-muted)]">{i + 1}</span>
              <span className="text-sm text-[var(--content-primary)]">{round.label}</span>
            </div>
            <span className="text-xs text-[var(--content-tertiary)]">{round.durationSeconds}s</span>
          </div>
        ))}
      </div>

      {mode === 'versus' && coinTossResult && (
        <p className="text-sm text-[var(--content-secondary)]">
          Rapper <span className="font-bold text-[var(--accent)]">{coinTossResult}</span> ganó el sorteo
        </p>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onReplay}
          className="flex-1 py-3 px-4 bg-[var(--accent)] text-[var(--surface-base)] rounded-xl
            font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <ArrowClockwise size={18} />
          Otra vez
        </button>
        <button
          onClick={onNewSession}
          className="flex-1 py-3 px-4 bg-[var(--surface-raised)] border border-[var(--border-subtle)]
            text-[var(--content-primary)] rounded-xl font-medium
            flex items-center justify-center gap-2 hover:bg-[var(--surface-overlay)] transition-colors"
        >
          <Gear size={18} />
          Nueva config
        </button>
      </div>
    </motion.div>
  )
}
