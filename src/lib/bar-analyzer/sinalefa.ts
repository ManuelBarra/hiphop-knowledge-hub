// ════════════════════════════════════════════════════════════════
// Sinalefa Detection Engine
// Models phonetic fusion between adjacent words in Spanish
// ════════════════════════════════════════════════════════════════

import type { SinalefaInfo, AnalyzerSettings, SyllableInfo } from './types'
import { isVowel, isStrongVowel, hasAccent, analyzeSyllables } from './syllable-engine'

const H_MUDA = /^h/i
const STRONG_PUNCTUATION = /[.;:!?¡¿—]/
const COMMA = /,/

/**
 * Get the effective last character of a word for sinalefa purposes
 * Strips trailing punctuation and considers the phonetic ending
 */
function getEffectiveEnd(word: string): { char: string; isVowel: boolean } {
  const clean = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
  if (!clean) return { char: '', isVowel: false }
  const last = clean[clean.length - 1]
  return { char: last, isVowel: isVowel(last) }
}

/**
 * Get the effective first character of a word for sinalefa purposes
 * Handles "h muda" (silent h) — the vowel after h counts
 * Handles "y" as conjunction (vowel-like)
 */
function getEffectiveStart(word: string): { char: string; isVowel: boolean } {
  const clean = word.toLowerCase().replace(/[^a-záéíóúüñy]/g, '')
  if (!clean) return { char: '', isVowel: false }

  // "y" as standalone conjunction acts as vowel /i/
  if (clean === 'y') return { char: 'i', isVowel: true }

  let first = clean[0]

  // Silent "h" — look at the next character
  if (first === 'h' && clean.length > 1 && isVowel(clean[1])) {
    first = clean[1]
  }

  return { char: first, isVowel: isVowel(first) }
}

/**
 * Check if punctuation between words blocks sinalefa
 */
function hasPunctuationBarrier(wordA: string, settings: AnalyzerSettings): boolean {
  const trailing = wordA.replace(/[a-záéíóúüñ]/gi, '')
  if (STRONG_PUNCTUATION.test(trailing)) return true
  if (settings.commaBreaksSinalefa && COMMA.test(trailing)) return true
  return false
}

/**
 * Check for tonic clash — sinalefa tends to break when the second word
 * starts with a strong tonic vowel (open vowel with stress)
 */
function hasTonicClash(
  wordAInfo: SyllableInfo,
  wordBInfo: SyllableInfo,
  effectiveEndA: { char: string; isVowel: boolean },
  effectiveStartB: { char: string; isVowel: boolean },
  settings: AnalyzerSettings,
): boolean {
  if (!settings.sinalefaStrict) return false

  // Check if the starting vowel of word B is the tonic vowel
  // AND it's a strong vowel (a, e, o)
  if (wordBInfo.tonicIndex === 0 && isStrongVowel(effectiveStartB.char)) {
    // Also check if ending vowel of word A is tonic (double clash)
    const lastSylIdx = wordAInfo.syllables.length - 1
    if (wordAInfo.tonicIndex === lastSylIdx && isStrongVowel(effectiveEndA.char)) {
      return true
    }
  }

  return false
}

/**
 * Detect all sinalefas in a line of text
 */
export function detectSinalefas(
  rawWords: string[],
  settings: AnalyzerSettings,
): SinalefaInfo[] {
  const sinalefas: SinalefaInfo[] = []
  if (rawWords.length < 2) return sinalefas

  // Pre-analyze all words
  const syllableInfos = rawWords.map((w) => analyzeSyllables(w))

  // Calculate character positions for each word
  let charPos = 0
  const wordPositions: number[] = []
  for (let i = 0; i < rawWords.length; i++) {
    wordPositions.push(charPos)
    charPos += rawWords[i].length + 1 // +1 for space
  }

  for (let i = 0; i < rawWords.length - 1; i++) {
    const wordA = rawWords[i]
    const wordB = rawWords[i + 1]

    // Step 1: Check punctuation barrier
    if (hasPunctuationBarrier(wordA, settings)) continue

    // Step 2: Check vowel adjacency
    const endA = getEffectiveEnd(wordA)
    const startB = getEffectiveStart(wordB)

    if (!endA.isVowel || !startB.isVowel) continue

    // Step 3: Check tonic clash (strict mode only)
    if (hasTonicClash(syllableInfos[i], syllableInfos[i + 1], endA, startB, settings)) continue

    // Sinalefa confirmed
    sinalefas.push({
      wordAIndex: i,
      wordBIndex: i + 1,
      position: wordPositions[i] + wordA.length, // position of the junction
      syllablesReduced: 1,
    })
  }

  return sinalefas
}

/**
 * Count total sinalefa reduction for a line
 */
export function countSinalefaReduction(sinalefas: SinalefaInfo[]): number {
  return sinalefas.reduce((sum, s) => sum + s.syllablesReduced, 0)
}
