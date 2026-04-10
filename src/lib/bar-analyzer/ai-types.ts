export interface AILinePart {
  text: string;
  clusterId?: string; // 'A', 'B', 'C' -> determines the rhyme color. Only present if the word rhymes.
  isInternal?: boolean; // true if it's an internal rhyme
}

export interface AILine {
  lineIndex: number;
  originalText: string;
  syllables: number;
  parts: AILinePart[];
}

export interface AISlang {
  word: string;
  meaning: string;
}

export interface AIMetaphor {
  lineIndex: number;
  quote: string;
  explanation: string;
}

export interface AILyricAnalysis {
  lines: AILine[];
  slangDictionary: AISlang[];
  metaphors: AIMetaphor[];
  feedback: string;
  suggestedFlow: 'lento' | 'medio' | 'rápido' | 'dobles';
  rhymeDensity: number; // 0-100 percentage
}
