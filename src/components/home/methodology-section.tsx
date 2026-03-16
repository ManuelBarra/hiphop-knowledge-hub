'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { jomorEase } from '@/lib/motion';
import { methodologyPillars } from '@/components/home/data';

export function MethodologySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section ref={ref} className="py-20 sm:py-28 lg:py-36 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-subtle)]">
      <div className="max-w-[90rem] mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: jomorEase }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light">
            El Método
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[var(--content-primary)] font-extralight mt-4 sm:mt-6 tracking-tight">
            Aprende como se aprende{' '}
            <span className="text-[var(--accent)] italic">en la calle</span>
          </h2>
          <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light mt-4 sm:mt-6 max-w-xl mx-auto leading-relaxed">
            No hay ningún tutorial que sustituya las horas de práctica. Pero hay una secuencia que funciona: la misma que usaron los fundadores del movimiento.
          </p>
        </motion.div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-16">
          {methodologyPillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: jomorEase, delay: 0.2 + index * 0.15 }}
              className="relative group"
            >
              {/* Number indicator */}
              <span className="absolute -top-2 -left-2 text-[80px] sm:text-[100px] font-extralight text-[var(--surface-overlay)] opacity-50 select-none leading-none">
                {String(index + 1).padStart(2, '0')}
              </span>

              {/* Content */}
              <div className="relative pt-8 sm:pt-10">
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundColor: `${pillar.color}15`, border: `1px solid ${pillar.color}30` }}
                >
                  <pillar.icon size={24} style={{ color: pillar.color }} weight="duotone" />
                </div>

                <h3 className="text-xl sm:text-2xl text-[var(--content-primary)] font-light tracking-tight mb-3 sm:mb-4">
                  {pillar.title}
                </h3>

                <p className="text-[var(--content-secondary)] text-sm font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
