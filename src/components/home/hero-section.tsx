'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import { jomorEase } from '@/lib/motion';

const BRANCH_COLORS = [
  '#ef4444', // mcing
  '#3b82f6', // djing
  '#22c55e', // breaking
  '#a855f7', // graffiti
  '#d4a853', // knowledge
  '#737373', // production
];

const BLOB_POSITIONS = [
  { left: '-5%', top: '-10%' },
  { left: '55%', top: '-15%' },
  { left: '25%', top: '40%' },
  { left: '-10%', top: '55%' },
  { left: '65%', top: '50%' },
  { left: '40%', top: '80%' },
];

export function HeroSection() {
  const ref = useRef(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -60]);

  return (
    <section
      ref={ref}
      role="banner"
      aria-labelledby="hero-heading"
      className="relative flex flex-col justify-center px-4 sm:px-6 lg:px-12 pt-28 sm:pt-36 lg:pt-44 pb-20 sm:pb-28 lg:pb-36 overflow-hidden min-h-[85vh]"
    >
      {/* Ambient background: colored blobs */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {BRANCH_COLORS.map((color, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-[100px] sm:blur-[140px] opacity-[0.07]"
            style={{
              backgroundColor: color,
              width: '45vw',
              height: '45vw',
              left: BLOB_POSITIONS[i].left,
              top: BLOB_POSITIONS[i].top,
            }}
            animate={
              shouldReduce
                ? {}
                : {
                    x: [0, 15, -15, 0],
                    y: [0, -15, 15, 0],
                  }
            }
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 1.5,
            }}
          />
        ))}
      </div>

      {/* Base overlay */}
      <div className="absolute inset-0 bg-[var(--surface-base)]/80" aria-hidden="true" />

      {/* Decorative gold line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, ease: jomorEase, delay: 0.8 }}
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/30 to-transparent origin-left"
        aria-hidden="true"
      />

      <motion.div style={{ opacity, y }} className="relative max-w-[90rem] mx-auto w-full">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: jomorEase }}
          className="mb-8 sm:mb-10"
        >
          <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] text-[var(--accent)] font-light tracking-[0.2em] uppercase">
            <span className="w-6 h-px bg-[var(--accent)]" aria-hidden="true" />
            Hip Hop For Life
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: jomorEase, delay: 0.1 }}
          className="text-[clamp(2.6rem,8vw,7rem)] text-[var(--content-primary)] font-extralight leading-[0.90] tracking-[-0.03em] max-w-5xl"
        >
          La cultura no se explica,
          <br />
          <span className="text-[var(--accent)] italic font-light">se practica.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: jomorEase, delay: 0.25 }}
          className="text-[var(--content-secondary)] text-base sm:text-lg lg:text-xl font-light max-w-xl leading-relaxed mt-6 sm:mt-8"
        >
          MCing, DJing, Breaking, Graffiti, Producción y Conocimiento — cada elemento con su propio recorrido. Aprende a tu ritmo. Nadie va a hacerlo por ti.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: jomorEase, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mt-10 sm:mt-12"
        >
          <Link
            href="/auth/register"
            className="group relative inline-flex items-center gap-2.5 text-sm font-light tracking-wide bg-[var(--accent)] text-[var(--gray-950)] rounded-full px-7 sm:px-8 py-3.5 sm:py-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(212,168,83,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
            <span className="relative z-10">Entra gratis</span>
            <ArrowRight size={16} weight="bold" aria-hidden="true" className="relative z-10 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/doforlove"
            className="inline-flex items-center gap-2.5 text-sm font-light tracking-wide text-[var(--content-secondary)] border border-white/5 bg-white/[0.03] backdrop-blur-md rounded-full px-7 sm:px-8 py-3.5 sm:py-4 hover:border-white/20 hover:text-[var(--content-primary)] hover:bg-white/[0.06] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-strong)]"
          >
            Explorar el programa
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: jomorEase, delay: 0.8 }}
          className="mt-16 sm:mt-20"
        >
          <motion.div
            animate={shouldReduce ? {} : { y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-start gap-2"
          >
            <span className="text-[10px] text-[var(--content-muted)] uppercase tracking-[0.15em] font-light">
              Scroll
            </span>
            <div className="w-px h-8 bg-gradient-to-b from-[var(--content-muted)] to-transparent" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
