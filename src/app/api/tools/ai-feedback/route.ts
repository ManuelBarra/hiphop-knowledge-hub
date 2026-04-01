import { NextRequest } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimit } from '@/lib/rate-limit'
import type { AnalysisOutput } from '@/lib/bar-analyzer/types'

const limiter = rateLimit({ interval: 60 * 60 * 1000, limit: 10 }) // 10/hora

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

  return `Eres un experto en lírica hip hop en español con profundo conocimiento de la cultura, técnica y tradición del rap latinoamericano (desde Canserbero, Nach, Porta, hasta el rap chicano y español contemporáneo).

Analiza las siguientes barras de rap en español y proporciona feedback técnico y constructivo. Responde SIEMPRE en español.

═══ TEXTO A ANALIZAR ═══
${text}

═══ ANÁLISIS TÉCNICO PREVIO ═══
${totalBars}
${syllableInfo}
${schemeInfo}
${rhymeInfo}
${clusterSummary ? `Grupos de rima:\n${clusterSummary}` : ''}

═══ INSTRUCCIONES ═══
Proporciona un análisis estructurado con estas secciones EXACTAS (usa los títulos con ##):

## Puntuación: X/10
Una sola línea con la puntuación global y una frase corta de valoración.

## Rimas
Analiza la calidad de las rimas (consonante, asonante, interna). Comenta el esquema y la densidad. Sé específico con ejemplos del texto.

## Flow y Métrica
Evalúa la distribución silábica, la regularidad métrica, y cómo las sílabas apoyan el ritmo. Menciona versos que destacan o fallan.

## Recursos Literarios
Identifica metáforas, aliteraciones, doble sentido, juegos de palabras, imágenes poéticas. Cita ejemplos concretos del texto.

## Sugerencias de Mejora
3-4 sugerencias concretas y accionables. Para cada una, muestra el verso original y cómo podría mejorarse. Sé directo y útil.

## Estilo
En 2-3 líneas, describe el estilo, la voz y a qué corriente o MCs se asemeja este texto.

Mantén el tono de un mentor experimentado: honesto, técnico, pero motivador. No seas condescendiente. El objetivo es que el MC mejore.`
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

  // Premium check
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { isPremium: true },
  })

  if (!user?.isPremium) {
    return new Response(JSON.stringify({ error: 'Función exclusiva para usuarios premium' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  // Rate limit
  const rl = await limiter.check(`ai-feedback:${session.user.id}`)
  if (!rl.success) {
    return new Response(
      JSON.stringify({ error: `Límite alcanzado. Puedes hacer ${rl.limit} análisis por hora. Reinicia en ${Math.ceil((rl.reset - Date.now()) / 60000)} min.` }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'X-RateLimit-Limit': String(rl.limit),
          'X-RateLimit-Remaining': String(rl.remaining),
          'X-RateLimit-Reset': String(rl.reset),
        },
      }
    )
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

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const anthropicStream = client.messages.stream({
          model: 'claude-opus-4-6',
          max_tokens: 1500,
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

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-cache',
    },
  })
}
