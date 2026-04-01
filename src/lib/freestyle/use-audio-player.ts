'use client'

import { useState, useCallback, useEffect } from 'react'
import { getAudioEngine, destroyAudioEngine } from './audio-engine'

interface UseAudioPlayerReturn {
  isLoading: boolean
  isPlaying: boolean
  volume: number
  load: (url: string) => Promise<void>
  play: () => void
  pause: () => void
  resume: () => void
  stop: () => void
  fadeTo: (vol: number, duration?: number) => void
  setVolume: (vol: number) => void
  preview: (url: string, onEnded?: () => void) => void
  clearPreviewTimer: () => void
}

export function useAudioPlayer(): UseAudioPlayerReturn {
  const [isLoading, setIsLoading] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolumeState] = useState(0.8)

  useEffect(() => {
    return () => {
      destroyAudioEngine()
    }
  }, [])

  const load = useCallback(async (url: string) => {
    const engine = getAudioEngine()
    setIsLoading(true)
    try {
      await engine.load(url)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const play = useCallback(() => {
    getAudioEngine().play()
    setIsPlaying(true)
  }, [])

  const pause = useCallback(() => {
    getAudioEngine().pause()
    setIsPlaying(false)
  }, [])

  const resume = useCallback(() => {
    getAudioEngine().resume()
    setIsPlaying(true)
  }, [])

  const stop = useCallback(() => {
    getAudioEngine().destroy()
    setIsPlaying(false)
  }, [])

  const fadeTo = useCallback((vol: number, duration?: number) => {
    getAudioEngine().fadeTo(vol, duration)
  }, [])

  const setVolume = useCallback((vol: number) => {
    getAudioEngine().setVolume(vol)
    setVolumeState(vol)
  }, [])

  const preview = useCallback((url: string, onEnded?: () => void) => {
    const engine = getAudioEngine()
    setIsLoading(true)

    engine.preview(url, () => {
      // Auto-stop after 15s: update React state
      setIsPlaying(false)
      onEnded?.()
    }).then(() => {
      setIsLoading(false)
      setIsPlaying(true)
    }).catch(() => {
      setIsLoading(false)
      setIsPlaying(false)
    })
  }, [])

  const clearPreviewTimer = useCallback(() => {
    getAudioEngine().clearPreviewTimer()
  }, [])

  return {
    isLoading, isPlaying, volume,
    load, play, pause, resume, stop,
    fadeTo, setVolume, preview, clearPreviewTimer,
  }
}
