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
    <section
      ref={ref}
      aria-labelledby="cta-heading"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-[90rem] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: jomorEase }}
        >
          <h2
            id="cta-heading"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-[var(--content-primary)] font-extralight tracking-tight leading-[0.95]"
          >
            Empieza hoy.{' '}
            <span className="text-[var(--accent)] italic">Es gratis.</span>
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: jomorEase, delay: 0.25 }}
            className="text-[var(--content-secondary)] text-sm sm:text-base font-light mt-6 sm:mt-8 max-w-sm mx-auto leading-relaxed"
          >
            Sin tarjeta de crédito. Sin compromiso. Solo Hip Hop.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: jomorEase, delay: 0.4 }}
            className="mt-10 sm:mt-12"
          >
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-[var(--gray-950)] font-light tracking-[0.08em] sm:tracking-[0.1em] uppercase bg-[var(--accent)] rounded-full px-8 sm:px-10 py-3.5 sm:py-4 hover:opacity-90 transition-opacity duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Crear cuenta gratis
              <ArrowRight size={14} className="sm:hidden" aria-hidden="true" />
              <ArrowRight size={16} className="hidden sm:block" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: jomorEase, delay: 0.6 }}
            className="text-[var(--content-muted)] text-xs sm:text-sm font-light mt-6 sm:mt-8 max-w-md mx-auto leading-relaxed"
          >
            Ya dentro: accede a todas las lecciones, el Graffiti Canvas y el Freestyle Trainer.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
