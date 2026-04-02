'use client'

/**
 * useAgent — React hook for consuming AI agents from the frontend.
 * Provides typed methods for Money Brain and Street Mentor agents
 * with built-in loading states, error handling, and offer management.
 */

import { useState, useCallback, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import type { MoneyBrainOffer, StreetMentorOutput } from '@/lib/agents/core/agent-types'

// ──────────────────────────────────────────────────────────────
// MONEY BRAIN HOOK
// ──────────────────────────────────────────────────────────────

interface UseMoneyBrainReturn {
  offer: (MoneyBrainOffer & { offerId?: string }) | null
  isLoading: boolean
  error: string | null
  checkForOffer: (triggerEvent?: string) => Promise<void>
  dismissOffer: () => Promise<void>
  acceptOffer: () => Promise<void>
}

export function useMoneyBrain(): UseMoneyBrainReturn {
  const { status } = useSession()
  const [offer, setOffer] = useState<(MoneyBrainOffer & { offerId?: string }) | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const checkForOffer = useCallback(
    async (triggerEvent?: string) => {
      if (status !== 'authenticated') return

      setIsLoading(true)
      setError(null)

      try {
        const res = await fetch('/api/agents/money-brain', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ triggerEvent }),
        })

        if (!res.ok) throw new Error('Error al contactar Money Brain')

        const result = await res.json()
        if (result.success && result.data?.shouldOffer) {
          setOffer(result.data)
        } else {
          setOffer(null)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido')
      } finally {
        setIsLoading(false)
      }
    },
    [status]
  )

  const respondToOffer = useCallback(
    async (action: 'accepted' | 'dismissed') => {
      if (!offer?.offerId) {
        setOffer(null)
        return
      }

      try {
        await fetch('/api/agents/money-brain', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ offerId: offer.offerId, action }),
        })
      } catch (err) {
        console.error('[MoneyBrain] Failed to record offer response:', err)
      } finally {
        setOffer(null)
      }
    },
    [offer]
  )

  const dismissOffer = useCallback(() => respondToOffer('dismissed'), [respondToOffer])
  const acceptOffer = useCallback(() => respondToOffer('accepted'), [respondToOffer])

  return { offer, isLoading, error, checkForOffer, dismissOffer, acceptOffer }
}

// ──────────────────────────────────────────────────────────────
// STREET MENTOR HOOK
// ──────────────────────────────────────────────────────────────

interface UseStreetMentorReturn {
  recommendations: StreetMentorOutput | null
  isLoading: boolean
  error: string | null
  fetchRecommendations: (userMessage?: string) => Promise<void>
  refetch: () => Promise<void>
}

export function useStreetMentor(autoFetch = true): UseStreetMentorReturn {
  const { status } = useSession()
  const [recommendations, setRecommendations] = useState<StreetMentorOutput | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchRecommendations = useCallback(
    async (userMessage?: string) => {
      if (status !== 'authenticated') return

      setIsLoading(true)
      setError(null)

      try {
        const res = await fetch('/api/agents/street-mentor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userMessage }),
        })

        if (!res.ok) throw new Error('Error al contactar Street Mentor')

        const result = await res.json()
        if (result.success) {
          setRecommendations(result.data)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido')
      } finally {
        setIsLoading(false)
      }
    },
    [status]
  )

  useEffect(() => {
    if (autoFetch && status === 'authenticated') {
      fetchRecommendations()
    }
  }, [autoFetch, status, fetchRecommendations])

  return {
    recommendations,
    isLoading,
    error,
    fetchRecommendations,
    refetch: fetchRecommendations,
  }
}
