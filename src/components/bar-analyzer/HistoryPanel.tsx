'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  TextAa, Trash, SpinnerGap, MagnifyingGlass,
} from '@phosphor-icons/react'
import { useBarAnalyzerStore, type SavedAnalysis } from '@/stores/bar-analyzer-store'

export function HistoryPanel() {
  const history = useBarAnalyzerStore((s) => s.history)
  const loadingHistory = useBarAnalyzerStore((s) => s.loadingHistory)
  const loadHistory = useBarAnalyzerStore((s) => s.loadHistory)
  const loadSaved = useBarAnalyzerStore((s) => s.loadSaved)
  const deleteSaved = useBarAnalyzerStore((s) => s.deleteSaved)
  const currentId = useBarAnalyzerStore((s) => s.currentId)

  const [search, setSearch] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)

  // Load history on mount
  useEffect(() => {
    loadHistory()
  }, [loadHistory])

  // Filter locally
  const filtered = useMemo(() => {
    if (!search.trim()) return history
    const q = search.toLowerCase()
    return history.filter((item) =>
      (item.title?.toLowerCase().includes(q)) ||
      item.rawText.toLowerCase().includes(q),
    )
  }, [history, search])

  const handleLoad = (item: SavedAnalysis) => {
    loadSaved(item)
  }

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (!confirm('¿Eliminar este análisis?')) return
    setDeletingId(id)
    await deleteSaved(id)
    setDeletingId(null)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-[var(--content-tertiary)] uppercase tracking-widest">Análisis guardados</p>
        <span className="text-[10px] text-[var(--content-muted)]">{history.length}</span>
      </div>

      {/* Search */}
      {history.length > 3 && (
        <div className="relative mb-4">
          <MagnifyingGlass size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--content-tertiary)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar..."
            className="w-full bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-lg pl-9 pr-3 py-2 text-xs text-[var(--content-primary)] placeholder:text-[var(--content-muted)] outline-none focus:border-[var(--border-strong)] transition-colors"
          />
        </div>
      )}

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {loadingHistory ? (
          <div className="flex items-center justify-center py-16">
            <SpinnerGap size={24} className="animate-spin text-[var(--content-tertiary)]" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <TextAa size={32} className="text-[var(--content-muted)] mx-auto mb-3" />
            <p className="text-sm text-[var(--content-tertiary)]">
              {search ? 'Sin resultados' : 'Aún no has guardado ningún análisis'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)]">
            {filtered.map((item) => {
              const isActive = item.id === currentId
              const firstLine = item.rawText.split('\n')[0] || 'Sin título'

              return (
                <div key={item.id} className="flex items-center gap-2 group">
                  <button
                    onClick={() => handleLoad(item)}
                    className={`flex-1 min-w-0 text-left py-3 flex items-start gap-3 px-3 -mx-3 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[var(--surface-raised)] border border-[var(--border-default)]'
                        : 'hover:bg-[var(--surface-raised)]'
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[var(--content-primary)] truncate">
                        {item.title || firstLine}
                      </p>
                      {item.title && (
                        <p className="text-[11px] text-[var(--content-tertiary)] truncate mt-0.5">{firstLine}</p>
                      )}
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] text-[var(--content-tertiary)]">{item.totalBars} barras</span>
                        <span className="text-[10px] text-[var(--content-tertiary)]">~{item.avgSyllables} síl.</span>
                        <span className="text-[10px] font-mono text-[var(--accent)]">{item.rhymeScheme}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0 mt-0.5">
                      <span className="text-[10px] text-[var(--content-muted)]">
                        {new Date(item.createdAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                      </span>
                      {isActive && (
                        <span className="text-[9px] text-[var(--accent)] font-medium">Activo</span>
                      )}
                    </div>
                  </button>
                  <button
                    onClick={(e) => handleDelete(item.id, e)}
                    disabled={deletingId === item.id}
                    className="opacity-0 group-hover:opacity-100 p-2 text-[var(--content-muted)] hover:text-red-400 transition-all flex-shrink-0"
                    aria-label="Eliminar análisis"
                  >
                    {deletingId === item.id ? (
                      <SpinnerGap size={14} className="animate-spin" />
                    ) : (
                      <Trash size={14} />
                    )}
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </motion.div>
  )
}
