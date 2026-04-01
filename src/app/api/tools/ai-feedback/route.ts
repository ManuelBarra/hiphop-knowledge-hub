import { NextRequest } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimiters } from '@/lib/rate-limit'
import type { AnalysisOutput } from '@/lib/bar-analyzer/types'

const premiumLimiter = rateLimiters.aiFeedbackFree // reuse same factory; premium won't hit this

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

function buildPrompt(text: string, analysis: AnalysisOutput): string {
  const nonEmptyLines = analysis.lines.filter((l) => !l.isEmpty)
  const rhymingLines = nonEmptyLines.filter((l) => l.rhymeLabel !== null).length
  const rhymePct = nonEmptyLines.length > 0
    ? Math.round((rhymingLines / nonEmptyLines.length) * 100)
    : 0

  const schemeInfo = analysis.scheme ? `Esquema detectado: ${analysis.scheme}` : 'Sin esquema definido'
  const syllableInfo = `Promedio de sílabas por verso: ${analysis.avgSyllables.toFixed(1)}`
  const totalBars = `Total de versos no vacíos: ${nonEmptyLines.length}`
  const rhymeInfo = `${rhymingLines} de ${nonEmptyLines.length} versos riman (${rhymePct}%)`

  const clusterSummary = analysis.clusters.map((c) =>
    `  - Grupo "${c.label}": ${c.lineIndices.length} versos`
  ).join('\n')

  // Build per-verse syllable breakdown (numbered, non-empty lines only)
  const versesWithSyllables = nonEmptyLines.map((line, idx) => {
    return `${idx + 1}. (${line.metricSyllables}) "${line.text}"`
  }).join('\n')

  return `Eres un experto en lírica hip hop en español con profundo conocimiento de la cultura, técnica y tradición del rap latinoamericano (desde Canserbero, Nach, Porta, hasta el rap chicano y español contemporáneo).

Analiza las siguientes barras de rap en español y proporciona feedback técnico y constructivo. Responde SIEMPRE en español.

═══ TEXTO A ANALIZAR ═══
${text}

═══ VERSOS CON SÍLABAS (motor JS) ═══
Formato: N. (sílabas) "verso"
${versesWithSyllables}

═══ MÉTRICAS GLOBALES ═══
${totalBars}
${syllableInfo}
${schemeInfo}
${rhymeInfo}
${clusterSummary ? `Grupos de rima:\n${clusterSummary}` : ''}

═══ INSTRUCCIONES ═══
Proporciona un análisis estructurado con estas secciones EXACTAS (usa los títulos con ##):

## Correcciones Métricas
Revisa el conteo de sílabas verso a verso que aparece en "VERSOS CON SÍLABAS". Señala cualquier discrepancia entre el conteo del motor y la métrica real (por ejemplo, slang, anglicismos, contracciones urbanas o sinalefas que el motor pudo haber procesado incorrectamente). Si todo es correcto, dilo brevemente. Cita los versos por número.

## Puntuación: X/10
Una sola línea con la puntuación global y una frase corta de valoración.

## Rimas
Analiza la calidad de las rimas (consonante, asonante, interna). Comenta el esquema y la densidad. Sé específico con ejemplos del texto.

## Flow y Métrica
Evalúa la distribución silábica verso a verso. Cita por número (ej: "verso 3") cuáles destacan por su ritmo y cuáles lo rompen o desequilibran. Sugiere si hay versos que necesitan una sílaba más o menos.

## Recursos Literarios
Identifica metáforas, aliteraciones, doble sentido, juegos de palabras, imágenes poéticas. Cita ejemplos concretos del texto.

## Sugerencias de Mejora
Elige los 2 barras MÁS DÉBILES y reescríbelos completamente. Para cada uno, muestra:
  - **Antes:** verso original
  - **Después:** tu reescritura mejorada
  - **Por qué:** explicación breve del cambio (métrica, rima, imagen, punch)
Luego añade 2 sugerencias generales adicionales.

## Estilo
En 2-3 líneas, describe el estilo, la voz y a qué corriente o MCs se asemeja este texto.

Mantén el tono de un mentor experimentado: honesto, técnico, pero motivador. No seas condescendiente. El objetivo es que el MC mejore.`
}

// GET: returns remaining uses for current user (null = unlimited/premium)
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return Response.json({ error: 'No autenticado' }, { status: 401 })
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { isPremium: true },
  })

  if (user?.isPremium) {
    return Response.json({ remaining: null, limit: null, isPremium: true })
  }

  // Peek current bucket without consuming a token
  // We do a dry-check by looking directly at the DB record
  const bucketId = `ai-feedback-free:${session.user.id}`
  const FREE_LIMIT = 3
  const FREE_INTERVAL = 24 * 60 * 60 * 1000

  try {
    const bucket = await prisma.rateLimit.findUnique({ where: { id: bucketId } })

    if (!bucket) {
      return Response.json({ remaining: FREE_LIMIT, limit: FREE_LIMIT, isPremium: false })
    }

    const nowMs = Date.now()
    const timePassed = nowMs - bucket.lastRefill.getTime()
    const tokensToAdd = Math.floor((timePassed / FREE_INTERVAL) * FREE_LIMIT)
    const currentTokens = tokensToAdd > 0 ? Math.min(FREE_LIMIT, bucket.tokens + tokensToAdd) : bucket.tokens

    return Response.json({ remaining: currentTokens, limit: FREE_LIMIT, isPremium: false })
  } catch {
    return Response.json({ remaining: FREE_LIMIT, limit: FREE_LIMIT, isPremium: false })
  }
}

export async function POST(request: NextRequest) {
  // Auth check
  const session = await auth()
  if (!session?.user?.id) {
    return new Response(JSON.stringify({ error: 'No autenticado' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  // Fetch user premium status
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { isPremium: true },
  })

  // Rate limit free users (3/day); premium users are unrestricted
  let remaining: number | null = null
  if (!user?.isPremium) {
    const rl = await rateLimiters.aiFeedbackFree.check(`ai-feedback-free:${session.user.id}`)
    if (!rl.success) {
      const resetIn = Math.ceil((rl.reset - Date.now()) / 3600000)
      return new Response(
        JSON.stringify({
          error: `Has usado tus 3 análisis gratuitos de hoy. Vuelve en ~${resetIn}h o mejora a Premium.`,
          code: 'DAILY_LIMIT_REACHED',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'X-RateLimit-Limit': String(rl.limit),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': String(rl.reset),
          },
        }
      )
    }
    remaining = rl.remaining
  }

  // Parse body
  let text: string
  let analysis: AnalysisOutput
  try {
    const body = await request.json()
    text = body.text
    analysis = body.analysis
    if (!text?.trim() || !analysis) {
      return new Response(JSON.stringify({ error: 'Texto y análisis requeridos' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }
  } catch {
    return new Response(JSON.stringify({ error: 'Cuerpo inválido' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  // Stream response from Claude
  const encoder = new TextEncoder()

  const responseHeaders: Record<string, string> = {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-cache',
  }
  if (remaining !== null) {
    responseHeaders['X-RateLimit-Remaining'] = String(remaining)
  }

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const anthropicStream = client.messages.stream({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 2000,
          messages: [
            {
              role: 'user',
              content: buildPrompt(text, analysis),
            },
          ],
        })

        for await (const event of anthropicStream) {
          if (
            event.type === 'content_block_delta' &&
            event.delta.type === 'text_delta'
          ) {
            controller.enqueue(encoder.encode(event.delta.text))
          }
        }

        controller.close()
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error del servidor'
        controller.enqueue(encoder.encode(`\n\nError: ${msg}`))
        controller.close()
      }
    },
  })

  return new Response(stream, { headers: responseHeaders })
}
