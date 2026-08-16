/**
 * Rate Limiter con Supabase/PostgreSQL
 * Hip Hop for Life
 *
 * Usa la tabla RateLimit en Supabase para persistir los tokens.
 * Fallback in-memory cuando la BD no está disponible.
 * Funciona correctamente en Vercel serverless.
 */

import { prisma } from './prisma'

interface RateLimitConfig {
  interval: number    // Ventana de tiempo en ms
  limit: number       // Requests permitidos en la ventana
}

// In-memory fallback: used only when DB is unavailable
const memoryStore = new Map<string, { tokens: number; lastRefill: number }>()

function memoryCheck(identifier: string, limit: number, interval: number, nowMs: number): RateLimitResult {
  const bucket = memoryStore.get(identifier)

  if (!bucket) {
    memoryStore.set(identifier, { tokens: limit - 1, lastRefill: nowMs })
    return { success: true, limit, remaining: limit - 1, reset: nowMs + interval }
  }

  const tokensToAdd = Math.floor(((nowMs - bucket.lastRefill) / interval) * limit)
  const newTokens = tokensToAdd > 0 ? Math.min(limit, bucket.tokens + tokensToAdd) : bucket.tokens
  const newLastRefill = tokensToAdd > 0 ? nowMs : bucket.lastRefill

  if (newTokens > 0) {
    memoryStore.set(identifier, { tokens: newTokens - 1, lastRefill: newLastRefill })
    return { success: true, limit, remaining: newTokens - 1, reset: nowMs + interval }
  }

  return { success: false, limit, remaining: 0, reset: bucket.lastRefill + interval }
}

interface RateLimitResult {
  success: boolean
  limit: number
  remaining: number
  reset: number
}

export function rateLimit(config: RateLimitConfig) {
  const { interval, limit } = config

  return {
    async check(identifier: string): Promise<RateLimitResult> {
      const now = new Date()
      const nowMs = now.getTime()

      try {
        // Buscar o crear bucket
        let bucket = await prisma.rateLimit.findUnique({
          where: { id: identifier }
        })

        if (!bucket) {
          // Crear nuevo bucket
          bucket = await prisma.rateLimit.create({
            data: {
              id: identifier,
              tokens: limit - 1, // Ya consumimos 1 token
              lastRefill: now
            }
          })

          return {
            success: true,
            limit,
            remaining: limit - 1,
            reset: nowMs + interval,
          }
        }

        // Calcular tokens a agregar
        const timePassed = nowMs - bucket.lastRefill.getTime()
        const tokensToAdd = Math.floor((timePassed / interval) * limit)

        let newTokens = bucket.tokens
        let newLastRefill = bucket.lastRefill

        if (tokensToAdd > 0) {
          newTokens = Math.min(limit, bucket.tokens + tokensToAdd)
          newLastRefill = now
        }

        // Verificar si hay tokens
        if (newTokens > 0) {
          // Consumir token
          await prisma.rateLimit.update({
            where: { id: identifier },
            data: {
              tokens: newTokens - 1,
              lastRefill: newLastRefill
            }
          })

          return {
            success: true,
            limit,
            remaining: newTokens - 1,
            reset: nowMs + interval,
          }
        }

        // Rate limit excedido
        return {
          success: false,
          limit,
          remaining: 0,
          reset: bucket.lastRefill.getTime() + interval,
        }
      } catch (error) {
        // DB unavailable: fall back to in-memory rate limiting
        console.error('Rate limit DB error, using memory fallback:', error)
        return memoryCheck(identifier, limit, interval, nowMs)
      }
    },
  }
}

// Configuraciones para diferentes endpoints
export const rateLimiters = {
  // Quiz - 10 intentos por minuto
  quiz: rateLimit({ interval: 60_000, limit: 10 }),

  // Graffiti upload - 5 por minuto
  graffitiUpload: rateLimit({ interval: 60_000, limit: 5 }),

  // Progress updates - 30 por minuto
  progress: rateLimit({ interval: 60_000, limit: 30 }),

  // Auth - 5 intentos por minuto
  auth: rateLimit({ interval: 60_000, limit: 5 }),

  // Likes - 60 por minuto
  likes: rateLimit({ interval: 60_000, limit: 60 }),

  // Comments - 20 por minuto
  comments: rateLimit({ interval: 60_000, limit: 20 }),

  // Leaderboard - 30 por minuto (anti-scraping)
  leaderboard: rateLimit({ interval: 60_000, limit: 30 }),

  // Crews - 15 por minuto
  crews: rateLimit({ interval: 60_000, limit: 15 }),

  // AI Feedback - 3 análisis por día por usuario (todos, sin excepción)
  aiFeedbackFree: rateLimit({ interval: 24 * 60 * 60 * 1000, limit: 3 }),

  // Profile updates - 10 por minuto
  profileUpdate: rateLimit({ interval: 60_000, limit: 10 }),

  // Certificate generation - 2 por minuto
  certificates: rateLimit({ interval: 60_000, limit: 2 }),
}

// Helper para identificador
export function getClientIdentifier(request: Request, userId?: string): string {
  if (userId) {
    return `user:${userId}`
  }

  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded?.split(',')[0]?.trim() ||
             request.headers.get('x-real-ip') ||
             'anonymous'

  return `ip:${ip}`
}

// Respuesta 429
export function rateLimitResponse(result: RateLimitResult) {
  const retryAfter = Math.ceil((result.reset - Date.now()) / 1000)

  return new Response(
    JSON.stringify({
      error: 'Demasiadas solicitudes. Intenta en unos momentos.',
      code: 'RATE_LIMIT_EXCEEDED',
      retryAfter,
    }),
    {
      status: 429,
      headers: {
        'Content-Type': 'application/json',
        'X-RateLimit-Limit': result.limit.toString(),
        'X-RateLimit-Remaining': result.remaining.toString(),
        'Retry-After': retryAfter.toString(),
      },
    }
  )
}

// ─── Email-based login blocking ──────────────────────────────────────────────

const LOCKOUT_WINDOW_MS = 15 * 60 * 1000 // 15 minutes
const MAX_LOGIN_FAILURES = 10

/**
 * Returns whether this email is currently locked out due to too many failed logins.
 * Fails open (returns locked: false) if DB is unavailable.
 */
export async function checkEmailLoginLock(
  email: string
): Promise<{ locked: boolean; retryAfterSecs?: number }> {
  const key = `email-lock:${email.toLowerCase()}`
  const now = Date.now()

  try {
    const record = await prisma.rateLimit.findUnique({ where: { id: key } })
    if (!record) return { locked: false }

    const lockExpiry = record.lastRefill.getTime() + LOCKOUT_WINDOW_MS
    if (now > lockExpiry) {
      await prisma.rateLimit.delete({ where: { id: key } }).catch(() => {})
      return { locked: false }
    }

    if (record.tokens <= 0) {
      return { locked: true, retryAfterSecs: Math.ceil((lockExpiry - now) / 1000) }
    }

    return { locked: false }
  } catch {
    return { locked: false }
  }
}

/** Call on every failed credentials login attempt. */
export async function recordFailedLogin(email: string): Promise<void> {
  const key = `email-lock:${email.toLowerCase()}`
  const now = new Date()

  try {
    const existing = await prisma.rateLimit.findUnique({ where: { id: key } })

    if (!existing) {
      await prisma.rateLimit.create({
        data: { id: key, tokens: MAX_LOGIN_FAILURES - 1, lastRefill: now },
      })
      return
    }

    const lockExpiry = existing.lastRefill.getTime() + LOCKOUT_WINDOW_MS
    if (Date.now() > lockExpiry) {
      await prisma.rateLimit.update({
        where: { id: key },
        data: { tokens: MAX_LOGIN_FAILURES - 1, lastRefill: now },
      })
      return
    }

    if (existing.tokens > 0) {
      await prisma.rateLimit.update({
        where: { id: key },
        data: { tokens: existing.tokens - 1 },
      })
    }
  } catch {
    // Ignore — don't break the login flow
  }
}

/** Call on successful login to clear the failure counter. */
export async function resetFailedLogins(email: string): Promise<void> {
  const key = `email-lock:${email.toLowerCase()}`
  try {
    await prisma.rateLimit.delete({ where: { id: key } })
  } catch {
    // Doesn't exist — that's fine
  }
}

// ─── Cleanup ─────────────────────────────────────────────────────────────────

// Limpiar rate limits viejos (ejecutar con cron job o manualmente)
export async function cleanupRateLimits() {
  const cutoff = new Date(Date.now() - 10 * 60 * 1000) // 10 min

  await prisma.rateLimit.deleteMany({
    where: {
      lastRefill: { lt: cutoff }
    }
  })
}
