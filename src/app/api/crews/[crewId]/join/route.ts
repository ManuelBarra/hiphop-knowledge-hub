import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ crewId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const identifier = getClientIdentifier(req, session.user.id)
    const rl = await rateLimiters.crews.check(`crews:join:${identifier}`)
    if (!rl.success) return rateLimitResponse(rl)

    const { crewId } = await params

    // Check if user already in a crew
    const existingMembership = await prisma.crewMember.findFirst({
      where: { userId: session.user.id },
    })

    if (existingMembership) {
      return NextResponse.json(
        { error: 'Ya perteneces a una crew. Debes salir de tu crew actual primero.' },
        { status: 400 }
      )
    }

    // Check if crew exists
    const crew = await prisma.crew.findUnique({
      where: { id: crewId },
      include: { _count: { select: { members: true } } },
    })

    if (!crew) {
      return NextResponse.json({ error: 'Crew no encontrada' }, { status: 404 })
    }

    // Optional: Max members check (e.g. 50 members max)
    if (crew._count.members >= 50) {
      return NextResponse.json({ error: 'La crew está llena' }, { status: 400 })
    }

    // Join crew
    await prisma.crewMember.create({
      data: {
        userId: session.user.id,
        crewId,
        role: 'MEMBER',
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error joining crew:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}
