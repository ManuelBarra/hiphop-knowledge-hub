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

export const CATEGORY_LABELS: Record<LessonCategory, string> = {
  fundamentos: 'Fundamentos',
  tecnica: 'Técnica',
  historia: 'Historia',
  teoria: 'Teoría',
  practica: 'Práctica',
  profesional: 'Profesional'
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
  | 'audio_example'
  | 'diagram'
  | 'comparison'
  | 'timeline'
  | 'glossary'
  | 'formula'
  | 'practice_routine'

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

// ==================== CERTIFICADOS ====================
export interface Certificate {
  id: string
  userId: string
  userName: string
  branchId: string
  branchTitle: string
  level: RankLevel
  issuedAt: string
  verificationCode: string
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
