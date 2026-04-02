// ════════════════════════════════════════════════════════════════
// Rhyme Detector — 4-level graduated classifier
// Detects: consonante, asonante, atenuada, simulada
// Hip hop specialization: multi-syllable + internal rhymes on ALL lines
// ════════════════════════════════════════════════════════════════

import type {
  RhymeMatch,
  RhymeQuality,
  RhymeScheme,
  AnalyzerSettings,
  VerseAnalysis,
  InternalRhyme,
} from './types'
import { analyzeSyllables } from './syllable-engine'
import { extractPhonemePattern, comparePatterns } from './phonetic-engine'

/**
 * Extract the rhyme-relevant ending of a line (last word)
 */
function getLineRhymeWord(line: string): string {
  const words = line.trim().split(/\s+/).filter(Boolean)
  const last = words[words.length - 1]
  if (!last) return ''
  return last.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
}

/**
 * Score how many phonetic characters match as suffix between two patterns.
 * More matching suffix chars = more syllables rhyme (multi-syllable).
 */
function calcMultiSyllableScore(patternA: string, patternB: string): number {
  if (!patternA || !patternB) return 0
  const a = patternA.toLowerCase()
  const b = patternB.toLowerCase()
  if (a === b) return Math.max(a.length, 1)
  let count = 0
  const maxLen = Math.min(a.length, b.length)
  for (let i = 0; i < maxLen; i++) {
    if (a[a.length - 1 - i] === b[b.length - 1 - i]) count++
    else break
  }
  return count
}

/**
 * Detect all rhyme matches across verses.
 * Uses a sliding window of size K to compare each verse against previous ones.
 */
export function detectRhymes(
  verses: VerseAnalysis[],
  settings: AnalyzerSettings,
): { matches: RhymeMatch[]; clusters: Map<string, number[]> } {
  const matches: RhymeMatch[] = []
  const clusters = new Map<string, number[]>()
  const lineToCluster = new Map<number, string>()
  let clusterCounter = 0

  // Pre-compute phoneme patterns for all verse endings
  const patterns = verses.map((verse) => {
    const word = getLineRhymeWord(verse.text)
    if (!word) return null
    const info = analyzeSyllables(word)
    return {
      word,
      pattern: extractPhonemePattern(word, info.tonicVowelIndex, settings),
      syllableInfo: info,
    }
  })

  const K = settings.windowSize

  for (let i = 1; i < verses.length; i++) {
    const current = patterns[i]
    if (!current) continue

    let bestMatch: { quality: RhymeQuality; j: number; multiScore: number } | null = null

    const start = Math.max(0, i - K)
    for (let j = start; j < i; j++) {
      const prev = patterns[j]
      if (!prev) continue

      const quality = comparePatterns(current.pattern, prev.pattern)
      if (quality) {
        const multiScore = calcMultiSyllableScore(
          current.pattern.consonant,
          prev.pattern.consonant,
        )
        if (
          !bestMatch ||
          qualityRank(quality) > qualityRank(bestMatch.quality) ||
          (qualityRank(quality) === qualityRank(bestMatch.quality) && multiScore > bestMatch.multiScore)
        ) {
          bestMatch = { quality, j, multiScore }
        }
      }
    }

    if (bestMatch) {
      const prevPattern = patterns[bestMatch.j]!

      let clusterId = lineToCluster.get(bestMatch.j)
      if (!clusterId) {
        clusterId = `cluster_${clusterCounter++}`
        clusters.set(clusterId, [bestMatch.j])
        lineToCluster.set(bestMatch.j, clusterId)
      }

      if (!lineToCluster.has(i)) {
        lineToCluster.set(i, clusterId)
        const existing = clusters.get(clusterId)!
        existing.push(i)
      }

      matches.push({
        quality: bestMatch.quality,
        lineA: bestMatch.j,
        lineB: i,
        endA: prevPattern.word,
        endB: current.word,
        syllableLength: Math.max(
          current.pattern.assonant.length,
          prevPattern.pattern.assonant.length,
        ),
        clusterId,
        multiSyllableScore: bestMatch.multiScore,
      })
    }
  }

  return { matches, clusters }
}

function qualityRank(q: RhymeQuality): number {
  switch (q) {
    case 'consonante': return 4
    case 'asonante': return 3
    case 'atenuada': return 2
    case 'simulada': return 1
  }
}

// Common Spanish function words to skip for internal rhyme detection
const STOP_WORDS = new Set([
  'de', 'la', 'el', 'en', 'un', 'y', 'a', 'o', 'los', 'las', 'lo',
  'me', 'te', 'se', 'su', 'mi', 'tu', 'le', 'nos', 'por', 'para',
  'con', 'sin', 'pero', 'que', 'del', 'al',
])

/**
 * Detect internal rhymes within a single verse.
 * Hip hop specialization: runs on ALL lines, detects mid-verse rhymes,
 * and flags multi-syllable internal rhymes (isMulti: true when ≥2 chars match).
 */
export function detectInternalRhymes(
  text: string,
  settings: AnalyzerSettings,
): InternalRhyme[] {
  const rawWords = text.trim().split(/\s+/).filter(Boolean)
  if (rawWords.length < 4) return []

  const cleanWords = rawWords.map((w) =>
    w.toLowerCase().replace(/[^a-záéíóúüñ]/g, ''),
  )

  const isCandidate = (w: string) => w.length >= 3 && !STOP_WORDS.has(w)

  const results: InternalRhyme[] = []
  const usedIndices = new Set<number>()

  for (let a = 0; a < cleanWords.length - 2; a++) {
    if (!isCandidate(cleanWords[a])) continue
    if (usedIndices.has(a)) continue

    const infoA = analyzeSyllables(cleanWords[a])
    const patternA = extractPhonemePattern(cleanWords[a], infoA.tonicVowelIndex, settings)

    for (let b = a + 2; b < cleanWords.length; b++) {
      if (!isCandidate(cleanWords[b])) continue
      if (cleanWords[a] === cleanWords[b]) continue
      if (usedIndices.has(b)) continue

      const infoB = analyzeSyllables(cleanWords[b])
      const patternB = extractPhonemePattern(cleanWords[b], infoB.tonicVowelIndex, settings)

      const quality = comparePatterns(patternA, patternB)
      if (quality && quality !== 'simulada') {
        const multiScore = calcMultiSyllableScore(patternA.consonant, patternB.consonant)
        results.push({
          wordIndexA: a,
          wordIndexB: b,
          wordA: cleanWords[a],
          wordB: cleanWords[b],
          quality,
          isMulti: multiScore >= 2,
        })
        usedIndices.add(a)
        usedIndices.add(b)
        break
      }
    }
  }

  return results
}

/**
 * Determine overall rhyme scheme from clusters
 */
export function determineScheme(
  verses: VerseAnalysis[],
  clusters: Map<string, number[]>,
): { scheme: RhymeScheme; labels: string[] } {
  const labels: string[] = new Array(verses.length).fill('—')
  const lineToCluster = new Map<number, string>()

  for (const [clusterId, lines] of clusters) {
    if (lines.length < 2) continue
    for (const line of lines) {
      lineToCluster.set(line, clusterId)
    }
  }

  const clusterToLetter = new Map<string, string>()
  let nextLetter = 'A'

  for (let i = 0; i < verses.length; i++) {
    const cid = lineToCluster.get(i)
    if (!cid) continue
    if (!clusterToLetter.has(cid)) {
      clusterToLetter.set(cid, nextLetter)
      nextLetter = String.fromCharCode(nextLetter.charCodeAt(0) + 1)
    }
    labels[i] = clusterToLetter.get(cid)!
  }

  const n = Math.min(4, verses.length)
  const pattern = labels.slice(0, n).join('')

  let scheme: RhymeScheme = 'free'
  if (/^(AA|AAB|AABB)$/.test(pattern)) scheme = 'AABB'
  else if (pattern === 'ABAB') scheme = 'ABAB'
  else if (pattern === 'ABBA') scheme = 'ABBA'
  else if (/^A{3,4}$/.test(pattern)) scheme = 'AAAA'
  else {
    const rhymingLines = [...lineToCluster.keys()].length
    if (rhymingLines > verses.length * 0.4) scheme = 'mixed'
  }

  return { scheme, labels }
}
