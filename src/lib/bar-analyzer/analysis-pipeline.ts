// ════════════════════════════════════════════════════════════════
// Analysis Pipeline — Simplified syllable + rhyme display pipeline
// ════════════════════════════════════════════════════════════════

import type {
  AnalysisOutput,
  AnalyzerSettings,
  FlowSpeed,
  LineResult,
  RapMetrics,
  RhymeCluster,
  VerseAnalysis,
  WordDisplay,
} from './types'
import { analyzeSyllables, getAccentCompensation } from './syllable-engine'
import { detectSinalefas, countSinalefaReduction } from './sinalefa'
import { detectRhymes, detectInternalRhymes, determineScheme } from './rhyme-detector'
import { assignClusterColors } from './color-cluster'

/**
 * Build WordDisplay[] for the words of a single line,
 * enriched with sinalefa markers.
 */
function buildWordDisplays(rawWords: string[], sinalefaIndices: Set<number>): WordDisplay[] {
  return rawWords.map((raw, i) => {
    const clean = raw.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
    const info = analyzeSyllables(raw)
    const syllables = info.syllables.length > 0 ? info.syllables : (clean ? [clean] : [raw])
    return {
      raw,
      clean,
      syllables,
      hyphenated: syllables.join('-'),
      sinalefaAfter: sinalefaIndices.has(i),
    }
  })
}

/**
 * Analyze a single line into a VerseAnalysis (for rhyme-detector compatibility).
 */
function analyzeLineAsVerse(line: string, settings: AnalyzerSettings): VerseAnalysis {
  const rawWords = line.trim().split(/\s+/).filter(Boolean)
  if (!rawWords.length) {
    return { text: line, syllables: 0, rawSyllables: 0, words: 0, rhymeEnd: '', sinalefas: [], accentCompensation: 0 }
  }

  const wordInfos = rawWords.map((w) => analyzeSyllables(w))
  const rawTotal = wordInfos.reduce((sum, info) => sum + info.count, 0)
  const sinalefas = detectSinalefas(rawWords, settings)
  const sinalefaReduction = countSinalefaReduction(sinalefas)
  const lastWordInfo = wordInfos[wordInfos.length - 1]
  const accentCompensation = getAccentCompensation(lastWordInfo.accentuation)
  const metricSyllables = Math.max(1, rawTotal - sinalefaReduction + accentCompensation)

  const lastWord = lastWordInfo.word
  const rhymeEnd = lastWord ? lastWord.slice(lastWordInfo.tonicVowelIndex) : ''

  return {
    text: line,
    syllables: metricSyllables,
    rawSyllables: rawTotal,
    words: rawWords.length,
    rhymeEnd,
    sinalefas,
    accentCompensation,
  }
}

/**
 * Calculate flow speed based on average syllables per bar.
 * - < 9  → lento (boom bap pausado)
 * - 9–12 → medio (trap / boom bap estándar)
 * - 13–15→ rápido
 * - > 15 → dobles (técnico, chopped)
 */
function calcFlowSpeed(avgSyl: number): FlowSpeed {
  if (avgSyl < 9) return 'lento'
  if (avgSyl <= 12) return 'medio'
  if (avgSyl <= 15) return 'rápido'
  return 'dobles'
}

/**
 * Calculate flow consistency (0–100).
 * 100 = all bars have same syllable count.
 * Uses coefficient of variation: lower CV → higher consistency.
 */
function calcFlowConsistency(sylCounts: number[]): number {
  if (sylCounts.length < 2) return 100
  const mean = sylCounts.reduce((a, b) => a + b, 0) / sylCounts.length
  if (mean === 0) return 100
  const variance = sylCounts.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / sylCounts.length
  const stdDev = Math.sqrt(variance)
  const cv = stdDev / mean // coefficient of variation
  // CV = 0 → 100 consistency; CV = 0.5 → ~50; CV >= 1 → 0
  return Math.round(Math.max(0, Math.min(100, (1 - cv) * 100)))
}

/**
 * Main entry: analyze text and return display-ready AnalysisOutput.
 */
export function analyzeText(text: string, settings: AnalyzerSettings): AnalysisOutput {
  const allLines = text.split('\n')
  const nonEmptyLines: string[] = []
  const nonEmptyIndexMap: number[] = []

  for (const line of allLines) {
    if (line.trim()) {
      nonEmptyIndexMap.push(nonEmptyLines.length)
      nonEmptyLines.push(line)
    } else {
      nonEmptyIndexMap.push(-1)
    }
  }

  // Phase 1: Analyze each non-empty line as VerseAnalysis
  const verses = nonEmptyLines.map((line) => analyzeLineAsVerse(line, settings))

  // Phase 2: Detect end-rhymes (only clusters with ≥2 lines)
  const { matches, clusters: rawClusters } = detectRhymes(verses, settings)
  const validClusters = new Map<string, number[]>()
  for (const [id, indices] of rawClusters) {
    if (indices.length >= 2) validClusters.set(id, indices)
  }

  // Phase 3: Determine scheme + letter labels
  const { scheme, labels } = determineScheme(verses, validClusters)

  // Phase 4: Assign colors
  const clusterIds = [...validClusters.keys()]
  const colorMap = assignClusterColors(clusterIds)

  // Phase 5: Build lineToCluster map (nonEmpty index → clusterId)
  const lineToCluster = new Map<number, string>()
  for (const [cid, indices] of validClusters) {
    for (const idx of indices) {
      lineToCluster.set(idx, cid)
    }
  }

  // Phase 6: Detect internal rhymes for ALL non-empty lines
  const internalRhymesByLine = nonEmptyLines.map((line) =>
    detectInternalRhymes(line, settings),
  )

  // Phase 7: Build LineResult[] for ALL lines (inc. empty)
  const lines: LineResult[] = []
  let nonEmptyIdx = 0

  for (let allIdx = 0; allIdx < allLines.length; allIdx++) {
    const line = allLines[allIdx]
    const isEmpty = !line.trim()

    if (isEmpty) {
      lines.push({
        allLineIndex: allIdx,
        nonEmptyIndex: -1,
        isEmpty: true,
        text: line,
        words: [],
        rawSyllables: 0,
        metricSyllables: 0,
        sinalefaCount: 0,
        accentCompensation: 0,
        rhymeLabel: null,
        clusterId: null,
        clusterColor: null,
        internalRhymes: [],
      })
      continue
    }

    const verse = verses[nonEmptyIdx]
    const rawWords = line.trim().split(/\s+/).filter(Boolean)
    const sinalefaSet = new Set(verse.sinalefas.map((s) => s.wordAIndex))
    const wordDisplays = buildWordDisplays(rawWords, sinalefaSet)

    const clusterId = lineToCluster.get(nonEmptyIdx) ?? null
    const rhymeLabel = labels[nonEmptyIdx] !== '—' ? labels[nonEmptyIdx] : null

    lines.push({
      allLineIndex: allIdx,
      nonEmptyIndex: nonEmptyIdx,
      isEmpty: false,
      text: line,
      words: wordDisplays,
      rawSyllables: verse.rawSyllables,
      metricSyllables: verse.syllables,
      sinalefaCount: verse.sinalefas.length,
      accentCompensation: verse.accentCompensation,
      rhymeLabel,
      clusterId,
      clusterColor: clusterId ? (colorMap.get(clusterId) ?? null) : null,
      internalRhymes: internalRhymesByLine[nonEmptyIdx],
    })

    nonEmptyIdx++
  }

  // Phase 8: Build RhymeCluster[] with letter labels
  const clusterToLetter = new Map<string, string>()
  for (let i = 0; i < nonEmptyLines.length; i++) {
    const cid = lineToCluster.get(i)
    if (!cid || clusterToLetter.has(cid)) continue
    const label = labels[i]
    if (label && label !== '—') clusterToLetter.set(cid, label)
  }

  const clusters: RhymeCluster[] = clusterIds
    .filter((id) => clusterToLetter.has(id))
    .map((id) => ({
      id,
      color: colorMap.get(id) ?? '#888',
      label: clusterToLetter.get(id)!,
      lineIndices: validClusters.get(id)!,
    }))
    .sort((a, b) => a.label.localeCompare(b.label))

  // Phase 9: Compute rap metrics
  const sylCounts = verses.map((v) => v.syllables)
  const avg = sylCounts.length ? sylCounts.reduce((a, b) => a + b, 0) / sylCounts.length : 0

  const multiSyllableCount = matches.filter((m) => m.multiSyllableScore >= 2).length
  const internalRhymeCount = internalRhymesByLine.reduce((sum, arr) => sum + arr.length, 0)

  // Rhyme density: % of lines that have end-rhyme OR internal rhyme
  const linesWithEndRhyme = new Set(lineToCluster.keys()).size
  const linesWithInternalOnly = internalRhymesByLine.reduce((count, arr, i) => {
    return arr.length > 0 && !lineToCluster.has(i) ? count + 1 : count
  }, 0)
  const rhymeDensity = nonEmptyLines.length > 0
    ? Math.round(((linesWithEndRhyme + linesWithInternalOnly) / nonEmptyLines.length) * 100)
    : 0

  const rapMetrics: RapMetrics = {
    rhymeDensity,
    flowConsistency: calcFlowConsistency(sylCounts),
    multiSyllableCount,
    internalRhymeCount,
    suggestedFlow: calcFlowSpeed(avg),
  }

  return {
    lines,
    scheme: scheme !== 'free' ? scheme : null,
    clusters,
    totalBars: Math.ceil(nonEmptyLines.length / 2),
    avgSyllables: Math.round(avg * 10) / 10,
    rapMetrics,
  }
}
