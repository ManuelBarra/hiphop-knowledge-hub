'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession } from 'next-auth/react'
import type { AILyricAnalysis } from '@/lib/bar-analyzer/ai-types'
import { AiLyricDisplay } from '@/components/bar-analyzer/AiLyricDisplay'

const PLACEHOLDER = `Me fabrican un mito de lo que no soy
la ciudad me da el ritmo yo le doy el flow

por las noches camino lo que el día perdió
el silencio me habla aunque nadie me oyó`

export default function BarCounterPage() {
  const { data: session, status: sessionStatus } = useSession()
  const isPremium = session?.user?.isPremium ?? false

  const [text, setText] = useState('')
  const [analysis, setAnalysis] = useState<AILyricAnalysis | null>(null)
  
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const abortRef = useRef<AbortController | null>(null)

  async function handleAnalyze() {
    const trimmed = text.trim()
    if (!trimmed) return

    abortRef.current?.abort()
    abortRef.current = new AbortController()

    setIsLoading(true)
    setError('')
    setAnalysis(null)

    try {
      const res = await fetch('/api/tools/v2-ai-analyzer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed }),
        signal: abortRef.current.signal,
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || `Error ${res.status}`)
      }

      const data = await res.json()
      setAnalysis(data)
    } catch (err: any) {
      if (err.name === 'AbortError') return
      setError(err.message || 'Error al conectar con la IA de análisis')
    } finally {
      setIsLoading(false)
    }
  }

  function handleEdit() {
    setAnalysis(null)
    setError('')
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      handleAnalyze()
    }
  }

  return (
    <div className="min-h-screen bg-[var(--surface-base)]">
      {/* ── Header ── */}
      <header className="border-b border-[var(--border-default)] px-4 sm:px-8 py-3.5">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-base font-semibold text-[var(--content-primary)] tracking-tight leading-none flex items-center gap-2">
              Lector de Barras <span className="text-[10px] bg-[var(--accent-primary,#f59e0b)] text-black px-1.5 py-0.5 rounded uppercase font-bold tracking-widest">AI 2.0</span>
            </h1>
            <p className="text-[11px] text-[var(--content-tertiary)] mt-1">
              Analizador semántico y fonético impulsado por Inteligencia Artificial
            </p>
          </div>

          {/* Controls row */}
          <div className="flex items-center gap-4">
            {analysis && (
              <button
                type="button"
                onClick={handleEdit}
                className="text-xs text-[var(--content-tertiary)] hover:text-[var(--content-primary)] transition-colors"
              >
                ← Volver a editar
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-4">

        <AnimatePresence mode="wait">
          {!analysis && !isLoading ? (
            /* ── INPUT MODE ── */
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
            >
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={PLACEHOLDER}
                spellCheck={false}
                rows={14}
                className={[
                  'w-full resize-none rounded-xl border border-[var(--border-default)]',
                  'bg-[var(--surface-raised)] text-[var(--content-primary)]',
                  'font-mono text-[15px] leading-8 px-5 py-5',
                  'placeholder:text-[var(--content-tertiary)] placeholder:font-sans placeholder:text-sm',
                  'focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary,#f59e0b)]',
                  'transition-colors',
                ].join(' ')}
              />

              {error && <p className="text-sm text-red-500 mt-2">{error}</p>}

              {/* Analyze button row */}
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px] text-[var(--content-tertiary)]">⌘↵ analizar</span>
                
                <div className="flex items-center gap-3">
                  {sessionStatus !== 'authenticated' && (
                    <span className="text-[10px] text-[var(--content-tertiary)]">Inicia sesión requerida</span>
                  )}
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={!text.trim() || sessionStatus !== 'authenticated'}
                    className={[
                      'px-6 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
                      'bg-[var(--accent-primary,#f59e0b)] text-black',
                      'hover:opacity-90 active:scale-95',
                      'disabled:opacity-40 disabled:cursor-not-allowed',
                    ].join(' ')}
                  >
                    ✦ Decodificar Barras
                  </button>
                </div>
              </div>
            </motion.div>
          ) : isLoading ? (
            /* ── LOADING MODE ── */
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-24 flex flex-col items-center justify-center text-[var(--content-secondary)]"
            >
              <div className="w-8 h-8 border-2 border-[var(--accent-primary,#f59e0b)] border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-sm animate-pulse tracking-wide font-mono">Decodificando métrica y dialecto...</p>
            </motion.div>
          ) : analysis ? (
            /* ── RESULT MODE ── */
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <AiLyricDisplay analysis={analysis} />
              
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={handleEdit}
                  className="px-6 py-2 rounded-lg text-sm font-medium border border-[var(--border-default)] text-[var(--content-primary)] hover:border-[var(--accent-primary,#f59e0b)] transition-colors"
                >
                  Analizar otro texto
                </button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  )
}
