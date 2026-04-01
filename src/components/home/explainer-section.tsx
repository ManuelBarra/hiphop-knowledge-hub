'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Microphone, MusicNotes, PersonSimpleRun, BookOpen, ArrowRight } from '@phosphor-icons/react';
import { jomorEase } from '@/lib/motion';

const profiles = [
  {
    Icon: Microphone,
    color: '#ef4444',
    label: 'MC / Rapper',
    description:
      'Quieres entender la técnica detrás de las rimas, el flow y la métrica. No solo improvisar, sino dominar el arte.',
    href: '/doforlove/mcing',
  },
  {
    Icon: MusicNotes,
    color: '#3b82f6',
    label: 'DJ / Productor',
    description:
      'Necesitas una base sólida: teoría del scratch, historia del sampleo, o cómo construir un beat desde cero.',
    href: '/doforlove/djing',
  },
  {
    Icon: PersonSimpleRun,
    color: '#22c55e',
    label: 'Breaker / Dancer',
    description:
      'El breaking ya es deporte olímpico. Aprende su historia, fundamentos y evolución desde el Bronx.',
    href: '/doforlove/breaking',
  },
  {
    Icon: BookOpen,
    color: '#d4a853',
    label: 'Curioso / Fan',
    description:
      'Escuchas Hip Hop desde siempre pero quieres entender la cultura de verdad — no solo la música.',
    href: '/doforlove/knowledge',
  },
];

export function ExplainerSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section
      ref={ref}
      aria-labelledby="explainer-heading"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-[90rem] mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: jomorEase }}
          className="mb-8 sm:mb-10"
        >
          <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light">
            Esto es para ti si...
          </span>
          <h2
            id="explainer-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[var(--content-primary)] font-extralight mt-4 sm:mt-6 tracking-tight max-w-3xl"
          >
            ¿Llevas tiempo buscando aprender{' '}
            <span className="text-[var(--accent)] italic">Hip Hop de verdad?</span>
          </h2>
        </motion.div>

        {/* Profile cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {profiles.map(({ Icon, color, label, description, href }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: jomorEase, delay: 0.15 + index * 0.1 }}
              className="group relative p-6 sm:p-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-raised)]/40 backdrop-blur-sm hover:border-[var(--border-strong)] transition-colors duration-500"
            >
              {/* Icon */}
              <div
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-5 sm:mb-6 transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundColor: `${color}18`, border: `1px solid ${color}28` }}
              >
                <Icon size={22} style={{ color }} weight="duotone" aria-hidden="true" />
              </div>

              {/* Content */}
              <h3 className="text-base sm:text-lg text-[var(--content-primary)] font-light tracking-tight mb-2 sm:mb-3">
                {label}
              </h3>
              <p className="text-[var(--content-secondary)] text-xs sm:text-sm font-light leading-relaxed">
                {description}
              </p>

              <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <Link
                  href={href}
                  className="text-[11px] font-light uppercase tracking-wider flex items-center gap-1.5 transition-colors duration-300"
                  style={{ color }}
                >
                  Ver currículo
                  <ArrowRight size={10} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
