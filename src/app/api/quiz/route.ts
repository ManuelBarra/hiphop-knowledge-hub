import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getQuizByBranch, calculateQuizScore, passedQuiz } from '@/data/quizzes'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'
import { calcNewStreak } from '@/lib/xp'

// GET - Obtener preguntas del quiz
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const branchId = searchParams.get('branchId')
  const level = searchParams.get('level')
  const count = parseInt(searchParams.get('count') || '10')

  if (!branchId) {
    return NextResponse.json({ error: 'branchId requerido' }, { status: 400 })
  }

  let questions = getQuizByBranch(branchId)

  if (level) {
    questions = questions.filter(q => q.level === level)
  }

  // Shuffle y limitar
  const shuffled = [...questions].sort(() => Math.random() - 0.5)
  const selected = shuffled.slice(0, count)

  // No enviar correctIndex al cliente
  const clientQuestions = selected.map(q => ({
    id: q.id,
    question: q.question,
    options: q.options,
    difficulty: q.difficulty
  }))

  return NextResponse.json({
    questions: clientQuestions,
    total: selected.length
  })
}

// POST - Enviar respuestas y obtener resultado
export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    // Rate limiting - 10 intentos por minuto
    const identifier = getClientIdentifier(request, session?.user?.id)
    const rateLimitResult = await rateLimiters.quiz.check(`quiz:${identifier}`)

    if (!rateLimitResult.success) {
      return rateLimitResponse(rateLimitResult)
    }

    const body = await request.json()
    const { branchId, level, answers } = body

    if (!branchId || !answers || !Array.isArray(answers)) {
      return NextResponse.json({ error: 'Datos invalidos' }, { status: 400 })
    }

    // Obtener preguntas originales
    let questions = getQuizByBranch(branchId)
    if (level) {
      questions = questions.filter(q => q.level === level)
    }

    // Mapear respuestas por ID
    const answerMap = new Map(answers.map((a: { id: string; answer: number }) => [a.id, a.answer]))

    // Filtrar solo las preguntas respondidas
    const answeredQuestions = questions.filter(q => answerMap.has(q.id))
    const userAnswers = answeredQuestions.map(q => answerMap.get(q.id) as number)

    // Calcular puntuacion
    const result = calculateQuizScore(answeredQuestions, userAnswers)
    const passed = passedQuiz(result.percentage)

    // Preparar respuestas con explicaciones (basado en si pasó o acertó)
    const results = answeredQuestions.map((q, index) => {
      const isCorrect = userAnswers[index] === q.correctIndex
      return {
        id: q.id,
        question: q.question,
        userAnswer: userAnswers[index],
        correct: isCorrect,
        // Solo mostrar explicación si acertó o si pasó el quiz completo
        explanation: (passed || isCorrect) ? q.explanation : 'Revisa el contenido de la lección para encontrar la respuesta correcta.'
      }
    })

    // Si hay sesion, guardar intento
    if (session?.user?.email) {
      const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { progress: true }
      })

      if (user) {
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

        // Guardar intento
        await prisma.quizAttempt.create({
          data: {
            userProgressId: userProgress.id,
            branchId,
            level,
            score: result.correct,
            totalQuestions: result.total,
            percentage: result.percentage,
            passed,
            xpEarned: result.xp
          }
        })

        // Dar XP si aprobo
        if (passed) {
          const newStreak = calcNewStreak(userProgress.currentStreak, userProgress.lastActivity)
          await prisma.userProgress.update({
            where: { id: userProgress.id },
            data: {
              totalPoints: { increment: result.xp },
              currentStreak: newStreak,
              lastActivity: new Date()
            }
          })

          // Actualizar rama
          await prisma.branchProgress.upsert({
            where: {
              userProgressId_branchId: {
                userProgressId: userProgress.id,
                branchId
              }
            },
            update: {
              points: { increment: result.xp }
            },
            create: {
              userProgressId: userProgress.id,
              branchId,
              points: result.xp
            }
          })
        }
      }
    }

    return NextResponse.json({
      ...result,
      passed,
      results
    })
  } catch (error) {
    console.error('Error processing quiz:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
