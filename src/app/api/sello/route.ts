import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const [tracks, artistCount, trackCount] = await Promise.all([
      prisma.artistTrack.findMany({
        where: {
          artist: { isActive: true }
        },
        include: {
          artist: {
            select: { stageName: true, isVerified: true, avatarUrl: true }
          }
        },
        orderBy: { createdAt: 'desc' },
        take: 20
      }),
      prisma.artist.count({ where: { isActive: true } }),
      prisma.artistTrack.count({ where: { artist: { isActive: true } } })
    ])

    return NextResponse.json({
      tracks: tracks.map(t => ({
        id: t.id,
        title: t.title,
        artist: t.artist.stageName,
        isVerified: t.artist.isVerified,
        coverUrl: t.coverUrl ?? null,
        genre: t.genre ?? null,
        bpm: t.bpm ?? null,
        releaseYear: t.releaseYear ?? null,
        soundcloudUrl: t.soundcloudUrl ?? null,
        youtubeUrl: t.youtubeUrl ?? null,
        spotifyUrl: t.spotifyUrl ?? null,
        isForSale: t.isForSale,
        price: t.price ?? null
      })),
      stats: { trackCount, artistCount }
    })
  } catch (error) {
    console.error('Error fetching sello tracks:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
