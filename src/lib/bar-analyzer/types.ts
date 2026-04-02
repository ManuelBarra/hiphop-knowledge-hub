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
  /** Number of matching syllables (≥2 = multi-syllable rhyme) */
  multiSyllableScore: number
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

/** A rhyme detected *inside* a single verse (between two words in the same line) */
export interface InternalRhyme {
  wordIndexA: number    // position of first rhyming word in the line
  wordIndexB: number    // position of second rhyming word
  wordA: string
  wordB: string
  quality: RhymeQuality
  isMulti: boolean      // true if ≥2 matching phonetic syllables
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
  /** Internal rhymes detected within this line */
  internalRhymes: InternalRhyme[]
}

export interface RhymeCluster {
  id: string
  color: string
  label: string
  lineIndices: number[]  // nonEmpty indices
}

// ─── Rap-specific metrics ────────────────────────────────────────

export type FlowSpeed = 'lento' | 'medio' | 'rápido' | 'dobles'

export interface RapMetrics {
  /** % of non-empty lines that have at least one rhyme (end or internal) 0–100 */
  rhymeDensity: number
  /** Flow consistency: 100 = all bars same syllable count. Lower = more variation */
  flowConsistency: number
  /** Total multi-syllable rhyme matches (end-rhymes with ≥2 matching syllables) */
  multiSyllableCount: number
  /** Total internal rhymes across all lines */
  internalRhymeCount: number
  /** Suggested flow speed based on avg syllables */
  suggestedFlow: FlowSpeed
}

export interface AnalysisOutput {
  lines: LineResult[]
  scheme: string | null
  clusters: RhymeCluster[]
  totalBars: number
  avgSyllables: number
  /** Hip-hop specific metrics */
  rapMetrics: RapMetrics
}
