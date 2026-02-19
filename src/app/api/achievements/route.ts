// GET/POST /api/achievements - Get user achievements and check for new unlocks
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ACHIEVEMENTS, Achievement } from '@/data/achievements'

export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    // Get user's unlocked achievements
    const userAchievements = await prisma.userAchievement.findMany({
      where: { userId: session.user.id },
      select: { achievementId: true, unlockedAt: true }
    })

    const unlockedIds = new Set(userAchievements.map(a => a.achievementId))

    // Map all achievements with unlock status
    const achievements = ACHIEVEMENTS.map(achievement => ({
      ...achievement,
      unlocked: unlockedIds.has(achievement.id),
      unlockedAt: userAchievements.find(a => a.achievementId === achievement.id)?.unlockedAt
    }))

    return NextResponse.json({
      achievements,
      unlockedCount: userAchievements.length,
      totalCount: ACHIEVEMENTS.length
    })
  } catch (error) {
    console.error('Achievements GET error:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}

// POST - Check and unlock new achievements
export async function POST() {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    // Get user's current stats
    const userProgress = await prisma.userProgress.findUnique({
      where: { userId: session.user.id },
      include: {
        branches: true,
        lessonProgress: true,
        quizAttempts: true,
      }
    })

    const graffitiCount = await prisma.graffitiPiece.count({
      where: { userId: session.user.id }
    })

    const certificateCount = await prisma.certificate.count({
      where: { userId: session.user.id }
    })

    // Get already unlocked achievements
    const existingAchievements = await prisma.userAchievement.findMany({
      where: { userId: session.user.id },
      select: { achievementId: true }
    })

    const unlockedIds = new Set(existingAchievements.map(a => a.achievementId))

    // Check each achievement
    const newlyUnlocked: Achievement[] = []
    let totalXpEarned = 0

    for (const achievement of ACHIEVEMENTS) {
      if (unlockedIds.has(achievement.id)) continue

      let shouldUnlock = false

      switch (achievement.requirement.type) {
        case 'xp':
          shouldUnlock = (userProgress?.totalPoints || 0) >= achievement.requirement.value
          break

        case 'lessons':
          shouldUnlock = (userProgress?.lessonProgress.length || 0) >= achievement.requirement.value
          break

        case 'quizzes':
          shouldUnlock = (userProgress?.quizAttempts.filter(q => q.passed).length || 0) >= achievement.requirement.value
          break

        case 'streak':
          shouldUnlock = (userProgress?.currentStreak || 0) >= achievement.requirement.value
          break

        case 'branch':
          const branchProgress = userProgress?.branches.find(
            b => b.branchId === achievement.requirement.branchId
          )
          shouldUnlock = (branchProgress?.points || 0) >= achievement.requirement.value
          break

        case 'graffiti':
          shouldUnlock = graffitiCount >= achievement.requirement.value
          break

        case 'certificate':
          shouldUnlock = certificateCount >= achievement.requirement.value
          break
      }

      if (shouldUnlock) {
        newlyUnlocked.push(achievement)
        totalXpEarned += achievement.xpReward
      }
    }

    // Save new achievements and award XP
    if (newlyUnlocked.length > 0) {
      await prisma.$transaction([
        prisma.userAchievement.createMany({
          data: newlyUnlocked.map(a => ({
            userId: session.user.id,
            achievementId: a.id,
          }))
        }),
        ...(userProgress && totalXpEarned > 0 ? [
          prisma.userProgress.update({
            where: { userId: session.user.id },
            data: { totalPoints: { increment: totalXpEarned } }
          })
        ] : [])
      ])
    }

    return NextResponse.json({
      newlyUnlocked,
      xpEarned: totalXpEarned,
      totalUnlocked: existingAchievements.length + newlyUnlocked.length
    })
  } catch (error) {
    console.error('Achievements check error:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
