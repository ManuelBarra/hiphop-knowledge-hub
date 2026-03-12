'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight, X } from '@phosphor-icons/react';
import { Permanent_Marker } from 'next/font/google';
import { GRAFFITI_BACKGROUNDS, BACKGROUND_TYPES } from '@/data/graffiti-backgrounds';
import type { GraffitiBackground, GraffitiBackgroundType } from '@/types';

const graffitiFont = Permanent_Marker({ subsets: ['latin'], weight: '400' });

interface BackgroundSelectorProps {
  onSelect: (bg: GraffitiBackground) => void;
  onSkip: () => void;
}

const ALL_FILTER = 'all' as const;
type FilterType = typeof ALL_FILTER | GraffitiBackgroundType;

const filters: { value: FilterType; label: string }[] = [
  { value: 'all',     label: 'Todos' },
  { value: 'wall',    label: BACKGROUND_TYPES.wall },
  { value: 'train',   label: BACKGROUND_TYPES.train },
  { value: 'tunnel',  label: BACKGROUND_TYPES.tunnel },
  { value: 'outdoor', label: BACKGROUND_TYPES.outdoor },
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
            Elige tu <span className="text-amber-400 italic">spot</span>
          </h1>
        </div>
        <button
          onClick={onSkip}
          className="flex items-center gap-2 text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors duration-300 uppercase tracking-wider"
        >
          <X size={14} />
          Fondo negro
        </button>
      </header>

      {/* Subtitle */}
      <div className="px-6 pt-5 pb-4">
        <p className="text-sm text-[var(--content-secondary)] font-light max-w-lg">
          Spots de graffiti mundiales y trenes de distintas ciudades. Pinta sobre la historia de la cultura.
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
                  ? 'bg-amber-400 text-[var(--content-inverse)]'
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
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"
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
                className={`relative aspect-video rounded-xl overflow-hidden border transition-all duration-300 text-left ${
                  selectedId === bg.id
                    ? 'border-amber-400 ring-2 ring-amber-400/50'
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

                {/* Atmospheric overlay — darkens top & bottom */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: hoveredId === bg.id
                      ? 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.2) 100%)'
                      : 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 55%, rgba(0,0,0,0.35) 100%)',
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
                      className="absolute top-2 right-2 w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center"
                    >
                      <ArrowRight size={10} className="text-[var(--content-inverse)]" weight="bold" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Graffiti-style city tag */}
                <div className="absolute bottom-0 left-0 right-0 px-3 pb-2.5 pt-6">
                  <p
                    className={`${graffitiFont.className} text-[var(--content-primary)] leading-none`}
                    style={{
                      fontSize: 'clamp(1rem, 3.5vw, 1.4rem)',
                      textShadow: [
                        '-2px -2px 0 #000',
                        '2px -2px 0 #000',
                        '-2px  2px 0 #000',
                        '2px  2px 0 #000',
                        '0 3px 8px rgba(0,0,0,0.9)',
                      ].join(', '),
                    }}
                  >
                    {bg.city}
                  </p>
                  <p className="text-[var(--content-secondary)] text-[9px] flex items-center gap-1 mt-0.5 font-light">
                    <MapPin size={8} weight="fill" />
                    {bg.name}
                  </p>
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
