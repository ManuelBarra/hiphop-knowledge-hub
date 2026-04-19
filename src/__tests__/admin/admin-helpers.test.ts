/**
 * Tests for src/lib/admin.ts helpers.
 *
 * Tests the real logic: getAdminSession, adminSessionGuard,
 * isValidBranch, logAdminAction.
 * No tricks: mocks only infrastructure (auth + prisma + prismaAuditLog).
 */

import { getAdminSession, adminSessionGuard, isValidBranch, logAdminAction, VALID_BRANCHES } from '@/lib/admin'

jest.mock('@/lib/auth', () => ({ auth: jest.fn() }))
jest.mock('@/lib/prisma', () => ({
  prisma: {
    user: { findUnique: jest.fn() },
    adminAuditLog: { create: jest.fn() },
  },
}))

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

const mockAuth = auth as jest.MockedFunction<typeof auth>
const mockFindUnique = prisma.user.findUnique as jest.MockedFunction<typeof prisma.user.findUnique>
const mockAuditCreate = prisma.adminAuditLog.create as jest.MockedFunction<typeof prisma.adminAuditLog.create>

beforeEach(() => {
  jest.clearAllMocks()
})

// ─── isValidBranch ────────────────────────────────────────────────────────────

describe('isValidBranch', () => {
  it('accepts all canonical branch IDs', () => {
    for (const b of VALID_BRANCHES) {
      expect(isValidBranch(b)).toBe(true)
    }
  })

  it('rejects uppercased versions', () => {
    expect(isValidBranch('MCING')).toBe(false)
    expect(isValidBranch('Djing')).toBe(false)
  })

  it('rejects empty string', () => {
    expect(isValidBranch('')).toBe(false)
  })

  it('rejects arbitrary strings', () => {
    expect(isValidBranch('rap')).toBe(false)
    expect(isValidBranch('mcing ')).toBe(false) // trailing space
    expect(isValidBranch('__proto__')).toBe(false)
  })
})

// ─── adminSessionGuard ────────────────────────────────────────────────────────

describe('adminSessionGuard', () => {
  it('returns 401 error descriptor when session is null', () => {
    const result = adminSessionGuard(null)
    expect(result).not.toBeNull()
    expect(result!.status).toBe(401)
  })

  it("returns 403 error descriptor when session is 'forbidden'", () => {
    const result = adminSessionGuard('forbidden')
    expect(result).not.toBeNull()
    expect(result!.status).toBe(403)
  })

  it('returns null (no error) for valid admin session', () => {
    const fakeSession = {
      user: { id: 'a1', email: 'a@a.com', role: 'admin', name: 'A', isPremium: true, isArtist: false },
      expires: '2099-01-01',
      adminEmail: 'a@a.com',
    }
    const result = adminSessionGuard(fakeSession)
    expect(result).toBeNull()
  })

  // Trampa prevention: null and 'forbidden' are distinct — test both
  it('null and forbidden produce DIFFERENT status codes', () => {
    const nullResult = adminSessionGuard(null)
    const forbiddenResult = adminSessionGuard('forbidden')
    expect(nullResult!.status).not.toBe(forbiddenResult!.status)
  })
})

// ─── getAdminSession ──────────────────────────────────────────────────────────

describe('getAdminSession', () => {
  it('returns null when auth() returns no session', async () => {
    mockAuth.mockResolvedValue(null as never)
    const result = await getAdminSession()
    expect(result).toBeNull()
    expect(mockFindUnique).not.toHaveBeenCalled()
  })

  it('returns null when session has no user id', async () => {
    mockAuth.mockResolvedValue({ user: {}, expires: '' } as never)
    const result = await getAdminSession()
    expect(result).toBeNull()
  })

  it("returns 'forbidden' when authenticated user is not admin", async () => {
    mockAuth.mockResolvedValue({
      user: { id: 'u1', email: 'u@u.com', role: 'user', isPremium: false, isArtist: false },
      expires: '2099',
    } as never)
    mockFindUnique.mockResolvedValue({ role: 'user', email: 'u@u.com' } as never)

    const result = await getAdminSession()
    expect(result).toBe('forbidden')
  })

  it('returns session with adminEmail when user is admin', async () => {
    mockAuth.mockResolvedValue({
      user: { id: 'a1', email: 'admin@test.com', role: 'admin', isPremium: true, isArtist: true },
      expires: '2099',
    } as never)
    mockFindUnique.mockResolvedValue({ role: 'admin', email: 'admin@test.com' } as never)

    const result = await getAdminSession()
    expect(result).not.toBeNull()
    expect(result).not.toBe('forbidden')
    const s = result as Exclude<typeof result, null | 'forbidden'>
    expect(s.adminEmail).toBe('admin@test.com')
    expect(s.user.id).toBe('a1')
  })

  it('queries DB with the session user id, not a hardcoded value', async () => {
    const dynamicId = 'dynamic-admin-id-' + Math.random()
    mockAuth.mockResolvedValue({
      user: { id: dynamicId, email: 'a@a.com', role: 'admin', isPremium: true, isArtist: true },
      expires: '2099',
    } as never)
    mockFindUnique.mockResolvedValue({ role: 'admin', email: 'a@a.com' } as never)

    await getAdminSession()

    expect(mockFindUnique).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: dynamicId } })
    )
  })
})

// ─── logAdminAction ───────────────────────────────────────────────────────────

describe('logAdminAction', () => {
  it('inserts an audit log record with correct fields', async () => {
    mockAuditCreate.mockResolvedValue({} as never)

    await logAdminAction('admin-1', 'admin@test.com', 'DELETE_USER', 'user', 'target-1', { name: 'John' })

    expect(mockAuditCreate).toHaveBeenCalledWith({
      data: expect.objectContaining({
        adminId: 'admin-1',
        adminEmail: 'admin@test.com',
        action: 'DELETE_USER',
        targetType: 'user',
        targetId: 'target-1',
        details: JSON.stringify({ name: 'John' }),
      }),
    })
  })

  it('serializes details as JSON string, not an object', async () => {
    mockAuditCreate.mockResolvedValue({} as never)
    await logAdminAction('a', 'a@a.com', 'X', 'user', 'u1', { amount: 100 })

    const call = mockAuditCreate.mock.calls[0][0]
    expect(typeof call.data.details).toBe('string')
    expect(JSON.parse(call.data.details!)).toEqual({ amount: 100 })
  })

  it('sets details to null when no details provided', async () => {
    mockAuditCreate.mockResolvedValue({} as never)
    await logAdminAction('a', 'a@a.com', 'X', 'user')

    const call = mockAuditCreate.mock.calls[0][0]
    expect(call.data.details).toBeNull()
  })

  it('does NOT throw even if DB insert fails (non-blocking)', async () => {
    mockAuditCreate.mockRejectedValue(new Error('DB connection lost'))

    // Should not throw
    await expect(
      logAdminAction('a', 'a@a.com', 'X', 'user', 'u1')
    ).resolves.not.toThrow()
  })
})
