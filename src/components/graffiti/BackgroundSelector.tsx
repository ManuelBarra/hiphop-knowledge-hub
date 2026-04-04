'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from '@phosphor-icons/react';
import { GRAFFITI_BACKGROUNDS, BACKGROUND_TYPES } from '@/data/graffiti-backgrounds';
import type { GraffitiBackground, GraffitiBackgroundType } from '@/types';

interface BackgroundSelectorProps {
  onSelect: (bg: GraffitiBackground) => void;
  onSkip: () => void;
}

const ALL_FILTER = 'all' as const;
type FilterType = typeof ALL_FILTER | GraffitiBackgroundType;

const filters: { value: FilterType; label: string }[] = [
  { value: 'all',      label: 'Todos' },
  { value: 'brick',    label: BACKGROUND_TYPES.brick },
  { value: 'concrete', label: BACKGROUND_TYPES.concrete },
  { value: 'metal',    label: BACKGROUND_TYPES.metal },
  { value: 'wood',     label: BACKGROUND_TYPES.wood },
];

export default function BackgroundSelector({ onSelect, onSkip }: BackgroundSelectorProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [hoveredId, setHoveredId]       = useState<string | null>(null);
  const [selectedId, setSelectedId]     = useState<string | null>(null);

  const filtered = activeFilter === 'all'
    ? GRAFFITI_BACKGROUNDS
    : GRAFFITI_BACKGROUNDS.filter((bg) => bg.type === activeFilter);

  const handleSelect = (bg: GraffitiBackground) => {
    setSelectedId(bg.id);
    setTimeout(() => onSelect(bg), 300);
  };

  return (
    <div className="min-h-screen bg-[var(--surface-base)] flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 border-b border-[var(--border-default)]">
        <div>
          <p className="text-[10px] text-[var(--content-secondary)] uppercase tracking-[0.15em] mb-1">
            Graffiti Challenge
          </p>
          <h1 className="text-xl font-light text-[var(--content-primary)] tracking-tight">
            Elige tu <span className="text-[var(--accent)] italic">textura</span>
          </h1>
        </div>
        <button
          onClick={onSkip}
          className="flex items-center gap-2 text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors duration-300 uppercase tracking-wider"
        >
          <X size={14} />
          Fondo limpio
        </button>
      </header>

      {/* Subtitle */}
      <div className="px-6 pt-5 pb-4">
        <p className="text-sm text-[var(--content-secondary)] font-light max-w-lg">
          Superficies reales para pintar. Ladrillo, hormigón, metal y madera — elige tu lienzo.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="px-6 pb-5">
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`text-[11px] px-4 py-2 rounded-full uppercase tracking-wider font-light transition-all duration-300 ${
                activeFilter === f.value
                  ? 'bg-[var(--accent)] text-[var(--gray-950)]'
                  : 'border border-[var(--border-strong)] text-[var(--content-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--content-primary)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 px-6 pb-8 overflow-y-auto">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((bg) => (
              <motion.button
                key={bg.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                onClick={() => handleSelect(bg)}
                onMouseEnter={() => setHoveredId(bg.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`relative aspect-[4/3] rounded-xl overflow-hidden border transition-all duration-300 text-left ${
                  selectedId === bg.id
                    ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/30'
                    : 'border-[var(--border-default)] hover:border-[var(--border-strong)]'
                }`}
              >
                {/* Background image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500"
                  style={{
                    backgroundImage: `url(${bg.imageUrl})`,
                    transform: hoveredId === bg.id ? 'scale(1.06)' : 'scale(1)',
                  }}
                />

                {/* Fallback gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--surface-overlay)] to-[var(--surface-base)] -z-10" />

                {/* Bottom overlay for text readability */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: hoveredId === bg.id
                      ? 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.1) 100%)'
                      : 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.2) 100%)',
                  }}
                />

                {/* Type badge */}
                <span className="absolute top-2 left-2 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/60 text-[var(--content-primary)] font-light">
                  {BACKGROUND_TYPES[bg.type]}
                </span>

                {/* Selected indicator */}
                <AnimatePresence>
                  {selectedId === bg.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[var(--accent)] flex items-center justify-center"
                    >
                      <ArrowRight size={10} className="text-[var(--content-inverse)]" weight="bold" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Texture name */}
                <div className="absolute bottom-0 left-0 right-0 px-3 pb-2.5 pt-6">
                  <p
                    className="text-[var(--content-primary)] font-medium leading-none"
                    style={{
                      fontSize: 'clamp(0.75rem, 2.5vw, 0.9rem)',
                      textShadow: '0 1px 4px rgba(0,0,0,0.8)',
                    }}
                  >
                    {bg.name}
                  </p>
                  {bg.description && (
                    <p className="text-[var(--content-secondary)] text-[8px] mt-0.5 font-light line-clamp-1">
                      {bg.description}
                    </p>
                  )}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom CTA */}
      <div className="px-6 py-4 border-t border-[var(--border-default)] bg-[var(--surface-base)] backdrop-blur-sm">
        <button
          onClick={onSkip}
          className="text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors duration-300 font-light"
        >
          Continuar sin fondo →
        </button>
      </div>
    </div>
  );
}
