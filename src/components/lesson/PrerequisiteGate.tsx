'use client'

import { Lock, PlayCircle, FileText, BookOpen } from '@phosphor-icons/react'
import Link from 'next/link'
import { canAccessLesson } from '@/lib/prerequisites'
import type { Lesson } from '@/types'

interface PrerequisiteGateProps {
  lesson: Lesson
  completedLessons: string[]
  watchedDocumentaries: string[]
  children: React.ReactNode
  onLockedClick?: () => void
}

export function PrerequisiteGate({
  lesson,
  completedLessons,
  watchedDocumentaries,
  children,
  onLockedClick
}: PrerequisiteGateProps) {
  const check = canAccessLesson(lesson.id, completedLessons, watchedDocumentaries)

  if (check.canAccess) {
    return <>{children}</>
  }

  return (
    <div
      className="relative cursor-not-allowed"
      onClick={onLockedClick}
    >
      {/* Overlay de bloqueo */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
        <div className="text-center p-4">
          <Lock size={32} className="mx-auto mb-2 text-yellow-500" />
          <p className="text-sm font-medium text-[var(--content-primary)] mb-3">Leccion bloqueada</p>

          {/* Prerequisitos faltantes */}
          <div className="space-y-2 text-left max-w-xs">
            {check.blockedBy.lessons.length > 0 && (
              <div>
                <p className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                  <BookOpen size={12} />
                  Completa primero:
                </p>
                <ul className="space-y-1">
                  {check.blockedBy.lessons.map(prereq => (
                    <li key={prereq.id}>
                      <Link
                        href={`#${prereq.id}`}
                        className="text-xs text-blue-400 hover:text-blue-300 hover:underline block truncate"
                        onClick={e => e.stopPropagation()}
                      >
                        {prereq.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {check.blockedBy.documentaries.length > 0 && (
              <div>
                <p className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                  <PlayCircle size={12} />
                  Ve estos documentales:
                </p>
                <ul className="space-y-1">
                  {check.blockedBy.documentaries.map(doc => (
                    <li key={doc.id}>
                      <span className="text-xs text-purple-400 block truncate">
                        {doc.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contenido original (desaturado) */}
      <div className="opacity-50 grayscale pointer-events-none">
        {children}
      </div>
    </div>
  )
}

// Componente simple para indicador de candado
export function LockIndicator({
  isLocked,
  size = 'md'
}: {
  isLocked: boolean
  size?: 'sm' | 'md' | 'lg'
}) {
  if (!isLocked) return null

  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  }

  return (
    <div className="absolute top-2 right-2 bg-black/70 rounded-full p-1">
      <Lock size={size === 'sm' ? 12 : size === 'md' ? 16 : 20} className="text-yellow-500" />
    </div>
  )
}

// Badge de prerequisitos pendientes
export function PrerequisiteBadge({
  lesson,
  completedLessons,
  watchedDocumentaries
}: {
  lesson: Lesson
  completedLessons: string[]
  watchedDocumentaries: string[]
}) {
  const check = canAccessLesson(lesson.id, completedLessons, watchedDocumentaries)

  if (check.canAccess) return null

  const totalMissing =
    check.blockedBy.lessons.length + check.blockedBy.documentaries.length

  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
      <Lock size={12} />
      {totalMissing} prerequisito{totalMissing > 1 ? 's' : ''}
    </span>
  )
}
