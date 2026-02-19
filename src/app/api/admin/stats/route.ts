// GET /api/admin/stats - Get admin dashboard statistics
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    // Check if user is admin
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true }
    })

    if (user?.role !== 'admin') {
      return NextResponse.json({ error: 'Acceso denegado' }, { status: 403 })
    }

    // Get statistics
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1)

    const [
      totalUsers,
      newUsersToday,
      newUsersThisWeek,
      newUsersThisMonth,
      verifiedUsers,
      totalLessonsCompleted,
      totalQuizAttempts,
      totalCertificates,
      totalGraffitiPieces,
      activeSubscriptions,
      usersByRole,
      recentUsers,
      topUsersByXP,
      lessonsByBranch,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { createdAt: { gte: today } } }),
      prisma.user.count({ where: { createdAt: { gte: thisWeek } } }),
      prisma.user.count({ where: { createdAt: { gte: thisMonth } } }),
      prisma.user.count({ where: { emailVerified: { not: null } } }),
      prisma.lessonProgress.count(),
      prisma.quizAttempt.count(),
      prisma.certificate.count(),
      prisma.graffitiPiece.count(),
      prisma.subscription.count({ where: { status: 'active' } }),
      prisma.user.groupBy({ by: ['role'], _count: true }),
      prisma.user.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        select: { id: true, name: true, email: true, createdAt: true, emailVerified: true }
      }),
      prisma.userProgress.findMany({
        take: 10,
        orderBy: { totalPoints: 'desc' },
        include: { user: { select: { name: true, email: true } } }
      }),
      prisma.branchProgress.groupBy({
        by: ['branchId'],
        _sum: { points: true },
        _count: true
      })
    ])

    // Calculate revenue estimate (if subscriptions exist)
    const subscriptions = await prisma.subscription.findMany({
      where: { status: 'active' },
      select: { plan: true }
    })

    const planPrices: Record<string, number> = {
      writer: 9.99,
      king: 19.99,
      legend: 29.99
    }

    const monthlyRevenue = subscriptions.reduce((sum, sub) => {
      return sum + (planPrices[sub.plan] || 0)
    }, 0)

    return NextResponse.json({
      overview: {
        totalUsers,
        verifiedUsers,
        verificationRate: totalUsers > 0 ? Math.round((verifiedUsers / totalUsers) * 100) : 0,
        activeSubscriptions,
        monthlyRevenue: monthlyRevenue.toFixed(2)
      },
      growth: {
        today: newUsersToday,
        thisWeek: newUsersThisWeek,
        thisMonth: newUsersThisMonth
      },
      engagement: {
        lessonsCompleted: totalLessonsCompleted,
        quizAttempts: totalQuizAttempts,
        certificates: totalCertificates,
        graffitiPieces: totalGraffitiPieces
      },
      usersByRole: usersByRole.map(r => ({ role: r.role, count: r._count })),
      recentUsers,
      topUsers: topUsersByXP.map(p => ({
        name: p.user.name || p.user.email,
        xp: p.totalPoints,
        streak: p.currentStreak
      })),
      branchStats: lessonsByBranch.map(b => ({
        branch: b.branchId,
        totalXP: b._sum.points || 0,
        users: b._count
      }))
    })
  } catch (error) {
    console.error('Admin stats error:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
