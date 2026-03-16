// ════════════════════════════════════════════════════════════════
// Analysis Pipeline — Orchestrates all analysis modules
// Runs inside Web Worker or main thread
// ════════════════════════════════════════════════════════════════

import type {
  AnalysisResult,
  AnalyzerSettings,
  VerseAnalysis,
  DecorationData,
  InternalHighlight,
  RhymeMatch,
} from './types'
import { analyzeSyllables, getAccentCompensation } from './syllable-engine'
import { detectSinalefas, countSinalefaReduction } from './sinalefa'
import { extractPhonemePattern, comparePatterns } from './phonetic-engine'
import { detectRhymes, determineScheme } from './rhyme-detector'
import { detectMultiRhymes } from './multisyllabic-rhyme'
import { calculateRDF } from './rdf-scorer'
import { detectFigures } from './figures-detector'
import { assignClusterColors } from './color-cluster'

/**
 * Analyze a single line into a VerseAnalysis
 */
function analyzeLine(
  line: string,
  settings: AnalyzerSettings,
): VerseAnalysis {
  const words = line.trim().split(/\s+/).filter(Boolean)
  if (!words.length) {
    return {
      text: line,
      syllables: 0,
      rawSyllables: 0,
      words: 0,
      rhymeEnd: '',
      sinalefas: [],
      accentCompensation: 0,
    }
  }

  // Count raw syllables per word
  const wordInfos = words.map((w) => analyzeSyllables(w))
  const rawTotal = wordInfos.reduce((sum, info) => sum + info.count, 0)

  // Detect sinalefas
  const sinalefas = detectSinalefas(words, settings)
  const sinalefaReduction = countSinalefaReduction(sinalefas)

  // Accent compensation (ley del acento final)
  const lastWordInfo = wordInfos[wordInfos.length - 1]
  const accentCompensation = getAccentCompensation(lastWordInfo.accentuation)

  // Metric syllable count = raw - sinalefas + accent compensation
  const metricSyllables = Math.max(1, rawTotal - sinalefaReduction + accentCompensation)

  // Extract rhyme ending
  const lastWord = lastWordInfo.word
  const rhymeEnd = extractRhymeEnd(lastWord, lastWordInfo)

  return {
    text: line,
    syllables: metricSyllables,
    rawSyllables: rawTotal,
    words: words.length,
    rhymeEnd,
    sinalefas,
    accentCompensation,
  }
}

/**
 * Extract the rhyme ending from the last word using tonic position
 */
function extractRhymeEnd(
  word: string,
  info: ReturnType<typeof analyzeSyllables>,
): string {
  if (!word || info.syllables.length === 0) return ''

  // Get from tonic vowel to end
  const tonicStart = info.tonicVowelIndex
  return word.slice(tonicStart)
}

/**
 * Build decoration data from rhyme matches for Tiptap rendering
 */
function buildDecorations(
  verses: VerseAnalysis[],
  clusterColors: Map<string, string>,
  lineToCluster: Map<number, string>,
  allTextLines: string[],
): DecorationData[] {
  const decorations: DecorationData[] = []

  // Calculate line offsets in the full document.
  // ProseMirror position model: each paragraph node occupies open(1) + content + close(1) = length+2 tokens.
  // Paragraph content starts at: 1 (doc start) + sum of preceding paragraph nodeSizes
  // nodeSize of a paragraph = 2 + textLength
  let docPos = 1 // Start inside first paragraph (after its open tag)
  let nonEmptyIdx = 0 // Tracks index into verses[] / lineToCluster (non-empty lines only)

  for (let i = 0; i < allTextLines.length; i++) {
    const line = allTextLines[i]
    const lineStart = docPos

    if (line.trim()) {
      // Only non-empty lines have decoration data
      const clusterId = lineToCluster.get(nonEmptyIdx)
      if (clusterId && clusterColors.has(clusterId)) {
        const color = clusterColors.get(clusterId)!
        const verse = verses[nonEmptyIdx]

        if (verse && verse.rhymeEnd) {
          // Find the rhyme ending position in the line
          const words = line.trim().split(/\s+/)
          const lastWord = words[words.length - 1] || ''
          const lastWordStart = line.lastIndexOf(lastWord)

          if (lastWordStart >= 0) {
            // Calculate boundary: how many alpha chars from end = rhymeEnd length
            const rhymeLen = verse.rhymeEnd.length
            let alphaCount = 0
            let boundary = lastWord.length
            for (let j = lastWord.length - 1; j >= 0; j--) {
              if (/[a-záéíóúüñ]/i.test(lastWord[j])) {
                alphaCount++
                if (alphaCount >= rhymeLen) {
                  boundary = j
                  break
                }
              }
            }

            const from = lineStart + lastWordStart + boundary
            const to = lineStart + lastWordStart + lastWord.length

            if (from < to) {
              decorations.push({
                from,
                to,
                color,
                type: 'rhyme',
                clusterId,
              })
            }
          }
        }
      }
      nonEmptyIdx++
    }

    // Each paragraph occupies: open(1) + content(line.length) + close(1) = line.length + 2
    docPos += line.length + 2
  }

  return decorations
}

/**
 * Detect intermediate rhymes: words in the middle of a verse that phonetically
 * match end-rhyme patterns from other verses (consonante or asonante quality only).
 * Also surfaces within-line internal rhymes (lineA === lineB matches).
 */
function detectInternalHighlights(
  verses: VerseAnalysis[],
  rhymeMatches: RhymeMatch[],
  rhymeClusters: Map<string, number[]>,
  clusterColors: Map<string, string>,
  settings: AnalyzerSettings,
): Map<number, InternalHighlight[]> {
  const result = new Map<number, InternalHighlight[]>()

  // Build phoneme patterns for each multi-line cluster (end-rhyme anchors)
  const clusterPatterns: Array<{ color: string; patterns: ReturnType<typeof extractPhonemePattern>[] }> = []
  for (const [clusterId, lines] of rhymeClusters) {
    if (lines.length < 2) continue
    const color = clusterColors.get(clusterId)
    if (!color) continue
    const patterns = lines.flatMap((lineIdx) => {
      const verse = verses[lineIdx]
      if (!verse?.rhymeEnd) return []
      const clean = verse.text.trim().split(/\s+/).pop()?.toLowerCase().replace(/[^a-záéíóúüñ]/gi, '') ?? ''
      if (clean.length < 2) return []
      const info = analyzeSyllables(clean)
      return [extractPhonemePattern(clean, info.tonicVowelIndex, settings)]
    })
    if (patterns.length) clusterPatterns.push({ color, patterns })
  }

  for (let i = 0; i < verses.length; i++) {
    const verse = verses[i]
    const words = verse.text.trim().split(/\s+/).filter(Boolean)
    if (words.length < 2) continue

    const endClean = words[words.length - 1].toLowerCase().replace(/[^a-záéíóúüñ]/gi, '')
    const lineHighlights: InternalHighlight[] = []
    const seen = new Set<string>()

    // Scan all words except the last (already handled as end-rhyme)
    for (const rawWord of words.slice(0, -1)) {
      const clean = rawWord.toLowerCase().replace(/[^a-záéíóúüñ]/gi, '')
      if (clean.length < 3 || clean === endClean || seen.has(clean)) continue

      const info = analyzeSyllables(clean)
      const pattern = extractPhonemePattern(clean, info.tonicVowelIndex, settings)

      for (const { color, patterns } of clusterPatterns) {
        let matched = false
        for (const cp of patterns) {
          const quality = comparePatterns(pattern, cp)
          if (quality === 'consonante' || quality === 'asonante') {
            lineHighlights.push({ word: rawWord, color })
            seen.add(clean)
            matched = true
            break
          }
        }
        if (matched) break
      }
    }

    // Also surface lineA === lineB internal rhyme words (self-contained internal rhymes)
    const internalMatch = rhymeMatches.find((m) => m.lineA === i && m.lineB === i)
    if (internalMatch) {
      const color = clusterColors.get(internalMatch.clusterId) ?? '#a78bfa'
      for (const cleanTarget of [internalMatch.endA, internalMatch.endB]) {
        if (seen.has(cleanTarget)) continue
        const original = words.find(
          (w) => w.toLowerCase().replace(/[^a-záéíóúüñ]/gi, '') === cleanTarget,
        )
        if (original) {
          lineHighlights.push({ word: original, color })
          seen.add(cleanTarget)
        }
      }
    }

    if (lineHighlights.length > 0) result.set(i, lineHighlights)
  }

  return result
}

/**
 * Main entry: run the full analysis pipeline
 */
export function runAnalysis(
  text: string,
  settings: AnalyzerSettings,
): AnalysisResult {
  const textLines = text.split('\n')
  const nonEmptyLines = textLines.filter((l) => l.trim())

  // Phase 1: Analyze each verse
  const verses = nonEmptyLines.map((line) => analyzeLine(line, settings))

  // Phase 2: Detect end-rhymes
  const { matches: rhymeMatches, clusters: rhymeClusters } = detectRhymes(verses, settings)

  // Phase 3: Detect multisyllabic rhymes
  const multiRhymes = detectMultiRhymes(nonEmptyLines, settings)

  // Phase 4: Determine scheme
  const { scheme, labels } = determineScheme(verses, rhymeClusters)

  // Phase 5: Calculate RDF
  const rdf = calculateRDF(rhymeMatches, multiRhymes, verses)

  // Phase 6: Detect figures
  const figures = detectFigures(nonEmptyLines)

  // Phase 7: Assign colors to clusters
  const clusterIds = [...rhymeClusters.keys()]
  const clusterColors = assignClusterColors(clusterIds)

  // Phase 8: Build decorations for the editor
  const lineToCluster = new Map<number, string>()
  for (const [cid, lines] of rhymeClusters) {
    if (lines.length >= 2) {
      for (const line of lines) {
        lineToCluster.set(line, cid)
      }
    }
  }

  // Build decorations using ALL text lines (including blanks) to correctly compute ProseMirror positions
  const decorations = buildDecorations(verses, clusterColors, lineToCluster, textLines)

  // Phase 9: Detect intermediate rhymes (mid-line words matching end-rhyme patterns)
  const internalHighlights = detectInternalHighlights(
    verses, rhymeMatches, rhymeClusters, clusterColors, settings,
  )

  // Stats
  const sylCounts = verses.map((v) => v.syllables)
  const avg = sylCounts.length ? sylCounts.reduce((a, b) => a + b, 0) / sylCounts.length : 0

  return {
    verses,
    totalBars: Math.ceil(verses.length / 2),
    avgSyllables: Math.round(avg * 10) / 10,
    minSyllables: sylCounts.length ? Math.min(...sylCounts) : 0,
    maxSyllables: sylCounts.length ? Math.max(...sylCounts) : 0,
    rhymeScheme: scheme,
    rhymeMatches,
    multiRhymes,
    rhymeClusters,
    clusterColors,
    internalHighlights,
    rdf,
    figures,
    schemeLabels: labels,
    decorations,
  }
}
