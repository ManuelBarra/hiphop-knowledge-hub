import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({
        completedLessons: [],
        completedExercises: [],
        watchedDocumentaries: [],
        exerciseStreaks: {},
        totalPoints: 0
      })
    }

    const { searchParams } = new URL(request.url)
    const branchId = searchParams.get('branchId')

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        progress: {
          include: {
            lessonProgress: true,
            exerciseCompletions: true,
            documentaryWatches: true,
            quizAttempts: {
              where: { passed: true },
              orderBy: { attemptedAt: 'desc' }
            }
          }
        },
      }
    })

    if (!user || !user.progress) {
      return NextResponse.json({
        completedLessons: [],
        completedExercises: [],
        watchedDocumentaries: [],
        exerciseStreaks: {},
        totalPoints: 0
      })
    }

    // Filtrar por rama si se especifica
    let lessonProgress = user.progress.lessonProgress
    if (branchId) {
      lessonProgress = lessonProgress.filter(lp => lp.lessonId.startsWith(branchId))
    }

    const exerciseStreaks: Record<string, number> = {}
    user.progress.exerciseCompletions.forEach(ec => {
      exerciseStreaks[ec.exerciseId] = ec.streak
    })

    // Get passed quizzes by branch and level
    const passedQuizzes = user.progress.quizAttempts
      .filter(qa => branchId ? qa.branchId === branchId : true)
      .map(qa => ({
        branchId: qa.branchId,
        level: qa.level,
        score: qa.score,
        percentage: qa.percentage
      }))

    return NextResponse.json({
      completedLessons: lessonProgress.map(lp => lp.lessonId),
      completedExercises: user.progress.exerciseCompletions.map(ec => ec.exerciseId),
      watchedDocumentaries: user.progress.documentaryWatches.map(dw => dw.documentaryId),
      exerciseStreaks,
      passedQuizzes,
      totalPoints: user.progress.totalPoints
    })
  } catch (error) {
    console.error('Error getting progress:', error)
    return NextResponse.json(
      { error: 'No se pudo obtener tu progreso. Intenta de nuevo.', code: 'PROGRESS_FETCH_FAILED' },
      { status: 500 }
    )
  }
}
