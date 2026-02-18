import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await params

    const certificate = await prisma.certificate.findUnique({
      where: { verificationCode: code }
    })

    if (!certificate) {
      return NextResponse.json({
        valid: false,
        error: 'Certificado no encontrado'
      }, { status: 404 })
    }

    return NextResponse.json({
      valid: true,
      certificate: {
        userName: certificate.userName,
        branchTitle: certificate.branchTitle,
        level: certificate.level,
        issuedAt: certificate.issuedAt,
        verificationCode: certificate.verificationCode
      }
    })
  } catch (error) {
    console.error('Error verifying certificate:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
