/**
 * @jest-environment node
 *
 * Tests for GET/PATCH /api/admin/users
 *
 * Tests: auth guard, role filter validation, self-demotion prevention,
 * target-not-found, admin-delete-prevention, audit log side-effects.
 */

import { GET, PATCH } from '@/app/api/admin/users/route'
import { makeRequest, parseResponse, ADMIN_SESSION, USER_SESSION } from './helpers'

jest.mock('@/lib/auth', () => ({ auth: jest.fn() }))
jest.mock('@/lib/prisma', () => ({
  prisma: {
    user: { findUnique: jest.fn(), findMany: jest.fn(), count: jest.fn(), update: jest.fn(), delete: jest.fn() },
    userProgress: { findUnique: jest.fn() },
    lessonProgress: { deleteMany: jest.fn() },
    quizAttempt: { deleteMany: jest.fn() },
    branchProgress: { updateMany: jest.fn() },
    adminAuditLog: { create: jest.fn() },
    $transaction: jest.fn(),
  },
}))

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

const mockAuth = auth as jest.MockedFunction<typeof auth>

function setAdminAuth() {
  mockAuth.mockResolvedValue(ADMIN_SESSION as never)
  ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'admin', email: 'admin@test.com' })
}

beforeEach(() => {
  jest.resetAllMocks()
  ;(prisma.adminAuditLog.create as jest.Mock).mockResolvedValue({})
})

// ─── GET /api/admin/users ─────────────────────────────────────────────────────

describe('GET /api/admin/users — auth', () => {
  it('returns 401 when not authenticated', async () => {
    mockAuth.mockResolvedValue(null as never)
    const req = makeRequest('/api/admin/users')
    const { status } = await parseResponse(await GET(req))
    expect(status).toBe(401)
  })

  it('returns 403 for a regular user', async () => {
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'user', email: 'u@u.com' })
    const req = makeRequest('/api/admin/users')
    const { status } = await parseResponse(await GET(req))
    expect(status).toBe(403)
  })
})

describe('GET /api/admin/users — validation', () => {
  beforeEach(setAdminAuth)

  it('returns 400 for unknown role filter', async () => {
    const req = makeRequest('/api/admin/users', { params: { role: 'superadmin' } })
    const { status } = await parseResponse(await GET(req))
    expect(status).toBe(400)
  })

  it('accepts valid role filters (user, admin)', async () => {
    ;(prisma.user.findMany as jest.Mock).mockResolvedValue([])
    ;(prisma.user.count as jest.Mock).mockResolvedValue(0)

    for (const role of ['user', 'admin']) {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'admin', email: 'a@a.com' })
      const req = makeRequest('/api/admin/users', { params: { role } })
      const { status } = await parseResponse(await GET(req))
      expect(status).toBe(200)
    }
  })

  it('returns pagination with totalPages always ≥ 1 even when no results', async () => {
    ;(prisma.user.findMany as jest.Mock).mockResolvedValue([])
    ;(prisma.user.count as jest.Mock).mockResolvedValue(0)

    const req = makeRequest('/api/admin/users', { params: { search: 'nonexistent-xyz' } })
    const { body } = await parseResponse(await GET(req))

    expect(body.pagination.totalPages).toBeGreaterThanOrEqual(1)
    expect(body.pagination.total).toBe(0)
  })
})

// ─── PATCH /api/admin/users ───────────────────────────────────────────────────

describe('PATCH /api/admin/users — auth', () => {
  it('returns 401 when unauthenticated', async () => {
    mockAuth.mockResolvedValue(null as never)
    const req = makeRequest('/api/admin/users', { method: 'PATCH', body: { userId: 'x', action: 'delete' } })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(401)
  })

  it('returns 403 for regular user', async () => {
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'user', email: 'u@u.com' })
    const req = makeRequest('/api/admin/users', { method: 'PATCH', body: { userId: 'x', action: 'delete' } })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(403)
  })
})

describe('PATCH /api/admin/users — validation', () => {
  beforeEach(setAdminAuth)

  it('returns 400 when userId is missing', async () => {
    const req = makeRequest('/api/admin/users', { method: 'PATCH', body: { action: 'delete' } })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(400)
  })

  it('returns 400 when action is missing', async () => {
    const req = makeRequest('/api/admin/users', { method: 'PATCH', body: { userId: 'u1' } })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(400)
  })

  it('returns 400 for unknown action', async () => {
    // Target user exists
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'a@a.com' })
      .mockResolvedValueOnce({ id: 'u1' })
    const req = makeRequest('/api/admin/users', {
      method: 'PATCH',
      body: { userId: 'u1', action: 'hackTheSystem' },
    })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(400)
  })

  it('returns 404 when target user does not exist', async () => {
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'a@a.com' }) // admin check
      .mockResolvedValueOnce(null) // target not found
    const req = makeRequest('/api/admin/users', {
      method: 'PATCH',
      body: { userId: 'ghost-id', action: 'verifyEmail' },
    })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(404)
  })

  it('prevents self-demotion', async () => {
    // Admin tries to change own role to 'user'
    mockAuth.mockResolvedValue(ADMIN_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'admin', email: 'admin@test.com' })
    const req = makeRequest('/api/admin/users', {
      method: 'PATCH',
      body: { userId: ADMIN_SESSION.user.id, action: 'changeRole', data: { role: 'user' } },
    })
    const { status, body } = await parseResponse(await PATCH(req))
    expect(status).toBe(400)
    expect(body.error).toMatch(/propio rol/i)
  })

  it('prevents deleting another admin', async () => {
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'a@a.com' }) // admin session check
      .mockResolvedValueOnce({ id: 'other-admin' }) // target exists
      .mockResolvedValueOnce({ email: 'other@admin.com', name: 'Other' }) // target info
      .mockResolvedValueOnce({ role: 'admin' }) // target role check
    const req = makeRequest('/api/admin/users', {
      method: 'PATCH',
      body: { userId: 'other-admin', action: 'delete' },
    })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(400)
  })

  it('returns 400 for invalid role in changeRole', async () => {
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'a@a.com' })
      .mockResolvedValueOnce({ id: 'u1' })
    const req = makeRequest('/api/admin/users', {
      method: 'PATCH',
      body: { userId: 'u1', action: 'changeRole', data: { role: 'superadmin' } },
    })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(400)
  })
})

describe('PATCH /api/admin/users — side effects', () => {
  beforeEach(setAdminAuth)

  it('writes audit log on changeRole', async () => {
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'a@a.com' })
      .mockResolvedValueOnce({ id: 'u1' }) // target exists
    ;(prisma.user.update as jest.Mock).mockResolvedValue({})

    const req = makeRequest('/api/admin/users', {
      method: 'PATCH',
      body: { userId: 'u1', action: 'changeRole', data: { role: 'admin' } },
    })
    await PATCH(req)

    expect(prisma.adminAuditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ action: 'CHANGE_ROLE', targetId: 'u1' }),
      })
    )
  })

  it('writes audit log on verifyEmail', async () => {
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'a@a.com' })
      .mockResolvedValueOnce({ id: 'u1' })
    ;(prisma.user.update as jest.Mock).mockResolvedValue({})

    const req = makeRequest('/api/admin/users', {
      method: 'PATCH',
      body: { userId: 'u1', action: 'verifyEmail' },
    })
    await PATCH(req)

    expect(prisma.adminAuditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ action: 'VERIFY_EMAIL', targetId: 'u1' }),
      })
    )
  })
})
