// GET/POST/PUT/DELETE /api/admin/artists
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { logAdminAction, getAdminSession, adminSessionGuard, isValidBranch } from '@/lib/admin'

// Fields that must never be updated via admin PUT
const IMMUTABLE_FIELDS = ['id', 'userId', 'createdAt', 'updatedAt']

export async function GET(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const { searchParams } = new URL(req.url)
  const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '20')))
  const search = searchParams.get('search') || ''

  const where = search
    ? {
        OR: [
          { stageName: { contains: search, mode: 'insensitive' as const } },
          { city: { contains: search, mode: 'insensitive' as const } },
        ],
      }
    : {}

  const [artists, total] = await Promise.all([
    prisma.artist.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        stageName: true,
        bio: true,
        city: true,
        country: true,
        branches: true,
        isVerified: true,
        isActive: true,
        avatarUrl: true,
        instagram: true,
        soundcloud: true,
        spotify: true,
        youtube: true,
        createdAt: true,
        user: { select: { name: true, email: true } },
      },
    }),
    prisma.artist.count({ where }),
  ])

  return NextResponse.json({
    artists,
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  })
}

export async function POST(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const adminSession = session as Exclude<typeof session, null | 'forbidden'>
  const body = await req.json()
  const { userId, stageName, bio, city, country, branches, instagram, soundcloud, spotify, youtube, website, avatarUrl } = body

  if (!userId || !stageName) {
    return NextResponse.json({ error: 'userId y stageName son requeridos' }, { status: 400 })
  }

  if (typeof stageName !== 'string' || stageName.trim().length === 0) {
    return NextResponse.json({ error: 'stageName inválido' }, { status: 400 })
  }

  const branchArray: string[] = Array.isArray(branches) ? branches : []
  const invalidBranch = branchArray.find(b => !isValidBranch(b))
  if (invalidBranch) {
    return NextResponse.json({ error: `Rama inválida: ${invalidBranch}` }, { status: 400 })
  }

  // Verify target user exists
  const targetUser = await prisma.user.findUnique({ where: { id: userId }, select: { id: true } })
  if (!targetUser) {
    return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 })
  }

  const artist = await prisma.artist.create({
    data: {
      userId,
      stageName: stageName.trim(),
      bio,
      city,
      country,
      branches: JSON.stringify(branchArray),
      instagram,
      soundcloud,
      spotify,
      youtube,
      website,
      avatarUrl,
    },
  })

  await logAdminAction(adminSession.user.id, adminSession.adminEmail, 'CREATE_ARTIST', 'artist', artist.id, { stageName })

  return NextResponse.json({ success: true, artist })
}

export async function PUT(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const adminSession = session as Exclude<typeof session, null | 'forbidden'>
  const body = await req.json()
  const { artistId, ...rawUpdates } = body

  if (!artistId) return NextResponse.json({ error: 'artistId requerido' }, { status: 400 })

  // Strip immutable fields — never allow changing userId or id
  const updates: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(rawUpdates)) {
    if (!IMMUTABLE_FIELDS.includes(key)) {
      updates[key] = value
    }
  }

  if (updates.branches !== undefined) {
    const branchArray: string[] = Array.isArray(updates.branches) ? updates.branches as string[] : []
    const invalidBranch = branchArray.find(b => !isValidBranch(b))
    if (invalidBranch) {
      return NextResponse.json({ error: `Rama inválida: ${invalidBranch}` }, { status: 400 })
    }
    updates.branches = JSON.stringify(branchArray)
  }

  // Verify artist exists
  const existing = await prisma.artist.findUnique({ where: { id: artistId }, select: { id: true } })
  if (!existing) {
    return NextResponse.json({ error: 'Artista no encontrado' }, { status: 404 })
  }

  const artist = await prisma.artist.update({
    where: { id: artistId },
    data: updates,
  })

  await logAdminAction(adminSession.user.id, adminSession.adminEmail, 'UPDATE_ARTIST', 'artist', artistId, updates)

  return NextResponse.json({ success: true, artist })
}

export async function DELETE(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const adminSession = session as Exclude<typeof session, null | 'forbidden'>
  const { searchParams } = new URL(req.url)
  const artistId = searchParams.get('id')
  if (!artistId) return NextResponse.json({ error: 'id requerido' }, { status: 400 })

  const artist = await prisma.artist.findUnique({
    where: { id: artistId },
    select: { stageName: true },
  })

  if (!artist) {
    return NextResponse.json({ error: 'Artista no encontrado' }, { status: 404 })
  }

  await prisma.artist.delete({ where: { id: artistId } })

  await logAdminAction(adminSession.user.id, adminSession.adminEmail, 'DELETE_ARTIST', 'artist', artistId, {
    stageName: artist.stageName,
  })

  return NextResponse.json({ success: true })
}
