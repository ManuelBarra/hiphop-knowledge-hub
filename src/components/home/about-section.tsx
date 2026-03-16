'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { jomorEase } from '@/lib/motion';
import { stats } from '@/components/home/data';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section ref={ref} className="py-20 sm:py-28 lg:py-40 px-4 sm:px-6 lg:px-12">
      <div className="max-w-[90rem] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-32">
          {/* Left column - heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: jomorEase }}
          >
            <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light">
              La Filosofia
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-[var(--content-primary)] font-extralight mt-4 sm:mt-6 tracking-tight leading-[1.15] sm:leading-[1.1]">
              Peace, Love,
              <br />
              Unity &{' '}
              <span className="text-[var(--accent)] italic">Having Fun</span>
            </h2>
          </motion.div>

          {/* Right column - text + stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: jomorEase, delay: 0.2 }}
            className="flex flex-col justify-end"
          >
            <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light leading-[1.7] sm:leading-[1.8] mb-10 sm:mb-12 lg:mb-16">
              Hip Hop for Life existe para que la cultura no se pierda en el consumo superficial. No somos una playlist ni un documental de Netflix. Somos la guía para que entiendas de dónde viene cada elemento, por qué importa y cómo se practica en serio. No necesitas permiso para empezar. Solo hambre de aprender y respeto por lo que viniste a buscar.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:flex sm:items-center gap-6 sm:gap-8 lg:gap-12 flex-wrap">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, ease: jomorEase, delay: 0.4 + i * 0.1 }}
                >
                  <span className="block text-2xl sm:text-3xl md:text-4xl text-[var(--content-primary)] font-extralight tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.12em] sm:tracking-[0.15em] font-light mt-1 sm:mt-2 block">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
