import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 — Página no encontrada',
}

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] mb-4">404</p>
      <h1 className="text-3xl font-extralight text-[var(--content-primary)] mb-3 tracking-tight">
        Página no encontrada
      </h1>
      <p className="text-[var(--content-secondary)] font-light max-w-sm mb-8">
        Esta página no existe o fue movida. Comprueba la URL o regresa al inicio.
      </p>
      <Link
        href="/"
        className="px-5 py-2.5 bg-[var(--accent)] text-[var(--gray-950)] text-sm font-light rounded-full hover:opacity-90 transition-opacity"
      >
        Volver al inicio
      </Link>
    </div>
  )
}
