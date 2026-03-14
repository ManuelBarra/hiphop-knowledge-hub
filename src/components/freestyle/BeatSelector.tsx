'use client'

import { useState } from 'react'
import type { Beat } from '@/types'
import { FREESTYLE_BEATS } from '@/data/beats'
import { BeatCard } from './BeatCard'

interface BeatSelectorProps {
  selectedBeatId: string | null
  onSelect: (beatId: string) => void
  previewingBeatId: string | null
  isPreviewLoading: boolean
  onPreview: (beat: Beat) => void
}

export function BeatSelector({
  selectedBeatId,
  onSelect,
  previewingBeatId,
  isPreviewLoading,
  onPreview,
}: BeatSelectorProps) {
  const [filter, setFilter] = useState<string>('all')

  const styles = ['all', ...new Set(FREESTYLE_BEATS.map((b) => b.style))]
  const filtered = filter === 'all'
    ? FREESTYLE_BEATS
    : FREESTYLE_BEATS.filter((b) => b.style === filter)

  return (
    <div className="space-y-4">
      {/* Style filters */}
      <div className="flex flex-wrap gap-2">
        {styles.map((style) => (
          <button
            key={style}
            onClick={() => setFilter(style)}
            className={`
              px-3 py-1 text-xs rounded-full border transition-all
              ${filter === style
                ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]'
                : 'border-[var(--border-subtle)] text-[var(--content-muted)] hover:text-[var(--content-primary)]'
              }
            `}
          >
            {style === 'all' ? 'Todos' : style}
          </button>
        ))}
      </div>

      {/* Beat grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map((beat) => (
          <BeatCard
            key={beat.id}
            beat={beat}
            isSelected={selectedBeatId === beat.id}
            isPlaying={previewingBeatId === beat.id}
            isLoading={isPreviewLoading && previewingBeatId === beat.id}
            onSelect={() => onSelect(beat.id)}
            onPreview={() => onPreview(beat)}
          />
        ))}
      </div>
    </div>
  )
}
