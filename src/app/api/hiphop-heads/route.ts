import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import type { Artist, ArtistTrack, ArtistEvent } from '@/types'

export async function GET() {
  const dbArtists = await prisma.artist.findMany({
    where: { isActive: true },
    include: {
      tracks: { orderBy: { createdAt: 'desc' } },
      events: {
        where: { eventDate: { gte: new Date() } },
        orderBy: { eventDate: 'asc' },
      },
    },
    orderBy: [{ isVerified: 'desc' }, { createdAt: 'asc' }],
  })

  const artists: Artist[] = dbArtists.map((a) => ({
    id: a.id,
    userId: a.userId,
    stageName: a.stageName,
    bio: a.bio ?? undefined,
    city: a.city ?? undefined,
    country: a.country ?? undefined,
    branches: JSON.parse(a.branches) as Artist['branches'],
    instagram: a.instagram ?? undefined,
    soundcloud: a.soundcloud ?? undefined,
    spotify: a.spotify ?? undefined,
    youtube: a.youtube ?? undefined,
    website: a.website ?? undefined,
    avatarUrl: a.avatarUrl ?? undefined,
    coverUrl: a.coverUrl ?? undefined,
    isVerified: a.isVerified,
    tracks: a.tracks.map((t): ArtistTrack => ({
      id: t.id,
      artistId: t.artistId,
      title: t.title,
      soundcloudUrl: t.soundcloudUrl ?? undefined,
      spotifyUrl: t.spotifyUrl ?? undefined,
      youtubeUrl: t.youtubeUrl ?? undefined,
      coverUrl: t.coverUrl ?? undefined,
      genre: t.genre ?? undefined,
      bpm: t.bpm ?? undefined,
      releaseYear: t.releaseYear ?? undefined,
      isForSale: t.isForSale,
      price: t.price ?? undefined,
    })),
    events: a.events.map((e): ArtistEvent => ({
      id: e.id,
      artistId: e.artistId,
      title: e.title,
      description: e.description ?? undefined,
      venue: e.venue ?? undefined,
      city: e.city ?? undefined,
      country: e.country ?? undefined,
      eventDate: e.eventDate.toISOString(),
      ticketUrl: e.ticketUrl ?? undefined,
      imageUrl: e.imageUrl ?? undefined,
      isOnline: e.isOnline,
    })),
  }))

  return NextResponse.json(artists)
}
