// ════════════════════════════════════════════════════════════════
// Bar Analyzer — Type definitions
// ════════════════════════════════════════════════════════════════

export type Accentuation = 'aguda' | 'llana' | 'esdrújula' | 'sobreesdrújula' | 'monosílaba'

export interface SyllableInfo {
  word: string
  syllables: string[]
  count: number
  tonicIndex: number         // index within syllables[] of the stressed syllable
  accentuation: Accentuation
  tonicVowelIndex: number    // char index of the tonic vowel within the original word
}

export interface SinalefaInfo {
  wordAIndex: number
  wordBIndex: number
  position: number           // char position in the full line
  syllablesReduced: number   // always 1
}

export interface PhonemePattern {
  consonant: string   // full phoneme pattern from tonic vowel
  assonant: string    // vowels only
  attenuated: string  // vowels with i≈e, u≈o in unstressed positions
  simulated: string   // consonants grouped by articulation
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

export interface MultiRhyme {
  vowelPattern: string
  lines: number[]          // line indices involved
  matchLength: number      // number of consecutive vowels matched
  positions: Array<{ line: number; wordStart: number; wordEnd: number }>
}

export interface FiguraRetorica {
  type: 'aliteracion' | 'anafora' | 'metafora' | 'simil'
  label: string
  lines: number[]
}

export interface VerseAnalysis {
  text: string
  syllables: number          // metric syllable count (with sinalefa + accent compensation)
  rawSyllables: number       // raw syllable count (no adjustments)
  words: number
  rhymeEnd: string
  sinalefas: SinalefaInfo[]
  accentCompensation: number // -1, 0, or +1
}

export interface RDFResult {
  rdfScore: number      // raw density
  flowScore: number     // 0-100 combined score
  avgMatchLength: number
  maxMatchLength: number
  totalRhymes: number
  multiRhymeCount: number
}

export interface AnalyzerSettings {
  seseo: boolean              // true = s/z/c(e,i) → /s/ (default true, LATAM)
  commaBreaksSinalefa: boolean // true = commas block sinalefa (default false for rap)
  sinalefaStrict: boolean     // true = apply tonic clash rule
  minMultiLength: number      // min vowels for multisyllabic detection (default 2)
  windowSize: number          // comparison window for rhyme detection (default 8)
}

export const DEFAULT_SETTINGS: AnalyzerSettings = {
  seseo: true,
  commaBreaksSinalefa: false,
  sinalefaStrict: false,
  minMultiLength: 2,
  windowSize: 8,
}

export interface DecorationData {
  from: number
  to: number
  color: string
  type: 'rhyme' | 'multi' | 'sinalefa'
  clusterId?: string
}

export type RhymeScheme = 'AABB' | 'ABAB' | 'ABBA' | 'AAAA' | 'mixed' | 'free'

export interface InternalHighlight {
  word: string    // original word as it appears in the text
  color: string   // cluster color
}

export interface AnalysisResult {
  verses: VerseAnalysis[]
  totalBars: number
  avgSyllables: number
  minSyllables: number
  maxSyllables: number
  rhymeScheme: RhymeScheme
  rhymeMatches: RhymeMatch[]
  multiRhymes: MultiRhyme[]
  rhymeClusters: Map<string, number[]>  // clusterId → line indices
  clusterColors: Map<string, string>    // clusterId → hex color
  internalHighlights: Map<number, InternalHighlight[]>  // lineIdx → mid-line rhyme words
  rdf: RDFResult
  figures: FiguraRetorica[]
  schemeLabels: string[]
  decorations: DecorationData[]
}

// Worker messages
export interface AnalyzeRequest {
  type: 'analyze'
  text: string
  settings: AnalyzerSettings
}

export interface AnalyzeResponse {
  type: 'result'
  result: Omit<AnalysisResult, 'rhymeClusters' | 'clusterColors'> & {
    rhymeClusters: Array<[string, number[]]>
    clusterColors: Array<[string, string]>
  }
}

export type WorkerMessage = AnalyzeRequest
export type WorkerResponse = AnalyzeResponse
