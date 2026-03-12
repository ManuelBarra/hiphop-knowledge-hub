'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Barbell,
  Clock,
  Lightning,
  Check,
  CaretRight,
  Star,
  Fire
} from '@phosphor-icons/react'

// ════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════

export type Difficulty = 'principiante' | 'intermedio' | 'avanzado'

export interface ExerciseData {
  id: string
  title: string
  description: string
  duration: string
  difficulty: Difficulty
  xpReward?: number
  tips?: string[]
}

interface ExerciseSuggestionProps {
  exercises: ExerciseData[]
  onComplete?: (exerciseId: string) => void
  completedExercises?: string[]
  className?: string
}

// ════════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════════

const difficultyConfig: Record<Difficulty, { label: string; color: string; icon: typeof Star }> = {
  principiante: {
    label: 'Principiante',
    color: 'text-green-400 bg-green-500/20',
    icon: Star
  },
  intermedio: {
    label: 'Intermedio',
    color: 'text-yellow-400 bg-yellow-500/20',
    icon: Lightning
  },
  avanzado: {
    label: 'Avanzado',
    color: 'text-red-400 bg-red-500/20',
    icon: Fire
  }
}

// ════════════════════════════════════════════════════════════════
// COMPONENT
// ════════════════════════════════════════════════════════════════

export default function ExerciseSuggestion({
  exercises,
  onComplete,
  completedExercises = [],
  className = ''
}: ExerciseSuggestionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  if (exercises.length === 0) return null

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <Barbell size={20} className="text-[var(--element-breaking)]" weight="duotone" />
        <h3 className="text-sm font-medium text-[var(--content-secondary)] uppercase tracking-wider">
          Ejercicios Sugeridos
        </h3>
      </div>

      <div className="grid gap-3">
        {exercises.map((exercise) => {
          const isCompleted = completedExercises.includes(exercise.id)
          const isExpanded = expandedId === exercise.id
          const config = difficultyConfig[exercise.difficulty]
          const DifficultyIcon = config.icon

          return (
            <motion.div
              key={exercise.id}
              className={`
                relative bg-[var(--surface-raised)] border rounded-xl overflow-hidden
                transition-colors duration-300
                ${isCompleted
                  ? 'border-green-500/30 bg-green-500/5'
                  : 'border-[var(--border-default)] hover:border-[var(--border-strong)]'
                }
              `}
              layout
            >
              {/* Main card content */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : exercise.id)}
                className="w-full p-4 text-left"
              >
                <div className="flex items-start gap-4">
                  {/* Completion indicator */}
                  <div className={`
                    flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center
                    transition-colors duration-300
                    ${isCompleted
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-[var(--surface-overlay)] text-[var(--content-muted)]'
                    }
                  `}>
                    {isCompleted ? (
                      <Check size={20} weight="bold" />
                    ) : (
                      <Barbell size={20} />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`text-sm font-medium ${isCompleted ? 'text-green-400' : 'text-[var(--content-primary)]'}`}>
                        {exercise.title}
                      </h4>
                      {exercise.xpReward && (
                        <span className="text-xs text-[var(--accent)] font-medium">
                          +{exercise.xpReward} XP
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-[var(--content-muted)] line-clamp-2 mb-2">
                      {exercise.description}
                    </p>

                    <div className="flex items-center gap-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${config.color}`}>
                        <DifficultyIcon size={12} weight="fill" />
                        {config.label}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-[var(--content-muted)]">
                        <Clock size={12} />
                        {exercise.duration}
                      </span>
                    </div>
                  </div>

                  {/* Expand arrow */}
                  <motion.div
                    animate={{ rotate: isExpanded ? 90 : 0 }}
                    className="text-[var(--content-muted)]"
                  >
                    <CaretRight size={16} />
                  </motion.div>
                </div>
              </button>

              {/* Expanded content */}
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-4 pb-4"
                >
                  <div className="pt-4 border-t border-[var(--border-subtle)]">
                    {/* Tips */}
                    {exercise.tips && exercise.tips.length > 0 && (
                      <div className="mb-4">
                        <h5 className="text-xs font-medium text-[var(--content-muted)] uppercase tracking-wider mb-2">
                          Tips
                        </h5>
                        <ul className="space-y-1">
                          {exercise.tips.map((tip, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-[var(--content-secondary)]">
                              <span className="text-[var(--accent)] mt-1">•</span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Complete button */}
                    {onComplete && !isCompleted && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onComplete(exercise.id)
                        }}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[var(--accent)] text-[var(--gray-950)] rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                      >
                        <Check size={16} weight="bold" />
                        Marcar como completado
                      </button>
                    )}

                    {isCompleted && (
                      <div className="flex items-center justify-center gap-2 py-2 text-green-400 text-sm">
                        <Check size={16} weight="bold" />
                        Completado
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
