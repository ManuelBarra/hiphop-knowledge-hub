'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { TextAa, SpeakerHigh, Microphone, Trophy, ArrowRight } from '@phosphor-icons/react'
import { jomorEase } from '@/lib/motion'

const TOOLS = [
  {
    href: '/tools/bar-counter',
    icon: TextAa,
    label: 'Analizador de Barras',
    description:
      'Pega tu letra. En segundos: sílabas por verso, esquema de rima y Flow Score 0–100. Si algo no encaja en el beat, aquí lo ves.',
    tag: 'MCing',
    tagColor: 'text-amber-400',
  },
  {
    href: '/tools/machines',
    icon: SpeakerHigh,
    label: 'Tutoriales de Máquinas',
    description:
      'MPC, SP-404, Roland, Maschine. Tutoriales por nivel — de Toy a Legend. Aprende el hardware donde se construyó el sonido del Hip Hop.',
    tag: 'Producción',
    tagColor: 'text-orange-400',
  },
  {
    href: '/tools/freestyle',
    icon: Microphone,
    label: 'Freestyle Trainer',
    description:
      '10 beats de productores reales. Palabras aleatorias del universo Hip Hop para entrenar tu freestyle.',
    tag: 'MCing',
    tagColor: 'text-red-400',
  },
  {
    href: '/leaderboard',
    icon: Trophy,
    label: 'Ranking',
    description:
      'Cada lección, quiz y sesión de freestyle suma XP. El ranking es público. La única forma de subir es aprender.',
    tag: 'Comunidad',
    tagColor: 'text-violet-400',
  },
]

export default function SetSkillsPage() {
  return (
    <div className="min-h-screen">
      <section className="pt-16 sm:pt-20 lg:pt-24 pb-16 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: jomorEase }}
          >
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-6">
              Set Skills
            </span>
            <h1 className="text-[clamp(2.5rem,5vw,5.5rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight">
              Set{' '}
              <span className="italic text-[var(--accent)]">Skills</span>
            </h1>
            <p className="mt-6 text-[var(--content-secondary)] font-light leading-relaxed text-lg max-w-xl">
              El conocimiento sin práctica no va a ningún lado. Aquí están las herramientas para que lo que aprendes en Do It For Love lo ejecutes de verdad.
            </p>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: jomorEase, delay: 0.3 }}
            className="h-px bg-[var(--border-default)] mt-12 origin-left"
          />
        </div>
      </section>

      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {TOOLS.map((tool, i) => (
              <motion.div
                key={tool.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: jomorEase }}
              >
                <Link
                  href={tool.href}
                  className="group flex flex-col h-full p-8 lg:p-10 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-3xl hover:border-[var(--border-strong)] hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--surface-overlay)] group-hover:bg-[var(--surface-elevated)] flex items-center justify-center transition-colors duration-300">
                      <tool.icon size={22} className="text-[var(--accent)]" />
                    </div>
                    <span className={`text-[10px] uppercase tracking-widest font-light ${tool.tagColor}`}>
                      {tool.tag}
                    </span>
                  </div>

                  <h2 className="text-xl font-extralight text-[var(--content-primary)] mb-3">{tool.label}</h2>
                  <p className="text-sm text-[var(--content-muted)] font-light leading-relaxed flex-1">
                    {tool.description}
                  </p>

                  <div className="flex items-center gap-2 mt-8 text-xs text-[var(--content-secondary)] group-hover:text-[var(--content-primary)] transition-colors duration-300">
                    <span>Abrir</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
