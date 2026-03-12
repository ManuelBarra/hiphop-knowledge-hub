// ════════════════════════════════════════════════════════════════
// Rhyme Density Factor (RDF) Scorer
// Quantifies technical rhyme skill based on DeepBeat methodology
// ════════════════════════════════════════════════════════════════

import type { RDFResult, RhymeMatch, MultiRhyme, VerseAnalysis } from './types'

/**
 * Calculate the Rhyme Density Factor
 *
 * RDF = (1/N) × Σ max_j(MatchLength(V(wi), V(wi-j)))
 *
 * Where N = total evaluable words, and the sum iterates over the best
 * phonetic match found for each word within a memory window K.
 */
function calculateRawRDF(
  rhymeMatches: RhymeMatch[],
  multiRhymes: MultiRhyme[],
  totalWords: number,
): number {
  if (totalWords === 0) return 0

  // Accumulate match lengths from end-rhymes
  let totalMatchLength = 0

  for (const match of rhymeMatches) {
    totalMatchLength += match.syllableLength
  }

  // Add multi-rhyme contributions (weighted higher)
  for (const multi of multiRhymes) {
    totalMatchLength += multi.matchLength * 1.5
  }

  return totalMatchLength / totalWords
}

/**
 * Calculate unique rhyme score using arithmetic sum formula
 *
 * Score = (S×(S+1)/2) × (F×(F+1)/2)
 *
 * S = syllables in the rhyme structure (complexity)
 * F = frequency of that specific scheme pattern
 */
function calculateUniqueRhymeScore(
  rhymeMatches: RhymeMatch[],
): number {
  // Group matches by cluster
  const clusterStats = new Map<string, { maxSyllables: number; frequency: number }>()

  for (const match of rhymeMatches) {
    const existing = clusterStats.get(match.clusterId)
    if (existing) {
      existing.frequency++
      existing.maxSyllables = Math.max(existing.maxSyllables, match.syllableLength)
    } else {
      clusterStats.set(match.clusterId, {
        maxSyllables: match.syllableLength,
        frequency: 1,
      })
    }
  }

  let totalScore = 0
  for (const [, stats] of clusterStats) {
    const S = stats.maxSyllables
    const F = stats.frequency
    totalScore += (S * (S + 1) / 2) * (F * (F + 1) / 2)
  }

  return totalScore
}

/**
 * Calculate syllable consistency (how uniform are verse lengths)
 * Returns 0-1 where 1 = perfectly consistent
 */
function calculateSyllableConsistency(verses: VerseAnalysis[]): number {
  if (verses.length < 2) return 1

  const counts = verses.map((v) => v.syllables)
  const avg = counts.reduce((a, b) => a + b, 0) / counts.length
  const variance = counts.reduce((sum, c) => sum + Math.pow(c - avg, 2), 0) / counts.length
  const stdDev = Math.sqrt(variance)

  // Normalize: stdDev of 0 = perfect, stdDev of 5+ = poor
  return Math.max(0, 1 - (stdDev / 5))
}

/**
 * Calculate internal rhyme density
 * Returns 0-1 ratio of lines with internal rhymes
 */
function calculateInternalDensity(
  rhymeMatches: RhymeMatch[],
  totalVerses: number,
): number {
  if (totalVerses === 0) return 0

  const internalLines = new Set(
    rhymeMatches
      .filter((m) => m.lineA === m.lineB)
      .map((m) => m.lineA)
  )

  return internalLines.size / totalVerses
}

/**
 * Main entry: calculate all RDF metrics
 */
export function calculateRDF(
  rhymeMatches: RhymeMatch[],
  multiRhymes: MultiRhyme[],
  verses: VerseAnalysis[],
): RDFResult {
  const totalWords = verses.reduce((sum, v) => sum + v.words, 0)
  const rdfScore = calculateRawRDF(rhymeMatches, multiRhymes, totalWords)

  // Calculate component scores (0-1 each)
  const uniqueScore = calculateUniqueRhymeScore(rhymeMatches)
  const consistency = calculateSyllableConsistency(verses)
  const internalDensity = calculateInternalDensity(rhymeMatches, verses.length)

  // Combine into flow score (0-100)
  // Weighted: RDF density 40%, unique patterns 25%, consistency 20%, internal 15%
  const normalizedRDF = Math.min(1, rdfScore / 2) // rdf of 2.0+ = max
  const normalizedUnique = Math.min(1, uniqueScore / 50) // score of 50+ = max

  const flowScore = Math.round(
    (normalizedRDF * 40) +
    (normalizedUnique * 25) +
    (consistency * 20) +
    (internalDensity * 15)
  )

  // Calculate match length stats
  const matchLengths = [
    ...rhymeMatches.map((m) => m.syllableLength),
    ...multiRhymes.map((m) => m.matchLength),
  ]

  return {
    rdfScore: Math.round(rdfScore * 100) / 100,
    flowScore: Math.min(100, Math.max(0, flowScore)),
    avgMatchLength: matchLengths.length
      ? Math.round((matchLengths.reduce((a, b) => a + b, 0) / matchLengths.length) * 10) / 10
      : 0,
    maxMatchLength: matchLengths.length ? Math.max(...matchLengths) : 0,
    totalRhymes: rhymeMatches.length,
    multiRhymeCount: multiRhymes.length,
  }
}
