'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession } from 'next-auth/react'
import type { AILyricAnalysis } from '@/lib/bar-analyzer/ai-types'
import { AiLyricDisplay } from '@/components/bar-analyzer/AiLyricDisplay'

const PLACEHOLDER = `Me fabrican un mito de lo que no soy
la ciudad me da el ritmo yo le doy el flow

por las noches camino lo que el día perdió
el silencio me habla aunque nadie me oyó`

interface SavedBar {
  id: string
  title: string | null
  rawText: string
  score: number | null
  flowType: string | null
  createdAt: string
  aiAnalysis: string | null
}

export default function BarCounterPage() {
  const { data: session, status: sessionStatus } = useSession()

  const [text, setText] = useState('')
  const [analysis, setAnalysis] = useState<AILyricAnalysis | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const abortRef = useRef<AbortController | null>(null)

  // Save state
  const [saveTitle, setSaveTitle] = useState('')
  const [showSaveInput, setShowSaveInput] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [savedMsg, setSavedMsg] = useState('')

  // Library state
  const [showLibrary, setShowLibrary] = useState(false)
  const [savedBars, setSavedBars] = useState<SavedBar[]>([])
  const [loadingLibrary, setLoadingLibrary] = useState(false)

  const fetchLibrary = useCallback(async () => {
    setLoadingLibrary(true)
    try {
      const res = await fetch('/api/tools/bar-analysis')
      if (res.ok) {
        const data = await res.json()
        setSavedBars(data)
      }
    } catch { /* ignore */ }
    setLoadingLibrary(false)
  }, [])

  useEffect(() => {
    if (showLibrary && sessionStatus === 'authenticated') {
      fetchLibrary()
    }
  }, [showLibrary, sessionStatus, fetchLibrary])

  async function handleAnalyze() {
    const trimmed = text.trim()
    if (!trimmed) return

    abortRef.current?.abort()
    abortRef.current = new AbortController()

    setIsLoading(true)
    setError('')
    setAnalysis(null)
    setSavedMsg('')
    setShowSaveInput(false)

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
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return
      setError(err instanceof Error ? err.message : 'Error al conectar con la IA')
    } finally {
      setIsLoading(false)
    }
  }

  async function handleSave() {
    if (!analysis || !text.trim()) return

    setIsSaving(true)
    try {
      const nonEmptyLines = analysis.lines?.length ?? 0
      const avgSyl = analysis.lines?.length
        ? analysis.lines.reduce((sum, l) => sum + l.syllables, 0) / analysis.lines.length
        : 0

      const res = await fetch('/api/tools/bar-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawText: text.trim(),
          title: saveTitle.trim() || null,
          totalBars: Math.ceil(nonEmptyLines / 2),
          avgSyllables: Math.round(avgSyl * 10) / 10,
          rhymeScheme: null,
          syllableData: {},
          aiAnalysis: analysis,
          score: analysis.score ?? null,
          flowType: analysis.suggestedFlow ?? null,
        }),
      })

      if (res.ok) {
        const data = await res.json()
        setSavedMsg(`Guardado ✓${data.xpEarned ? ` (+${data.xpEarned} XP)` : ''}`)
        setShowSaveInput(false)
        setSaveTitle('')
      } else {
        const data = await res.json().catch(() => ({}))
        setSavedMsg(data.error || 'Error al guardar')
      }
    } catch {
      setSavedMsg('Error de conexión')
    }
    setIsSaving(false)
  }

  async function handleDeleteBar(id: string) {
    try {
      const res = await fetch('/api/tools/bar-analysis', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })
      if (res.ok) {
        setSavedBars(prev => prev.filter(b => b.id !== id))
      }
    } catch { /* ignore */ }
  }

  function handleLoadBar(bar: SavedBar) {
    setText(bar.rawText)
    if (bar.aiAnalysis) {
      try {
        const parsed = JSON.parse(bar.aiAnalysis)
        setAnalysis(parsed)
      } catch {
        setAnalysis(null)
      }
    } else {
      setAnalysis(null)
    }
    setShowLibrary(false)
    setSavedMsg('')
    setShowSaveInput(false)
  }

  function handleEdit() {
    setAnalysis(null)
    setError('')
    setSavedMsg('')
    setShowSaveInput(false)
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
              Cereal Bars
              <span className="text-[10px] bg-[var(--accent-primary,#f59e0b)] text-black px-1.5 py-0.5 rounded uppercase font-bold tracking-widest">AI</span>
            </h1>
            <p className="text-[11px] text-[var(--content-tertiary)] mt-0.5">
              Analizador lírico con inteligencia artificial
            </p>
          </div>

          <div className="flex items-center gap-3">
            {sessionStatus === 'authenticated' && (
              <button
                type="button"
                onClick={() => setShowLibrary(!showLibrary)}
                className={[
                  'text-xs px-3 py-1.5 rounded-lg border transition-colors',
                  showLibrary
                    ? 'border-[var(--accent-primary,#f59e0b)] text-[var(--accent-primary,#f59e0b)]'
                    : 'border-[var(--border-default)] text-[var(--content-tertiary)] hover:text-[var(--content-primary)]',
                ].join(' ')}
              >
                📒 Mis Barras
              </button>
            )}
            {analysis && (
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

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-4">

        {/* ── Library Drawer ── */}
        <AnimatePresence>
          {showLibrary && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="border border-[var(--border-default)] rounded-xl bg-[var(--surface-raised)] mb-4">
                <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between">
                  <h2 className="text-xs font-semibold text-[var(--content-primary)] uppercase tracking-widest">
                    Barras Guardadas
                  </h2>
                  <button onClick={() => setShowLibrary(false)} className="text-xs text-[var(--content-tertiary)] hover:text-[var(--content-primary)]">✕</button>
                </div>

                <div className="max-h-[300px] overflow-y-auto">
                  {loadingLibrary ? (
                    <div className="p-6 text-center text-sm text-[var(--content-tertiary)]">Cargando…</div>
                  ) : savedBars.length === 0 ? (
                    <div className="p-6 text-center text-sm text-[var(--content-tertiary)]">
                      Aún no has guardado ninguna barra. Analiza un texto y guárdalo.
                    </div>
                  ) : (
                    <div className="divide-y divide-[var(--border-subtle)]">
                      {savedBars.map((bar) => (
                        <div key={bar.id} className="px-4 py-3 flex items-center gap-3 hover:bg-[var(--surface-base)] transition-colors">
                          <button onClick={() => handleLoadBar(bar)} className="flex-1 text-left min-w-0">
                            <p className="text-sm font-medium text-[var(--content-primary)] truncate">
                              {bar.title || bar.rawText.slice(0, 50) + '…'}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                              {bar.score != null && (
                                <span className="text-[10px] text-[var(--accent-primary,#f59e0b)] font-medium">{bar.score}/100</span>
                              )}
                              {bar.flowType && (
                                <span className="text-[10px] text-[var(--content-tertiary)] capitalize">{bar.flowType}</span>
                              )}
                              <span className="text-[10px] text-[var(--content-muted)]">
                                {new Date(bar.createdAt).toLocaleDateString('es')}
                              </span>
                            </div>
                          </button>
                          <button
                            onClick={() => handleDeleteBar(bar.id)}
                            className="text-[10px] text-[var(--content-muted)] hover:text-red-400 transition-colors p-1"
                            title="Eliminar"
                          >✕</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Main Area ── */}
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
                  'font-mono text-[14px] leading-7 px-5 py-4',
                  'placeholder:text-[var(--content-tertiary)] placeholder:font-sans placeholder:text-sm',
                  'focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary,#f59e0b)]',
                  'transition-colors',
                ].join(' ')}
              />

              {error && <p className="text-sm text-red-500 mt-2">{error}</p>}

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px] text-[var(--content-tertiary)]">⌘↵ analizar</span>
                <div className="flex items-center gap-3">
                  {sessionStatus !== 'authenticated' && (
                    <span className="text-[10px] text-[var(--content-tertiary)]">
                      <a href="/auth/signin" className="underline">Inicia sesión</a> requerida
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={!text.trim() || sessionStatus !== 'authenticated'}
                    className={[
                      'px-5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
                      'bg-[var(--accent-primary,#f59e0b)] text-black',
                      'hover:opacity-90 active:scale-[0.97]',
                      'disabled:opacity-40 disabled:cursor-not-allowed',
                    ].join(' ')}
                  >
                    ✦ Decodificar
                  </button>
                </div>
              </div>
            </motion.div>
          ) : isLoading ? (
            /* ── LOADING ── */
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="py-24 flex flex-col items-center justify-center"
            >
              <div className="w-8 h-8 border-2 border-[var(--accent-primary,#f59e0b)] border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-sm text-[var(--content-secondary)] animate-pulse tracking-wide font-mono">
                Decodificando barras...
              </p>
            </motion.div>
          ) : analysis ? (
            /* ── RESULT ── */
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <AiLyricDisplay analysis={analysis} />

              {/* ── Save Row ── */}
              <div className="mt-6 flex flex-col items-center gap-3">
                {savedMsg && (
                  <p className="text-xs text-[var(--content-secondary)]">{savedMsg}</p>
                )}

                {!showSaveInput ? (
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setShowSaveInput(true)}
                      className="px-5 py-2 rounded-lg text-sm font-medium border border-[var(--accent-primary,#f59e0b)] text-[var(--accent-primary,#f59e0b)] hover:bg-[var(--accent-primary,#f59e0b)] hover:text-black transition-colors"
                    >
                      💾 Guardar Barras
                    </button>
                    <button
                      onClick={handleEdit}
                      className="px-5 py-2 rounded-lg text-sm font-medium border border-[var(--border-default)] text-[var(--content-primary)] hover:border-[var(--accent-primary,#f59e0b)] transition-colors"
                    >
                      Nuevo Análisis
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 w-full max-w-md">
                    <input
                      type="text"
                      value={saveTitle}
                      onChange={(e) => setSaveTitle(e.target.value)}
                      placeholder="Título (opcional)"
                      className="flex-1 px-3 py-2 rounded-lg text-sm border border-[var(--border-default)] bg-[var(--surface-raised)] text-[var(--content-primary)] placeholder:text-[var(--content-tertiary)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary,#f59e0b)]"
                      onKeyDown={(e) => { if (e.key === 'Enter') handleSave() }}
                      autoFocus
                    />
                    <button
                      onClick={handleSave}
                      disabled={isSaving}
                      className="px-4 py-2 rounded-lg text-sm font-medium bg-[var(--accent-primary,#f59e0b)] text-black hover:opacity-90 disabled:opacity-50 transition-all"
                    >
                      {isSaving ? '…' : 'Guardar'}
                    </button>
                    <button
                      onClick={() => setShowSaveInput(false)}
                      className="text-xs text-[var(--content-muted)] hover:text-[var(--content-primary)]"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  )
}
