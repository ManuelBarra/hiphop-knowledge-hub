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

    const { crewId } = await params
    const userId = session.user.id

    const identifier = getClientIdentifier(req, userId)
    const rl = await rateLimiters.crews.check(`crews:leave:${identifier}`)
    if (!rl.success) return rateLimitResponse(rl)

    // Check if user is in this crew
    const membership = await prisma.crewMember.findUnique({
      where: {
        userId_crewId: {
          userId,
          crewId,
        },
      },
    })

    if (!membership) {
      return NextResponse.json(
        { error: 'No perteneces a esta crew' },
        { status: 400 }
      )
    }

    if (membership.role === 'LEAD') {
      return NextResponse.json(
        { error: 'El líder no puede abandonar la crew. Debes transferir el liderazgo o eliminar la crew.' },
        { status: 400 }
      )
    }

    // Leave crew
    await prisma.crewMember.delete({
      where: {
        userId_crewId: {
          userId,
          crewId,
        },
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error leaving crew:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}
