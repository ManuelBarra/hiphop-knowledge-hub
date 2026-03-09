import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    const { beatId, durationSec, wordsUsed } = await request.json()

    if (!beatId || !durationSec) {
      return NextResponse.json({ error: 'Datos inválidos' }, { status: 400 })
    }

    const freestyleSession = await prisma.freestyleSession.create({
      data: {
        userId: session.user.id,
        beatId: String(beatId),
        durationSec: Number(durationSec),
        wordsUsed: JSON.stringify(wordsUsed ?? []),
      },
    })

    return NextResponse.json(freestyleSession, { status: 201 })
  } catch (error) {
    console.error('Error saving freestyle session:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    const count = await prisma.freestyleSession.count({
      where: { userId: session.user.id },
    })

    return NextResponse.json({ count })
  } catch (error) {
    console.error('Error fetching freestyle sessions:', error)
    return NextResponse.json({ count: 0 })
  }
}
