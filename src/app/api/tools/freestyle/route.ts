import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { calcFreestyleXP } from '@/lib/xp'

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    const body = await request.json()
    const { beatId, durationSec, wordsUsed, mode, roundTypes } = body

    if (!durationSec) {
      return NextResponse.json({ error: 'Datos inválidos' }, { status: 400 })
    }

    const freestyleSession = await prisma.freestyleSession.create({
      data: {
        userId: session.user.id,
        beatId: String(beatId ?? ''),
        durationSec: Number(durationSec),
        wordsUsed: JSON.stringify(wordsUsed ?? []),
        mode: mode ?? 'solo',
        roundTypes: JSON.stringify(roundTypes ?? []),
      },
    })

    // Award XP based on session duration (mcing branch)
    const xpEarned = calcFreestyleXP(Number(durationSec))
    if (xpEarned > 0) {
      const userProgress = await prisma.userProgress.findUnique({
        where: { userId: session.user.id },
        select: { id: true }
      })
      if (userProgress) {
        await prisma.userProgress.update({
          where: { id: userProgress.id },
          data: {
            totalPoints: { increment: xpEarned },
            lastActivity: new Date()
          }
        })
        await prisma.branchProgress.upsert({
          where: { userProgressId_branchId: { userProgressId: userProgress.id, branchId: 'mcing' } },
          update: { points: { increment: xpEarned } },
          create: { userProgressId: userProgress.id, branchId: 'mcing', points: xpEarned }
        })
      }
    }

    return NextResponse.json({ ...freestyleSession, xpEarned }, { status: 201 })
  } catch (error) {
    console.error('Error saving freestyle session:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') ?? '1', 10)
    const limit = Math.min(parseInt(searchParams.get('limit') ?? '20', 10), 50)
    const skip = (page - 1) * limit

    const [sessions, count] = await Promise.all([
      prisma.freestyleSession.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.freestyleSession.count({
        where: { userId: session.user.id },
      }),
    ])

    return NextResponse.json({
      sessions,
      count,
      page,
      totalPages: Math.ceil(count / limit),
    })
  } catch (error) {
    console.error('Error fetching freestyle sessions:', error)
    return NextResponse.json({ count: 0, sessions: [] })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('id')

    if (!sessionId) {
      return NextResponse.json({ error: 'ID requerido' }, { status: 400 })
    }

    await prisma.freestyleSession.deleteMany({
      where: {
        id: sessionId,
        userId: session.user.id,
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting freestyle session:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}
