// ════════════════════════════════════════════════════════════════
// Phonetic Engine
// Extracts phoneme patterns for rhyme comparison
// Supports seseo/distinción dialect toggle
// ════════════════════════════════════════════════════════════════

import type { PhonemePattern, AnalyzerSettings } from './types'
import { isVowel, ACCENT_MAP } from './syllable-engine'

// Consonant equivalence matrix (grouped by articulation point/manner)
const CONSONANT_GROUPS: Record<string, string> = {
  // Liquids
  r: 'L', l: 'L',
  // Nasals
  m: 'N', n: 'N', ñ: 'N',
  // Bilabial stops
  b: 'B', p: 'B', v: 'B',
  // Dental stops
  d: 'D', t: 'D',
  // Velar stops
  g: 'G', k: 'G', c: 'G', q: 'G',
  // Sibilants (base — modified by seseo/distinción)
  s: 'S', z: 'S',
  // Fricatives
  f: 'F', j: 'J', x: 'J',
  // Special
  ch: 'CH', ll: 'LL', y: 'LL',
}

// Vowel attenuation map (unstressed position equivalences)
const ATTENUATED_MAP: Record<string, string> = {
  i: 'e',
  u: 'o',
}

/**
 * Normalize a character removing accent marks
 */
function normalizeChar(ch: string): string {
  return ACCENT_MAP[ch] || ch
}

/**
 * Normalize a string removing all accents
 */
export function normalizeAccents(str: string): string {
  return str.split('').map(normalizeChar).join('')
}

/**
 * Apply dialect rules to a phoneme string
 * Seseo: s/z/c(e,i) → 's'
 * Distinción: z/c(e,i) → 'θ', s → 's'
 */
function applyDialect(phonemes: string, settings: AnalyzerSettings): string {
  if (settings.seseo) {
    // All sibilants merge to /s/
    return phonemes.replace(/[zθ]/g, 's')
  }
  // Distinción: z stays distinct (represented as θ)
  return phonemes
}

/**
 * Convert a word segment to its phoneme representation
 * Handles digraphs (ch, ll, rr) and dialect rules
 */
function toPhonemes(segment: string, settings: AnalyzerSettings): string {
  let result = ''
  const s = normalizeAccents(segment.toLowerCase())

  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    const next = s[i + 1]

    // Handle digraphs
    if (ch === 'c' && next === 'h') {
      result += 'ch'
      i++
      continue
    }
    if (ch === 'l' && next === 'l') {
      result += 'y' // yeísmo (standard in LATAM)
      i++
      continue
    }
    if (ch === 'r' && next === 'r') {
      result += 'rr'
      i++
      continue
    }
    if (ch === 'g' && next === 'u') {
      // gu + e/i → /g/
      const afterU = s[i + 2]
      if (afterU === 'e' || afterU === 'i') {
        result += 'g'
        i++ // skip u
        continue
      }
    }
    if (ch === 'q' && next === 'u') {
      result += 'k'
      i++ // skip u
      continue
    }

    // c before e/i → /s/ (seseo) or /θ/ (distinción)
    if (ch === 'c' && (next === 'e' || next === 'i')) {
      result += settings.seseo ? 's' : 'θ'
      continue
    }

    // z → /s/ (seseo) or /θ/ (distinción)
    if (ch === 'z') {
      result += settings.seseo ? 's' : 'θ'
      continue
    }

    // h is silent
    if (ch === 'h') continue

    // x between vowels → /ks/, otherwise /s/
    if (ch === 'x') {
      result += 'ks'
      continue
    }

    // w → /u/ or /gu/
    if (ch === 'w') {
      result += 'u'
      continue
    }

    result += ch
  }

  return result
}

/**
 * Extract the rhyme segment from a word starting at the tonic vowel
 */
function extractRhymeSegment(word: string, tonicVowelIndex: number): string {
  const clean = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
  if (tonicVowelIndex >= clean.length) return clean.slice(-2)
  return clean.slice(tonicVowelIndex)
}

/**
 * Extract only vowels from a string
 */
function extractVowels(str: string): string {
  return normalizeAccents(str).replace(/[^aeiou]/g, '')
}

/**
 * Apply vowel attenuation (i≈e, u≈o in unstressed positions)
 * The first vowel (tonic) is never attenuated
 */
function attenuateVowels(vowelStr: string): string {
  if (vowelStr.length <= 1) return vowelStr
  // Keep first vowel (tonic), attenuate the rest
  return vowelStr[0] + vowelStr.slice(1).split('').map((v) =>
    ATTENUATED_MAP[v] || v
  ).join('')
}

/**
 * Convert consonants to their articulation group codes for simulated rhyme
 */
function toArticulationGroups(phonemes: string): string {
  let result = ''
  for (let i = 0; i < phonemes.length; i++) {
    const ch = phonemes[i]
    if (isVowel(ch)) {
      result += normalizeChar(ch)
    } else {
      // Check digraphs
      const digraph = ch + (phonemes[i + 1] || '')
      if (CONSONANT_GROUPS[digraph]) {
        result += CONSONANT_GROUPS[digraph]
        i++
      } else if (CONSONANT_GROUPS[ch]) {
        result += CONSONANT_GROUPS[ch]
      }
    }
  }
  return result
}

/**
 * Main entry: extract the full phoneme pattern for rhyme comparison
 */
export function extractPhonemePattern(
  word: string,
  tonicVowelIndex: number,
  settings: AnalyzerSettings,
): PhonemePattern {
  const rhymeSegment = extractRhymeSegment(word, tonicVowelIndex)
  const phonemes = toPhonemes(rhymeSegment, settings)
  const dialectPhonemes = applyDialect(phonemes, settings)

  const vowels = extractVowels(rhymeSegment)
  const attenuated = attenuateVowels(vowels)
  const simulated = toArticulationGroups(dialectPhonemes)

  return {
    consonant: dialectPhonemes,
    assonant: vowels,
    attenuated,
    simulated,
  }
}

/**
 * Compare two phoneme patterns and return the best match quality
 */
export function comparePatterns(
  a: PhonemePattern,
  b: PhonemePattern,
): 'consonante' | 'asonante' | 'atenuada' | 'simulada' | null {
  // Perfect consonant rhyme
  if (a.consonant.length >= 2 && a.consonant === b.consonant) return 'consonante'

  // Perfect assonant rhyme
  if (a.assonant.length >= 1 && a.assonant === b.assonant) return 'asonante'

  // Attenuated rhyme (i≈e, u≈o)
  if (a.attenuated.length >= 1 && a.attenuated === b.attenuated) return 'atenuada'

  // Simulated rhyme (consonant equivalence by articulation)
  if (a.simulated.length >= 2 && a.simulated === b.simulated) return 'simulada'

  return null
}
