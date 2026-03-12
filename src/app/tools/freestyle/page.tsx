'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play,
  Pause,
  SkipForward,
  Shuffle,
  InstagramLogo,
  SoundcloudLogo,
  Envelope,
  Timer,
  MusicNote,
  Microphone,
  Lightning,
  ArrowLeft,
  CheckCircle,
} from '@phosphor-icons/react'
import Link from 'next/link'
import { jomorEase } from '@/lib/motion'
import { FREESTYLE_BEATS, FREESTYLE_WORDS, getRandomFreestyleWords } from '@/data/beats'
import type { Beat } from '@/types'

// ────────────────────────────────────────────────────
// CONSTANTS
// ────────────────────────────────────────────────────

const STYLE_COLORS: Record<string, string> = {
  'boom-bap':   'text-amber-400',
  'trap':       'text-cyan-400',
  'lo-fi':      'text-violet-400',
  'jazz-rap':   'text-green-400',
  'conscious':  'text-orange-400',
  'cloud-rap':  'text-pink-400',
  'drill':      'text-red-400',
}

const STYLE_LABELS: Record<string, string> = {
  'boom-bap':   'Boom Bap',
  'trap':       'Trap',
  'lo-fi':      'Lo-Fi',
  'jazz-rap':   'Jazz Rap',
  'conscious':  'Conscious',
  'cloud-rap':  'Cloud Rap',
  'drill':      'Drill',
}

const DIFFICULTY_COLORS = {
  easy:   'text-green-400 bg-green-400/10',
  medium: 'text-amber-400 bg-amber-400/10',
  hard:   'text-red-400 bg-red-400/10',
}

// ────────────────────────────────────────────────────
// BEAT PLAYER HOOK
// ────────────────────────────────────────────────────

function useAudioPlayer(audioUrl: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState(false)

  useEffect(() => {
    const audio = new Audio(audioUrl)
    audio.loop = true
    audioRef.current = audio

    const onLoaded = () => { setDuration(audio.duration); setError(false) }
    const onTime = () => setCurrentTime(audio.currentTime)
    const onError = () => setError(true)

    audio.addEventListener('loadedmetadata', onLoaded)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('error', onError)

    return () => {
      audio.pause()
      audio.removeEventListener('loadedmetadata', onLoaded)
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('error', onError)
    }
  }, [audioUrl])

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play().catch(() => setError(true))
      setIsPlaying(true)
    }
  }, [isPlaying])

  const seek = useCallback((pct: number) => {
    const audio = audioRef.current
    if (!audio || !duration) return
    audio.currentTime = pct * duration
  }, [duration])

  const stop = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.pause()
    audio.currentTime = 0
    setIsPlaying(false)
    setCurrentTime(0)
  }, [])

  return { isPlaying, currentTime, duration, error, toggle, seek, stop }
}

// ────────────────────────────────────────────────────
// WORD FLASH
// ────────────────────────────────────────────────────

function WordFlash({ words, onShuffle }: {
  words: ReturnType<typeof getRandomFreestyleWords>
  onShuffle: () => void
}) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [isFlashing, setIsFlashing] = useState(false)

  const cycleWord = useCallback(() => {
    setIsFlashing(true)
    setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % words.length)
      setIsFlashing(false)
    }, 150)
  }, [words.length])

  // Auto-cycle every 8 seconds when not manually cycling
  useEffect(() => {
    const id = setInterval(cycleWord, 8000)
    return () => clearInterval(id)
  }, [cycleWord])

  const current = words[activeIdx]

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Main word */}
      <motion.button
        onClick={cycleWord}
        className="relative group cursor-pointer"
        whileTap={{ scale: 0.97 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.word + activeIdx}
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
            transition={{ duration: 0.3, ease: jomorEase }}
            className="text-center"
          >
            <p className="text-[clamp(2.5rem,6vw,5rem)] font-extralight text-[var(--content-primary)] leading-none tracking-tight">
              {current.word}
            </p>
          </motion.div>
        </AnimatePresence>
        <p className="text-xs text-[var(--content-tertiary)] mt-2 group-hover:text-[var(--content-secondary)] transition-colors">
          Click para siguiente palabra
        </p>
      </motion.button>

      {/* Metadata */}
      <div className="flex items-center gap-3">
        <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-light ${DIFFICULTY_COLORS[current.difficulty]}`}>
          {current.difficulty}
        </span>
        <span className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-wider">
          {current.category}
        </span>
      </div>

      {/* Word dots */}
      <div className="flex items-center gap-2">
        {words.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIdx(i)}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              i === activeIdx ? 'bg-[var(--accent)] w-4' : 'bg-[var(--surface-elevated)]'
            }`}
          />
        ))}
      </div>

      {/* All words */}
      <div className="flex flex-wrap justify-center gap-2 max-w-sm">
        {words.map((w, i) => (
          <button
            key={w.word + i}
            onClick={() => setActiveIdx(i)}
            className={`text-xs px-3 py-1 rounded-full transition-all duration-300 ${
              i === activeIdx
                ? 'bg-[var(--accent)] text-[var(--content-inverse)]'
                : 'bg-[var(--surface-overlay)] text-[var(--content-secondary)] hover:bg-[var(--surface-elevated)]'
            }`}
          >
            {w.word}
          </button>
        ))}
      </div>

      {/* Shuffle button */}
      <button
        onClick={onShuffle}
        className="flex items-center gap-2 text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors uppercase tracking-widest"
      >
        <Shuffle size={14} />
        Nuevas palabras
      </button>
    </div>
  )
}

// ────────────────────────────────────────────────────
// BEAT CARD (sidebar)
// ────────────────────────────────────────────────────

function BeatListItem({ beat, isActive, onClick }: {
  beat: Beat
  isActive: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-300 ${
        isActive
          ? 'bg-[var(--accent)]/10 border border-[var(--accent)]/30'
          : 'hover:bg-[var(--surface-overlay)] border border-transparent'
      }`}
    >
      {/* Mini cover */}
      <div className={`w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center ${
        isActive ? 'bg-[var(--accent)]/20' : 'bg-[var(--surface-overlay)]'
      }`}>
        <MusicNote size={16} className={isActive ? 'text-[var(--accent)]' : 'text-[var(--content-secondary)]'} />
      </div>

      <div className="flex-1 min-w-0">
        <p className={`text-sm font-light truncate ${isActive ? 'text-[var(--accent)]' : 'text-[var(--content-primary)]'}`}>
          {beat.title}
        </p>
        <p className="text-[10px] text-[var(--content-secondary)] truncate">
          {beat.producer.name} · {beat.bpm} BPM
        </p>
      </div>

      <span className={`text-[9px] uppercase tracking-wider ${STYLE_COLORS[beat.style]}`}>
        {STYLE_LABELS[beat.style]}
      </span>
    </button>
  )
}

// ────────────────────────────────────────────────────
// PROGRESS BAR
// ────────────────────────────────────────────────────

function ProgressBar({ currentTime, duration, onSeek }: {
  currentTime: number
  duration: number
  onSeek: (pct: number) => void
}) {
  const barRef = useRef<HTMLDivElement>(null)
  const pct = duration > 0 ? (currentTime / duration) * 100 : 0

  const handleClick = (e: React.MouseEvent) => {
    const bar = barRef.current
    if (!bar) return
    const rect = bar.getBoundingClientRect()
    onSeek((e.clientX - rect.left) / rect.width)
  }

  const fmt = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <div className="w-full">
      <div
        ref={barRef}
        onClick={handleClick}
        className="h-1.5 bg-[var(--surface-overlay)] rounded-full cursor-pointer group relative overflow-hidden"
      >
        <div
          className="h-full bg-[var(--accent)] rounded-full transition-none"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-[10px] text-[var(--content-tertiary)] mt-1.5 font-mono">
        <span>{fmt(currentTime)}</span>
        <span>{duration > 0 ? fmt(duration) : '—'}</span>
      </div>
    </div>
  )
}

// ────────────────────────────────────────────────────
// TIMER
// ────────────────────────────────────────────────────

function RoundTimer({ duration, onEnd }: { duration: number; onEnd: () => void }) {
  const [left, setLeft] = useState(duration)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    if (left <= 0) {
      onEnd()
      // Use microtask to avoid synchronous setState in effect
      queueMicrotask(() => setRunning(false))
      return
    }
    const id = setTimeout(() => setLeft((p) => p - 1), 1000)
    return () => clearTimeout(id)
  }, [running, left, onEnd])

  const reset = () => { setLeft(duration); setRunning(false) }
  const pct = ((duration - left) / duration) * 100

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-20 h-20">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15" fill="none" stroke="#27272a" strokeWidth="2" />
          <circle
            cx="18" cy="18" r="15" fill="none"
            stroke={left <= 10 ? '#ef4444' : 'var(--accent)'}
            strokeWidth="2"
            strokeDasharray={`${94.2 * (1 - pct / 100)} 94.2`}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-xl font-mono font-light ${left <= 10 ? 'text-red-400' : 'text-[var(--content-primary)]'}`}>
            {left}
          </span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setRunning((p) => !p)}
          className="text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors uppercase tracking-wider"
        >
          {running ? 'Pausar' : left === duration ? 'Iniciar' : 'Reanudar'}
        </button>
        {left !== duration && (
          <button onClick={reset} className="text-xs text-[var(--content-tertiary)] hover:text-[var(--content-secondary)] transition-colors">
            Reset
          </button>
        )}
      </div>
    </div>
  )
}

// ────────────────────────────────────────────────────
// PAGE
// ────────────────────────────────────────────────────

export default function FreestyleTrainerPage() {
  const { data: session } = useSession()
  const [activeBeat, setActiveBeat] = useState<Beat>(FREESTYLE_BEATS[0])
  const [words, setWords] = useState(() => getRandomFreestyleWords(5))
  const [showProducer, setShowProducer] = useState(false)
  const [timerDuration, setTimerDuration] = useState(60)
  const [sessionCount, setSessionCount] = useState<number | null>(null)
  const [lastSaved, setLastSaved] = useState(false)

  const { isPlaying, currentTime, duration, error, toggle, seek, stop } = useAudioPlayer(activeBeat.audioUrl)

  // Load session count on mount
  useEffect(() => {
    if (!session) return
    fetch('/api/tools/freestyle')
      .then(r => r.json())
      .then(data => setSessionCount(data.count ?? 0))
      .catch(() => {})
  }, [session])

  const handleTimerEnd = useCallback(async () => {
    if (!session) return
    try {
      await fetch('/api/tools/freestyle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          beatId: activeBeat.id,
          durationSec: timerDuration,
          wordsUsed: words.map(w => w.word),
        }),
      })
      setSessionCount(prev => (prev ?? 0) + 1)
      setLastSaved(true)
      setTimeout(() => setLastSaved(false), 3000)
    } catch {}
  }, [session, activeBeat.id, timerDuration, words])

  const handleBeatChange = (beat: Beat) => {
    stop()
    setActiveBeat(beat)
    setShowProducer(false)
  }

  const handleNextBeat = () => {
    const idx = FREESTYLE_BEATS.findIndex((b) => b.id === activeBeat.id)
    const next = FREESTYLE_BEATS[(idx + 1) % FREESTYLE_BEATS.length]
    handleBeatChange(next)
  }

  const handleShuffleWords = () => {
    setWords(getRandomFreestyleWords(5))
  }

  return (
    <div className="min-h-screen bg-[var(--surface-base)] flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)]">
        <Link
          href="/tools"
          className="flex items-center gap-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors text-sm"
        >
          <ArrowLeft size={16} />
          Set Skills
        </Link>
        <div className="text-center">
          <p className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-widest">Entrenamiento</p>
          <h1 className="text-base font-light text-[var(--content-primary)]">
            Freestyle <span className="italic text-[var(--accent)]">Trainer</span>
          </h1>
        </div>
        <div className="flex items-center gap-3 min-w-16 justify-end">
          {lastSaved && (
            <span className="flex items-center gap-1 text-[10px] text-emerald-400">
              <CheckCircle size={12} />
              Guardado
            </span>
          )}
          {session && sessionCount !== null && (
            <span className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-widest">
              {sessionCount} sesiones
            </span>
          )}
        </div>
      </header>

      {/* Main layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">

        {/* ── Left: Beat list ── */}
        <aside className="lg:w-64 xl:w-72 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] overflow-y-auto">
          <div className="p-4">
            <p className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-widest mb-3 flex items-center gap-2">
              <MusicNote size={12} />
              Beats ({FREESTYLE_BEATS.length})
            </p>
            <div className="space-y-1">
              {FREESTYLE_BEATS.map((beat) => (
                <BeatListItem
                  key={beat.id}
                  beat={beat}
                  isActive={beat.id === activeBeat.id}
                  onClick={() => handleBeatChange(beat)}
                />
              ))}
            </div>
          </div>
        </aside>

        {/* ── Center: Words + Player ── */}
        <main className="flex-1 flex flex-col items-center justify-between p-8 gap-8 min-h-0">
          {/* Word flash */}
          <div className="flex-1 flex items-center justify-center w-full">
            <WordFlash words={words} onShuffle={handleShuffleWords} />
          </div>

          {/* Beat player */}
          <div className="w-full max-w-md space-y-4">
            {/* Beat info */}
            <div className="text-center">
              <p className="text-[var(--content-primary)] font-light text-lg">{activeBeat.title}</p>
              <p className="text-[var(--content-secondary)] text-sm">
                {activeBeat.producer.name}
                {activeBeat.key && ` · ${activeBeat.key}`}
                {' · '}{activeBeat.bpm} BPM
              </p>
            </div>

            {/* Error state */}
            {error && (
              <div className="text-center text-xs text-[var(--content-tertiary)] py-2 px-4 bg-[var(--surface-raised)] rounded-lg">
                Audio no disponible — el beat existe pero el archivo no está cargado todavía.
              </div>
            )}

            {/* Progress */}
            <ProgressBar currentTime={currentTime} duration={duration} onSeek={seek} />

            {/* Controls */}
            <div className="flex items-center justify-center gap-6">
              <button
                onClick={handleShuffleWords}
                className="p-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
                title="Nuevas palabras"
              >
                <Shuffle size={20} />
              </button>

              <button
                onClick={toggle}
                className="w-14 h-14 rounded-full bg-[var(--accent)] text-[var(--content-inverse)] flex items-center justify-center hover:opacity-90 transition-opacity shadow-lg shadow-[var(--accent)]/20"
              >
                {isPlaying ? <Pause size={24} weight="fill" /> : <Play size={24} weight="fill" />}
              </button>

              <button
                onClick={handleNextBeat}
                className="p-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
                title="Siguiente beat"
              >
                <SkipForward size={20} weight="fill" />
              </button>
            </div>

            {/* Beat price / exclusive */}
            {activeBeat.price && (
              <div className="flex items-center justify-center gap-2">
                <span className="text-xs text-[var(--content-tertiary)]">
                  {activeBeat.isExclusive ? '🔒 Exclusivo' : 'Lease'}
                </span>
                <span className="text-xs font-mono text-[var(--content-secondary)]">
                  USD ${activeBeat.price}
                </span>
                <button
                  onClick={() => setShowProducer(true)}
                  className="text-xs text-[var(--accent)] hover:opacity-80 transition-opacity underline underline-offset-2"
                >
                  Contactar productor
                </button>
              </div>
            )}
          </div>
        </main>

        {/* ── Right: Timer + Producer ── */}
        <aside className="lg:w-64 xl:w-72 border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] p-6 flex flex-col gap-8">
          {/* Timer */}
          <div>
            <p className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-widest mb-4 flex items-center gap-2">
              <Timer size={12} />
              Ronda
            </p>
            <div className="flex items-center justify-center">
              <RoundTimer
                duration={timerDuration}
                onEnd={handleTimerEnd}
              />
            </div>
            <div className="flex justify-center gap-2 mt-4">
              {[30, 60, 90].map((d) => (
                <button
                  key={d}
                  onClick={() => setTimerDuration(d)}
                  className={`text-xs px-3 py-1 rounded-full transition-all duration-200 ${
                    timerDuration === d
                      ? 'bg-[var(--accent)] text-[var(--content-inverse)]'
                      : 'bg-[var(--surface-overlay)] text-[var(--content-secondary)] hover:bg-[var(--surface-elevated)]'
                  }`}
                >
                  {d}s
                </button>
              ))}
            </div>
          </div>

          {/* Producer info */}
          <div>
            <p className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-widest mb-4 flex items-center gap-2">
              <Microphone size={12} />
              Productor
            </p>
            <div className="bg-[var(--surface-raised)] rounded-2xl p-4">
              <p className="text-sm font-light text-[var(--content-primary)] mb-0.5">{activeBeat.producer.name}</p>
              {activeBeat.producer.city && (
                <p className="text-xs text-[var(--content-secondary)] mb-3">
                  {activeBeat.producer.city}, {activeBeat.producer.country}
                </p>
              )}
              {activeBeat.producer.bio && (
                <p className="text-xs text-[var(--content-secondary)] font-light leading-relaxed mb-4">
                  {activeBeat.producer.bio}
                </p>
              )}
              <div className="flex items-center gap-3">
                {activeBeat.producer.instagram && (
                  <a
                    href={`https://instagram.com/${activeBeat.producer.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--content-tertiary)] hover:text-pink-400 transition-colors"
                  >
                    <InstagramLogo size={16} />
                  </a>
                )}
                {activeBeat.producer.soundcloud && (
                  <a
                    href={`https://soundcloud.com/${activeBeat.producer.soundcloud}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--content-tertiary)] hover:text-orange-400 transition-colors"
                  >
                    <SoundcloudLogo size={16} />
                  </a>
                )}
                {activeBeat.producer.email && (
                  <a
                    href={`mailto:${activeBeat.producer.email}`}
                    className="text-[var(--content-tertiary)] hover:text-[var(--content-primary)] transition-colors"
                  >
                    <Envelope size={16} />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* How to use */}
          <div className="mt-auto">
            <p className="text-[10px] text-[var(--content-muted)] uppercase tracking-widest mb-3 flex items-center gap-2">
              <Lightning size={12} />
              Cómo usar
            </p>
            <ul className="space-y-2 text-xs text-[var(--content-tertiary)] font-light">
              <li>1. Elegí un beat de la lista</li>
              <li>2. Presioná play y arrancá</li>
              <li>3. Usá las palabras como inspiración</li>
              <li>4. Click en la palabra para cambiarla</li>
              <li>5. Shuffle para nuevas palabras</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
