// Sistema de Tipos para Escuela Superior de Cultura Hip Hop

// ==================== NIVELES Y RANKINGS ====================
export type RankLevel = 'Toy' | 'Writer' | 'King' | 'Legend'

export const RANK_ORDER: RankLevel[] = ['Toy', 'Writer', 'King', 'Legend']

export const RANK_POINTS: Record<RankLevel, number> = {
  'Toy': 0,
  'Writer': 500,
  'King': 2000,
  'Legend': 5000
}

// ==================== CATEGORIAS DE LECCIONES ====================
export type LessonCategory =
  | 'fundamentos'
  | 'tecnica'
  | 'historia'
  | 'teoria'
  | 'practica'
  | 'profesional'
  | 'vocabulario'
  | 'sound-design'
  | 'conocimiento'

export const CATEGORY_LABELS: Record<LessonCategory, string> = {
  fundamentos: 'Fundamentos',
  tecnica: 'Técnica',
  historia: 'Historia',
  teoria: 'Teoría',
  practica: 'Práctica',
  profesional: 'Profesional',
  vocabulario: 'Vocabulario',
  'sound-design': 'Sound Design',
  conocimiento: 'Conocimiento'
}

// ==================== EJERCICIOS ====================
export type ExerciseType = 'physical' | 'writing' | 'audio' | 'video' | 'quiz' | 'daily'
export type VerificationMethod = 'self' | 'timer' | 'upload'

export interface Exercise {
  id: string
  type: ExerciseType
  title: string
  instructions: string
  duration: string
  frequency?: string // "diario", "3x semana"
  verificationMethod: VerificationMethod
  completionCriteria?: string
}

// ==================== HERRAMIENTAS EXTERNAS ====================
export type ToolType = 'daw' | 'trainer' | 'app' | 'resource' | 'software'

export interface ExternalTool {
  name: string
  url: string
  type: ToolType
  required: boolean
  level: RankLevel
  branches: string[]
  description?: string
  tutorialUrl?: string
}

// ==================== DOCUMENTALES ====================
export interface Documentary {
  id: string
  title: string
  year: number
  url: string
  duration: string
  description: string
  requiredForBranches: string[]
  level: RankLevel
  thumbnail?: string
}

// ==================== CONTENIDO DE LECCIONES ====================
export type ContentType =
  | 'text'
  | 'heading'
  | 'list'
  | 'quote'
  | 'tip'
  | 'exercise'
  | 'warning'
  // Nuevos tipos:
  | 'video_embed'
  | 'local_video'
  | 'ppt_embed'
  | 'audio_example'
  | 'diagram'
  | 'comparison'
  | 'timeline'
  | 'glossary'
  | 'formula'
  | 'practice_routine'
  | 'table'

export interface TimelineEvent {
  year: number
  event: string
}

export interface GlossaryTerm {
  term: string
  definition: string
}

export interface TableData {
  header: string[]
  rows: string[][]
}

export interface PracticeRoutineItem {
  step: string
  duration: string
  notes?: string
}

export interface LessonContent {
  type: ContentType
  content: string
  items?: string[]
  // Campos extendidos:
  videoId?: string
  videoSrc?: string
  pptSrc?: string
  imageUrl?: string
  tableData?: TableData
  timelineEvents?: TimelineEvent[]
  glossaryTerms?: GlossaryTerm[]
  routineItems?: PracticeRoutineItem[]
  formula?: string
}

// ==================== RECURSOS ====================
export type ResourceType = 'video' | 'document' | 'tool' | 'archive' | 'documentary' | 'audio'

export interface Resource {
  type: ResourceType
  title: string
  url: string
  description?: string
  duration?: string
}

// ==================== LECCIONES ====================
export interface Lesson {
  id: string
  title: string
  description: string
  duration: string
  xpReward: number
  level: RankLevel
  category: LessonCategory
  // Campos extendidos:
  prerequisites?: string[]
  estimatedPracticeTime?: string
  documentaryRequired?: string[]
  externalTools?: ExternalTool[]
  practicalExercises?: Exercise[]
  content: LessonContent[]
  resources: Resource[]
}

// ==================== QUIZZES ====================
export type QuizDifficulty = 'basic' | 'intermediate' | 'advanced' | 'expert'

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  difficulty: QuizDifficulty
  level?: RankLevel
}

// ==================== RAMAS (BRANCHES) ====================
export interface LevelRequirement {
  rank: RankLevel
  pointsRequired: number
  description: string
  skills: string[]
}

export interface HipHopBranch {
  id: string
  title: string
  emoji: string
  description: string
  subBranches: string[]
  levels: LevelRequirement[]
  color: string
}

export interface BranchLessons {
  branchId: string
  lessons: Lesson[]
  quizQuestions: QuizQuestion[]
}

// ==================== PROGRESO DE USUARIO ====================
export interface UserBranchProgress {
  branchId: string
  points: number
  currentLevel: RankLevel
  completedLessons: string[]
  completedExercises: string[]
  watchedDocumentaries: string[]
  quizScores: { quizId: string; score: number; date: string }[]
}

export interface UserProgress {
  userId: string
  userName: string
  rank: RankLevel
  totalPoints: number
  branchProgress: UserBranchProgress[]
  currentStreak: number
  lastActivity: string
}

// ==================== GLOSARIO ====================
export interface GlossaryEntry {
  term: string
  definition: string
  category: string
  relatedTerms?: string[]
}

// ==================== BIBLIOGRAFIA ====================
export interface BibliographyEntry {
  title: string
  author?: string
  year?: number
  url: string
  type: 'book' | 'article' | 'archive' | 'documentary' | 'website'
  description: string
}

// ==================== GRAFFITI BACKGROUNDS ====================
export type GraffitiBackgroundType = 'brick' | 'concrete' | 'metal' | 'wood'

export interface GraffitiBackground {
  id: string
  name: string
  imageUrl: string
  type: GraffitiBackgroundType
  description?: string
}

// ==================== HIP HOP HEADS ====================
export type ArtistBranch = 'mcing' | 'djing' | 'breaking' | 'graffiti' | 'knowledge' | 'production'

export interface ArtistTrack {
  id: string
  artistId: string
  title: string
  soundcloudUrl?: string
  spotifyUrl?: string
  youtubeUrl?: string
  coverUrl?: string
  genre?: string
  bpm?: number
  releaseYear?: number
  isForSale: boolean
  price?: number
}

export interface ArtistEvent {
  id: string
  artistId: string
  title: string
  description?: string
  venue?: string
  city?: string
  country?: string
  eventDate: string
  ticketUrl?: string
  imageUrl?: string
  isOnline: boolean
}

export interface Artist {
  id: string
  userId: string
  stageName: string
  bio?: string
  city?: string
  country?: string
  branches: ArtistBranch[]
  instagram?: string
  soundcloud?: string
  spotify?: string
  youtube?: string
  website?: string
  avatarUrl?: string
  coverUrl?: string
  isVerified: boolean
  tracks: ArtistTrack[]
  events: ArtistEvent[]
}

// ==================== FREESTYLE TRAINER ====================
export type BeatStyle = 'boom-bap' | 'trap' | 'lo-fi' | 'cloud-rap' | 'drill' | 'jazz-rap' | 'conscious'

export interface Producer {
  id: string
  name: string
  city?: string
  country?: string
  instagram?: string
  email?: string
  website?: string
  soundcloud?: string
  avatarUrl?: string
  bio?: string
}

export interface Beat {
  id: string
  producerId: string
  producer: Producer
  title: string
  bpm: number
  key?: string
  style: BeatStyle
  duration: number
  audioUrl: string
  coverUrl?: string
  price?: number
  isExclusive: boolean
}

export type FreestyleWordCategory = 'sustantivo' | 'verbo' | 'adjetivo' | 'lugar' | 'concepto' | 'hiphop'

export interface FreestyleWord {
  word: string
  category: FreestyleWordCategory
  difficulty: 'easy' | 'hard'
  weight: number // 1-10, used in weighted selection
}

// Round types for freestyle sessions
export type RoundType = 'acapella' | 'word-easy' | 'word-hard' | 'theme' | 'character' | 'object' | 'free' | 'deluxe'
export type FreestyleMode = 'solo' | 'versus'
export type FreestyleStatus = 'idle' | 'configuring' | 'countdown' | 'playing' | 'paused' | 'between-rounds' | 'finished'

export interface RoundConfig {
  type: RoundType
  label: string
  description: string
  durationSeconds: number
  wordIntervalMs?: number // how often the word changes (ms)
}

export interface CharacterPair {
  id: string
  nameA: string
  nameB: string
  context: string
}

export interface FreestyleTheme {
  id: string
  name: string
  description: string
}

export interface FreestyleObject {
  id: string
  name: string
  emoji: string
}

export interface FreestyleSessionData {
  mode: FreestyleMode
  rounds: RoundConfig[]
  beatId: string | null
  totalDuration: number
  wordsUsed: string[]
  coinTossWinner?: 'A' | 'B'
  completedAt: string
}

// ==================== ANALIZADOR DE BARRAS ====================
export type RhymeScheme = 'AABB' | 'ABAB' | 'ABBA' | 'AAAA' | 'mixed' | 'free'

export interface SyllableVerse {
  text: string
  syllables: number
  words: number
  stressPattern?: string // 'da-DUM-da-DUM' etc.
  rhymeEnd?: string      // últimas sílabas para detectar rima
}

export interface BarAnalysisResult {
  verses: SyllableVerse[]
  totalBars: number
  avgSyllables: number
  minSyllables: number
  maxSyllables: number
  rhymeScheme: RhymeScheme
  rhymeGroups: Record<string, number[]> // ending → line indices
}

// ==================== TUTORIALES DE MÁQUINAS ====================
export type MachineType = 'mpc' | 'sp404' | 'roland404' | 'akai-force' | 'maschine' | 'push'
export type HipHopStyle = 'boom-bap' | 'trap' | 'lo-fi' | 'cloud-rap' | 'drill' | 'jazz-rap' | 'conscious' | 'crunk' | 'gangsta'

export interface MachineTutorial {
  id: string
  machine: MachineType
  title: string
  description: string
  videoId: string
  level: RankLevel
  style?: HipHopStyle
  duration?: string
}

// ==================== HELPERS ====================
export function getRankFromPoints(points: number): RankLevel {
  if (points >= RANK_POINTS['Legend']) return 'Legend'
  if (points >= RANK_POINTS['King']) return 'King'
  if (points >= RANK_POINTS['Writer']) return 'Writer'
  return 'Toy'
}

export function getNextRank(currentRank: RankLevel): RankLevel | null {
  const currentIndex = RANK_ORDER.indexOf(currentRank)
  if (currentIndex === -1 || currentIndex >= RANK_ORDER.length - 1) return null
  return RANK_ORDER[currentIndex + 1]
}

export function getPointsToNextRank(currentPoints: number): number {
  const currentRank = getRankFromPoints(currentPoints)
  const nextRank = getNextRank(currentRank)
  if (!nextRank) return 0
  return RANK_POINTS[nextRank] - currentPoints
}
