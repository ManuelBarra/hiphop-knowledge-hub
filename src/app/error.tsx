'use client'

import { useEffect } from 'react'
import Link from 'next/link'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] mb-4">Error</p>
      <h1 className="text-3xl font-extralight text-[var(--content-primary)] mb-3 tracking-tight">
        Algo salió mal
      </h1>
      <p className="text-[var(--content-secondary)] font-light max-w-sm mb-8">
        Ocurrió un error inesperado. Puedes intentar de nuevo o volver al inicio.
      </p>
      <div className="flex items-center gap-4">
        <button
          onClick={reset}
          className="px-5 py-2.5 bg-[var(--accent)] text-[var(--gray-950)] text-sm font-light rounded-full hover:opacity-90 transition-opacity"
        >
          Intentar de nuevo
        </button>
        <Link
          href="/"
          className="px-5 py-2.5 border border-[var(--border-default)] text-[var(--content-secondary)] text-sm font-light rounded-full hover:border-[var(--border-strong)] hover:text-[var(--content-primary)] transition-colors"
        >
          Ir al inicio
        </Link>
      </div>
    </div>
  )
}
