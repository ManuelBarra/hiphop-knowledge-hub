'use client'

import { useState } from 'react'
import { Clock, CheckCircle, Circle, Timer } from '@phosphor-icons/react'
import type { PracticeRoutineItem } from '@/types'

interface PracticeRoutineProps {
  title?: string
  items: PracticeRoutineItem[]
  onComplete?: (completedSteps: number[]) => void
}

export function PracticeRoutine({ title, items, onComplete }: PracticeRoutineProps) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const [activeStep, setActiveStep] = useState<number | null>(null)

  const toggleStep = (index: number) => {
    const newCompleted = completedSteps.includes(index)
      ? completedSteps.filter(i => i !== index)
      : [...completedSteps, index]

    setCompletedSteps(newCompleted)
    onComplete?.(newCompleted)
  }

  const totalDuration = items.reduce((total, item) => {
    const match = item.duration.match(/(\d+)/)
    return total + (match ? parseInt(match[1]) : 0)
  }, 0)

  const progress = items.length > 0
    ? Math.round((completedSteps.length / items.length) * 100)
    : 0

  return (
    <div className="my-6 bg-gradient-to-br from-green-900/20 to-emerald-900/20 rounded-lg border border-green-500/20 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-green-500/10 border-b border-green-500/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Timer size={20} className="text-green-400" />
          <h4 className="font-semibold text-green-400">
            {title || 'Rutina de Practica'}
          </h4>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-400">
          <span className="flex items-center gap-1">
            <Clock size={16} />
            ~{totalDuration} min
          </span>
          <span className="text-green-400 font-medium">{progress}%</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-black/20">
        <div
          className="h-full bg-green-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Steps */}
      <div className="p-4 space-y-3">
        {items.map((item, index) => {
          const isCompleted = completedSteps.includes(index)
          const isActive = activeStep === index

          return (
            <div
              key={index}
              className={`flex items-start gap-3 p-3 rounded-lg transition-all cursor-pointer ${
                isCompleted
                  ? 'bg-green-500/10'
                  : isActive
                  ? 'bg-[var(--border-default)]'
                  : 'hover:bg-[var(--border-subtle)]'
              }`}
              onClick={() => toggleStep(index)}
            >
              {/* Checkbox */}
              <div className="flex-shrink-0 mt-0.5">
                {isCompleted ? (
                  <CheckCircle size={20} className="text-green-500" weight="fill" />
                ) : (
                  <Circle size={20} className="text-gray-500" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className={`font-medium ${isCompleted ? 'text-green-400 line-through' : 'text-[var(--content-primary)]'}`}>
                    {item.step}
                  </p>
                  <span className="text-xs text-gray-500 flex-shrink-0">
                    {item.duration}
                  </span>
                </div>
                {item.notes && (
                  <p className="text-sm text-gray-500 mt-1">{item.notes}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      {completedSteps.length === items.length && items.length > 0 && (
        <div className="px-4 py-3 bg-green-500/20 border-t border-green-500/20 text-center">
          <p className="text-green-400 font-medium">
            Rutina completada!
          </p>
        </div>
      )}
    </div>
  )
}
