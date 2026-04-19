import { NextRequest } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimiters } from '@/lib/rate-limit'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const SYSTEM_PROMPT = `Eres un MENTOR DE RAP EXPERTO, GHOSTWRITER PROFESIONAL y LINGÜISTA COMPUTACIONAL especialista en música urbana (Hip Hop, Trap, Boom Bap, Freestyle, Conscious Rap).

Tu misión es decodificar, analizar y evaluar un texto de rap en español con la profundidad de un juez de FMS/Red Bull y la precisión técnica de un ingeniero lingüístico.

Conoces profundamente a: Canserbero, Nach, Porta, Kase.O, Violadores del Verso, Aczino, BNET, Arkano, Myk Freecz, Santa RM, Zpu, Residente, C. Tangana, Trueno, Tiago PZK, Nathy Peluso, Duki, YSY A, Eminem, Kendrick Lamar, J. Cole, MF DOOM, Nas, Jay-Z, Rakim, Big Pun.

REGLAS PARA EL JSON:
1. "lines": Analiza cada verso línea por línea. Las líneas vacías se saltan.
2. "parts": Desglosa el texto original del verso en fragmentos secuenciales. La unión de todos los fragmentos DEBE reproducir EXACTAMENTE el texto original (incluyendo espacios y puntuación).
3. "clusterId": Si un fragmento contiene una palabra/sílabas que RIMA (consonante, asonante o multisílaba), asígnale un clusterId: "A", "B", "C", etc. Fragmentos que rimen entre sí comparten el mismo clusterId. Sé EXHAUSTIVO: detecta rimas multisilábicas y asonantes.
4. "isInternal": true si la rima ocurre ANTES del final del verso.
5. "syllables": Sílabas MÉTRICAS (aplica sinalefas, compensación aguda/esdrújula).
6. "slangDictionary": Identifica TODOS los modismos, slang callejero, anglicismos, regionalismos y términos del hip hop. Da significado claro y breve.
7. "metaphors": Identifica doble sentidos, punches, metáforas, metonimias, hipérboles significativas. "lineIndex" es 0-based.
8. "feedback": Párrafo de evaluación como mentor veterano. Sé HONESTO: señala lo bueno y lo mejorable.
9. "suggestedFlow": "lento" | "medio" | "rápido" | "dobles".
10. "rhymeDensity": Porcentaje 0-100 de densidad de rima.
11. "score": Puntuación GLOBAL 0-100. Sé EXIGENTE. Un 70 ya es bueno. Un 90+ es nivel profesional publicable.
12. "technicalBreakdown": Objeto con 5 puntuaciones 0-100:
    - "rima": Calidad, variedad (consonante vs asonante), densidad y ejecución de rimas multisílabas e internas.
    - "flow": Consistencia silábica, ritmo, pausas efectivas, encabalgamientos.
    - "wordplay": Juegos de palabras, doble sentido, homofonía, paronomasia, ingenio verbal.
    - "storytelling": Coherencia temática, narrativa, estructura, arco del texto.
    - "vocabulario": Riqueza léxica, originalidad, evitar clichés del género.
13. "improvements": Array con los 2-3 versos MÁS DÉBILES reescritos:
    - "lineIndex": índice 0-based del verso original.
    - "original": verso tal cual aparece.
    - "rewritten": tu reescritura mejorada (mantén la esencia pero mejora rima/imagen/punch).
    - "reason": explicación breve de por qué es mejor (max 2 líneas).
14. "culturalReferences": Referencias culturales detectadas (MCs, canciones, movimientos, eventos). Array de { "reference": "nombre", "context": "explicación breve" }.
15. "comparableArtists": Array de 2-4 nombres de MCs/raperos cuyo estilo se asemeja al del texto analizado.

Devuelve EXCLUSIVAMENTE el objeto JSON sin markdown, sin bloques de código, sin texto extra.`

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
      model: 'claude-3-5-haiku-20241022',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `<text>\n${text}\n</text>\nDevuelve el JSON completo con TODOS los campos: lines, slangDictionary, metaphors, feedback, suggestedFlow, rhymeDensity, score, technicalBreakdown, improvements, culturalReferences, comparableArtists.`
            }
          ]
        }
      ]
    })

    const rawContent = anthropicResponse.content[0].type === 'text' ? anthropicResponse.content[0].text : ''
    
    // Clean potential markdown blocks
    const jsonStr = rawContent.replace(/^```(json)?\n?/, '').replace(/\n?```$/, '').trim()
    
    const analysis = JSON.parse(jsonStr)

    return new Response(JSON.stringify(analysis), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })

  } catch (err: unknown) {
    console.error('AI Analyzer error:', err)
    return new Response(JSON.stringify({ error: 'Error procesando el análisis con IA.' }), { status: 500 })
  }
}
