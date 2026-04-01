'use client'

import { useState, useTransition, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession } from 'next-auth/react'
import type { AnalysisOutput, AnalyzerSettings } from '@/lib/bar-analyzer/types'
import { DEFAULT_SETTINGS } from '@/lib/bar-analyzer/types'
import { analyzeText } from '@/lib/bar-analyzer/analysis-pipeline'
import { SyllableDisplay } from '@/components/bar-analyzer/SyllableDisplay'

const PLACEHOLDER = `Vengo de la calle sin miedo
la verdad relativa del fuego

la mentira bonita y su suelo
sin temores perdón o remedio`

// ─── Minimal markdown renderer for AI feedback sections ──────────
function renderMarkdown(text: string) {
  const lines = text.split('\n')
  return lines.map((line, i) => {
    if (line.startsWith('## ')) {
      return (
        <h3 key={i} className="text-sm font-semibold text-[var(--content-primary)] mt-5 mb-1.5 first:mt-0 border-b border-[var(--border-subtle)] pb-1">
          {line.slice(3)}
        </h3>
      )
    }
    if (line.startsWith('- ') || line.startsWith('• ')) {
      return (
        <li key={i} className="text-sm text-[var(--content-secondary)] ml-4 leading-relaxed list-disc">
          {line.slice(2)}
        </li>
      )
    }
    if (line.trim() === '') {
      return <div key={i} className="h-1.5" />
    }
    return (
      <p key={i} className="text-sm text-[var(--content-secondary)] leading-relaxed">
        {line}
      </p>
    )
  })
}

export default function BarCounterPage() {
  const { data: session, status: sessionStatus } = useSession()
  const isPremium = session?.user?.isPremium ?? false

  const [text, setText] = useState('')
  const [result, setResult] = useState<AnalysisOutput | null>(null)
  const [sinalefa, setSinalefa] = useState(true)
  const [isPending, startTransition] = useTransition()

  // AI feedback state
  const [aiFeedback, setAiFeedback] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState('')
  const [showAi, setShowAi] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  // Remaining free uses (null = premium/unlimited, number = free quota)
  const [remainingUses, setRemainingUses] = useState<number | null>(null)

  // Fetch quota on mount when session is available
  useEffect(() => {
    if (sessionStatus !== 'authenticated') return
    fetch('/api/tools/ai-feedback')
      .then((r) => r.json())
      .then((data) => {
        if (data.isPremium) {
          setRemainingUses(null) // unlimited
        } else {
          setRemainingUses(data.remaining ?? 3)
        }
      })
      .catch(() => {/* ignore */})
  }, [sessionStatus])

  const settings: AnalyzerSettings = { ...DEFAULT_SETTINGS, sinalefaStrict: !sinalefa }

  function handleAnalyze() {
    const trimmed = text.trim()
    if (!trimmed) return
    setAiFeedback('')
    setAiError('')
    setShowAi(false)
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

  async function handleAiFeedback() {
    if (!result || !text.trim()) return

    abortRef.current?.abort()
    abortRef.current = new AbortController()

    setAiFeedback('')
    setAiError('')
    setAiLoading(true)
    setShowAi(true)

    try {
      const res = await fetch('/api/tools/ai-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.trim(), analysis: result }),
        signal: abortRef.current.signal,
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        // If daily limit hit, update counter to 0
        if (res.status === 429 && !isPremium) setRemainingUses(0)
        throw new Error(data.error || `Error ${res.status}`)
      }

      // Update remaining counter from response header (free users)
      const rlHeader = res.headers.get('X-RateLimit-Remaining')
      if (rlHeader !== null && !isPremium) {
        setRemainingUses(Number(rlHeader))
      }

      const reader = res.body?.getReader()
      const decoder = new TextDecoder()
      if (!reader) throw new Error('Sin respuesta del servidor')

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        setAiFeedback((prev) => prev + decoder.decode(value, { stream: true }))
      }
    } catch (err) {
      if ((err as Error).name === 'AbortError') return
      setAiError((err as Error).message || 'Error al conectar con la IA')
    } finally {
      setAiLoading(false)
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

          {/* AI Feedback button — only when there's a result */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 pt-4 border-t border-[var(--border-subtle)]"
              >
                {/* No session */}
                {sessionStatus !== 'authenticated' ? (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-subtle)]">
                    <span className="text-sm">✦</span>
                    <div>
                      <p className="text-xs font-medium text-[var(--content-secondary)]">Feedback IA</p>
                      <p className="text-[11px] text-[var(--content-tertiary)] mt-0.5">
                        <a href="/auth/signin" className="underline hover:text-[var(--accent-primary,#f59e0b)]">Inicia sesión</a> para obtener 3 análisis gratuitos al día.
                      </p>
                    </div>
                  </div>

                /* Free user — limit reached */
                ) : !isPremium && remainingUses === 0 ? (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-subtle)]">
                    <span className="text-sm">✦</span>
                    <div>
                      <p className="text-xs font-medium text-[var(--content-secondary)]">Límite diario alcanzado</p>
                      <p className="text-[11px] text-[var(--content-tertiary)] mt-0.5">
                        Has usado tus 3 análisis de hoy.{' '}
                        <a href="/pricing" className="underline hover:text-[var(--accent-primary,#f59e0b)]">Hazte Premium</a> para acceso ilimitado.
                      </p>
                    </div>
                  </div>

                /* Active button (premium or free with uses left) */
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleAiFeedback}
                      disabled={aiLoading}
                      className={[
                        'flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2',
                        'border border-[var(--border-default)] bg-[var(--surface-raised)]',
                        'text-[var(--content-primary)] hover:border-[var(--accent-primary,#f59e0b)]',
                        'hover:bg-[var(--surface-elevated,#1a1a1a)] active:scale-98',
                        'disabled:opacity-50 disabled:cursor-not-allowed',
                      ].join(' ')}
                    >
                      {aiLoading ? (
                        <>
                          <span className="w-3.5 h-3.5 rounded-full border-2 border-[var(--accent-primary,#f59e0b)] border-t-transparent animate-spin" />
                          Analizando con IA…
                        </>
                      ) : (
                        <>
                          <span className="text-base">✦</span>
                          Feedback IA
                        </>
                      )}
                    </button>
                    {/* Badge: only for free users with remaining > 0 */}
                    {!isPremium && remainingUses !== null && (
                      <span className="shrink-0 text-[10px] font-medium px-2 py-1 rounded-md bg-[var(--surface-elevated,#1a1a1a)] border border-[var(--border-subtle)] text-[var(--content-tertiary)] whitespace-nowrap">
                        {remainingUses} de 3 hoy
                      </span>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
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

                {/* AI Feedback panel */}
                <AnimatePresence>
                  {showAi && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-6 rounded-lg border border-[var(--border-default)] bg-[var(--surface-raised)] overflow-hidden"
                    >
                      {/* Panel header */}
                      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)]">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">✦</span>
                          <span className="text-xs font-semibold text-[var(--content-primary)] uppercase tracking-wider">
                            Feedback IA
                          </span>
                          {aiLoading && (
                            <span className="w-3 h-3 rounded-full border-2 border-[var(--accent-primary,#f59e0b)] border-t-transparent animate-spin" />
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            abortRef.current?.abort()
                            setShowAi(false)
                          }}
                          className="text-[var(--content-tertiary)] hover:text-[var(--content-secondary)] text-xs transition-colors"
                          aria-label="Cerrar feedback"
                        >
                          ✕
                        </button>
                      </div>

                      {/* Panel body */}
                      <div className="p-4">
                        {aiError ? (
                          <p className="text-sm text-red-400">{aiError}</p>
                        ) : aiFeedback ? (
                          <div className="space-y-0.5">
                            {renderMarkdown(aiFeedback)}
                            {aiLoading && (
                              <span className="inline-block w-1.5 h-4 bg-[var(--accent-primary,#f59e0b)] animate-pulse ml-0.5 rounded-sm" />
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-sm text-[var(--content-tertiary)]">
                            <span className="w-3.5 h-3.5 rounded-full border-2 border-[var(--accent-primary,#f59e0b)] border-t-transparent animate-spin" />
                            Conectando con la IA…
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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
