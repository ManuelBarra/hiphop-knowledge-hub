// Web Worker for precise freestyle timer
// Web Workers are NOT throttled when browser tab is in background

let intervalId: ReturnType<typeof setInterval> | null = null
let remaining = 0
let tickInterval = 100 // ms between ticks

self.onmessage = (e: MessageEvent) => {
  const { type, duration, interval } = e.data

  switch (type) {
    case 'start':
      remaining = duration // seconds
      if (interval) tickInterval = interval
      if (intervalId) clearInterval(intervalId)

      intervalId = setInterval(() => {
        remaining -= tickInterval / 1000
        if (remaining <= 0) {
          remaining = 0
          if (intervalId) clearInterval(intervalId)
          intervalId = null
          self.postMessage({ type: 'done', remaining: 0 })
        } else {
          self.postMessage({ type: 'tick', remaining })
        }
      }, tickInterval)
      break

    case 'pause':
      if (intervalId) {
        clearInterval(intervalId)
        intervalId = null
      }
      self.postMessage({ type: 'paused', remaining })
      break

    case 'resume':
      if (!intervalId && remaining > 0) {
        intervalId = setInterval(() => {
          remaining -= tickInterval / 1000
          if (remaining <= 0) {
            remaining = 0
            if (intervalId) clearInterval(intervalId)
            intervalId = null
            self.postMessage({ type: 'done', remaining: 0 })
          } else {
            self.postMessage({ type: 'tick', remaining })
          }
        }, tickInterval)
      }
      break

    case 'stop':
      if (intervalId) {
        clearInterval(intervalId)
        intervalId = null
      }
      remaining = 0
      self.postMessage({ type: 'stopped', remaining: 0 })
      break
  }
}
