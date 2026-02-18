// Sistema de Prerequisitos - Escuela Superior de Cultura Hip Hop
import { getLessonById, getLessonsByBranch } from '@/data/curriculum'
import { getDocumentaryById } from '@/data/resources'
import type { Lesson, Documentary } from '@/types'

export interface PrerequisiteCheck {
  canAccess: boolean
  blockedBy: {
    lessons: { id: string; title: string }[]
    documentaries: { id: string; title: string }[]
  }
}

/**
 * Verifica si un usuario puede acceder a una leccion basado en sus prerequisitos
 */
export function canAccessLesson(
  lessonId: string,
  completedLessons: string[],
  watchedDocs: string[]
): PrerequisiteCheck {
  const lesson = getLessonById(lessonId)

  if (!lesson) {
    return {
      canAccess: false,
      blockedBy: { lessons: [], documentaries: [] }
    }
  }

  // Si no tiene prerequisitos, puede acceder
  if (
    (!lesson.prerequisites || lesson.prerequisites.length === 0) &&
    (!lesson.documentaryRequired || lesson.documentaryRequired.length === 0)
  ) {
    return {
      canAccess: true,
      blockedBy: { lessons: [], documentaries: [] }
    }
  }

  // Verificar lecciones prerequisito faltantes
  const missingLessons: { id: string; title: string }[] = []
  if (lesson.prerequisites) {
    for (const prereqId of lesson.prerequisites) {
      if (!completedLessons.includes(prereqId)) {
        const prereqLesson = getLessonById(prereqId)
        missingLessons.push({
          id: prereqId,
          title: prereqLesson?.title || prereqId
        })
      }
    }
  }

  // Verificar documentales faltantes
  const missingDocs: { id: string; title: string }[] = []
  if (lesson.documentaryRequired) {
    for (const docId of lesson.documentaryRequired) {
      if (!watchedDocs.includes(docId)) {
        const doc = getDocumentaryById(docId)
        missingDocs.push({
          id: docId,
          title: doc?.title || docId
        })
      }
    }
  }

  return {
    canAccess: missingLessons.length === 0 && missingDocs.length === 0,
    blockedBy: {
      lessons: missingLessons,
      documentaries: missingDocs
    }
  }
}

/**
 * Obtiene todas las lecciones desbloqueadas para una rama
 */
export function getUnlockedLessons(
  branchId: string,
  completedLessons: string[],
  watchedDocs: string[]
): Lesson[] {
  const lessons = getLessonsByBranch(branchId)

  return lessons.filter(lesson => {
    const check = canAccessLesson(lesson.id, completedLessons, watchedDocs)
    return check.canAccess
  })
}

/**
 * Obtiene todas las lecciones bloqueadas con sus razones
 */
export function getLockedLessons(
  branchId: string,
  completedLessons: string[],
  watchedDocs: string[]
): { lesson: Lesson; blockedBy: PrerequisiteCheck['blockedBy'] }[] {
  const lessons = getLessonsByBranch(branchId)
  const locked: { lesson: Lesson; blockedBy: PrerequisiteCheck['blockedBy'] }[] = []

  for (const lesson of lessons) {
    const check = canAccessLesson(lesson.id, completedLessons, watchedDocs)
    if (!check.canAccess) {
      locked.push({
        lesson,
        blockedBy: check.blockedBy
      })
    }
  }

  return locked
}

/**
 * Obtiene la siguiente leccion recomendada (no completada y desbloqueada)
 */
export function getNextLesson(
  branchId: string,
  completedLessons: string[],
  watchedDocs: string[]
): Lesson | null {
  const unlocked = getUnlockedLessons(branchId, completedLessons, watchedDocs)
  const notCompleted = unlocked.filter(l => !completedLessons.includes(l.id))

  if (notCompleted.length === 0) return null

  // Ordenar por nivel
  const levelOrder = ['Toy', 'Writer', 'King', 'Legend']
  notCompleted.sort((a, b) => {
    return levelOrder.indexOf(a.level) - levelOrder.indexOf(b.level)
  })

  return notCompleted[0]
}

/**
 * Calcula el grafo de dependencias para visualizacion
 */
export function buildDependencyGraph(branchId: string): {
  nodes: { id: string; title: string; level: string }[]
  edges: { from: string; to: string; type: 'lesson' | 'documentary' }[]
} {
  const lessons = getLessonsByBranch(branchId)
  const nodes: { id: string; title: string; level: string }[] = []
  const edges: { from: string; to: string; type: 'lesson' | 'documentary' }[] = []

  for (const lesson of lessons) {
    nodes.push({
      id: lesson.id,
      title: lesson.title,
      level: lesson.level
    })

    // Agregar aristas de prerequisitos de lecciones
    if (lesson.prerequisites) {
      for (const prereqId of lesson.prerequisites) {
        edges.push({
          from: prereqId,
          to: lesson.id,
          type: 'lesson'
        })
      }
    }

    // Agregar aristas de documentales requeridos
    if (lesson.documentaryRequired) {
      for (const docId of lesson.documentaryRequired) {
        // Agregar nodo de documental si no existe
        if (!nodes.find(n => n.id === docId)) {
          const doc = getDocumentaryById(docId)
          if (doc) {
            nodes.push({
              id: docId,
              title: `[DOC] ${doc.title}`,
              level: doc.level
            })
          }
        }
        edges.push({
          from: docId,
          to: lesson.id,
          type: 'documentary'
        })
      }
    }
  }

  return { nodes, edges }
}

/**
 * Verifica si un nivel esta completamente desbloqueado
 */
export function isLevelFullyUnlocked(
  branchId: string,
  level: string,
  completedLessons: string[],
  watchedDocs: string[]
): boolean {
  const lessons = getLessonsByBranch(branchId).filter(l => l.level === level)

  for (const lesson of lessons) {
    const check = canAccessLesson(lesson.id, completedLessons, watchedDocs)
    if (!check.canAccess) return false
  }

  return true
}

/**
 * Obtiene el porcentaje de progreso en un nivel
 */
export function getLevelProgress(
  branchId: string,
  level: string,
  completedLessons: string[]
): { completed: number; total: number; percentage: number } {
  const lessons = getLessonsByBranch(branchId).filter(l => l.level === level)
  const completed = lessons.filter(l => completedLessons.includes(l.id)).length

  return {
    completed,
    total: lessons.length,
    percentage: lessons.length > 0 ? Math.round((completed / lessons.length) * 100) : 0
  }
}
