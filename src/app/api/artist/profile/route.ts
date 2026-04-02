import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
  }

  const artist = await prisma.artist.findUnique({
    where: { userId: session.user.id },
    include: {
      tracks: { orderBy: { createdAt: 'desc' } },
      events: { orderBy: { eventDate: 'asc' } },
    },
  })

  if (!artist) {
    return NextResponse.json({ error: 'Perfil de artista no encontrado' }, { status: 404 })
  }

  return NextResponse.json({
    ...artist,
    branches: JSON.parse(artist.branches),
  })
}

export async function PUT(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
  }

  if (!session.user.isArtist) {
    return NextResponse.json({ error: 'Sin acceso de artista' }, { status: 403 })
  }

  const body = await request.json()
  const {
    stageName, bio, city, country, branches,
    instagram, soundcloud, spotify, youtube, website, avatarUrl, coverUrl,
  } = body

  if (!stageName?.trim()) {
    return NextResponse.json({ error: 'El nombre artístico es requerido' }, { status: 400 })
  }

  const artist = await prisma.artist.update({
    where: { userId: session.user.id },
    data: {
      stageName: stageName.trim(),
      bio: bio?.trim() || null,
      city: city?.trim() || null,
      country: country?.trim() || null,
      branches: JSON.stringify(branches ?? []),
      instagram: instagram?.trim() || null,
      soundcloud: soundcloud?.trim() || null,
      spotify: spotify?.trim() || null,
      youtube: youtube?.trim() || null,
      website: website?.trim() || null,
      avatarUrl: avatarUrl?.trim() || null,
      coverUrl: coverUrl?.trim() || null,
    },
  })

  return NextResponse.json({ ...artist, branches: JSON.parse(artist.branches) })
}
