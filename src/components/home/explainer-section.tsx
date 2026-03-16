'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { jomorEase } from '@/lib/motion';
import { explainerCards } from '@/components/home/data';

export function ExplainerSection() {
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
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light">
            Qué es Hip Hop for Life
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[var(--content-primary)] font-extralight mt-4 sm:mt-6 tracking-tight max-w-3xl">
            Una academia digital de Hip Hop.{' '}
            <span className="text-[var(--accent)] italic">Con las herramientas que necesitas.</span>
          </h2>
          <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light mt-4 sm:mt-6 max-w-2xl leading-relaxed">
            No es un blog ni una playlist curada. Es la plataforma que te da el currículo, las herramientas y la comunidad para aprender Hip Hop en serio. De Toy a Legend, paso a paso.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {explainerCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: jomorEase, delay: 0.15 + index * 0.1 }}
              className="group relative p-6 sm:p-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-base)]/40 backdrop-blur-sm hover:border-[var(--border-strong)] transition-colors duration-500"
            >
              {/* Icon */}
              <div
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-5 sm:mb-6 transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundColor: `${card.color}15`, border: `1px solid ${card.color}25` }}
              >
                <card.icon size={22} style={{ color: card.color }} weight="duotone" />
              </div>

              {/* Content */}
              <h3 className="text-base sm:text-lg text-[var(--content-primary)] font-light tracking-tight mb-2 sm:mb-3">
                {card.title}
              </h3>
              <p className="text-[var(--content-secondary)] text-xs sm:text-sm font-light leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
