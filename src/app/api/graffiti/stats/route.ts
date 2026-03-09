import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)

    const [total, thisWeek, hotCount] = await Promise.all([
      prisma.graffitiPiece.count(),
      prisma.graffitiPiece.count({
        where: { createdAt: { gte: oneWeekAgo } },
      }),
      prisma.graffitiPiece.count({
        where: { isHot: true },
      }),
    ])

    return NextResponse.json({ total, thisWeek, hotCount })
  } catch (error) {
    console.error('Error fetching graffiti stats:', error)
    return NextResponse.json({ total: 0, thisWeek: 0, hotCount: 0 })
  }
}
