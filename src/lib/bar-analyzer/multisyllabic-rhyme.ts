// ════════════════════════════════════════════════════════════════
// Multisyllabic Rhyme Detector
// Sliding window vowel vector analysis (Raplyzer-style)
// ════════════════════════════════════════════════════════════════

import type { MultiRhyme, AnalyzerSettings } from './types'
import { isVowel, ACCENT_MAP, analyzeSyllables } from './syllable-engine'

interface VowelToken {
  vowel: string       // normalized vowel
  wordIndex: number   // which word in the line
  lineIndex: number   // which line
  isStressed: boolean // is this vowel in a tonic syllable
  charPos: number     // position in the original line
}

/**
 * Normalize a vowel character (remove accents)
 */
function normalizeVowel(ch: string): string {
  return ACCENT_MAP[ch] || ch
}

/**
 * Build a continuous vowel vector from all lines of text
 * Each vowel carries metadata about its source word and line
 */
function buildVowelVector(lines: string[]): VowelToken[] {
  const tokens: VowelToken[] = []

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const words = lines[lineIdx].trim().split(/\s+/).filter(Boolean)
    let charOffset = 0

    for (let wordIdx = 0; wordIdx < words.length; wordIdx++) {
      const word = words[wordIdx]
      const clean = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
      const info = analyzeSyllables(clean)
      const tonicStart = getTonicCharRange(info)

      let cleanIdx = 0
      for (let i = 0; i < word.length; i++) {
        const ch = word[i].toLowerCase()
        if (/[a-záéíóúüñ]/.test(ch)) {
          if (isVowel(ch)) {
            tokens.push({
              vowel: normalizeVowel(ch),
              wordIndex: wordIdx,
              lineIndex: lineIdx,
              isStressed: cleanIdx >= tonicStart.start && cleanIdx <= tonicStart.end,
              charPos: charOffset + i,
            })
          }
          cleanIdx++
        }
      }

      charOffset += word.length + 1 // +1 for space
    }
  }

  return tokens
}

/**
 * Get the character range of the tonic syllable within the clean word
 */
function getTonicCharRange(info: ReturnType<typeof analyzeSyllables>): { start: number; end: number } {
  let start = 0
  for (let i = 0; i < info.tonicIndex; i++) {
    start += info.syllables[i].length
  }
  const tonicSyl = info.syllables[info.tonicIndex] || ''
  return { start, end: start + tonicSyl.length - 1 }
}

/**
 * Find the longest common vowel subsequence ending at position i and j
 * going backwards through the vowel vectors
 */
function matchBackwards(
  tokens: VowelToken[],
  i: number,
  j: number,
): number {
  let length = 0
  let a = i
  let b = j

  while (a >= 0 && b >= 0) {
    if (tokens[a].vowel === tokens[b].vowel) {
      length++
      a--
      b--
    } else {
      break
    }
  }

  return length
}

/**
 * Check if a match contains at least one stressed vowel
 */
function hasStressedVowel(tokens: VowelToken[], startIdx: number, length: number): boolean {
  for (let i = startIdx; i > startIdx - length && i >= 0; i--) {
    if (tokens[i].isStressed) return true
  }
  return false
}

/**
 * Detect multisyllabic rhymes across the text using sliding window analysis
 */
export function detectMultiRhymes(
  lines: string[],
  settings: AnalyzerSettings,
): MultiRhyme[] {
  const tokens = buildVowelVector(lines)
  if (tokens.length < 4) return []

  const multiRhymes: MultiRhyme[] = []
  const windowSize = 60 // look back up to 60 vowel positions
  const minLength = settings.minMultiLength

  // Track already-matched regions to avoid duplicates
  const matched = new Set<string>()

  for (let i = minLength; i < tokens.length; i++) {
    const currentLine = tokens[i].lineIndex

    // Look back through the window
    const start = Math.max(0, i - windowSize)
    let bestMatch: { j: number; length: number } | null = null

    for (let j = start; j < i - minLength; j++) {
      // Skip if same line (for end-of-line rhymes, not multi)
      if (tokens[j].lineIndex === currentLine) continue

      const length = matchBackwards(tokens, i, j)

      if (length >= minLength) {
        // Check filters
        if (!hasStressedVowel(tokens, i, length)) continue
        if (!hasStressedVowel(tokens, j, length)) continue

        if (!bestMatch || length > bestMatch.length) {
          bestMatch = { j, length }
        }
      }
    }

    if (bestMatch) {
      const key = `${tokens[bestMatch.j].lineIndex}-${currentLine}-${bestMatch.length}`
      if (matched.has(key)) continue
      matched.add(key)

      // Build the vowel pattern
      const vowelPattern = tokens
        .slice(i - bestMatch.length + 1, i + 1)
        .map((t) => t.vowel)
        .join('')

      // Collect line indices involved
      const lineSet = new Set<number>()
      const positions: Array<{ line: number; wordStart: number; wordEnd: number }> = []

      // Source positions
      for (let k = bestMatch.j - bestMatch.length + 1; k <= bestMatch.j; k++) {
        if (k >= 0) lineSet.add(tokens[k].lineIndex)
      }
      // Target positions
      for (let k = i - bestMatch.length + 1; k <= i; k++) {
        if (k >= 0) lineSet.add(tokens[k].lineIndex)
      }

      // Build position info
      for (const line of lineSet) {
        const lineTokens = tokens.filter((t) => t.lineIndex === line)
        if (lineTokens.length > 0) {
          const words = new Set(lineTokens.map((t) => t.wordIndex))
          positions.push({
            line,
            wordStart: Math.min(...words),
            wordEnd: Math.max(...words),
          })
        }
      }

      multiRhymes.push({
        vowelPattern,
        lines: [...lineSet],
        matchLength: bestMatch.length,
        positions,
      })
    }
  }

  // Sort by match length descending
  multiRhymes.sort((a, b) => b.matchLength - a.matchLength)

  // Deduplicate overlapping multi-rhymes (keep longest)
  return deduplicateMultiRhymes(multiRhymes)
}

/**
 * Remove overlapping multi-rhymes, keeping the longest
 */
function deduplicateMultiRhymes(rhymes: MultiRhyme[]): MultiRhyme[] {
  const kept: MultiRhyme[] = []
  const usedLines = new Set<string>()

  for (const r of rhymes) {
    const key = r.lines.sort().join('-')
    if (!usedLines.has(key)) {
      kept.push(r)
      usedLines.add(key)
    }
  }

  return kept
}
