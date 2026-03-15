// GET/PATCH /api/admin/users - Manage users
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { logAdminAction, getAdminSession, adminSessionGuard } from '@/lib/admin'

const VALID_ROLES = ['user', 'admin'] as const

export async function GET(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const { searchParams } = new URL(req.url)
  const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '20')))
  const search = searchParams.get('search') || ''
  const role = searchParams.get('role') || ''

  if (role && !(VALID_ROLES as readonly string[]).includes(role)) {
    return NextResponse.json({ error: 'role inválido' }, { status: 400 })
  }

  const where = {
    ...(search && {
      OR: [
        { name: { contains: search, mode: 'insensitive' as const } },
        { email: { contains: search, mode: 'insensitive' as const } }
      ]
    }),
    ...(role && { role })
  }

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        emailVerified: true,
        createdAt: true,
        progress: { select: { totalPoints: true, currentStreak: true } },
        premiumAccess: { select: { source: true, grantedAt: true } },
        _count: { select: { graffitiPieces: true } }
      }
    }),
    prisma.user.count({ where })
  ])

  return NextResponse.json({
    users,
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) }
  })
}

export async function PATCH(req: Request) {
  const session = await getAdminSession()
  const guard = adminSessionGuard(session)
  if (guard) return NextResponse.json({ error: guard.error }, { status: guard.status })

  const adminSession = session as Exclude<typeof session, null | 'forbidden'>
  const adminEmail = adminSession.adminEmail

  const body = await req.json()
  const { userId, action, data } = body

  if (!userId || !action) {
    return NextResponse.json({ error: 'userId y action son requeridos' }, { status: 400 })
  }

  // Prevent self-demotion
  if (userId === adminSession.user.id && action === 'changeRole' && data?.role !== 'admin') {
    return NextResponse.json({ error: 'No puedes cambiar tu propio rol' }, { status: 400 })
  }

  // Verify target user exists for actions that need it
  const targetExists = await prisma.user.findUnique({ where: { id: userId }, select: { id: true } })
  if (!targetExists) {
    return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 })
  }

  switch (action) {
    case 'changeRole':
      if (!data?.role || !(VALID_ROLES as readonly string[]).includes(data.role)) {
        return NextResponse.json({ error: 'Rol inválido' }, { status: 400 })
      }
      await prisma.user.update({ where: { id: userId }, data: { role: data.role } })
      await logAdminAction(adminSession.user.id, adminEmail, 'CHANGE_ROLE', 'user', userId, { newRole: data.role })
      break

    case 'verifyEmail':
      await prisma.user.update({ where: { id: userId }, data: { emailVerified: new Date() } })
      await logAdminAction(adminSession.user.id, adminEmail, 'VERIFY_EMAIL', 'user', userId)
      break

    case 'resetProgress': {
      const userProgress = await prisma.userProgress.findUnique({ where: { userId } })
      if (userProgress) {
        await prisma.$transaction([
          prisma.lessonProgress.deleteMany({ where: { userProgressId: userProgress.id } }),
          prisma.quizAttempt.deleteMany({ where: { userProgressId: userProgress.id } }),
          prisma.branchProgress.updateMany({ where: { userProgressId: userProgress.id }, data: { points: 0 } }),
          prisma.userProgress.update({ where: { id: userProgress.id }, data: { totalPoints: 0, currentStreak: 0 } })
        ])
      }
      await logAdminAction(adminSession.user.id, adminEmail, 'RESET_PROGRESS', 'user', userId)
      break
    }

    case 'delete': {
      const targetUser = await prisma.user.findUnique({ where: { id: userId }, select: { email: true, name: true } })
      // Prevent deleting other admins (extra safety)
      const targetRole = await prisma.user.findUnique({ where: { id: userId }, select: { role: true } })
      if (targetRole?.role === 'admin') {
        return NextResponse.json({ error: 'No se puede eliminar a otro admin' }, { status: 400 })
      }
      await prisma.user.delete({ where: { id: userId } })
      await logAdminAction(adminSession.user.id, adminEmail, 'DELETE_USER', 'user', userId, {
        email: targetUser?.email,
        name: targetUser?.name,
      })
      break
    }

    default:
      return NextResponse.json({ error: 'Acción no válida' }, { status: 400 })
  }

  return NextResponse.json({ success: true })
}
