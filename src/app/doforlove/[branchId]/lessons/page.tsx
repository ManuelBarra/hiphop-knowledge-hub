'use client'

import { useParams, notFound } from 'next/navigation'
import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { BRANCHES } from '@/data/hiphop-data'
import { getLessonsByBranch } from '@/data/curriculum'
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
} from '@/components/lesson'

const LEVEL_ORDER = ['Toy', 'Writer', 'King', 'Legend'] as const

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

  return (
    <div className="min-h-screen">
      <XPPopup show={showXPPopup} xp={earnedXP} />

      <LessonsHeader branch={branch} lessonCount={lessons.length} />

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
                allLessons={lessons}
                completedLessons={completedLessons}
                isPremium={isPremium}
                onStartLesson={handleStartLesson}
              />
            )
          })}
        </div>
      </section>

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
      />
    </div>
  )
}
