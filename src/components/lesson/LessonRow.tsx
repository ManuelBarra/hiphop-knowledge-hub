'use client'

import { motion } from 'framer-motion'
import { Clock, Zap, CheckCircle, ArrowUpRight, Dumbbell, Crown } from 'lucide-react'
import { canAccessLevel } from '@/lib/stripe'
import { jomorEase } from '@/lib/motion'
import { PrerequisiteBadge } from '@/components/lesson/PrerequisiteGate'
import type { Lesson } from '@/types'

interface LessonRowProps {
  lesson: Lesson
  globalIndex: number
  animationIndex: number
  isCompleted: boolean
  isPremium: boolean
  onStart: (lesson: Lesson) => void
  completedLessons?: string[]
  watchedDocumentaries?: string[]
}

export function LessonRow({
  lesson,
  globalIndex,
  animationIndex,
  isCompleted,
  isPremium,
  onStart,
  completedLessons = [],
  watchedDocumentaries = [],
}: LessonRowProps) {
  const num = String(globalIndex + 1).padStart(2, '0')
  const isLocked = !canAccessLevel(isPremium, lesson.level)

  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: animationIndex * 0.04, duration: 0.45, ease: jomorEase }}
      onClick={() => onStart(lesson)}
      className={`
        group relative flex items-center gap-5 px-5 py-5 rounded-2xl border transition-all duration-300 w-full text-left cursor-pointer
        ${isCompleted
          ? 'bg-[var(--feedback-success)]/5 border-[var(--feedback-success)]/15 hover:border-[var(--feedback-success)]/30'
          : isLocked
          ? 'bg-[var(--surface-raised)] border-[var(--border-subtle)] opacity-60 hover:opacity-80'
          : 'bg-[var(--surface-raised)] border-[var(--border-subtle)] hover:border-[var(--border-default)] hover:bg-[var(--surface-overlay)] active:scale-[0.995]'
        }
      `}
    >
      {/* Number / status */}
      <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-[var(--surface-overlay)] border border-[var(--border-subtle)]">
        {isCompleted ? (
          <CheckCircle className="w-4 h-4 text-[var(--feedback-success)]" />
        ) : isLocked ? (
          <Crown className="w-3.5 h-3.5 text-[var(--content-muted)]" />
        ) : (
          <span className="text-[11px] font-mono text-[var(--content-muted)] tabular-nums">{num}</span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <h3 className={`text-[15px] font-light tracking-tight leading-snug ${
            isLocked ? 'text-[var(--content-muted)]' : 'text-[var(--content-primary)]'
          }`}>
            {lesson.title}
          </h3>
          <span className="text-[9px] px-2 py-0.5 rounded-full border border-[var(--border-subtle)] text-[var(--content-muted)] uppercase tracking-widest font-light">
            {lesson.category}
          </span>
          <PrerequisiteBadge
            lesson={lesson}
            completedLessons={completedLessons}
            watchedDocumentaries={watchedDocumentaries}
          />
        </div>
        <p className="text-[13px] text-[var(--content-muted)] font-light leading-relaxed mb-3 hidden md:block line-clamp-1">
          {lesson.description}
        </p>
        <div className="flex items-center gap-4 text-[10px] text-[var(--content-muted)] font-light uppercase tracking-wider flex-wrap">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3 h-3" />
            {lesson.duration}
          </span>
          <span className="flex items-center gap-1.5 text-[var(--accent)]">
            <Zap className="w-3 h-3" />
            {lesson.xpReward} XP
          </span>
          <span className="hidden sm:inline">{lesson.content.length} secciones</span>
          {lesson.practicalExercises && (
            <span className="flex items-center gap-1.5 text-[var(--accent)]">
              <Dumbbell className="w-3 h-3" />
              {lesson.practicalExercises.length} ejercicios
            </span>
          )}
        </div>
      </div>

      {/* Visual indicator (no longer the sole click target) */}
      <div className="flex-shrink-0">
        {isLocked ? (
          <span className="inline-flex items-center gap-2 text-xs font-light rounded-full px-4 py-2.5 border border-[var(--border-subtle)] text-[var(--content-muted)] group-hover:border-[var(--accent)]/40 group-hover:text-[var(--accent)] transition-all duration-300">
            <Crown className="w-3 h-3" />
            <span className="hidden sm:inline">Premium</span>
          </span>
        ) : (
          <span
            className={`inline-flex items-center gap-2 text-xs font-light rounded-full px-4 py-2.5 transition-all duration-300 ${
              isCompleted
                ? 'border border-[var(--feedback-success)]/30 text-[var(--feedback-success)] group-hover:bg-[var(--feedback-success)]/10'
                : 'bg-[var(--accent)] text-[var(--gray-950)] group-hover:shadow-[0_0_16px_var(--accent)]/20'
            }`}
          >
            <span className="hidden sm:inline">{isCompleted ? 'Repasar' : 'Empezar'}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        )}
      </div>
    </motion.button>
  )
}
