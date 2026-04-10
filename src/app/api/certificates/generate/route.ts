import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'
import { BRANCHES } from '@/data/hiphop-data'
import { RANKS } from '@/types/ranks'

function generateCode(branchId: string): string {
  const prefix = branchId.toUpperCase().slice(0, 5)
  const suffix = Math.random().toString(36).toUpperCase().slice(2, 7)
  return `${prefix}-${suffix}`
}

function getLevelFromPoints(points: number): string {
  const rank = [...RANKS].reverse().find(r => points >= r.minPoints)
  return rank?.title ?? 'Toy'
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    // Rate limiting - 2 por minuto
    const identifier = getClientIdentifier(request, session.user.id)
    const rateLimitResult = await rateLimiters.certificates.check(`cert:${identifier}`)
    if (!rateLimitResult.success) {
      return rateLimitResponse(rateLimitResult)
    }

    const { branchId } = await request.json()

    const branch = BRANCHES.find(b => b.id === branchId)
    if (!branch) {
      return NextResponse.json({ error: 'Rama no encontrada' }, { status: 400 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: {
        progress: {
          include: { branches: true }
        }
      }
    })

    if (!user) {
      return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 })
    }

    const branchProgress = user.progress?.branches.find(b => b.branchId === branchId)
    const branchPoints = branchProgress?.points ?? 0
    const level = getLevelFromPoints(branchPoints)

    // Solo permitir certificado si tiene al menos nivel Writer (500 XP en la rama)
    if (branchPoints < 500) {
      return NextResponse.json(
        { error: 'Necesitas al menos 500 XP en esta rama para obtener un certificado' },
        { status: 403 }
      )
    }

    // Verificar si ya existe un certificado para esta rama en este nivel
    const existing = await prisma.certificate.findFirst({
      where: {
        userId: user.id,
        branchId,
        level
      }
    })

    if (existing) {
      return NextResponse.json({ code: existing.code, alreadyExists: true })
    }

    // Generar código único
    let code = generateCode(branchId)
    let attempts = 0
    while (attempts < 5) {
      const exists = await prisma.certificate.findUnique({ where: { code } })
      if (!exists) break
      code = generateCode(branchId)
      attempts++
    }

    const certificate = await prisma.certificate.create({
      data: {
        code,
        userId: user.id,
        userName: user.name || user.email?.split('@')[0] || 'Artista',
        branchId,
        branchName: branch.title,
        level,
        totalPoints: branchPoints
      }
    })

    return NextResponse.json({ code: certificate.code, alreadyExists: false })
  } catch (error) {
    console.error('Error generando certificado:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
