// Curriculum - Exportaciones centrales
import type { Lesson, BranchLessons } from '@/types'

export * from './knowledge'
export * from './mcing'
export * from './djing'
export * from './breaking'
export * from './graffiti'
export * from './production'

import { KNOWLEDGE_LESSONS, getKnowledgeLessonById } from './knowledge'
import { MCING_LESSONS, getMcingLessonById } from './mcing'
import { DJING_LESSONS, getDjingLessonById } from './djing'
import { BREAKING_LESSONS, getBreakingLessonById } from './breaking'
import { GRAFFITI_LESSONS, getGraffitiLessonById } from './graffiti'
import { PRODUCTION_LESSONS, getProductionLessonById } from './production'

// Obtener todas las lecciones de una rama
export function getLessonsByBranch(branchId: string): Lesson[] {
  switch (branchId) {
    case 'knowledge':
      return KNOWLEDGE_LESSONS
    case 'mcing':
      return MCING_LESSONS
    case 'djing':
      return DJING_LESSONS
    case 'breaking':
      return BREAKING_LESSONS
    case 'graffiti':
      return GRAFFITI_LESSONS
    case 'production':
      return PRODUCTION_LESSONS
    default:
      return []
  }
}

// Obtener una leccion por ID (busca en todas las ramas)
export function getLessonById(lessonId: string): Lesson | undefined {
  return (
    getKnowledgeLessonById(lessonId) ||
    getMcingLessonById(lessonId) ||
    getDjingLessonById(lessonId) ||
    getBreakingLessonById(lessonId) ||
    getGraffitiLessonById(lessonId) ||
    getProductionLessonById(lessonId)
  )
}

// Obtener lecciones por nivel
export function getLessonsByLevel(branchId: string, level: string): Lesson[] {
  const lessons = getLessonsByBranch(branchId)
  return lessons.filter(l => l.level === level)
}

// Obtener lecciones disponibles (sin prerequisitos o con prerequisitos completados)
export function getAvailableLessons(
  branchId: string,
  completedLessons: string[]
): Lesson[] {
  const lessons = getLessonsByBranch(branchId)
  return lessons.filter(lesson => {
    if (!lesson.prerequisites || lesson.prerequisites.length === 0) {
      return true
    }
    return lesson.prerequisites.every(prereq => completedLessons.includes(prereq))
  })
}

// Obtener lecciones bloqueadas
export function getBlockedLessons(
  branchId: string,
  completedLessons: string[]
): { lesson: Lesson; missingPrereqs: string[] }[] {
  const lessons = getLessonsByBranch(branchId)
  const blocked: { lesson: Lesson; missingPrereqs: string[] }[] = []

  lessons.forEach(lesson => {
    if (lesson.prerequisites && lesson.prerequisites.length > 0) {
      const missing = lesson.prerequisites.filter(
        prereq => !completedLessons.includes(prereq)
      )
      if (missing.length > 0) {
        blocked.push({ lesson, missingPrereqs: missing })
      }
    }
  })

  return blocked
}

// Calcular XP total de una rama
export function getTotalBranchXP(branchId: string): number {
  const lessons = getLessonsByBranch(branchId)
  return lessons.reduce((sum, lesson) => sum + lesson.xpReward, 0)
}

// Calcular progreso de una rama
export function calculateBranchProgress(
  branchId: string,
  completedLessons: string[]
): { completed: number; total: number; percentage: number } {
  const lessons = getLessonsByBranch(branchId)
  const branchLessonIds = lessons.map(l => l.id)
  const completed = completedLessons.filter(id => branchLessonIds.includes(id)).length

  return {
    completed,
    total: lessons.length,
    percentage: lessons.length > 0 ? Math.round((completed / lessons.length) * 100) : 0
  }
}

// Obtener la siguiente leccion recomendada
export function getNextRecommendedLesson(
  branchId: string,
  completedLessons: string[]
): Lesson | null {
  const available = getAvailableLessons(branchId, completedLessons)
  const notCompleted = available.filter(l => !completedLessons.includes(l.id))

  if (notCompleted.length === 0) return null

  // Ordenar por nivel
  const levelOrder = ['Toy', 'Writer', 'King', 'Legend']
  notCompleted.sort((a, b) => {
    return levelOrder.indexOf(a.level) - levelOrder.indexOf(b.level)
  })

  return notCompleted[0]
}

// Obtener todas las lecciones (para uso global)
export function getAllLessons(): Lesson[] {
  return [
    ...KNOWLEDGE_LESSONS,
    ...MCING_LESSONS,
    ...DJING_LESSONS,
    ...BREAKING_LESSONS,
    ...GRAFFITI_LESSONS,
    ...PRODUCTION_LESSONS
  ]
}

// Estadisticas globales
export function getCurriculumStats(): {
  totalLessons: number
  totalXP: number
  byBranch: { branchId: string; lessons: number; xp: number }[]
} {
  const branches = ['knowledge', 'mcing', 'djing', 'breaking', 'graffiti', 'production']
  const byBranch = branches.map(branchId => {
    const lessons = getLessonsByBranch(branchId)
    return {
      branchId,
      lessons: lessons.length,
      xp: lessons.reduce((sum, l) => sum + l.xpReward, 0)
    }
  })

  return {
    totalLessons: byBranch.reduce((sum, b) => sum + b.lessons, 0),
    totalXP: byBranch.reduce((sum, b) => sum + b.xp, 0),
    byBranch
  }
}
