'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { jomorEase } from '@/lib/motion'
import type { HipHopBranch } from '@/data/hiphop-data'

interface LessonsHeaderProps {
  branch: HipHopBranch
  lessonCount: number
}

export function LessonsHeader({ branch, lessonCount }: LessonsHeaderProps) {
  return (
    <section className="pt-10 sm:pt-12 lg:pt-16 pb-16 px-6 lg:px-12">
      <div className="max-w-[90rem] mx-auto">
        <Link
          href={`/doforlove/${branch.id}`}
          className="inline-flex items-center gap-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-[11px] uppercase tracking-[0.1em]">Volver a {branch.title}</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: jomorEase }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{branch.emoji}</span>
            <div>
              <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-2">
                Lecciones
              </span>
              <h1 className="text-[clamp(1.75rem,3vw,3rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight">
                {branch.title}
              </h1>
            </div>
          </div>
          <p className="text-[var(--content-muted)] font-light mt-4">
            {lessonCount} lecciones · Completa para ganar XP y subir de nivel
          </p>
        </motion.div>

        <div className="h-px bg-[var(--border-default)] mt-12" />
      </div>
    </section>
  )
}
