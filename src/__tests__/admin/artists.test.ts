/**
 * @jest-environment node
 *
 * Tests for GET/POST/PUT/DELETE /api/admin/artists
 *
 * Tests: auth, immutable field protection (userId cannot be changed),
 * branch validation, not-found handling, audit log.
 */

import { GET, POST, PUT, DELETE } from '@/app/api/admin/artists/route'
import { makeRequest, parseResponse, ADMIN_SESSION, USER_SESSION } from './helpers'

jest.mock('@/lib/auth', () => ({ auth: jest.fn() }))
jest.mock('@/lib/prisma', () => ({
  prisma: {
    user: { findUnique: jest.fn() },
    artist: { findMany: jest.fn(), count: jest.fn(), create: jest.fn(), findUnique: jest.fn(), update: jest.fn(), delete: jest.fn() },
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

describe('artists routes — auth', () => {
  it('GET returns 401 when unauthenticated', async () => {
    mockAuth.mockResolvedValue(null as never)
    const { status } = await parseResponse(await GET(makeRequest('/api/admin/artists')))
    expect(status).toBe(401)
  })

  it('DELETE returns 403 for regular user', async () => {
    mockAuth.mockResolvedValue(USER_SESSION as never)
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'user', email: 'u@u.com' })
    const { status } = await parseResponse(
      await DELETE(makeRequest('/api/admin/artists', { params: { id: 'a1' } }))
    )
    expect(status).toBe(403)
  })
})

// ─── POST validation ──────────────────────────────────────────────────────────

describe('POST /api/admin/artists', () => {
  beforeEach(setAdminAuth)

  it('returns 400 when userId is missing', async () => {
    const req = makeRequest('/api/admin/artists', { method: 'POST', body: { stageName: 'MC Test' } })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(400)
  })

  it('returns 400 when stageName is missing', async () => {
    const req = makeRequest('/api/admin/artists', { method: 'POST', body: { userId: 'u1' } })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(400)
  })

  it('returns 400 for invalid branch in branches array', async () => {
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'a@a.com' })
      .mockResolvedValueOnce({ id: 'u1' }) // target user exists
    const req = makeRequest('/api/admin/artists', {
      method: 'POST',
      body: { userId: 'u1', stageName: 'Test', branches: ['mcing', 'hackerbranch'] },
    })
    const { status, body } = await parseResponse(await POST(req))
    expect(status).toBe(400)
    expect(body.error).toMatch(/rama inválida/i)
  })

  it('returns 404 when target user does not exist', async () => {
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'a@a.com' })
      .mockResolvedValueOnce(null) // target user not found
    const req = makeRequest('/api/admin/artists', {
      method: 'POST',
      body: { userId: 'ghost', stageName: 'MC Ghost', branches: [] },
    })
    const { status } = await parseResponse(await POST(req))
    expect(status).toBe(404)
  })

  it('creates artist and writes audit log on success', async () => {
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'a@a.com' })
      .mockResolvedValueOnce({ id: 'u1' })
    ;(prisma.artist.create as jest.Mock).mockResolvedValue({ id: 'art-1', stageName: 'MC Valid' })

    const req = makeRequest('/api/admin/artists', {
      method: 'POST',
      body: { userId: 'u1', stageName: 'MC Valid', branches: ['mcing', 'djing'] },
    })
    const { status, body } = await parseResponse(await POST(req))

    expect(status).toBe(200)
    expect(body.success).toBe(true)
    expect(prisma.adminAuditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ action: 'CREATE_ARTIST' }),
      })
    )
  })

  it('trims whitespace from stageName', async () => {
    ;(prisma.user.findUnique as jest.Mock)
      .mockResolvedValueOnce({ role: 'admin', email: 'a@a.com' })
      .mockResolvedValueOnce({ id: 'u1' })
    ;(prisma.artist.create as jest.Mock).mockResolvedValue({ id: 'a1', stageName: 'MC Trim' })

    const req = makeRequest('/api/admin/artists', {
      method: 'POST',
      body: { userId: 'u1', stageName: '  MC Trim  ', branches: [] },
    })
    await POST(req)

    const createCall = (prisma.artist.create as jest.Mock).mock.calls[0][0]
    expect(createCall.data.stageName).toBe('MC Trim')
  })
})

// ─── PUT — immutable field protection ─────────────────────────────────────────

describe('PUT /api/admin/artists — immutable field protection', () => {
  beforeEach(setAdminAuth)

  const protectedFields = ['userId', 'id', 'createdAt', 'updatedAt']

  for (const field of protectedFields) {
    it(`strips '${field}' from update payload`, async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'admin', email: 'a@a.com' })
      ;(prisma.artist.findUnique as jest.Mock).mockResolvedValue({ id: 'art-1' })
      ;(prisma.artist.update as jest.Mock).mockResolvedValue({ id: 'art-1' })

      const req = makeRequest('/api/admin/artists', {
        method: 'PUT',
        body: {
          artistId: 'art-1',
          [field]: 'HACKER_VALUE',
          stageName: 'Legit Name',
        },
      })
      await PUT(req)

      const updateCall = (prisma.artist.update as jest.Mock).mock.calls[0]
      if (updateCall) {
        expect(updateCall[0].data).not.toHaveProperty(field)
      }
    })
  }

  it('returns 400 for invalid branch in update', async () => {
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'admin', email: 'a@a.com' })
    ;(prisma.artist.findUnique as jest.Mock).mockResolvedValue({ id: 'art-1' })

    const req = makeRequest('/api/admin/artists', {
      method: 'PUT',
      body: { artistId: 'art-1', branches: ['mcing', 'fake-branch'] },
    })
    const { status } = await parseResponse(await PUT(req))
    expect(status).toBe(400)
  })

  it('returns 404 when artist does not exist', async () => {
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'admin', email: 'a@a.com' })
    ;(prisma.artist.findUnique as jest.Mock).mockResolvedValue(null)

    const req = makeRequest('/api/admin/artists', {
      method: 'PUT',
      body: { artistId: 'ghost-artist', stageName: 'X' },
    })
    const { status } = await parseResponse(await PUT(req))
    expect(status).toBe(404)
  })
})

// ─── DELETE ───────────────────────────────────────────────────────────────────

describe('DELETE /api/admin/artists', () => {
  beforeEach(setAdminAuth)

  it('returns 400 when id query param is missing', async () => {
    const req = makeRequest('/api/admin/artists', { method: 'DELETE' })
    const { status } = await parseResponse(await DELETE(req))
    expect(status).toBe(400)
  })

  it('returns 404 when artist does not exist', async () => {
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'admin', email: 'a@a.com' })
    ;(prisma.artist.findUnique as jest.Mock).mockResolvedValue(null)

    const req = makeRequest('/api/admin/artists', { params: { id: 'ghost' } })
    const { status } = await parseResponse(await DELETE(req))
    expect(status).toBe(404)
  })

  it('deletes artist and writes audit log', async () => {
    ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'admin', email: 'a@a.com' })
    ;(prisma.artist.findUnique as jest.Mock).mockResolvedValue({ stageName: 'MC Delete Me' })
    ;(prisma.artist.delete as jest.Mock).mockResolvedValue({})

    const req = makeRequest('/api/admin/artists', { params: { id: 'art-del' } })
    const { status, body } = await parseResponse(await DELETE(req))

    expect(status).toBe(200)
    expect(body.success).toBe(true)
    expect(prisma.artist.delete).toHaveBeenCalledWith({ where: { id: 'art-del' } })
    expect(prisma.adminAuditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'DELETE_ARTIST',
          targetId: 'art-del',
        }),
      })
    )
  })
})
