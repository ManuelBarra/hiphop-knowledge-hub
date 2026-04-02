import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user?.id || !session.user.isArtist) {
    return NextResponse.json({ error: 'Sin acceso' }, { status: 403 })
  }

  const { id } = await params

  const artist = await prisma.artist.findUnique({ where: { userId: session.user.id } })
  if (!artist) return NextResponse.json({ error: 'Artista no encontrado' }, { status: 404 })

  const event = await prisma.artistEvent.findFirst({
    where: { id, artistId: artist.id },
  })

  if (!event) {
    return NextResponse.json({ error: 'Evento no encontrado' }, { status: 404 })
  }

  await prisma.artistEvent.delete({ where: { id } })

  return NextResponse.json({ success: true })
}
