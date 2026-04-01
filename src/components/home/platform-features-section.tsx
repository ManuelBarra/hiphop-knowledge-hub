'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';
import { jomorEase } from '@/lib/motion';

const tools = [
  {
    name: 'Cereal Bars',
    description:
      'Pega tu letra y en segundos tienes el análisis completo: sílabas por verso, esquema de rima, dónde flojea el flow y cómo arreglarlo. La herramienta técnica del MC.',
    detail: 'Sílabas · Esquema de rima · Análisis de flow',
    href: '/tools/bar-counter',
    color: '#ef4444',
    tag: 'MCing',
    featured: true,
  },
  {
    name: 'Freestyle Trainer',
    description:
      'Beats reales, palabras aleatorias y temporizador. Practica cuando quieras.',
    href: '/tools/freestyle',
    color: '#22c55e',
    tag: 'MCing',
    featured: false,
  },
  {
    name: 'Graffiti Canvas',
    description:
      'Canvas de spray 3D. Elige fondo, caps y estilo. Guarda y comparte tu pieza.',
    href: '/graffiti',
    color: '#a855f7',
    tag: 'Graffiti',
    featured: false,
  },
];

export function PlatformFeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-5%' });

  const [featured, ...rest] = tools;

  return (
    <section
      aria-labelledby="tools-heading"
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
            Práctica real
          </span>
          <h2
            id="tools-heading"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[var(--content-primary)] font-extralight mt-3 sm:mt-4 tracking-tight"
          >
            Más que lecciones.
          </h2>
          <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light mt-3 sm:mt-4 max-w-xl leading-relaxed">
            Herramientas interactivas para practicar lo que aprendes.
          </p>
        </motion.div>

        {/* Tools grid: featured card (2/3) + two small cards (1/3 stacked) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* Featured: Cereal Bars — spans 2 cols on md+ */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: jomorEase, delay: 0.1 }}
            className="md:col-span-2"
          >
            <Link
              href={featured.href}
              className="group flex flex-col h-full p-7 sm:p-9 rounded-2xl border border-[var(--border-default)] bg-[var(--surface-raised)]/50 hover:border-[var(--border-strong)] hover:bg-[var(--surface-raised)]/80 transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-strong)]"
              aria-label={`${featured.name}: ${featured.description}`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5 sm:mb-7">
                <div className="flex items-center gap-2.5">
                  <span
                    className="text-[9px] sm:text-[10px] font-light tracking-[0.15em] uppercase px-2.5 py-1 rounded-full border"
                    style={{
                      color: featured.color,
                      borderColor: `${featured.color}40`,
                      backgroundColor: `${featured.color}10`,
                    }}
                  >
                    {featured.tag}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-light tracking-[0.12em] uppercase px-2.5 py-1 rounded-full bg-[var(--surface-overlay)] text-[var(--content-muted)]">
                    Herramienta técnica
                  </span>
                </div>
                <motion.div
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  whileHover={{ x: 2, y: -2 }}
                >
                  <ArrowUpRight size={20} style={{ color: featured.color }} aria-hidden="true" />
                </motion.div>
              </div>

              {/* Color accent */}
              <div
                className="h-[2px] w-10 rounded-full mb-6 sm:mb-8 transition-all duration-500 group-hover:w-16"
                style={{ backgroundColor: featured.color }}
                aria-hidden="true"
              />

              {/* Name */}
              <h3 className="text-2xl sm:text-3xl lg:text-4xl text-[var(--content-primary)] font-extralight tracking-tight mb-3 sm:mb-4">
                {featured.name}
              </h3>

              {/* Description */}
              <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light leading-relaxed flex-1 max-w-lg">
                {featured.description}
              </p>

              {/* Detail pills */}
              <div className="flex flex-wrap gap-2 mt-6 sm:mt-8">
                {featured.detail?.split(' · ').map((item) => (
                  <span
                    key={item}
                    className="text-[10px] sm:text-[11px] font-light px-3 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--content-muted)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Link>
          </motion.div>

          {/* Secondary tools — stacked in 1 col */}
          <div className="flex flex-col gap-4 sm:gap-5">
            {rest.map(({ name, description, href, color, tag }, index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: jomorEase, delay: 0.2 + index * 0.1 }}
                className="flex-1"
              >
                <Link
                  href={href}
                  className="group flex flex-col h-full p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-raised)]/30 hover:border-[var(--border-strong)] hover:bg-[var(--surface-raised)]/60 transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-strong)]"
                  aria-label={`${name}: ${description}`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <span
                      className="text-[9px] sm:text-[10px] font-light tracking-[0.15em] uppercase px-2.5 py-1 rounded-full border"
                      style={{ color, borderColor: `${color}40`, backgroundColor: `${color}10` }}
                    >
                      {tag}
                    </span>
                    <motion.div
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      whileHover={{ x: 2, y: -2 }}
                    >
                      <ArrowUpRight size={16} style={{ color }} aria-hidden="true" />
                    </motion.div>
                  </div>

                  <div
                    className="h-[1px] w-6 rounded-full mb-4 transition-all duration-500 group-hover:w-10"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />

                  <h3 className="text-lg sm:text-xl text-[var(--content-primary)] font-extralight tracking-tight mb-2">
                    {name}
                  </h3>
                  <p className="text-[var(--content-secondary)] text-xs font-light leading-relaxed flex-1">
                    {description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
