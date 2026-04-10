import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function DELETE(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    const { id } = await request.json()
    if (!id) return NextResponse.json({ error: 'ID requerido' }, { status: 400 })

    const analysis = await prisma.barAnalysis.findUnique({ where: { id }, select: { userId: true } })
    if (!analysis || analysis.userId !== session.user.id) {
      return NextResponse.json({ error: 'No encontrado' }, { status: 404 })
    }

    await prisma.barAnalysis.delete({ where: { id } })
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Error deleting bar analysis:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}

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
        aiAnalysis: true,
        score: true,
        flowType: true,
        createdAt: true,
        updatedAt: true,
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

    const { rawText, syllableData, rhymeScheme, totalBars, avgSyllables, title, aiAnalysis, score, flowType } = await request.json()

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
        aiAnalysis: aiAnalysis ? JSON.stringify(aiAnalysis) : null,
        score: score ?? null,
        flowType: flowType ?? null,
      },
    })

    // Award XP for saving a new analysis (mcing branch)
    const XP_FOR_ANALYSIS = 10
    const userProgress = await prisma.userProgress.findUnique({
      where: { userId: session.user.id },
      select: { id: true }
    })
    if (userProgress) {
      await prisma.userProgress.update({
        where: { id: userProgress.id },
        data: {
          totalPoints: { increment: XP_FOR_ANALYSIS },
          lastActivity: new Date()
        }
      })
      await prisma.branchProgress.upsert({
        where: { userProgressId_branchId: { userProgressId: userProgress.id, branchId: 'mcing' } },
        update: { points: { increment: XP_FOR_ANALYSIS } },
        create: { userProgressId: userProgress.id, branchId: 'mcing', points: XP_FOR_ANALYSIS }
      })
    }

    return NextResponse.json({ ...analysis, xpEarned: XP_FOR_ANALYSIS }, { status: 201 })
  } catch (error) {
    console.error('Error saving bar analysis:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    const { id, rawText, syllableData, rhymeScheme, totalBars, avgSyllables, title, aiAnalysis, score, flowType } = await request.json()

    if (!id) return NextResponse.json({ error: 'ID requerido' }, { status: 400 })
    if (!rawText?.trim()) return NextResponse.json({ error: 'Texto requerido' }, { status: 400 })

    const existing = await prisma.barAnalysis.findUnique({ where: { id }, select: { userId: true } })
    if (!existing || existing.userId !== session.user.id) {
      return NextResponse.json({ error: 'No encontrado' }, { status: 404 })
    }

    const analysis = await prisma.barAnalysis.update({
      where: { id },
      data: {
        title: title?.trim() || null,
        rawText: rawText.trim(),
        syllableData: JSON.stringify(syllableData ?? {}),
        rhymeScheme: rhymeScheme ?? null,
        totalBars: totalBars ?? 0,
        avgSyllables: avgSyllables ?? 0,
        aiAnalysis: aiAnalysis ? JSON.stringify(aiAnalysis) : undefined,
        score: score ?? undefined,
        flowType: flowType ?? undefined,
      },
    })

    return NextResponse.json(analysis)
  } catch (error) {
    console.error('Error updating bar analysis:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}
