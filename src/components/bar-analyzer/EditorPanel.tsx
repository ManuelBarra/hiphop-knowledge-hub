'use client'

import { useRef, useEffect, useCallback } from 'react'
import { TextAa } from '@phosphor-icons/react'
import { useBarAnalyzerStore } from '@/stores/bar-analyzer-store'
import { requestAnalysis } from '@/stores/bar-analyzer-store'
import { BarAnalyzerEditor, type BarAnalyzerEditorHandle } from './BarAnalyzerEditor'
import type { RhymeQuality } from '@/lib/bar-analyzer/types'

const QUALITY_CONFIG: Record<RhymeQuality, { short: string; color: string }> = {
  consonante: { short: 'C', color: '#10b981' },
  asonante:   { short: 'A', color: '#f59e0b' },
  atenuada:   { short: 'T', color: '#3b82f6' },
  simulada:   { short: 'S', color: '#8b5cf6' },
}

const EXAMPLE = `Escribo en la oscuridad del cuarto vacío
mis palabras atraviesan el frío
cada barra que construyo en el silencio
tiene el peso del talento y el incienso
un MC sin cadenas ni apariencias
dejando en el micrófono sus experiencias
el flow corre por mis venas como río
domino el arte hasta el último suspiro`

export function EditorPanel() {
  const editorRef = useRef<BarAnalyzerEditorHandle>(null)
  const prevCurrentIdRef = useRef<string | null | undefined>(undefined)
  const mountedRef = useRef(false)

  const text = useBarAnalyzerStore((s) => s.text)
  const result = useBarAnalyzerStore((s) => s.result)
  const settings = useBarAnalyzerStore((s) => s.settings)
  const currentId = useBarAnalyzerStore((s) => s.currentId)

  const versoCount = text.split('\n').filter((l) => l.trim()).length

  // Restore persisted text on mount
  useEffect(() => {
    mountedRef.current = true
    const persisted = useBarAnalyzerStore.getState().text
    if (persisted && editorRef.current) {
      editorRef.current.setContent(persisted)
      requestAnalysis(persisted)
    }
    prevCurrentIdRef.current = useBarAnalyzerStore.getState().currentId
  }, [])

  // When currentId changes (load saved / create new), sync editor content
  useEffect(() => {
    if (!mountedRef.current) return
    if (prevCurrentIdRef.current === currentId) return
    prevCurrentIdRef.current = currentId

    const storeText = useBarAnalyzerStore.getState().text
    if (editorRef.current) {
      editorRef.current.setContent(storeText)
      if (storeText.trim()) {
        requestAnalysis(storeText)
      }
      // Focus editor after loading
      setTimeout(() => editorRef.current?.focus(), 50)
    }
  }, [currentId])

  // Re-analyze when settings change
  useEffect(() => {
    const currentText = useBarAnalyzerStore.getState().text
    if (currentText.trim()) {
      requestAnalysis(currentText)
    }
  }, [settings])

  const handleExample = useCallback(() => {
    if (editorRef.current) {
      editorRef.current.setContent(EXAMPLE)
      useBarAnalyzerStore.getState().setText(EXAMPLE)
      useBarAnalyzerStore.getState().markDirty()
      requestAnalysis(EXAMPLE)
    }
  }, [])

  const handleClear = useCallback(() => {
    if (editorRef.current) {
      editorRef.current.setContent('')
    }
    const { title, currentId } = useBarAnalyzerStore.getState()
    useBarAnalyzerStore.getState().createNew()
    // Preserve title and id — "Limpiar" only clears text content, not the document identity
    useBarAnalyzerStore.setState({ title, currentId })
  }, [])

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-[var(--content-tertiary)] uppercase tracking-widest flex items-center gap-2">
          <TextAa size={12} />
          Tus barras
        </p>
        <div className="flex gap-3">
          <button onClick={handleExample} className="text-xs text-[var(--content-tertiary)] hover:text-[var(--content-secondary)] transition-colors">
            Ejemplo
          </button>
          {text && (
            <button onClick={handleClear} className="text-xs text-[var(--content-tertiary)] hover:text-red-400 transition-colors">
              Limpiar
            </button>
          )}
        </div>
      </div>

      {/* Editor */}
      <BarAnalyzerEditor ref={editorRef} />

      {/* Bottom bar: counts + legend */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-[var(--content-muted)]">
          {versoCount} {versoCount === 1 ? 'verso' : 'versos'}
          {result && <> · {result.totalBars} barras</>}
        </span>
        <div className="flex items-center gap-3">
          {(['consonante', 'asonante', 'atenuada', 'simulada'] as RhymeQuality[]).map((q) => (
            <span key={q} className="flex items-center gap-1" title={q}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: QUALITY_CONFIG[q].color }} />
              <span className="text-[9px] text-[var(--content-tertiary)]">{QUALITY_CONFIG[q].short}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
