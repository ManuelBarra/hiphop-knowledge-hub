// ════════════════════════════════════════════════════════════════
// Rhyme Detector — 4-level graduated classifier
// Detects: consonante, asonante, atenuada, simulada
// ════════════════════════════════════════════════════════════════

import type { RhymeMatch, RhymeQuality, RhymeScheme, AnalyzerSettings, VerseAnalysis } from './types'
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
 * Detect all rhyme matches across verses
 * Uses a sliding window of size K to compare each verse against previous ones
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

    let bestMatch: { quality: RhymeQuality; j: number } | null = null

    // Look back K verses
    const start = Math.max(0, i - K)
    for (let j = start; j < i; j++) {
      const prev = patterns[j]
      if (!prev) continue

      const quality = comparePatterns(current.pattern, prev.pattern)
      if (quality) {
        // Prefer higher quality matches
        if (!bestMatch || qualityRank(quality) > qualityRank(bestMatch.quality)) {
          bestMatch = { quality, j }
        }
      }
    }

    if (bestMatch) {
      const prevPattern = patterns[bestMatch.j]!

      // Determine cluster: use existing cluster of matched line, or create new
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
      })
    }
  }

  // Also detect internal rhymes within each verse
  for (let i = 0; i < verses.length; i++) {
    if (lineToCluster.has(i)) continue // already has end-rhyme
    const internalMatch = detectInternalRhyme(verses[i].text, settings)
    if (internalMatch) {
      const clusterId = `internal_${clusterCounter++}`
      clusters.set(clusterId, [i])
      lineToCluster.set(i, clusterId)
      matches.push({
        quality: internalMatch.quality,
        lineA: i,
        lineB: i,
        endA: internalMatch.wordA,
        endB: internalMatch.wordB,
        syllableLength: 1,
        clusterId,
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

/**
 * Detect internal rhymes within a single verse
 */
function detectInternalRhyme(
  text: string,
  settings: AnalyzerSettings,
): { quality: RhymeQuality; wordA: string; wordB: string } | null {
  const words = text.trim().split(/\s+/).filter(Boolean)
  if (words.length < 4) return null

  const cleanWords = words.map((w) => w.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')).filter(Boolean)

  for (let a = 0; a < cleanWords.length - 2; a++) {
    const infoA = analyzeSyllables(cleanWords[a])
    const patternA = extractPhonemePattern(cleanWords[a], infoA.tonicVowelIndex, settings)

    for (let b = a + 2; b < cleanWords.length; b++) {
      const infoB = analyzeSyllables(cleanWords[b])
      const patternB = extractPhonemePattern(cleanWords[b], infoB.tonicVowelIndex, settings)

      const quality = comparePatterns(patternA, patternB)
      if (quality && (quality === 'consonante' || quality === 'asonante')) {
        return { quality, wordA: cleanWords[a], wordB: cleanWords[b] }
      }
    }
  }

  return null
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

  // Assign letter labels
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

  // Detect pattern from first 4 lines
  const n = Math.min(4, verses.length)
  const pattern = labels.slice(0, n).join('')

  let scheme: RhymeScheme = 'free'
  if (/^(AA|AAB|AABB)$/.test(pattern)) scheme = 'AABB'
  else if (pattern === 'ABAB') scheme = 'ABAB'
  else if (pattern === 'ABBA') scheme = 'ABBA'
  else if (/^A{3,4}$/.test(pattern)) scheme = 'AAAA'
  else {
    // Count unique rhyming groups
    const rhymingLines = [...lineToCluster.keys()].length
    if (rhymingLines > verses.length * 0.4) scheme = 'mixed'
  }

  return { scheme, labels }
}
