'use client'

import { useParams, notFound } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession } from 'next-auth/react'
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Zap,
  CheckCircle,
  ArrowUpRight,
  ChevronLeft,
  X,
  Lightbulb,
  Quote,
  List,
} from 'lucide-react'
import { BRANCHES } from '@/data/hiphop-data'
import { getBranchLessons, Lesson, LessonContent } from '@/data/lessons-data'
import { useUserProgress } from '@/lib/hooks/useUserProgress'
import { jomorEase } from '@/lib/motion'

export default function LessonsPage() {
  const params = useParams()
  const branchId = params.branchId as string
  const { data: session } = useSession()
  const { addXP } = useUserProgress()

  const branch = BRANCHES.find((b) => b.id === branchId)
  const branchLessons = getBranchLessons(branchId)

  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [showXPPopup, setShowXPPopup] = useState(false)
  const [earnedXP, setEarnedXP] = useState(0)

  if (!branch || !branchLessons) {
    notFound()
  }

  const handleStartLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson)
    setCurrentStep(0)
  }

  const handleNextStep = () => {
    if (!selectedLesson) return
    if (currentStep < selectedLesson.content.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleCompleteLesson()
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1)
  }

  const handleCompleteLesson = async () => {
    if (!selectedLesson) return
    if (!completedLessons.includes(selectedLesson.id)) {
      setCompletedLessons([...completedLessons, selectedLesson.id])
      if (session) {
        await addXP(branchId, selectedLesson.xpReward)
        setEarnedXP(selectedLesson.xpReward)
        setShowXPPopup(true)
        setTimeout(() => setShowXPPopup(false), 3000)
      }
    }
    setSelectedLesson(null)
    setCurrentStep(0)
  }

  const handleCloseLesson = () => {
    setSelectedLesson(null)
    setCurrentStep(0)
  }

  const renderContent = (content: LessonContent) => {
    switch (content.type) {
      case 'heading':
        return <h3 className="text-xl font-light text-white mb-3 tracking-tight">{content.content}</h3>
      case 'text':
        return <p className="text-[var(--content-secondary)] font-light leading-relaxed mb-4">{content.content}</p>
      case 'quote':
        return (
          <blockquote className="border-l border-[var(--accent)] pl-6 py-3 my-6">
            <Quote className="w-4 h-4 text-[var(--accent)] mb-2" />
            <p className="text-[var(--content-secondary)] font-light italic">{content.content}</p>
          </blockquote>
        )
      case 'list':
        return (
          <div className="my-4">
            {content.content && (
              <p className="text-[var(--content-secondary)] font-light mb-3 flex items-center gap-2">
                <List className="w-4 h-4 text-[var(--accent)]" />
                {content.content}
              </p>
            )}
            <ul className="space-y-2 pl-6">
              {content.items?.map((item, i) => (
                <li key={i} className="text-[var(--content-secondary)] font-light flex items-start gap-2 text-sm">
                  <span className="text-[var(--content-muted)] mt-1">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )
      case 'tip':
        return (
          <div className="my-6 py-4 px-6 border-l border-[var(--element-djing)] flex items-start gap-3">
            <Lightbulb className="w-4 h-4 text-[var(--element-djing)] shrink-0 mt-0.5" />
            <p className="text-[var(--content-secondary)] text-sm font-light">{content.content}</p>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen">
      {/* XP Popup */}
      <AnimatePresence>
        {showXPPopup && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[var(--accent)] text-[var(--gray-950)] font-light py-3 px-6 rounded-full"
          >
            <span className="flex items-center gap-2 text-sm">
              <Zap className="w-4 h-4" />+{earnedXP} XP ganados
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <section className="pt-32 pb-16 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <Link
            href={`/doforlove/${branchId}`}
            className="inline-flex items-center gap-2 text-[var(--content-muted)] hover:text-white transition-colors duration-500 mb-16"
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
                <h1 className="text-[clamp(1.75rem,3vw,3rem)] font-extralight text-white leading-[1.1] tracking-tight">
                  {branch.title}
                </h1>
              </div>
            </div>
            <p className="text-[var(--content-muted)] font-light mt-4">
              Completa las lecciones para ganar XP y subir de nivel
            </p>
          </motion.div>

          <div className="h-px bg-[var(--border-default)] mt-12" />
        </div>
      </section>

      {/* Lessons List */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="divide-y divide-[var(--border-subtle)]">
            {branchLessons.lessons.map((lesson, index) => {
              const isCompleted = completedLessons.includes(lesson.id)
              const num = String(index + 1).padStart(2, '0')

              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.5, ease: jomorEase }}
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
                  <div className="col-span-7 md:col-span-7">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-light text-white tracking-tight">{lesson.title}</h3>
                      <span className="text-[10px] px-2.5 py-1 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light">
                        {lesson.level}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--content-muted)] font-light hidden md:block">{lesson.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-[10px] text-[var(--content-muted)] font-light uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {lesson.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Zap className="w-3 h-3 text-[var(--accent)]" /> {lesson.xpReward} XP
                      </span>
                      <span>{lesson.content.length} secciones</span>
                    </div>
                  </div>

                  {/* Action */}
                  <div className="col-span-4 flex justify-end">
                    <button
                      onClick={() => handleStartLesson(lesson)}
                      className={`inline-flex items-center gap-2 text-sm font-light rounded-full px-5 py-2.5 transition-all duration-500 ${
                        isCompleted
                          ? 'border border-[var(--feedback-success)]/30 text-[var(--feedback-success)] hover:bg-[var(--feedback-success)]/10'
                          : 'text-[var(--gray-950)] bg-[var(--accent)] hover:opacity-90'
                      }`}
                    >
                      {isCompleted ? 'Repasar' : 'Empezar'}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quiz CTA */}
      <section className="px-6 lg:px-12 pb-32">
        <div className="max-w-[90rem] mx-auto py-16 border-y border-[var(--border-subtle)] text-center">
          <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
            Evaluacion
          </span>
          <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-extralight text-white tracking-tight mb-3">
            Listo para el quiz?
          </h2>
          <p className="text-[var(--content-muted)] font-light mb-8">
            Pon a prueba tu conocimiento y gana mas XP
          </p>
          <Link
            href={`/doforlove/${branchId}/quiz`}
            className="inline-flex items-center gap-3 text-sm font-light text-white border border-[var(--border-default)] rounded-full px-6 py-3 hover:bg-white hover:text-black transition-all duration-500"
          >
            Hacer Quiz
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Lesson Modal */}
      <AnimatePresence>
        {selectedLesson && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={handleCloseLesson}
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.3, ease: jomorEase }}
              className="bg-[var(--surface-base)] border border-[var(--border-subtle)] rounded-lg w-full max-w-2xl max-h-[80vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)]">
                <div>
                  <h2 className="font-light text-white">{selectedLesson.title}</h2>
                  <p className="text-[10px] text-[var(--content-muted)] uppercase tracking-wider font-light mt-1">
                    {currentStep + 1} / {selectedLesson.content.length}
                  </p>
                </div>
                <button onClick={handleCloseLesson} className="p-2 text-[var(--content-muted)] hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress */}
              <div className="progress-bar h-px">
                <motion.div
                  className="progress-bar-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStep + 1) / selectedLesson.content.length) * 100}%` }}
                />
              </div>

              {/* Content */}
              <div className="px-6 py-8 overflow-y-auto max-h-[50vh]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    {renderContent(selectedLesson.content[currentStep])}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-[var(--border-subtle)]">
                <button
                  onClick={handlePrevStep}
                  disabled={currentStep === 0}
                  className="flex items-center gap-2 text-sm font-light text-[var(--content-muted)] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Anterior
                </button>

                <button
                  onClick={handleNextStep}
                  className="inline-flex items-center gap-2 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-5 py-2 hover:opacity-90 transition-opacity"
                >
                  {currentStep === selectedLesson.content.length - 1 ? (
                    <>
                      Completar
                      <CheckCircle className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      Siguiente
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
