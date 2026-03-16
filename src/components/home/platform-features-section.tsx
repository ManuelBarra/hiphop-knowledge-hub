'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';
import { jomorEase } from '@/lib/motion';
import { platformFeatures } from '@/components/home/data';

export function PlatformFeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-5%' });

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-subtle)]">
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
            La plataforma
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[var(--content-primary)] font-extralight mt-3 sm:mt-4 tracking-tight">
            Todo lo que necesitas para aprender, practicar y crecer
          </h2>
        </motion.div>

        {/* Feature list */}
        <div>
          {platformFeatures.map((feature, index) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: jomorEase, delay: 0.1 + index * 0.08 }}
            >
              <Link
                href={feature.href}
                className="group flex items-center justify-between py-5 sm:py-6 lg:py-8 border-t border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors duration-700"
              >
                {/* Left: number + name + description */}
                <div className="flex items-center gap-4 sm:gap-6 lg:gap-10 min-w-0">
                  <span className="shrink-0 text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] font-light tracking-[0.12em] sm:tracking-[0.15em] uppercase">
                    {feature.number}
                  </span>
                  <div className="min-w-0">
                    <span className="block text-lg sm:text-xl md:text-2xl lg:text-3xl text-[var(--content-primary)] font-extralight tracking-tight group-hover:text-[var(--accent)] transition-colors duration-500">
                      {feature.name}
                    </span>
                    <span className="block text-xs sm:text-sm text-[var(--content-muted)] font-light mt-0.5 sm:mt-1">
                      {feature.description}
                    </span>
                  </div>
                </div>

                {/* Right: arrow */}
                <motion.div
                  className="shrink-0 ml-4 opacity-0 group-hover:opacity-100 transition-all duration-500"
                  whileHover={{ x: 4 }}
                >
                  <ArrowUpRight size={16} className="sm:hidden text-[var(--accent)]" />
                  <ArrowUpRight size={20} className="hidden sm:block text-[var(--accent)]" />
                </motion.div>
              </Link>
            </motion.div>
          ))}
          {/* Bottom border */}
          <div className="border-t border-[var(--border-subtle)]" />
        </div>
      </div>
    </section>
  );
}
