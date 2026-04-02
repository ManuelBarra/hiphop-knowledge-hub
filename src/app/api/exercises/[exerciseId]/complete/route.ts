import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { calcNewStreak } from '@/lib/xp'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ exerciseId: string }> }
) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    // Rate limiting - 30 completions por minuto
    const identifier = getClientIdentifier(request, session.user.id)
    const rl = await rateLimiters.progress.check(`exercise-complete:${identifier}`)
    if (!rl.success) {
      return rateLimitResponse(rl)
    }

    const { exerciseId } = await params

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { progress: true }
    })

    if (!user) {
      return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 })
    }

    let userProgress = user.progress
    if (!userProgress) {
      userProgress = await prisma.userProgress.create({
        data: {
          userId: user.id,
          totalPoints: 0,
          currentStreak: 0
        }
      })
    }

    // Verificar si existe y calcular streak
    const existing = await prisma.exerciseCompletion.findUnique({
      where: {
        userProgressId_exerciseId: {
          userProgressId: userProgress.id,
          exerciseId
        }
      }
    })

    const now = new Date()
    let newStreak = 1

    if (existing) {
      const lastCompleted = existing.lastCompleted
      if (lastCompleted) {
        const diffDays = Math.floor(
          (now.getTime() - lastCompleted.getTime()) / (1000 * 60 * 60 * 24)
        )
        if (diffDays === 1) {
          // Consecutivo
          newStreak = existing.streak + 1
        } else if (diffDays === 0) {
          // Mismo dia
          return NextResponse.json({
            success: true,
            alreadyCompletedToday: true,
            streak: existing.streak
          })
        }
        // Si es > 1, reinicia streak a 1
      }

      await prisma.exerciseCompletion.update({
        where: { id: existing.id },
        data: {
          streak: newStreak,
          lastCompleted: now,
          selfVerified: true
        }
      })
    } else {
      await prisma.exerciseCompletion.create({
        data: {
          userProgressId: userProgress.id,
          exerciseId,
          selfVerified: true,
          streak: 1,
          lastCompleted: now
        }
      })
    }

    // Bonus XP por streak del ejercicio
    const streakBonus = Math.min(newStreak * 5, 50) // Max 50 XP bonus
    const xpEarned = 10 + streakBonus

    // Inferir rama del exerciseId (ej: "mcing-exercise-1" → "mcing")
    const VALID_BRANCHES = ['mcing', 'djing', 'breaking', 'graffiti', 'knowledge', 'production']
    const inferredBranch = exerciseId.split('-')[0]
    const branchId = VALID_BRANCHES.includes(inferredBranch) ? inferredBranch : null

    // Actualizar XP global + streak
    const globalStreak = calcNewStreak(userProgress.currentStreak, userProgress.lastActivity)
    await prisma.userProgress.update({
      where: { id: userProgress.id },
      data: {
        totalPoints: { increment: xpEarned },
        currentStreak: globalStreak,
        lastActivity: now
      }
    })

    // Actualizar XP de la rama si se puede inferir
    if (branchId) {
      await prisma.branchProgress.upsert({
        where: {
          userProgressId_branchId: {
            userProgressId: userProgress.id,
            branchId
          }
        },
        update: { points: { increment: xpEarned } },
        create: { userProgressId: userProgress.id, branchId, points: xpEarned }
      })
    }

    return NextResponse.json({
      success: true,
      streak: newStreak,
      xpEarned
    })
  } catch (error) {
    console.error('Error completing exercise:', error)
    return NextResponse.json(
      { error: 'No se pudo registrar el ejercicio. Intenta de nuevo.', code: 'EXERCISE_COMPLETE_FAILED' },
      { status: 500 }
    )
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ exerciseId: string }> }
) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ streak: 0 })
    }

    const { exerciseId } = await params

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        progress: {
          include: {
            exerciseCompletions: {
              where: { exerciseId }
            }
          }
        }
      }
    })

    const exercise = user?.progress?.exerciseCompletions?.[0]

    return NextResponse.json({
      completed: !!exercise,
      streak: exercise?.streak || 0,
      lastCompleted: exercise?.lastCompleted
    })
  } catch (error) {
    console.error('Error getting exercise progress:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
