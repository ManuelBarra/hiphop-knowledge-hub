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
  const rhymeInfo = `${rhymingLines} de ${nonEmptyLines.length} versos tienen rima de fin (${rhymePct}%)`

  const { rapMetrics } = analysis

  const flowLabel: Record<string, string> = {
    lento: 'Lento — boom bap pausado (<9 síl/verso)',
    medio: 'Medio — trap/boom bap estándar (9-12 síl)',
    rápido: 'Rápido — técnico (13-15 síl)',
    dobles: 'Dobles — flow técnico extremo (>15 síl)',
  }

  const rapMetricsBlock = `
Densidad de rimas: ${rapMetrics.rhymeDensity}% de versos con rima (fin + interna)
Consistencia de flow: ${rapMetrics.flowConsistency}/100 (100 = todos los versos tienen el mismo nº de sílabas)
Rimas multisílabas detectadas: ${rapMetrics.multiSyllableCount}
Rimas internas detectadas: ${rapMetrics.internalRhymeCount}
Feeling de beat sugerido: ${flowLabel[rapMetrics.suggestedFlow] ?? rapMetrics.suggestedFlow}`

  const clusterSummary = analysis.clusters.map((c) =>
    `  - Grupo "${c.label}": ${c.lineIndices.length} versos`
  ).join('\n')

  // Build per-verse syllable breakdown with internal rhyme info
  const versesWithSyllables = nonEmptyLines.map((line, idx) => {
    const internalTag = line.internalRhymes.length > 0
      ? ` [RI: ${line.internalRhymes.map((r) => `${r.wordA}↔${r.wordB}${r.isMulti ? '⟨multi⟩' : ''}`).join(', ')}]`
      : ''
    const multiTag = (line.clusterId && analysis.clusters.some((c) => c.id === line.clusterId))
      ? ''
      : ''
    return `${idx + 1}. (${line.metricSyllables}sil${line.rhymeLabel ? ` [${line.rhymeLabel}]` : ''}${internalTag}) "${line.text}"${multiTag}`
  }).join('\n')

  return `Eres un MENTOR DE RAP EXPERTO: MC veterano, ghostwriter, productor y profesor de lírica hip hop en español. Tienes profundo conocimiento de:
- Técnica: flows, esquemas de rima, multisílabas, punches, dobles, encabalgamientos
- Tradición: Canserbero, Nach, Porta, Kase.O, Lírico, Violadores del Verso, BDM, FMS, Arkano, Myk Freecz, Santa RM, BNET, Zpu, Zu, Aczino
- Cultura: boom bap, trap, freestyle, battle rap, conscious rap, nueva escuela española/latinoamericana

Analizas barras de rap en español. Responde SIEMPRE en español. Sé CONCRETO: cita versos por número.

═══ TEXTO A ANALIZAR ═══
${text}

═══ ANÁLISIS TÉCNICO (motor JS) ═══
Formato: N. (sílabas [RimaFin] [RI: rima_interna wordA↔wordB ⟨multi⟩=multisílaba]) "verso"
${versesWithSyllables}

═══ MÉTRICAS GLOBALES ═══
${totalBars}
${syllableInfo}
${schemeInfo}
${rhymeInfo}
${rapMetricsBlock}
${clusterSummary ? `Grupos de rima fin:\n${clusterSummary}` : ''}

═══ INSTRUCCIONES ═══
Proporciona un análisis con estas secciones EXACTAS (usa los títulos con ##):

## Puntuación: X/10
Una sola línea con la puntuación y una frase directa de valoración. Sin condescendencia.

## Correcciones Métricas
Revisa el conteo de sílabas verso a verso. Señala discrepancias: slang, anglicismos, contracciones urbanas, elisiones propias del rap que el motor puede haber procesado mal. Si todo está bien, dilo en una línea. Cita versos por número.

## Rimas
Analiza calidad de rimas (consonante, asonante, interna, multisílaba). Comenta el esquema y la densidad. Destaca si hay rimas internas o multisílabas bien ejecutadas. Sé específico con ejemplos del texto. Identifica rimas débiles o forzadas.

## Flow y Métrica
Evalúa la distribución silábica verso a verso. Según las ${rapMetrics.suggestedFlow === 'dobles' ? 'dobles detectadas' : `${analysis.avgSyllables.toFixed(1)} sílabas de media`}, ¿el MC mantiene el flow o lo rompe? Cita por número los versos más logrados rítmicamente y los que desequilibran. La consistencia de flow es ${rapMetrics.flowConsistency}/100: comenta qué significa para este texto.

## Punch Lines y Punch
Identifica los 2-3 versos con mayor impacto (image punch, concepto, golpe final de estrofa, remate). Explica POR QUÉ funcionan como punch: imagen, sorpresa, doble sentido, remate de rima. Si no hay punches claros, dilo y sugiere cómo añadirlos.

## Recursos Literarios
Identifica metáforas, aliteraciones, doble sentido, juegos de palabras, imágenes poéticas. Cita ejemplos concretos. Evalúa si el lenguaje es fresco o clichés del género.

## Sugerencias de Mejora
Elige los 2 versos MÁS DÉBILES y reescríbelos. Para cada uno:
  - **Antes:** verso original
  - **Después:** tu reescritura mejorada
  - **Por qué:** métrica, rima, imagen, punch (máx 2 líneas)
Añade 1 sugerencia general sobre el esquema de rima o el flow.

## Estilo y Referentes
En 2-3 líneas: describe el estilo, la voz y corriente del texto. Compara con MCs específicos (por ejemplo: "el esquema AABB y el tono introspectivo recuerdan a Canserbero en 'Cálico'; los dobles del verso 5 tienen feeling de Kase.O"). Sé concreto y honesto.`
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
