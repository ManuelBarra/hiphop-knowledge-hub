'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Envelope, Lock, SpinnerGap, ArrowLeft, CheckCircle, XCircle, Check, X } from '@phosphor-icons/react'
import Link from 'next/link'
import { jomorEase } from '@/lib/motion'

const passwordRequirements = [
  { label: 'Al menos 8 caracteres', test: (p: string) => p.length >= 8 },
  { label: 'Una letra mayúscula', test: (p: string) => /[A-Z]/.test(p) },
  { label: 'Una letra minúscula', test: (p: string) => /[a-z]/.test(p) },
  { label: 'Un número', test: (p: string) => /[0-9]/.test(p) },
]

function ResetPasswordContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const token = searchParams.get('token')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [tokenValid, setTokenValid] = useState<boolean | null>(null)

  // Verify token on mount if present
  useEffect(() => {
    if (token) {
      verifyToken()
    }
  }, [token])

  const verifyToken = async () => {
    try {
      const res = await fetch(`/api/auth/reset-password?token=${token}`)
      const data = await res.json()
      setTokenValid(data.valid)
      if (!data.valid) {
        setError(data.error || 'Token invalido')
      }
    } catch {
      setTokenValid(false)
      setError('Error al verificar el token')
    }
  }

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (res.ok) {
        setSuccess(true)
      } else {
        setError(data.error || 'Error al enviar el email')
      }
    } catch {
      setError('Error de conexión. Intenta de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden')
      return
    }

    const allMet = passwordRequirements.every(r => r.test(password))
    if (!allMet) {
      setError('La contraseña no cumple los requisitos')
      return
    }

    setIsLoading(true)

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      })

      const data = await res.json()

      if (res.ok) {
        setSuccess(true)
        setTimeout(() => {
          router.push('/auth/login')
        }, 3000)
      } else {
        setError(data.error || 'Error al restablecer la contrasena')
      }
    } catch {
      setError('Error de conexión. Intenta de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  // Success state for email sent
  if (success && !token) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--feedback-success)]/10 flex items-center justify-center">
          <CheckCircle size={32} className="text-[var(--feedback-success)]" />
        </div>
        <h2 className="text-2xl font-extralight text-[var(--content-primary)] mb-3">Email enviado</h2>
        <p className="text-[var(--content-muted)] font-light mb-8">
          Si tu email esta registrado, recibiras un enlace para restablecer tu contrasena.
          Revisa tu bandeja de entrada.
        </p>
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-2 text-[var(--accent)] hover:underline"
        >
          <ArrowLeft size={16} />
          Volver al login
        </Link>
      </motion.div>
    )
  }

  // Success state for password reset
  if (success && token) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--feedback-success)]/10 flex items-center justify-center">
          <CheckCircle size={32} className="text-[var(--feedback-success)]" />
        </div>
        <h2 className="text-2xl font-extralight text-[var(--content-primary)] mb-3">Contrasena actualizada</h2>
        <p className="text-[var(--content-muted)] font-light mb-8">
          Tu contrasena ha sido restablecida exitosamente.
          Redirigiendo al login...
        </p>
        <SpinnerGap size={24} className="animate-spin mx-auto text-[var(--accent)]" />
      </motion.div>
    )
  }

  // Invalid token state
  if (token && tokenValid === false) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--feedback-error)]/10 flex items-center justify-center">
          <XCircle size={32} className="text-[var(--feedback-error)]" />
        </div>
        <h2 className="text-2xl font-extralight text-[var(--content-primary)] mb-3">Enlace invalido</h2>
        <p className="text-[var(--content-muted)] font-light mb-8">
          {error || 'Este enlace de restablecimiento es invalido o ha expirado.'}
        </p>
        <Link
          href="/auth/reset-password"
          className="inline-block bg-[var(--accent)] text-[var(--gray-950)] font-light text-sm py-3 px-6 rounded-full hover:opacity-90 transition-opacity"
        >
          Solicitar nuevo enlace
        </Link>
      </motion.div>
    )
  }

  // Loading token verification
  if (token && tokenValid === null) {
    return (
      <div className="flex items-center justify-center py-12">
        <SpinnerGap size={32} className="animate-spin text-[var(--accent)]" />
      </div>
    )
  }

  // Form: Request reset (no token) or Set new password (valid token)
  return (
    <>
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-6">
          Hip Hop for Life
        </span>
        <h1 className="text-[clamp(2rem,4vw,3.5rem)] font-extralight text-[var(--content-primary)] tracking-tight">
          {token ? 'Nueva contrasena' : 'Recuperar cuenta'}
        </h1>
        <p className="text-[var(--content-muted)] font-light mt-3">
          {token
            ? 'Crea una nueva contrasena para tu cuenta'
            : 'Te enviaremos un enlace para restablecer tu contrasena'}
        </p>
      </div>

      {/* Form Card */}
      <div className="border border-[var(--border-subtle)] rounded-lg p-8">
        <form onSubmit={token ? handleResetPassword : handleRequestReset} className="space-y-5">
          {!token ? (
            // Request reset form
            <div>
              <label htmlFor="reset-email" className="block text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-2">
                Email
              </label>
              <div className="relative">
                <Envelope size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--content-muted)]" />
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                  className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-3.5 pl-11 pr-4 text-[var(--content-primary)] text-sm font-light placeholder-[var(--content-muted)] focus:outline-none focus:border-[var(--border-default)] transition-colors duration-400"
                />
              </div>
            </div>
          ) : (
            // Set new password form
            <>
              <div>
                <label htmlFor="reset-new-password" className="block text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-2">
                  Nueva contrasena
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--content-muted)]" />
                  <input
                    id="reset-new-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-3.5 pl-11 pr-4 text-[var(--content-primary)] text-sm font-light placeholder-[var(--content-muted)] focus:outline-none focus:border-[var(--border-default)] transition-colors duration-400"
                  />
                </div>
                {password.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-3 space-y-1"
                  >
                    {passwordRequirements.map((req, i) => {
                      const passed = req.test(password)
                      return (
                        <div key={i} className={`flex items-center gap-2 text-xs ${passed ? 'text-green-400' : 'text-[var(--content-muted)]'}`}>
                          {passed ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                          {req.label}
                        </div>
                      )
                    })}
                  </motion.div>
                )}
              </div>

              <div>
                <label htmlFor="reset-confirm-password" className="block text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-2">
                  Confirmar contrasena
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--content-muted)]" />
                  <input
                    id="reset-confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-3.5 pl-11 pr-4 text-[var(--content-primary)] text-sm font-light placeholder-[var(--content-muted)] focus:outline-none focus:border-[var(--border-default)] transition-colors duration-400"
                  />
                </div>
              </div>
            </>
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
            disabled={isLoading}
            className="w-full bg-[var(--accent)] text-[var(--gray-950)] font-light text-sm py-3.5 px-4 rounded-full hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <SpinnerGap size={16} className="animate-spin" />
                {token ? 'Actualizando...' : 'Enviando...'}
              </>
            ) : token ? (
              'Actualizar contrasena'
            ) : (
              'Enviar enlace'
            )}
          </button>
        </form>

        {/* Login link */}
        <p className="text-[var(--content-muted)] font-light text-center mt-6 text-sm">
          Recordaste tu contrasena?{' '}
          <Link href="/auth/login" className="text-[var(--accent)] hover:underline">
            Iniciar sesion
          </Link>
        </p>
      </div>
    </>
  )
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: jomorEase }}
        className="w-full max-w-md"
      >
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-12">
              <SpinnerGap size={32} className="animate-spin text-[var(--accent)]" />
            </div>
          }
        >
          <ResetPasswordContent />
        </Suspense>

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
