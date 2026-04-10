// ════════════════════════════════════════════════════════════════
// AI Lyric Analysis — Type definitions for the AI-native analyzer
// ════════════════════════════════════════════════════════════════

export interface AILinePart {
  text: string
  clusterId?: string   // 'A', 'B', 'C' → determines rhyme color
  isInternal?: boolean // true if it's an internal rhyme
}

export interface AILine {
  lineIndex: number
  originalText: string
  syllables: number
  parts: AILinePart[]
}

export interface AISlang {
  word: string
  meaning: string
}

export interface AIMetaphor {
  lineIndex: number
  quote: string
  explanation: string
}

export interface AIImprovement {
  lineIndex: number
  original: string
  rewritten: string
  reason: string
}

export interface AITechnicalBreakdown {
  rima: number        // 0-100
  flow: number        // 0-100
  wordplay: number    // 0-100
  storytelling: number // 0-100
  vocabulario: number // 0-100
}

export interface AICulturalReference {
  reference: string
  context: string
}

export interface AILyricAnalysis {
  lines: AILine[]
  slangDictionary: AISlang[]
  metaphors: AIMetaphor[]
  feedback: string
  suggestedFlow: 'lento' | 'medio' | 'rápido' | 'dobles'
  rhymeDensity: number // 0-100
  score: number        // 0-100 global score
  technicalBreakdown: AITechnicalBreakdown
  improvements: AIImprovement[]
  culturalReferences: AICulturalReference[]
  comparableArtists: string[]
}
