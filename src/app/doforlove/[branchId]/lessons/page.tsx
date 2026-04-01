'use client'

import { useParams, notFound, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { BRANCHES } from '@/data/hiphop-data'
import { getLessonsByBranch } from '@/data/curriculum'
import { getDocumentariesByBranch } from '@/data/resources'
import type { Lesson } from '@/types'
import { useUserProgress } from '@/lib/hooks/useUserProgress'
import { canAccessLevel } from '@/lib/stripe'
import {
  XPPopup,
  LessonsHeader,
  LessonLevelGroup,
  QuizCTA,
  UpgradeModal,
  LessonModal,
  DocumentaryCard,
} from '@/components/lesson'

const LEVEL_ORDER = ['Toy', 'Writer', 'King', 'Legend'] as const

export default function LessonsPage() {
  const params = useParams()
  const router = useRouter()
  const branchId = params.branchId as string
  const { data: session } = useSession()
  const { isPremium, refetch } = useUserProgress()

  const branch = BRANCHES.find((b) => b.id === branchId)
  const lessons = getLessonsByBranch(branchId)
  const branchDocumentaries = getDocumentariesByBranch(branchId)
  const lessonsOrdered = LEVEL_ORDER.flatMap((level) => lessons.filter((l) => l.level === level))

  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [watchedDocumentaries, setWatchedDocumentaries] = useState<string[]>([])
  const [completedExercises, setCompletedExercises] = useState<string[]>([])
  const [exerciseStreaks, setExerciseStreaks] = useState<Record<string, number>>({})
  const [showXPPopup, setShowXPPopup] = useState(false)
  const [earnedXP, setEarnedXP] = useState(0)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [upgradePromoCode, setUpgradePromoCode] = useState('')
  const [upgradePromoError, setUpgradePromoError] = useState('')
  const [isRedeemingPromo, setIsRedeemingPromo] = useState(false)
  const [playingVideoUrl, setPlayingVideoUrl] = useState<string | null>(null)

  // Load progress from DB on mount
  useEffect(() => {
    if (!session) return
    fetch(`/api/progress?branchId=${branchId}`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.completedLessons)) setCompletedLessons(data.completedLessons)
        if (Array.isArray(data.watchedDocumentaries)) setWatchedDocumentaries(data.watchedDocumentaries)
        if (Array.isArray(data.completedExercises)) setCompletedExercises(data.completedExercises)
        if (data.exerciseStreaks) setExerciseStreaks(data.exerciseStreaks)
      })
      .catch(() => {})
  }, [session, branchId])

  if (!branch || !lessons.length) {
    notFound()
  }

  const getYouTubeId = (url: string): string | null => {
    const match = url.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/
    )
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
        router.refresh()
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

  const handleCompleteExercise = async (exerciseId: string) => {
    if (!session) return
    const res = await fetch(`/api/exercises/${exerciseId}/complete`, { method: 'POST' })
    if (res.ok) {
      const data = await res.json()
      if (!data.alreadyCompletedToday) {
        setCompletedExercises((prev) =>
          prev.includes(exerciseId) ? prev : [...prev, exerciseId]
        )
        setExerciseStreaks((prev) => ({ ...prev, [exerciseId]: data.streak ?? 1 }))
        setEarnedXP(data.xpEarned ?? 10)
        setShowXPPopup(true)
        setTimeout(() => setShowXPPopup(false), 3000)
        refetch()
      }
    }
  }

  const handleMarkDocumentaryWatched = async (docId: string, notes?: string) => {
    if (!session) return
    const res = await fetch(`/api/documentaries/${docId}/watched`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notes, branchId }),
    })
    if (res.ok) {
      const data = await res.json()
      if (!data.alreadyWatched) {
        setWatchedDocumentaries((prev) => [...prev, docId])
        setEarnedXP(data.xpEarned ?? 25)
        setShowXPPopup(true)
        setTimeout(() => setShowXPPopup(false), 3000)
        refetch()
      }
    }
  }

  const handleUpgradePromoCodeChange = (value: string) => {
    setUpgradePromoCode(value)
    setUpgradePromoError('')
  }

  const lessonsByLevel = LEVEL_ORDER.reduce(
    (acc, level) => {
      acc[level] = lessons.filter((l) => l.level === level)
      return acc
    },
    {} as Record<string, Lesson[]>
  )

  const totalXP = lessons.reduce((sum, l) => sum + l.xpReward, 0)
  const estimatedHours = Math.round(lessons.reduce((sum, l) => {
    const match = l.duration.match(/(\d+)/)
    return sum + (match ? parseInt(match[1]) : 0)
  }, 0) / 60)

  return (
    <div className="min-h-screen">
      <XPPopup show={showXPPopup} xp={earnedXP} />

      <LessonsHeader
        branch={branch}
        lessonCount={lessons.length}
        totalXP={totalXP}
        estimatedHours={estimatedHours || undefined}
      />

      {/* Lessons by Level */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto space-y-16">
          {LEVEL_ORDER.map((level) => {
            const levelLessons = lessonsByLevel[level]
            if (!levelLessons?.length) return null

            return (
              <LessonLevelGroup
                key={level}
                level={level}
                lessons={levelLessons}
                allLessons={lessonsOrdered}
                completedLessons={completedLessons}
                isPremium={isPremium}
                onStartLesson={handleStartLesson}
                watchedDocumentaries={watchedDocumentaries}
              />
            )
          })}
        </div>
      </section>

      {/* Documentaries section */}
      {branchDocumentaries.length > 0 && (
        <section className="px-6 lg:px-12 pb-16">
          <div className="max-w-[90rem] mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--content-muted)]">
                Filmografía obligatoria
              </span>
              <div className="flex-1 h-px bg-[var(--border-subtle)]" />
              <span className="text-[11px] text-[var(--content-muted)]">
                {branchDocumentaries.filter((d) => watchedDocumentaries.includes(d.id)).length} / {branchDocumentaries.length}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {branchDocumentaries.map((doc) => (
                <DocumentaryCard
                  key={doc.id}
                  documentary={doc}
                  watched={watchedDocumentaries.includes(doc.id)}
                  onMarkWatched={session ? (notes) => handleMarkDocumentaryWatched(doc.id, notes) : undefined}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <QuizCTA branchId={branchId} />

      <UpgradeModal
        show={showUpgradeModal}
        promoCode={upgradePromoCode}
        promoError={upgradePromoError}
        isRedeeming={isRedeemingPromo}
        onClose={() => setShowUpgradeModal(false)}
        onPromoCodeChange={handleUpgradePromoCodeChange}
        onRedeem={handleRedeemPromoInModal}
      />

      <LessonModal
        lesson={selectedLesson}
        currentStep={currentStep}
        playingVideoUrl={playingVideoUrl}
        onClose={handleCloseLesson}
        onNext={handleNextStep}
        onPrev={handlePrevStep}
        onStepChange={setCurrentStep}
        onPlayVideo={setPlayingVideoUrl}
        getYouTubeId={getYouTubeId}
        completedExercises={completedExercises}
        exerciseStreaks={exerciseStreaks}
        onCompleteExercise={session ? handleCompleteExercise : undefined}
      />
    </div>
  )
}
