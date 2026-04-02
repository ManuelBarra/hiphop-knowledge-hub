/**
 * XP helpers - centralized scoring logic
 */

/** Calculates new global streak based on last activity date */
export function calcNewStreak(currentStreak: number, lastActivity: Date | null): number {
  if (!lastActivity) return 1 // first activity ever

  const now = new Date()
  const diffMs = now.getTime() - lastActivity.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return Math.max(currentStreak, 1) // same day
  if (diffDays === 1) return currentStreak + 1          // consecutive day
  return 1                                               // streak broken
}

/** XP tiers for a completed freestyle session */
export function calcFreestyleXP(durationSec: number): number {
  if (durationSec < 60) return 0
  if (durationSec < 120) return 10
  if (durationSec < 300) return 20
  return 35
}

/** Updates user's crew XP and total crew points */
export async function addXPToCrew(userId: string, xpAmount: number): Promise<void> {
  // Can't easily use prisma instance at lib level if not imported correctly.
  // We'll import prisma and perform the update.
  const { prisma } = await import('./prisma')
  
  const membership = await prisma.crewMember.findFirst({
    where: { userId },
    select: { crewId: true }
  })

  if (!membership) return

  await prisma.$transaction([
    prisma.crewMember.updateMany({
      where: { userId },
      data: { totalXPContributed: { increment: xpAmount } }
    }),
    prisma.crew.update({
      where: { id: membership.crewId },
      data: { totalPoints: { increment: xpAmount } }
    })
  ])
}
