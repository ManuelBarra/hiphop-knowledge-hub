import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await params

    const certificate = await prisma.certificate.findUnique({
      where: { code }
    })

    if (!certificate) {
      return NextResponse.json({ error: 'Certificado no encontrado' }, { status: 404 })
    }

    return NextResponse.json({
      code: certificate.code,
      userName: certificate.userName,
      branchId: certificate.branchId,
      branchName: certificate.branchName,
      level: certificate.level,
      totalPoints: certificate.totalPoints,
      issuedAt: certificate.issuedAt.toISOString()
    })
  } catch (error) {
    console.error('Error verificando certificado:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
