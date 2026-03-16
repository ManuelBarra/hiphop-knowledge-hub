'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { jomorEase } from '@/lib/motion';

export function TaglineSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section ref={ref} className="py-20 sm:py-28 lg:py-40 px-4 sm:px-6 lg:px-12">
      <div className="max-w-5xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: jomorEase }}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-[var(--content-primary)] font-extralight leading-[1.4] sm:leading-[1.35] lg:leading-[1.3] tracking-tight text-balance"
        >
          El Hip Hop no es un género musical. Es una filosofía de vida con seis formas de expresión que nació en las calles del Bronx y conquistó el mundo. Cada elemento tiene su historia, su técnica y su código de honor.{' '}
          <span className="text-[var(--accent)] italic">Aquí los exploramos todos.</span>{' '}
          Sin atajos. Sin versión para principiantes. Solo la cultura en su forma más pura.
        </motion.p>
      </div>
    </section>
  );
}
