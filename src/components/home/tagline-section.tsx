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
          El Hip Hop no es un genero. Es una filosofia con seis formas de expresion.
          Cada camino tiene su historia, su tecnica y su codigo.{' '}
          <span className="text-[var(--accent)] italic">Aqui los exploramos todos.</span>{' '}
          Sin atajos. Sin falsas promesas. Solo la cultura en su forma mas pura.
        </motion.p>
      </div>
    </section>
  );
}
