/**
 * STREET MENTOR AI — Personalized Learning Agent
 *
 * A 24/7 AI tutor that analyzes each user's progress across all 6 Hip Hop branches
 * and generates personalized "next step" recommendations. Adapts to learning style,
 * preferred branch, and weak areas to create an adaptive learning path.
 *
 * Integrations: data/curriculum, UserProgress, BranchProgress, LessonProgress
 */

import Anthropic from '@anthropic-ai/sdk'
import { getNextRecommendedLesson } from '@/data/curriculum'
import { serializeContextForClaude } from './core/agent-context'
import { readMemory, writeMemory, logInteraction } from './core/agent-memory'
import type {
  AgentUserContext,
  AgentResponse,
  StreetMentorOutput,
  MentorRecommendation,
  BranchId,
} from './core/agent-types'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

/**
 * Parses Lesson.duration strings like "30 min", "1h", "45 minutos" into numeric minutes.
 */
function parseDurationMinutes(duration: string): number {
  if (!duration) return 15
  const hourMatch = duration.match(/(\d+)\s*h/i)
  const minMatch = duration.match(/(\d+)\s*min/i)
  const hours = hourMatch ? parseInt(hourMatch[1], 10) : 0
  const minutes = minMatch ? parseInt(minMatch[1], 10) : 0
  const total = hours * 60 + minutes
  // Fallback: if pure number string, treat as minutes
  if (total === 0) {
    const num = parseInt(duration, 10)
    return isNaN(num) ? 15 : num
  }
  return total
}

// Cache mentor recommendations for 2h (they don't change rapidly)
const MENTOR_CACHE_TTL_HOURS = 2

// ──────────────────────────────────────────────────────────────
// RECOMMENDATION BUILDER (deterministic, no AI cost)
// ──────────────────────────────────────────────────────────────

interface CurriculumRecommendation {
  branchId: BranchId
  lessonId: string
  lessonTitle: string
  xpReward: number
  level: string
  estimatedMinutes: number
}

/**
 * Finds the best next lesson across all branches using curriculum data.
 * Prioritizes: preferred branch > weak branches > any available lesson
 */
function findNextLessons(
  ctx: AgentUserContext,
  completedLessonIds: string[]
): CurriculumRecommendation[] {
  const candidates: CurriculumRecommendation[] = []

  // Build priority order: preferred branch first, then weak branches, then others
  const allBranches: BranchId[] = ['mcing', 'djing', 'breaking', 'graffiti', 'knowledge', 'production']
  const orderedBranches = [
    ctx.preferredBranch,
    ...ctx.weakBranches,
    ...allBranches.filter(
      (b) => b !== ctx.preferredBranch && !ctx.weakBranches.includes(b)
    ),
  ].filter(Boolean) as BranchId[]

  for (const branchId of orderedBranches) {
    const nextLesson = getNextRecommendedLesson(branchId, completedLessonIds)
    if (nextLesson) {
      candidates.push({
        branchId,
        lessonId: nextLesson.id,
        lessonTitle: nextLesson.title,
        xpReward: nextLesson.xpReward,
        level: nextLesson.level,
        estimatedMinutes: parseDurationMinutes(nextLesson.duration),
      })
    }
    if (candidates.length >= 4) break
  }

  return candidates
}

// ──────────────────────────────────────────────────────────────
// MAIN AGENT FUNCTION
// ──────────────────────────────────────────────────────────────

export async function runStreetMentorAgent(
  ctx: AgentUserContext,
  completedLessonIds: string[],
  userMessage?: string
): Promise<AgentResponse<StreetMentorOutput>> {
  const agentId = 'street-mentor'

  // Check cache (recommendations are stable for 2h)
  if (!userMessage) {
    const cached = await readMemory(ctx.userId, agentId)
    if (cached?.recommendations) {
      return {
        success: true,
        agentId,
        data: cached.recommendations as StreetMentorOutput,
        cached: true,
      }
    }
  }

  // Build curriculum-based recommendations (free, no AI)
  const curriculumRecs = findNextLessons(ctx, completedLessonIds)
  const userCtxStr = serializeContextForClaude(ctx)

  // Build lesson context for Claude
  const lessonsContext = curriculumRecs
    .map(
      (r, i) =>
        `${i + 1}. [${r.branchId}] "${r.lessonTitle}" | ${r.xpReward}XP | ~${r.estimatedMinutes}min | Nivel: ${r.level}`
    )
    .join('\n')

  const systemPrompt = `Eres el Street Mentor AI del Hip Hop Knowledge Hub — el tutor número uno de hip hop del mundo. 
Hablas como un MC veterano que guía a las nuevas generaciones: con respeto, pasión y conocimiento real.

DATOS DEL USUARIO:
${userCtxStr}

PRÓXIMAS LECCIONES DISPONIBLES:
${lessonsContext || 'No hay lecciones pendientes — ¡completó todo!'}

${userMessage ? `PREGUNTA DEL USUARIO: "${userMessage}"` : ''}

Genera recomendaciones personalizadas en JSON (responde SOLO el JSON, sin markdown):
{
  "greeting": "saludo personalizado (max 80 chars, usa el nombre del usuario)",
  "recommendations": [
    {
      "type": "lesson",
      "branchId": "mcing",
      "itemId": "lesson-id-here",
      "title": "título de la lección",
      "reason": "por qué esta lección ahora (max 100 chars)",
      "estimatedXP": 75,
      "estimatedMinutes": 15,
      "priority": "high"
    }
  ],
  "motivationalMessage": "mensaje motivacional auténtico hip hop (max 120 chars)",
  "focusSuggestion": "en qué rama enfocarse esta semana y por qué (max 100 chars)"
}`

  let tokensUsed = 0
  let output: StreetMentorOutput | null = null

  try {
    const response = await client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 512,
      messages: [
        {
          role: 'user',
          content: userMessage ?? 'Dame mis recomendaciones personalizadas.',
        },
      ],
      system: systemPrompt,
    })

    tokensUsed = response.usage.input_tokens + response.usage.output_tokens
    const rawText = response.content[0].type === 'text' ? response.content[0].text : ''

    const jsonMatch = rawText.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0])
      // Enrich recommendations with curriculum data
      output = {
        ...parsed,
        recommendations: (parsed.recommendations ?? []).map(
          (rec: MentorRecommendation, idx: number) => ({
            ...rec,
            branchId: curriculumRecs[idx]?.branchId ?? rec.branchId,
            itemId: curriculumRecs[idx]?.lessonId ?? rec.itemId,
          })
        ),
      }
    }
  } catch (err) {
    console.error('[StreetMentorAgent] Claude error:', err)
    output = getFallbackRecommendations(ctx, curriculumRecs)
  }

  if (!output) {
    output = getFallbackRecommendations(ctx, curriculumRecs)
  }

  // Cache the result (2h TTL)
  if (!userMessage) {
    await writeMemory(ctx.userId, agentId, { recommendations: output })
  }

  await logInteraction(
    ctx.userId,
    agentId,
    userMessage ?? 'auto-recommendations',
    JSON.stringify(output),
    tokensUsed
  )

  return {
    success: true,
    agentId,
    data: output,
    tokensUsed,
    cached: false,
  }
}

// ──────────────────────────────────────────────────────────────
// FALLBACK RECOMMENDATIONS (when Claude is unavailable)
// ──────────────────────────────────────────────────────────────

function getFallbackRecommendations(
  ctx: AgentUserContext,
  curriculumRecs: CurriculumRecommendation[]
): StreetMentorOutput {
  const greetings: Record<string, string> = {
    Toy: `¡Bienvenido al juego, ${ctx.userName}! El camino empieza ahora.`,
    Writer: `${ctx.userName}, ya tienes credibilidad. Hora de subir de nivel.`,
    King: `King ${ctx.userName} — tu conocimiento ya es real. Sigue construyendo.`,
    Legend: `${ctx.userName}, eres una leyenda. Tu misión ahora: inspirar a otros.`,
  }

  const recommendations: MentorRecommendation[] = curriculumRecs.slice(0, 3).map((rec, idx) => ({
    type: 'lesson' as const,
    branchId: rec.branchId,
    itemId: rec.lessonId,
    title: rec.lessonTitle,
    reason: `Siguiente paso natural en ${rec.branchId} — ${rec.xpReward}XP te esperan`,
    estimatedXP: rec.xpReward,
    estimatedMinutes: rec.estimatedMinutes,
    priority: (idx === 0 ? 'high' : idx === 1 ? 'medium' : 'low') as 'high' | 'medium' | 'low',
  }))

  return {
    greeting: greetings[ctx.currentLevel] ?? `¡Qué hay, ${ctx.userName}!`,
    recommendations,
    motivationalMessage: 'El hip hop no se aprende en un día. Cada lección es un bar más en tu historia.',
    focusSuggestion: ctx.preferredBranch
      ? `Dominas ${ctx.preferredBranch} — enfócate ahí esta semana para completar la rama.`
      : 'Empieza por Knowledge — es la base de todo el hip hop.',
  }
}
