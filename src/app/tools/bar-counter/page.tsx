'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { useSession } from 'next-auth/react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from '@phosphor-icons/react'
import {
  useBarAnalyzerStore,
  initWorker,
  destroyWorker,
} from '@/stores/bar-analyzer-store'
import { BarAnalyzerHeader } from '@/components/bar-analyzer/BarAnalyzerHeader'
import { EditorPanel } from '@/components/bar-analyzer/EditorPanel'
import { ResultsPanel } from '@/components/bar-analyzer/ResultsPanel'
import { HistoryPanel } from '@/components/bar-analyzer/HistoryPanel'
import { SettingsPanel } from '@/components/bar-analyzer/SettingsPanel'
import { MobileTabBar } from '@/components/bar-analyzer/MobileTabBar'

// ─────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────

export default function BarCounterPage() {
  const { data: session } = useSession()
  const [showInfo, setShowInfo] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const activePanel = useBarAnalyzerStore((s) => s.activePanel)
  const result = useBarAnalyzerStore((s) => s.result)
  const isDirty = useBarAnalyzerStore((s) => s.isDirty)
  const save = useBarAnalyzerStore((s) => s.save)

  // Derived: show badge on mobile tab when there is a result but user is not on results panel
  const hasNewResult = useMemo(
    () => !!result && activePanel !== 'results',
    [result, activePanel],
  )

  // Init worker
  useEffect(() => {
    initWorker()
    return () => destroyWorker()
  }, [])

  // Keyboard shortcuts: Cmd+S (save), Cmd+N (new)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey
      if (mod && e.key === 's') {
        e.preventDefault()
        save()
      }
      if (mod && e.key === 'n') {
        e.preventDefault()
        useBarAnalyzerStore.getState().createNew()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [save])

  // beforeunload guard
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault()
      }
    }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [isDirty])

  const toggleSettings = useCallback(() => {
    setShowSettings((prev) => !prev)
    setShowInfo(false)
  }, [])

  const toggleInfo = useCallback(() => {
    setShowInfo((prev) => !prev)
    setShowSettings(false)
  }, [])

  return (
    <div className="min-h-screen bg-[var(--surface-base)] pb-16 lg:pb-0">
      {/* ── Header ── */}
      <BarAnalyzerHeader
        session={!!session}
        showSettings={showSettings}
        showInfo={showInfo}
        onToggleSettings={toggleSettings}
        onToggleInfo={toggleInfo}
      />

      {/* ── Info panel ── */}
      <AnimatePresence>
        {showInfo && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="bg-[var(--surface-raised)] border-b border-[var(--border-default)] px-4 sm:px-6 py-4"
          >
            <div className="max-w-2xl flex items-start justify-between">
              <div>
                <p className="text-sm text-[var(--content-primary)] font-light mb-2">Cómo funciona</p>
                <ul className="space-y-1 text-xs text-[var(--content-secondary)] font-light">
                  <li>— <strong className="text-[var(--content-primary)]">Sinalefa automática:</strong> dos vocales adyacentes entre palabras cuentan como una sílaba</li>
                  <li>— <strong className="text-[var(--content-primary)]">Compensación de acento:</strong> aguda +1, llana ±0, esdrújula −1</li>
                  <li>— <strong className="text-[var(--content-primary)]">4 calidades de rima:</strong>{' '}
                    <span style={{ color: '#10b981' }}>Consonante</span> · <span style={{ color: '#f59e0b' }}>Asonante</span> · <span style={{ color: '#3b82f6' }}>Atenuada</span> · <span style={{ color: '#8b5cf6' }}>Simulada</span>
                  </li>
                  <li>— <strong className="text-[var(--content-primary)]">Rimas multisilábicas:</strong> detecta patrones vocálicos extendidos entre versos</li>
                  <li>— <strong className="text-[var(--content-primary)]">Flow Score:</strong> métrica 0–100 basada en densidad, complejidad y consistencia</li>
                  <li>— 2 versos = 1 barra · <span className="text-[var(--content-tertiary)]">∪n</span> = sinalefas · <span className="text-[var(--content-tertiary)]">±1</span> = acento</li>
                  <li>— <strong className="text-[var(--content-primary)]">Ctrl/⌘+S</strong> guardar · <strong className="text-[var(--content-primary)]">Ctrl/⌘+N</strong> nuevo</li>
                </ul>
              </div>
              <button onClick={() => setShowInfo(false)} className="text-[var(--content-tertiary)] hover:text-[var(--content-primary)] ml-4 flex-shrink-0">
                <X size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Settings panel ── */}
      <AnimatePresence>
        {showSettings && <SettingsPanel />}
      </AnimatePresence>

      {/* ── Desktop layout: split panels (fixed viewport height) ── */}
      <div className="hidden lg:grid lg:grid-cols-2 max-w-6xl mx-auto border-t border-[var(--border-subtle)]">
        {/* Left: Editor — fixed height, editor scrolls internally */}
        <div className="border-r border-[var(--border-subtle)] p-6 flex flex-col h-[calc(100svh-8rem)] overflow-hidden">
          <EditorPanel />
        </div>
        {/* Right: Results / History — fixed height, panel scrolls */}
        <div className="p-6 h-[calc(100svh-8rem)] overflow-y-auto">
          <AnimatePresence mode="wait">
            {activePanel === 'history' ? (
              <motion.div
                key="history"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <HistoryPanel />
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <ResultsPanel />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Mobile layout: single panel with tabs ── */}
      <div className="lg:hidden px-4 sm:px-6 py-4">
        <AnimatePresence mode="wait">
          {activePanel === 'editor' && (
            <motion.div
              key="editor"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <EditorPanel />
            </motion.div>
          )}
          {activePanel === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <ResultsPanel />
            </motion.div>
          )}
          {activePanel === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <HistoryPanel />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Mobile tab bar ── */}
      <MobileTabBar
        hasSession={!!session}
        hasNewResult={hasNewResult}
      />
    </div>
  )
}
