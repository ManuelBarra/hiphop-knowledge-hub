/**
 * Shared TypeScript interfaces for the AI Agent System.
 * All agents consume AgentContext and return AgentResponse.
 */

// ──────────────────────────────────────────────────────────────
// USER CONTEXT (built from Prisma data before any AI call)
// ──────────────────────────────────────────────────────────────

export type HipHopLevel = 'Toy' | 'Writer' | 'King' | 'Legend'
export type BranchId = 'mcing' | 'djing' | 'breaking' | 'graffiti' | 'knowledge' | 'production'
export type AgentId = 'money-brain' | 'street-mentor' | 'graffiti-ai' | 'growth-ai' | 'seo-content' | 'qa-boss'

export interface BranchSummary {
  branchId: BranchId
  points: number
  completedLessons: number
  totalLessons: number
  completionRate: number // 0-100
  lastQuizScore?: number
}

export interface AgentUserContext {
  userId: string
  userName: string
  totalXP: number
  currentLevel: HipHopLevel
  nextLevel: HipHopLevel | null
  xpToNextLevel: number
  currentStreak: number
  isPremium: boolean
  trialEndsAt?: string | null
  daysSinceJoined: number
  branches: BranchSummary[]
  weakBranches: BranchId[]   // completionRate < 25%
  strongBranches: BranchId[] // completionRate > 75%
  preferredBranch: BranchId | null // most XP
  recentQuizScores: { branchId: string; percentage: number; passed: boolean }[]
  completedLessonsCount: number
  exerciseStreakMax: number
  hasCompletedAnyCertificate: boolean
}

// ──────────────────────────────────────────────────────────────
// AGENT RESPONSES
// ──────────────────────────────────────────────────────────────

export interface AgentResponse<T = unknown> {
  success: boolean
  agentId: AgentId
  data: T
  tokensUsed?: number
  cached?: boolean
  error?: string
}

/** Money Brain specific offer types */
export type OfferType = 'course_premium' | 'mentoria' | 'certificate' | 'community' | 'graffiti_skin'

export interface MoneyBrainOffer {
  shouldOffer: boolean
  offerType?: OfferType
  headline?: string          // "¡Llevas 12 días dominando el MCing!"
  message?: string           // Personalised pitch text
  cta?: string               // Button label
  urgency?: 'low' | 'medium' | 'high'
  stripeProductId?: string
  checkoutUrl?: string
  triggerReason?: string     // Internal: why was this offer triggered?
}

/** Street Mentor recommendation */
export interface MentorRecommendation {
  type: 'lesson' | 'exercise' | 'documentary' | 'quiz' | 'branch'
  branchId: BranchId
  itemId: string
  title: string
  reason: string             // "Completaste el 80% de MCing, esto te lleva al 100%"
  estimatedXP: number
  estimatedMinutes: number
  priority: 'high' | 'medium' | 'low'
}

export interface StreetMentorOutput {
  greeting: string
  recommendations: MentorRecommendation[]
  motivationalMessage: string
  focusSuggestion: string
}

// ──────────────────────────────────────────────────────────────
// AGENT REQUEST (from API Gateway)
// ──────────────────────────────────────────────────────────────

export interface AgentRequest {
  userId: string
  agentId: AgentId
  userMessage?: string   // For conversational agents
  triggerEvent?: string  // For background agents: 'lesson_complete' | 'level_up' | 'quiz_pass'
  metadata?: Record<string, unknown>
}

// ──────────────────────────────────────────────────────────────
// MEMORY
// ──────────────────────────────────────────────────────────────

export interface AgentMemoryEntry {
  agentId: AgentId
  userId: string
  data: Record<string, unknown>
  expiresAt: Date
}
