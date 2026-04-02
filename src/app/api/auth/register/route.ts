import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword } from '@/lib/auth'
import { sendVerificationEmail } from '@/lib/email'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'
import crypto from 'crypto'

// Validation helpers
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function isValidPassword(password: string): { valid: boolean; error?: string } {
  if (password.length < 8) {
    return { valid: false, error: 'La contrasena debe tener al menos 8 caracteres' }
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, error: 'La contrasena debe tener al menos una mayuscula' }
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, error: 'La contrasena debe tener al menos una minuscula' }
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, error: 'La contrasena debe tener al menos un numero' }
  }
  return { valid: true }
}

export async function POST(request: NextRequest) {
  // Rate limit: 5 registrations per minute per IP
  const identifier = getClientIdentifier(request)
  const rl = await rateLimiters.auth.check(`register:${identifier}`)
  if (!rl.success) return rateLimitResponse(rl)

  try {
    const body = await request.json()
    const { email, password, name } = body

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email y contrasena son requeridos' },
        { status: 400 }
      )
    }

    // Validate email format
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Formato de email invalido' },
        { status: 400 }
      )
    }

    // Validate password strength
    const passwordValidation = isValidPassword(password)
    if (!passwordValidation.valid) {
      return NextResponse.json(
        { error: passwordValidation.error },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      select: { id: true, password: true, emailVerified: true },
    })

    if (existingUser) {
      // Account exists but was created via Google (no password)
      if (!existingUser.password) {
        return NextResponse.json(
          { error: 'Esta cuenta fue creada con Google. Usa el botón "Continuar con Google" para entrar.', code: 'oauth_account' },
          { status: 409 }
        )
      }
      // Account exists but email not verified yet
      if (!existingUser.emailVerified) {
        return NextResponse.json(
          { error: 'Ya existe una cuenta pero no está verificada. ¿Quieres que te reenviemos el email?', code: 'unverified' },
          { status: 409 }
        )
      }
      // Normal account already exists
      return NextResponse.json(
        { error: 'Ya existe una cuenta con este email.', code: 'exists' },
        { status: 409 }
      )
    }

    // Hash password
    const hashedPassword = await hashPassword(password)

    // Create user with 7-day free trial
    const user = await prisma.user.create({
      data: {
        email: email.toLowerCase(),
        name: name || email.split('@')[0],
        password: hashedPassword,
        trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    })

    // Initialize user progress
    await prisma.userProgress.create({
      data: {
        userId: user.id,
        totalPoints: 0,
        currentStreak: 0,
        branches: {
          create: [
            { branchId: 'mcing', points: 0 },
            { branchId: 'djing', points: 0 },
            { branchId: 'breaking', points: 0 },
            { branchId: 'graffiti', points: 0 },
            { branchId: 'knowledge', points: 0 },
            { branchId: 'production', points: 0 },
          ],
        },
      },
    })

    // Create verification token and send email
    const verificationToken = crypto.randomBytes(32).toString('hex')
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours

    await prisma.verificationToken.create({
      data: {
        identifier: user.email,
        token: verificationToken,
        expires
      }
    })

    // Send verification email (don't await to not block response)
    sendVerificationEmail(user.email, verificationToken, user.name || undefined)

    return NextResponse.json({
      success: true,
      message: 'Cuenta creada. Revisa tu email para verificar tu cuenta.',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      requiresVerification: true
    })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Error al crear la cuenta' },
      { status: 500 }
    )
  }
}
