import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET /api/auth/sessions — list active sessions for the current user
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const sessions = await prisma.userLoginSession.findMany({
    where: { userId: session.user.id, revokedAt: null },
    orderBy: { lastSeenAt: 'desc' },
    select: {
      id: true,
      device: true,
      ip: true,
      createdAt: true,
      lastSeenAt: true,
    },
  })

  const currentSessionId = (session.user as { sessionId?: string }).sessionId ?? null

  return NextResponse.json({
    sessions,
    currentSessionId,
  })
}
