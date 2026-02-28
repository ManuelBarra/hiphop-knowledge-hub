'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import type { RankLevel, Certificate } from '@/types'
import { getLessonById, getLessonsByBranch } from '@/data/curriculum'
import { getRequiredDocumentaries } from '@/data/resources'

interface PassedQuiz {
  branchId: string
  level: string | null
  score: number
  percentage: number
}

interface ProgressState {
  completedLessons: string[]
  completedExercises: string[]
  watchedDocumentaries: string[]
  exerciseStreaks: Record<string, number>
  passedQuizzes: PassedQuiz[]
  certificates: Certificate[]
  totalPoints: number
  loading: boolean
}

export function useCurriculumProgress(branchId: string) {
  const { data: session } = useSession()
  const [state, setState] = useState<ProgressState>({
    completedLessons: [],
    completedExercises: [],
    watchedDocumentaries: [],
    exerciseStreaks: {},
    passedQuizzes: [],
    certificates: [],
    totalPoints: 0,
    loading: true
  })

  // Cargar progreso inicial
  useEffect(() => {
    async function loadProgress() {
      if (!session?.user) {
        setState(prev => ({ ...prev, loading: false }))
        return
      }

      try {
        const response = await fetch(`/api/progress?branchId=${branchId}`)
        if (response.ok) {
          const data = await response.json()
          setState({
            completedLessons: data.completedLessons || [],
            completedExercises: data.completedExercises || [],
            watchedDocumentaries: data.watchedDocumentaries || [],
            exerciseStreaks: data.exerciseStreaks || {},
            passedQuizzes: data.passedQuizzes || [],
            certificates: data.certificates || [],
            totalPoints: data.totalPoints || 0,
            loading: false
          })
        }
      } catch (error) {
        console.error('Error loading progress:', error)
      }

      setState(prev => ({ ...prev, loading: false }))
    }

    loadProgress()
  }, [session, branchId])

  // Verificar si una leccion esta completada
  const isLessonCompleted = useCallback(
    (lessonId: string) => {
      return state.completedLessons.includes(lessonId)
    },
    [state.completedLessons]
  )

  // Verificar si se puede acceder a una leccion
  const canAccessLesson = useCallback(
    (lessonId: string) => {
      const lesson = getLessonById(lessonId)
      if (!lesson) return false

      // Verificar prerequisitos de lecciones
      if (lesson.prerequisites && lesson.prerequisites.length > 0) {
        const hasAllPrereqs = lesson.prerequisites.every(prereqId =>
          state.completedLessons.includes(prereqId)
        )
        if (!hasAllPrereqs) return false
      }

      // Verificar documentales requeridos
      if (lesson.documentaryRequired && lesson.documentaryRequired.length > 0) {
        const hasAllDocs = lesson.documentaryRequired.every(docId =>
          state.watchedDocumentaries.includes(docId)
        )
        if (!hasAllDocs) return false
      }

      return true
    },
    [state.completedLessons, state.watchedDocumentaries]
  )

  // Obtener prerequisitos faltantes
  const getMissingPrerequisites = useCallback(
    (lessonId: string) => {
      const lesson = getLessonById(lessonId)
      if (!lesson) return { lessons: [], documentaries: [] }

      const missingLessons = (lesson.prerequisites || []).filter(
        prereqId => !state.completedLessons.includes(prereqId)
      )

      const missingDocs = (lesson.documentaryRequired || []).filter(
        docId => !state.watchedDocumentaries.includes(docId)
      )

      return { lessons: missingLessons, documentaries: missingDocs }
    },
    [state.completedLessons, state.watchedDocumentaries]
  )

  // Completar leccion
  const completeLesson = useCallback(
    async (lessonId: string, timeSpent?: number) => {
      try {
        const response = await fetch(`/api/lessons/${lessonId}/complete`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ timeSpent })
        })

        if (response.ok) {
          const data = await response.json()
          if (!data.alreadyCompleted) {
            setState(prev => ({
              ...prev,
              completedLessons: [...prev.completedLessons, lessonId],
              totalPoints: prev.totalPoints + (data.xpEarned || 0)
            }))
          }
          return data
        }
      } catch (error) {
        console.error('Error completing lesson:', error)
        throw error
      }
    },
    []
  )

  // Completar ejercicio
  const completeExercise = useCallback(async (exerciseId: string) => {
    try {
      const response = await fetch(`/api/exercises/${exerciseId}/complete`, {
        method: 'POST'
      })

      if (response.ok) {
        const data = await response.json()
        setState(prev => ({
          ...prev,
          completedExercises: prev.completedExercises.includes(exerciseId)
            ? prev.completedExercises
            : [...prev.completedExercises, exerciseId],
          exerciseStreaks: {
            ...prev.exerciseStreaks,
            [exerciseId]: data.streak
          },
          totalPoints: prev.totalPoints + (data.xpEarned || 0)
        }))
        return data
      }
    } catch (error) {
      console.error('Error completing exercise:', error)
      throw error
    }
  }, [])

  // Marcar documental como visto
  const markDocumentaryWatched = useCallback(
    async (docId: string, notes?: string) => {
      try {
        const response = await fetch(`/api/documentaries/${docId}/watched`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ notes })
        })

        if (response.ok) {
          const data = await response.json()
          if (!data.alreadyWatched) {
            setState(prev => ({
              ...prev,
              watchedDocumentaries: [...prev.watchedDocumentaries, docId],
              totalPoints: prev.totalPoints + (data.xpEarned || 0)
            }))
          }
          return data
        }
      } catch (error) {
        console.error('Error marking documentary:', error)
        throw error
      }
    },
    []
  )

  // Obtener streak de ejercicio
  const exerciseStreak = useCallback(
    (exerciseId: string) => {
      return state.exerciseStreaks[exerciseId] || 0
    },
    [state.exerciseStreaks]
  )

  // Calcular progreso de rama
  const branchProgress = useCallback(() => {
    const lessons = getLessonsByBranch(branchId)
    const branchLessonIds = lessons.map(l => l.id)
    const completed = state.completedLessons.filter(id =>
      branchLessonIds.includes(id)
    ).length

    return lessons.length > 0
      ? Math.round((completed / lessons.length) * 100)
      : 0
  }, [branchId, state.completedLessons])

  // Calcular progreso de nivel
  const levelProgress = useCallback(() => {
    const lessons = getLessonsByBranch(branchId)
    const levelOrder: RankLevel[] = ['Toy', 'Writer', 'King', 'Legend']

    // Encontrar el nivel mas alto con lecciones completadas
    let currentLevel: RankLevel = 'Toy'
    let completedInCurrentLevel = 0
    let totalInCurrentLevel = 0

    for (const level of levelOrder) {
      const levelLessons = lessons.filter(l => l.level === level)
      const completedLevelLessons = levelLessons.filter(l =>
        state.completedLessons.includes(l.id)
      )

      if (completedLevelLessons.length === levelLessons.length && levelLessons.length > 0) {
        currentLevel = level
      } else if (completedLevelLessons.length > 0 || levelLessons.length > 0) {
        completedInCurrentLevel = completedLevelLessons.length
        totalInCurrentLevel = levelLessons.length
        break
      }
    }

    const currentIndex = levelOrder.indexOf(currentLevel)
    const nextLevel = currentIndex < levelOrder.length - 1
      ? levelOrder[currentIndex + 1]
      : null

    return {
      current: currentLevel,
      next: nextLevel,
      percent: totalInCurrentLevel > 0
        ? Math.round((completedInCurrentLevel / totalInCurrentLevel) * 100)
        : 0
    }
  }, [branchId, state.completedLessons])

  // Verificar si puede obtener certificado
  const canEarnCertificate = useCallback(
    (level: RankLevel) => {
      if (level === 'Toy') return false

      const lessons = getLessonsByBranch(branchId)
      const levelOrder: RankLevel[] = ['Toy', 'Writer', 'King', 'Legend']
      const levelIndex = levelOrder.indexOf(level)
      const requiredLevels = levelOrder.slice(0, levelIndex + 1)

      const requiredLessons = lessons.filter(l => requiredLevels.includes(l.level))
      const allLessonsCompleted = requiredLessons.every(l =>
        state.completedLessons.includes(l.id)
      )

      // Verificar que el quiz del nivel este aprobado
      const quizPassed = state.passedQuizzes.some(
        q => q.branchId === branchId && (q.level === level || q.level === null)
      )

      return allLessonsCompleted && quizPassed
    },
    [branchId, state.completedLessons, state.passedQuizzes]
  )

  return {
    // Estado
    completedLessons: state.completedLessons,
    completedExercises: state.completedExercises,
    watchedDocumentaries: state.watchedDocumentaries,
    passedQuizzes: state.passedQuizzes,
    certificates: state.certificates,
    totalPoints: state.totalPoints,
    loading: state.loading,

    // Funciones de verificacion
    isLessonCompleted,
    canAccessLesson,
    getMissingPrerequisites,
    exerciseStreak,

    // Acciones
    completeLesson,
    completeExercise,
    markDocumentaryWatched,

    // Progreso calculado
    branchProgress: branchProgress(),
    levelProgress: levelProgress(),

    // Certificados
    earnedCertificates: state.certificates,
    canEarnCertificate
  }
}
