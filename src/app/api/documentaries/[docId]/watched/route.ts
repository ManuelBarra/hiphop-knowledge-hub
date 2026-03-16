import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getDocumentaryById } from '@/data/resources'
import { calcNewStreak } from '@/lib/xp'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ docId: string }> }
) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const { docId } = await params
    const body = await request.json().catch(() => ({}))
    const notes = body.notes || null
    const VALID_BRANCHES = ['mcing', 'djing', 'breaking', 'graffiti', 'knowledge', 'production']
    const branchId: string | null = VALID_BRANCHES.includes(body.branchId) ? body.branchId : null

    // Verificar que el documental existe
    const doc = getDocumentaryById(docId)
    if (!doc) {
      return NextResponse.json({ error: 'Documental no encontrado' }, { status: 404 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { progress: true }
    })

    if (!user) {
      return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 })
    }

    let userProgress = user.progress
    if (!userProgress) {
      userProgress = await prisma.userProgress.create({
        data: {
          userId: user.id,
          totalPoints: 0,
          currentStreak: 0
        }
      })
    }

    // Verificar si ya esta marcado
    const existing = await prisma.documentaryWatch.findUnique({
      where: {
        userProgressId_documentaryId: {
          userProgressId: userProgress.id,
          documentaryId: docId
        }
      }
    })

    if (existing) {
      // Actualizar notas si se proporcionan
      if (notes) {
        await prisma.documentaryWatch.update({
          where: { id: existing.id },
          data: { notes }
        })
      }

      return NextResponse.json({
        success: true,
        alreadyWatched: true,
        message: 'Documental ya marcado como visto'
      })
    }

    // Marcar como visto
    await prisma.documentaryWatch.create({
      data: {
        userProgressId: userProgress.id,
        documentaryId: docId,
        notes
      }
    })

    // Dar XP por ver documental
    const xpReward = 25
    const now = new Date()
    const newStreak = calcNewStreak(userProgress.currentStreak, userProgress.lastActivity)

    await prisma.userProgress.update({
      where: { id: userProgress.id },
      data: {
        totalPoints: { increment: xpReward },
        currentStreak: newStreak,
        lastActivity: now
      }
    })

    // Actualizar XP de la rama si viene en el body
    if (branchId) {
      await prisma.branchProgress.upsert({
        where: {
          userProgressId_branchId: {
            userProgressId: userProgress.id,
            branchId
          }
        },
        update: { points: { increment: xpReward } },
        create: { userProgressId: userProgress.id, branchId, points: xpReward }
      })
    }

    return NextResponse.json({
      success: true,
      xpEarned: xpReward,
      message: 'Documental marcado como visto'
    })
  } catch (error) {
    console.error('Error marking documentary watched:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ docId: string }> }
) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ watched: false })
    }

    const { docId } = await params

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        progress: {
          include: {
            documentaryWatches: {
              where: { documentaryId: docId }
            }
          }
        }
      }
    })

    const watched = user?.progress?.documentaryWatches?.[0]

    return NextResponse.json({
      watched: !!watched,
      watchedAt: watched?.watchedAt,
      notes: watched?.notes
    })
  } catch (error) {
    console.error('Error getting documentary status:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
