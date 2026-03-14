'use client'

import { useRef, useCallback, useEffect, useState } from 'react'

interface UseWorkerTimerReturn {
  timeRemaining: number
  isRunning: boolean
  start: (duration: number) => void
  pause: () => void
  resume: () => void
  stop: () => void
}

export function useWorkerTimer(onDone?: () => void): UseWorkerTimerReturn {
  const workerRef = useRef<Worker | null>(null)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const onDoneRef = useRef(onDone)

  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    workerRef.current = new Worker(
      new URL('./timer-worker.ts', import.meta.url)
    )

    workerRef.current.onmessage = (e: MessageEvent) => {
      const { type, remaining } = e.data

      switch (type) {
        case 'tick':
          setTimeRemaining(remaining)
          break
        case 'done':
          setTimeRemaining(0)
          setIsRunning(false)
          onDoneRef.current?.()
          break
        case 'paused':
          setTimeRemaining(remaining)
          setIsRunning(false)
          break
        case 'stopped':
          setTimeRemaining(0)
          setIsRunning(false)
          break
      }
    }

    return () => {
      workerRef.current?.terminate()
      workerRef.current = null
    }
  }, [])

  const start = useCallback((duration: number) => {
    setTimeRemaining(duration)
    setIsRunning(true)
    workerRef.current?.postMessage({ type: 'start', duration, interval: 100 })
  }, [])

  const pause = useCallback(() => {
    workerRef.current?.postMessage({ type: 'pause' })
  }, [])

  const resume = useCallback(() => {
    setIsRunning(true)
    workerRef.current?.postMessage({ type: 'resume' })
  }, [])

  const stop = useCallback(() => {
    workerRef.current?.postMessage({ type: 'stop' })
  }, [])

  return { timeRemaining, isRunning, start, pause, resume, stop }
}
