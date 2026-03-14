'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface CountdownProps {
  onComplete: () => void
}

export function Countdown({ onComplete }: CountdownProps) {
  const [count, setCount] = useState(3)

  useEffect(() => {
    if (count <= 0) {
      onComplete()
      return
    }

    const timeout = setTimeout(() => setCount(c => c - 1), 1000)
    return () => clearTimeout(timeout)
  }, [count, onComplete])

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <AnimatePresence mode="wait">
        {count > 0 ? (
          <motion.span
            key={count}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="text-8xl font-black text-[var(--accent)]"
          >
            {count}
          </motion.span>
        ) : (
          <motion.span
            key="go"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-6xl font-black text-[var(--accent)] uppercase"
          >
            GO!
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
