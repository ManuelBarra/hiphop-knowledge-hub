import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getLessonsByBranch, calculateBranchProgress } from '@/data/curriculum'
import { BRANCHES } from '@/data/hiphop-data'

const LEVEL_ORDER = ['Toy', 'Writer', 'King', 'Legend']

export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const { branchId, level } = body

    if (!branchId || !level) {
      return NextResponse.json({ error: 'branchId y level requeridos' }, { status: 400 })
    }

    // Validar nivel
    if (!LEVEL_ORDER.includes(level)) {
      return NextResponse.json({ error: 'Nivel invalido' }, { status: 400 })
    }

    // No se puede obtener certificado Toy
    if (level === 'Toy') {
      return NextResponse.json({ error: 'No hay certificado para nivel Toy' }, { status: 400 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        progress: {
          include: {
            lessonProgress: true,
            quizAttempts: {
              where: { branchId, passed: true }
            }
          }
        },
        certificates: {
          where: { branchId, level }
        }
      }
    })

    if (!user) {
      return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 })
    }

    // Verificar si ya tiene el certificado
    if (user.certificates.length > 0) {
      return NextResponse.json({
        error: 'Ya tienes este certificado',
        certificate: user.certificates[0]
      }, { status: 400 })
    }

    // Obtener lecciones de la rama hasta el nivel solicitado
    const allLessons = getLessonsByBranch(branchId)
    const levelIndex = LEVEL_ORDER.indexOf(level)
    const requiredLevels = LEVEL_ORDER.slice(0, levelIndex + 1)
    const requiredLessons = allLessons.filter(l => requiredLevels.includes(l.level))

    // Verificar que todas las lecciones estan completadas
    const completedLessonIds = user.progress?.lessonProgress.map(lp => lp.lessonId) || []
    const requiredLessonIds = requiredLessons.map(l => l.id)
    const missingLessons = requiredLessonIds.filter(id => !completedLessonIds.includes(id))

    if (missingLessons.length > 0) {
      return NextResponse.json({
        error: 'No has completado todas las lecciones requeridas',
        missingLessons
      }, { status: 400 })
    }

    // Verificar que aprobo al menos un quiz de la rama
    const passedQuiz = user.progress?.quizAttempts.some(qa => qa.percentage >= 80)
    if (!passedQuiz) {
      return NextResponse.json({
        error: 'Debes aprobar el quiz de la rama con 80% o mas'
      }, { status: 400 })
    }

    // Generar certificado
    const branch = BRANCHES.find(b => b.id === branchId)
    const branchTitle = branch?.title || branchId

    const certificate = await prisma.certificate.create({
      data: {
        userId: user.id,
        branchId,
        branchTitle,
        level,
        userName: user.name || 'Estudiante'
      }
    })

    return NextResponse.json({
      success: true,
      certificate: {
        id: certificate.id,
        branchId: certificate.branchId,
        branchTitle: certificate.branchTitle,
        level: certificate.level,
        issuedAt: certificate.issuedAt,
        verificationCode: certificate.verificationCode,
        userName: certificate.userName
      }
    })
  } catch (error) {
    console.error('Error generating certificate:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
