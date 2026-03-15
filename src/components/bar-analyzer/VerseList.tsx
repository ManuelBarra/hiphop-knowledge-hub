'use client'

import type { AnalysisResult, RhymeQuality, RhymeMatch } from '@/lib/bar-analyzer/types'

const QUALITY_CONFIG: Record<RhymeQuality, { short: string; color: string }> = {
  consonante: { short: 'C', color: '#10b981' },
  asonante:   { short: 'A', color: '#f59e0b' },
  atenuada:   { short: 'T', color: '#8b5cf6' },
  simulada:   { short: 'S', color: '#3b82f6' },
}

function SyllableBar({ count, avg }: { count: number; avg: number }) {
  const max = Math.max(avg * 1.5, count, 14)
  const pct = (count / max) * 100
  const diff = count - avg
  const color = Math.abs(diff) <= 1 ? '#10b981' : Math.abs(diff) <= 3 ? '#f59e0b' : '#f43f5e'

  return (
    <div className="flex items-center gap-2 flex-1 min-w-0">
      <div className="flex-1 h-1 bg-[var(--surface-overlay)] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-[10px] font-mono w-5 text-right" style={{ color }}>
        {count}
      </span>
    </div>
  )
}

function getVerseRhymeQuality(
  lineIdx: number,
  matches: RhymeMatch[],
): RhymeQuality | null {
  const match = matches.find((m) => m.lineA === lineIdx || m.lineB === lineIdx)
  return match?.quality ?? null
}

function getVerseColor(
  lineIdx: number,
  result: AnalysisResult,
): string | null {
  for (const [clusterId, lines] of result.rhymeClusters) {
    if (lines.length >= 2 && lines.includes(lineIdx)) {
      return result.clusterColors.get(clusterId) || null
    }
  }
  return null
}

interface VerseListProps {
  result: AnalysisResult
}

export function VerseList({ result }: VerseListProps) {
  return (
    <div>
      <p className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-widest mb-3">
        Análisis verso a verso
      </p>
      <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl p-4 divide-y divide-[var(--border-default)]/40">
        {result.verses.map((verse, i) => {
          const quality = getVerseRhymeQuality(i, result.rhymeMatches)
          const color = getVerseColor(i, result)
          const label = result.schemeLabels[i]

          return (
            <div key={i} className="flex items-start gap-2 py-2">
              {/* Line number */}
              <span className="text-[10px] font-mono text-[var(--content-muted)] w-4 flex-shrink-0 mt-1 text-right">
                {i + 1}
              </span>

              {/* Scheme label */}
              <span
                className="text-[10px] font-mono w-4 flex-shrink-0 mt-1 font-semibold text-center"
                style={{ color: color || '#3f3f46' }}
              >
                {label}
              </span>

              {/* Color bar */}
              <div
                className="w-0.5 self-stretch rounded-full flex-shrink-0 transition-colors duration-300"
                style={{ backgroundColor: color || 'var(--border-subtle)' }}
              />

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[var(--content-secondary)] font-light leading-relaxed truncate">
                  {verse.text}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <SyllableBar count={verse.syllables} avg={result.avgSyllables} />
                  {quality && (
                    <span
                      className="text-[9px] font-mono px-1 rounded"
                      style={{
                        color: QUALITY_CONFIG[quality].color,
                        backgroundColor: QUALITY_CONFIG[quality].color + '15',
                      }}
                    >
                      {QUALITY_CONFIG[quality].short}
                    </span>
                  )}
                  {verse.sinalefas.length > 0 && (
                    <span className="text-[9px] text-[var(--content-tertiary)]" title="Sinalefas detectadas">
                      ∪{verse.sinalefas.length}
                    </span>
                  )}
                  {verse.accentCompensation !== 0 && (
                    <span className="text-[9px] text-[var(--content-tertiary)]" title="Compensación acentual">
                      {verse.accentCompensation > 0 ? '+' : ''}{verse.accentCompensation}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
