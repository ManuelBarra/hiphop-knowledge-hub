// POST /api/auth/resend-verification - Resend verification email
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendVerificationEmail } from '@/lib/email'
import crypto from 'crypto'

export async function POST(req: Request) {
  try {
    const { email } = await req.json()

    if (!email) {
      return NextResponse.json({ error: 'Email requerido' }, { status: 400 })
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      // Don't reveal if user exists
      return NextResponse.json({ success: true, message: 'Si el email existe, recibirás un enlace de verificación' })
    }

    if (user.emailVerified) {
      return NextResponse.json({ error: 'Email ya verificado' }, { status: 400 })
    }

    // Delete any existing tokens for this email
    await prisma.verificationToken.deleteMany({
      where: { identifier: email }
    })

    // Create new token
    const token = crypto.randomBytes(32).toString('hex')
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours

    await prisma.verificationToken.create({
      data: {
        identifier: email,
        token,
        expires
      }
    })

    // Send email
    await sendVerificationEmail(email, token, user.name || undefined)

    return NextResponse.json({ success: true, message: 'Email de verificación enviado' })
  } catch (error) {
    console.error('Resend verification error:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
