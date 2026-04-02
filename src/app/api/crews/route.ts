import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'
import { z } from 'zod'

const createCrewSchema = z.object({
  name: z.string().min(3).max(30),
  description: z.string().max(300).optional(),
})

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const identifier = getClientIdentifier(req, session.user.id)
    const rl = await rateLimiters.crews.check(`crews:create:${identifier}`)
    if (!rl.success) return rateLimitResponse(rl)

    const body = await req.json()
    const { name, description } = createCrewSchema.parse(body)

    // Check if user is already in a crew
    const existingMembership = await prisma.crewMember.findFirst({
      where: { userId: session.user.id },
    })

    if (existingMembership) {
      return NextResponse.json(
        { error: 'Ya perteneces a una crew' },
        { status: 400 }
      )
    }

    // Generate unique slug
    const baseSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    let slug = baseSlug
    let counter = 1
    while (await prisma.crew.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`
      counter++
    }

    // Create Crew and add creator as LEAD
    const newCrew = await prisma.crew.create({
      data: {
        name,
        slug,
        description,
        leaderId: session.user.id,
        members: {
          create: {
            userId: session.user.id,
            role: 'LEAD',
          },
        },
      },
      include: {
        _count: {
          select: { members: true },
        },
      },
    })

    return NextResponse.json(newCrew)
  } catch (error) {
    console.error('Error creating crew:', error)
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Datos inválidos', details: error.flatten().fieldErrors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const limit = parseInt(searchParams.get('limit') || '20', 10)

    const identifier = getClientIdentifier(req)
    const rl = await rateLimiters.crews.check(`crews:get:${identifier}`)
    if (!rl.success) return rateLimitResponse(rl)

    // Return crews ordered by points (Crew Leaderboard basically)
    const crews = await prisma.crew.findMany({
      take: limit,
      orderBy: { totalPoints: 'desc' },
      include: {
        leader: { select: { name: true, image: true } },
        _count: { select: { members: true } },
      },
    })

    return NextResponse.json(crews)
  } catch (error) {
    console.error('Error fetching crews:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}
