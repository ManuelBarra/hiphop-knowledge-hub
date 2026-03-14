// Quizzes - Exportaciones centrales
import type { QuizQuestion } from '@/types'

export * from './knowledge-quiz'
export * from './mcing-quiz'
export * from './djing-quiz'
export * from './breaking-quiz'
export * from './graffiti-quiz'

import { KNOWLEDGE_QUIZ } from './knowledge-quiz'
import { MCING_QUIZ } from './mcing-quiz'
import { DJING_QUIZ } from './djing-quiz'
import { BREAKING_QUIZ } from './breaking-quiz'
import { GRAFFITI_QUIZ } from './graffiti-quiz'
import { PRODUCTION_QUIZ } from '../curriculum/production'

export { PRODUCTION_QUIZ }

// Obtener quiz por rama
export function getQuizByBranch(branchId: string): QuizQuestion[] {
  switch (branchId) {
    case 'knowledge':
      return KNOWLEDGE_QUIZ
    case 'mcing':
      return MCING_QUIZ
    case 'djing':
      return DJING_QUIZ
    case 'breaking':
      return BREAKING_QUIZ
    case 'graffiti':
      return GRAFFITI_QUIZ
    case 'production':
      return PRODUCTION_QUIZ
    default:
      return []
  }
}

// Obtener preguntas por nivel
export function getQuizByLevel(branchId: string, level: string): QuizQuestion[] {
  const quiz = getQuizByBranch(branchId)
  return quiz.filter(q => q.level === level)
}

// Obtener preguntas por dificultad
export function getQuizByDifficulty(branchId: string, difficulty: string): QuizQuestion[] {
  const quiz = getQuizByBranch(branchId)
  return quiz.filter(q => q.difficulty === difficulty)
}

// Obtener preguntas aleatorias
export function getRandomQuestions(branchId: string, count: number): QuizQuestion[] {
  const quiz = getQuizByBranch(branchId)
  const shuffled = [...quiz].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

// Calcular puntuacion
export function calculateQuizScore(
  questions: QuizQuestion[],
  answers: number[]
): { correct: number; total: number; percentage: number; xp: number } {
  let correct = 0
  let xp = 0

  questions.forEach((q, index) => {
    if (answers[index] === q.correctIndex) {
      correct++
      // XP basado en dificultad
      switch (q.difficulty) {
        case 'basic':
          xp += 10
          break
        case 'intermediate':
          xp += 15
          break
        case 'advanced':
          xp += 20
          break
        case 'expert':
          xp += 25
          break
      }
    }
  })

  return {
    correct,
    total: questions.length,
    percentage: Math.round((correct / questions.length) * 100),
    xp: Math.min(xp, 150) // cap at 150 XP per attempt
  }
}

// Verificar si aprobo (80%+)
export function passedQuiz(percentage: number): boolean {
  return percentage >= 80
}

// Obtener todos los quizzes
export function getAllQuizzes(): { branchId: string; questions: QuizQuestion[] }[] {
  return [
    { branchId: 'knowledge', questions: KNOWLEDGE_QUIZ },
    { branchId: 'mcing', questions: MCING_QUIZ },
    { branchId: 'djing', questions: DJING_QUIZ },
    { branchId: 'breaking', questions: BREAKING_QUIZ },
    { branchId: 'graffiti', questions: GRAFFITI_QUIZ },
    { branchId: 'production', questions: PRODUCTION_QUIZ }
  ]
}
