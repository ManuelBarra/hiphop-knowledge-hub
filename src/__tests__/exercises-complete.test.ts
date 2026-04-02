/**
 * @jest-environment node
 *
 * Integration tests for POST /api/exercises/[exerciseId]/complete
 *
 * Mocks only infrastructure (auth + prisma). The real handler runs.
 * calcNewStreak() is a pure function — no mock needed.
 */

import { POST } from '@/app/api/exercises/[exerciseId]/complete/route'

jest.mock('@/lib/auth', () => ({ auth: jest.fn() }))
jest.mock('@/lib/prisma', () => ({
  prisma: {
    user: { findUnique: jest.fn() },
    userProgress: { create: jest.fn(), update: jest.fn() },
    exerciseCompletion: { findUnique: jest.fn(), create: jest.fn(), update: jest.fn() },
    rateLimit: { findUnique: jest.fn(), upsert: jest.fn() },
  },
}))

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

const mockAuth = auth as jest.MockedFunction<typeof auth>

const EXERCISE_ID = 'ex-diafragma-1'

const USER_SESSION = {
  user: { id: 'user-1', email: 'user@test.com', name: 'User' },
  expires: new Date(Date.now() + 3600 * 1000).toISOString(),
}

const USER_PROGRESS = {
  id: 'progress-1',
  userId: 'user-1',
  totalPoints: 100,
  currentStreak: 1,
  lastActivity: new Date(),
}

const USER_WITH_PROGRESS = {
  id: 'user-1',
  email: 'user@test.com',
  progress: USER_PROGRESS,
}

function makePostRequest(exerciseId: string) {
  return new Request(`http://localhost:3000/api/exercises/${exerciseId}/complete`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  })
}

async function parseResponse(res: Response) {
  const text = await res.text()
  try {
    return { status: res.status, body: JSON.parse(text) }
  } catch {
    return { status: res.status, body: text }
  }
}

beforeEach(() => {
  jest.clearAllMocks()
})

// ─── Auth guard ───────────────────────────────────────────────────────────────

describe('POST /api/exercises/[exerciseId]/complete — auth', () => {
  it('returns 401 when not authenticated', async () => {
    mockAuth.mockResolvedValue(null as never)
    const req = makePostRequest(EXERCISE_ID)
    const { status } = await parseResponse(
      await POST(req as never, { params: Promise.resolve({ exerciseId: EXERCISE_ID }) })
    )
    expect(status).toBe(401)
  })
})

// ─── First completion ─────────────────────────────────────────────────────────

describe('POST /api/exercises/[exerciseId]/complete — first completion', () => {
  it('creates exerciseCompletion with streak=1 and returns xpEarned', async () => {
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(USER_WITH_PROGRESS)
    ;(prisma.exerciseCompletion.findUnique as jest.Mock).mockResolvedValue(null)
    ;(prisma.exerciseCompletion.create as jest.Mock).mockResolvedValue({})
    ;(prisma.userProgress.update as jest.Mock).mockResolvedValue({})

    const req = makePostRequest(EXERCISE_ID)
    const { status, body } = await parseResponse(
      await POST(req as never, { params: Promise.resolve({ exerciseId: EXERCISE_ID }) })
    )

    expect(status).toBe(200)
    expect(body.success).toBe(true)
    expect(body.streak).toBe(1)
    expect(prisma.exerciseCompletion.create).toHaveBeenCalled()
    expect(prisma.userProgress.update).toHaveBeenCalled()
  })
})

// ─── Same day (already completed today) ──────────────────────────────────────

describe('POST /api/exercises/[exerciseId]/complete — same day', () => {
  it('returns alreadyCompletedToday:true and does NOT update XP', async () => {
    // lastCompleted = just now → diffDays = 0
    const existing = {
      id: 'ec-1',
      streak: 3,
      lastCompleted: new Date(),
    }
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(USER_WITH_PROGRESS)
    ;(prisma.exerciseCompletion.findUnique as jest.Mock).mockResolvedValue(existing)

    const req = makePostRequest(EXERCISE_ID)
    const { status, body } = await parseResponse(
      await POST(req as never, { params: Promise.resolve({ exerciseId: EXERCISE_ID }) })
    )

    expect(status).toBe(200)
    expect(body.alreadyCompletedToday).toBe(true)
    expect(body.streak).toBe(3)
    expect(prisma.exerciseCompletion.update).not.toHaveBeenCalled()
    expect(prisma.userProgress.update).not.toHaveBeenCalled()
  })
})

// ─── Consecutive day ──────────────────────────────────────────────────────────

describe('POST /api/exercises/[exerciseId]/complete — consecutive day', () => {
  it('increments streak and returns updated xpEarned', async () => {
    // lastCompleted = 25h ago → diffDays = 1
    const existing = {
      id: 'ec-1',
      streak: 1,
      lastCompleted: new Date(Date.now() - 25 * 60 * 60 * 1000),
    }
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(USER_WITH_PROGRESS)
    ;(prisma.exerciseCompletion.findUnique as jest.Mock).mockResolvedValue(existing)
    ;(prisma.exerciseCompletion.update as jest.Mock).mockResolvedValue({})
    ;(prisma.userProgress.update as jest.Mock).mockResolvedValue({})

    const req = makePostRequest(EXERCISE_ID)
    const { status, body } = await parseResponse(
      await POST(req as never, { params: Promise.resolve({ exerciseId: EXERCISE_ID }) })
    )

    expect(status).toBe(200)
    expect(body.success).toBe(true)
    // streak increments: 1 → 2
    expect(body.streak).toBe(2)
    expect(prisma.exerciseCompletion.update).toHaveBeenCalled()
    expect(prisma.userProgress.update).toHaveBeenCalled()
  })
})

// ─── Max streak bonus ─────────────────────────────────────────────────────────

describe('POST /api/exercises/[exerciseId]/complete — streak bonus cap', () => {
  it('caps streakBonus at 50 XP → xpEarned=60 when existing streak=10 and consecutive day', async () => {
    // streak=10, diffDays=1 → newStreak=11, streakBonus=min(55,50)=50, xpEarned=60
    const existing = {
      id: 'ec-1',
      streak: 10,
      lastCompleted: new Date(Date.now() - 25 * 60 * 60 * 1000),
    }
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(USER_WITH_PROGRESS)
    ;(prisma.exerciseCompletion.findUnique as jest.Mock).mockResolvedValue(existing)
    ;(prisma.exerciseCompletion.update as jest.Mock).mockResolvedValue({})
    ;(prisma.userProgress.update as jest.Mock).mockResolvedValue({})

    const req = makePostRequest(EXERCISE_ID)
    const { status, body } = await parseResponse(
      await POST(req as never, { params: Promise.resolve({ exerciseId: EXERCISE_ID }) })
    )

    expect(status).toBe(200)
    expect(body.xpEarned).toBe(60)
    expect(prisma.userProgress.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          totalPoints: { increment: 60 },
        }),
      })
    )
  })
})
