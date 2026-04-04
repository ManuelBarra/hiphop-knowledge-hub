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

const SOCIAL_PROOF = ['6 ramas', '+200 lecciones', 'Freestyle Trainer', 'Graffiti Canvas'];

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
      className="relative flex flex-col justify-center px-4 sm:px-6 lg:px-12 pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden"
    >
      {/* Ambient background: 6 colored blobs */}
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

      <motion.div style={{ opacity, y }} className="relative max-w-[90rem] mx-auto w-full">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: jomorEase }}
          className="mb-6 sm:mb-8"
        >
          <span className="inline-flex items-center text-[10px] sm:text-[11px] text-[var(--content-muted)] font-light tracking-[0.18em] uppercase border border-[var(--border-default)] rounded-full px-4 py-1.5">
            La academia de Hip Hop en español
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: jomorEase, delay: 0.1 }}
          className="text-[clamp(2.8rem,8vw,6.5rem)] text-[var(--content-primary)] font-extralight leading-[0.93] tracking-[-0.03em] max-w-4xl"
        >
          Aprende Hip Hop.
          <br />
          <span className="text-[var(--accent)] italic">Aquí está el camino.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: jomorEase, delay: 0.25 }}
          className="text-[var(--content-secondary)] text-base sm:text-lg lg:text-xl font-light max-w-2xl leading-relaxed mt-6 sm:mt-8"
        >
          6 ramas del Hip Hop. Lecciones interactivas, herramientas de práctica y un sistema de
          niveles. Gratis para empezar.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: jomorEase, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mt-8 sm:mt-10"
        >
          <Link
            href="/auth/register"
            className="group relative inline-flex items-center gap-2.5 text-sm font-light tracking-wide bg-[var(--accent)] text-[var(--gray-950)] rounded-full px-7 sm:px-8 py-3.5 sm:py-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(212,168,83,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
            <span className="relative z-10">Empieza gratis</span>
            <ArrowRight size={16} weight="bold" aria-hidden="true" className="relative z-10 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/doforlove"
            className="inline-flex items-center gap-2.5 text-sm font-light tracking-wide text-[var(--content-secondary)] border border-white/5 bg-white/[0.03] backdrop-blur-md rounded-full px-7 sm:px-8 py-3.5 sm:py-4 hover:border-white/20 hover:text-[var(--content-primary)] hover:bg-white/[0.06] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-strong)]"
          >
            Ver el programa
          </Link>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: jomorEase, delay: 0.6 }}
          className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-8 sm:mt-10"
          aria-label="Características de la plataforma"
        >
          {SOCIAL_PROOF.map((item, i) => (
            <span
              key={item}
              className="flex items-center gap-2.5 text-[11px] sm:text-xs text-[var(--content-muted)] font-light"
            >
              {i > 0 && (
                <span
                  className="w-1 h-1 rounded-full bg-[var(--border-strong)]"
                  aria-hidden="true"
                />
              )}
              {item}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
