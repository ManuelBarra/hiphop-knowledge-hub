// POST /api/admin/xp - Manual XP adjustment
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { logAdminAction, getAdminSession, adminSessionGuard, isValidBranch } from '@/lib/admin'

const XP_AMOUNT_MAX = 10_000
const XP_AMOUNT_MIN = -10_000

export async function POST(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  // From here session is guaranteed to be the full session object
  const adminSession = session as Exclude<typeof session, null | 'forbidden'>

  const body = await req.json()
  const { userId, amount, reason, branchId } = body

  if (!userId || typeof amount !== 'number' || !reason) {
    return NextResponse.json({ error: 'userId, amount y reason son requeridos' }, { status: 400 })
  }

  if (!Number.isInteger(amount)) {
    return NextResponse.json({ error: 'amount debe ser un entero' }, { status: 400 })
  }

  if (amount < XP_AMOUNT_MIN || amount > XP_AMOUNT_MAX) {
    return NextResponse.json(
      { error: `amount debe estar entre ${XP_AMOUNT_MIN} y ${XP_AMOUNT_MAX}` },
      { status: 400 }
    )
  }

  if (amount === 0) {
    return NextResponse.json({ error: 'amount no puede ser 0' }, { status: 400 })
  }

  if (branchId !== undefined && !isValidBranch(branchId)) {
    return NextResponse.json({ error: 'branchId inválido' }, { status: 400 })
  }

  // Verify target user exists
  const targetUser = await prisma.user.findUnique({ where: { id: userId }, select: { id: true } })
  if (!targetUser) {
    return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 })
  }

  // Get or create user progress
  let userProgress = await prisma.userProgress.findUnique({ where: { userId } })
  if (!userProgress) {
    userProgress = await prisma.userProgress.create({
      data: { userId, totalPoints: 0, currentStreak: 0 },
    })
  }

  const previousTotal = userProgress.totalPoints
  const newTotal = Math.max(0, previousTotal + amount)

  const updates: Promise<unknown>[] = [
    prisma.userProgress.update({
      where: { id: userProgress.id },
      data: { totalPoints: newTotal },
    }),
  ]

  if (branchId) {
    updates.push(
      prisma.branchProgress.upsert({
        where: { userProgressId_branchId: { userProgressId: userProgress.id, branchId } },
        // Clamp branch points to minimum 0 as well
        update: { points: { increment: amount } },
        create: { userProgressId: userProgress.id, branchId, points: Math.max(0, amount) },
      })
    )
    // If incrementing would go below 0, clamp branch separately
    if (amount < 0) {
      const branchProg = await prisma.branchProgress.findUnique({
        where: { userProgressId_branchId: { userProgressId: userProgress.id, branchId } },
      })
      if (branchProg && branchProg.points + amount < 0) {
        // Replace the upsert with a direct set
        updates.pop()
        updates.push(
          prisma.branchProgress.update({
            where: { userProgressId_branchId: { userProgressId: userProgress.id, branchId } },
            data: { points: 0 },
          })
        )
      }
    }
  }

  await Promise.all(updates)

  await logAdminAction(
    adminSession.user.id,
    adminSession.adminEmail,
    'XP_MANUAL_ADJUST',
    'user',
    userId,
    { amount, reason, branchId, previousTotal, newTotal }
  )

  return NextResponse.json({ success: true, newTotal })
}
