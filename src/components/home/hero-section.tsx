'use client';

import Link from 'next/link';
import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, CaretLeft, CaretRight, Scroll } from '@phosphor-icons/react';
import { carouselSlide, jomorEase } from '@/lib/motion';
import { heroSlides, AUTOPLAY_INTERVAL, RESUME_DELAY } from '@/components/home/data';

export function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -60]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [[, direction], setPage] = useState([0, 0]);
  const [isPaused, setIsPaused] = useState(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalSlides = heroSlides.length;
  const slide = heroSlides[currentIndex];

  const paginate = useCallback(
    (newDirection: number) => {
      const nextIndex = (currentIndex + newDirection + totalSlides) % totalSlides;
      setPage([nextIndex, newDirection]);
      setCurrentIndex(nextIndex);
    },
    [currentIndex, totalSlides],
  );

  const goToSlide = useCallback(
    (index: number) => {
      const dir = index > currentIndex ? 1 : -1;
      setPage([index, dir]);
      setCurrentIndex(index);
    },
    [currentIndex],
  );

  const pauseAndResume = useCallback(() => {
    setIsPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setIsPaused(false), RESUME_DELAY);
  }, []);

  // Auto-play
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => paginate(1), AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, paginate]);

  // Cleanup resume timer
  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        paginate(-1);
        pauseAndResume();
      } else if (e.key === 'ArrowRight') {
        paginate(1);
        pauseAndResume();
      }
    },
    [paginate, pauseAndResume],
  );

  // Swipe via drag
  const handleDragEnd = useCallback(
    (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
      const swipeThreshold = 50;
      const velocityThreshold = 500;
      if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
        paginate(1);
        pauseAndResume();
      } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
        paginate(-1);
        pauseAndResume();
      }
    },
    [paginate, pauseAndResume],
  );

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] flex flex-col justify-center px-4 sm:px-6 lg:px-12 pt-8 sm:pt-12 lg:pt-16 pb-8 sm:pb-12 overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Secciones destacadas de la plataforma"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background image — crossfade per slide */}
      <AnimatePresence>
        <motion.div
          key={`bg-${slide.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${slide.image}')` }}
        />
      </AnimatePresence>
      {/* Overlay for text legibility */}
      <div className="absolute inset-0 bg-[var(--surface-base)]/75" />

      <motion.div style={{ opacity, y }} className="relative max-w-[90rem] mx-auto w-full">
        {/* Counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: jomorEase }}
          className="mb-8 sm:mb-10"
        >
          <span className="text-[10px] sm:text-[11px] text-[var(--content-muted)] font-light tracking-[0.2em] uppercase">
            {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </motion.div>

        {/* Slide content */}
        <div className="relative min-h-[280px] sm:min-h-[320px] lg:min-h-[360px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={slide.id}
              custom={direction}
              variants={carouselSlide}
              initial="enter"
              animate="center"
              exit="exit"
              role="group"
              aria-roledescription="slide"
              aria-label={`${currentIndex + 1} de ${totalSlides}: ${slide.title}`}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={handleDragEnd}
              className="cursor-grab active:cursor-grabbing"
            >
              {/* Decorative line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.15, duration: 0.6, ease: jomorEase }}
                className="h-[1px] w-16 sm:w-24 origin-left mb-6 sm:mb-8"
                style={{ backgroundColor: slide.accentColor }}
              />

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6, ease: jomorEase }}
                className="text-[clamp(2rem,7vw,5rem)] text-[var(--content-primary)] font-extralight leading-[0.95] tracking-[-0.03em]"
              >
                {slide.title}
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease: jomorEase }}
                className="text-[var(--content-secondary)] text-base sm:text-lg lg:text-xl font-light tracking-wide max-w-2xl leading-relaxed mt-5 sm:mt-6"
              >
                {slide.subtitle}
              </motion.p>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6, ease: jomorEase }}
                className="mt-8 sm:mt-10"
              >
                <Link
                  href={slide.href}
                  className="inline-flex items-center gap-2.5 sm:gap-3 text-sm font-light tracking-wide border rounded-full px-6 sm:px-8 py-3 sm:py-4 transition-all duration-500 hover:bg-[var(--content-primary)] hover:text-[var(--content-inverse)]"
                  style={{
                    borderColor: slide.accentColor,
                    color: slide.accentColor,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = slide.accentColor;
                    e.currentTarget.style.color = 'var(--content-inverse)';
                    e.currentTarget.style.borderColor = slide.accentColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = slide.accentColor;
                    e.currentTarget.style.borderColor = slide.accentColor;
                  }}
                >
                  {slide.cta}
                  <ArrowRight size={16} weight="bold" />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation: arrows + dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8, ease: jomorEase }}
          className="flex items-center gap-4 sm:gap-6 mt-12 sm:mt-16"
        >
          {/* Left arrow — hidden on mobile */}
          <button
            onClick={() => {
              paginate(-1);
              pauseAndResume();
            }}
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-default)] text-[var(--content-muted)] hover:border-[var(--border-strong)] hover:text-[var(--content-primary)] transition-all duration-300"
            aria-label="Slide anterior"
          >
            <CaretLeft size={16} />
          </button>

          {/* Dots with progress */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {heroSlides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => {
                  goToSlide(i);
                  pauseAndResume();
                }}
                className="relative h-[2px] rounded-full overflow-hidden transition-all duration-500"
                style={{
                  width: i === currentIndex ? '2rem' : '0.75rem',
                  backgroundColor:
                    i === currentIndex
                      ? 'transparent'
                      : 'var(--content-muted)',
                  opacity: i === currentIndex ? 1 : 0.4,
                }}
                aria-label={`Ir a ${s.title}`}
                aria-current={i === currentIndex ? 'true' : undefined}
              >
                {i === currentIndex && (
                  <>
                    {/* Track */}
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: `color-mix(in oklch, ${slide.accentColor} 30%, transparent)` }}
                    />
                    {/* Progress fill */}
                    <motion.span
                      className="absolute inset-0 rounded-full origin-left"
                      style={{ backgroundColor: slide.accentColor }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: isPaused ? 99999 : AUTOPLAY_INTERVAL / 1000,
                        ease: 'linear',
                      }}
                      key={`progress-${currentIndex}-${isPaused}`}
                    />
                  </>
                )}
              </button>
            ))}
          </div>

          {/* Right arrow — hidden on mobile */}
          <button
            onClick={() => {
              paginate(1);
              pauseAndResume();
            }}
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-default)] text-[var(--content-muted)] hover:border-[var(--border-strong)] hover:text-[var(--content-primary)] transition-all duration-300"
            aria-label="Slide siguiente"
          >
            <CaretRight size={16} />
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1, ease: jomorEase }}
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
