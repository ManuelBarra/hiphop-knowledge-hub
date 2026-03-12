'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowLeft,
  Beer,
  RotateCcw,
  Users,
  AlertTriangle,
  Settings,
  X,
  Flame,
  Sparkles,
  Trophy
} from 'lucide-react'
import { DRINKING_GAME_CARDS, DrinkingGameCard } from '@/data/hiphop-data'

type CardType = DrinkingGameCard['type']
type Intensity = 'light' | 'normal' | 'heavy'

const cardTypeStyles: Record<CardType, { bg: string; label: string; icon: string }> = {
  question: {
    bg: 'from-blue-600 to-blue-800',
    label: 'Pregunta',
    icon: '🤔',
  },
  challenge: {
    bg: 'from-red-600 to-red-800',
    label: 'Reto',
    icon: '🔥',
  },
  rule: {
    bg: 'from-purple-600 to-purple-800',
    label: 'Regla',
    icon: '📜',
  },
  everyone: {
    bg: 'from-green-600 to-green-800',
    label: 'Todos',
    icon: '🍻',
  },
}

const intensityConfig: Record<Intensity, { label: string; multiplier: number; description: string }> = {
  light: { label: 'Suave', multiplier: 0.5, description: 'Mitad de tragos' },
  normal: { label: 'Normal', multiplier: 1, description: 'Tragos estandar' },
  heavy: { label: 'Intenso', multiplier: 2, description: 'Doble de tragos' },
}

interface GameStats {
  cardsPlayed: number
  totalDrinks: number
  byType: Record<CardType, number>
}

export default function DrinkingGamePage() {
  const [currentCardIndex, setCurrentCardIndex] = useState<number | null>(null)
  const [usedCards, setUsedCards] = useState<number[]>([])
  const [gameStarted, setGameStarted] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  // Game configuration
  const [enabledTypes, setEnabledTypes] = useState<Record<CardType, boolean>>({
    question: true,
    challenge: true,
    rule: true,
    everyone: true,
  })
  const [intensity, setIntensity] = useState<Intensity>('normal')

  // Game statistics
  const [stats, setStats] = useState<GameStats>({
    cardsPlayed: 0,
    totalDrinks: 0,
    byType: { question: 0, challenge: 0, rule: 0, everyone: 0 },
  })

  const filteredCards = DRINKING_GAME_CARDS.filter(card => enabledTypes[card.type])

  const getRandomCard = useCallback(() => {
    const availableCards = filteredCards.filter(
      (card) => !usedCards.includes(card.id)
    )

    let selectedCard: DrinkingGameCard
    let cardIndex: number

    if (availableCards.length === 0) {
      // Reset if all cards used
      setUsedCards([])
      const randomIndex = Math.floor(Math.random() * filteredCards.length)
      selectedCard = filteredCards[randomIndex]
      cardIndex = DRINKING_GAME_CARDS.findIndex(c => c.id === selectedCard.id)
      setUsedCards([selectedCard.id])
    } else {
      selectedCard = availableCards[Math.floor(Math.random() * availableCards.length)]
      cardIndex = DRINKING_GAME_CARDS.findIndex(c => c.id === selectedCard.id)
      setUsedCards(prev => [...prev, selectedCard.id])
    }

    setCurrentCardIndex(cardIndex)

    // Update stats
    const drinksWithIntensity = Math.ceil(selectedCard.drinks * intensityConfig[intensity].multiplier)
    setStats(prev => ({
      cardsPlayed: prev.cardsPlayed + 1,
      totalDrinks: prev.totalDrinks + drinksWithIntensity,
      byType: {
        ...prev.byType,
        [selectedCard.type]: prev.byType[selectedCard.type] + 1,
      },
    }))
  }, [filteredCards, usedCards, intensity])

  const startGame = () => {
    if (filteredCards.length === 0) {
      alert('Selecciona al menos un tipo de carta')
      return
    }
    setGameStarted(true)
    getRandomCard()
  }

  const resetGame = () => {
    setGameStarted(false)
    setCurrentCardIndex(null)
    setUsedCards([])
    setStats({
      cardsPlayed: 0,
      totalDrinks: 0,
      byType: { question: 0, challenge: 0, rule: 0, everyone: 0 },
    })
  }

  const toggleCardType = (type: CardType) => {
    setEnabledTypes(prev => ({ ...prev, [type]: !prev[type] }))
  }

  const currentCard = currentCardIndex !== null ? DRINKING_GAME_CARDS[currentCardIndex] : null
  const cardStyle = currentCard ? cardTypeStyles[currentCard.type] : null
  const adjustedDrinks = currentCard
    ? Math.ceil(currentCard.drinks * intensityConfig[intensity].multiplier)
    : 0

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/games"
            className="flex items-center gap-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver a Juegos
          </Link>

          <div className="flex items-center gap-3">
            {!gameStarted && (
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="flex items-center gap-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
              >
                <Settings className="w-5 h-5" />
              </button>
            )}
            {gameStarted && (
              <button
                onClick={resetGame}
                className="flex items-center gap-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                Reiniciar
              </button>
            )}
          </div>
        </div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <Beer className="w-16 h-16 text-amber-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold gradient-text-gold mb-2">
            Drinking Game Hip Hop
          </h1>
          <p className="text-[var(--content-secondary)]">Preguntas, retos y reglas para tu crew</p>
        </motion.div>

        {/* Warning */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8 p-4 bg-amber-600/10 border border-amber-600/30 rounded-xl flex items-start gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-amber-500 font-semibold text-sm">
              Bebe con responsabilidad
            </p>
            <p className="text-[var(--content-secondary)] text-sm">
              Este juego es solo para mayores de edad. Conoce tus limites.
            </p>
          </div>
        </motion.div>

        {/* Settings Panel */}
        <AnimatePresence>
          {showSettings && !gameStarted && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 overflow-hidden"
            >
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Configuracion
                  </h3>
                  <button
                    onClick={() => setShowSettings(false)}
                    className="text-[var(--content-secondary)] hover:text-[var(--content-primary)]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Card Types */}
                <div className="mb-6">
                  <p className="text-sm text-[var(--content-secondary)] mb-3">Tipos de carta</p>
                  <div className="grid grid-cols-2 gap-2">
                    {(Object.keys(cardTypeStyles) as CardType[]).map((type) => (
                      <button
                        key={type}
                        onClick={() => toggleCardType(type)}
                        className={`p-3 rounded-lg text-left transition-all ${
                          enabledTypes[type]
                            ? 'bg-[var(--surface-elevated)] border-2 border-amber-500'
                            : 'bg-[var(--surface-overlay)] border-2 border-transparent opacity-50'
                        }`}
                      >
                        <span className="text-xl">{cardTypeStyles[type].icon}</span>
                        <p className="font-medium text-sm mt-1">{cardTypeStyles[type].label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Intensity */}
                <div>
                  <p className="text-sm text-[var(--content-secondary)] mb-3">Intensidad</p>
                  <div className="flex gap-2">
                    {(Object.keys(intensityConfig) as Intensity[]).map((level) => (
                      <button
                        key={level}
                        onClick={() => setIntensity(level)}
                        className={`flex-1 p-3 rounded-lg text-center transition-all ${
                          intensity === level
                            ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-[var(--content-inverse)]'
                            : 'bg-[var(--surface-overlay)] hover:bg-[var(--surface-elevated)]'
                        }`}
                      >
                        <p className="font-semibold text-sm">{intensityConfig[level].label}</p>
                        <p className={`text-xs mt-1 ${intensity === level ? 'text-[var(--content-inverse)]/70' : 'text-[var(--content-secondary)]'}`}>
                          {intensityConfig[level].description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-[var(--border-strong)]">
                  <p className="text-xs text-[var(--content-secondary)] text-center">
                    {filteredCards.length} cartas disponibles
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Game Area */}
        {!gameStarted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-8 text-center"
          >
            <Users className="w-12 h-12 text-[var(--content-secondary)] mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">
              Reune a tu crew
            </h2>
            <p className="text-[var(--content-secondary)] mb-6">
              Sentaos en circulo y preparad las bebidas. Cada turno, un jugador
              saca una carta y todos siguen las instrucciones.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {(Object.entries(cardTypeStyles) as [CardType, typeof cardTypeStyles[CardType]][]).map(([type, style]) => (
                <div
                  key={type}
                  className={`p-3 bg-[var(--surface-overlay)] rounded-lg text-left ${!enabledTypes[type] ? 'opacity-30' : ''}`}
                >
                  <span className="text-2xl">{style.icon}</span>
                  <p className="font-semibold mt-1">{style.label}</p>
                  <p className="text-xs text-[var(--content-secondary)]">
                    {type === 'question' && 'Responde o bebe'}
                    {type === 'challenge' && 'Completa el reto o bebe'}
                    {type === 'rule' && 'Nueva regla del juego'}
                    {type === 'everyone' && 'Todos participan'}
                  </p>
                </div>
              ))}
            </div>

            {/* Intensity indicator */}
            <div className="mb-6 p-3 bg-[var(--surface-overlay)] rounded-lg flex items-center justify-center gap-2">
              <Flame className={`w-4 h-4 ${intensity === 'heavy' ? 'text-red-500' : intensity === 'normal' ? 'text-amber-500' : 'text-green-500'}`} />
              <span className="text-sm text-[var(--content-secondary)]">
                Intensidad: <span className="text-[var(--content-primary)] font-medium">{intensityConfig[intensity].label}</span>
              </span>
            </div>

            <button
              onClick={startGame}
              disabled={filteredCards.length === 0}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-[var(--content-inverse)] font-bold py-4 px-6 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Empezar Juego ({filteredCards.length} cartas)
            </button>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {/* Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-3 gap-3"
            >
              <div className="glass rounded-xl p-3 text-center">
                <Sparkles className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                <p className="text-lg font-bold">{stats.cardsPlayed}</p>
                <p className="text-xs text-[var(--content-secondary)]">Cartas</p>
              </div>
              <div className="glass rounded-xl p-3 text-center">
                <Beer className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                <p className="text-lg font-bold">{stats.totalDrinks}</p>
                <p className="text-xs text-[var(--content-secondary)]">Tragos</p>
              </div>
              <div className="glass rounded-xl p-3 text-center">
                <Trophy className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                <p className="text-lg font-bold">{filteredCards.length - usedCards.length}</p>
                <p className="text-xs text-[var(--content-secondary)]">Restantes</p>
              </div>
            </motion.div>

            {/* Current Card */}
            <AnimatePresence mode="wait">
              {currentCard && cardStyle && (
                <motion.div
                  key={currentCard.id}
                  initial={{ opacity: 0, rotateY: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: 90, scale: 0.8 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                  className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${cardStyle.bg} p-8 min-h-[320px] flex flex-col items-center justify-center text-center shadow-2xl`}
                >
                  {/* Decorative elements */}
                  <div className="absolute top-0 left-0 w-full h-full opacity-10">
                    <div className="absolute top-4 left-4 text-6xl">{cardStyle.icon}</div>
                    <div className="absolute bottom-4 right-4 text-6xl rotate-180">{cardStyle.icon}</div>
                  </div>

                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="text-7xl mb-4"
                  >
                    {cardStyle.icon}
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="px-4 py-1.5 bg-[var(--border-strong)] backdrop-blur rounded-full text-sm font-medium mb-4"
                  >
                    {cardStyle.label}
                  </motion.span>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-2xl font-bold mb-4 leading-tight"
                  >
                    {currentCard.text}
                  </motion.p>
                  {adjustedDrinks > 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5, type: 'spring' }}
                      className="flex items-center gap-2 bg-black/20 backdrop-blur px-4 py-2 rounded-full"
                    >
                      <Beer className="w-5 h-5" />
                      <span className="font-bold text-lg">
                        {adjustedDrinks} {adjustedDrinks === 1 ? 'trago' : 'tragos'}
                      </span>
                      {intensity !== 'normal' && (
                        <span className="text-xs opacity-70">
                          ({intensityConfig[intensity].label})
                        </span>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-[var(--content-secondary)]">
                <span>Progreso</span>
                <span>{usedCards.length} / {filteredCards.length}</span>
              </div>
              <div className="h-2 bg-[var(--surface-overlay)] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(usedCards.length / filteredCards.length) * 100}%` }}
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"
                />
              </div>
            </div>

            {/* Next Card Button */}
            <button
              onClick={getRandomCard}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-[var(--content-inverse)] font-bold py-4 px-6 rounded-xl hover:opacity-90 transition-opacity active:scale-[0.98] transform"
            >
              {usedCards.length >= filteredCards.length ? 'Reiniciar Mazo' : 'Siguiente Carta'}
            </button>

            {/* Type breakdown */}
            <div className="flex justify-center gap-4 text-xs text-[var(--content-secondary)]">
              {(Object.entries(stats.byType) as [CardType, number][]).map(([type, count]) => (
                count > 0 && (
                  <span key={type} className="flex items-center gap-1">
                    {cardTypeStyles[type].icon} {count}
                  </span>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
