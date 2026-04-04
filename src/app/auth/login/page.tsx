'use client'

import { useState, useEffect, Suspense } from 'react'
import { signIn, useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Envelope, Lock, SpinnerGap, ArrowLeft } from '@phosphor-icons/react'
import Link from 'next/link'
import { jomorEase } from '@/lib/motion'

function LoginForm() {
  const { status } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get('callbackUrl') ?? '/doforlove'

  // Redirect already-authenticated users (e.g. after Google OAuth)
  useEffect(() => {
    if (status === 'authenticated') {
      router.replace(callbackUrl)
    }
  }, [status, router, callbackUrl])
  const urlError = searchParams.get('error')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(
    urlError === 'use_credentials'
      ? 'Esta cuenta usa email y contraseña. Inicia sesión con tus datos.'
      : urlError === 'OAuthAccountNotLinked'
      ? 'Este email ya tiene una cuenta. Inicia sesión con tu contraseña.'
      : ''
  )

  const handleCredentialsLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        if (result.error === 'email_not_verified') {
          setError('Debes verificar tu email antes de entrar. Revisa tu bandeja de entrada.')
        } else if (result.error === 'use_google') {
          setError('Esta cuenta fue creada con Google. Usa el botón "Continuar con Google".')
        } else if (result.error.startsWith('account_locked')) {
          const secs = parseInt(result.error.split(':')[1] ?? '900', 10)
          const mins = Math.ceil(secs / 60)
          setError(`Demasiados intentos fallidos. Inténtalo de nuevo en ${mins} minutos.`)
        } else {
          setError('Email o contraseña incorrectos.')
        }
      } else {
        router.push(callbackUrl)
        router.refresh()
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : ''
      if (message.includes('email_not_verified')) {
        setError('Debes verificar tu email antes de entrar. Revisa tu bandeja de entrada.')
      } else if (message.includes('use_google')) {
        setError('Esta cuenta fue creada con Google. Usa el botón "Continuar con Google".')
      } else if (message.includes('account_locked')) {
        const match = message.match(/account_locked:(\d+)/)
        const mins = Math.ceil(parseInt(match?.[1] ?? '900', 10) / 60)
        setError(`Demasiados intentos fallidos. Inténtalo de nuevo en ${mins} minutos.`)
      } else {
        setError('Ocurrió un error. Intenta de nuevo.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    signIn('google', { callbackUrl })
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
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
            Esto sigue aquí
          </h1>
          <p className="text-[var(--content-muted)] font-light mt-3">
            Continúa tu camino en la cultura
          </p>
        </div>

        {/* Login Card */}
        <div className="border border-[var(--border-subtle)] rounded-lg p-8">
          {/* Google Login */}
          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 bg-white text-gray-800 border border-gray-200 font-light text-sm py-3.5 px-4 rounded-full hover:bg-gray-50 transition-colors duration-400"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continuar con Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-[var(--border-subtle)]" />
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-wider font-light">o con email</span>
            <div className="flex-1 h-px bg-[var(--border-subtle)]" />
          </div>

          {/* Credentials Form */}
          <form onSubmit={handleCredentialsLogin} className="space-y-5">
            <div>
              <label htmlFor="login-email" className="block text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-2">Email</label>
              <div className="relative">
                <Envelope size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--content-muted)]" />
                <input
                  id="login-email"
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
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="login-password" className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em]">
                  Contrasena
                </label>
                <Link
                  href="/auth/reset-password"
                  className="text-[11px] text-[var(--accent)] hover:underline"
                >
                  Olvidaste tu contrasena?
                </Link>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--content-muted)]" />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-3.5 pl-11 pr-4 text-[var(--content-primary)] text-sm font-light placeholder-[var(--content-muted)] focus:outline-none focus:border-[var(--border-default)] transition-colors duration-400"
                />
              </div>
            </div>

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
                  Entrando...
                </>
              ) : (
                'Entrar'
              )}
            </button>
          </form>

          {/* Register link */}
          <p className="text-[var(--content-muted)] font-light text-center mt-6 text-sm">
            No tienes cuenta?{' '}
            <Link href="/auth/register" className="text-[var(--accent)] hover:underline">
              Registrate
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

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
