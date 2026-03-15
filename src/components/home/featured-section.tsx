'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';
import { jomorEase } from '@/lib/motion';
import { elements } from '@/components/home/data';
import type { HipHopElement } from '@/components/home/data';

function FeaturedElementCard({
  element,
  index,
}: {
  element: HipHopElement;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: jomorEase, delay: index * 0.1 }}
    >
      <Link
        href={`/doforlove/${element.id}`}
        className="group block"
      >
        <div className="relative py-6 sm:py-8 lg:py-12 border-t border-[var(--border-subtle)] group-hover:border-[var(--border-strong)] transition-colors duration-700">
          {/* Top row: number + name */}
          <div className="flex items-start justify-between mb-4 sm:mb-6 lg:mb-8">
            <div className="flex items-baseline gap-3 sm:gap-4 lg:gap-6">
              <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] font-light tracking-[0.12em] sm:tracking-[0.15em] uppercase">
                {element.number}/{element.total}
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-[var(--content-primary)] font-extralight tracking-tight group-hover:text-[var(--accent)] transition-colors duration-700">
                {element.name}
              </h3>
            </div>
            <motion.div
              className="mt-1 sm:mt-2 lg:mt-3 opacity-0 group-hover:opacity-100 transition-all duration-700"
              whileHover={{ x: 4 }}
            >
              <ArrowUpRight size={16} className="sm:hidden text-[var(--accent)]" /><ArrowUpRight size={20} className="hidden sm:block text-[var(--accent)]" />
            </motion.div>
          </div>

          {/* Bottom row: tagline + description */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-3 lg:gap-4">
            <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.12em] sm:tracking-[0.15em] font-light">
              {element.tagline}
            </span>
            <p className="text-[var(--content-secondary)] text-xs sm:text-sm font-light max-w-sm leading-relaxed">
              {element.description}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function FeaturedSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-5%' });

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-[90rem] mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: jomorEase }}
          className="mb-10 sm:mb-14 lg:mb-20"
        >
          <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light">
            Los Caminos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[var(--content-primary)] font-extralight mt-3 sm:mt-4 tracking-tight">
            Seis Elementos del Conocimiento
          </h2>
        </motion.div>

        {/* Element cards */}
        <div>
          {elements.map((element, index) => (
            <FeaturedElementCard
              key={element.id}
              element={element}
              index={index}
            />
          ))}
          {/* Bottom border for last card */}
          <div className="border-t border-[var(--border-subtle)]" />
        </div>
      </div>
    </section>
  );
}
