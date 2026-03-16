'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import GraffitiWall from '@/components/GraffitiWall'
import { Plus, ArrowUpRight } from '@phosphor-icons/react'

const FILTERS = [
  { label: 'Todas', value: '' },
  { label: 'Tags', value: 'tag' },
  { label: 'Throw-ups', value: 'throwup' },
  { label: 'Piezas', value: 'piece' },
  { label: 'Wildstyle', value: 'wildstyle' },
  { label: 'Characters', value: 'character' },
]

const tips = [
  { num: '01', title: 'Canvas con física real', desc: 'Elige cap, color y presión. El spray simula el comportamiento real: chorreones, degradados, transparencias. Practica técnica antes de ir al muro.' },
  { num: '02', title: 'La comunidad puntúa', desc: 'Cada like suma XP a tu rama Graffiti. Las piezas con más votos suben al top semanal. El respeto lo da la calidad, no el tiempo en la plataforma.' },
  { num: '03', title: 'Hall of Fame', desc: 'Las piezas más votadas de cada semana entran al Hall of Fame permanente. Tu firma en el historial de la escena.' },
]

export default function GraffitiPage() {
  const [activeFilter, setActiveFilter] = useState('')
  const [stats, setStats] = useState({ total: '—', thisWeek: '—', hotCount: '—' })

  useEffect(() => {
    fetch('/api/graffiti/stats')
      .then(r => r.json())
      .then(data => setStats({
        total: String(data.total),
        thisWeek: String(data.thisWeek),
        hotCount: String(data.hotCount),
      }))
      .catch(() => {})
  }, [])

  const statItems = [
    { label: 'Piezas totales', value: stats.total },
    { label: 'Esta semana', value: stats.thisWeek },
    { label: 'Piezas HOT', value: stats.hotCount },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-16 sm:pt-20 lg:pt-24 pb-24 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-6">
            Graffiti Wall
          </span>
          <h1 className="text-[clamp(2.5rem,5vw,5.5rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight">
            Deja tu{' '}
            <span className="italic text-[var(--accent)]">Marca</span>
          </h1>
          <div className="mt-8 max-w-xl">
            <p className="text-[var(--content-secondary)] font-light leading-relaxed">
              El muro digital de la comunidad. Canvas con física de spray real,
              caps profesionales y fondos de spots de todo el mundo. Pinta,
              compártela y que la escena decida.
            </p>
          </div>

          <div className="h-px bg-[var(--border-default)] mt-16" />
        </div>
      </section>

      {/* Stats + CTA */}
      <section className="px-6 lg:px-12 pb-16">
        <div className="max-w-[90rem] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[var(--border-subtle)]">
            {statItems.map((stat) => (
              <div key={stat.label} className="py-6 px-6 first:pl-0">
                <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-2">
                  {stat.label}
                </span>
                <p className="text-2xl font-light text-[var(--content-primary)]">{stat.value}</p>
              </div>
            ))}
            <div className="py-6 px-6 flex items-center justify-center">
              <Link
                href="/graffiti/create"
                className="inline-flex items-center gap-3 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-2.5 hover:opacity-90 transition-opacity duration-400"
              >
                <Plus size={16} />
                Crear Pieza
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="px-6 lg:px-12 pb-12">
        <div className="max-w-[90rem] mx-auto">
          <div className="flex flex-wrap gap-2 py-6 border-y border-[var(--border-subtle)]">
            {FILTERS.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={activeFilter === filter.value}
                className={`text-[11px] px-4 py-2 rounded-full uppercase tracking-wider font-light transition-all duration-400 ${
                  activeFilter === filter.value
                    ? 'bg-white text-[var(--content-inverse)]'
                    : 'border border-[var(--border-subtle)] text-[var(--content-muted)] hover:text-[var(--content-primary)] hover:border-[var(--border-default)]'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto">
          <GraffitiWall style={activeFilter} />
        </div>
      </section>

      {/* Weekly Challenge */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto py-16 border-y border-[var(--border-subtle)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-[10px] px-3 py-1 border border-[var(--accent)]/30 text-[var(--accent)] rounded-full uppercase tracking-wider font-light">
                Reto Semanal
              </span>
              <h2 className="text-[clamp(1.5rem,3vw,2.75rem)] font-extralight text-[var(--content-primary)] tracking-tight mt-6">
                Tema: &ldquo;Underground&rdquo;
              </h2>
              <p className="text-[var(--content-secondary)] font-light mt-4 leading-relaxed max-w-lg">
                Crea una pieza que represente el espíritu underground del Hip Hop.
                Las 3 mejores piezas ganarán insignias especiales y XP bonus.
              </p>

              <div className="flex gap-6 mt-8 text-sm text-[var(--content-muted)] font-light">
                <span>500 XP + Oro</span>
                <span>300 XP + Plata</span>
                <span>150 XP + Bronce</span>
              </div>
            </div>
            <div className="flex justify-start md:justify-end md:items-end md:h-full">
              <Link
                href="/graffiti/create?challenge=underground"
                className="inline-flex items-center gap-3 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-3 hover:opacity-90 transition-opacity duration-400"
              >
                Participar en el Reto
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="px-6 lg:px-12 pb-32">
        <div className="max-w-[90rem] mx-auto">
          <div className="divide-y divide-[var(--border-subtle)]">
            {tips.map((tip) => (
              <div key={tip.num} className="grid grid-cols-12 gap-6 py-10 items-start">
                <div className="col-span-2 md:col-span-1">
                  <span className="text-sm text-[var(--content-muted)] font-light">{tip.num}</span>
                </div>
                <div className="col-span-10 md:col-span-11">
                  <h3 className="text-xl font-light text-[var(--content-primary)] tracking-tight mb-2">{tip.title}</h3>
                  <p className="text-sm text-[var(--content-muted)] font-light leading-relaxed max-w-lg">{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
