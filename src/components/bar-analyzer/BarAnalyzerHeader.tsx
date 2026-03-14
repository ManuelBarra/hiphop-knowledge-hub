'use client'

import { useCallback } from 'react'
import Link from 'next/link'
import {
  TextAa, ArrowLeft, Info, Sliders,
  Plus, ClockCounterClockwise,
} from '@phosphor-icons/react'
import { useBarAnalyzerStore } from '@/stores/bar-analyzer-store'
import { StatusBadge } from './StatusBadge'

interface BarAnalyzerHeaderProps {
  session: boolean
  showSettings: boolean
  showInfo: boolean
  onToggleSettings: () => void
  onToggleInfo: () => void
}

export function BarAnalyzerHeader({
  session,
  showSettings,
  showInfo,
  onToggleSettings,
  onToggleInfo,
}: BarAnalyzerHeaderProps) {
  const title = useBarAnalyzerStore((s) => s.title)
  const setTitle = useBarAnalyzerStore((s) => s.setTitle)
  const status = useBarAnalyzerStore((s) => s.status)
  const createNew = useBarAnalyzerStore((s) => s.createNew)
  const activePanel = useBarAnalyzerStore((s) => s.activePanel)
  const setActivePanel = useBarAnalyzerStore((s) => s.setActivePanel)

  const handleTitleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
  }, [setTitle])

  return (
    <header className="sticky top-16 sm:top-[72px] lg:top-20 z-40 border-b border-[var(--border-subtle)] bg-[var(--surface-base)] backdrop-blur-sm px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 py-2.5">
      {/* Left: breadcrumb + title */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <Link
          href="/"
          className="flex items-center gap-1 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors text-xs flex-shrink-0"
        >
          <ArrowLeft size={14} />
          <span className="hidden sm:inline">Inicio</span>
        </Link>
        <span className="text-[var(--content-muted)] text-xs flex-shrink-0">/</span>
        <TextAa size={13} className="text-[var(--content-tertiary)] flex-shrink-0" />

        {/* Inline editable title */}
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Sin título"
          className="bg-transparent text-sm font-light text-[var(--content-primary)] placeholder:text-[var(--content-muted)] outline-none min-w-0 flex-1 max-w-[200px] sm:max-w-[300px]"
          aria-label="Título del análisis"
        />

        <StatusBadge status={status} />
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
        <button
          onClick={() => { createNew(); }}
          className="flex items-center gap-1 text-xs text-[var(--content-tertiary)] hover:text-[var(--content-primary)] transition-colors px-2 py-1 rounded"
          title="Nuevo análisis"
        >
          <Plus size={14} />
          <span className="hidden sm:inline">Nuevo</span>
        </button>

        <button
          onClick={onToggleSettings}
          className={`flex items-center gap-1 text-xs transition-colors px-2 py-1 rounded ${
            showSettings ? 'text-[var(--accent)] bg-[var(--surface-raised)]' : 'text-[var(--content-tertiary)] hover:text-[var(--content-primary)]'
          }`}
        >
          <Sliders size={14} />
          <span className="hidden sm:inline">Ajustes</span>
        </button>

        {session && (
          <button
            onClick={() => setActivePanel(activePanel === 'history' ? 'editor' : 'history')}
            className={`hidden lg:flex items-center gap-1 text-xs transition-colors px-2 py-1 rounded ${
              activePanel === 'history' ? 'text-[var(--accent)] bg-[var(--surface-raised)]' : 'text-[var(--content-tertiary)] hover:text-[var(--content-primary)]'
            }`}
          >
            <ClockCounterClockwise size={14} />
            <span className="hidden sm:inline">Historial</span>
          </button>
        )}

        <button
          onClick={onToggleInfo}
          className={`transition-colors p-1 rounded ${
            showInfo ? 'text-[var(--accent)]' : 'text-[var(--content-tertiary)] hover:text-[var(--content-primary)]'
          }`}
        >
          <Info size={16} />
        </button>
      </div>
      </div>
    </header>
  )
}
