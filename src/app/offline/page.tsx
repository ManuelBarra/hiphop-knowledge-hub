'use client'

import { WifiSlash, ArrowsClockwise } from '@phosphor-icons/react'

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--surface-base)] via-[var(--surface-raised)] to-[var(--surface-base)] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-[var(--surface-overlay)] flex items-center justify-center mx-auto mb-6">
          <WifiSlash size={40} className="text-[var(--content-secondary)]" />
        </div>

        <h1 className="text-3xl font-bold text-[var(--content-primary)] mb-4">
          Sin Conexion
        </h1>

        <p className="text-[var(--content-secondary)] mb-8">
          Parece que no tienes conexion a internet. Algunas funciones pueden no estar disponibles.
        </p>

        <button
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 bg-purple-500 text-[var(--content-primary)] px-6 py-3 rounded-xl font-medium hover:bg-purple-600 transition-colors"
        >
          <ArrowsClockwise size={20} />
          Reintentar
        </button>

        <p className="text-sm text-[var(--content-tertiary)] mt-8">
          Hip Hop Knowledge Hub funciona mejor con conexion a internet,
          pero algunas lecciones que ya visitaste pueden estar disponibles offline.
        </p>
      </div>
    </div>
  )
}
