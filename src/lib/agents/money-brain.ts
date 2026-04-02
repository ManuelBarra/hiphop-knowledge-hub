/**
 * MONEY BRAIN AI — Monetization Agent
 *
 * The most revenue-critical agent. Detects the perfect moment to present
 * a premium offer to each user based on their XP milestones, level-ups,
 * quiz performance, and streak patterns.
 *
 * Integrations: UserProgress, QuizAttempt, BranchProgress, Stripe products
 */

import Anthropic from '@anthropic-ai/sdk'
import { serializeContextForClaude } from './core/agent-context'
import { readMemory, writeMemory, logInteraction, recordOffer } from './core/agent-memory'
import type { AgentUserContext, MoneyBrainOffer, AgentResponse } from './core/agent-types'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

// ──────────────────────────────────────────────────────────────
// TRIGGER RULES (deterministic, before calling Claude)
// ──────────────────────────────────────────────────────────────

interface TriggerResult {
  shouldTrigger: boolean
  reason: string
  urgency: 'low' | 'medium' | 'high'
  suggestedOfferType: MoneyBrainOffer['offerType']
}

function evaluateTriggers(ctx: AgentUserContext): TriggerResult {
  // Rule 1: Already premium — NEVER offer
  if (ctx.isPremium) {
    return { shouldTrigger: false, reason: 'user_already_premium', urgency: 'low', suggestedOfferType: undefined }
  }

  // Rule 2: Level-up to Writer+ (high urgency)
  if (ctx.currentLevel === 'Writer' && ctx.xpToNextLevel < 300) {
    return {
      shouldTrigger: true,
      reason: 'close_to_king',
      urgency: 'high',
      suggestedOfferType: 'course_premium',
    }
  }

  // Rule 3: King or Legend level — offer mentoria / community
  if (ctx.currentLevel === 'King' || ctx.currentLevel === 'Legend') {
    return {
      shouldTrigger: true,
      reason: 'high_level_user',
      urgency: 'medium',
      suggestedOfferType: 'mentoria',
    }
  }

  // Rule 4: Long streak (7+ days) — show value of streak protection
  if (ctx.currentStreak >= 7) {
    return {
      shouldTrigger: true,
      reason: 'long_streak',
      urgency: 'medium',
      suggestedOfferType: 'course_premium',
    }
  }

  // Rule 5: Strong in preferred branch + no certificate — offer certificate
  if (ctx.strongBranches.length > 0 && !ctx.hasCompletedAnyCertificate) {
    return {
      shouldTrigger: true,
      reason: 'ready_for_certificate',
      urgency: 'medium',
      suggestedOfferType: 'certificate',
    }
  }

  // Rule 6: Good quiz performance (3+ quizzes > 80%) — ready for premium
  const highScoringQuizzes = ctx.recentQuizScores.filter((q) => q.percentage >= 80)
  if (highScoringQuizzes.length >= 3) {
    return {
      shouldTrigger: true,
      reason: 'high_quiz_performance',
      urgency: 'low',
      suggestedOfferType: 'course_premium',
    }
  }

  // Rule 7: 5+ completed lessons as Toy — show what's locked
  if (ctx.completedLessonsCount >= 5 && ctx.currentLevel === 'Toy') {
    return {
      shouldTrigger: true,
      reason: 'toy_with_lessons',
      urgency: 'low',
      suggestedOfferType: 'course_premium',
    }
  }

  return { shouldTrigger: false, reason: 'no_trigger_matched', urgency: 'low', suggestedOfferType: undefined }
}

// ──────────────────────────────────────────────────────────────
// MAIN AGENT FUNCTION
// ──────────────────────────────────────────────────────────────

export async function runMoneyBrainAgent(
  ctx: AgentUserContext
): Promise<AgentResponse<MoneyBrainOffer>> {
  const agentId = 'money-brain'

  // 1. Check if already shown an offer today (memory guard)
  const memory = await readMemory(ctx.userId, agentId)
  if (memory?.offeredToday) {
    return {
      success: true,
      agentId,
      data: { shouldOffer: false },
      cached: true,
    }
  }

  // 2. Evaluate deterministic triggers first (no Claude needed for no-offer cases)
  const trigger = evaluateTriggers(ctx)
  if (!trigger.shouldTrigger) {
    return {
      success: true,
      agentId,
      data: { shouldOffer: false, triggerReason: trigger.reason },
      cached: false,
    }
  }

  // 3. Call Claude claude-haiku-3 to generate a personalized offer message
  const userContext = serializeContextForClaude(ctx)

  const systemPrompt = `Eres el Money Brain AI del Hip Hop Knowledge Hub, una academia digital de cultura hip hop.
Tu función es generar mensajes de venta personalizados que conviertan usuarios gratuitos en premium.

CONTEXTO DEL USUARIO:
${userContext}

RAZÓN DEL TRIGGER: ${trigger.reason}
TIPO DE OFERTA: ${trigger.suggestedOfferType}
URGENCIA: ${trigger.urgency}

Genera un mensaje de oferta en español que:
- Sea auténtico y culturalmente relevante al hip hop
- Use el nivel y progreso real del usuario
- Sea corto (max 2 líneas), directo y con energía
- NO sea genérico ni corporativo
- Use tutearse con el usuario

Responde SOLO con un JSON válido con esta estructura exacta:
{
  "headline": "frase gancho corta (max 60 chars)",
  "message": "texto personalizado del pitch (max 180 chars)",
  "cta": "texto del botón (max 30 chars)"
}`

  let tokensUsed = 0
  let claudeOutput: { headline: string; message: string; cta: string } | null = null

  try {
    const response = await client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 256,
      messages: [
        {
          role: 'user',
          content: `Genera la oferta para este usuario con trigger "${trigger.reason}".`,
        },
      ],
      system: systemPrompt,
    })

    tokensUsed = response.usage.input_tokens + response.usage.output_tokens

    const rawText = response.content[0].type === 'text' ? response.content[0].text : ''
    // Parse JSON from Claude response (strip markdown code fences if present)
    const jsonMatch = rawText.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      claudeOutput = JSON.parse(jsonMatch[0])
    }
  } catch (err) {
    console.error('[MoneyBrainAgent] Claude API error:', err)
    // Fallback to static message if Claude fails
    claudeOutput = getFallbackMessage(trigger.reason, ctx)
  }

  if (!claudeOutput) {
    claudeOutput = getFallbackMessage(trigger.reason, ctx)
  }

  // 4. Build the final offer
  const offer: MoneyBrainOffer = {
    shouldOffer: true,
    offerType: trigger.suggestedOfferType,
    headline: claudeOutput.headline,
    message: claudeOutput.message,
    cta: claudeOutput.cta,
    urgency: trigger.urgency,
    triggerReason: trigger.reason,
  }

  // 5. Store in memory (don't show another offer today)
  await writeMemory(ctx.userId, agentId, { offeredToday: true, lastTrigger: trigger.reason })

  // 6. Record offer in DB for admin analytics
  const offerId = await recordOffer(ctx.userId, agentId, trigger.suggestedOfferType ?? 'course_premium', claudeOutput.message)

  // 7. Log the interaction
  await logInteraction(
    ctx.userId,
    agentId,
    `trigger:${trigger.reason}`,
    JSON.stringify(offer),
    tokensUsed
  )

  return {
    success: true,
    agentId,
    data: { ...offer, offerId } as MoneyBrainOffer & { offerId: string },
    tokensUsed,
    cached: false,
  }
}

// ──────────────────────────────────────────────────────────────
// FALLBACK MESSAGES (when Claude is unavailable)
// ──────────────────────────────────────────────────────────────

function getFallbackMessage(
  reason: string,
  ctx: AgentUserContext
): { headline: string; message: string; cta: string } {
  const level = ctx.currentLevel
  const branch = ctx.preferredBranch ?? 'hip hop'

  const fallbacks: Record<string, { headline: string; message: string; cta: string }> = {
    long_streak: {
      headline: `${ctx.currentStreak} días sin parar 🔥`,
      message: `Tu racha es real. El contenido premium lleva tu ${branch} al siguiente nivel.`,
      cta: 'Ver Plan Premium',
    },
    high_level_user: {
      headline: `Nivel ${level} 👑 — es hora de más`,
      message: 'Los Kings acceden a rutas de aprendizaje avanzadas y mentoría directa.',
      cta: 'Subir de nivel',
    },
    ready_for_certificate: {
      headline: '¡Tu certificado te espera!',
      message: `Dominas ${ctx.strongBranches[0]}. Obtén tu certificado oficial y súbelo al perfil.`,
      cta: 'Obtener certificado',
    },
    default: {
      headline: 'Desbloquea todo el potencial',
      message: 'Accede a rutas premium, mentoría y certificados oficiales de hip hop.',
      cta: 'Ver planes',
    },
  }

  return fallbacks[reason] ?? fallbacks.default
}
