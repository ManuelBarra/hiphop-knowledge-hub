'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import { jomorEase } from '@/lib/motion';

interface Branch {
  id: string;
  name: string;
  tagline: string;
  lessonCount: number;
  color: string;
}

const branches: Branch[] = [
  {
    id: 'mcing',
    name: 'MCing',
    tagline: 'La Palabra Como Arma',
    lessonCount: 27,
    color: '#ef4444',
  },
  {
    id: 'djing',
    name: 'DJing',
    tagline: 'La Arquitectura del Ritmo',
    lessonCount: 20,
    color: '#3b82f6',
  },
  {
    id: 'breaking',
    name: 'Breaking',
    tagline: 'El Cuerpo Como Instrumento',
    lessonCount: 15,
    color: '#22c55e',
  },
  {
    id: 'graffiti',
    name: 'Graffiti',
    tagline: 'Conquistar la Ciudad',
    lessonCount: 15,
    color: '#a855f7',
  },
  {
    id: 'knowledge',
    name: 'Conocimiento',
    tagline: 'El Quinto Elemento',
    lessonCount: 14,
    color: '#d4a853',
  },
  {
    id: 'production',
    name: 'Producción',
    tagline: 'Crear Desde Cero',
    lessonCount: 22,
    color: '#737373',
  },
];

const LEVELS = ['Toy', 'Writer', 'King', 'Legend'];

function BranchCard({ branch, index }: { branch: Branch; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-8%' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: jomorEase, delay: index * 0.07 }}
    >
      <Link
        href={`/doforlove/${branch.id}`}
        className="group relative block p-6 sm:p-7 lg:p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:border-white/10 hover:bg-white/[0.04] transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-strong)] overflow-hidden hover:scale-[1.01]"
        aria-label={`${branch.name} — ${branch.tagline}. ${branch.lessonCount} lecciones`}
      >
        {/* Hover Gradient Glow */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background: `radial-gradient(circle at top right, ${branch.color}15 0%, transparent 60%)`
          }}
        />

        {/* Color accent line */}
        <div
          className="h-[2px] w-10 rounded-full mb-5 sm:mb-6 transition-all duration-500 group-hover:w-16 group-hover:shadow-[0_0_8px] group-hover:shadow-[inherit]"
          style={{ backgroundColor: branch.color }}
          aria-hidden="true"
        />

        {/* Name */}
        <h3
          className="relative z-10 text-xl sm:text-2xl lg:text-3xl text-[var(--content-primary)] font-extralight tracking-tight mb-1 sm:mb-2 transition-colors duration-300"
        >
          {branch.name}
        </h3>

        {/* Tagline */}
        <p className="relative z-10 text-[10px] sm:text-[11px] text-[var(--content-secondary)] uppercase tracking-[0.12em] font-light mb-5 sm:mb-6 group-hover:text-[var(--content-primary)] transition-colors">
          {branch.tagline}
        </p>

        {/* Level progression */}
        <div className="relative z-10 flex items-center gap-1 mb-4 sm:mb-5" aria-label="Progresión de niveles">
          {LEVELS.map((level, i) => (
            <span key={level} className="flex items-center gap-1">
              <span
                className="text-[9px] sm:text-[10px] font-light tracking-wide transition-colors duration-500"
                style={{ color: i === 0 ? branch.color : 'var(--content-muted)', opacity: i === 0 ? 1 : 0.4 }}
              >
                {level}
              </span>
              {i < LEVELS.length - 1 && (
                <span className="text-[var(--content-muted)] opacity-20 text-[9px]" aria-hidden="true">
                  →
                </span>
              )}
            </span>
          ))}
        </div>

        {/* Footer: lesson count + CTA */}
        <div className="relative z-10 flex items-center justify-between mt-auto">
          <span className="text-xs sm:text-sm text-[var(--content-muted)] font-light">
            {branch.lessonCount} lecciones
          </span>
          <span
            className="flex items-center gap-1.5 text-xs font-light opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:translate-x-1"
            style={{ color: branch.color }}
          >
            Empezar
            <ArrowRight size={12} />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function FeaturedSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-5%' });

  return (
    <section
      aria-labelledby="featured-heading"
      className="py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-[90rem] mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: jomorEase }}
          className="mb-6 sm:mb-8 lg:mb-10"
        >
          <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light">
            El Camino
          </span>
          <h2
            id="featured-heading"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[var(--content-primary)] font-extralight mt-3 sm:mt-4 tracking-tight"
          >
            Cada rama, un universo.
          </h2>
          <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light mt-3 sm:mt-4 max-w-xl leading-relaxed">
            Elige tu camino o recórrelos todos. Cada disciplina tiene su propia historia, sus reglas y su alma.
          </p>
        </motion.div>

        {/* Branch cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {branches.map((branch, index) => (
            <BranchCard key={branch.id} branch={branch} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
