'use client'

import { useParams, notFound } from 'next/navigation'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession } from 'next-auth/react'
import {
  ArrowLeft,
  Clock,
  Zap,
  CheckCircle,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Lightbulb,
  Quote,
  List,
  AlertTriangle,
  Dumbbell,
  BookOpen,
  ExternalLink,
  Timer,
  Target,
  Crown,
  Play,
} from 'lucide-react'
import { BRANCHES } from '@/data/hiphop-data'
import { getLessonsByBranch } from '@/data/curriculum'
import type { Lesson, LessonContent } from '@/types'
import { useUserProgress } from '@/lib/hooks/useUserProgress'
import { canAccessLevel } from '@/lib/stripe'
import { jomorEase } from '@/lib/motion'

export default function LessonsPage() {
  const params = useParams()
  const branchId = params.branchId as string
  const { data: session } = useSession()
  const { isPremium, refetch } = useUserProgress()

  const branch = BRANCHES.find((b) => b.id === branchId)
  const lessons = getLessonsByBranch(branchId)

  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [showXPPopup, setShowXPPopup] = useState(false)
  const [earnedXP, setEarnedXP] = useState(0)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [upgradePromoCode, setUpgradePromoCode] = useState('')
  const [upgradePromoError, setUpgradePromoError] = useState('')
  const [isRedeemingPromo, setIsRedeemingPromo] = useState(false)
  const [playingVideoUrl, setPlayingVideoUrl] = useState<string | null>(null)

  // Load completed lessons from DB on mount
  useEffect(() => {
    if (!session) return
    fetch(`/api/progress?branchId=${branchId}`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.completedLessons)) {
          setCompletedLessons(data.completedLessons)
        }
      })
      .catch(() => {})
  }, [session, branchId])

  if (!branch || !lessons.length) {
    notFound()
  }

  const getYouTubeId = (url: string): string | null => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/)
    return match ? match[1] : null
  }

  const handleStartLesson = (lesson: Lesson) => {
    if (!canAccessLevel(isPremium, lesson.level)) {
      setShowUpgradeModal(true)
      return
    }
    setSelectedLesson(lesson)
    setCurrentStep(0)
    setPlayingVideoUrl(null)
  }

  const handleRedeemPromoInModal = async () => {
    if (!upgradePromoCode.trim()) return

    setIsRedeemingPromo(true)
    setUpgradePromoError('')

    try {
      const res = await fetch('/api/promo/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: upgradePromoCode }),
      })
      const data = await res.json()

      if (!res.ok) {
        setUpgradePromoError(data.error || 'Código no válido')
      } else {
        setShowUpgradeModal(false)
        window.location.reload()
      }
    } catch {
      setUpgradePromoError('Error de conexión. Intenta de nuevo.')
    } finally {
      setIsRedeemingPromo(false)
    }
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
      setCompletedLessons((prev) => [...prev, selectedLesson.id])
      if (session) {
        const res = await fetch(`/api/lessons/${selectedLesson.id}/complete`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ timeSpent: 0 }),
        })
        if (res.ok) {
          const data = await res.json()
          setEarnedXP(data.xpEarned ?? selectedLesson.xpReward)
          setShowXPPopup(true)
          setTimeout(() => setShowXPPopup(false), 3000)
          refetch()
        }
      }
    }
    setSelectedLesson(null)
    setCurrentStep(0)
  }

  const handleCloseLesson = () => {
    setSelectedLesson(null)
    setCurrentStep(0)
    setPlayingVideoUrl(null)
  }

  const renderContent = (content: LessonContent) => {
    switch (content.type) {
      case 'heading':
        return (
          <h3 className="text-xl font-light text-[var(--content-primary)] mb-3 mt-6 first:mt-0 tracking-tight">
            {content.content}
          </h3>
        )

      case 'text':
        return (
          <p className="text-[var(--content-secondary)] font-light leading-relaxed mb-4">
            {content.content}
          </p>
        )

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
            <ul className="space-y-2 pl-4">
              {content.items?.map((item, i) => (
                <li
                  key={i}
                  className="text-[var(--content-secondary)] font-light flex items-start gap-2 text-sm"
                >
                  <span className="text-[var(--accent)] mt-1 shrink-0">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )

      case 'tip':
        return (
          <div className="my-5 py-4 px-5 border border-[var(--element-djing)]/30 bg-[var(--element-djing)]/5 rounded-lg flex items-start gap-3">
            <Lightbulb className="w-4 h-4 text-[var(--element-djing)] shrink-0 mt-0.5" />
            <p className="text-[var(--content-secondary)] text-sm font-light">{content.content}</p>
          </div>
        )

      case 'diagram':
        return content.imageUrl ? (
          <div className="my-5 rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-raised)]">
            <img
              src={content.imageUrl}
              alt={content.content}
              className="w-full object-cover max-h-72"
              loading="lazy"
              onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
            />
            {content.content && (
              <div className="px-4 py-2 border-t border-[var(--border-subtle)]">
                <p className="text-[var(--content-muted)] text-xs font-light italic">{content.content}</p>
              </div>
            )}
          </div>
        ) : null

      case 'warning':
        return (
          <div className="my-5 py-4 px-5 border border-orange-500/30 bg-orange-500/5 rounded-lg flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
            <p className="text-[var(--content-secondary)] text-sm font-light">{content.content}</p>
          </div>
        )

      case 'exercise':
        return (
          <div className="my-5 py-4 px-5 border border-[var(--accent)]/30 bg-[var(--accent)]/5 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Dumbbell className="w-4 h-4 text-[var(--accent)]" />
              <span className="text-[10px] uppercase tracking-wider text-[var(--accent)] font-medium">
                Ejercicio
              </span>
            </div>
            <p className="text-[var(--content-secondary)] text-sm font-light">{content.content}</p>
          </div>
        )

      case 'formula':
        return (
          <div className="my-5 py-4 px-5 bg-[var(--surface-raised)] rounded-lg border border-[var(--border-subtle)]">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-3.5 h-3.5 text-[var(--content-muted)]" />
              <span className="text-[10px] uppercase tracking-wider text-[var(--content-muted)]">
                {content.content}
              </span>
            </div>
            <code className="text-sm text-[var(--accent)] font-mono">{content.formula}</code>
          </div>
        )

      case 'comparison':
        return (
          <div className="my-5">
            {content.content && (
              <p className="text-[var(--content-muted)] text-[11px] uppercase tracking-wider mb-3">
                {content.content}
              </p>
            )}
            {content.tableData && (
              <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-raised)]">
                      {content.tableData.header.map((h, i) => (
                        <th
                          key={i}
                          className="px-4 py-3 text-left text-[10px] uppercase tracking-wider text-[var(--content-muted)] font-medium"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {content.tableData.rows.map((row, ri) => (
                      <tr
                        key={ri}
                        className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--surface-raised)] transition-colors"
                      >
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`px-4 py-3 font-light ${ci === 0 ? 'text-[var(--content-primary)]' : 'text-[var(--content-secondary)]'}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )

      case 'timeline':
        return (
          <div className="my-5">
            {content.content && (
              <p className="text-[var(--content-muted)] text-[11px] uppercase tracking-wider mb-4">
                {content.content}
              </p>
            )}
            <div className="space-y-0">
              {content.timelineEvents?.map((event, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                    {i < (content.timelineEvents?.length ?? 0) - 1 && (
                      <div className="w-px flex-1 bg-[var(--border-subtle)] my-1" />
                    )}
                  </div>
                  <div className="pb-4">
                    <span className="text-[10px] uppercase tracking-wider text-[var(--accent)] font-medium">
                      {event.year}
                    </span>
                    <p className="text-[var(--content-secondary)] text-sm font-light mt-0.5">
                      {event.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'glossary':
        return (
          <div className="my-5">
            {content.content && (
              <p className="text-[var(--content-muted)] text-[11px] uppercase tracking-wider mb-3">
                {content.content}
              </p>
            )}
            <div className="space-y-3">
              {content.glossaryTerms?.map((term, i) => (
                <div
                  key={i}
                  className="py-3 px-4 border border-[var(--border-subtle)] rounded-lg hover:border-[var(--border-default)] transition-colors"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-[var(--content-primary)] font-medium text-sm shrink-0">{term.term}</span>
                    <span className="text-[var(--border-default)] text-xs">—</span>
                    <span className="text-[var(--content-secondary)] text-sm font-light">
                      {term.definition}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'practice_routine':
        return (
          <div className="my-5">
            {content.content && (
              <div className="flex items-center gap-2 mb-3">
                <Timer className="w-4 h-4 text-[var(--accent)]" />
                <p className="text-[var(--content-muted)] text-[11px] uppercase tracking-wider">
                  {content.content}
                </p>
              </div>
            )}
            <div className="space-y-2">
              {content.routineItems?.map((item, i) => (
                <div
                  key={i}
                  className="grid grid-cols-12 gap-3 py-3 px-4 bg-[var(--surface-raised)] rounded-lg border border-[var(--border-subtle)]"
                >
                  <div className="col-span-1 flex items-start pt-0.5">
                    <span className="text-[10px] text-[var(--content-muted)] font-medium">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="col-span-7">
                    <p className="text-[var(--content-primary)] text-sm font-light">{item.step}</p>
                    {item.notes && (
                      <p className="text-[var(--content-muted)] text-xs mt-0.5 font-light">
                        {item.notes}
                      </p>
                    )}
                  </div>
                  <div className="col-span-4 flex justify-end items-start">
                    <span className="text-[10px] px-2 py-1 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full font-light">
                      {item.duration}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'video_embed':
        return content.videoId ? (
          <div className="my-5 rounded-lg overflow-hidden border border-[var(--border-subtle)]">
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${content.videoId}`}
                title={content.content}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            {content.content && (
              <div className="px-4 py-2 bg-[var(--surface-raised)] border-t border-[var(--border-subtle)]">
                <p className="text-[var(--content-muted)] text-xs font-light">{content.content}</p>
              </div>
            )}
          </div>
        ) : null

      default:
        return null
    }
  }

  const levelOrder = ['Toy', 'Writer', 'King', 'Legend'] as const
  const lessonsByLevel = levelOrder.reduce(
    (acc, level) => {
      acc[level] = lessons.filter((l) => l.level === level)
      return acc
    },
    {} as Record<string, Lesson[]>
  )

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
      <section className="pt-10 sm:pt-12 lg:pt-16 pb-16 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <Link
            href={`/doforlove/${branchId}`}
            className="inline-flex items-center gap-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 mb-8"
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
                <h1 className="text-[clamp(1.75rem,3vw,3rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight">
                  {branch.title}
                </h1>
              </div>
            </div>
            <p className="text-[var(--content-muted)] font-light mt-4">
              {lessons.length} lecciones · Completa para ganar XP y subir de nivel
            </p>
          </motion.div>

          <div className="h-px bg-[var(--border-default)] mt-12" />
        </div>
      </section>

      {/* Lessons by Level */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto space-y-16">
          {levelOrder.map((level) => {
            const levelLessons = lessonsByLevel[level]
            if (!levelLessons?.length) return null

            return (
              <div key={level}>
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--content-muted)]">
                    Nivel
                  </span>
                  <span className="text-sm font-light text-[var(--content-primary)] px-3 py-1 border border-[var(--border-default)] rounded-full">
                    {level}
                  </span>
                  <div className="flex-1 h-px bg-[var(--border-subtle)]" />
                  <span className="text-[11px] text-[var(--content-muted)]">
                    {levelLessons.length} lecciones
                  </span>
                </div>

                <div className="divide-y divide-[var(--border-subtle)]">
                  {levelLessons.map((lesson, index) => {
                    const isCompleted = completedLessons.includes(lesson.id)
                    const globalIndex = lessons.indexOf(lesson)
                    const num = String(globalIndex + 1).padStart(2, '0')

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
                            <span className="text-sm text-[var(--content-muted)] font-light">
                              {num}
                            </span>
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
                          {!canAccessLevel(isPremium, lesson.level) ? (
                            <button
                              onClick={() => handleStartLesson(lesson)}
                              className="inline-flex items-center gap-2 text-sm font-light rounded-full px-5 py-2.5 border border-[var(--border-subtle)] text-[var(--content-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-500"
                            >
                              <Crown className="w-3.5 h-3.5" />
                              Premium
                            </button>
                          ) : (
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
                          )}
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Quiz CTA */}
      <section className="px-6 lg:px-12 pb-32">
        <div className="max-w-[90rem] mx-auto py-16 border-y border-[var(--border-subtle)] text-center">
          <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
            Evaluación
          </span>
          <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-extralight text-[var(--content-primary)] tracking-tight mb-3">
            ¿Listo para el quiz?
          </h2>
          <p className="text-[var(--content-muted)] font-light mb-8">
            Pon a prueba tu conocimiento y gana más XP
          </p>
          <Link
            href={`/doforlove/${branchId}/quiz`}
            className="inline-flex items-center gap-3 text-sm font-light text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-6 py-3 hover:bg-white hover:text-[var(--content-inverse)] transition-all duration-500"
          >
            Hacer Quiz
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Upgrade Modal */}
      <AnimatePresence>
        {showUpgradeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setShowUpgradeModal(false)}
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.3, ease: jomorEase }}
              className="relative bg-[var(--surface-base)] border border-[var(--border-subtle)] rounded-xl w-full max-w-md p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="absolute top-5 right-5 p-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <Crown className="w-8 h-8 text-[var(--accent)] mb-4" />
              <h3 className="text-xl font-light text-[var(--content-primary)] mb-2">Contenido Premium</h3>
              <p className="text-sm text-[var(--content-muted)] font-light mb-8">
                Los niveles King y Legend requieren Premium. Activa tu acceso de por vida por €10 único o introduce un código.
              </p>

              <a
                href="/pricing"
                className="flex items-center justify-center gap-2 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-3 hover:opacity-90 transition-opacity mb-4 w-full"
              >
                <Zap className="w-4 h-4" />
                Activar Premium — €10 de por vida
              </a>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full h-px bg-[var(--border-subtle)]" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-[var(--surface-base)] px-4 text-[10px] text-[var(--content-muted)] uppercase tracking-wider">
                    o introduce un código
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={upgradePromoCode}
                  onChange={(e) => {
                    setUpgradePromoCode(e.target.value.toUpperCase())
                    setUpgradePromoError('')
                  }}
                  placeholder="HHKH-XXXX-XXXX"
                  className="flex-1 bg-[var(--surface-raised)] border border-[var(--border-subtle)] rounded-full px-4 py-2.5 text-sm font-light text-[var(--content-primary)] placeholder:text-[var(--content-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors font-mono tracking-wider"
                  onKeyDown={(e) => e.key === 'Enter' && handleRedeemPromoInModal()}
                />
                <button
                  onClick={handleRedeemPromoInModal}
                  disabled={isRedeemingPromo || !upgradePromoCode.trim()}
                  className="text-sm font-light text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-4 py-2.5 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all disabled:opacity-40"
                >
                  {isRedeemingPromo ? '…' : 'OK'}
                </button>
              </div>

              {upgradePromoError && (
                <p className="text-sm text-red-400 font-light mt-3">{upgradePromoError}</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
              className="bg-[var(--surface-base)] border border-[var(--border-subtle)] rounded-xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between px-6 py-5 border-b border-[var(--border-subtle)] shrink-0">
                <div className="pr-4">
                  <h2 className="font-light text-[var(--content-primary)] text-lg leading-tight">
                    {selectedLesson.title}
                  </h2>
                  <div className="flex items-center gap-3 mt-1.5">
                    <p className="text-[10px] text-[var(--content-muted)] uppercase tracking-wider font-light">
                      Sección {currentStep + 1} / {selectedLesson.content.length}
                    </p>
                    <span className="text-[var(--border-subtle)]">·</span>
                    <span className="text-[10px] px-2 py-0.5 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light">
                      {selectedLesson.level}
                    </span>
                    <span className="text-[var(--border-subtle)]">·</span>
                    <span className="text-[10px] text-[var(--accent)] flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      {selectedLesson.xpReward} XP
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleCloseLesson}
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
                    width: `${((currentStep + 1) / selectedLesson.content.length) * 100}%`,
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
                    {renderContent(selectedLesson.content[currentStep])}
                  </motion.div>
                </AnimatePresence>

                {/* Video Sugerido — shown inside scroll on last step */}
                {currentStep === selectedLesson.content.length - 1 && (() => {
                  const videoResources = selectedLesson.resources?.filter(r => r.type === 'video') ?? []
                  if (!videoResources.length) return null
                  const mainVideo = videoResources[0]
                  const videoId = getYouTubeId(mainVideo.url)
                  const isPlaying = playingVideoUrl === mainVideo.url

                  return (
                    <div className="mt-8 pt-8 border-t border-[var(--border-subtle)]">
                      <p className="text-[10px] uppercase tracking-wider text-[var(--content-muted)] mb-3 flex items-center gap-1.5">
                        <Play className="w-3 h-3 text-red-500" />
                        Video Sugerido
                      </p>

                      {isPlaying && videoId ? (
                        <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
                          <iframe
                            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                            title={mainVideo.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 w-full h-full"
                          />
                        </div>
                      ) : (
                        <div
                          className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group bg-[var(--surface-raised)]"
                          onClick={() => videoId ? setPlayingVideoUrl(mainVideo.url) : window.open(mainVideo.url, '_blank')}
                        >
                          {videoId && (
                            <img
                              src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                              alt={mainVideo.title}
                              className="w-full h-full object-cover"
                              onError={e => {
                                (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
                              }}
                            />
                          )}
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 group-hover:bg-black/40 transition-colors">
                            <div className="w-14 h-14 flex items-center justify-center bg-red-600 rounded-full group-hover:scale-110 transition-transform mb-3">
                              <Play className="w-6 h-6 text-[var(--content-primary)] ml-0.5" />
                            </div>
                            <p className="text-[var(--content-primary)] text-sm font-light text-center px-6 line-clamp-2">{mainVideo.title}</p>
                            {mainVideo.description && (
                              <p className="text-[var(--content-primary)]/60 text-xs mt-1 text-center px-8 line-clamp-1">{mainVideo.description}</p>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex flex-wrap gap-2">
                          {videoResources.slice(1).map((v, i) => (
                            <button
                              key={i}
                              onClick={() => setPlayingVideoUrl(v.url)}
                              className="inline-flex items-center gap-1.5 text-[11px] font-light px-3 py-1.5 border border-[var(--border-subtle)] text-[var(--content-secondary)] rounded-full hover:border-red-500/40 hover:text-red-400 transition-colors"
                            >
                              <Play className="w-2.5 h-2.5" />
                              {v.title}
                            </button>
                          ))}
                        </div>
                        <a
                          href={mainVideo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-light text-[var(--content-muted)] hover:text-[var(--accent)] transition-colors shrink-0 ml-3"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Ver en YouTube
                        </a>
                      </div>

                      {/* Non-video resources */}
                      {selectedLesson.resources?.filter(r => r.type !== 'video').length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-[var(--border-subtle)]">
                          {selectedLesson.resources.filter(r => r.type !== 'video').map((resource, i) => (
                            <a
                              key={i}
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[11px] font-light px-3 py-1.5 border border-[var(--border-subtle)] text-[var(--content-secondary)] rounded-full hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                            >
                              <BookOpen className="w-3 h-3" />
                              {resource.title}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })()}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-[var(--border-subtle)] shrink-0">
                <button
                  onClick={handlePrevStep}
                  disabled={currentStep === 0}
                  className="flex items-center gap-2 text-sm font-light text-[var(--content-muted)] hover:text-[var(--content-primary)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Anterior
                </button>

                <div className="flex gap-1">
                  {selectedLesson.content.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentStep(i)}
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
                      <ChevronRight className="w-3.5 h-3.5" />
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
