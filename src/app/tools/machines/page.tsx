'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, ArrowLeft, X } from '@phosphor-icons/react'
import Link from 'next/link'
import { jomorEase } from '@/lib/motion'
import {
  MACHINE_TUTORIALS,
  HIP_HOP_STYLES,
  MACHINE_LABELS,
  getMachineTutorialsByMachine,
} from '@/data/machines'
import { VideoEmbed } from '@/components/lesson/VideoEmbed'
import type { MachineType, MachineTutorial } from '@/types'

// ────────────────────────────────────────────────────
// CONSTANTS
// ────────────────────────────────────────────────────

const MACHINES: { id: MachineType; emoji: string; color: string }[] = [
  { id: 'mpc',        emoji: '🎛️', color: 'border-amber-500/30 text-amber-400' },
  { id: 'sp404',      emoji: '📼', color: 'border-violet-500/30 text-violet-400' },
  { id: 'roland404',  emoji: '🎹', color: 'border-cyan-500/30 text-cyan-400' },
  { id: 'akai-force', emoji: '⚡', color: 'border-orange-500/30 text-orange-400' },
  { id: 'maschine',   emoji: '🖤', color: 'border-[var(--border-strong)]/30 text-[var(--content-primary)]' },
]

const LEVEL_COLORS: Record<string, string> = {
  Toy:    'bg-[var(--surface-elevated)] text-[var(--content-primary)]',
  Writer: 'bg-amber-500/20 text-amber-400',
  King:   'bg-orange-500/20 text-orange-400',
  Legend: 'bg-red-500/20 text-red-400',
}

const STYLE_COLORS: Record<string, string> = {
  'boom-bap':   'text-amber-400',
  'trap':       'text-cyan-400',
  'lo-fi':      'text-violet-400',
  'jazz-rap':   'text-green-400',
  'conscious':  'text-orange-400',
  'cloud-rap':  'text-pink-400',
  'drill':      'text-red-400',
}

// ────────────────────────────────────────────────────
// PAGE
// ────────────────────────────────────────────────────

export default function MachinesPage() {
  const [activeMachine, setActiveMachine] = useState<MachineType>('mpc')
  const [activeTab, setActiveTab] = useState<'tutorials' | 'styles'>('tutorials')
  const [selectedTutorial, setSelectedTutorial] = useState<MachineTutorial | null>(null)

  const tutorials = getMachineTutorialsByMachine(activeMachine)

  function handleMachineChange(machine: MachineType) {
    setActiveMachine(machine)
    setSelectedTutorial(null)
  }

  return (
    <div className="min-h-screen bg-[var(--surface-base)]">
      {/* Header */}
      <header className="flex items-center gap-4 px-6 py-4 border-b border-[var(--border-subtle)]">
        <Link
          href="/doforlove/production"
          className="flex items-center gap-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors text-sm"
        >
          <ArrowLeft size={16} />
          Producción
        </Link>
        <div>
          <p className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-widest">Set Skills</p>
          <h1 className="text-base font-light text-[var(--content-primary)]">
            Tutoriales de <span className="italic text-[var(--accent)]">Máquinas</span>
          </h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Tab toggle */}
        <div className="flex gap-1 p-1 bg-[var(--surface-raised)] rounded-xl inline-flex mb-10">
          {(['tutorials', 'styles'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-light transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-[var(--accent)] text-[var(--content-inverse)]'
                  : 'text-[var(--content-secondary)] hover:text-[var(--content-primary)]'
              }`}
            >
              {tab === 'tutorials' ? 'Tutoriales' : 'Estilos de Hip Hop'}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'tutorials' ? (
            <motion.div
              key="tutorials"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: jomorEase }}
            >
              {/* Machine selector */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
                {MACHINES.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => handleMachineChange(m.id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all duration-300 ${
                      activeMachine === m.id
                        ? `${m.color} bg-[var(--surface-raised)]`
                        : 'border-[var(--border-default)] text-[var(--content-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--content-primary)]'
                    }`}
                  >
                    <span className="text-2xl">{m.emoji}</span>
                    <span className="text-[11px] font-light text-center leading-tight">
                      {MACHINE_LABELS[m.id]}
                    </span>
                  </button>
                ))}
              </div>

              {/* Video player */}
              <AnimatePresence>
                {selectedTutorial && (
                  <motion.div
                    key={selectedTutorial.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: jomorEase }}
                    className="mb-8 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl overflow-hidden"
                  >
                    <div className="flex items-start justify-between p-4 pb-0">
                      <div>
                        <h3 className="text-sm font-light text-[var(--content-primary)]">{selectedTutorial.title}</h3>
                        <p className="text-xs text-[var(--content-secondary)] mt-0.5">{selectedTutorial.description}</p>
                      </div>
                      <button
                        onClick={() => setSelectedTutorial(null)}
                        className="p-1.5 text-[var(--content-tertiary)] hover:text-[var(--content-primary)] transition-colors rounded-lg hover:bg-[var(--surface-overlay)] ml-4 flex-shrink-0"
                        aria-label="Cerrar video"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="p-4">
                      <VideoEmbed videoId={selectedTutorial.videoId} title={selectedTutorial.title} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tutorial list */}
              <div>
                <h2 className="text-xl font-extralight text-[var(--content-primary)] mb-6">
                  {MACHINE_LABELS[activeMachine]}
                  <span className="text-sm text-[var(--content-tertiary)] ml-3 font-light">
                    {tutorials.length} tutoriales
                  </span>
                </h2>

                <div className="space-y-3">
                  {tutorials.map((tutorial, i) => (
                    <motion.div
                      key={tutorial.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.3, ease: jomorEase }}
                      className={`flex items-start gap-4 p-5 bg-[var(--surface-raised)] border rounded-2xl transition-colors group ${
                        selectedTutorial?.id === tutorial.id
                          ? 'border-[var(--accent)]/40'
                          : 'border-[var(--border-default)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {/* Number */}
                      <span className="text-2xl font-mono text-[var(--content-muted)] w-8 flex-shrink-0 leading-none mt-0.5">
                        {String(i + 1).padStart(2, '0')}
                      </span>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className="text-sm font-light text-[var(--content-primary)]">{tutorial.title}</h3>
                          <span className={`text-[9px] px-2 py-0.5 rounded-full font-light uppercase tracking-wider ${LEVEL_COLORS[tutorial.level]}`}>
                            {tutorial.level}
                          </span>
                          {tutorial.style && (
                            <span className={`text-[10px] font-light ${STYLE_COLORS[tutorial.style]}`}>
                              {tutorial.style}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[var(--content-secondary)] font-light leading-relaxed">
                          {tutorial.description}
                        </p>
                      </div>

                      {/* Play button */}
                      <button
                        onClick={() => setSelectedTutorial(tutorial)}
                        className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--surface-overlay)] group-hover:bg-[var(--accent)] flex items-center justify-center transition-all duration-300"
                        aria-label={`Ver ${tutorial.title}`}
                      >
                        <Play
                          size={14}
                          weight="fill"
                          className="text-[var(--content-secondary)] group-hover:text-[var(--content-inverse)] transition-colors duration-300 ml-0.5"
                        />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="styles"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: jomorEase }}
            >
              <h2 className="text-xl font-extralight text-[var(--content-primary)] mb-8">
                Estilos de Hip Hop
                <span className="text-sm text-[var(--content-tertiary)] ml-3 font-light">
                  {HIP_HOP_STYLES.length} estilos
                </span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {HIP_HOP_STYLES.map((style, i) => (
                  <motion.details
                    key={style.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.3, ease: jomorEase }}
                    className="group bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl overflow-hidden"
                  >
                    <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-[var(--surface-overlay)] transition-colors">
                      <div className="flex items-center gap-3">
                        <span className={`text-lg font-extralight ${STYLE_COLORS[style.id] || 'text-[var(--content-primary)]'}`}>
                          {style.label}
                        </span>
                        <span className="text-xs text-[var(--content-tertiary)] font-mono">
                          {style.bpmRange[0]}–{style.bpmRange[1]} BPM
                        </span>
                      </div>
                      <span className="text-xs text-[var(--content-tertiary)]">{style.era}</span>
                    </summary>

                    <div className="px-5 pb-5 border-t border-[var(--border-default)]/50">
                      <p className="text-sm text-[var(--content-secondary)] font-light leading-relaxed mt-4 mb-4">
                        {style.description}
                      </p>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-[var(--content-tertiary)] mb-2">Referentes</p>
                          <ul className="space-y-1">
                            {style.referentes.map((r) => (
                              <li key={r} className="text-xs text-[var(--content-secondary)] font-light">{r}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-[var(--content-tertiary)] mb-2">Productores</p>
                          <ul className="space-y-1">
                            {style.productores.map((p) => (
                              <li key={p} className="text-xs text-[var(--content-secondary)] font-light">{p}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-4">
                        <p className="text-[10px] uppercase tracking-widest text-[var(--content-tertiary)] mb-2">Características</p>
                        <ul className="space-y-1.5">
                          {style.caracteristicas.map((c) => (
                            <li key={c} className="text-xs text-[var(--content-secondary)] font-light flex items-start gap-2">
                              <span className="text-[var(--content-tertiary)] mt-0.5">—</span>
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.details>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
