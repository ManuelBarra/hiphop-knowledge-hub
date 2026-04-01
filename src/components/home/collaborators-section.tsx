'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';
import { jomorEase } from '@/lib/motion';

const collaborators = [
  {
    name: 'El Pitch Bar',
    handle: '@elpitchbar',
    description: 'Bar & espacio cultural en Barcelona donde el Hip Hop tiene voz, escena y crew. Punto de encuentro de la cultura.',
    url: 'https://www.instagram.com/elpitchbar/',
    tag: 'Espacio Cultural · BCN',
  },
  {
    name: 'Central Station BCN',
    handle: '@centralstationbcn',
    description: 'La tienda de referencia del street art en Barcelona. Aerosoles, rotuladores, vestuario y todo lo que necesitas para pintar.',
    url: 'https://www.centralstationbcn.com/',
    tag: 'Street Art Store · BCN',
  },
]

export function CollaboratorsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section ref={ref} className="py-20 sm:py-28 lg:py-40 px-4 sm:px-6 lg:px-12">
      <div className="max-w-[90rem] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: jomorEase }}
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light block mb-4">
            Colaboradores
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[var(--content-primary)] font-extralight tracking-tight leading-[1.15]">
            La Cultura en la{' '}
            <span className="text-[var(--accent)] italic">Calle</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--border-subtle)]">
          {collaborators.map((collab, i) => (
            <motion.a
              key={collab.name}
              href={collab.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: jomorEase, delay: 0.15 + i * 0.1 }}
              className="group relative bg-[var(--surface-base)] p-8 sm:p-10 lg:p-12 flex flex-col gap-6 hover:bg-[var(--surface-raised)] transition-colors duration-500"
            >
              {/* Top row */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] sm:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] font-light mb-2">
                    {collab.tag}
                  </p>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl text-[var(--content-primary)] font-extralight tracking-tight">
                    {collab.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--content-muted)] font-light mt-1">
                    {collab.handle}
                  </p>
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-[var(--content-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0 mt-1"
                />
              </div>

              {/* Description */}
              <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light leading-[1.7] sm:leading-[1.8]">
                {collab.description}
              </p>

              {/* Bottom label */}
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.15em] text-[var(--content-muted)] font-light group-hover:text-[var(--accent)] transition-colors duration-300">
                Visitar →
              </span>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
