'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import { jomorEase } from '@/lib/motion';

export function DoForLoveSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section ref={ref} className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-subtle)]">
      <div className="max-w-[90rem] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: jomorEase }}
          >
            <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light">
              El Mapa Completo
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-[var(--content-primary)] font-extralight mt-4 sm:mt-6 tracking-tight leading-[1.15] sm:leading-[1.1]">
              Do for{' '}
              <span className="text-[var(--accent)] italic">Love</span>
            </h2>
            <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light leading-[1.7] sm:leading-[1.8] mt-6 sm:mt-8 max-w-lg">
              Seis caminos. Un mapa. Cada rama del Hip Hop tiene su propio currículo: desde los fundamentos básicos hasta las técnicas de nivel profesional. Lecciones con video, ejercicios prácticos, documentales esenciales y recursos verificados. No es un curso con principio y fin. Es una biblioteca viva que crece con la cultura. Entra cuando quieras. Avanza a tu ritmo. Pero avanza.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: jomorEase, delay: 0.2 }}
            className="flex justify-start lg:justify-end"
          >
            <Link
              href="/doforlove"
              className="group inline-flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-[var(--content-primary)] font-light tracking-[0.08em] sm:tracking-[0.1em] uppercase border border-[var(--border-default)] rounded-full px-6 sm:px-10 py-3 sm:py-4 hover:border-[var(--border-interactive)] hover:bg-[var(--content-primary)] hover:text-[var(--content-inverse)] transition-all duration-700"
            >
              Explora el Mapa
              <ArrowRight size={14} className="sm:hidden group-hover:translate-x-1 transition-transform duration-500" /><ArrowRight size={16} className="hidden sm:block group-hover:translate-x-1 transition-transform duration-500" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
