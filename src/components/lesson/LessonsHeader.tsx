'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft } from '@phosphor-icons/react'
import { Zap, BookOpen, Clock } from 'lucide-react'
import { jomorEase } from '@/lib/motion'
import type { HipHopBranch } from '@/data/hiphop-data'

interface LessonsHeaderProps {
  branch: HipHopBranch
  lessonCount: number
  totalXP?: number
  estimatedHours?: number
}

export function LessonsHeader({ branch, lessonCount, totalXP, estimatedHours }: LessonsHeaderProps) {
  return (
    <section className="pt-10 sm:pt-12 lg:pt-16 pb-12 px-6 lg:px-12">
      <div className="max-w-[90rem] mx-auto">
        <Link
          href={`/doforlove/${branch.id}`}
          className="inline-flex items-center gap-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 mb-8 group"
        >
          <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
          <span className="text-[11px] uppercase tracking-[0.1em]">Volver a {branch.title}</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: jomorEase }}
        >
          <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-5">
            Lecciones
          </span>
          <h1 className="text-[clamp(2.5rem,5vw,5.5rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight mb-8">
            <span className="mr-3" aria-hidden="true">{branch.emoji}</span>
            {branch.title}
          </h1>

          {/* Stats row */}
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 text-[var(--content-muted)]">
              <BookOpen className="w-3.5 h-3.5" />
              <span className="text-sm font-light">{lessonCount} lecciones</span>
            </div>
            {totalXP && (
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Zap className="w-3.5 h-3.5" />
                <span className="text-sm font-light">{totalXP.toLocaleString()} XP disponibles</span>
              </div>
            )}
            {estimatedHours && (
              <div className="flex items-center gap-2 text-[var(--content-muted)]">
                <Clock className="w-3.5 h-3.5" />
                <span className="text-sm font-light">~{estimatedHours}h de contenido</span>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease: jomorEase, delay: 0.3 }}
          className="h-px bg-[var(--border-default)] mt-12 origin-left"
        />
      </div>
    </section>
  )
}
