'use client'

import { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TextAa, FloppyDisk, SpinnerGap, CheckCircle } from '@phosphor-icons/react'
import { useSession } from 'next-auth/react'
import { useBarAnalyzerStore } from '@/stores/bar-analyzer-store'
import { MetricsDashboard } from './MetricsDashboard'
import { RhymeGroups } from './RhymeGroups'
import { VerseList } from './VerseList'
import { FiguresSection } from './FiguresSection'
import type { RhymeQuality } from '@/lib/bar-analyzer/types'

const QUALITY_CONFIG: Record<RhymeQuality, { short: string; color: string }> = {
  consonante: { short: 'C', color: '#10b981' },
  asonante:   { short: 'A', color: '#f59e0b' },
  atenuada:   { short: 'T', color: '#3b82f6' },
  simulada:   { short: 'S', color: '#8b5cf6' },
}

export function ResultsPanel() {
  const { data: session } = useSession()
  const result = useBarAnalyzerStore((s) => s.result)
  const status = useBarAnalyzerStore((s) => s.status)
  const save = useBarAnalyzerStore((s) => s.save)

  const isSaving = status === 'saving'
  const isSaved = status === 'saved'

  // Quality breakdown counts
  const qualityCounts = useMemo(() => {
    if (!result) return null
    const endRhymes = result.rhymeMatches.filter((m) => m.lineA !== m.lineB)
    const counts: Record<RhymeQuality, number> = { consonante: 0, asonante: 0, atenuada: 0, simulada: 0 }
    for (const m of endRhymes) counts[m.quality]++
    return { counts, total: endRhymes.length }
  }, [result])

  return (
    <div className="h-full overflow-y-auto">
      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center h-full min-h-[200px] sm:min-h-[400px] text-center"
          >
            <div className="w-16 h-16 rounded-full border border-[var(--border-default)] flex items-center justify-center mb-4">
              <TextAa size={24} className="text-[var(--content-muted)]" />
            </div>
            <p className="text-sm text-[var(--content-tertiary)] font-light">Empieza a escribir para ver el análisis</p>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            {/* Metrics dashboard */}
            <MetricsDashboard result={result} />

            {/* Quality breakdown bar */}
            {qualityCounts && qualityCounts.total > 0 && (
              <div className="flex flex-col gap-1.5 px-3 py-3 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl">
                <p className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-widest mb-1">Calidad de rimas</p>
                {(['consonante', 'asonante', 'atenuada', 'simulada'] as RhymeQuality[]).map((q) => {
                  const count = qualityCounts.counts[q]
                  if (!count) return null
                  return (
                    <div key={q} className="flex items-center gap-1.5">
                      <span
                        className="text-[10px] font-mono w-3 flex-shrink-0"
                        style={{ color: QUALITY_CONFIG[q].color }}
                      >
                        {QUALITY_CONFIG[q].short}
                      </span>
                      <div className="flex-1 h-1 bg-[var(--surface-overlay)] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(count / qualityCounts.total) * 100}%`,
                            backgroundColor: QUALITY_CONFIG[q].color,
                          }}
                        />
                      </div>
                      <span className="text-[9px] text-[var(--content-tertiary)] tabular-nums w-3 text-right">{count}</span>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Rhyme groups + scheme + multis */}
            <RhymeGroups result={result} />

            {/* Verse-by-verse */}
            <VerseList result={result} />

            {/* Rhetorical figures */}
            <FiguresSection figures={result.figures} />

            {/* Save button */}
            {session ? (
              <button
                onClick={save}
                disabled={isSaving || isSaved}
                className={`flex items-center gap-2 text-xs px-4 py-2 rounded-full transition-all ${
                  isSaved
                    ? 'text-emerald-400 border border-emerald-400/30 cursor-default'
                    : 'text-[var(--content-secondary)] border border-[var(--border-default)] hover:text-[var(--content-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {isSaving ? (
                  <SpinnerGap size={13} className="animate-spin" />
                ) : isSaved ? (
                  <CheckCircle size={13} />
                ) : (
                  <FloppyDisk size={13} />
                )}
                {isSaved ? 'Guardado' : 'Guardar análisis'}
              </button>
            ) : (
              <p className="text-xs text-[var(--content-muted)]">
                <a href="/auth/login" className="text-[var(--accent)] hover:underline">Inicia sesión</a> para guardar
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
