'use client'

import { motion } from 'framer-motion'
import { Play, Pause, MusicNote } from '@phosphor-icons/react'
import type { Beat } from '@/types'

interface BeatCardProps {
  beat: Beat
  isSelected: boolean
  isPlaying: boolean
  isLoading: boolean
  onSelect: (beat: Beat) => void
  onPreview: (beat: Beat) => void
}

export function BeatCard({ beat, isSelected, isPlaying, isLoading, onSelect, onPreview }: BeatCardProps) {
  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(beat)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(beat) } }}
      className={`
        relative w-full text-left p-4 rounded-xl border transition-all cursor-pointer
        ${isSelected
          ? 'border-[var(--accent)] bg-[var(--accent)]/10'
          : 'border-[var(--border-subtle)] bg-[var(--surface-raised)] hover:border-[var(--border-default)]'
        }
      `}
      whileTap={{ scale: 0.98 }}
    >
      {/* BPM badge */}
      <div className="absolute top-3 right-3">
        <span className={`
          text-[10px] font-mono px-2 py-0.5 rounded-full
          ${isSelected ? 'bg-[var(--accent)]/20 text-[var(--accent)]' : 'bg-[var(--surface-overlay)] text-[var(--content-muted)]'}
        `}>
          {beat.bpm} BPM
        </span>
      </div>

      {/* Icon + Info */}
      <div className="flex items-center gap-3">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onPreview(beat)
          }}
          className={`
            flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors
            ${isPlaying
              ? 'bg-[var(--accent)] text-[var(--surface-base)]'
              : 'bg-[var(--surface-overlay)] text-[var(--content-muted)] hover:text-[var(--content-primary)]'
            }
          `}
          aria-label={isPlaying ? 'Pausar preview' : 'Preescuchar beat'}
        >
          {isLoading ? (
            <MusicNote size={18} className="animate-pulse" />
          ) : isPlaying ? (
            <Pause size={18} weight="fill" />
          ) : (
            <Play size={18} weight="fill" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <p className={`text-sm font-medium truncate ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--content-primary)]'}`}>
            {beat.title}
          </p>
          <p className="text-xs text-[var(--content-muted)] truncate">
            {beat.producer.name}
          </p>
        </div>
      </div>

      {/* Style tag */}
      <div className="mt-2">
        <span className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-wider">
          {beat.style}
        </span>
      </div>

      {/* Selected indicator */}
      {isSelected && (
        <motion.div
          layoutId="beat-selected"
          className="absolute inset-0 rounded-xl border-2 border-[var(--accent)] pointer-events-none"
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      )}
    </motion.div>
  )
}
