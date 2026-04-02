'use client'

import type { AnalysisOutput, LineResult, RhymeCluster, WordDisplay, InternalRhyme } from '@/lib/bar-analyzer/types'

// ─── Accentuation label ─────────────────────────────────────────

type AccentInfo = { label: string; short: string; color: string }

function accentInfo(compensation: number): AccentInfo {
  if (compensation === 1)  return { label: 'Aguda',          short: 'ag',  color: '#fbbf24' }
  if (compensation === -1) return { label: 'Esdrújula',      short: 'ésd', color: '#60a5fa' }
  if (compensation === -2) return { label: 'Sobreesdrújula', short: 'sesd',color: '#a78bfa' }
  return                          { label: 'Llana',          short: 'll',  color: 'var(--content-tertiary)' }
}

// Cycling palette for internal rhyme colors (distinct from end-rhyme cluster colors)
const INTERNAL_COLORS = ['#a78bfa', '#34d399', '#fb923c', '#f472b6', '#60a5fa', '#fbbf24']

// ─── WordToken ────────────────────────────────────────────────────

interface WordTokenProps {
  word: WordDisplay
  wordIndex: number
  isLast: boolean
  clusterColor: string | null
  internalRhymes: InternalRhyme[]
}

function WordToken({ word, wordIndex, isLast, clusterColor, internalRhymes }: WordTokenProps) {
  const display = word.hyphenated || word.raw

  const internalIdx = internalRhymes.findIndex(
    (r) => r.wordIndexA === wordIndex || r.wordIndexB === wordIndex,
  )
  const internalColor = internalIdx >= 0 ? INTERNAL_COLORS[internalIdx % INTERNAL_COLORS.length] : null
  const internalRhyme = internalIdx >= 0 ? internalRhymes[internalIdx] : null

  const textStyle = isLast && clusterColor
    ? { color: clusterColor, fontWeight: 600 }
    : internalColor
    ? { color: internalColor }
    : undefined

  return (
    <span className="relative inline-flex flex-col items-center" style={{ paddingBottom: internalColor ? 8 : 0 }}>
      <span
        style={textStyle}
        title={internalRhyme
          ? `Rima interna: ${internalRhyme.wordA} ↔ ${internalRhyme.wordB}${internalRhyme.isMulti ? ' (multi)' : ''}`
          : undefined}
      >
        {display}
      </span>

      {/* Dot under word for internal rhyme */}
      {internalColor && (
        <span
          aria-label="rima interna"
          style={{
            position: 'absolute',
            bottom: 1,
            left: '50%',
            transform: 'translateX(-50%)',
            width: internalRhyme?.isMulti ? 6 : 4,
            height: internalRhyme?.isMulti ? 6 : 4,
            borderRadius: '50%',
            backgroundColor: internalColor,
            display: 'block',
            flexShrink: 0,
          }}
        />
      )}
    </span>
  )
}

// ─── LineRow ──────────────────────────────────────────────────────

interface LineRowProps {
  line: LineResult
  verseNumber: number | null
}

function LineRow({ line, verseNumber }: LineRowProps) {
  if (line.isEmpty) {
    return <div className="h-3" aria-hidden="true" />
  }

  const ai = accentInfo(line.accentCompensation)
  const hasInternal = line.internalRhymes.length > 0

  return (
    <div className={`flex items-start gap-3 group ${hasInternal ? 'mb-1' : ''}`} style={{ paddingBottom: hasInternal ? 4 : 2, paddingTop: 2 }}>

      {/* Verse number */}
      <span className="w-5 shrink-0 text-right text-[10px] text-[var(--content-tertiary)] tabular-nums select-none mt-[3px]">
        {verseNumber}
      </span>

      {/* Words */}
      <span className="flex-1 font-mono text-sm leading-6 text-[var(--content-primary)] flex flex-wrap gap-y-1 items-baseline">
        {line.words.map((word, idx) => (
          <span key={idx} className="inline-flex items-baseline">
            <WordToken
              word={word}
              wordIndex={idx}
              isLast={idx === line.words.length - 1}
              clusterColor={line.clusterColor}
              internalRhymes={line.internalRhymes}
            />
            {idx < line.words.length - 1 && !word.sinalefaAfter && (
              <span className="inline-block w-[4px]" />
            )}
            {word.sinalefaAfter && (
              <span
                aria-label="sinalefa"
                className="text-[0.6em] text-[var(--content-tertiary)] mx-px select-none opacity-60"
              >
                ⌣
              </span>
            )}
          </span>
        ))}
      </span>

      {/* Right side: syllables · accentuation · rhyme label */}
      <div className="shrink-0 flex items-center gap-2 mt-[2px]">
        {/* Syllable count */}
        <span className="text-[11px] text-[var(--content-tertiary)] tabular-nums font-mono w-6 text-right">
          {line.metricSyllables}
        </span>
        {/* Accentuation badge */}
        <span
          className="text-[9px] font-semibold tabular-nums w-8 text-center tracking-tight"
          style={{ color: ai.color }}
          title={ai.label}
        >
          {ai.short}
        </span>
        {/* Rhyme label */}
        <span className="w-4 text-center">
          {line.rhymeLabel && (
            <span
              className="text-[11px] font-bold tabular-nums"
              style={{ color: line.clusterColor ?? undefined }}
            >
              {line.rhymeLabel}
            </span>
          )}
        </span>
      </div>
    </div>
  )
}

// ─── Stats strip ─────────────────────────────────────────────────

interface StatsStripProps {
  result: AnalysisOutput
}

function StatsStrip({ result }: StatsStripProps) {
  const { rapMetrics, scheme, avgSyllables, totalBars } = result

  const flowColors: Record<string, string> = {
    lento: '#60a5fa',
    medio: '#34d399',
    rápido: '#fbbf24',
    dobles: '#f472b6',
  }

  const items = [
    { label: 'Barras', value: String(totalBars) },
    { label: 'Síl. ×', value: String(avgSyllables) },
    scheme ? { label: 'Esquema', value: scheme } : null,
    { label: 'Densidad', value: `${rapMetrics.rhymeDensity}%` },
    { label: 'Flow', value: `${rapMetrics.flowConsistency}/100` },
    {
      label: 'Beat',
      value: rapMetrics.suggestedFlow,
      color: flowColors[rapMetrics.suggestedFlow],
    },
    rapMetrics.multiSyllableCount > 0 ? { label: 'Multis', value: String(rapMetrics.multiSyllableCount) } : null,
    rapMetrics.internalRhymeCount > 0 ? { label: 'Internas', value: String(rapMetrics.internalRhymeCount) } : null,
  ].filter(Boolean) as { label: string; value: string; color?: string }[]

  return (
    <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-x-5 gap-y-1.5">
      {items.map((item) => (
        <span key={item.label} className="text-[11px] text-[var(--content-tertiary)]">
          {item.label}{' '}
          <span
            className="font-semibold"
            style={{ color: item.color ?? 'var(--content-primary)' }}
          >
            {item.value}
          </span>
        </span>
      ))}
    </div>
  )
}

// ─── Legend ──────────────────────────────────────────────────────

interface LegendProps {
  clusters: RhymeCluster[]
  hasInternalRhymes: boolean
  hasMulti: boolean
}

function Legend({ clusters, hasInternalRhymes, hasMulti }: LegendProps) {
  if (!clusters.length && !hasInternalRhymes) return null

  return (
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 items-center">
      {clusters.map((c) => (
        <span key={c.id} className="flex items-center gap-1.5 text-[11px]">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
          <span className="font-bold" style={{ color: c.color }}>{c.label}</span>
          <span className="text-[var(--content-tertiary)]">({c.lineIndices.length})</span>
        </span>
      ))}
      {hasInternalRhymes && (
        <span className="flex items-center gap-1.5 text-[11px] text-[var(--content-tertiary)]">
          <span className="w-2 h-2 rounded-full bg-[#a78bfa] shrink-0" />
          rima interna{hasMulti && <> · <span className="font-semibold text-[var(--content-primary)]">●</span> multi</>}
        </span>
      )}
    </div>
  )
}

// ─── SyllableDisplay ─────────────────────────────────────────────

export function SyllableDisplay({ result }: { result: AnalysisOutput }) {
  let verseCounter = 0
  const nonEmpty = result.lines.filter((l) => !l.isEmpty)
  const hasInternal = nonEmpty.some((l) => l.internalRhymes.length > 0)
  const hasMulti = nonEmpty.some((l) => l.internalRhymes.some((r) => r.isMulti))

  return (
    <div>
      {/* Column header */}
      <div className="flex items-baseline gap-3 mb-3 pb-2 border-b border-[var(--border-subtle)]">
        <span className="w-5 shrink-0" />
        <span className="flex-1 text-[9px] uppercase tracking-widest text-[var(--content-tertiary)]">
          Verso
        </span>
        <div className="shrink-0 flex items-center gap-2">
          <span className="text-[9px] uppercase tracking-widest text-[var(--content-tertiary)] w-6 text-right">Síl</span>
          <span className="text-[9px] uppercase tracking-widest text-[var(--content-tertiary)] w-8 text-center">Acent</span>
          <span className="text-[9px] uppercase tracking-widest text-[var(--content-tertiary)] w-4 text-center">R</span>
        </div>
      </div>

      {/* Lines */}
      {result.lines.map((line, idx) => {
        let num: number | null = null
        if (!line.isEmpty) { verseCounter++; num = verseCounter }
        return <LineRow key={idx} line={line} verseNumber={num} />
      })}

      <StatsStrip result={result} />
      <Legend clusters={result.clusters} hasInternalRhymes={hasInternal} hasMulti={hasMulti} />
    </div>
  )
}
