// ════════════════════════════════════════════════════════════════
// Bar Analyzer — Type definitions
// ════════════════════════════════════════════════════════════════

export type Accentuation = 'aguda' | 'llana' | 'esdrújula' | 'sobreesdrújula' | 'monosílaba'

export interface SyllableInfo {
  word: string
  syllables: string[]
  count: number
  tonicIndex: number
  accentuation: Accentuation
  tonicVowelIndex: number
}

export interface SinalefaInfo {
  wordAIndex: number
  wordBIndex: number
  position: number
  syllablesReduced: number
}

export interface PhonemePattern {
  consonant: string
  assonant: string
  attenuated: string
  simulated: string
}

export type RhymeQuality = 'consonante' | 'asonante' | 'atenuada' | 'simulada'

export interface RhymeMatch {
  quality: RhymeQuality
  lineA: number
  lineB: number
  endA: string
  endB: string
  syllableLength: number
  clusterId: string
}

export interface VerseAnalysis {
  text: string
  syllables: number
  rawSyllables: number
  words: number
  rhymeEnd: string
  sinalefas: SinalefaInfo[]
  accentCompensation: number
}

export interface AnalyzerSettings {
  seseo: boolean
  commaBreaksSinalefa: boolean
  sinalefaStrict: boolean
  minMultiLength: number
  windowSize: number
}

export type RhymeScheme = 'AABB' | 'ABAB' | 'ABBA' | 'AAAA' | 'mixed' | 'free'

export const DEFAULT_SETTINGS: AnalyzerSettings = {
  seseo: true,
  commaBreaksSinalefa: false,
  sinalefaStrict: false,
  minMultiLength: 2,
  windowSize: 16,
}

// ─── New display types ───────────────────────────────────────────

export interface WordDisplay {
  raw: string           // original word with punctuation
  clean: string         // letters only
  syllables: string[]   // ['ven', 'go']
  hyphenated: string    // 'ven-go'
  sinalefaAfter: boolean // sinalefa with next word
}

export interface LineResult {
  allLineIndex: number   // index in all lines (inc. empty)
  nonEmptyIndex: number  // index among non-empty lines (-1 if empty)
  isEmpty: boolean
  text: string
  words: WordDisplay[]
  rawSyllables: number
  metricSyllables: number
  sinalefaCount: number
  accentCompensation: number
  rhymeLabel: string | null
  clusterId: string | null
  clusterColor: string | null
}

export interface RhymeCluster {
  id: string
  color: string
  label: string
  lineIndices: number[]  // nonEmpty indices
}

export interface AnalysisOutput {
  lines: LineResult[]
  scheme: string | null
  clusters: RhymeCluster[]
  totalBars: number
  avgSyllables: number
}
