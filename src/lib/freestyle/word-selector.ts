import type { FreestyleWord, FreestyleWordCategory } from '@/types'

/**
 * Weighted random selection algorithm for freestyle words.
 * - Higher weight = higher probability of selection
 * - No repeated words within a session
 * - No two consecutive words from the same category
 */
export function selectWeightedWord(
  available: FreestyleWord[],
  usedWords: Set<string>,
  lastCategory: FreestyleWordCategory | null
): FreestyleWord | null {
  // Filter out used words and (if possible) same category as last
  let candidates = available.filter(w => !usedWords.has(w.word))

  if (candidates.length === 0) return null

  // Try to avoid same category as last word
  if (lastCategory) {
    const diverseCandidates = candidates.filter(w => w.category !== lastCategory)
    if (diverseCandidates.length > 0) {
      candidates = diverseCandidates
    }
  }

  // Weighted random selection
  const totalWeight = candidates.reduce((sum, w) => sum + w.weight, 0)
  let random = Math.random() * totalWeight

  for (const word of candidates) {
    random -= word.weight
    if (random <= 0) return word
  }

  // Fallback (shouldn't reach here)
  return candidates[candidates.length - 1]
}

/**
 * Select multiple words with diversity guarantees
 */
export function selectWordBatch(
  available: FreestyleWord[],
  count: number,
  usedWords: Set<string>
): FreestyleWord[] {
  const selected: FreestyleWord[] = []
  const localUsed = new Set(usedWords)
  let lastCategory: FreestyleWordCategory | null = null

  for (let i = 0; i < count; i++) {
    const word = selectWeightedWord(available, localUsed, lastCategory)
    if (!word) break
    selected.push(word)
    localUsed.add(word.word)
    lastCategory = word.category
  }

  return selected
}
