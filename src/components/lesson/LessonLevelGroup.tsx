'use client'

import Link from 'next/link'
import { LessonRow } from '@/components/lesson/LessonRow'
import type { Lesson, RankLevel } from '@/types'

const LEVEL_META: Record<RankLevel, { description: string; color: string }> = {
  Toy:    { description: 'Conceptos base y primeros movimientos',    color: '#a3a3a3' },
  Writer: { description: 'Técnica intermedia y construcción de estilo', color: '#3b82f6' },
  King:   { description: 'Habilidades avanzadas y visión artística',  color: '#d4a853' },
  Legend: { description: 'Maestría profesional y legado',             color: '#a855f7' },
}

const FREE_LEVELS: RankLevel[] = ['Toy', 'Writer']

interface LessonLevelGroupProps {
  level: RankLevel
  lessons: Lesson[]
  allLessons: Lesson[]
  completedLessons: string[]
  isPremium: boolean
  onStartLesson: (lesson: Lesson) => void
  watchedDocumentaries?: string[]
}

export function LessonLevelGroup({
  level,
  lessons,
  allLessons,
  completedLessons,
  isPremium,
  onStartLesson,
  watchedDocumentaries = [],
}: LessonLevelGroupProps) {
  const meta = LEVEL_META[level]
  const completedCount = lessons.filter((l) => completedLessons.includes(l.id)).length
  const progress = lessons.length > 0 ? (completedCount / lessons.length) * 100 : 0
  const isFree = FREE_LEVELS.includes(level)
  const isLocked = !isFree && !isPremium

  return (
    <div>
      {/* Level header */}
      <div className="flex items-end gap-6 mb-5">
        <div className="flex-shrink-0">
          <div className="flex items-center gap-2.5 mb-1">
            <span
              className="text-xs font-light px-3 py-1 rounded-full border"
              style={{ borderColor: `${meta.color}40`, color: meta.color, backgroundColor: `${meta.color}0d` }}
            >
              {level}
            </span>
            <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--content-muted)]">
              {lessons.length} lecciones
            </span>
            {/* Access badge */}
            {isFree ? (
              <span className="text-[10px] px-2 py-0.5 rounded-full border border-[var(--feedback-success)]/30 text-[var(--feedback-success)] bg-[var(--feedback-success)]/5 font-light uppercase tracking-wider">
                Gratis
              </span>
            ) : isLocked ? (
              <Link
                href="/pricing"
                className="text-[10px] px-2 py-0.5 rounded-full border border-[var(--accent)]/40 text-[var(--accent)] bg-[var(--accent)]/5 font-light uppercase tracking-wider hover:bg-[var(--accent)]/10 transition-colors duration-200"
              >
                Premium
              </Link>
            ) : null}
          </div>
          <p className="text-[12px] text-[var(--content-muted)] font-light pl-0.5">
            {meta.description}
          </p>
        </div>

        {/* Progress bar */}
        <div className="flex-1 pb-1.5">
          <div className="flex justify-end mb-1.5">
            <span className="text-[10px] text-[var(--content-muted)] tabular-nums">
              {completedCount} / {lessons.length}
            </span>
          </div>
          <div className="h-[2px] bg-[var(--border-subtle)] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progress}%`, backgroundColor: meta.color }}
            />
          </div>
        </div>
      </div>

      {/* Lesson cards */}
      <div className="space-y-2.5">
        {lessons.map((lesson, index) => (
          <LessonRow
            key={lesson.id}
            lesson={lesson}
            globalIndex={allLessons.indexOf(lesson)}
            animationIndex={index}
            isCompleted={completedLessons.includes(lesson.id)}
            isPremium={isPremium}
            onStart={onStartLesson}
            completedLessons={completedLessons}
            watchedDocumentaries={watchedDocumentaries}
          />
        ))}
      </div>
    </div>
  )
}
