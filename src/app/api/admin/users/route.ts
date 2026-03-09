// GET/PATCH /api/admin/users - Manage users
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true }
    })

    if (user?.role !== 'admin') {
      return NextResponse.json({ error: 'Acceso denegado' }, { status: 403 })
    }

    const { searchParams } = new URL(req.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search') || ''
    const role = searchParams.get('role') || ''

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
          progress: {
            select: { totalPoints: true, currentStreak: true }
          },
          premiumAccess: {
            select: { source: true, grantedAt: true }
          },
          _count: {
            select: {
              certificates: true,
              graffitiPieces: true
            }
          }
        }
      }),
      prisma.user.count({ where })
    ])

    return NextResponse.json({
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Admin users GET error:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const adminUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true }
    })

    if (adminUser?.role !== 'admin') {
      return NextResponse.json({ error: 'Acceso denegado' }, { status: 403 })
    }

    const { userId, action, data } = await req.json()

    if (!userId || !action) {
      return NextResponse.json({ error: 'userId y action requeridos' }, { status: 400 })
    }

    // Prevent self-demotion
    if (userId === session.user.id && action === 'changeRole' && data?.role !== 'admin') {
      return NextResponse.json({ error: 'No puedes cambiar tu propio rol' }, { status: 400 })
    }

    switch (action) {
      case 'changeRole':
        if (!data?.role || !['user', 'admin'].includes(data.role)) {
          return NextResponse.json({ error: 'Rol invalido' }, { status: 400 })
        }
        await prisma.user.update({
          where: { id: userId },
          data: { role: data.role }
        })
        break

      case 'verifyEmail':
        await prisma.user.update({
          where: { id: userId },
          data: { emailVerified: new Date() }
        })
        break

      case 'resetProgress':
        const userProgress = await prisma.userProgress.findUnique({
          where: { userId }
        })
        if (userProgress) {
          await prisma.$transaction([
            prisma.lessonProgress.deleteMany({ where: { userProgressId: userProgress.id } }),
            prisma.quizAttempt.deleteMany({ where: { userProgressId: userProgress.id } }),
            prisma.branchProgress.updateMany({
              where: { userProgressId: userProgress.id },
              data: { points: 0 }
            }),
            prisma.userProgress.update({
              where: { id: userProgress.id },
              data: { totalPoints: 0, currentStreak: 0 }
            })
          ])
        }
        break

      case 'delete':
        await prisma.user.delete({ where: { id: userId } })
        break

      default:
        return NextResponse.json({ error: 'Accion no valida' }, { status: 400 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Admin users PATCH error:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
