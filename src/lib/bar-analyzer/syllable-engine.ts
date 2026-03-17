// ════════════════════════════════════════════════════════════════
// Spanish Syllable Engine
// Deterministic syllabification with tonic detection
// ════════════════════════════════════════════════════════════════

import type { SyllableInfo, Accentuation } from './types'

const VOWELS = new Set('aeiouáéíóúü')
const STRONG_VOWELS = new Set('aeoáéó')
const WEAK_VOWELS = new Set('iuíúü')
const ACCENTED_VOWELS = new Set('áéíóú')
const ACCENT_MAP: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' }

function isVowel(ch: string): boolean {
  return VOWELS.has(ch)
}

function isConsonant(ch: string): boolean {
  return /[a-záéíóúüñ]/i.test(ch) && !isVowel(ch)
}

function isStrongVowel(ch: string): boolean {
  return STRONG_VOWELS.has(ch)
}

function isWeakVowel(ch: string): boolean {
  return WEAK_VOWELS.has(ch)
}

function hasAccent(ch: string): boolean {
  return ACCENTED_VOWELS.has(ch)
}

// Can these consonants form a valid onset cluster? (e.g., "pr", "bl", "tr")
const ONSET_CLUSTERS = new Set([
  'bl', 'br', 'cl', 'cr', 'dl', 'dr', 'fl', 'fr', 'gl', 'gr',
  'kl', 'kr', 'pl', 'pr', 'tl', 'tr', 'vl', 'vr',
])

function isValidOnsetCluster(a: string, b: string): boolean {
  return ONSET_CLUSTERS.has(a + b)
}

/**
 * Split a Spanish word into syllables using standard rules:
 * - Maximum onset principle
 * - Diphthongs: strong+weak, weak+strong, weak+weak (no accent on weak)
 * - Triphthongs: weak+strong+weak
 * - Hiatuses: strong+strong, accented-weak+strong/weak
 */
export function splitSyllables(word: string): string[] {
  const w = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
  if (!w) return []
  if (w.length <= 1) return [w]

  const syllables: string[] = []
  let current = ''

  for (let i = 0; i < w.length; i++) {
    const ch = w[i]
    current += ch

    // If we're at the last character, close the syllable
    if (i === w.length - 1) {
      syllables.push(current)
      current = '' // reset so post-loop check doesn't duplicate
      break
    }

    const next = w[i + 1]

    // Current is a vowel — check what follows
    if (isVowel(ch)) {
      if (isVowel(next)) {
        // Two adjacent vowels — diphthong or hiatus?
        if (isHiatus(ch, next)) {
          // Hiatus: break here
          syllables.push(current)
          current = ''
        }
        // Diphthong: continue in same syllable
      } else if (isConsonant(next)) {
        // Vowel followed by consonant — look ahead to decide break point
        const breakPoint = findConsonantBreak(w, i + 1)
        if (breakPoint > i + 1) {
          // Add consonants that belong to coda
          current += w.slice(i + 1, breakPoint)
          i = breakPoint - 1
        }
        syllables.push(current)
        current = ''
      }
    }
    // Current is consonant — keep building
  }

  if (current && syllables.length > 0) {
    syllables[syllables.length - 1] += current
  } else if (current) {
    syllables.push(current)
  }

  return syllables.length > 0 ? syllables : [w]
}

/**
 * Determine if two adjacent vowels form a hiatus (separate syllables)
 */
function isHiatus(a: string, b: string): boolean {
  // Two strong vowels = hiatus
  if (isStrongVowel(a) && isStrongVowel(b)) return true
  // Accented weak vowel next to any vowel = hiatus
  if (isWeakVowel(a) && hasAccent(a)) return true
  if (isWeakVowel(b) && hasAccent(b)) return true
  return false
}

/**
 * Given a consonant cluster starting at position `start`, find where to break
 * for the syllable boundary. Returns the index where the next syllable's onset begins.
 */
function findConsonantBreak(word: string, start: number): number {
  let end = start

  // Count consecutive consonants
  while (end < word.length && isConsonant(word[end])) {
    end++
  }

  const clusterLen = end - start

  // FIX: when the cluster runs to end of word, ALL consonants stay in the
  // current syllable's coda (return end, not start).
  // Previously returned `start`, which left them orphaned as a spurious syllable.
  if (end >= word.length) return end

  // Single consonant → onset of next syllable
  if (clusterLen === 1) return start

  // Digraphs 'll', 'rr', 'ch' are single phonemes — always go intact to next onset
  if (clusterLen >= 2) {
    const firstTwo = word[start] + word[start + 1]
    if (firstTwo === 'll' || firstTwo === 'rr' || firstTwo === 'ch') {
      return start
    }
  }

  // Two consonants
  if (clusterLen === 2) {
    if (isValidOnsetCluster(word[start], word[start + 1])) {
      return start // both go to next onset
    }
    return start + 1 // first is coda, second is onset
  }

  // Three or more consonants
  if (isValidOnsetCluster(word[end - 2], word[end - 1])) {
    return end - 2 // last two go to next onset
  }
  return end - 1 // only last consonant goes to next onset
}

/**
 * Find the index of the tonic (stressed) syllable
 */
function findTonicIndex(syllables: string[], word: string): number {
  if (syllables.length === 0) return 0
  if (syllables.length === 1) return 0

  // Check for explicit accent mark
  for (let i = 0; i < syllables.length; i++) {
    for (const ch of syllables[i]) {
      if (hasAccent(ch)) return i
    }
  }

  // No accent mark — apply Spanish default rules
  const clean = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
  const lastChar = clean[clean.length - 1]

  // Words ending in vowel, 'n', or 's' → llana (penultimate)
  if (isVowel(lastChar) || lastChar === 'n' || lastChar === 's') {
    return Math.max(0, syllables.length - 2)
  }

  // Words ending in other consonants → aguda (last)
  return syllables.length - 1
}

/**
 * Classify accentuation type
 */
function classifyAccentuation(tonicIndex: number, totalSyllables: number): Accentuation {
  if (totalSyllables === 1) return 'monosílaba'
  const fromEnd = totalSyllables - 1 - tonicIndex
  if (fromEnd === 0) return 'aguda'
  if (fromEnd === 1) return 'llana'
  if (fromEnd === 2) return 'esdrújula'
  return 'sobreesdrújula'
}

/**
 * Find the character index of the tonic vowel in the original word
 */
function findTonicVowelIndex(word: string, syllables: string[], tonicIndex: number): number {
  const clean = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')

  // Calculate offset to the tonic syllable
  let charOffset = 0
  for (let i = 0; i < tonicIndex; i++) {
    charOffset += syllables[i].length
  }

  const tonicSyllable = syllables[tonicIndex] || ''

  // Find the last vowel in the tonic syllable (or accented one)
  let vowelPos = -1
  for (let i = 0; i < tonicSyllable.length; i++) {
    if (hasAccent(tonicSyllable[i])) return charOffset + i
    if (isVowel(tonicSyllable[i])) vowelPos = charOffset + i
  }

  // If no accent mark found, use the first strong vowel or last vowel
  for (let i = 0; i < tonicSyllable.length; i++) {
    if (isStrongVowel(tonicSyllable[i])) return charOffset + i
  }

  return vowelPos >= 0 ? vowelPos : Math.min(charOffset, clean.length - 1)
}

/**
 * Main entry: analyze a single word's syllable structure
 */
export function analyzeSyllables(word: string): SyllableInfo {
  const clean = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
  if (!clean) {
    return { word, syllables: [], count: 0, tonicIndex: 0, accentuation: 'monosílaba', tonicVowelIndex: 0 }
  }

  const syllables = splitSyllables(clean)
  const tonicIndex = findTonicIndex(syllables, clean)
  const accentuation = classifyAccentuation(tonicIndex, syllables.length)
  const tonicVowelIndex = findTonicVowelIndex(clean, syllables, tonicIndex)

  return {
    word: clean,
    syllables,
    count: syllables.length,
    tonicIndex,
    accentuation,
    tonicVowelIndex,
  }
}

/**
 * Get accent compensation for end-of-verse metric adjustment
 * Aguda: +1, Llana: 0, Esdrújula: -1, Sobreesdrújula: -2
 */
export function getAccentCompensation(accentuation: Accentuation): number {
  switch (accentuation) {
    case 'aguda': return 1
    case 'llana': return 0
    case 'esdrújula': return -1
    case 'sobreesdrújula': return -2
    case 'monosílaba': return 1  // monosyllables are inherently aguda
  }
}

// Re-export utilities for use by other modules
export { isVowel, isConsonant, hasAccent, isStrongVowel, isWeakVowel, ACCENT_MAP }
