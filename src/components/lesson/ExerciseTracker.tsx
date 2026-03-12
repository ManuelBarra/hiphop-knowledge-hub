'use client'

import { useState } from 'react'
import { Flame, CheckCircle, Clock, Target, Calendar } from '@phosphor-icons/react'
import type { Exercise } from '@/types'

interface ExerciseTrackerProps {
  exercise: Exercise
  streak?: number
  lastCompleted?: Date | null
  onComplete?: () => Promise<void>
  disabled?: boolean
}

export function ExerciseTracker({
  exercise,
  streak = 0,
  lastCompleted,
  onComplete,
  disabled = false
}: ExerciseTrackerProps) {
  const [isCompleting, setIsCompleting] = useState(false)
  const [showTimer, setShowTimer] = useState(false)
  const [timerSeconds, setTimerSeconds] = useState(0)

  // Verificar si ya se completo hoy
  const completedToday = lastCompleted
    ? new Date(lastCompleted).toDateString() === new Date().toDateString()
    : false

  const handleComplete = async () => {
    if (disabled || isCompleting || completedToday) return

    setIsCompleting(true)
    try {
      await onComplete?.()
    } catch (error) {
      console.error('Error completing exercise:', error)
    }
    setIsCompleting(false)
  }

  const getFrequencyLabel = () => {
    if (!exercise.frequency) return null
    return exercise.frequency
  }

  const typeLabels: Record<string, string> = {
    physical: 'Ejercicio Fisico',
    writing: 'Escritura',
    audio: 'Audio',
    video: 'Video',
    quiz: 'Cuestionario',
    daily: 'Practica Diaria'
  }

  return (
    <div className="my-4 bg-gradient-to-br from-orange-900/20 to-amber-900/20 rounded-lg border border-orange-500/20 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-orange-500/10 border-b border-orange-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target size={20} className="text-orange-400" />
            <span className="text-sm font-medium text-orange-400">
              {typeLabels[exercise.type] || 'Ejercicio'}
            </span>
          </div>
          {streak > 0 && (
            <div className="flex items-center gap-1 px-2 py-1 bg-orange-500/20 rounded-full">
              <Flame size={16} className="text-orange-400" />
              <span className="text-sm font-bold text-orange-400">{streak}</span>
              <span className="text-xs text-orange-400/70">dias</span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h4 className="font-semibold text-[var(--content-primary)] mb-2">{exercise.title}</h4>
        <p className="text-sm text-gray-400 mb-4">{exercise.instructions}</p>

        {/* Meta info */}
        <div className="flex flex-wrap gap-3 mb-4">
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Clock size={16} />
            {exercise.duration}
          </div>
          {getFrequencyLabel() && (
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Calendar size={16} />
              {getFrequencyLabel()}
            </div>
          )}
        </div>

        {/* Completion criteria */}
        {exercise.completionCriteria && (
          <p className="text-xs text-gray-500 mb-4 p-2 bg-[var(--border-subtle)] rounded">
            Criterio: {exercise.completionCriteria}
          </p>
        )}

        {/* Action button */}
        <button
          onClick={handleComplete}
          disabled={disabled || isCompleting || completedToday}
          className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
            completedToday
              ? 'bg-green-500/20 text-green-400 cursor-default'
              : disabled
              ? 'bg-gray-500/20 text-gray-500 cursor-not-allowed'
              : 'bg-orange-500 hover:bg-orange-600 text-[var(--content-primary)]'
          }`}
        >
          {completedToday ? (
            <>
              <CheckCircle size={20} weight="fill" />
              Completado hoy
            </>
          ) : isCompleting ? (
            <span className="animate-pulse">Guardando...</span>
          ) : (
            <>
              <CheckCircle size={20} weight="fill" />
              Marcar como completado
            </>
          )}
        </button>
      </div>
    </div>
  )
}
