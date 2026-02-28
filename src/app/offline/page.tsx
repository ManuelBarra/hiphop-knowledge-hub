'use client'

import { WifiSlash, ArrowsClockwise } from '@phosphor-icons/react'

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center mx-auto mb-6">
          <WifiSlash size={40} className="text-zinc-500" />
        </div>

        <h1 className="text-3xl font-bold text-white mb-4">
          Sin Conexion
        </h1>

        <p className="text-zinc-400 mb-8">
          Parece que no tienes conexion a internet. Algunas funciones pueden no estar disponibles.
        </p>

        <button
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 bg-purple-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-purple-600 transition-colors"
        >
          <ArrowsClockwise size={20} />
          Reintentar
        </button>

        <p className="text-sm text-zinc-600 mt-8">
          Hip Hop Knowledge Hub funciona mejor con conexion a internet,
          pero algunas lecciones que ya visitaste pueden estar disponibles offline.
        </p>
      </div>
    </div>
  )
}
