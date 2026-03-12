'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import {
  ArrowLeft,
  Play,
  ArrowCounterClockwise,
  Timer,
  Trophy,
  Lightning,
  CheckCircle,
  XCircle,
  SkipForward,
  SpeakerHigh,
  SpeakerSlash,
} from '@phosphor-icons/react'
import { PASAPALABRA_QUESTIONS } from '@/data/hiphop-data'

type LetterStatus = 'pending' | 'correct' | 'incorrect' | 'skipped'

interface LetterState {
  letter: string
  status: LetterStatus
  question: string
  answer: string
  hint?: string
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const INITIAL_TIME = 180 // 3 minutos
const XP_PER_CORRECT = 10
const XP_BONUS_COMPLETE = 50

export default function PasapalabraPage() {
  const { data: session } = useSession()
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'finished'>('idle')
  const [letters, setLetters] = useState<LetterState[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME)
  const [score, setScore] = useState({ correct: 0, incorrect: 0, skipped: 0 })
  const [showHint, setShowHint] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const inputRef = useRef<HTMLInputElement>(null)

  // Calcular XP como valor derivado
  const xpEarned = useMemo(() => {
    if (gameState !== 'finished') return 0
    return score.correct * XP_PER_CORRECT + (score.incorrect === 0 ? XP_BONUS_COMPLETE : 0)
  }, [gameState, score.correct, score.incorrect])

  // Inicializar letras
  const initializeGame = useCallback(() => {
    const letterStates: LetterState[] = ALPHABET.map((letter) => {
      const question = PASAPALABRA_QUESTIONS.find((q) => q.letter === letter)
      return {
        letter,
        status: 'pending' as LetterStatus,
        question: question?.question || `Pregunta para la letra ${letter}`,
        answer: question?.answer.toLowerCase() || '',
        hint: question?.hint,
      }
    })
    setLetters(letterStates)
    setCurrentIndex(0)
    setAnswer('')
    setTimeLeft(INITIAL_TIME)
    setScore({ correct: 0, incorrect: 0, skipped: 0 })
    setShowHint(false)
  }, [])

  // Iniciar juego
  const startGame = () => {
    initializeGame()
    setGameState('playing')
    setTimeout(() => inputRef.current?.focus(), 100)
  }

  // Timer
  useEffect(() => {
    if (gameState !== 'playing') return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameState('finished')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [gameState])

  // Encontrar siguiente letra pendiente
  const findNextPending = useCallback(
    (startIndex: number): number => {
      const pendingStatuses: LetterStatus[] = ['pending', 'skipped']
      let index = startIndex

      for (let i = 0; i < letters.length; i++) {
        index = (startIndex + i) % letters.length
        if (pendingStatuses.includes(letters[index].status)) {
          return index
        }
      }
      return -1 // No quedan pendientes
    },
    [letters]
  )

  // Responder
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!answer.trim() || gameState !== 'playing') return

    const currentLetter = letters[currentIndex]
    const isCorrect =
      answer.toLowerCase().trim() === currentLetter.answer.toLowerCase()

    setLetters((prev) =>
      prev.map((l, i) =>
        i === currentIndex
          ? { ...l, status: isCorrect ? 'correct' : 'incorrect' }
          : l
      )
    )

    setScore((prev) => ({
      ...prev,
      correct: isCorrect ? prev.correct + 1 : prev.correct,
      incorrect: !isCorrect ? prev.incorrect + 1 : prev.incorrect,
    }))

    setAnswer('')
    setShowHint(false)

    // Encontrar siguiente
    const nextIndex = findNextPending((currentIndex + 1) % letters.length)
    if (nextIndex !== -1) {
      setCurrentIndex(nextIndex)
    } else {
      // No quedan letras pendientes, terminar juego
      setGameState('finished')
    }

    setTimeout(() => inputRef.current?.focus(), 50)
  }

  // Pasapalabra (saltar)
  const handleSkip = () => {
    if (gameState !== 'playing') return

    setLetters((prev) =>
      prev.map((l, i) =>
        i === currentIndex && (l.status === 'pending' || l.status === 'skipped')
          ? { ...l, status: 'skipped' }
          : l
      )
    )

    setScore((prev) => ({ ...prev, skipped: prev.skipped + 1 }))
    setAnswer('')
    setShowHint(false)

    const nextIndex = findNextPending((currentIndex + 1) % letters.length)
    if (nextIndex !== -1) {
      setCurrentIndex(nextIndex)
    }

    setTimeout(() => inputRef.current?.focus(), 50)
  }

  // Guardar XP
  const saveXP = async () => {
    if (!session || xpEarned === 0) return

    try {
      await fetch('/api/user/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ branchId: 'knowledge', points: xpEarned }),
      })
    } catch (error) {
      console.error('Error saving XP:', error)
    }
  }

  useEffect(() => {
    if (gameState === 'finished' && xpEarned > 0) {
      saveXP()
    }
  }, [gameState, xpEarned])

  // Formatear tiempo
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Renderizar Rosco
  const renderRosco = () => {
    const radius = 140
    const centerX = 160
    const centerY = 160

    return (
      <svg viewBox="0 0 320 320" className="w-full max-w-[320px] mx-auto">
        {letters.map((letter, index) => {
          const angle = (index * 360) / 26 - 90
          const x = centerX + radius * Math.cos((angle * Math.PI) / 180)
          const y = centerY + radius * Math.sin((angle * Math.PI) / 180)

          // Determinar si esta letra es la actual (basado en índice, no en estado)
          const isCurrent = gameState === 'playing' && index === currentIndex &&
            letter.status !== 'correct' && letter.status !== 'incorrect'

          const colors = {
            pending: 'fill-[var(--content-muted)] stroke-[var(--content-tertiary)]',
            current: 'fill-hiphop-gold stroke-yellow-400',
            correct: 'fill-green-600 stroke-green-400',
            incorrect: 'fill-red-600 stroke-red-400',
            skipped: 'fill-orange-600 stroke-orange-400',
          }

          const displayStatus = isCurrent ? 'current' : letter.status

          return (
            <g key={letter.letter}>
              <motion.circle
                cx={x}
                cy={y}
                r={16}
                className={`${colors[displayStatus]} stroke-2`}
                initial={false}
                animate={{
                  scale: isCurrent ? 1.2 : 1,
                }}
                transition={{ duration: 0.2 }}
              />
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                className={`text-xs font-bold ${
                  isCurrent ? 'fill-[var(--content-inverse)]' : 'fill-[var(--content-primary)]'
                }`}
              >
                {letter.letter}
              </text>
            </g>
          )
        })}

        {/* Centro */}
        <circle cx={centerX} cy={centerY} r={60} className="fill-[var(--surface-raised)]" />
        <text
          x={centerX}
          y={centerY - 15}
          textAnchor="middle"
          className="fill-hiphop-gold text-2xl font-bold"
        >
          {formatTime(timeLeft)}
        </text>
        <text
          x={centerX}
          y={centerY + 15}
          textAnchor="middle"
          className="fill-[var(--content-secondary)] text-xs"
        >
          {score.correct}/{letters.length}
        </text>
      </svg>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/games"
            className="flex items-center gap-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
          >
            <ArrowLeft size={20} />
            Volver a Juegos
          </Link>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
          >
            {soundEnabled ? (
              <SpeakerHigh size={20} />
            ) : (
              <SpeakerSlash size={20} />
            )}
          </button>
        </div>

        {/* Título */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center gradient-text-gold mb-2"
        >
          Pasapalabra Hip Hop
        </motion.h1>
        <p className="text-[var(--content-secondary)] text-center mb-8">
          Demuestra tu conocimiento de la cultura
        </p>

        {/* Estado: Idle */}
        {gameState === 'idle' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="glass rounded-2xl p-8 max-w-md mx-auto mb-8">
              <h2 className="text-xl font-semibold mb-4">Reglas del juego</h2>
              <ul className="text-left text-[var(--content-secondary)] space-y-2 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle size={20} className="text-green-500 shrink-0 mt-0.5" weight="fill" />
                  Responde preguntas de la A a la Z sobre Hip Hop
                </li>
                <li className="flex items-start gap-2">
                  <SkipForward size={20} className="text-orange-500 shrink-0 mt-0.5" />
                  Di &quot;Pasapalabra&quot; para saltar y volver después
                </li>
                <li className="flex items-start gap-2">
                  <Timer size={20} className="text-hiphop-gold shrink-0 mt-0.5" />
                  Tienes 3 minutos para completar el rosco
                </li>
                <li className="flex items-start gap-2">
                  <Lightning size={20} className="text-purple-500 shrink-0 mt-0.5" />
                  Gana {XP_PER_CORRECT} XP por respuesta correcta
                </li>
              </ul>

              <button
                onClick={startGame}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-hiphop-gold to-yellow-600 text-[var(--content-inverse)] font-bold py-4 px-6 rounded-xl hover:opacity-90 transition-opacity"
              >
                <Play size={20} weight="fill" />
                Empezar Juego
              </button>
            </div>

            {/* Preview del Rosco */}
            <div className="opacity-50">{renderRosco()}</div>
          </motion.div>
        )}

        {/* Estado: Playing */}
        {gameState === 'playing' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Rosco */}
            <div className="mb-6">{renderRosco()}</div>

            {/* Pregunta actual */}
            <div className="glass rounded-2xl p-6 max-w-2xl mx-auto">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold text-hiphop-gold">
                  {letters[currentIndex]?.letter}
                </span>
                <div className="flex items-center gap-4 text-sm text-[var(--content-secondary)]">
                  <span className="flex items-center gap-1">
                    <CheckCircle size={16} className="text-green-500" weight="fill" />
                    {score.correct}
                  </span>
                  <span className="flex items-center gap-1">
                    <XCircle size={16} className="text-red-500" weight="fill" />
                    {score.incorrect}
                  </span>
                </div>
              </div>

              <p className="text-lg mb-4">{letters[currentIndex]?.question}</p>

              {/* Hint */}
              {showHint && letters[currentIndex]?.hint && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-hiphop-gold mb-4"
                >
                  Pista: {letters[currentIndex].hint}
                </motion.p>
              )}

              {/* Input */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Tu respuesta..."
                    autoComplete="off"
                    className="flex-1 bg-[var(--surface-raised)] border border-[var(--border-strong)] rounded-xl py-3 px-4 text-[var(--content-primary)] placeholder-zinc-500 focus:outline-none focus:border-hiphop-gold transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-[var(--content-primary)] font-semibold py-3 px-6 rounded-xl transition-colors"
                  >
                    OK
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleSkip}
                    className="flex-1 flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-[var(--content-primary)] font-semibold py-3 px-4 rounded-xl transition-colors"
                  >
                    <SkipForward size={16} />
                    Pasapalabra
                  </button>
                  {letters[currentIndex]?.hint && !showHint && (
                    <button
                      type="button"
                      onClick={() => setShowHint(true)}
                      className="flex items-center justify-center gap-2 bg-[var(--surface-elevated)] hover:bg-[var(--surface-elevated)] text-[var(--content-primary)] font-semibold py-3 px-4 rounded-xl transition-colors"
                    >
                      Pista
                    </button>
                  )}
                </div>
              </form>
            </div>
          </motion.div>
        )}

        {/* Estado: Finished */}
        {gameState === 'finished' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="glass rounded-2xl p-8 max-w-md mx-auto mb-8">
              <Trophy size={64} className="text-hiphop-gold mx-auto mb-4" weight="fill" />
              <h2 className="text-2xl font-bold mb-2">
                {score.incorrect === 0 && score.correct === 26
                  ? '¡ROSCO COMPLETO!'
                  : '¡Juego terminado!'}
              </h2>

              <div className="grid grid-cols-3 gap-4 my-6">
                <div className="bg-green-600/20 rounded-xl p-4">
                  <p className="text-3xl font-bold text-green-500">
                    {score.correct}
                  </p>
                  <p className="text-xs text-[var(--content-secondary)]">Correctas</p>
                </div>
                <div className="bg-red-600/20 rounded-xl p-4">
                  <p className="text-3xl font-bold text-red-500">
                    {score.incorrect}
                  </p>
                  <p className="text-xs text-[var(--content-secondary)]">Incorrectas</p>
                </div>
                <div className="bg-orange-600/20 rounded-xl p-4">
                  <p className="text-3xl font-bold text-orange-500">
                    {26 - score.correct - score.incorrect}
                  </p>
                  <p className="text-xs text-[var(--content-secondary)]">Sin responder</p>
                </div>
              </div>

              {session && xpEarned > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                  className="bg-hiphop-gold/20 rounded-xl p-4 mb-6"
                >
                  <p className="text-hiphop-gold font-bold text-xl">
                    +{xpEarned} XP ganados
                  </p>
                  <p className="text-xs text-[var(--content-secondary)]">
                    Añadidos a tu rama de Conocimiento
                  </p>
                </motion.div>
              )}

              {!session && (
                <p className="text-[var(--content-secondary)] text-sm mb-6">
                  <Link href="/auth/login" className="text-hiphop-gold hover:underline">
                    Inicia sesión
                  </Link>{' '}
                  para guardar tu progreso
                </p>
              )}

              <div className="flex gap-3">
                <button
                  onClick={startGame}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-hiphop-gold to-yellow-600 text-[var(--content-inverse)] font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-opacity"
                >
                  <ArrowCounterClockwise size={16} />
                  Jugar de nuevo
                </button>
                <Link
                  href="/games"
                  className="flex items-center justify-center gap-2 bg-[var(--surface-elevated)] hover:bg-[var(--surface-elevated)] text-[var(--content-primary)] font-semibold py-3 px-4 rounded-xl transition-colors"
                >
                  Volver
                </Link>
              </div>
            </div>

            {/* Rosco final */}
            <div className="opacity-75">{renderRosco()}</div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
