import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await auth()
  if (!session?.user?.id || !session.user.isArtist) {
    return NextResponse.json({ error: 'Sin acceso' }, { status: 403 })
  }

  const artist = await prisma.artist.findUnique({ where: { userId: session.user.id } })
  if (!artist) return NextResponse.json({ error: 'Artista no encontrado' }, { status: 404 })

  const tracks = await prisma.artistTrack.findMany({
    where: { artistId: artist.id },
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json(tracks)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id || !session.user.isArtist) {
    return NextResponse.json({ error: 'Sin acceso de artista' }, { status: 403 })
  }

  const artist = await prisma.artist.findUnique({ where: { userId: session.user.id } })
  if (!artist) return NextResponse.json({ error: 'Artista no encontrado' }, { status: 404 })

  const { title, soundcloudUrl, spotifyUrl, youtubeUrl, coverUrl, genre, bpm, releaseYear } =
    await request.json()

  if (!title?.trim()) {
    return NextResponse.json({ error: 'El título es requerido' }, { status: 400 })
  }

  const track = await prisma.artistTrack.create({
    data: {
      artistId: artist.id,
      title: title.trim(),
      soundcloudUrl: soundcloudUrl?.trim() || null,
      spotifyUrl: spotifyUrl?.trim() || null,
      youtubeUrl: youtubeUrl?.trim() || null,
      coverUrl: coverUrl?.trim() || null,
      genre: genre?.trim() || null,
      bpm: bpm ? parseInt(bpm) : null,
      releaseYear: releaseYear ? parseInt(releaseYear) : null,
      isForSale: false,
    },
  })

  return NextResponse.json(track, { status: 201 })
}
