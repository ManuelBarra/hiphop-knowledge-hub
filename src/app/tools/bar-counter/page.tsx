'use client'

import { useState, useTransition } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { AnalysisOutput, AnalyzerSettings } from '@/lib/bar-analyzer/types'
import { DEFAULT_SETTINGS } from '@/lib/bar-analyzer/types'
import { analyzeText } from '@/lib/bar-analyzer/analysis-pipeline'
import { SyllableDisplay } from '@/components/bar-analyzer/SyllableDisplay'

const PLACEHOLDER = `Vengo de la calle sin miedo
la verdad relativa del fuego

la mentira bonita y su suelo
sin temores perdón o remedio`

export default function BarCounterPage() {
  const [text, setText] = useState('')
  const [result, setResult] = useState<AnalysisOutput | null>(null)
  const [sinalefa, setSinalefa] = useState(true)
  const [isPending, startTransition] = useTransition()

  const settings: AnalyzerSettings = { ...DEFAULT_SETTINGS, sinalefaStrict: !sinalefa }

  function handleAnalyze() {
    const trimmed = text.trim()
    if (!trimmed) return
    startTransition(() => {
      setResult(analyzeText(trimmed, settings))
    })
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      handleAnalyze()
    }
  }

  return (
    <div className="min-h-screen bg-[var(--surface-base)]">
      {/* Header */}
      <header className="border-b border-[var(--border-default)] px-4 sm:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-baseline justify-between">
          <div>
            <h1 className="text-lg font-semibold text-[var(--content-primary)] tracking-tight">
              Cereal Bars
            </h1>
            <p className="text-xs text-[var(--content-tertiary)] mt-0.5">
              Separador de sílabas + detector de rimas para rap en español
            </p>
          </div>

          {/* Sinalefa toggle */}
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <span className="text-xs text-[var(--content-secondary)]">Sinalefa</span>
            <button
              type="button"
              role="switch"
              aria-checked={sinalefa}
              onClick={() => setSinalefa((v) => !v)}
              className={[
                'relative w-9 h-5 rounded-full transition-colors duration-200',
                sinalefa
                  ? 'bg-[var(--accent-primary,#f59e0b)]'
                  : 'bg-[var(--border-default)]',
              ].join(' ')}
            >
              <span
                className={[
                  'absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200',
                  sinalefa ? 'translate-x-4' : 'translate-x-0.5',
                ].join(' ')}
              />
            </button>
          </label>
        </div>
      </header>

      {/* Body */}
      <div className="max-w-6xl mx-auto lg:grid lg:grid-cols-2 lg:divide-x lg:divide-[var(--border-subtle)] min-h-[calc(100svh-4rem)]">

        {/* Left: Input */}
        <div className="flex flex-col p-4 sm:p-6 lg:p-8">
          <label htmlFor="lyrics" className="text-xs uppercase tracking-widest text-[var(--content-tertiary)] mb-2">
            Texto / Letra
          </label>
          <textarea
            id="lyrics"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={PLACEHOLDER}
            spellCheck={false}
            rows={16}
            className={[
              'flex-1 w-full resize-none rounded-lg border border-[var(--border-default)]',
              'bg-[var(--surface-raised)] text-[var(--content-primary)]',
              'font-mono text-sm leading-relaxed p-3',
              'placeholder:text-[var(--content-tertiary)] placeholder:font-sans',
              'focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary,#f59e0b)]',
              'transition-colors',
            ].join(' ')}
          />

          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[11px] text-[var(--content-tertiary)]">
              ⌘↵ para analizar
            </span>
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={isPending || !text.trim()}
              className={[
                'px-5 py-2 rounded-lg text-sm font-medium transition-all',
                'bg-[var(--accent-primary,#f59e0b)] text-black',
                'hover:opacity-90 active:scale-95',
                'disabled:opacity-40 disabled:cursor-not-allowed',
              ].join(' ')}
            >
              {isPending ? 'Analizando…' : 'Analizar'}
            </button>
          </div>
        </div>

        {/* Right: Output */}
        <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.2 }}
              >
                <SyllableDisplay result={result} />
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center py-16 gap-3"
              >
                <p className="text-2xl select-none">✍️</p>
                <p className="text-sm text-[var(--content-tertiary)] max-w-xs">
                  Pega tu letra y pulsa{' '}
                  <kbd className="px-1 py-0.5 rounded bg-[var(--surface-raised)] border border-[var(--border-default)] text-[11px] font-mono">
                    Analizar
                  </kbd>
                  {' '}para ver las sílabas y rimas
                </p>
                <p className="text-xs text-[var(--content-tertiary)] mt-2">
                  La última palabra de cada verso se colorea según su grupo de rima.
                  <br />
                  El símbolo <span className="font-mono">⌣</span> indica sinalefa.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
