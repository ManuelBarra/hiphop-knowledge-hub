/**
 * Agent Gateway — Unified API route for all AI agents.
 * POST /api/agents/[agentId]
 *
 * Validates auth, builds user context, dispatches to the correct agent,
 * and returns a standardized AgentResponse.
 */

import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimit } from '@/lib/rate-limit'
import { buildAgentContext } from '@/lib/agents/core/agent-context'
import { runMoneyBrainAgent } from '@/lib/agents/money-brain'
import { runStreetMentorAgent } from '@/lib/agents/street-mentor'
import { respondToOffer } from '@/lib/agents/core/agent-memory'
import type { AgentId } from '@/lib/agents/core/agent-types'

const VALID_AGENTS: AgentId[] = [
  'money-brain',
  'street-mentor',
  'graffiti-ai',
  'growth-ai',
  'seo-content',
  'qa-boss',
]

// Max agent calls per user per day (20 calls / 24h)
const agentRateLimiter = rateLimit({ interval: 24 * 60 * 60 * 1000, limit: 20 })

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ agentId: string }> }
) {
  try {
    // 1. Auth
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Autenticación requerida', code: 'UNAUTHORIZED' },
        { status: 401 }
      )
    }

    const { agentId } = await params
    const userId = session.user.id

    // 2. Validate agentId
    if (!VALID_AGENTS.includes(agentId as AgentId)) {
      return NextResponse.json(
        { error: `Agente desconocido: ${agentId}`, code: 'UNKNOWN_AGENT' },
        { status: 400 }
      )
    }

    // 3. Rate limiting (reuse existing rate-limit infrastructure)
    const rateLimitKey = `agent:${userId}:daily`
    const rlResult = await agentRateLimiter.check(rateLimitKey)
    if (!rlResult.success) {
      return NextResponse.json(
        { error: 'Límite de consultas diarias alcanzado. Vuelve mañana.', code: 'RATE_LIMITED' },
        { status: 429 }
      )
    }

    // 4. Parse request body
    const body = await request.json().catch(() => ({}))
    const { userMessage, triggerEvent, metadata } = body as {
      userMessage?: string
      triggerEvent?: string
      metadata?: Record<string, unknown>
    }

    // 5. Build agent context (shared by all agents)
    const ctx = await buildAgentContext(userId)

    // 6. Dispatch to the correct agent
    switch (agentId as AgentId) {
      case 'money-brain': {
        const result = await runMoneyBrainAgent(ctx)
        return NextResponse.json(result)
      }

      case 'street-mentor': {
        // Also fetch completed lesson IDs for curriculum matching
        const progressData = await prisma.userProgress.findUnique({
          where: { userId },
          include: { lessonProgress: { select: { lessonId: true } } },
        })
        const completedLessonIds = progressData?.lessonProgress.map((lp) => lp.lessonId) ?? []
        const result = await runStreetMentorAgent(ctx, completedLessonIds, userMessage)
        return NextResponse.json(result)
      }

      case 'graffiti-ai': {
        // Phase 2 — placeholder
        return NextResponse.json({
          success: true,
          agentId: 'graffiti-ai',
          data: {
            challenge: {
              title: 'Reto Semanal: Tu Tag en Wildstyle',
              description: 'Plasma tu tag en el estilo más complejo del graffiti. ¡Demuestra que has evolucionado de Toy a Writer!',
              xpReward: 50,
              deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
            },
          },
          cached: false,
        })
      }

      case 'growth-ai': {
        // Phase 2 — placeholder
        return NextResponse.json({
          success: true,
          agentId: 'growth-ai',
          data: {
            viralChallenge: {
              type: 'freestyle',
              title: '60 Segundos de Freestyle',
              hashtag: '#HHKH60Segundos',
              xpBonus: 100,
            },
          },
          cached: false,
        })
      }

      default:
        return NextResponse.json(
          { error: `Agente "${agentId}" no implementado aún`, code: 'NOT_IMPLEMENTED' },
          { status: 501 }
        )
    }
  } catch (error) {
    console.error('[AgentGateway] Error:', error)
    return NextResponse.json(
      { error: 'Error interno del agente. Intenta de nuevo.', code: 'AGENT_ERROR' },
      { status: 500 }
    )
  }
}

/**
 * PATCH /api/agents/[agentId]
 * Used to respond to offers (accepted / dismissed)
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ agentId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { offerId, action } = body as { offerId: string; action: 'accepted' | 'dismissed' }

    if (!offerId || !['accepted', 'dismissed'].includes(action)) {
      return NextResponse.json({ error: 'offerId y action requeridos' }, { status: 400 })
    }

    await respondToOffer(offerId, action)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[AgentGateway PATCH] Error:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
