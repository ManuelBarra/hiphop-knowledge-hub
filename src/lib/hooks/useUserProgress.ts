'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { calculateRank, calculateProgress } from '@/types/ranks'

interface BranchProgress {
  id: string
  branchId: string
  points: number
}

interface UserProgress {
  id: string
  userId: string
  totalPoints: number
  currentStreak: number
  lastActivity: string
  branches: BranchProgress[]
}

export function useUserProgress() {
  const { data: session, status } = useSession()
  const [progress, setProgress] = useState<UserProgress | null>(null)
  const [isPremium, setIsPremium] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProgress = useCallback(async () => {
    if (status !== 'authenticated') {
      setIsLoading(false)
      return
    }

    try {
      setIsLoading(true)
      const response = await fetch('/api/user/progress')
      if (!response.ok) throw new Error('Error al cargar progreso')
      const data = await response.json()
      setProgress(data.progress || data)
      setIsPremium(data.isPremium ?? false)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setIsLoading(false)
    }
  }, [status])

  useEffect(() => {
    fetchProgress()
  }, [fetchProgress])

  // Recargar cuando useCurriculumProgress notifique XP ganado
  useEffect(() => {
    window.addEventListener('progress-updated', fetchProgress)
    return () => window.removeEventListener('progress-updated', fetchProgress)
  }, [fetchProgress])

  const addXP = useCallback(
    async (branchId: string, points: number) => {
      if (!session) return null

      try {
        const response = await fetch('/api/user/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ branchId, points }),
        })

        if (!response.ok) throw new Error('Error al actualizar progreso')

        const updatedProgress = await response.json()
        setProgress(updatedProgress)
        return updatedProgress
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido')
        return null
      }
    },
    [session]
  )

  // Datos calculados
  const totalPoints = progress?.totalPoints ?? 0
  const currentRank = calculateRank(totalPoints)
  const progressInfo = calculateProgress(totalPoints)

  const getBranchPoints = (branchId: string) => {
    return progress?.branches?.find((b) => b.branchId === branchId)?.points ?? 0
  }

  return {
    progress,
    isPremium,
    isLoading,
    error,
    isAuthenticated: status === 'authenticated',
    totalPoints,
    currentRank,
    progressInfo,
    currentStreak: progress?.currentStreak ?? 0,
    getBranchPoints,
    addXP,
    refetch: fetchProgress,
  }
}
