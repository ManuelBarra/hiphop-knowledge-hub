'use client'

import type { FiguraRetorica } from '@/lib/bar-analyzer/types'

const FIGURA_CONFIG: Record<FiguraRetorica['type'], { label: string; color: string }> = {
  aliteracion: { label: 'Aliteración', color: '#8b5cf6' },
  anafora:     { label: 'Anáfora',     color: '#06b6d4' },
  metafora:    { label: 'Metáfora',    color: '#f43f5e' },
  simil:       { label: 'Símil',       color: '#f97316' },
}

interface FiguresSectionProps {
  figures: FiguraRetorica[]
}

export function FiguresSection({ figures }: FiguresSectionProps) {
  if (figures.length === 0) return null

  return (
    <div>
      <p className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-widest mb-3">
        Figuras retóricas <span className="text-[var(--content-muted)]">({figures.length})</span>
      </p>
      <div className="flex flex-wrap gap-2">
        {figures.map((fig, i) => {
          const cfg = FIGURA_CONFIG[fig.type]
          return (
            <div
              key={i}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border"
              style={{ borderColor: cfg.color + '40', backgroundColor: cfg.color + '12' }}
            >
              <span className="text-xs font-light" style={{ color: cfg.color }}>{cfg.label}</span>
              {fig.label && <span className="text-xs text-[var(--content-secondary)] font-mono">{fig.label}</span>}
              <span className="text-[10px] text-[var(--content-tertiary)]">v.{fig.lines.map((l) => l + 1).join(', ')}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
