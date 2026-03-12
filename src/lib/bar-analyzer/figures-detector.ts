// ════════════════════════════════════════════════════════════════
// Rhetorical Figures Detector
// Detects: aliteración, anáfora, metáfora, símil
// ════════════════════════════════════════════════════════════════

import type { FiguraRetorica } from './types'
import { isVowel } from './syllable-engine'

/**
 * Detect all rhetorical figures in the text
 */
export function detectFigures(lines: string[]): FiguraRetorica[] {
  return [
    ...detectAnafora(lines),
    ...detectAliteracion(lines),
    ...detectMetafora(lines),
    ...detectSimil(lines),
  ]
}

/**
 * Anaphora: repeated first word across consecutive lines
 */
function detectAnafora(lines: string[]): FiguraRetorica[] {
  const results: FiguraRetorica[] = []
  let run: number[] = []
  let runWord = ''

  for (let i = 0; i < lines.length; i++) {
    const word = lines[i].trim().split(/\s+/)[0]?.toLowerCase().replace(/[^a-záéíóúüñ]/g, '') || ''
    const continues = run.length > 0 && word === runWord && word.length > 2

    if (continues) {
      run.push(i)
    } else {
      if (run.length >= 2) {
        results.push({ type: 'anafora', label: `"${runWord}"`, lines: [...run] })
      }
      run = word.length > 2 ? [i] : []
      runWord = word
    }
  }

  if (run.length >= 2) {
    results.push({ type: 'anafora', label: `"${runWord}"`, lines: [...run] })
  }

  return results
}

/**
 * Alliteration: repeated initial consonants within a single line (≥3 matches)
 */
function detectAliteracion(lines: string[]): FiguraRetorica[] {
  const results: FiguraRetorica[] = []

  lines.forEach((line, i) => {
    const words = line.trim().split(/\s+/).filter((w) => w.length > 2)
    const initConsonants = words
      .map((w) => {
        const ch = w.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')[0]
        return ch && !isVowel(ch) ? ch : null
      })
      .filter((c): c is string => c !== null)

    const freq: Record<string, number> = {}
    for (const c of initConsonants) {
      freq[c] = (freq[c] || 0) + 1
    }

    for (const [c, count] of Object.entries(freq)) {
      if (count >= 3) {
        results.push({ type: 'aliteracion', label: `"/${c}/"`, lines: [i] })
        break
      }
    }
  })

  return results
}

/**
 * Metaphor: "es/eres/soy/somos + article + noun" without "como"
 */
function detectMetafora(lines: string[]): FiguraRetorica[] {
  const results: FiguraRetorica[] = []

  lines.forEach((line, i) => {
    if (
      /\b(es|eres|soy|somos)\s+(un|una|el|la|mi|tu)\b/i.test(line) &&
      !/\bcomo\b/i.test(line)
    ) {
      results.push({ type: 'metafora', label: '', lines: [i] })
    }
  })

  return results
}

/**
 * Simile: "como + word", "igual que", "parece", "semejante a"
 */
function detectSimil(lines: string[]): FiguraRetorica[] {
  const results: FiguraRetorica[] = []

  lines.forEach((line, i) => {
    if (/\bcomo\s+\w|\bigual que\b|\bparece\b|\bsemejante\s+a\b/i.test(line)) {
      results.push({ type: 'simil', label: '', lines: [i] })
    }
  })

  return results
}
