/**
 * @jest-environment node
 *
 * Tests for POST /api/admin/xp
 *
 * Covers: auth guard, input validation, XP clamping, branch validation,
 * audit log side-effect, user-not-found, amount bounds.
 *
 * No tricks: we call the real POST handler and assert actual HTTP responses.
 * Mocks only auth() and prisma (infrastructure).
 */

import { POST } from '@/app/api/admin/xp/route'
import { makeRequest, parseResponse, ADMIN_SESSION, USER_SESSION } from './helpers'

jest.mock('@/lib/auth', () => ({ auth: jest.fn() }))
jest.mock('@/lib/prisma', () => ({
  prisma: {
    user: { findUnique: jest.fn() },
    userProgress: { findUnique: jest.fn(), create: jest.fn(), update: jest.fn() },
    branchProgress: { upsert: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
    adminAuditLog: { create: jest.fn() },
  },
}))

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

const mockAuth = auth as jest.MockedFunction<typeof auth>

function setAdminAuth() {
  mockAuth.mockResolvedValue(ADMIN_SESSION as never)
  ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'admin', email: 'admin@test.com' })
}

function setUserAuth() {
  mockAuth.mockResolvedValue(USER_SESSION as never)
  ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'user', email: 'user@test.com' })
}

beforeEach(() => {
  jest.resetAllMocks()
  ;(prisma.adminAuditLog.create as jest.Mock).mockResolvedValue({})
})

// ─── Auth guards ──────────────────────────────────────────────────────────────

describe('POST /api/admin/xp — auth', () => {
  it('returns 401 when not authenticated', async () => {
    mockAuth.mockResolvedValue(null as never)
    const req = makeRequest('/api/admin/xp', { method: 'POST', body: {} })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(401)
  })

  it('returns 403 when authenticated as regular user', async () => {
    setUserAuth()
    const req = makeRequest('/api/admin/xp', {
      method: 'POST',
      body: { userId: 'u1', amount: 100, reason: 'test' },
    })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(403)
  })

  // Trampa: a 401 response must NOT be 200 or 403
  it('401 and 403 are actually different status codes', async () => {
    mockAuth.mockResolvedValue(null as never)
    const unauthReq = makeRequest('/api/admin/xp', { method: 'POST', body: {} })
    const { status: s1 } = await parseResponse(await POST(unauthReq))

    setUserAuth()
    const userReq = makeRequest('/api/admin/xp', { method: 'POST', body: { userId: 'u1', amount: 1, reason: 'x' } })
    const { status: s2 } = await parseResponse(await POST(userReq))

    expect(s1).toBe(401)
    expect(s2).toBe(403)
    expect(s1).not.toBe(s2)
  })
})

// ─── Input validation ─────────────────────────────────────────────────────────

describe('POST /api/admin/xp — validation', () => {
  beforeEach(setAdminAuth)

  it('returns 400 when userId is missing', async () => {
    const req = makeRequest('/api/admin/xp', { method: 'POST', body: { amount: 50, reason: 'test' } })
    const { status, body } = await parseResponse(await POST(req))
    expect(status).toBe(400)
    expect(body.error).toBeDefined()
  })

  it('returns 400 when amount is missing', async () => {
    const req = makeRequest('/api/admin/xp', { method: 'POST', body: { userId: 'u1', reason: 'test' } })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(400)
  })

  it('returns 400 when reason is missing', async () => {
    const req = makeRequest('/api/admin/xp', { method: 'POST', body: { userId: 'u1', amount: 100 } })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(400)
  })

  it('returns 400 when amount is 0', async () => {
    const req = makeRequest('/api/admin/xp', { method: 'POST', body: { userId: 'u1', amount: 0, reason: 'x' } })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(400)
  })

  it('returns 400 when amount exceeds 10000', async () => {
    const req = makeRequest('/api/admin/xp', { method: 'POST', body: { userId: 'u1', amount: 10001, reason: 'x' } })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(400)
  })

  it('returns 400 when amount is below -10000', async () => {
    const req = makeRequest('/api/admin/xp', { method: 'POST', body: { userId: 'u1', amount: -10001, reason: 'x' } })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(400)
  })

  it('returns 400 when amount is a float', async () => {
    const req = makeRequest('/api/admin/xp', { method: 'POST', body: { userId: 'u1', amount: 10.5, reason: 'x' } })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(400)
  })

  it('returns 400 for invalid branchId', async () => {
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'admin@test.com' }) // admin check
      .mockResolvedValueOnce({ id: 'u1' }) // target user
    const req = makeRequest('/api/admin/xp', {
      method: 'POST',
      body: { userId: 'u1', amount: 100, reason: 'x', branchId: 'invalid-branch' },
    })
    const { status, body } = await parseResponse(await POST(req))
    expect(status).toBe(400)
    expect(body.error).toMatch(/branchId/i)
  })

  it('returns 404 when target user does not exist', async () => {
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'admin@test.com' }) // admin check
      .mockResolvedValueOnce(null) // target user not found
    const req = makeRequest('/api/admin/xp', {
      method: 'POST',
      body: { userId: 'nonexistent', amount: 100, reason: 'x' },
    })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(404)
  })
})

// ─── Business logic ───────────────────────────────────────────────────────────

describe('POST /api/admin/xp — business logic', () => {
  beforeEach(() => {
    setAdminAuth()
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'admin@test.com' }) // admin check
      .mockResolvedValueOnce({ id: 'u1' }) // target user exists
    ;(prisma.userProgress.update as jest.Mock).mockResolvedValue({})
    ;(prisma.branchProgress.upsert as jest.Mock).mockResolvedValue({})
  })

  it('total XP never goes below 0 when deducting more than current balance', async () => {
    ;(prisma.userProgress.findUnique as jest.Mock).mockResolvedValue({
      id: 'prog-1',
      totalPoints: 50,
    })

    const req = makeRequest('/api/admin/xp', {
      method: 'POST',
      body: { userId: 'u1', amount: -200, reason: 'penalty' },
    })
    const { status, body } = await parseResponse(await POST(req))

    expect(status).toBe(200)
    expect(body.newTotal).toBe(0) // clamped, not -150
    expect(body.newTotal).not.toBeLessThan(0)
  })

  it('total XP is calculated correctly for a positive adjustment', async () => {
    ;(prisma.userProgress.findUnique as jest.Mock).mockResolvedValue({
      id: 'prog-1',
      totalPoints: 300,
    })

    const req = makeRequest('/api/admin/xp', {
      method: 'POST',
      body: { userId: 'u1', amount: 150, reason: 'reward' },
    })
    const { status, body } = await parseResponse(await POST(req))

    expect(status).toBe(200)
    expect(body.newTotal).toBe(450)
  })

  it('creates userProgress if it does not exist yet', async () => {
    ;(prisma.userProgress.findUnique as jest.Mock).mockResolvedValue(null)
    ;(prisma.userProgress.create as jest.Mock).mockResolvedValue({ id: 'new-prog', totalPoints: 0 })
    ;(prisma.userProgress.update as jest.Mock).mockResolvedValue({})

    const req = makeRequest('/api/admin/xp', {
      method: 'POST',
      body: { userId: 'u1', amount: 100, reason: 'first xp' },
    })
    const { status, body } = await parseResponse(await POST(req))

    expect(status).toBe(200)
    expect(prisma.userProgress.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ userId: 'u1', totalPoints: 0 }) })
    )
    expect(body.newTotal).toBe(100)
  })

  it('records audit log with correct fields on success', async () => {
    ;(prisma.userProgress.findUnique as jest.Mock).mockResolvedValue({ id: 'p1', totalPoints: 100 })

    const req = makeRequest('/api/admin/xp', {
      method: 'POST',
      body: { userId: 'u1', amount: 50, reason: 'test reason' },
    })
    await POST(req)

    expect(prisma.adminAuditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'XP_MANUAL_ADJUST',
          targetType: 'user',
          targetId: 'u1',
        }),
      })
    )
    const auditDetails = JSON.parse(
      (prisma.adminAuditLog.create as jest.Mock).mock.calls[0][0].data.details
    )
    expect(auditDetails.amount).toBe(50)
    expect(auditDetails.reason).toBe('test reason')
    expect(auditDetails.previousTotal).toBe(100)
    expect(auditDetails.newTotal).toBe(150)
  })

  it('accepts valid branch IDs', async () => {
    ;(prisma.userProgress.findUnique as jest.Mock).mockResolvedValue({ id: 'p1', totalPoints: 0 })
    ;(prisma.branchProgress.findUnique as jest.Mock).mockResolvedValue(null)

    const req = makeRequest('/api/admin/xp', {
      method: 'POST',
      body: { userId: 'u1', amount: 100, reason: 'x', branchId: 'mcing' },
    })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(200)
  })
})
