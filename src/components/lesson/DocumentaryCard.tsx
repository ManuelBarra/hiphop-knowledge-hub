'use client'

import { useState } from 'react'
import { Play, ArrowSquareOut, CheckCircle, Clock, Calendar, Pencil } from '@phosphor-icons/react'
import type { Documentary } from '@/types'

interface DocumentaryCardProps {
  documentary: Documentary
  watched?: boolean
  onMarkWatched?: (notes?: string) => Promise<void>
}

export function DocumentaryCard({
  documentary,
  watched = false,
  onMarkWatched
}: DocumentaryCardProps) {
  const [isMarking, setIsMarking] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const [notes, setNotes] = useState('')

  const handleMarkWatched = async () => {
    if (isMarking) return
    setIsMarking(true)
    try {
      await onMarkWatched?.(notes || undefined)
      setShowNotes(false)
    } catch (error) {
      console.error('Error marking documentary:', error)
    }
    setIsMarking(false)
  }

  return (
    <div className={`rounded-lg border overflow-hidden transition-colors ${
      watched
        ? 'bg-green-900/20 border-green-500/30'
        : 'bg-[var(--border-subtle)] border-[var(--border-default)] hover:border-purple-500/50'
    }`}>
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-semibold text-lg flex items-center gap-2">
              {documentary.title}
              {watched && (
                <CheckCircle size={20} className="text-green-500" weight="fill" />
              )}
            </h3>
            <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
              <span className="flex items-center gap-1">
                <Calendar size={16} />
                {documentary.year}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={16} />
                {documentary.duration}
              </span>
            </div>
          </div>
          <span className={`text-xs px-2 py-1 rounded ${
            watched
              ? 'bg-green-500/20 text-green-400'
              : 'bg-yellow-500/20 text-yellow-400'
          }`}>
            {documentary.level}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-400 mb-4">
          {documentary.description}
        </p>

        {/* Required for */}
        <div className="flex flex-wrap gap-1 mb-4">
          {documentary.requiredForBranches.map(branch => (
            <span
              key={branch}
              className="text-xs px-2 py-0.5 rounded bg-[var(--border-default)] text-gray-400"
            >
              {branch}
            </span>
          ))}
        </div>

        {/* Notes input */}
        {showNotes && !watched && (
          <div className="mb-4">
            <label className="text-xs text-gray-500 mb-1 block">
              Notas (opcional):
            </label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Escribe tus observaciones sobre el documental..."
              className="w-full px-3 py-2 bg-black/30 border border-[var(--border-default)] rounded-lg text-sm text-[var(--content-primary)] placeholder-gray-600 focus:outline-none focus:border-purple-500 resize-none"
              rows={3}
            />
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <a
            href={documentary.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium transition-colors"
          >
            <Play size={16} weight="fill" />
            Ver documental
            <ArrowSquareOut size={12} />
          </a>

          {!watched && onMarkWatched && (
            <>
              {showNotes ? (
                <button
                  onClick={handleMarkWatched}
                  disabled={isMarking}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                >
                  {isMarking ? '...' : 'Confirmar'}
                </button>
              ) : (
                <button
                  onClick={() => setShowNotes(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--border-default)] hover:bg-[var(--border-strong)] rounded-lg text-sm font-medium transition-colors"
                >
                  <CheckCircle size={16} weight="fill" />
                  Marcar visto
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
