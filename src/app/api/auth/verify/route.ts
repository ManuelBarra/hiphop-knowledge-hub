// POST /api/auth/verify - Verify email with token
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendWelcomeEmail } from '@/lib/email'

export async function POST(req: Request) {
  try {
    const { token } = await req.json()

    if (!token) {
      return NextResponse.json({ error: 'Token requerido' }, { status: 400 })
    }

    // Find verification token
    const verificationToken = await prisma.verificationToken.findUnique({
      where: { token }
    })

    if (!verificationToken) {
      return NextResponse.json({ error: 'Token invalido' }, { status: 400 })
    }

    // Check if token expired
    if (verificationToken.expires < new Date()) {
      await prisma.verificationToken.delete({ where: { token } })
      return NextResponse.json({ error: 'Token expirado' }, { status: 400 })
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email: verificationToken.identifier }
    })

    if (!user) {
      return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 })
    }

    // Update user as verified
    await prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: new Date() }
    })

    // Delete used token
    await prisma.verificationToken.delete({ where: { token } })

    // Send welcome email
    await sendWelcomeEmail(user.email, user.name || undefined)

    return NextResponse.json({ success: true, message: 'Email verificado exitosamente' })
  } catch (error) {
    console.error('Verification error:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
