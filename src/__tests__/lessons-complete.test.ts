/**
 * @jest-environment node
 *
 * Integration tests for POST /api/lessons/[lessonId]/complete
 *
 * Mocks only infrastructure (auth + prisma). The real handler runs.
 * getLessonById() is a pure function over static data — no mock needed.
 * Use a real lessonId so getLessonById actually resolves.
 */

import { POST } from '@/app/api/lessons/[lessonId]/complete/route'

jest.mock('@/lib/auth', () => ({ auth: jest.fn() }))
jest.mock('@/lib/prisma', () => ({
  prisma: {
    user: { findUnique: jest.fn() },
    userProgress: { create: jest.fn(), update: jest.fn() },
    lessonProgress: { findUnique: jest.fn(), create: jest.fn(), update: jest.fn() },
    branchProgress: { upsert: jest.fn() },
  },
}))

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

const mockAuth = auth as jest.MockedFunction<typeof auth>

// Real lessonId from mcing curriculum (xpReward: 55)
const LESSON_ID = 'mcing-fisiologia'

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

const USER_WITHOUT_PROGRESS = {
  id: 'user-1',
  email: 'user@test.com',
  progress: null,
}

function makePostRequest(lessonId: string, body: Record<string, unknown> = {}) {
  return new Request(`http://localhost:3000/api/lessons/${lessonId}/complete`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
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

describe('POST /api/lessons/[lessonId]/complete — auth', () => {
  it('returns 401 when not authenticated', async () => {
    mockAuth.mockResolvedValue(null as never)
    const req = makePostRequest(LESSON_ID)
    const { status } = await parseResponse(
      await POST(req as never, { params: Promise.resolve({ lessonId: LESSON_ID }) })
    )
    expect(status).toBe(401)
  })
})

// ─── Lesson validation ────────────────────────────────────────────────────────

describe('POST /api/lessons/[lessonId]/complete — lesson validation', () => {
  it('returns 404 for a nonexistent lessonId', async () => {
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(USER_WITH_PROGRESS)
    const req = makePostRequest('nonexistent-lesson-xyz')
    const { status } = await parseResponse(
      await POST(req as never, { params: Promise.resolve({ lessonId: 'nonexistent-lesson-xyz' }) })
    )
    expect(status).toBe(404)
  })
})

// ─── First completion ─────────────────────────────────────────────────────────

describe('POST /api/lessons/[lessonId]/complete — first completion', () => {
  it('creates lessonProgress and updates userProgress, returns xpEarned', async () => {
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(USER_WITH_PROGRESS)
    ;(prisma.lessonProgress.findUnique as jest.Mock).mockResolvedValue(null)
    ;(prisma.lessonProgress.create as jest.Mock).mockResolvedValue({})
    ;(prisma.userProgress.update as jest.Mock).mockResolvedValue({})
    ;(prisma.branchProgress.upsert as jest.Mock).mockResolvedValue({})

    const req = makePostRequest(LESSON_ID)
    const { status, body } = await parseResponse(
      await POST(req as never, { params: Promise.resolve({ lessonId: LESSON_ID }) })
    )

    expect(status).toBe(200)
    expect(body.success).toBe(true)
    expect(body.xpEarned).toBe(55)
    expect(prisma.lessonProgress.create).toHaveBeenCalled()
    expect(prisma.userProgress.update).toHaveBeenCalled()
  })
})

// ─── Already completed ────────────────────────────────────────────────────────

describe('POST /api/lessons/[lessonId]/complete — already completed', () => {
  it('returns alreadyCompleted:true and does NOT update userProgress', async () => {
    const existing = { id: 'lp-1', attempts: 2, timeSpent: 300 }
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(USER_WITH_PROGRESS)
    ;(prisma.lessonProgress.findUnique as jest.Mock).mockResolvedValue(existing)
    ;(prisma.lessonProgress.update as jest.Mock).mockResolvedValue({})

    const req = makePostRequest(LESSON_ID)
    const { status, body } = await parseResponse(
      await POST(req as never, { params: Promise.resolve({ lessonId: LESSON_ID }) })
    )

    expect(status).toBe(200)
    expect(body.alreadyCompleted).toBe(true)
    expect(prisma.lessonProgress.update).toHaveBeenCalled()
    expect(prisma.userProgress.update).not.toHaveBeenCalled()
  })
})

// ─── Creates userProgress if missing ─────────────────────────────────────────

describe('POST /api/lessons/[lessonId]/complete — creates userProgress if missing', () => {
  it('calls userProgress.create when user.progress is null', async () => {
    const createdProgress = {
      id: 'new-progress-1',
      userId: 'user-1',
      totalPoints: 0,
      currentStreak: 0,
      lastActivity: new Date(),
    }
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(USER_WITHOUT_PROGRESS)
    ;(prisma.userProgress.create as jest.Mock).mockResolvedValue(createdProgress)
    ;(prisma.lessonProgress.findUnique as jest.Mock).mockResolvedValue(null)
    ;(prisma.lessonProgress.create as jest.Mock).mockResolvedValue({})
    ;(prisma.userProgress.update as jest.Mock).mockResolvedValue({})
    ;(prisma.branchProgress.upsert as jest.Mock).mockResolvedValue({})

    const req = makePostRequest(LESSON_ID)
    const { status, body } = await parseResponse(
      await POST(req as never, { params: Promise.resolve({ lessonId: LESSON_ID }) })
    )

    expect(status).toBe(200)
    expect(body.success).toBe(true)
    expect(prisma.userProgress.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ userId: 'user-1' }),
      })
    )
  })
})
