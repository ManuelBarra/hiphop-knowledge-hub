'use client'

import type { AnalysisOutput, LineResult, RhymeCluster, WordDisplay } from '@/lib/bar-analyzer/types'

// ─── Helpers ─────────────────────────────────────────────────────

function accentBadge(compensation: number): string | null {
  if (compensation === 1) return '+1'
  if (compensation === -1) return '-1'
  if (compensation === -2) return '-2'
  return null
}

// ─── WordToken ────────────────────────────────────────────────────

interface WordTokenProps {
  word: WordDisplay
  isLast: boolean
  color: string | null
}

function WordToken({ word, isLast, color }: WordTokenProps) {
  const display = word.hyphenated || word.raw

  return (
    <>
      <span
        style={
          isLast && color
            ? { color, fontWeight: 600 }
            : undefined
        }
      >
        {display}
      </span>
      {word.sinalefaAfter && (
        <span
          aria-label="sinalefa"
          className="text-[0.65em] text-[var(--content-tertiary)] mx-[1px] select-none"
        >
          ⌣
        </span>
      )}
      {!word.sinalefaAfter && !isLast && (
        <span className="inline-block w-[1ch]" />
      )}
    </>
  )
}

// ─── LineRow ──────────────────────────────────────────────────────

interface LineRowProps {
  line: LineResult
  verseNumber: number | null // null for empty lines
}

function LineRow({ line, verseNumber }: LineRowProps) {
  if (line.isEmpty) {
    return <div className="h-4" aria-hidden="true" />
  }

  const accent = accentBadge(line.accentCompensation)

  return (
    <div className="flex items-baseline gap-3 py-[3px] group">
      {/* Verse number */}
      <span className="w-6 shrink-0 text-right text-xs text-[var(--content-tertiary)] tabular-nums select-none">
        {verseNumber}
      </span>

      {/* Words */}
      <span className="flex-1 font-mono text-sm leading-relaxed text-[var(--content-primary)] flex flex-wrap gap-y-[2px]">
        {line.words.map((word, idx) => (
          <WordToken
            key={idx}
            word={word}
            isLast={idx === line.words.length - 1}
            color={line.clusterColor}
          />
        ))}
      </span>

      {/* Metric syllable count */}
      <span className="shrink-0 text-xs text-[var(--content-tertiary)] tabular-nums w-6 text-right">
        {line.metricSyllables}
        {accent && (
          <span className="text-[0.8em] text-[var(--content-tertiary)] ml-[1px]">
            {accent}
          </span>
        )}
      </span>

      {/* Rhyme label */}
      <span className="shrink-0 w-5 text-center">
        {line.rhymeLabel && (
          <span
            className="text-xs font-bold tabular-nums"
            style={{ color: line.clusterColor ?? undefined }}
          >
            {line.rhymeLabel}
          </span>
        )}
      </span>
    </div>
  )
}

// ─── RhymeLegend ─────────────────────────────────────────────────

interface RhymeLegendProps {
  clusters: RhymeCluster[]
}

function RhymeLegend({ clusters }: RhymeLegendProps) {
  if (clusters.length === 0) return null

  return (
    <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-3">
      {clusters.map((cluster) => (
        <div key={cluster.id} className="flex items-center gap-1.5">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: cluster.color }}
          />
          <span
            className="text-xs font-bold"
            style={{ color: cluster.color }}
          >
            {cluster.label}
          </span>
          <span className="text-xs text-[var(--content-tertiary)]">
            ({cluster.lineIndices.length} versos)
          </span>
        </div>
      ))}
    </div>
  )
}

// ─── SyllableDisplay ─────────────────────────────────────────────

interface SyllableDisplayProps {
  result: AnalysisOutput
}

export function SyllableDisplay({ result }: SyllableDisplayProps) {
  let verseCounter = 0

  return (
    <div>
      {/* Column headers */}
      <div className="flex items-baseline gap-3 mb-2 pb-2 border-b border-[var(--border-subtle)]">
        <span className="w-6 shrink-0" />
        <span className="flex-1 text-[10px] uppercase tracking-widest text-[var(--content-tertiary)]">
          Verso
        </span>
        <span className="shrink-0 w-6 text-right text-[10px] uppercase tracking-widest text-[var(--content-tertiary)]">
          Síl
        </span>
        <span className="shrink-0 w-5 text-center text-[10px] uppercase tracking-widest text-[var(--content-tertiary)]">
          Rima
        </span>
      </div>

      {/* Lines */}
      {result.lines.map((line, idx) => {
        let num: number | null = null
        if (!line.isEmpty) {
          verseCounter++
          num = verseCounter
        }
        return (
          <LineRow
            key={idx}
            line={line}
            verseNumber={num}
          />
        )
      })}

      {/* Stats */}
      <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-4 text-xs text-[var(--content-secondary)]">
        <span>
          <span className="text-[var(--content-tertiary)]">Barras: </span>
          <span className="font-semibold text-[var(--content-primary)]">{result.totalBars}</span>
        </span>
        <span>
          <span className="text-[var(--content-tertiary)]">Sílabas promedio: </span>
          <span className="font-semibold text-[var(--content-primary)]">{result.avgSyllables}</span>
        </span>
        {result.scheme && (
          <span>
            <span className="text-[var(--content-tertiary)]">Esquema: </span>
            <span className="font-semibold text-[var(--content-primary)]">{result.scheme}</span>
          </span>
        )}
      </div>

      <RhymeLegend clusters={result.clusters} />
    </div>
  )
}
