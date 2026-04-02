/**
 * Agent Memory — short-term per-user-per-agent memory backed by Prisma.
 * Agents check memory before calling Claude to avoid redundant or annoying offers.
 */

import { prisma } from '@/lib/prisma'
import type { AgentId } from './agent-types'

const MEMORY_TTL_HOURS = 24

export interface MemoryData {
  [key: string]: unknown
}

/**
 * Read the current memory entry for a user+agent pair.
 * Returns null if no valid (non-expired) memory exists.
 */
export async function readMemory(userId: string, agentId: AgentId): Promise<MemoryData | null> {
  const entry = await prisma.agentMemory.findFirst({
    where: {
      userId,
      agentId,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: 'desc' },
  })

  if (!entry) return null

  try {
    return JSON.parse(entry.context) as MemoryData
  } catch {
    return null
  }
}

/**
 * Write (upsert) memory for a user+agent pair.
 * Overwrites any existing entry and resets the TTL.
 */
export async function writeMemory(
  userId: string,
  agentId: AgentId,
  data: MemoryData
): Promise<void> {
  const expiresAt = new Date(Date.now() + MEMORY_TTL_HOURS * 60 * 60 * 1000)

  // Delete stale entries first (clean up)
  await prisma.agentMemory.deleteMany({
    where: { userId, agentId },
  })

  await prisma.agentMemory.create({
    data: {
      userId,
      agentId,
      context: JSON.stringify(data),
      expiresAt,
    },
  })
}

/**
 * Clear all memory for a given user+agent pair.
 * Use this when the user's state changes significantly (e.g. level-up).
 */
export async function clearMemory(userId: string, agentId: AgentId): Promise<void> {
  await prisma.agentMemory.deleteMany({
    where: { userId, agentId },
  })
}

/**
 * Log an agent interaction (for admin dashboard + cost tracking).
 */
export async function logInteraction(
  userId: string,
  agentId: AgentId,
  input: string,
  output: string,
  tokensUsed: number
): Promise<void> {
  await prisma.agentInteraction.create({
    data: {
      userId,
      agentId,
      input: input.slice(0, 2000), // Cap to avoid DB bloat
      output: output.slice(0, 4000),
      tokensUsed,
    },
  })
}

/**
 * Record that an offer was shown to a user.
 * Returns the offer ID so the frontend can call back when accepted/dismissed.
 */
export async function recordOffer(
  userId: string,
  agentId: AgentId,
  offerType: string,
  message: string
): Promise<string> {
  const offer = await prisma.agentOffer.create({
    data: {
      userId,
      agentId,
      offerType,
      message,
    },
  })
  return offer.id
}

/**
 * Mark an offer as accepted or dismissed.
 */
export async function respondToOffer(
  offerId: string,
  action: 'accepted' | 'dismissed'
): Promise<void> {
  await prisma.agentOffer.update({
    where: { id: offerId },
    data: {
      accepted: action === 'accepted',
      dismissed: action === 'dismissed',
      respondedAt: new Date(),
    },
  })
}
