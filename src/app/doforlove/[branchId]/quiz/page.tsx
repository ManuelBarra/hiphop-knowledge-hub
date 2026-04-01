'use client'

import { useParams, notFound } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession } from 'next-auth/react'
import {
  CheckCircle,
  XCircle,
  Trophy,
  Zap,
  RotateCcw,
  ArrowUpRight,
  HelpCircle,
  Loader2,
} from 'lucide-react'
import { ArrowLeft } from '@phosphor-icons/react'
import { BRANCHES } from '@/data/hiphop-data'
import { getBranchLessons } from '@/data/lessons-data'
import { useUserProgress } from '@/lib/hooks/useUserProgress'
import { jomorEase } from '@/lib/motion'
import { useToast } from '@/components/ui/Toast'

const XP_PER_CORRECT = 10

export default function QuizPage() {
  const params = useParams()
  const branchId = params.branchId as string
  const { data: session } = useSession()
  const { addXP } = useUserProgress()
  const toast = useToast()

  const branch = BRANCHES.find((b) => b.id === branchId)
  const branchLessons = getBranchLessons(branchId)

  const [gameState, setGameState] = useState<'intro' | 'playing' | 'finished'>('intro')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState({ correct: 0, incorrect: 0 })
  const [answers, setAnswers] = useState<(boolean | null)[]>([])
  const [xpEarned, setXpEarned] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!branch || !branchLessons) {
    notFound()
  }

  const questions = branchLessons.quizQuestions
  const currentQuestion = questions[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === questions.length - 1

  const startQuiz = () => {
    setGameState('playing')
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore({ correct: 0, incorrect: 0 })
    setAnswers([])
    setXpEarned(0)
  }

  const handleSelectAnswer = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
  }

  const handleConfirmAnswer = () => {
    if (selectedAnswer === null) return
    const isCorrect = selectedAnswer === currentQuestion.correctIndex
    setShowResult(true)
    setScore((prev) => ({
      correct: isCorrect ? prev.correct + 1 : prev.correct,
      incorrect: !isCorrect ? prev.incorrect + 1 : prev.incorrect,
    }))
    setAnswers([...answers, isCorrect])
  }

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      finishQuiz()
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    }
  }

  const finishQuiz = async () => {
    const totalXP = score.correct * XP_PER_CORRECT
    setXpEarned(totalXP)
    setIsSubmitting(true)

    try {
      if (session && totalXP > 0) {
        await addXP(branchId, totalXP)
        toast.success(`+${totalXP} XP ganados!`)
      }
      setGameState('finished')
    } catch (error) {
      toast.error('Error al guardar tu progreso')
      setGameState('finished')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getScoreMessage = () => {
    const percentage = (score.correct / questions.length) * 100
    if (percentage === 100) return 'Perfecto! Eres un verdadero conocedor.'
    if (percentage >= 80) return 'Excelente! Dominas el tema.'
    if (percentage >= 60) return 'Bien! Vas por buen camino.'
    if (percentage >= 40) return 'Necesitas repasar un poco mas.'
    return 'Vuelve a las lecciones y sigue aprendiendo.'
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-10 sm:pt-12 lg:pt-16 pb-16 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          <Link
            href={`/doforlove/${branchId}`}
            className="inline-flex items-center gap-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 mb-8 group"
          >
            <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span className="text-[11px] uppercase tracking-[0.1em]">Volver a {branch.title}</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: jomorEase }}
            className="text-center"
          >
            <span className="text-5xl mb-6 block">{branch.emoji}</span>
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
              Evaluacion
            </span>
            <h1 className="text-[clamp(1.75rem,3vw,3rem)] font-extralight text-[var(--content-primary)] tracking-tight mb-3">
              Quiz de {branch.title}
            </h1>
            <p className="text-[var(--content-muted)] font-light text-sm">
              {questions.length} preguntas · {XP_PER_CORRECT} XP por respuesta correcta
            </p>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: jomorEase, delay: 0.3 }}
            className="h-px bg-[var(--border-default)] mt-12 origin-left"
          />
        </div>
      </section>

      {/* Content */}
      <section className="px-6 lg:px-12 pb-32">
        <div className="max-w-3xl mx-auto">
          {/* Intro */}
          {gameState === 'intro' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: jomorEase }}
              className="py-16 text-center"
            >
              <HelpCircle className="w-12 h-12 text-[var(--accent)] mx-auto mb-6" />
              <h2 className="text-xl font-light text-[var(--content-primary)] mb-8">Listo para el desafio?</h2>
              <div className="text-left max-w-sm mx-auto space-y-4 mb-10">
                <p className="flex items-center gap-3 text-sm text-[var(--content-muted)] font-light">
                  <CheckCircle className="w-4 h-4 text-[var(--feedback-success)] flex-shrink-0" />
                  {questions.length} preguntas sobre {branch.title}
                </p>
                <p className="flex items-center gap-3 text-sm text-[var(--content-muted)] font-light">
                  <Zap className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
                  Gana {XP_PER_CORRECT} XP por cada respuesta correcta
                </p>
                <p className="flex items-center gap-3 text-sm text-[var(--content-muted)] font-light">
                  <Trophy className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
                  XP maximo: {questions.length * XP_PER_CORRECT} XP
                </p>
              </div>

              <button
                onClick={startQuiz}
                className="inline-flex items-center gap-3 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-8 py-3 hover:opacity-90 transition-opacity"
              >
                Empezar Quiz
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* Playing */}
          {gameState === 'playing' && currentQuestion && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              {/* Progress */}
              <div className="flex items-center gap-4">
                <div className="flex-1 progress-bar h-1">
                  <motion.div
                    className="progress-bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                  />
                </div>
                <span className="text-[11px] text-[var(--content-muted)] font-light uppercase tracking-wider">
                  {currentQuestionIndex + 1}/{questions.length}
                </span>
              </div>

              {/* Question */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestionIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3, ease: jomorEase }}
                >
                  <h2 className="text-xl font-light text-[var(--content-primary)] mb-8">{currentQuestion.question}</h2>

                  <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => {
                      const isSelected = selectedAnswer === index
                      const isCorrect = index === currentQuestion.correctIndex
                      const showCorrect = showResult && isCorrect
                      const showIncorrect = showResult && isSelected && !isCorrect

                      return (
                        <button
                          key={index}
                          onClick={() => handleSelectAnswer(index)}
                          disabled={showResult}
                          className={`w-full py-4 px-6 rounded-lg border text-left transition-all duration-300 text-sm font-light ${
                            showCorrect
                              ? 'border-[var(--feedback-success)] text-[var(--feedback-success)]'
                              : showIncorrect
                              ? 'border-[var(--feedback-error)] text-[var(--feedback-error)]'
                              : isSelected
                              ? 'border-[var(--accent)] text-[var(--content-primary)]'
                              : 'border-[var(--border-subtle)] text-[var(--content-secondary)] hover:border-[var(--border-default)]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{option}</span>
                            {showCorrect && <CheckCircle className="w-4 h-4" />}
                            {showIncorrect && <XCircle className="w-4 h-4" />}
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {showResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 py-4 px-6 border-l border-[var(--border-subtle)]"
                    >
                      <p className="text-sm text-[var(--content-secondary)] font-light">{currentQuestion.explanation}</p>
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Actions */}
              <div className="flex justify-end pt-4">
                {!showResult ? (
                  <button
                    onClick={handleConfirmAnswer}
                    disabled={selectedAnswer === null}
                    className="inline-flex items-center gap-2 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-2.5 hover:opacity-90 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Confirmar
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-2.5 hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Guardando...
                      </>
                    ) : (
                      <>
                        {isLastQuestion ? 'Ver resultados' : 'Siguiente'}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {/* Finished */}
          {gameState === 'finished' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: jomorEase }}
              className="py-16 text-center"
            >
              <Trophy className="w-12 h-12 text-[var(--accent)] mx-auto mb-6" />
              <h2 className="text-2xl font-light text-[var(--content-primary)] mb-2">Quiz completado!</h2>
              <p className="text-[var(--content-muted)] font-light mb-10">{getScoreMessage()}</p>

              {/* Score Grid */}
              <div className="grid grid-cols-3 divide-x divide-[var(--border-subtle)] mb-10">
                <div className="py-6">
                  <p className="text-3xl font-extralight text-[var(--feedback-success)]">{score.correct}</p>
                  <p className="text-[10px] text-[var(--content-muted)] uppercase tracking-wider font-light mt-1">Correctas</p>
                </div>
                <div className="py-6">
                  <p className="text-3xl font-extralight text-[var(--feedback-error)]">{score.incorrect}</p>
                  <p className="text-[10px] text-[var(--content-muted)] uppercase tracking-wider font-light mt-1">Incorrectas</p>
                </div>
                <div className="py-6">
                  <p className="text-3xl font-extralight text-[var(--accent)]">
                    {Math.round((score.correct / questions.length) * 100)}%
                  </p>
                  <p className="text-[10px] text-[var(--content-muted)] uppercase tracking-wider font-light mt-1">Aciertos</p>
                </div>
              </div>

              {/* XP */}
              {session && xpEarned > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                  className="py-4 border-y border-[var(--accent)]/20 mb-10"
                >
                  <p className="text-[var(--accent)] font-light text-lg flex items-center justify-center gap-2">
                    <Zap className="w-5 h-5" />+{xpEarned} XP ganados
                  </p>
                </motion.div>
              )}

              {!session && (
                <p className="text-[var(--content-muted)] text-sm font-light mb-10">
                  <Link href="/auth/login" className="text-[var(--accent)] hover:underline">
                    Inicia sesion
                  </Link>{' '}
                  para guardar tu progreso
                </p>
              )}

              {/* Actions */}
              <div className="flex justify-center gap-4">
                <button
                  onClick={startQuiz}
                  className="inline-flex items-center gap-2 text-sm font-light text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-6 py-3 hover:bg-white hover:text-[var(--content-inverse)] transition-all duration-500"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Intentar de nuevo
                </button>
                <Link
                  href={`/doforlove/${branchId}`}
                  className="inline-flex items-center gap-2 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-3 hover:opacity-90 transition-opacity"
                >
                  Volver al roadmap
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  )
}
