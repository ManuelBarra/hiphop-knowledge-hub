import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getLessonById } from '@/data/curriculum'
import { calcNewStreak, addXPToCrew } from '@/lib/xp'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ lessonId: string }> }
) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    // Rate limiting - 30 completions por minuto
    const identifier = getClientIdentifier(request, session.user.id)
    const rl = await rateLimiters.progress.check(`lesson-complete:${identifier}`)
    if (!rl.success) {
      return rateLimitResponse(rl)
    }

    const { lessonId } = await params
    const body = await request.json().catch(() => ({}))
    const timeSpent = body.timeSpent || 0

    // Verificar que la leccion existe
    const lesson = getLessonById(lessonId)
    if (!lesson) {
      return NextResponse.json({ error: 'Leccion no encontrada' }, { status: 404 })
    }

    // Obtener usuario y su progreso
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { progress: true }
    })

    if (!user) {
      return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 })
    }

    // Crear progreso si no existe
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

    // Verificar si ya esta completada
    const existing = await prisma.lessonProgress.findUnique({
      where: {
        userProgressId_lessonId: {
          userProgressId: userProgress.id,
          lessonId
        }
      }
    })

    if (existing) {
      // Actualizar intento
      await prisma.lessonProgress.update({
        where: { id: existing.id },
        data: {
          attempts: existing.attempts + 1,
          timeSpent: existing.timeSpent + timeSpent
        }
      })

      return NextResponse.json({
        success: true,
        alreadyCompleted: true,
        message: 'Leccion ya completada anteriormente'
      })
    }

    // Completar leccion
    await prisma.lessonProgress.create({
      data: {
        userProgressId: userProgress.id,
        lessonId,
        timeSpent
      }
    })

    // Determinar branchId de la leccion
    const branchId = lessonId.split('-')[0]

    // Actualizar puntos del usuario + streak
    const newStreak = calcNewStreak(userProgress.currentStreak, userProgress.lastActivity)
    await prisma.userProgress.update({
      where: { id: userProgress.id },
      data: {
        totalPoints: { increment: lesson.xpReward },
        currentStreak: newStreak,
        lastActivity: new Date()
      }
    })

    // Actualizar o crear progreso de rama
    await prisma.branchProgress.upsert({
      where: {
        userProgressId_branchId: {
          userProgressId: userProgress.id,
          branchId
        }
      },
      update: {
        points: { increment: lesson.xpReward }
      },
      create: {
        userProgressId: userProgress.id,
        branchId,
        points: lesson.xpReward
      }
    })

    // Subir XP a la Crew si el usuario pertenece a una
    await addXPToCrew(user.id, lesson.xpReward).catch(err => {
      console.error('Error adding XP to crew:', err)
    })

    return NextResponse.json({
      success: true,
      xpEarned: lesson.xpReward,
      message: 'Leccion completada exitosamente'
    })
  } catch (error) {
    console.error('Error completing lesson:', error)
    return NextResponse.json(
      { error: 'No se pudo guardar el progreso de la lección. Intenta de nuevo.', code: 'LESSON_COMPLETE_FAILED' },
      { status: 500 }
    )
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ lessonId: string }> }
) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ completed: false })
    }

    const { lessonId } = await params

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        progress: {
          include: {
            lessonProgress: {
              where: { lessonId }
            }
          }
        }
      }
    })

    const completed = user?.progress?.lessonProgress?.[0]

    return NextResponse.json({
      completed: !!completed,
      completedAt: completed?.completedAt,
      timeSpent: completed?.timeSpent,
      attempts: completed?.attempts
    })
  } catch (error) {
    console.error('Error getting lesson progress:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
