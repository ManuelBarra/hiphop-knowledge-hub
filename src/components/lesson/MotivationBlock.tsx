'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quotes, ArrowsClockwise } from '@phosphor-icons/react'

// ════════════════════════════════════════════════════════════════
// MOTIVATION QUOTES DATA
// ════════════════════════════════════════════════════════════════

const motivationQuotes = [
  {
    quote: "El Hip Hop no es algo que haces, es algo que vives.",
    author: "KRS-One",
    context: "Sobre la esencia de la cultura"
  },
  {
    quote: "No tengo que ser lo que ustedes quieren que sea.",
    author: "Muhammad Ali",
    context: "Influencia en la mentalidad Hip Hop"
  },
  {
    quote: "El conocimiento es poder. La falta de conocimiento es debilidad.",
    author: "Afrika Bambaataa",
    context: "Fundador de la Zulu Nation"
  },
  {
    quote: "Escribe lo que sientes, no lo que crees que quieren escuchar.",
    author: "Nas",
    context: "Sobre la autenticidad en el MCing"
  },
  {
    quote: "La práctica no hace perfecto. La práctica perfecta hace perfecto.",
    author: "Crazy Legs",
    context: "Leyenda del Breaking"
  },
  {
    quote: "El graffiti es la voz de los que no tienen voz.",
    author: "SEEN",
    context: "Pionero del Graffiti"
  },
  {
    quote: "No puedes rendirte. No importa cuánto duela, sigue adelante.",
    author: "Tupac Shakur",
    context: "Sobre la perseverancia"
  },
  {
    quote: "Cada maestro fue primero un estudiante.",
    author: "DJ Premier",
    context: "Sobre el proceso de aprendizaje"
  },
  {
    quote: "El estilo viene de la repetición hasta que se vuelve tuyo.",
    author: "Grandmaster Flash",
    context: "Pionero del DJing"
  },
  {
    quote: "La creatividad requiere el coraje de soltar las certezas.",
    author: "Erich Fromm",
    context: "Citado frecuentemente en la cultura"
  }
]

// ════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════

interface MotivationBlockProps {
  variant?: 'default' | 'compact' | 'featured'
  autoRotate?: boolean
  rotateInterval?: number
  className?: string
}

// ════════════════════════════════════════════════════════════════
// COMPONENT
// ════════════════════════════════════════════════════════════════

export default function MotivationBlock({
  variant = 'default',
  autoRotate = true,
  rotateInterval = 10000,
  className = ''
}: MotivationBlockProps) {
  const [currentIndex, setCurrentIndex] = useState(() =>
    Math.floor(Math.random() * motivationQuotes.length)
  )
  const [isAnimating, setIsAnimating] = useState(false)

  const currentQuote = motivationQuotes[currentIndex]

  const nextQuote = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % motivationQuotes.length)
    setTimeout(() => setIsAnimating(false), 500)
  }, [isAnimating, motivationQuotes.length])

  // Auto-rotate quotes
  useEffect(() => {
    if (!autoRotate) return

    const interval = setInterval(() => {
      nextQuote()
    }, rotateInterval)

    return () => clearInterval(interval)
  }, [autoRotate, rotateInterval, nextQuote])

  // Variant styles
  const variantStyles = {
    default: 'p-6 sm:p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-raised)]/50',
    compact: 'p-4 sm:p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-raised)]/30',
    featured: 'p-8 sm:p-12 rounded-3xl border-2 border-[var(--accent)]/20 bg-gradient-to-br from-[var(--accent)]/5 to-transparent'
  }

  return (
    <div className={`${variantStyles[variant]} ${className}`}>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Quotes
            size={variant === 'compact' ? 20 : 24}
            className="text-[var(--accent)]"
            weight="fill"
          />
          <span className="text-[9px] sm:text-[10px] text-[var(--content-muted)] uppercase tracking-[0.15em] font-light">
            Motivación
          </span>
        </div>

        <button
          onClick={nextQuote}
          disabled={isAnimating}
          className="p-2 rounded-lg hover:bg-[var(--surface-overlay)] transition-colors disabled:opacity-50"
          title="Siguiente cita"
        >
          <ArrowsClockwise
            size={variant === 'compact' ? 16 : 18}
            className={`text-[var(--content-muted)] ${isAnimating ? 'animate-spin' : ''}`}
          />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <blockquote className="relative">
            <p className={`
              text-[var(--content-primary)] font-light leading-relaxed italic
              ${variant === 'compact' ? 'text-sm sm:text-base' : 'text-base sm:text-lg'}
              ${variant === 'featured' ? 'text-lg sm:text-xl lg:text-2xl' : ''}
            `}>
              &ldquo;{currentQuote.quote}&rdquo;
            </p>

            <footer className="mt-4 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
              <span className={`
                text-[var(--accent)] font-medium
                ${variant === 'compact' ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'}
              `}>
                — {currentQuote.author}
              </span>
              <span className="text-[var(--content-muted)] text-xs">
                {currentQuote.context}
              </span>
            </footer>
          </blockquote>
        </motion.div>
      </AnimatePresence>

      {/* Progress dots */}
      <div className="flex justify-center gap-1.5 mt-6">
        {motivationQuotes.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isAnimating) {
                setIsAnimating(true)
                setCurrentIndex(index)
                setTimeout(() => setIsAnimating(false), 500)
              }
            }}
            className={`
              w-1.5 h-1.5 rounded-full transition-all duration-300
              ${index === currentIndex
                ? 'bg-[var(--accent)] w-4'
                : 'bg-[var(--content-muted)]/30 hover:bg-[var(--content-muted)]/50'
              }
            `}
            aria-label={`Ir a cita ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
