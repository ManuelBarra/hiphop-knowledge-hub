'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, User, ArrowRight, ArrowLeft, Microphone, Play } from '@phosphor-icons/react'
import type { Beat, RoundType } from '@/types'
import { useFreestyleStore } from '@/stores/freestyle-store'
import { createRoundConfig, ROUND_PRESETS } from '@/data/freestyle/rounds'
import { RoundSelector } from './RoundSelector'
import { BeatSelector } from './BeatSelector'

interface SessionConfigProps {
  onStart: () => void
  previewingBeatId: string | null
  isPreviewLoading: boolean
  onPreview: (beat: Beat) => void
  onStopPreview: () => void
}

type Step = 'mode' | 'beat' | 'rounds' | 'summary'

export function SessionConfig({ onStart, previewingBeatId, isPreviewLoading, onPreview, onStopPreview }: SessionConfigProps) {
  const [step, setStep] = useState<Step>('mode')

  const mode = useFreestyleStore((s) => s.mode)
  const setMode = useFreestyleStore((s) => s.setMode)
  const beatId = useFreestyleStore((s) => s.beatId)
  const setBeatId = useFreestyleStore((s) => s.setBeatId)
  const rounds = useFreestyleStore((s) => s.rounds)
  const setRounds = useFreestyleStore((s) => s.setRounds)
  const addRound = useFreestyleStore((s) => s.addRound)
  const removeRound = useFreestyleStore((s) => s.removeRound)

  const [selectedTypes, setSelectedTypes] = useState<RoundType[]>([])

  const handleToggleRound = useCallback((type: RoundType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    )
  }, [])

  const handleApplyRounds = useCallback(() => {
    const newRounds = selectedTypes.map((type) => createRoundConfig(type))
    setRounds(newRounds)
  }, [selectedTypes, setRounds])

  const handlePreset = useCallback((presetKey: keyof typeof ROUND_PRESETS) => {
    const preset = ROUND_PRESETS[presetKey]
    setRounds([...preset])
    setSelectedTypes(preset.map((r) => r.type))
  }, [setRounds])

  const totalDuration = rounds.reduce((sum, r) => sum + r.durationSeconds, 0)

  const steps: Step[] = ['mode', 'beat', 'rounds', 'summary']
  const currentStepIndex = steps.indexOf(step)

  const canProceed = () => {
    if (step === 'mode') return true
    if (step === 'beat') return true // Beat is optional (acapella)
    if (step === 'rounds') return rounds.length > 0
    return true
  }

  const nextStep = () => {
    onStopPreview() // Stop any playing preview when navigating
    if (step === 'rounds' && selectedTypes.length > 0 && rounds.length === 0) {
      handleApplyRounds()
    }
    const next = steps[currentStepIndex + 1]
    if (next) setStep(next)
  }

  const prevStep = () => {
    onStopPreview()
    const prev = steps[currentStepIndex - 1]
    if (prev) setStep(prev)
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Hero image */}
      <div className="relative w-full h-48 sm:h-64 rounded-2xl overflow-hidden mb-8">
        <Image
          src="/freestyle-trainning.jpg"
          alt="Freestyle Training"
          fill
          className="object-cover object-top"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-base)] via-[var(--surface-base)]/30 to-transparent" />
        <div className="absolute bottom-4 left-5">
          <p className="text-xs uppercase tracking-widest text-[var(--accent)] font-medium mb-1">Freestyle Training</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--content-primary)] leading-tight">
            Entrena tu flow
          </h1>
        </div>
      </div>

      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {steps.map((s, i) => (
          <div
            key={s}
            className={`
              h-1 rounded-full transition-all
              ${i <= currentStepIndex ? 'bg-[var(--accent)]' : 'bg-[var(--border-subtle)]'}
              ${s === step ? 'w-8' : 'w-4'}
            `}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Mode */}
        {step === 'mode' && (
          <motion.div
            key="mode"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[var(--content-primary)]">Solo o con alguien</h2>
              <p className="text-sm text-[var(--content-muted)] mt-1">Define el contexto antes de encender el mic</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setMode('solo')}
                className={`
                  p-6 rounded-xl border text-center transition-all
                  ${mode === 'solo'
                    ? 'border-[var(--accent)] bg-[var(--accent)]/10'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-raised)] hover:border-[var(--border-default)]'
                  }
                `}
              >
                <User size={32} className={mode === 'solo' ? 'text-[var(--accent)] mx-auto' : 'text-[var(--content-muted)] mx-auto'} />
                <p className="mt-3 font-medium text-[var(--content-primary)]">Solo</p>
                <p className="text-xs text-[var(--content-muted)] mt-1">Sin presión. Solo tú y el beat.</p>
              </button>
              <button
                onClick={() => setMode('versus')}
                className={`
                  p-6 rounded-xl border text-center transition-all
                  ${mode === 'versus'
                    ? 'border-[var(--accent)] bg-[var(--accent)]/10'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-raised)] hover:border-[var(--border-default)]'
                  }
                `}
              >
                <Users size={32} className={mode === 'versus' ? 'text-[var(--accent)] mx-auto' : 'text-[var(--content-muted)] mx-auto'} />
                <p className="mt-3 font-medium text-[var(--content-primary)]">Versus</p>
                <p className="text-xs text-[var(--content-muted)] mt-1">Turnos. Quien tire mejor, gana.</p>
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Beat */}
        {step === 'beat' && (
          <motion.div
            key="beat"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[var(--content-primary)]">Elige el beat</h2>
              <p className="text-sm text-[var(--content-muted)] mt-1">Beats de productores reales. Escucha y elige — o acapella.</p>
            </div>

            <BeatSelector
              selectedBeatId={beatId}
              onSelect={(id) => { onStopPreview(); setBeatId(id) }}
              previewingBeatId={previewingBeatId}
              isPreviewLoading={isPreviewLoading}
              onPreview={onPreview}
            />

            {beatId && (
              <button
                onClick={() => setBeatId(null)}
                className="text-xs text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors mx-auto block"
              >
                Sin beat (acapella)
              </button>
            )}
          </motion.div>
        )}

        {/* Step 3: Rounds */}
        {step === 'rounds' && (
          <motion.div
            key="rounds"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[var(--content-primary)]">Las rondas</h2>
              <p className="text-sm text-[var(--content-muted)] mt-1">Cada tipo trabaja una habilidad diferente. Elige o usa un preset.</p>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap gap-2 justify-center">
              {(Object.keys(ROUND_PRESETS) as (keyof typeof ROUND_PRESETS)[]).map((key) => (
                <button
                  key={key}
                  onClick={() => handlePreset(key)}
                  className="px-4 py-1.5 text-xs rounded-full border border-[var(--border-subtle)]
                    text-[var(--content-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]
                    transition-all capitalize"
                >
                  {key}
                </button>
              ))}
            </div>

            <RoundSelector
              selectedTypes={selectedTypes}
              onToggle={handleToggleRound}
            />

            {/* Added rounds list */}
            {rounds.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs text-[var(--content-muted)] uppercase tracking-wider">
                  Rondas configuradas ({rounds.length})
                </p>
                {rounds.map((round, i) => (
                  <div
                    key={`${round.type}-${i}`}
                    className="flex items-center justify-between p-3 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-subtle)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-[var(--content-muted)]">{i + 1}</span>
                      <span className="text-sm text-[var(--content-primary)]">{round.label}</span>
                      <span className="text-xs text-[var(--content-tertiary)]">{round.durationSeconds}s</span>
                    </div>
                    <button
                      onClick={() => removeRound(i)}
                      className="text-xs text-[var(--content-muted)] hover:text-[var(--error)] transition-colors"
                    >
                      Quitar
                    </button>
                  </div>
                ))}
              </div>
            )}

            {selectedTypes.length > 0 && rounds.length === 0 && (
              <button
                onClick={handleApplyRounds}
                className="mx-auto block px-4 py-2 bg-[var(--accent)] text-[var(--surface-base)] rounded-lg text-sm"
              >
                Aplicar selección ({selectedTypes.length} rondas)
              </button>
            )}
          </motion.div>
        )}

        {/* Step 4: Summary */}
        {step === 'summary' && (
          <motion.div
            key="summary"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[var(--content-primary)]">Todo listo.</h2>
              <p className="text-sm text-[var(--content-muted)] mt-1">El mic está encendido. Solo falta tú.</p>
            </div>

            <div className="space-y-4 p-6 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-subtle)]">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--content-muted)]">Modo</span>
                <span className="text-[var(--content-primary)] font-medium capitalize">{mode}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--content-muted)]">Beat</span>
                <span className="text-[var(--content-primary)] font-medium">
                  {beatId ? 'Seleccionado' : 'Acapella'}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--content-muted)]">Rondas</span>
                <span className="text-[var(--content-primary)] font-medium">{rounds.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--content-muted)]">Duración total</span>
                <span className="text-[var(--content-primary)] font-medium">
                  {Math.floor(totalDuration / 60)}:{(totalDuration % 60).toString().padStart(2, '0')}
                </span>
              </div>
            </div>

            <motion.button
              onClick={onStart}
              className="w-full py-4 bg-[var(--accent)] text-[var(--surface-base)] rounded-xl
                text-lg font-bold uppercase tracking-wider
                hover:opacity-90 transition-opacity flex items-center justify-center gap-3"
              whileTap={{ scale: 0.98 }}
            >
              <Microphone size={24} weight="fill" />
              A Rapear
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8">
        <button
          onClick={prevStep}
          disabled={currentStepIndex === 0}
          className="flex items-center gap-1 text-sm text-[var(--content-muted)] hover:text-[var(--content-primary)]
            transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ArrowLeft size={14} />
          Anterior
        </button>

        {step !== 'summary' && (
          <button
            onClick={nextStep}
            disabled={!canProceed()}
            className="flex items-center gap-1 text-sm text-[var(--accent)] hover:opacity-80
              transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Siguiente
            <ArrowRight size={14} />
          </button>
        )}
      </div>
    </div>
  )
}
