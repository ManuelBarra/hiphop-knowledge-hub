'use client'

import { LessonRow } from '@/components/lesson/LessonRow'
import type { Lesson, RankLevel } from '@/types'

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
  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--content-muted)]">
          Nivel
        </span>
        <span className="text-sm font-light text-[var(--content-primary)] px-3 py-1 border border-[var(--border-default)] rounded-full">
          {level}
        </span>
        <div className="flex-1 h-px bg-[var(--border-subtle)]" />
        <span className="text-[11px] text-[var(--content-muted)]">
          {lessons.length} lecciones
        </span>
      </div>

      <div className="divide-y divide-[var(--border-subtle)]">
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
