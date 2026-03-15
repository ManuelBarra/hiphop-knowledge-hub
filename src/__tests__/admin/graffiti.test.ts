/**
 * @jest-environment node
 *
 * Tests for GET/PATCH/DELETE /api/admin/graffiti
 *
 * Tests: auth, style/period validation, not-found on delete,
 * isHot type validation, audit log.
 */

import { GET, PATCH, DELETE } from '@/app/api/admin/graffiti/route'
import { makeRequest, parseResponse, ADMIN_SESSION, USER_SESSION } from './helpers'

jest.mock('@/lib/auth', () => ({ auth: jest.fn() }))
jest.mock('@/lib/prisma', () => ({
  prisma: {
    user: { findUnique: jest.fn() },
    graffitiPiece: { findMany: jest.fn(), count: jest.fn(), findUnique: jest.fn(), update: jest.fn(), delete: jest.fn() },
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

describe('graffiti routes — auth', () => {
  it('GET returns 401 when unauthenticated', async () => {
    mockAuth.mockResolvedValue(null as never)
    const { status } = await parseResponse(await GET(makeRequest('/api/admin/graffiti')))
    expect(status).toBe(401)
  })

  it('PATCH returns 403 for regular user', async () => {
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'user', email: 'u@u.com' })
    const req = makeRequest('/api/admin/graffiti', { method: 'PATCH', body: { pieceId: 'p1', isHot: true } })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(403)
  })
})

// ─── GET validation ───────────────────────────────────────────────────────────

describe('GET /api/admin/graffiti', () => {
  beforeEach(setAdminAuth)

  it('returns 400 for invalid style filter', async () => {
    const req = makeRequest('/api/admin/graffiti', { params: { style: 'scribble' } })
    const { status } = await parseResponse(await GET(req))
    expect(status).toBe(400)
  })

  it('returns 400 for invalid period filter', async () => {
    const req = makeRequest('/api/admin/graffiti', { params: { period: 'yesterday' } })
    const { status } = await parseResponse(await GET(req))
    expect(status).toBe(400)
  })

  it('accepts valid style values', async () => {
    ;(prisma.graffitiPiece.findMany as jest.Mock).mockResolvedValue([])
    ;(prisma.graffitiPiece.count as jest.Mock).mockResolvedValue(0)

    for (const style of ['tag', 'throwup', 'piece', 'wildstyle', 'character']) {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'admin', email: 'a@a.com' })
      const req = makeRequest('/api/admin/graffiti', { params: { style } })
      const { status } = await parseResponse(await GET(req))
      expect(status).toBe(200)
    }
  })

  it('accepts valid period values', async () => {
    ;(prisma.graffitiPiece.findMany as jest.Mock).mockResolvedValue([])
    ;(prisma.graffitiPiece.count as jest.Mock).mockResolvedValue(0)

    for (const period of ['today', 'week', 'month', '']) {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'admin', email: 'a@a.com' })
      const req = makeRequest('/api/admin/graffiti', { params: { period } })
      const { status } = await parseResponse(await GET(req))
      expect(status).toBe(200)
    }
  })
})

// ─── PATCH — toggle isHot ─────────────────────────────────────────────────────

describe('PATCH /api/admin/graffiti', () => {
  beforeEach(setAdminAuth)

  it('returns 400 when pieceId is missing', async () => {
    const req = makeRequest('/api/admin/graffiti', { method: 'PATCH', body: { isHot: true } })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(400)
  })

  it('returns 400 when isHot is not a boolean', async () => {
    const req = makeRequest('/api/admin/graffiti', {
      method: 'PATCH',
      body: { pieceId: 'p1', isHot: 'yes' },
    })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(400)
  })

  it('returns 400 when isHot is a number (1/0 is not bool)', async () => {
    const req = makeRequest('/api/admin/graffiti', {
      method: 'PATCH',
      body: { pieceId: 'p1', isHot: 1 },
    })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(400)
  })

  it('returns 404 when piece does not exist', async () => {
    ;(prisma.graffitiPiece.findUnique as jest.Mock).mockResolvedValue(null)
    const req = makeRequest('/api/admin/graffiti', {
      method: 'PATCH',
      body: { pieceId: 'ghost-piece', isHot: true },
    })
    const { status } = await parseResponse(await PATCH(req))
    expect(status).toBe(404)
  })

  it('toggles isHot and writes audit log', async () => {
    ;(prisma.graffitiPiece.findUnique as jest.Mock).mockResolvedValue({ id: 'p1' })
    ;(prisma.graffitiPiece.update as jest.Mock).mockResolvedValue({})

    const req = makeRequest('/api/admin/graffiti', {
      method: 'PATCH',
      body: { pieceId: 'p1', isHot: true },
    })
    const { status } = await parseResponse(await PATCH(req))

    expect(status).toBe(200)
    expect(prisma.graffitiPiece.update).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 'p1' }, data: { isHot: true } })
    )
    expect(prisma.adminAuditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ action: 'TOGGLE_HOT_GRAFFITI', targetId: 'p1' }),
      })
    )
  })
})

// ─── DELETE ───────────────────────────────────────────────────────────────────

describe('DELETE /api/admin/graffiti', () => {
  beforeEach(setAdminAuth)

  it('returns 400 when id param is missing', async () => {
    const req = makeRequest('/api/admin/graffiti', { method: 'DELETE' })
    const { status } = await parseResponse(await DELETE(req))
    expect(status).toBe(400)
  })

  it('returns 404 when piece does not exist (no P2025 crash)', async () => {
    ;(prisma.graffitiPiece.findUnique as jest.Mock).mockResolvedValue(null)
    const req = makeRequest('/api/admin/graffiti', { params: { id: 'ghost-piece' } })
    const { status } = await parseResponse(await DELETE(req))
    expect(status).toBe(404)
  })

  it('deletes piece and writes audit log with correct fields', async () => {
    ;(prisma.graffitiPiece.findUnique as jest.Mock).mockResolvedValue({
      title: 'My Tag',
      userId: 'author-1',
    })
    ;(prisma.graffitiPiece.delete as jest.Mock).mockResolvedValue({})

    const req = makeRequest('/api/admin/graffiti', { params: { id: 'piece-123' } })
    const { status } = await parseResponse(await DELETE(req))

    expect(status).toBe(200)
    const auditDetails = JSON.parse(
      (prisma.adminAuditLog.create as jest.Mock).mock.calls[0][0].data.details
    )
    expect(auditDetails.title).toBe('My Tag')
    expect(auditDetails.userId).toBe('author-1')
  })
})
