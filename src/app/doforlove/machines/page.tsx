'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, CaretDown } from '@phosphor-icons/react'
import { jomorEase } from '@/lib/motion'
import {
  HIP_HOP_STYLES,
  MACHINE_LABELS,
  getMachineTutorialsByMachine,
} from '@/data/machines'
import { VideoEmbed } from '@/components/lesson/VideoEmbed'
import PageHeader from '@/components/PageHeader'
import type { MachineType } from '@/types'

const MACHINES: { id: MachineType; emoji: string; color: string }[] = [
  { id: 'mpc',        emoji: '🎛️', color: 'border-amber-500/30 text-amber-400' },
  { id: 'sp404',      emoji: '📼', color: 'border-violet-500/30 text-violet-400' },
  { id: 'roland404',  emoji: '🎹', color: 'border-cyan-500/30 text-cyan-400' },
  { id: 'akai-force', emoji: '⚡', color: 'border-orange-500/30 text-orange-400' },
  { id: 'maschine',   emoji: '🖤', color: 'border-[var(--border-strong)]/30 text-[var(--content-primary)]' },
]

const LEVEL_COLORS: Record<string, string> = {
  Toy:    'bg-[var(--surface-elevated)] text-[var(--content-secondary)]',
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

export default function MachinesPage() {
  const [activeMachine, setActiveMachine] = useState<MachineType>('mpc')
  const [activeTab, setActiveTab] = useState<'tutorials' | 'styles'>('tutorials')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const tutorials = getMachineTutorialsByMachine(activeMachine)

  function handleMachineChange(machine: MachineType) {
    setActiveMachine(machine)
    setExpandedId(null)
  }

  function toggleExpand(id: string) {
    setExpandedId(prev => prev === id ? null : id)
  }

  return (
    <div className="min-h-screen bg-[var(--surface-base)]">
      <PageHeader
        backHref="/doforlove"
        backLabel="Do It For Love"
        overline="Set Skills — Exclusivo"
        title={<>Tutoriales de <span className="italic text-[var(--accent)]">Máquinas</span></>}
        description="Domina el hardware. MPC, SP-404, Roland 404, Akai Force, Maschine. Aprende a cada máquina por nivel y estilo de produccion."
      />

      <div className="max-w-5xl mx-auto px-6 pb-24">
        {/* Tab toggle */}
        <div className="flex gap-1 p-1 bg-[var(--surface-raised)] rounded-xl w-fit mb-10">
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

              {/* Tutorial list — accordion */}
              <div>
                <h2 className="text-xl font-extralight text-[var(--content-primary)] mb-6">
                  {MACHINE_LABELS[activeMachine]}
                  <span className="text-sm text-[var(--content-tertiary)] ml-3 font-light">
                    {tutorials.length} tutoriales
                  </span>
                </h2>

                <div className="space-y-2">
                  {tutorials.map((tutorial, i) => {
                    const isOpen = expandedId === tutorial.id
                    return (
                      <motion.div
                        key={tutorial.id}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.3, ease: jomorEase }}
                        className={`bg-[var(--surface-raised)] border rounded-2xl overflow-hidden transition-colors duration-300 ${
                          isOpen
                            ? 'border-[var(--accent)]/40'
                            : 'border-[var(--border-default)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {/* Header row — always visible */}
                        <button
                          onClick={() => toggleExpand(tutorial.id)}
                          className="w-full flex items-start gap-4 p-5 text-left group"
                          aria-expanded={isOpen}
                        >
                          {/* Number */}
                          <span className="text-xl font-mono text-[var(--content-muted)] w-8 flex-shrink-0 leading-none mt-0.5">
                            {String(i + 1).padStart(2, '0')}
                          </span>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <h3 className={`text-sm font-light transition-colors duration-300 ${isOpen ? 'text-[var(--accent)]' : 'text-[var(--content-primary)] group-hover:text-[var(--accent)]'}`}>
                                {tutorial.title}
                              </h3>
                              <span className={`text-[9px] px-2 py-0.5 rounded-full font-light uppercase tracking-wider ${LEVEL_COLORS[tutorial.level]}`}>
                                {tutorial.level}
                              </span>
                              {tutorial.style && (
                                <span className={`text-[10px] font-light ${STYLE_COLORS[tutorial.style]}`}>
                                  {tutorial.style}
                                </span>
                              )}
                            </div>
                            {/* Description — always visible */}
                            <p className="text-xs text-[var(--content-secondary)] font-light leading-relaxed">
                              {tutorial.description}
                            </p>
                          </div>

                          {/* Expand indicator */}
                          <div className="flex-shrink-0 flex items-center gap-2 mt-0.5">
                            <motion.div
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{ duration: 0.3, ease: jomorEase }}
                            >
                              <CaretDown
                                size={16}
                                className={`transition-colors duration-300 ${isOpen ? 'text-[var(--accent)]' : 'text-[var(--content-muted)] group-hover:text-[var(--content-primary)]'}`}
                              />
                            </motion.div>
                          </div>
                        </button>

                        {/* Expanded content — video */}
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              key="video"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.4, ease: jomorEase }}
                            >
                              <div className="px-5 pb-5 border-t border-[var(--border-default)]/50 pt-4">
                                <VideoEmbed
                                  videoId={tutorial.videoId}
                                  title={tutorial.title}
                                />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )
                  })}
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
