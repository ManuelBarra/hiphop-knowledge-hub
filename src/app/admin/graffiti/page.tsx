'use client'

import { useState, useEffect } from 'react'
import { SpinnerGap, CaretLeft, CaretRight, Flame, Trash } from '@phosphor-icons/react'

type GraffitiPiece = {
  id: string
  title: string
  style: string
  likesCount: number
  commentsCount: number
  isHot: boolean
  createdAt: string
  thumbnail: string | null
  user: { name: string | null; email: string }
}

const STYLES = ['', 'tag', 'throwup', 'piece', 'wildstyle', 'character']
const PERIODS = [
  { value: '', label: 'Todo' },
  { value: 'today', label: 'Hoy' },
  { value: 'week', label: 'Esta semana' },
  { value: 'month', label: 'Este mes' },
]

export default function AdminGraffitiPage() {
  const [pieces, setPieces] = useState<GraffitiPiece[]>([])
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 })
  const [loading, setLoading] = useState(true)
  const [styleFilter, setStyleFilter] = useState('')
  const [periodFilter, setPeriodFilter] = useState('')

  useEffect(() => {
    loadPieces(1)
  }, [styleFilter, periodFilter])

  const loadPieces = async (page = 1) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '20',
        ...(styleFilter && { style: styleFilter }),
        ...(periodFilter && { period: periodFilter }),
      })
      const res = await fetch(`/api/admin/graffiti?${params}`)
      const data = await res.json()
      setPieces(data.pieces)
      setPagination(data.pagination)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const toggleHot = async (piece: GraffitiPiece) => {
    await fetch('/api/admin/graffiti', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pieceId: piece.id, isHot: !piece.isHot }),
    })
    loadPieces(pagination.page)
  }

  const deletePiece = async (id: string) => {
    if (!confirm('¿Eliminar esta pieza permanentemente?')) return
    await fetch(`/api/admin/graffiti?id=${id}`, { method: 'DELETE' })
    loadPieces(pagination.page)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--content-primary)]">Graffiti Wall</h1>
        <span className="text-sm text-[var(--content-secondary)]">{pagination.total} piezas</span>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <select
          value={styleFilter}
          onChange={(e) => setStyleFilter(e.target.value)}
          className="bg-[var(--surface-raised)] border border-[var(--border-strong)] rounded-lg px-3 py-2 text-sm text-[var(--content-primary)] focus:outline-none focus:border-purple-500"
        >
          <option value="">Todos los estilos</option>
          {STYLES.filter(Boolean).map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {PERIODS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setPeriodFilter(value)}
            className={`px-3 py-2 rounded-lg text-sm transition-colors ${
              periodFilter === value
                ? 'bg-purple-500 text-white'
                : 'bg-[var(--surface-raised)] border border-[var(--border-strong)] text-[var(--content-secondary)] hover:border-purple-500'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-12">
          <SpinnerGap size={24} className="text-purple-500 animate-spin" />
        </div>
      ) : (
        <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--border-default)]">
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Pieza</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Autor</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Estilo</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Likes</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Destacado</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Fecha</th>
                <th className="text-right text-xs text-[var(--content-secondary)] font-medium p-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pieces.map(piece => (
                <tr key={piece.id} className="border-b border-[var(--border-subtle)] hover:bg-[var(--border-subtle)]">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {piece.thumbnail ? (
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[var(--surface-overlay)] flex-shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={piece.thumbnail}
                            alt={piece.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-[var(--surface-overlay)] flex-shrink-0" />
                      )}
                      <span className="text-sm text-[var(--content-primary)] font-medium">{piece.title}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-[var(--content-primary)]">{piece.user.name || 'Sin nombre'}</p>
                    <p className="text-xs text-[var(--content-secondary)]">{piece.user.email}</p>
                  </td>
                  <td className="p-4">
                    <span className="text-xs px-2 py-1 rounded bg-[var(--surface-overlay)] text-[var(--content-secondary)] capitalize">
                      {piece.style}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-[var(--content-primary)]">{piece.likesCount}</td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleHot(piece)}
                      className={`flex items-center gap-1 text-xs px-2 py-1 rounded transition-colors ${
                        piece.isHot
                          ? 'bg-orange-500/20 text-orange-400 hover:bg-orange-500/30'
                          : 'bg-[var(--surface-overlay)] text-[var(--content-secondary)] hover:border-orange-400 border border-transparent'
                      }`}
                    >
                      <Flame size={12} weight={piece.isHot ? 'fill' : 'regular'} />
                      {piece.isHot ? 'Hot' : 'Normal'}
                    </button>
                  </td>
                  <td className="p-4 text-xs text-[var(--content-secondary)]">
                    {new Date(piece.createdAt).toLocaleDateString('es-ES')}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => deletePiece(piece.id)}
                      className="p-1.5 text-red-400 hover:bg-red-500/10 rounded transition-colors"
                    >
                      <Trash size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex items-center justify-between p-4 border-t border-[var(--border-default)]">
            <p className="text-sm text-[var(--content-secondary)]">{pagination.total} piezas</p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => loadPieces(pagination.page - 1)}
                disabled={pagination.page === 1}
                className="p-2 rounded hover:bg-[var(--surface-elevated)] disabled:opacity-40"
              >
                <CaretLeft size={16} className="text-[var(--content-secondary)]" />
              </button>
              <span className="text-sm text-[var(--content-secondary)]">
                {pagination.page} / {pagination.totalPages}
              </span>
              <button
                onClick={() => loadPieces(pagination.page + 1)}
                disabled={pagination.page === pagination.totalPages}
                className="p-2 rounded hover:bg-[var(--surface-elevated)] disabled:opacity-40"
              >
                <CaretRight size={16} className="text-[var(--content-secondary)]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
