'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  Lightning,
  Certificate,
  Gift,
  ChartLineUp,
  Hexagon,
  Scroll,
  BookOpen,
  Wrench,
  Users,
} from '@phosphor-icons/react';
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
// HERO BADGES DATA
// ════════════════════════════════════════════════════════════════

const heroBadges = [
  { icon: Gift, label: 'Gratis para empezar', color: 'var(--element-mcing)' },
  { icon: ChartLineUp, label: 'Sistema de progresión XP', color: 'var(--element-djing)' },
  { icon: Hexagon, label: '6 elementos', color: 'var(--element-graffiti)' },
  { icon: Certificate, label: 'Certificaciones', color: 'var(--element-knowledge)' },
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
    <section ref={ref} className="relative min-h-[100svh] flex flex-col justify-center px-4 sm:px-6 lg:px-12 pt-8 sm:pt-12 lg:pt-16 pb-8 sm:pb-12">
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

        {/* Explanatory subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: jomorEase }}
          className="text-[var(--content-secondary)] text-base sm:text-lg lg:text-xl font-light tracking-wide max-w-2xl leading-relaxed mt-8 sm:mt-10"
        >
          119 lecciones. 6 ramas. Herramientas creativas, juegos y comunidad.
          <span className="block mt-1">Todo lo que necesitas para vivir la cultura Hip Hop.</span>
        </motion.p>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, ease: jomorEase }}
          className="flex flex-wrap gap-3 sm:gap-4 mt-8 sm:mt-10"
        >
          {heroBadges.map((badge, index) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1 + index * 0.1, duration: 0.5, ease: jomorEase }}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full border border-[var(--border-default)] bg-[var(--surface-raised)]/50 backdrop-blur-sm"
            >
              <badge.icon size={16} style={{ color: badge.color }} weight="duotone" />
              <span className="text-xs sm:text-sm text-[var(--content-secondary)] font-light">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8, ease: jomorEase }}
          className="flex flex-wrap items-center gap-4 sm:gap-6 mt-10 sm:mt-12"
        >
          <Link
            href="/doforlove"
            className="inline-flex items-center gap-2.5 sm:gap-3 text-sm text-[var(--gray-950)] font-medium tracking-wide bg-[var(--accent)] rounded-full px-6 sm:px-8 py-3 sm:py-4 hover:opacity-90 transition-all duration-300 shadow-lg shadow-[var(--accent)]/20"
          >
            Empieza Gratis
            <ArrowRight size={18} weight="bold" />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2.5 text-sm text-[var(--content-secondary)] font-light tracking-wide border border-[var(--border-default)] rounded-full px-6 sm:px-8 py-3 sm:py-4 hover:border-[var(--border-strong)] hover:text-white transition-all duration-300"
          >
            Ver planes
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1, ease: jomorEase }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Scroll size={20} className="text-[var(--content-muted)]" />
          </motion.div>
          <span className="text-[9px] text-[var(--content-muted)] uppercase tracking-[0.2em] font-light">
            Scroll
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ════════════════════════════════════════════════════════════════
// EXPLAINER SECTION
// ════════════════════════════════════════════════════════════════

const explainerCards = [
  {
    icon: BookOpen,
    title: 'Curriculum estructurado',
    description: '119 lecciones en 6 ramas. Progresión clara de Toy a Legend con contenido verificado y recursos reales.',
    color: 'var(--element-knowledge)',
  },
  {
    icon: Wrench,
    title: 'Herramientas creativas',
    description: 'Canvas de graffiti digital, analizador de barras para MCs, freestyle trainer con beats de productores reales.',
    color: 'var(--element-mcing)',
  },
  {
    icon: Users,
    title: 'Comunidad activa',
    description: 'Leaderboard, perfiles de Hip Hop Heads y Graffiti Wall pública donde toda la escena puede dejar su firma.',
    color: 'var(--element-djing)',
  },
  {
    icon: Certificate,
    title: 'Certificaciones reales',
    description: 'Al completar cada rama obtienes un certificado verificable con código único. Algo concreto que compartir.',
    color: 'var(--element-graffiti)',
  },
];

function ExplainerSection() {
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-extralight mt-4 sm:mt-6 tracking-tight max-w-3xl">
            Una academia digital de Hip Hop.{' '}
            <span className="text-[var(--accent)] italic">Con las herramientas que necesitas.</span>
          </h2>
          <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light mt-4 sm:mt-6 max-w-2xl leading-relaxed">
            No es un blog ni un canal de YouTube. Es una plataforma construida para que puedas aprender, practicar y demostrar lo que sabes. Desde el primer tag hasta el certificado.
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
              <h3 className="text-base sm:text-lg text-white font-light tracking-tight mb-2 sm:mb-3">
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

// ════════════════════════════════════════════════════════════════
// METHODOLOGY SECTION
// ════════════════════════════════════════════════════════════════

const methodologyPillars = [
  {
    icon: Eye,
    title: 'Observa',
    description: 'Estudia a los maestros, documéntate, absorbe la cultura. El conocimiento empieza con la curiosidad.',
    color: 'var(--element-knowledge)',
  },
  {
    icon: Lightning,
    title: 'Practica',
    description: 'El conocimiento sin acción es entretenimiento. La repetición consciente forja la maestría.',
    color: 'var(--element-mcing)',
  },
  {
    icon: ArrowRight,
    title: 'Comparte',
    description: 'Enseñar es la forma más alta de aprender. Cada uno enseña uno. La cultura crece cuando se comparte.',
    color: 'var(--element-graffiti)',
  },
];

function MethodologySection() {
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-extralight mt-4 sm:mt-6 tracking-tight">
            Aprende como se aprende{' '}
            <span className="text-[var(--accent)] italic">en la calle</span>
          </h2>
          <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light mt-4 sm:mt-6 max-w-xl mx-auto leading-relaxed">
            Tu consciencia de la práctica define tu progreso. No hay atajos, pero sí hay un camino probado.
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

                <h3 className="text-xl sm:text-2xl text-white font-light tracking-tight mb-3 sm:mb-4">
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
// PLATFORM FEATURES SECTION
// ════════════════════════════════════════════════════════════════

const platformFeatures = [
  {
    number: '01',
    name: 'Do It For Love',
    description: 'Curriculum de 6 ramas con niveles Toy → Legend',
    href: '/doforlove',
  },
  {
    number: '02',
    name: 'Graffiti Challenge',
    description: 'Canvas de spray digital con fondos de spots reales',
    href: '/graffiti',
  },
  {
    number: '03',
    name: 'Hip Hop Heads',
    description: 'Perfiles verificados de artistas y figuras de la escena',
    href: '/hiphop-heads',
  },
  {
    number: '04',
    name: 'Analizador de Barras',
    description: 'Cuenta sílabas y analiza esquemas de rima en tiempo real',
    href: '/tools/bar-counter',
  },
  {
    number: '05',
    name: 'Ranking',
    description: 'Los MCs, writers y b-boys con más XP de la plataforma',
    href: '/leaderboard',
  },
  {
    number: '06',
    name: 'For Fun',
    description: 'Freestyle Trainer, Pasapalabra, Drinking Game y más',
    href: '/games',
  },
];

function PlatformFeaturesSection() {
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
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white font-extralight mt-3 sm:mt-4 tracking-tight">
            Más que lecciones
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
                    <span className="block text-lg sm:text-xl md:text-2xl lg:text-3xl text-white font-extralight tracking-tight group-hover:text-[var(--accent)] transition-colors duration-500">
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
              <ArrowRight size={14} className="sm:hidden group-hover:translate-x-1 transition-transform duration-500" /><ArrowRight size={16} className="hidden sm:block group-hover:translate-x-1 transition-transform duration-500" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ════════════════════════════════════════════════════════════════
// MINDSET SECTION - Psychological Motivation
// ════════════════════════════════════════════════════════════════

const mindsetPrinciples = [
  {
    title: 'El camino no es lineal',
    description: 'Los bloqueos creativos son parte del proceso. Cada artista que admiras ha tenido días donde nada funciona. Eso no te hace menos capaz—te hace humano.',
    quote: '"I have not failed. I\'ve just found 10,000 ways that won\'t work."',
    author: 'Thomas Edison (citado por DJ Premier)',
  },
  {
    title: 'La disciplina supera a la motivación',
    description: 'La motivación es un visitante, no un residente. La disciplina es lo que te mantiene practicando cuando la emoción se desvanece. Los grandes no esperan inspiración—la crean.',
    quote: '"El que practica un día si y otro no, nunca aprende."',
    author: 'Proverbio de la Zulu Nation',
  },
  {
    title: 'No compitas, evoluciona',
    description: 'Tu único rival eres tú de ayer. Compararte con otros solo roba energía que podrías usar para mejorar. Celebra el progreso de los demás—eleva el nivel para todos.',
    quote: '"Stay in your lane. Focus on your game."',
    author: 'KRS-One',
  },
];

function MindsetSection() {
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-extralight mt-4 sm:mt-6 tracking-tight">
            El juego es{' '}
            <span className="text-[var(--accent)] italic">mental</span>
          </h2>
          <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light mt-4 sm:mt-6 max-w-xl mx-auto leading-relaxed">
            Antes de dominar cualquier elemento, necesitas entender cómo piensa un verdadero estudiante de la cultura.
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
                  <h3 className="text-xl sm:text-2xl text-white font-light tracking-tight mb-3 sm:mb-4">
                    {principle.title}
                  </h3>
                  <p className="text-[var(--content-secondary)] text-sm sm:text-base font-light leading-relaxed">
                    {principle.description}
                  </p>
                </div>

                {/* Quote */}
                <div className="lg:col-span-5 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
                  <blockquote className="relative">
                    <span className="absolute -top-2 -left-2 text-4xl text-[var(--accent)]/20 font-serif">"</span>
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
              <ArrowRight size={14} className="sm:hidden" /><ArrowRight size={16} className="hidden sm:block" />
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
      <ExplainerSection />
      <MethodologySection />
      <TaglineSection />
      <FeaturedSection />
      <PlatformFeaturesSection />
      <AboutSection />
      <MindsetSection />
      <DoForLoveSection />
      <CTASection />
    </div>
  );
}
