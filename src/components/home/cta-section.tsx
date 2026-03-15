'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import { jomorEase } from '@/lib/motion';

export function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section ref={ref} className="py-20 sm:py-28 lg:py-40 px-4 sm:px-6 lg:px-12">
      <div className="max-w-[90rem] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: jomorEase }}
        >
          <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light block mb-6 sm:mb-8">
            El conocimiento es libre. El respeto se gana.
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-[var(--content-primary)] font-extralight tracking-tight leading-[0.95]">
            Empieza el
            <br />
            <span className="text-[var(--accent)] italic">Viaje</span>
          </h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: jomorEase, delay: 0.4 }}
            className="mt-10 sm:mt-12 lg:mt-16"
          >
            <Link
              href="/doforlove"
              className="inline-flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-[var(--gray-950)] font-light tracking-[0.08em] sm:tracking-[0.1em] uppercase bg-[var(--accent)] rounded-full px-6 sm:px-10 py-3 sm:py-4 hover:opacity-90 transition-all duration-700"
            >
              Unete al Movimiento
              <ArrowRight size={14} className="sm:hidden" /><ArrowRight size={16} className="hidden sm:block" />
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: jomorEase, delay: 0.6 }}
            className="text-[var(--content-muted)] text-xs sm:text-sm font-light mt-8 sm:mt-10 lg:mt-12"
          >
            Hip Hop for Life - Preservando la cultura. Guiando el futuro.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
