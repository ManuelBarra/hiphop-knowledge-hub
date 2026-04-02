/**
 * Agent Context Tests
 * Tests the buildAgentContext builder and helper utilities.
 * Uses mocked Prisma to avoid DB dependency.
 */

import { serializeContextForClaude } from '@/lib/agents/core/agent-context'
import type { AgentUserContext } from '@/lib/agents/core/agent-types'

// ──────────────────────────────────────────────────────────────
// TEST DATA
// ──────────────────────────────────────────────────────────────

function makeContext(overrides: Partial<AgentUserContext> = {}): AgentUserContext {
  return {
    userId: 'user-test-123',
    userName: 'MC Test',
    totalXP: 750,
    currentLevel: 'Writer',
    nextLevel: 'King',
    xpToNextLevel: 1250,
    currentStreak: 3,
    isPremium: false,
    trialEndsAt: null,
    daysSinceJoined: 14,
    branches: [
      { branchId: 'mcing', points: 400, completedLessons: 6, totalLessons: 12, completionRate: 50 },
      { branchId: 'djing', points: 200, completedLessons: 2, totalLessons: 10, completionRate: 20 },
      { branchId: 'breaking', points: 100, completedLessons: 1, totalLessons: 8, completionRate: 12 },
      { branchId: 'graffiti', points: 50, completedLessons: 0, totalLessons: 9, completionRate: 0 },
      { branchId: 'knowledge', points: 0, completedLessons: 0, totalLessons: 11, completionRate: 0 },
      { branchId: 'production', points: 0, completedLessons: 0, totalLessons: 10, completionRate: 0 },
    ],
    weakBranches: ['djing', 'breaking', 'graffiti', 'knowledge', 'production'],
    strongBranches: [],
    preferredBranch: 'mcing',
    recentQuizScores: [
      { branchId: 'mcing', percentage: 90, passed: true },
      { branchId: 'djing', percentage: 60, passed: false },
    ],
    completedLessonsCount: 9,
    exerciseStreakMax: 5,
    hasCompletedAnyCertificate: false,
    ...overrides,
  }
}

// ──────────────────────────────────────────────────────────────
// TESTS
// ──────────────────────────────────────────────────────────────

describe('Agent Context — serializeContextForClaude', () => {
  it('includes the user name in the serialized output', () => {
    const ctx = makeContext({ userName: 'DJ Shadow' })
    const output = serializeContextForClaude(ctx)
    expect(output).toContain('DJ Shadow')
  })

  it('includes current level', () => {
    const ctx = makeContext({ currentLevel: 'King', totalXP: 2500 })
    const output = serializeContextForClaude(ctx)
    expect(output).toContain('King')
  })

  it('lists weak branches', () => {
    const ctx = makeContext({ weakBranches: ['graffiti', 'knowledge'] })
    const output = serializeContextForClaude(ctx)
    expect(output).toContain('graffiti')
    expect(output).toContain('knowledge')
  })

  it('shows "ninguna" when no weak branches', () => {
    const ctx = makeContext({ weakBranches: [] })
    const output = serializeContextForClaude(ctx)
    expect(output).toContain('ninguna')
  })

  it('serializes premium status correctly', () => {
    const premium = makeContext({ isPremium: true })
    const free = makeContext({ isPremium: false })
    expect(serializeContextForClaude(premium)).toContain('SÍ')
    expect(serializeContextForClaude(free)).toContain('NO')
  })

  it('returns a non-empty string', () => {
    const ctx = makeContext()
    const output = serializeContextForClaude(ctx)
    expect(output.trim().length).toBeGreaterThan(50)
  })
})
