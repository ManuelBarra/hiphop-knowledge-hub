'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { jomorEase } from '@/lib/motion'
import PageHeader from '@/components/PageHeader'

type Crew = {
  id: string
  name: string
  slug: string
  description: string | null
  totalPoints: number
  _count: { members: number }
  leader: { name: string; image: string | null }
}

export default function CrewsPage() {
  const { data: session } = useSession()
  const [crews, setCrews] = useState<Crew[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetch('/api/crews')
      .then((res) => res.json())
      .then((data) => {
        setCrews(Array.isArray(data) ? data : [])
        setIsLoading(false)
      })
      .catch((err) => {
        console.error('Failed to fetch crews:', err)
        setIsLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen">
      <PageHeader
        overline="Crews"
        title={<>El Ranking de <span className="italic text-[var(--accent)]">Crews</span></>}
        description="Fomenta el hip hop real. Crea tu Crew, une fuerzas con otros MCs, DJs o Writers y acumulen XP en conjunto."
      />

      <section className="px-6 lg:px-12 py-16">
        <div className="max-w-[70rem] mx-auto">
          {/* Create action */}
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-light text-[var(--content-primary)]">Leaderboard Global</h2>
            {session && (
              <button
                className="text-sm border border-[var(--border-subtle)] text-[var(--content-primary)] px-4 py-2 rounded-full hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-300"
                onClick={() => alert("Función para crear Crew estará disponible pronto. Revisa el terminal CLI para el progreso.")}
              >
                + Crear Crew
              </button>
            )}
          </div>

          {/* Leaderboard Table */}
          <div className="bg-[var(--surface-sunken)] border border-[var(--border-subtle)] rounded-xl overflow-hidden">
            {isLoading ? (
              <div className="p-8 text-center text-[var(--content-muted)] animate-pulse">Cargando crews...</div>
            ) : crews.length === 0 ? (
              <div className="p-8 text-center text-[var(--content-muted)]">No hay crews formadas aún. ¡Sé el primero!</div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border-default)]">
                    <th className="p-4 text-xs font-light text-[var(--content-muted)] uppercase tracking-wider">Rank</th>
                    <th className="p-4 text-xs font-light text-[var(--content-muted)] uppercase tracking-wider">Crew</th>
                    <th className="p-4 text-xs font-light text-[var(--content-muted)] uppercase tracking-wider">Miembros</th>
                    <th className="p-4 text-xs font-light text-[var(--content-muted)] uppercase tracking-wider text-right">Puntos Totales</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {crews.map((crew, index) => (
                    <motion.tr
                      key={crew.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05, ease: jomorEase }}
                      className="hover:bg-[rgba(255,255,255,0.02)] transition-colors"
                    >
                      <td className="p-4 text-sm font-bold text-[var(--content-primary)] w-16 text-center">#{index + 1}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="text-sm font-medium text-[var(--content-primary)]">{crew.name}</div>
                          {index === 0 && <span className="text-xs">👑</span>}
                        </div>
                        <div className="text-xs text-[var(--content-muted)] mt-1">{crew.description || "Representando la cultura"}</div>
                      </td>
                      <td className="p-4 text-sm text-[var(--content-secondary)] w-24 text-center">
                        {crew._count.members}
                      </td>
                      <td className="p-4 text-sm font-bold text-[var(--accent)] text-right w-32">
                        {crew.totalPoints.toLocaleString()} XP
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
