import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    const analyses = await prisma.barAnalysis.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      take: 20,
      select: {
        id: true,
        title: true,
        rawText: true,
        rhymeScheme: true,
        totalBars: true,
        avgSyllables: true,
        createdAt: true,
      },
    })

    return NextResponse.json(analyses)
  } catch (error) {
    console.error('Error fetching bar analyses:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    const { rawText, syllableData, rhymeScheme, totalBars, avgSyllables, title } = await request.json()

    if (!rawText?.trim()) {
      return NextResponse.json({ error: 'Texto requerido' }, { status: 400 })
    }

    const analysis = await prisma.barAnalysis.create({
      data: {
        userId: session.user.id,
        title: title?.trim() || null,
        rawText: rawText.trim(),
        syllableData: JSON.stringify(syllableData ?? {}),
        rhymeScheme: rhymeScheme ?? null,
        totalBars: totalBars ?? 0,
        avgSyllables: avgSyllables ?? 0,
      },
    })

    return NextResponse.json(analysis, { status: 201 })
  } catch (error) {
    console.error('Error saving bar analysis:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}
