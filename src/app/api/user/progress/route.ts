import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET - Obtener progreso del usuario
export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const [progress, userPremium] = await Promise.all([
      prisma.userProgress.findUnique({
        where: { userId: session.user.id },
        include: {
          branches: true,
          lessonProgress: true,
          quizAttempts: true,
        },
      }),
      prisma.user.findUnique({
        where: { id: session.user.id },
        select: {
          isPremium: true,
          premiumExpiresAt: true,
          trialEndsAt: true,
          artistProfile: { select: { id: true } },
        }
      })
    ])

    const now = new Date()
    const isInTrial = !!(userPremium?.trialEndsAt && userPremium.trialEndsAt > now)
    const isPaidPremium = !!(
      userPremium?.isPremium &&
      (!userPremium.premiumExpiresAt || userPremium.premiumExpiresAt > now)
    )
    const isArtist = !!userPremium?.artistProfile
    const isPremium = isPaidPremium || isArtist || isInTrial

    // Get graffiti count
    const graffitiCount = await prisma.graffitiPiece.count({
      where: { userId: session.user.id }
    })

    if (!progress) {
      // Crear progreso inicial si no existe
      const newProgress = await prisma.userProgress.create({
        data: {
          userId: session.user.id,
          totalPoints: 0,
          currentStreak: 0,
          branches: {
            create: [
              { branchId: 'mcing', points: 0 },
              { branchId: 'djing', points: 0 },
              { branchId: 'breaking', points: 0 },
              { branchId: 'graffiti', points: 0 },
              { branchId: 'knowledge', points: 0 },
              { branchId: 'production', points: 0 },
            ],
          },
        },
        include: {
          branches: true,
          lessonProgress: true,
          quizAttempts: true,
        },
      })
      return NextResponse.json({ progress: newProgress, graffitiCount: 0, isPremium, trialEndsAt: userPremium?.trialEndsAt ?? null })
    }

    return NextResponse.json({ progress, graffitiCount, isPremium, trialEndsAt: userPremium?.trialEndsAt ?? null })
  } catch (error) {
    console.error('Error fetching progress:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}

// POST - Actualizar progreso (añadir XP)
export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const { branchId, points } = body

    if (!branchId || typeof points !== 'number') {
      return NextResponse.json(
        { error: 'branchId y points son requeridos' },
        { status: 400 }
      )
    }

    const validBranches = ['mcing', 'djing', 'breaking', 'graffiti', 'knowledge', 'production']
    if (!validBranches.includes(branchId)) {
      return NextResponse.json({ error: 'branchId inválido' }, { status: 400 })
    }

    // Obtener o crear el progreso del usuario
    let userProgress = await prisma.userProgress.findUnique({
      where: { userId: session.user.id },
      include: { branches: true },
    })

    if (!userProgress) {
      userProgress = await prisma.userProgress.create({
        data: {
          userId: session.user.id,
          totalPoints: 0,
          currentStreak: 0,
          branches: {
            create: validBranches.map((id) => ({ branchId: id, points: 0 })),
          },
        },
        include: { branches: true },
      })
    }

    // Actualizar branch específico
    const branchProgress = userProgress.branches.find(
      (b) => b.branchId === branchId
    )

    if (branchProgress) {
      await prisma.branchProgress.update({
        where: { id: branchProgress.id },
        data: { points: { increment: points } },
      })
    }

    // Actualizar total points y last activity
    const updatedProgress = await prisma.userProgress.update({
      where: { id: userProgress.id },
      data: {
        totalPoints: { increment: points },
        lastActivity: new Date(),
      },
      include: { branches: true },
    })

    return NextResponse.json(updatedProgress)
  } catch (error) {
    console.error('Error updating progress:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
