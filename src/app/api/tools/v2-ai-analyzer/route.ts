import { NextRequest } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimiters } from '@/lib/rate-limit'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const SYSTEM_PROMPT = `Eres un MENTOR DE RAP EXPERTO y LINGÜISTA COMPUTACIONAL especialista en música urbana (Hip Hop, Trap, Boom Bap).
Tu tarea es decodificar y analizar un texto de rap en español usando un formato JSON riguroso.
DEBES analizar fonéticamente, métricamente y semánticamente el texto.

REGLAS PARA EL JSON:
1. "lines": Analiza cada verso línea por línea. Las líneas vacías deben saltarse.
2. "parts": Desglosa el texto original del verso en fragmentos secuenciales ("parts"). La unión de todos los fragmentos en una línea debe reproducir EXACTAMENTE el texto original (incluyendo espacios).
3. "clusterId": Si un fragmento es una palabra (o conjunto de sílabas) que RIMA (consonante, asonante o multisílaba), asígnale un clusterId: "A", "B", "C", etc. Los fragmentos que rimen entre sí deben tener el mismo clusterId.
4. "isInternal": Si la rima ocurre antes del final del verso, asígnale "isInternal": true.
5. "syllables": Cuenta las sílabas MÉTRICAS ajustadas al flow del rap (aplica sinalefas y compensación por palabra aguda/esdrújula).
6. "slangDictionary": Identifica modismos, slang de la calle, anglicismos o términos del hip hop (ej: opps, josear, barras, flex, plug) y da su significado.
7. "metaphors": Identifica doble sentidos, barras complejas (punches) o metáforas y explícalas. "lineIndex" es el índice (0-based) del verso.
8. "feedback": Escribe un pequeño párrafo markdown con la evaluación como mentor (rimas forzadas, flow destacable, etc).
9. "suggestedFlow": Elige entre "lento", "medio", "rápido" o "dobles".
10. "rhymeDensity": Porcentaje estimado (0-100) de densidad de rima.

Devuelve EXCLUSIVAMENTE el objeto JSON sin markdown extra ni bloques de código alrededor.`

export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return new Response(JSON.stringify({ error: 'No autenticado' }), { status: 401 })
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { isPremium: true },
  })

  // Rate Limiting
  if (!user?.isPremium) {
    const rl = await rateLimiters.aiFeedbackFree.check(`ai-analyzer:${session.user.id}`)
    if (!rl.success) {
      const resetIn = Math.ceil((rl.reset - Date.now()) / 3600000)
      return new Response(
        JSON.stringify({
          error: `Has usado todos tus análisis gratuitos de hoy. Vuelve en ~${resetIn}h o mejora a Premium.`,
        }),
        { status: 429 }
      )
    }
  }

  try {
    const { text } = await request.json()
    if (!text?.trim()) {
      return new Response(JSON.stringify({ error: 'Texto requerido' }), { status: 400 })
    }

    const anthropicResponse = await client.messages.create({
      model: 'claude-3-5-haiku-20241022', // Fast, intelligent, handles JSON cleanly
      max_tokens: 3000,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `<text>
${text}
</text>
Devuelve el JSON requerido siguiendo esta estructura:
{
  "lines": [{ "lineIndex": 0, "originalText": "...", "syllables": 10, "parts": [{ "text": "...", "clusterId": "A", "isInternal": true }] }],
  "slangDictionary": [{ "word": "...", "meaning": "..." }],
  "metaphors": [{ "lineIndex": 0, "quote": "...", "explanation": "..." }],
  "feedback": "...",
  "suggestedFlow": "medio",
  "rhymeDensity": 85
}`
            }
          ]
        }
      ]
    })

    const rawContent = anthropicResponse.content[0].type === 'text' ? anthropicResponse.content[0].text : ''
    
    // Clean potential markdown blocks if the model wrapped it
    const jsonStr = rawContent.replace(/^```(json)?/, '').replace(/```$/, '').trim()
    
    const analysis = JSON.parse(jsonStr)

    return new Response(JSON.stringify(analysis), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })

  } catch (err: any) {
    console.error('AI Analyzer error:', err)
    return new Response(JSON.stringify({ error: 'Error procesando el análisis con IA.' }), { status: 500 })
  }
}
