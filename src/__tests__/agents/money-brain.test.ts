/**
 * Money Brain Agent Tests
 * Tests the deterministic trigger evaluation logic.
 * Claude API calls are mocked.
 */

// Mock Anthropic SDK — values must be inlined (jest.mock is hoisted above variable declarations)
jest.mock('@anthropic-ai/sdk', () => ({
  __esModule: true,
  default: jest.fn().mockImplementation(() => ({
    messages: {
      create: jest.fn().mockResolvedValue({
        content: [{ type: 'text', text: '{"headline":"Test H","message":"Test M","cta":"Test C"}' }],
        usage: { input_tokens: 100, output_tokens: 50 },
      }),
    },
  })),
}))

// Mock agent-memory to avoid Prisma calls
jest.mock('@/lib/agents/core/agent-memory', () => ({
  readMemory: jest.fn().mockResolvedValue(null),
  writeMemory: jest.fn().mockResolvedValue(undefined),
  logInteraction: jest.fn().mockResolvedValue(undefined),
  recordOffer: jest.fn().mockResolvedValue('fake-offer-id'),
  clearMemory: jest.fn().mockResolvedValue(undefined),
  respondToOffer: jest.fn().mockResolvedValue(undefined),
}))

import { runMoneyBrainAgent } from '@/lib/agents/money-brain'
import type { AgentUserContext } from '@/lib/agents/core/agent-types'

function makeCtx(overrides: Partial<AgentUserContext> = {}): AgentUserContext {
  return {
    userId: 'user-test-001',
    userName: 'Test MC',
    totalXP: 600,
    currentLevel: 'Writer',
    nextLevel: 'King',
    xpToNextLevel: 1400,
    currentStreak: 3,
    isPremium: false,
    trialEndsAt: null,
    daysSinceJoined: 10,
    branches: [
      { branchId: 'mcing', points: 400, completedLessons: 5, totalLessons: 12, completionRate: 42 },
      { branchId: 'djing', points: 100, completedLessons: 1, totalLessons: 10, completionRate: 10 },
      { branchId: 'breaking', points: 50, completedLessons: 0, totalLessons: 8, completionRate: 0 },
      { branchId: 'graffiti', points: 50, completedLessons: 0, totalLessons: 9, completionRate: 0 },
      { branchId: 'knowledge', points: 0, completedLessons: 0, totalLessons: 11, completionRate: 0 },
      { branchId: 'production', points: 0, completedLessons: 0, totalLessons: 10, completionRate: 0 },
    ],
    weakBranches: ['djing', 'breaking', 'graffiti', 'knowledge', 'production'],
    strongBranches: [],
    preferredBranch: 'mcing',
    recentQuizScores: [],
    completedLessonsCount: 6,
    exerciseStreakMax: 3,
    hasCompletedAnyCertificate: false,
    ...overrides,
  }
}

describe('Money Brain Agent — trigger logic', () => {
  it('does NOT offer to premium users', async () => {
    const ctx = makeCtx({ isPremium: true })
    const result = await runMoneyBrainAgent(ctx)
    expect(result.success).toBe(true)
    expect(result.data.shouldOffer).toBe(false)
  })

  it('triggers offer for long streak (7+ days)', async () => {
    const ctx = makeCtx({ currentStreak: 7, isPremium: false })
    const result = await runMoneyBrainAgent(ctx)
    expect(result.success).toBe(true)
    expect(result.data.shouldOffer).toBe(true)
  })

  it('triggers offer when close to King level (< 300 XP)', async () => {
    const ctx = makeCtx({
      currentLevel: 'Writer',
      xpToNextLevel: 200,
      isPremium: false,
    })
    const result = await runMoneyBrainAgent(ctx)
    expect(result.success).toBe(true)
    expect(result.data.shouldOffer).toBe(true)
  })

  it('triggers offer for King level users (upsell to mentoria)', async () => {
    const ctx = makeCtx({
      currentLevel: 'King',
      totalXP: 2500,
      isPremium: false,
    })
    const result = await runMoneyBrainAgent(ctx)
    expect(result.success).toBe(true)
    expect(result.data.shouldOffer).toBe(true)
    expect(result.data.offerType).toBe('mentoria')
  })

  it('triggers offer when 3+ quizzes scored >= 80%', async () => {
    const ctx = makeCtx({
      recentQuizScores: [
        { branchId: 'mcing', percentage: 90, passed: true },
        { branchId: 'djing', percentage: 85, passed: true },
        { branchId: 'knowledge', percentage: 80, passed: true },
      ],
    })
    const result = await runMoneyBrainAgent(ctx)
    expect(result.success).toBe(true)
    expect(result.data.shouldOffer).toBe(true)
  })

  it('does NOT offer if no triggers match (Toy, short streak, no quizzes)', async () => {
    const ctx = makeCtx({
      currentLevel: 'Toy',
      totalXP: 100,
      currentStreak: 1,
      completedLessonsCount: 2,
      recentQuizScores: [],
      isPremium: false,
    })
    const result = await runMoneyBrainAgent(ctx)
    expect(result.success).toBe(true)
    expect(result.data.shouldOffer).toBe(false)
  })

  it('returns offer with headline and cta when triggered', async () => {
    const ctx = makeCtx({ currentStreak: 10, isPremium: false })
    const result = await runMoneyBrainAgent(ctx)
    if (result.data.shouldOffer) {
      expect(typeof result.data.headline).toBe('string')
      expect(typeof result.data.cta).toBe('string')
      expect(result.data.headline!.length).toBeGreaterThan(0)
    }
  })
})
