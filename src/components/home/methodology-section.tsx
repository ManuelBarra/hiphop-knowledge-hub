'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, BookOpenText, Trophy, ArrowRight } from '@phosphor-icons/react';
import { jomorEase } from '@/lib/motion';

const steps = [
  {
    number: '01',
    Icon: MapPin,
    title: 'Elige tu rama',
    description:
      'MCing, DJing, Breaking, Graffiti, Conocimiento o Producción. O todas. Tú mandas.',
    color: '#ef4444',
  },
  {
    number: '02',
    Icon: BookOpenText,
    title: 'Aprende a tu ritmo',
    description:
      'Lecciones en texto, vídeos, ejercicios prácticos y quizzes. A tu ritmo, sin presión.',
    color: '#3b82f6',
  },
  {
    number: '03',
    Icon: Trophy,
    title: 'Sube de nivel',
    description:
      'Toy → Writer → King → Legend. Cada lección suma XP. Cada nivel demuestra lo que sabes.',
    color: '#d4a853',
  },
];

export function MethodologySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section
      ref={ref}
      aria-labelledby="methodology-heading"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-[90rem] mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: jomorEase }}
          className="text-center mb-8 sm:mb-12"
        >
          <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light">
            Cómo funciona
          </span>
          <h2
            id="methodology-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[var(--content-primary)] font-extralight mt-4 sm:mt-6 tracking-tight"
          >
            ¿Cómo funciona?{' '}
            <span className="text-[var(--accent)] italic">Sin complicaciones.</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-16">
          {steps.map(({ number, Icon, title, description, color }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: jomorEase, delay: 0.2 + index * 0.15 }}
              className="relative group"
            >
              {/* Background step number */}
              <span
                className="absolute -top-2 -left-2 text-[80px] sm:text-[100px] font-extralight text-[var(--surface-overlay)] opacity-40 select-none leading-none"
                aria-hidden="true"
              >
                {number}
              </span>

              {/* Content */}
              <div className="relative pt-8 sm:pt-10">
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <Icon size={24} style={{ color }} weight="duotone" aria-hidden="true" />
                </div>

                <h3 className="text-xl sm:text-2xl text-[var(--content-primary)] font-light tracking-tight mb-3 sm:mb-4">
                  {title}
                </h3>

                <p className="text-[var(--content-secondary)] text-sm font-light leading-relaxed">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: jomorEase, delay: 0.7 }}
          className="flex justify-center mt-12 sm:mt-16"
        >
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2.5 text-sm font-light tracking-wide bg-[var(--accent)] text-[var(--gray-950)] rounded-full px-8 py-3.5 hover:opacity-90 transition-opacity duration-300"
          >
            Empezar ahora gratis
            <ArrowRight size={15} weight="bold" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
