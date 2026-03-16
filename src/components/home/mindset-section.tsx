'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { jomorEase } from '@/lib/motion';
import { mindsetPrinciples } from '@/components/home/data';

export function MindsetSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section ref={ref} className="py-20 sm:py-28 lg:py-36 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-transparent via-[var(--surface-raised)]/30 to-transparent">
      <div className="max-w-[90rem] mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: jomorEase }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light">
            Mentalidad
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[var(--content-primary)] font-extralight mt-4 sm:mt-6 tracking-tight">
            El juego es{' '}
            <span className="text-[var(--accent)] italic">mental</span>
          </h2>
          <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light mt-4 sm:mt-6 max-w-xl mx-auto leading-relaxed">
            Tener técnica sin mentalidad te lleva hasta cierto punto. Los grandes del Hip Hop llegaron donde llegaron porque primero cambiaron su manera de pensar.
          </p>
        </motion.div>

        {/* Principles */}
        <div className="space-y-8 sm:space-y-12">
          {mindsetPrinciples.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: jomorEase, delay: 0.2 + index * 0.15 }}
              className="relative"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start p-6 sm:p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-base)]/50 backdrop-blur-sm">
                {/* Number */}
                <div className="lg:col-span-1">
                  <span className="text-4xl sm:text-5xl font-extralight text-[var(--accent)]/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Content */}
                <div className="lg:col-span-6">
                  <h3 className="text-xl sm:text-2xl text-[var(--content-primary)] font-light tracking-tight mb-3 sm:mb-4">
                    {principle.title}
                  </h3>
                  <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light leading-relaxed">
                    {principle.description}
                  </p>
                </div>

                {/* Quote */}
                <div className="lg:col-span-5 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
                  <blockquote className="relative">
                    <span className="absolute -top-2 -left-2 text-4xl text-[var(--accent)]/20 font-serif">&ldquo;</span>
                    <p className="text-[var(--content-secondary)] text-sm italic leading-relaxed pl-4">
                      {principle.quote}
                    </p>
                    <footer className="mt-3 pl-4">
                      <span className="text-xs text-[var(--content-muted)] uppercase tracking-wider">
                        — {principle.author}
                      </span>
                    </footer>
                  </blockquote>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
