import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'

// GET - Obtener leaderboard
export async function GET(request: NextRequest) {
  try {
    // Rate limiting - 30 por minuto (anti-scraping)
    const identifier = getClientIdentifier(request)
    const rl = await rateLimiters.leaderboard.check(`leaderboard:${identifier}`)
    if (!rl.success) {
      return rateLimitResponse(rl)
    }

    const { searchParams } = new URL(request.url)
    const branchId = searchParams.get('branch')
    const limit = parseInt(searchParams.get('limit') || '10')

    if (branchId) {
      // Leaderboard por branch específico
      const validBranches = ['mcing', 'djing', 'breaking', 'graffiti', 'knowledge', 'production']
      if (!validBranches.includes(branchId)) {
        return NextResponse.json({ error: 'branchId inválido' }, { status: 400 })
      }

      const leaderboard = await prisma.branchProgress.findMany({
        where: { branchId },
        orderBy: { points: 'desc' },
        take: limit,
        include: {
          userProgress: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  image: true,
                },
              },
            },
          },
        },
      })

      return NextResponse.json(
        leaderboard
          .filter(entry => entry.userProgress?.user) // Filter out incomplete data
          .map((entry, index) => ({
            rank: index + 1,
            userId: entry.userProgress.user.id,
            name: entry.userProgress.user.name || 'Anónimo',
            image: entry.userProgress.user.image,
            points: entry.points,
            branchId: entry.branchId,
          })),
        {
          headers: {
            'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
          }
        }
      )
    }

    // Leaderboard global
    const leaderboard = await prisma.userProgress.findMany({
      orderBy: { totalPoints: 'desc' },
      take: limit,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        branches: true,
      },
    })

    return NextResponse.json(
      leaderboard
        .filter(entry => entry.user) // Filter out entries without associated users
        .map((entry, index) => ({
          rank: index + 1,
          userId: entry.user.id,
          name: entry.user.name || 'Anónimo',
          image: entry.user.image,
          totalPoints: entry.totalPoints,
          currentStreak: entry.currentStreak,
          branches: (entry.branches || []).reduce(
            (acc, b) => ({ ...acc, [b.branchId]: b.points }),
            {}
          ),
        })),
      {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
        }
      }
    )
  } catch (error) {
    console.error('Error fetching leaderboard:', error)
    return NextResponse.json(
      { error: 'No se pudo cargar el leaderboard. Intenta de nuevo.', code: 'LEADERBOARD_FETCH_FAILED' },
      { status: 500 }
    )
  }
}
