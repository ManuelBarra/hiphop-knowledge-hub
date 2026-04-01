'use client'

import { useCallback, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useFreestyleStore } from '@/stores/freestyle-store'
import { useWorkerTimer } from '@/lib/freestyle/use-worker-timer'
import { useAudioPlayer } from '@/lib/freestyle/use-audio-player'
import { FREESTYLE_BEATS } from '@/data/beats'
import type { Beat } from '@/types'

import { FreestyleHeader } from '@/components/freestyle/FreestyleHeader'
import { SessionConfig } from '@/components/freestyle/SessionConfig'
import { CoinToss } from '@/components/freestyle/CoinToss'
import { Countdown } from '@/components/freestyle/Countdown'
import { ActiveRound } from '@/components/freestyle/ActiveRound'
import { BetweenRounds } from '@/components/freestyle/BetweenRounds'
import { SessionResults } from '@/components/freestyle/SessionResults'
import { MobileControls } from '@/components/freestyle/MobileControls'

// ─────────────────────────────────────────────────
// PAGE ORCHESTRATOR
// ─────────────────────────────────────────────────

export default function FreestyleTrainerPage() {
  const status = useFreestyleStore((s) => s.status)
  const mode = useFreestyleStore((s) => s.mode)
  const beatId = useFreestyleStore((s) => s.beatId)
  const getCurrentRound = useFreestyleStore((s) => s.getCurrentRound)
  const startCountdown = useFreestyleStore((s) => s.startCountdown)
  const startPlaying = useFreestyleStore((s) => s.startPlaying)
  const pause = useFreestyleStore((s) => s.pause)
  const resume = useFreestyleStore((s) => s.resume)
  const nextRound = useFreestyleStore((s) => s.nextRound)
  const finishSession = useFreestyleStore((s) => s.finishSession)
  const reset = useFreestyleStore((s) => s.reset)
  const volume = useFreestyleStore((s) => s.volume)

  const currentRound = getCurrentRound()

  // Audio engine
  const audio = useAudioPlayer()
  const previewingBeatIdRef = useRef<string | null>(null)

  // Timer — fires nextRound (or finish) when time runs out
  const handleTimerDone = useCallback(() => {
    nextRound()
  }, [nextRound])

  const timer = useWorkerTimer(handleTimerDone)

  // ── Beat audio management ──

  // Start beat from user gesture → load + play at vol 0 → fade in when playing starts
  const startBeatFromGesture = useCallback(async () => {
    if (!beatId) return
    const beat = FREESTYLE_BEATS.find((b) => b.id === beatId)
    if (!beat) return
    try {
      audio.clearPreviewTimer() // kill any leftover preview fadeout
      await audio.load(beat.audioUrl)
      audio.setVolume(0)  // silent — will fade in after countdown
      audio.play()        // called from user click → browser allows it
    } catch (err) {
      console.error('[Freestyle] Beat load failed:', err)
    }
  }, [beatId, audio])

  // When playing starts, fade beat volume up + start round timer
  useEffect(() => {
    if (status === 'playing' && currentRound) {
      timer.start(currentRound.durationSeconds)
      audio.fadeTo(volume, 800) // fade from 0 (or current) to target volume
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status === 'playing' && currentRound?.type])

  // Pause/resume sync audio + timer
  useEffect(() => {
    if (status === 'paused') {
      timer.pause()
      audio.pause()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status === 'paused'])

  // ── Session controls ──

  // Stop any playing preview
  const handleStopPreview = useCallback(() => {
    if (previewingBeatIdRef.current) {
      audio.stop()
      previewingBeatIdRef.current = null
    }
  }, [audio])

  const handleStart = useCallback(() => {
    // Stop any active preview before starting session
    handleStopPreview()
    // Start beat from user gesture to unlock AudioContext
    startBeatFromGesture()
    startCountdown()
  }, [handleStopPreview, startBeatFromGesture, startCountdown])

  const handleCountdownComplete = useCallback(() => {
    startPlaying()
  }, [startPlaying])

  const handlePause = useCallback(() => {
    pause()
  }, [pause])

  const handleResume = useCallback(() => {
    resume()
    timer.resume()
    if (beatId) audio.resume()
  }, [resume, timer, beatId, audio])

  const handleNextRound = useCallback(() => {
    timer.stop()
    audio.fadeTo(0, 300) // fade down between rounds, will fade up in next
    nextRound()
  }, [timer, audio, nextRound])

  const handleExit = useCallback(() => {
    timer.stop()
    audio.stop()
    finishSession()
  }, [timer, audio, finishSession])

  const handleBetweenRoundsContinue = useCallback(() => {
    startCountdown()
  }, [startCountdown])

  const handleNewSession = useCallback(() => {
    timer.stop()
    audio.stop()
    previewingBeatIdRef.current = null
    reset()
  }, [timer, audio, reset])

  const handleReplay = useCallback(() => {
    timer.stop()
    audio.stop()
    previewingBeatIdRef.current = null
    // Keep same config, restart — preload beat again (user gesture)
    startBeatFromGesture()
    startCountdown()
  }, [timer, audio, startBeatFromGesture, startCountdown])

  // Beat preview for config screen — toggle: tap again to stop
  const handlePreview = useCallback((beat: Beat) => {
    if (previewingBeatIdRef.current === beat.id && audio.isPlaying) {
      handleStopPreview()
      return
    }
    previewingBeatIdRef.current = beat.id
    audio.preview(beat.audioUrl, () => {
      // Preview auto-stopped after 15s — clear the ref
      previewingBeatIdRef.current = null
    })
  }, [audio, handleStopPreview])

  // ── Keyboard shortcuts ──

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      if (e.code === 'Space' && (status === 'playing' || status === 'paused')) {
        e.preventDefault()
        status === 'paused' ? handleResume() : handlePause()
      }

      if (e.code === 'Escape' && status === 'playing') {
        handleExit()
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [status, handlePause, handleResume, handleExit])

  // ── Render ──

  const isActive = status === 'playing' || status === 'paused' || status === 'between-rounds'

  return (
    <div className="min-h-screen bg-[var(--surface-base)] flex flex-col">
      <FreestyleHeader
        timeRemaining={timer.timeRemaining}
        isTimerRunning={timer.isRunning}
        onPause={handlePause}
        onResume={handleResume}
        onExit={handleExit}
      />

      <main className="flex-1 relative max-w-4xl w-full mx-auto px-4 sm:px-6 py-8">
        <AnimatePresence mode="wait">
          {/* Config */}
          {(status === 'idle' || status === 'configuring') && (
            <motion.div
              key="config"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <SessionConfig
                onStart={handleStart}
                previewingBeatId={audio.isPlaying ? previewingBeatIdRef.current : null}
                isPreviewLoading={audio.isLoading}
                onPreview={handlePreview}
                onStopPreview={handleStopPreview}
              />
            </motion.div>
          )}

          {/* Countdown */}
          {status === 'countdown' && (
            <motion.div
              key="countdown"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Countdown onComplete={handleCountdownComplete} />
            </motion.div>
          )}

          {/* Active round */}
          {(status === 'playing' || status === 'paused') && (
            <motion.div
              key="active"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ActiveRound
                timeRemaining={timer.timeRemaining}
                totalDuration={currentRound?.durationSeconds ?? 60}
              />
            </motion.div>
          )}

          {/* Between rounds */}
          {status === 'between-rounds' && (
            <motion.div
              key="between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <BetweenRounds onContinue={handleBetweenRoundsContinue} />
            </motion.div>
          )}

          {/* Results */}
          {status === 'finished' && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <SessionResults
                onNewSession={handleNewSession}
                onReplay={handleReplay}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Mobile controls */}
      {isActive && (
        <MobileControls
          isTimerRunning={timer.isRunning}
          onPause={handlePause}
          onResume={handleResume}
          onNextRound={handleNextRound}
          onStop={handleExit}
        />
      )}
    </div>
  )
}
