'use client'

import { useState, useEffect, useCallback, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { CheckCircle, XCircle, SpinnerGap, Envelope } from '@phosphor-icons/react'
import Link from 'next/link'

function VerifyContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const token = searchParams.get('token')
  const [status, setStatus] = useState<'verifying' | 'success' | 'error' | 'no-token'>(() => {
    // Inicialización síncrona del estado
    return token ? 'verifying' : 'no-token'
  })
  const [error, setError] = useState('')

  const verifyEmail = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
      })

      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setTimeout(() => router.push('/auth/login?verified=true'), 3000)
      } else {
        setStatus('error')
        setError(data.error || 'Error al verificar')
      }
    } catch {
      setStatus('error')
      setError('Error de conexión')
    }
  }, [token, router])

  useEffect(() => {
    if (token) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- patrón estándar para async verification
      verifyEmail()
    }
  }, [token, verifyEmail])

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-8 text-center">
          {status === 'verifying' && (
            <>
              <SpinnerGap size={64} className="text-purple-500 animate-spin mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-white mb-2">Verificando...</h1>
              <p className="text-zinc-400">Por favor espera mientras verificamos tu email.</p>
            </>
          )}

          {status === 'success' && (
            <>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', bounce: 0.5 }}
              >
                <CheckCircle size={64} weight="fill" className="text-green-500 mx-auto mb-4" />
              </motion.div>
              <h1 className="text-2xl font-bold text-white mb-2">Email Verificado!</h1>
              <p className="text-zinc-400 mb-6">
                Tu cuenta ha sido verificada exitosamente. Serás redirigido al login en unos segundos.
              </p>
              <Link
                href="/auth/login"
                className="inline-block bg-purple-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-purple-600 transition-colors"
              >
                Ir al Login
              </Link>
            </>
          )}

          {status === 'error' && (
            <>
              <XCircle size={64} weight="fill" className="text-red-500 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-white mb-2">Error de Verificación</h1>
              <p className="text-zinc-400 mb-6">{error}</p>
              <div className="space-y-3">
                <Link
                  href="/auth/login"
                  className="block bg-zinc-700 text-white px-6 py-3 rounded-xl font-medium hover:bg-zinc-600 transition-colors"
                >
                  Volver al Login
                </Link>
              </div>
            </>
          )}

          {status === 'no-token' && (
            <>
              <Envelope size={64} className="text-zinc-500 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-white mb-2">Verificación de Email</h1>
              <p className="text-zinc-400 mb-6">
                Revisa tu bandeja de entrada para el enlace de verificación.
              </p>
              <Link
                href="/auth/login"
                className="inline-block bg-purple-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-purple-600 transition-colors"
              >
                Ir al Login
              </Link>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default function VerifyPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-b from-zinc-950 to-zinc-900 flex items-center justify-center">
        <SpinnerGap size={32} className="text-purple-500 animate-spin" />
      </div>
    }>
      <VerifyContent />
    </Suspense>
  )
}
