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

  const events = await prisma.artistEvent.findMany({
    where: { artistId: artist.id },
    orderBy: { eventDate: 'asc' },
  })

  return NextResponse.json(events)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id || !session.user.isArtist) {
    return NextResponse.json({ error: 'Sin acceso de artista' }, { status: 403 })
  }

  const artist = await prisma.artist.findUnique({ where: { userId: session.user.id } })
  if (!artist) return NextResponse.json({ error: 'Artista no encontrado' }, { status: 404 })

  const { title, description, venue, city, country, eventDate, ticketUrl, imageUrl, isOnline } =
    await request.json()

  if (!title?.trim()) {
    return NextResponse.json({ error: 'El título es requerido' }, { status: 400 })
  }

  if (!eventDate) {
    return NextResponse.json({ error: 'La fecha es requerida' }, { status: 400 })
  }

  const event = await prisma.artistEvent.create({
    data: {
      artistId: artist.id,
      title: title.trim(),
      description: description?.trim() || null,
      venue: venue?.trim() || null,
      city: city?.trim() || null,
      country: country?.trim() || null,
      eventDate: new Date(eventDate),
      ticketUrl: ticketUrl?.trim() || null,
      imageUrl: imageUrl?.trim() || null,
      isOnline: isOnline ?? false,
    },
  })

  return NextResponse.json(event, { status: 201 })
}
