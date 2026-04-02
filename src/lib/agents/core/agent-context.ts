/**
 * Agent Context Builder
 * Reads user data from Prisma and builds a rich AgentUserContext
 * that gets serialized and sent to Claude for personalized responses.
 */

import { prisma } from '@/lib/prisma'
import { calculateRank, calculateProgress } from '@/types/ranks'
import type { AgentUserContext, BranchId, BranchSummary, HipHopLevel } from './agent-types'

// How many lessons exist per branch (approximate — used for completion rate)
const BRANCH_LESSON_COUNTS: Record<BranchId, number> = {
  mcing: 12,
  djing: 10,
  breaking: 8,
  graffiti: 9,
  knowledge: 11,
  production: 10,
}

const BRANCH_NAMES: BranchId[] = ['mcing', 'djing', 'breaking', 'graffiti', 'knowledge', 'production']

/**
 * Builds a complete AgentUserContext for a given userId.
 * Call this once per API request before dispatching to any agent.
 */
export async function buildAgentContext(userId: string): Promise<AgentUserContext> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      progress: {
        include: {
          branches: true,
          lessonProgress: true,
          exerciseCompletions: {
            orderBy: { streak: 'desc' },
            take: 1,
          },
          quizAttempts: {
            orderBy: { attemptedAt: 'desc' },
            take: 20,
          },
        },
      },
    },
  })

  if (!user) {
    throw new Error(`User not found: ${userId}`)
  }

  const progress = user.progress
  const totalXP = progress?.totalPoints ?? 0
  const rankInfo = calculateRank(totalXP)
  const progressInfo = calculateProgress(totalXP)

  const currentLevel = rankInfo.name as HipHopLevel
  const nextLevel = progressInfo.nextRank?.name as HipHopLevel | null
  const xpToNextLevel = progressInfo.pointsToNext

  // Build branch summaries
  const branches: BranchSummary[] = BRANCH_NAMES.map((branchId) => {
    const branchProgress = progress?.branches.find((b) => b.branchId === branchId)
    const branchPoints = branchProgress?.points ?? 0
    const totalLessons = BRANCH_LESSON_COUNTS[branchId]

    // Count completed lessons for this branch (lessonId starts with branchId)
    const completedLessons =
      progress?.lessonProgress.filter((lp) => lp.lessonId.startsWith(branchId)).length ?? 0

    const completionRate = Math.min(100, Math.round((completedLessons / totalLessons) * 100))

    // Get latest quiz score for this branch
    const latestQuiz = progress?.quizAttempts.find((qa) => qa.branchId === branchId)

    return {
      branchId,
      points: branchPoints,
      completedLessons,
      totalLessons,
      completionRate,
      lastQuizScore: latestQuiz?.percentage,
    }
  })

  const weakBranches = branches
    .filter((b) => b.completionRate < 25)
    .map((b) => b.branchId)

  const strongBranches = branches
    .filter((b) => b.completionRate > 75)
    .map((b) => b.branchId)

  const preferredBranch =
    branches.reduce((best, b) => (b.points > best.points ? b : best), branches[0])?.branchId ??
    null

  const recentQuizScores = (progress?.quizAttempts ?? []).slice(0, 10).map((qa) => ({
    branchId: qa.branchId,
    percentage: qa.percentage,
    passed: qa.passed,
  }))

  const exerciseStreakMax = progress?.exerciseCompletions[0]?.streak ?? 0

  const hasCompletedAnyCertificate =
    (await prisma.certificate.count({ where: { userId } })) > 0

  const daysSinceJoined = Math.floor(
    (Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24)
  )

  return {
    userId,
    userName: user.name ?? 'Emcee',
    totalXP,
    currentLevel,
    nextLevel,
    xpToNextLevel,
    currentStreak: progress?.currentStreak ?? 0,
    isPremium: user.isPremium,
    trialEndsAt: user.trialEndsAt?.toISOString() ?? null,
    daysSinceJoined,
    branches,
    weakBranches,
    strongBranches,
    preferredBranch,
    recentQuizScores,
    completedLessonsCount: progress?.lessonProgress.length ?? 0,
    exerciseStreakMax,
    hasCompletedAnyCertificate,
  }
}

/**
 * Serializes AgentUserContext to a compact string for Claude's system prompt.
 * Keeps token usage minimal.
 */
export function serializeContextForClaude(ctx: AgentUserContext): string {
  const branchSummary = ctx.branches
    .map((b) => `${b.branchId}: ${b.completionRate}% (${b.points}XP)`)
    .join(', ')

  return `
USUARIO: ${ctx.userName} | Nivel: ${ctx.currentLevel} | XP Total: ${ctx.totalXP}
Días en la plataforma: ${ctx.daysSinceJoined} | Racha: ${ctx.currentStreak} días
Premium: ${ctx.isPremium ? 'SÍ' : 'NO'} | Siguiente nivel en: ${ctx.xpToNextLevel} XP
Ramas completadas: ${branchSummary}
Ramas débiles (< 25%): ${ctx.weakBranches.join(', ') || 'ninguna'}
Ramas fuertes (> 75%): ${ctx.strongBranches.join(', ') || 'ninguna'}
Rama favorita: ${ctx.preferredBranch ?? 'sin datos'}
Lecciones completadas: ${ctx.completedLessonsCount}
Certificados: ${ctx.hasCompletedAnyCertificate ? 'sí tiene' : 'no tiene'}
`.trim()
}
