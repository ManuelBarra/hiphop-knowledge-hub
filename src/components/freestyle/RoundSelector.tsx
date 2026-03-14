'use client'

import { motion } from 'framer-motion'
import {
  Fire, Microphone, TextAa, Lightning,
  BookOpen, MaskHappy, Cube, Crown,
} from '@phosphor-icons/react'
import type { RoundType } from '@/types'
import { ROUND_TYPES, type RoundTypeInfo } from '@/data/freestyle/rounds'

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; weight?: 'fill' | 'regular' }>> = {
  Fire,
  Microphone,
  TextAa,
  Lightning,
  BookOpen,
  MaskHappy,
  Cube,
  Crown,
}

interface RoundSelectorProps {
  selectedTypes: RoundType[]
  onToggle: (type: RoundType) => void
}

export function RoundSelector({ selectedTypes, onToggle }: RoundSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {ROUND_TYPES.map((roundType: RoundTypeInfo) => {
        const isSelected = selectedTypes.includes(roundType.type)
        const Icon = ICON_MAP[roundType.icon]

        return (
          <motion.button
            key={roundType.type}
            onClick={() => onToggle(roundType.type)}
            className={`
              relative p-4 rounded-xl border text-left transition-all
              ${isSelected
                ? 'border-[var(--accent)] bg-[var(--accent)]/10'
                : 'border-[var(--border-subtle)] bg-[var(--surface-raised)] hover:border-[var(--border-default)]'
              }
            `}
            whileTap={{ scale: 0.97 }}
          >
            {Icon && (
              <Icon
                size={24}
                weight={isSelected ? 'fill' : 'regular'}
              />
            )}
            <p className={`mt-2 text-sm font-medium ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--content-primary)]'}`}>
              {roundType.label}
            </p>
            <p className="mt-1 text-[10px] text-[var(--content-muted)] line-clamp-2">
              {roundType.description}
            </p>
            <span className="absolute top-3 right-3 text-[10px] text-[var(--content-tertiary)] font-mono">
              {roundType.defaultDuration}s
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
