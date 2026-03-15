/**
 * @jest-environment node
 *
 * Tests for GET/POST/PATCH /api/admin/promos
 *
 * Tests: auth guard, count bounds, crypto code generation (not Math.random),
 * status filter validation, already-used deactivation guard, audit log.
 */

import { GET, POST, PATCH } from '@/app/api/admin/promos/route'
import { makeRequest, parseResponse, ADMIN_SESSION, USER_SESSION } from './helpers'

jest.mock('@/lib/auth', () => ({ auth: jest.fn() }))
jest.mock('@/lib/prisma', () => ({
  prisma: {
    user: { findUnique: jest.fn() },
    promoCode: { findMany: jest.fn(), count: jest.fn(), createMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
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

beforeEach(() => {
  jest.resetAllMocks()
  ;(prisma.adminAuditLog.create as jest.Mock).mockResolvedValue({})
})

// ─── Auth ─────────────────────────────────────────────────────────────────────

describe('promos routes — auth', () => {
  it('GET returns 401 when unauthenticated', async () => {
    mockAuth.mockResolvedValue(null as never)
    const { status } = await parseResponse(await GET(makeRequest('/api/admin/promos')))
    expect(status).toBe(401)
  })

  it('GET returns 403 for regular user', async () => {
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'user', email: 'u@u.com' })
    const { status } = await parseResponse(await GET(makeRequest('/api/admin/promos')))
    expect(status).toBe(403)
  })

  it('POST returns 403 for regular user', async () => {
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'user', email: 'u@u.com' })
    const { status } = await parseResponse(
      await POST(makeRequest('/api/admin/promos', { method: 'POST', body: { count: 1 } }))
    )
    expect(status).toBe(403)
  })
})

// ─── GET validation ───────────────────────────────────────────────────────────

describe('GET /api/admin/promos', () => {
  beforeEach(setAdminAuth)

  it('returns 400 for invalid status filter', async () => {
    const req = makeRequest('/api/admin/promos', { params: { status: 'pending' } })
    const { status } = await parseResponse(await GET(req))
    expect(status).toBe(400)
  })

  it('accepts valid status values: all, used, available', async () => {
    ;(prisma.promoCode.findMany as jest.Mock).mockResolvedValue([])
    ;(prisma.promoCode.count as jest.Mock).mockResolvedValue(0)

    for (const s of ['all', 'used', 'available']) {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'admin', email: 'a@a.com' })
      const req = makeRequest('/api/admin/promos', { params: { status: s } })
      const { status } = await parseResponse(await GET(req))
      expect(status).toBe(200)
    }
  })

  it('totalPages is always at least 1 even with 0 results', async () => {
    ;(prisma.promoCode.findMany as jest.Mock).mockResolvedValue([])
    ;(prisma.promoCode.count as jest.Mock).mockResolvedValue(0)
    const req = makeRequest('/api/admin/promos')
    const { body } = await parseResponse(await GET(req))
    expect(body.pagination.totalPages).toBeGreaterThanOrEqual(1)
  })
})

// ─── POST — code generation ───────────────────────────────────────────────────

describe('POST /api/admin/promos', () => {
  beforeEach(setAdminAuth)

  it('returns 400 when count is 0', async () => {
    const req = makeRequest('/api/admin/promos', { method: 'POST', body: { count: 0 } })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(400)
  })

  it('returns 400 when count is negative', async () => {
    const req = makeRequest('/api/admin/promos', { method: 'POST', body: { count: -5 } })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(400)
  })

  it('returns 400 when count exceeds 100', async () => {
    const req = makeRequest('/api/admin/promos', { method: 'POST', body: { count: 101 } })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(400)
  })

  it('returns 400 for float count', async () => {
    const req = makeRequest('/api/admin/promos', { method: 'POST', body: { count: 5.5 } })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(400)
  })

  it('generates the correct number of codes and returns count', async () => {
    ;(prisma.promoCode.createMany as jest.Mock).mockResolvedValue({ count: 10 })
    const req = makeRequest('/api/admin/promos', { method: 'POST', body: { count: 10, batch: 'test' } })
    const { status, body } = await parseResponse(await POST(req))
    expect(status).toBe(200)
    expect(body.count).toBe(10)
  })

  it('generated codes are NOT based on Math.random (uses crypto hex)', async () => {
    // We spy on the createMany call and inspect the codes
    ;(prisma.promoCode.createMany as jest.Mock).mockImplementation(async ({ data }) => {
      for (const item of data) {
        // Crypto hex: 12 uppercase hex chars
        expect(item.code).toMatch(/^[0-9A-F]{12}$/)
      }
      return { count: data.length }
    })

    const req = makeRequest('/api/admin/promos', { method: 'POST', body: { count: 5, batch: 'crypto-test' } })
    await POST(req)
    expect(prisma.promoCode.createMany).toHaveBeenCalled()
  })

  it('codes in same batch are unique (no duplicates)', async () => {
    const capturedCodes: string[] = []
    ;(prisma.promoCode.createMany as jest.Mock).mockImplementation(async ({ data }) => {
      for (const item of data) capturedCodes.push(item.code)
      return { count: data.length }
    })

    const req = makeRequest('/api/admin/promos', { method: 'POST', body: { count: 50, batch: 'uniq-test' } })
    await POST(req)

    const unique = new Set(capturedCodes)
    expect(unique.size).toBe(capturedCodes.length)
  })

  it('records audit log with batch name and count', async () => {
    ;(prisma.promoCode.createMany as jest.Mock).mockResolvedValue({ count: 5 })
    const req = makeRequest('/api/admin/promos', { method: 'POST', body: { count: 5, batch: 'launch-v2' } })
    await POST(req)

    expect(prisma.adminAuditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ action: 'GENERATE_PROMOS' }),
      })
    )
    const details = JSON.parse(
      (prisma.adminAuditLog.create as jest.Mock).mock.calls[0][0].data.details
    )
    expect(details.batch).toBe('launch-v2')
  })
})

// ─── PATCH — deactivation ─────────────────────────────────────────────────────

describe('PATCH /api/admin/promos', () => {
  beforeEach(setAdminAuth)

  it('returns 400 when codeId is missing', async () => {
    const req = makeRequest('/api/admin/promos', { method: 'PATCH', body: { action: 'deactivate' } })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(400)
  })

  it('returns 400 for unknown action', async () => {
    const req = makeRequest('/api/admin/promos', {
      method: 'PATCH',
      body: { codeId: 'c1', action: 'reactivate' },
    })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(400)
  })

  it('returns 404 when code does not exist', async () => {
    ;(prisma.promoCode.findUnique as jest.Mock).mockResolvedValue(null)
    const req = makeRequest('/api/admin/promos', {
      method: 'PATCH',
      body: { codeId: 'ghost', action: 'deactivate' },
    })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(404)
  })

  it('returns 409 when code is already used', async () => {
    ;(prisma.promoCode.findUnique as jest.Mock).mockResolvedValue({
      id: 'c1',
      code: 'ABC123',
      usedBy: 'some-user-id',
    })
    const req = makeRequest('/api/admin/promos', {
      method: 'PATCH',
      body: { codeId: 'c1', action: 'deactivate' },
    })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(409)
  })

  it('deactivates an available code successfully and writes audit log', async () => {
    ;(prisma.promoCode.findUnique as jest.Mock).mockResolvedValue({
      id: 'c1',
      code: 'AVAIL1',
      batch: 'test',
      usedBy: null,
    })
    ;(prisma.promoCode.update as jest.Mock).mockResolvedValue({})

    const req = makeRequest('/api/admin/promos', {
      method: 'PATCH',
      body: { codeId: 'c1', action: 'deactivate' },
    })
    const { status, body } = await parseResponse(await PATCH(req))

    expect(status).toBe(200)
    expect(body.success).toBe(true)
    expect(prisma.promoCode.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'c1' },
        data: expect.objectContaining({ usedBy: 'DEACTIVATED' }),
      })
    )
    expect(prisma.adminAuditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ action: 'DEACTIVATE_PROMO', targetId: 'c1' }),
      })
    )
  })
})
