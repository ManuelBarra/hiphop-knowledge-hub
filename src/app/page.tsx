'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  textRevealStagger,
  letterReveal,
  jomorEase,
} from '@/lib/motion';

// ════════════════════════════════════════════════════════════════
// DATA - Hip Hop for Life
// ════════════════════════════════════════════════════════════════

const elements = [
  {
    number: '01',
    total: '06',
    name: 'MCing',
    id: 'mcing',
    tagline: 'La Palabra como Arma',
    description:
      'El microfono es tu herramienta. El flow es tu firma. Aprende a construir barras que impacten, dominar la metrica y encontrar tu voz.',
  },
  {
    number: '02',
    total: '06',
    name: 'DJing',
    id: 'djing',
    tagline: 'La Arquitectura del Ritmo',
    description:
      'Todo empezo con dos platos y un mixer. Descubre como el DJ construye el paisaje sonoro sobre el que todo lo demas existe.',
  },
  {
    number: '03',
    total: '06',
    name: 'Breaking',
    id: 'breaking',
    tagline: 'El Cuerpo como Instrumento',
    description:
      'Toprock, footwork, power moves, freeze. Cada movimiento cuenta una historia. El breaking es conversacion sin palabras.',
  },
  {
    number: '04',
    total: '06',
    name: 'Graffiti',
    id: 'graffiti',
    tagline: 'Conquistar la Ciudad',
    description:
      'Desde el tag hasta el mural. El graffiti es identidad visual, territorio marcado, grito silencioso en las paredes de la ciudad.',
  },
  {
    number: '05',
    total: '06',
    name: 'Conocimiento',
    id: 'knowledge',
    tagline: 'El Quinto Elemento',
    description:
      'Sin conocimiento, todo lo demas es entretenimiento. La historia, la Zulu Nation, la Declaracion de Paz. El porque detras del que.',
  },
  {
    number: '06',
    total: '06',
    name: 'Produccion',
    id: 'production',
    tagline: 'Crear desde Cero',
    description:
      'El beatmaker es el arquitecto invisible. Sampling, sintesis, secuenciacion. Construye la base sobre la que el MC escribe.',
  },
];

const stats = [
  { value: '50+', label: 'Anos de Historia' },
  { value: '6', label: 'Elementos' },
  { value: '1', label: 'Cultura' },
  { value: '∞', label: 'Posibilidades' },
];

// ════════════════════════════════════════════════════════════════
// HERO SECTION
// ════════════════════════════════════════════════════════════════

function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -60]);

  return (
    <section ref={ref} className="relative min-h-[100svh] flex flex-col justify-end pb-8 sm:pb-12 lg:pb-16 px-4 sm:px-6 lg:px-12 pt-20 sm:pt-24 lg:pt-28">
      <motion.div style={{ opacity, y }} className="max-w-[90rem] mx-auto w-full">
        {/* Fragmented large typography - Responsive sizes */}
        <motion.div
          variants={textRevealStagger}
          initial="hidden"
          animate="visible"
          className="space-y-0"
        >
          <motion.div variants={letterReveal} className="overflow-hidden">
            <span className="block text-[clamp(2.5rem,8vw,6rem)] text-white font-extralight leading-[0.9] tracking-[-0.03em]">
              Tu Camino
            </span>
          </motion.div>
          <motion.div variants={letterReveal} className="overflow-hidden">
            <span className="block text-[clamp(2.5rem,8vw,6rem)] text-white font-extralight leading-[0.9] tracking-[-0.03em]">
              hacia la
            </span>
          </motion.div>
          <motion.div variants={letterReveal} className="overflow-hidden flex flex-wrap items-baseline gap-2 sm:gap-4 lg:gap-6">
            <span className="block text-[clamp(2.5rem,8vw,6rem)] text-white font-extralight leading-[0.9] tracking-[-0.03em]">
              Cultura
            </span>
            <span className="block text-[clamp(2.5rem,8vw,6rem)] text-[var(--accent)] font-extralight leading-[0.9] tracking-[-0.03em] italic">
              Hip Hop
            </span>
          </motion.div>
        </motion.div>

        {/* Bottom bar with tagline and scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1, ease: jomorEase }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 sm:gap-8 mt-10 sm:mt-12 lg:mt-16 pt-6 sm:pt-8 border-t border-[var(--border-subtle)]"
        >
          <p className="text-[var(--content-secondary)] text-xs sm:text-sm font-light tracking-wide max-w-sm sm:max-w-md leading-relaxed">
            Desde el Bronx hasta tu barrio. El conocimiento real de los seis elementos. No vendemos cursos. Te mostramos el mapa.
          </p>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex items-center gap-3"
          >
            <span className="text-[9px] sm:text-[10px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light">
              Scroll
            </span>
            <div className="w-px h-6 sm:h-8 bg-[var(--border-default)]" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ════════════════════════════════════════════════════════════════
// TAGLINE SECTION
// ════════════════════════════════════════════════════════════════

function TaglineSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section ref={ref} className="py-20 sm:py-28 lg:py-40 px-4 sm:px-6 lg:px-12">
      <div className="max-w-5xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: jomorEase }}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white font-extralight leading-[1.4] sm:leading-[1.35] lg:leading-[1.3] tracking-tight text-balance"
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

// ════════════════════════════════════════════════════════════════
// FEATURED WORK / DISCIPLINES
// ════════════════════════════════════════════════════════════════

function FeaturedElementCard({
  element,
  index,
}: {
  element: (typeof elements)[0];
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
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white font-extralight tracking-tight group-hover:text-[var(--accent)] transition-colors duration-700">
                {element.name}
              </h3>
            </div>
            <motion.div
              className="mt-1 sm:mt-2 lg:mt-3 opacity-0 group-hover:opacity-100 transition-all duration-700"
              whileHover={{ x: 4 }}
            >
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--accent)]" />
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

function FeaturedSection() {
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
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white font-extralight mt-3 sm:mt-4 tracking-tight">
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

// ════════════════════════════════════════════════════════════════
// ABOUT SECTION
// ════════════════════════════════════════════════════════════════

function AboutSection() {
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
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white font-extralight mt-4 sm:mt-6 tracking-tight leading-[1.15] sm:leading-[1.1]">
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
              Hip Hop for Life es tu guia para entender y vivir la cultura desde sus raices.
              No necesitas permiso para empezar. No necesitas equipo costoso.
              Solo necesitas hambre de aprender y respeto por lo que viniste a buscar.
              Tu punto de partida esta aqui. El resto depende de ti.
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
                  <span className="block text-2xl sm:text-3xl md:text-4xl text-white font-extralight tracking-tight">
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

// ════════════════════════════════════════════════════════════════
// DO FOR LOVE PREVIEW SECTION
// ════════════════════════════════════════════════════════════════

function DoForLoveSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section ref={ref} className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-subtle)]">
      <div className="max-w-[90rem] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: jomorEase }}
          >
            <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light">
              El Mapa Completo
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white font-extralight mt-4 sm:mt-6 tracking-tight leading-[1.15] sm:leading-[1.1]">
              Do for{' '}
              <span className="text-[var(--accent)] italic">Love</span>
            </h2>
            <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light leading-[1.7] sm:leading-[1.8] mt-6 sm:mt-8 max-w-lg">
              Cada elemento tiene su ruta trazada. Lecciones organizadas de Toy a Legend.
              Documentales esenciales. Ejercicios practicos. Recursos verificados.
              No es un curso con principio y fin. Es una biblioteca viva que crece contigo.
              Entra cuando quieras. Avanza a tu ritmo.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: jomorEase, delay: 0.2 }}
            className="flex justify-start lg:justify-end"
          >
            <Link
              href="/doforlove"
              className="group inline-flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-white font-light tracking-[0.08em] sm:tracking-[0.1em] uppercase border border-[var(--border-default)] rounded-full px-6 sm:px-10 py-3 sm:py-4 hover:border-white hover:bg-white hover:text-[var(--gray-950)] transition-all duration-700"
            >
              Explora el Mapa
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-500" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ════════════════════════════════════════════════════════════════
// CTA SECTION
// ════════════════════════════════════════════════════════════════

function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section ref={ref} className="py-20 sm:py-28 lg:py-40 px-4 sm:px-6 lg:px-12">
      <div className="max-w-[90rem] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: jomorEase }}
        >
          <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-light block mb-6 sm:mb-8">
            El conocimiento es libre. El respeto se gana.
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white font-extralight tracking-tight leading-[0.95]">
            Empieza el
            <br />
            <span className="text-[var(--accent)] italic">Viaje</span>
          </h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: jomorEase, delay: 0.4 }}
            className="mt-10 sm:mt-12 lg:mt-16"
          >
            <Link
              href="/doforlove"
              className="inline-flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-[var(--gray-950)] font-light tracking-[0.08em] sm:tracking-[0.1em] uppercase bg-[var(--accent)] rounded-full px-6 sm:px-10 py-3 sm:py-4 hover:opacity-90 transition-all duration-700"
            >
              Unete al Movimiento
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: jomorEase, delay: 0.6 }}
            className="text-[var(--content-muted)] text-xs sm:text-sm font-light mt-8 sm:mt-10 lg:mt-12"
          >
            Hip Hop for Life - Preservando la cultura. Guiando el futuro.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

// ════════════════════════════════════════════════════════════════
// MAIN EXPORT
// ════════════════════════════════════════════════════════════════

export default function HomePage() {
  return (
    <div className="relative">
      <HeroSection />
      <TaglineSection />
      <FeaturedSection />
      <AboutSection />
      <DoForLoveSection />
      <CTASection />
    </div>
  );
}
