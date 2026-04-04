'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, CheckCircle, Zap } from 'lucide-react'
import { jomorEase } from '@/lib/motion'
import { LessonContentBlock } from '@/components/lesson/LessonContentBlock'
import { SuggestedVideo } from '@/components/lesson/SuggestedVideo'
import { ExerciseTracker } from '@/components/lesson/ExerciseTracker'
import type { Lesson, Exercise } from '@/types'

interface LessonModalProps {
  lesson: Lesson | null
  currentStep: number
  playingVideoUrl: string | null
  onClose: () => void
  onNext: () => void
  onPrev: () => void
  onStepChange: (step: number) => void
  onPlayVideo: (url: string) => void
  getYouTubeId: (url: string) => string | null
  completedExercises?: string[]
  exerciseStreaks?: Record<string, number>
  onCompleteExercise?: (exerciseId: string) => Promise<void>
}

export function LessonModal({
  lesson,
  currentStep,
  playingVideoUrl,
  onClose,
  onNext,
  onPrev,
  onStepChange,
  onPlayVideo,
  getYouTubeId,
  completedExercises = [],
  exerciseStreaks = {},
  onCompleteExercise,
}: LessonModalProps) {
  if (!lesson) return null

  const isLastStep = currentStep === lesson.content.length - 1
  const videoResources = lesson.resources?.filter((r) => r.type === 'video') ?? []
  const nonVideoResources = lesson.resources?.filter((r) => r.type !== 'video') ?? []

  return (
    <AnimatePresence>
      {lesson && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.98, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.98, opacity: 0, y: 10 }}
            transition={{ duration: 0.4, ease: jomorEase }}
            className="bg-[var(--surface-base)]/90 backdrop-blur-xl border border-white/10 rounded-2xl w-full max-w-2xl max-h-[85vh] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between px-6 py-5 border-b border-[var(--border-subtle)] shrink-0">
              <div className="pr-4">
                <h2 className="font-light text-[var(--content-primary)] text-lg leading-tight">
                  {lesson.title}
                </h2>
                <div className="flex items-center gap-3 mt-1.5">
                  <p className="text-[10px] text-[var(--content-muted)] uppercase tracking-wider font-light">
                    Sección {currentStep + 1} / {lesson.content.length}
                  </p>
                  <span className="text-[var(--border-subtle)]">·</span>
                  <span className="text-[10px] px-2 py-0.5 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light">
                    {lesson.level}
                  </span>
                  <span className="text-[var(--border-subtle)]">·</span>
                  <span className="text-[10px] text-[var(--accent)] flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    {lesson.xpReward} XP
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Progress bar */}
            <div className="h-px bg-[var(--border-subtle)] shrink-0">
              <motion.div
                className="h-full bg-[var(--accent)]"
                initial={{ width: 0 }}
                animate={{
                  width: `${((currentStep + 1) / lesson.content.length) * 100}%`,
                }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Content */}
            <div className="px-6 py-6 overflow-y-auto flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <LessonContentBlock content={lesson.content[currentStep]} />
                </motion.div>
              </AnimatePresence>

              {isLastStep && (
                <>
                  <SuggestedVideo
                    videoResources={videoResources}
                    nonVideoResources={nonVideoResources}
                    playingVideoUrl={playingVideoUrl}
                    onPlayVideo={onPlayVideo}
                    getYouTubeId={getYouTubeId}
                  />
                  {lesson.practicalExercises && lesson.practicalExercises.length > 0 && (
                    <div className="mt-6">
                      <p className="text-xs uppercase tracking-wider text-[var(--content-muted)] mb-3 font-light">
                        Práctica diaria
                      </p>
                      {lesson.practicalExercises.map((exercise: Exercise) => (
                        <ExerciseTracker
                          key={exercise.id}
                          exercise={exercise}
                          streak={exerciseStreaks[exercise.id] ?? 0}
                          onComplete={onCompleteExercise ? () => onCompleteExercise(exercise.id) : undefined}
                          disabled={!onCompleteExercise}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-[var(--border-subtle)] shrink-0">
              <button
                onClick={onPrev}
                disabled={currentStep === 0}
                className="flex items-center gap-2 text-sm font-light text-[var(--content-muted)] hover:text-[var(--content-primary)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </button>

              <div className="flex gap-1">
                {lesson.content.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => onStepChange(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      i === currentStep
                        ? 'bg-[var(--accent)] w-4'
                        : i < currentStep
                          ? 'bg-[var(--accent)]/40'
                          : 'bg-[var(--border-default)]'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={onNext}
                className="inline-flex items-center gap-2 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-5 py-2 hover:opacity-90 transition-opacity"
              >
                {isLastStep ? (
                  <>
                    Completar
                    <CheckCircle className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    Siguiente
                    <ChevronRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
