'use client'

import { useState, useTransition, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession } from 'next-auth/react'
import type { AnalysisOutput, AnalyzerSettings } from '@/lib/bar-analyzer/types'
import { DEFAULT_SETTINGS } from '@/lib/bar-analyzer/types'
import { analyzeText } from '@/lib/bar-analyzer/analysis-pipeline'
import { SyllableDisplay } from '@/components/bar-analyzer/SyllableDisplay'

const PLACEHOLDER = `Me fabrican un mito de lo que no soy
la ciudad me da el ritmo yo le doy el flow

por las noches camino lo que el día perdió
el silencio me habla aunque nadie me oyó`

// ─── Markdown renderer ───────────────────────────────────────────
function renderMarkdown(text: string) {
  const lines = text.split('\n')
  return lines.map((line, i) => {
    if (line.startsWith('## ')) {
      return (
        <h3 key={i} className="text-sm font-semibold text-[var(--content-primary)] mt-6 mb-2 first:mt-0 pb-1 border-b border-[var(--border-subtle)]">
          {line.slice(3)}
        </h3>
      )
    }
    if (line.startsWith('**') && line.endsWith('**')) {
      return (
        <p key={i} className="text-sm font-semibold text-[var(--content-primary)] mt-2">
          {line.slice(2, -2)}
        </p>
      )
    }
    if (line.startsWith('  - **') || line.startsWith('- **')) {
      // Bold label lines like "- **Antes:**"
      const content = line.replace(/^(\s*- )/, '')
      const match = content.match(/^\*\*(.+?)\*\*(.*)/)
      if (match) {
        return (
          <li key={i} className="text-sm text-[var(--content-secondary)] ml-4 leading-relaxed list-none mt-1">
            <span className="font-semibold text-[var(--content-primary)]">{match[1]}</span>
            {match[2]}
          </li>
        )
      }
    }
    if (line.startsWith('- ') || line.startsWith('• ')) {
      return (
        <li key={i} className="text-sm text-[var(--content-secondary)] ml-4 leading-relaxed list-disc">
          {line.slice(2)}
        </li>
      )
    }
    if (line.trim() === '') {
      return <div key={i} className="h-2" />
    }
    // Inline bold **text**
    const parts = line.split(/\*\*(.+?)\*\*/)
    if (parts.length > 1) {
      return (
        <p key={i} className="text-sm text-[var(--content-secondary)] leading-relaxed">
          {parts.map((p, j) => j % 2 === 1 ? <strong key={j} className="text-[var(--content-primary)]">{p}</strong> : p)}
        </p>
      )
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

  const [remainingUses, setRemainingUses] = useState<number | null>(null)

  useEffect(() => {
    if (sessionStatus !== 'authenticated') return
    fetch('/api/tools/ai-feedback')
      .then((r) => r.json())
      .then((data) => {
        setRemainingUses(data.isPremium ? null : (data.remaining ?? 3))
      })
      .catch(() => {})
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

  function handleEdit() {
    setResult(null)
    setAiFeedback('')
    setShowAi(false)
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
        if (res.status === 429 && !isPremium) setRemainingUses(0)
        throw new Error(data.error || `Error ${res.status}`)
      }

      const rlHeader = res.headers.get('X-RateLimit-Remaining')
      if (rlHeader !== null && !isPremium) setRemainingUses(Number(rlHeader))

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

  const ACCENT = 'var(--accent-primary, #f59e0b)'

  return (
    <div className="min-h-screen bg-[var(--surface-base)]">

      {/* ── Header ── */}
      <header className="border-b border-[var(--border-default)] px-4 sm:px-8 py-3.5">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-base font-semibold text-[var(--content-primary)] tracking-tight leading-none">
              Cereal Bars
            </h1>
            <p className="text-[11px] text-[var(--content-tertiary)] mt-0.5">
              Analizador de rimas y flow para MCs
            </p>
          </div>

          {/* Controls row */}
          <div className="flex items-center gap-4">
            {/* Sinalefa toggle */}
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <span className="text-xs text-[var(--content-secondary)]">Sinalefa</span>
              <button
                type="button"
                role="switch"
                aria-checked={sinalefa}
                onClick={() => setSinalefa((v) => !v)}
                className={[
                  'relative w-8 h-[18px] rounded-full transition-colors duration-200',
                  sinalefa ? 'bg-[var(--accent-primary,#f59e0b)]' : 'bg-[var(--border-default)]',
                ].join(' ')}
              >
                <span className={[
                  'absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white shadow transition-transform duration-200',
                  sinalefa ? 'translate-x-[18px]' : 'translate-x-0.5',
                ].join(' ')} />
              </button>
            </label>

            {/* Edit button (only when viewing result) */}
            {result && (
              <button
                type="button"
                onClick={handleEdit}
                className="text-xs text-[var(--content-tertiary)] hover:text-[var(--content-primary)] transition-colors"
              >
                ← Editar
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-4">

        {/* ── Text / Analysis area ── */}
        <AnimatePresence mode="wait">
          {!result ? (
            /* ── INPUT MODE ── */
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
            >
              <textarea
                id="lyrics"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={PLACEHOLDER}
                spellCheck={false}
                rows={14}
                className={[
                  'w-full resize-none rounded-xl border border-[var(--border-default)]',
                  'bg-[var(--surface-raised)] text-[var(--content-primary)]',
                  'font-mono text-sm leading-7 px-4 py-3.5',
                  'placeholder:text-[var(--content-tertiary)] placeholder:font-sans placeholder:text-sm',
                  'focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary,#f59e0b)]',
                  'transition-colors',
                ].join(' ')}
              />

              {/* Analyze button row */}
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px] text-[var(--content-tertiary)]">⌘↵ analizar</span>
                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={isPending || !text.trim()}
                  className={[
                    'px-6 py-2 rounded-lg text-sm font-medium transition-all',
                    'bg-[var(--accent-primary,#f59e0b)] text-black',
                    'hover:opacity-90 active:scale-95',
                    'disabled:opacity-40 disabled:cursor-not-allowed',
                  ].join(' ')}
                >
                  {isPending ? 'Analizando…' : 'Analizar'}
                </button>
              </div>
            </motion.div>

          ) : (
            /* ── RESULT MODE — same spatial area as the textarea ── */
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Annotated text block — mimics the textarea look */}
              <div className={[
                'w-full rounded-xl border border-[var(--border-default)]',
                'bg-[var(--surface-raised)] px-4 py-4',
              ].join(' ')}>
                <SyllableDisplay result={result} />
              </div>

              {/* Action row */}
              <div className="mt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleEdit}
                  className="text-xs text-[var(--content-tertiary)] hover:text-[var(--content-secondary)] transition-colors"
                >
                  ← Volver a editar
                </button>

                {/* AI feedback trigger */}
                {sessionStatus !== 'authenticated' ? (
                  <p className="text-[11px] text-[var(--content-tertiary)]">
                    <a href="/auth/signin" className="underline hover:text-[var(--content-primary)]">Inicia sesión</a> para análisis IA (3/día gratis)
                  </p>
                ) : !isPremium && remainingUses === 0 ? (
                  <p className="text-[11px] text-[var(--content-tertiary)]">
                    Límite diario alcanzado ·{' '}
                    <a href="/pricing" className="underline hover:text-[var(--content-primary)]">Premium</a> ilimitado
                  </p>
                ) : (
                  <div className="flex items-center gap-2">
                    {!isPremium && remainingUses !== null && (
                      <span className="text-[10px] text-[var(--content-tertiary)] tabular-nums">
                        {remainingUses}/3 hoy
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={handleAiFeedback}
                      disabled={aiLoading}
                      className={[
                        'px-4 py-1.5 rounded-lg text-xs font-medium transition-all',
                        'border border-[var(--border-default)] bg-[var(--surface-raised)]',
                        'text-[var(--content-primary)] hover:border-[var(--accent-primary,#f59e0b)]',
                        'disabled:opacity-50 disabled:cursor-not-allowed',
                        'flex items-center gap-1.5',
                      ].join(' ')}
                    >
                      {aiLoading ? (
                        <>
                          <span className="w-3 h-3 rounded-full border-2 border-[var(--accent-primary,#f59e0b)] border-t-transparent animate-spin" />
                          Analizando…
                        </>
                      ) : (
                        <>✦ Análisis IA</>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── AI Feedback panel — full width below ── */}
        <AnimatePresence>
          {showAi && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.22 }}
              className="rounded-xl border border-[var(--border-default)] bg-[var(--surface-raised)] overflow-hidden"
            >
              {/* Panel header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-[var(--content-primary)] uppercase tracking-widest">
                    Análisis IA
                  </span>
                  {aiLoading && (
                    <span className="w-2.5 h-2.5 rounded-full border-2 border-[var(--accent-primary,#f59e0b)] border-t-transparent animate-spin" />
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    abortRef.current?.abort()
                    setShowAi(false)
                  }}
                  className="text-[var(--content-tertiary)] hover:text-[var(--content-secondary)] text-xs transition-colors leading-none"
                  aria-label="Cerrar análisis"
                >
                  ✕
                </button>
              </div>

              {/* Panel body */}
              <div className="px-5 py-4 max-h-[70vh] overflow-y-auto">
                {aiError ? (
                  <p className="text-sm text-red-400">{aiError}</p>
                ) : aiFeedback ? (
                  <div>
                    {renderMarkdown(aiFeedback)}
                    {aiLoading && (
                      <span className="inline-block w-1.5 h-4 bg-[var(--accent-primary,#f59e0b)] animate-pulse ml-0.5 rounded-sm align-middle" />
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-[var(--content-tertiary)] py-2">
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-[var(--accent-primary,#f59e0b)] border-t-transparent animate-spin" />
                    Conectando…
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Empty state hint (before first analysis) ── */}
        {!result && !text && (
          <p className="text-center text-[11px] text-[var(--content-tertiary)] pt-2 space-x-3">
            <span>Última palabra → grupo de rima</span>
            <span className="opacity-40">·</span>
            <span>Puntos bajo palabras → rima interna</span>
            <span className="opacity-40">·</span>
            <span><span className="font-mono">⌣</span> sinalefa</span>
          </p>
        )}

      </div>
    </div>
  )
}
