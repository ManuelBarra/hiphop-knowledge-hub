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
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: animationIndex * 0.04, duration: 0.5, ease: jomorEase }}
      className="group grid grid-cols-12 items-center gap-4 py-8"
    >
      {/* Number / Status */}
      <div className="col-span-1">
        {isCompleted ? (
          <CheckCircle className="w-5 h-5 text-[var(--feedback-success)]" />
        ) : (
          <span className="text-sm text-[var(--content-muted)] font-light">{num}</span>
        )}
      </div>

      {/* Title & Meta */}
      <div className="col-span-7 md:col-span-8">
        <div className="flex items-center gap-3 mb-1 flex-wrap">
          <h3 className="text-lg font-light text-[var(--content-primary)] tracking-tight">
            {lesson.title}
          </h3>
          <span className="text-[10px] px-2.5 py-1 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light">
            {lesson.category}
          </span>
          <PrerequisiteBadge
            lesson={lesson}
            completedLessons={completedLessons}
            watchedDocumentaries={watchedDocumentaries}
          />
        </div>
        <p className="text-sm text-[var(--content-muted)] font-light hidden md:block">
          {lesson.description}
        </p>
        <div className="flex items-center gap-4 mt-2 text-[10px] text-[var(--content-muted)] font-light uppercase tracking-wider flex-wrap">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {lesson.duration}
          </span>
          <span className="flex items-center gap-1">
            <Zap className="w-3 h-3 text-[var(--accent)]" /> {lesson.xpReward} XP
          </span>
          <span>{lesson.content.length} secciones</span>
          {lesson.practicalExercises && (
            <span className="flex items-center gap-1 text-[var(--accent)]">
              <Dumbbell className="w-3 h-3" />
              {lesson.practicalExercises.length} ejercicios
            </span>
          )}
        </div>
      </div>

      {/* Action */}
      <div className="col-span-4 md:col-span-3 flex justify-end">
        {isLocked ? (
          <button
            onClick={() => onStart(lesson)}
            className="inline-flex items-center gap-2 text-sm font-light rounded-full px-5 py-2.5 border border-[var(--border-subtle)] text-[var(--content-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-500"
          >
            <Crown className="w-3.5 h-3.5" />
            Premium
          </button>
        ) : (
          <button
            onClick={() => onStart(lesson)}
            className={`inline-flex items-center gap-2 text-sm font-light rounded-full px-5 py-2.5 transition-all duration-500 ${
              isCompleted
                ? 'border border-[var(--feedback-success)]/30 text-[var(--feedback-success)] hover:bg-[var(--feedback-success)]/10'
                : 'text-[var(--gray-950)] bg-[var(--accent)] hover:opacity-90'
            }`}
          >
            {isCompleted ? 'Repasar' : 'Empezar'}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </motion.div>
  )
}
