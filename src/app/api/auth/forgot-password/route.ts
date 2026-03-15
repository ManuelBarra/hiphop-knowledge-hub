import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendPasswordResetEmail } from '@/lib/email'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  // Rate limit: 5 password reset requests per minute per IP
  const identifier = getClientIdentifier(request)
  const rl = await rateLimiters.auth.check(`forgot-password:${identifier}`)
  if (!rl.success) return rateLimitResponse(rl)

  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json(
        { error: 'Email es requerido' },
        { status: 400 }
      )
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    // Always return success to prevent email enumeration
    if (!user) {
      return NextResponse.json({
        success: true,
        message: 'Si el email existe, recibiras un enlace para restablecer tu contrasena',
      })
    }

    // Delete any existing reset tokens for this user
    await prisma.passwordResetToken.deleteMany({
      where: { email: user.email },
    })

    // Generate a secure token
    const token = crypto.randomBytes(32).toString('hex')
    const expires = new Date(Date.now() + 60 * 60 * 1000) // 1 hour from now

    // Save the token
    await prisma.passwordResetToken.create({
      data: {
        email: user.email,
        token,
        expires,
      },
    })

    // Send the reset email
    await sendPasswordResetEmail(user.email, token, user.name || undefined)

    return NextResponse.json({
      success: true,
      message: 'Si el email existe, recibiras un enlace para restablecer tu contrasena',
    })
  } catch (error) {
    console.error('Error in forgot-password:', error)
    return NextResponse.json(
      { error: 'Error al procesar la solicitud' },
      { status: 500 }
    )
  }
}
