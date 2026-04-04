'use client'

import { useState, useEffect } from 'react'
import { signIn, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Envelope, Lock, User, SpinnerGap, ArrowLeft, Check, X, CheckCircle } from '@phosphor-icons/react'
import Link from 'next/link'
import { jomorEase } from '@/lib/motion'

interface PasswordRequirement {
  label: string
  test: (password: string) => boolean
}

const passwordRequirements: PasswordRequirement[] = [
  { label: 'Al menos 8 caracteres', test: (p) => p.length >= 8 },
  { label: 'Una letra mayuscula', test: (p) => /[A-Z]/.test(p) },
  { label: 'Una letra minuscula', test: (p) => /[a-z]/.test(p) },
  { label: 'Un numero', test: (p) => /[0-9]/.test(p) },
]

export default function RegisterPage() {
  const { status } = useSession()
  const router = useRouter()

  // Redirect already-authenticated users (e.g. after Google OAuth)
  useEffect(() => {
    if (status === 'authenticated') {
      router.replace('/doforlove')
    }
  }, [status, router])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [conflictCode, setConflictCode] = useState<'exists' | 'unverified' | 'oauth_account' | null>(null)
  const [resendLoading, setResendLoading] = useState(false)
  const [resendSent, setResendSent] = useState(false)
  const [registered, setRegistered] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const passwordMeetsRequirements = passwordRequirements.every(req => req.test(password))
  const passwordsMatch = password === confirmPassword && password.length > 0

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!passwordMeetsRequirements) {
      setError('La contrasena no cumple los requisitos')
      return
    }

    if (!passwordsMatch) {
      setError('Las contrasenas no coinciden')
      return
    }

    setIsLoading(true)
    setConflictCode(null)

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (response.status === 409) {
          setConflictCode(data.code ?? 'exists')
          return
        }
        throw new Error(data.error || 'Error al crear la cuenta')
      }

      setRegistered(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error. Inténtalo de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendVerification = async () => {
    setResendLoading(true)
    try {
      await fetch('/api/auth/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      setResendSent(true)
    } finally {
      setResendLoading(false)
    }
  }

  const handleGoogleRegister = () => {
    signIn('google', { callbackUrl: '/doforlove' })
  }

  // Success state
  if (registered) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: jomorEase }}
          className="w-full max-w-md text-center"
        >
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center">
            <CheckCircle size={32} className="text-green-400" />
          </div>
          <h2 className="text-2xl font-extralight text-[var(--content-primary)] mb-3">Ya eres parte</h2>
          <p className="text-[var(--content-muted)] font-light mb-8">
            Revisa tu email para verificar tu cuenta. Después, el camino es tuyo.
          </p>
          <Link
            href="/auth/login"
            className="inline-block bg-[var(--accent)] text-[var(--gray-950)] font-light text-sm py-3 px-8 rounded-full hover:opacity-90 transition-opacity"
          >
            Ir al login
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: jomorEase }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-6">
            Hip Hop for Life
          </span>
          <h1 className="text-[clamp(2rem,4vw,3.5rem)] font-extralight text-[var(--content-primary)] tracking-tight">
            Entra en el cypher
          </h1>
          <p className="text-[var(--content-muted)] font-light mt-3">
            Crea tu cuenta. El primer paso siempre es el más real.
          </p>
        </div>

        {/* Register Card */}
        <div className="border border-[var(--border-subtle)] rounded-lg p-8">
          {/* Google Register */}
          <button
            onClick={handleGoogleRegister}
            className="w-full flex items-center justify-center gap-3 bg-white text-gray-800 border border-gray-200 font-light text-sm py-3.5 px-4 rounded-full hover:bg-gray-50 transition-colors duration-400"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Registrarse con Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-[var(--border-subtle)]" />
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-wider font-light">o con email</span>
            <div className="flex-1 h-px bg-[var(--border-subtle)]" />
          </div>

          {/* Register Form */}
          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label htmlFor="register-name" className="block text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-2">
                Nombre (opcional)
              </label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--content-muted)]" />
                <input
                  id="register-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre o alias"
                  className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-3.5 pl-11 pr-4 text-[var(--content-primary)] text-sm font-light placeholder-[var(--content-muted)] focus:outline-none focus:border-[var(--border-default)] transition-colors duration-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="register-email" className="block text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-2">Email</label>
              <div className="relative">
                <Envelope size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--content-muted)]" />
                <input
                  id="register-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                  className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-3.5 pl-11 pr-4 text-[var(--content-primary)] text-sm font-light placeholder-[var(--content-muted)] focus:outline-none focus:border-[var(--border-default)] transition-colors duration-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="register-password" className="block text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-2">
                Contrasena
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--content-muted)]" />
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-3.5 pl-11 pr-12 text-[var(--content-primary)] text-sm font-light placeholder-[var(--content-muted)] focus:outline-none focus:border-[var(--border-default)] transition-colors duration-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors text-xs"
                >
                  {showPassword ? 'Ocultar' : 'Ver'}
                </button>
              </div>

              {/* Password requirements */}
              {password.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3 space-y-1"
                >
                  {passwordRequirements.map((req, i) => {
                    const passed = req.test(password)
                    return (
                      <div
                        key={i}
                        className={`flex items-center gap-2 text-xs ${
                          passed ? 'text-green-400' : 'text-[var(--content-muted)]'
                        }`}
                      >
                        {passed ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <X className="w-3 h-3" />
                        )}
                        {req.label}
                      </div>
                    )
                  })}
                </motion.div>
              )}
            </div>

            <div>
              <label htmlFor="register-confirm" className="block text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-2">
                Confirmar contrasena
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--content-muted)]" />
                <input
                  id="register-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className={`w-full bg-transparent border rounded-full py-3.5 pl-11 pr-4 text-[var(--content-primary)] text-sm font-light placeholder-[var(--content-muted)] focus:outline-none transition-colors duration-400 ${
                    confirmPassword.length > 0
                      ? passwordsMatch
                        ? 'border-green-500'
                        : 'border-red-500'
                      : 'border-[var(--border-subtle)] focus:border-[var(--border-default)]'
                  }`}
                />
              </div>
              {confirmPassword.length > 0 && !passwordsMatch && (
                <p className="text-red-400 text-xs mt-2">Las contrasenas no coinciden</p>
              )}
            </div>

            {conflictCode === 'exists' && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[var(--feedback-error)] text-sm font-light text-center">
                Este email ya tiene una cuenta.{' '}
                <Link href="/auth/login" className="underline hover:opacity-80">Inicia sesión aquí</Link>
              </motion.p>
            )}

            {conflictCode === 'oauth_account' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-light text-center space-y-2">
                <p className="text-[var(--feedback-error)]">Esta cuenta fue creada con Google.</p>
                <button
                  type="button"
                  onClick={handleGoogleRegister}
                  className="text-[var(--accent)] underline hover:opacity-80"
                >
                  Continuar con Google
                </button>
              </motion.div>
            )}

            {conflictCode === 'unverified' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-light text-center space-y-2">
                {resendSent ? (
                  <p className="text-green-400">Email de verificación reenviado. Revisa tu bandeja.</p>
                ) : (
                  <>
                    <p className="text-[var(--feedback-error)]">Esta cuenta aún no está verificada.</p>
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      disabled={resendLoading}
                      className="text-[var(--accent)] underline hover:opacity-80 disabled:opacity-50"
                    >
                      {resendLoading ? 'Enviando...' : 'Reenviar email de verificación'}
                    </button>
                  </>
                )}
              </motion.div>
            )}

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[var(--feedback-error)] text-sm font-light text-center"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={isLoading || !passwordMeetsRequirements || !passwordsMatch}
              className="w-full bg-[var(--accent)] text-[var(--gray-950)] font-light text-sm py-3.5 px-4 rounded-full hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <SpinnerGap size={16} className="animate-spin" />
                  Creando cuenta...
                </>
              ) : (
                'Crear cuenta'
              )}
            </button>
          </form>

          {/* Login link */}
          <p className="text-[var(--content-muted)] font-light text-center mt-6 text-sm">
            Ya tienes cuenta?{' '}
            <Link href="/auth/login" className="text-[var(--accent)] hover:underline">
              Inicia sesion
            </Link>
          </p>
        </div>

        {/* Back link */}
        <div className="text-center mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500"
          >
            <ArrowLeft size={14} />
            <span className="text-[11px] uppercase tracking-[0.1em]">Volver al inicio</span>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
