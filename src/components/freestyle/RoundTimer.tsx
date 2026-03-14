'use client'

import { motion } from 'framer-motion'

interface RoundTimerProps {
  timeRemaining: number
  totalDuration: number
  size?: 'sm' | 'md' | 'lg'
}

export function RoundTimer({ timeRemaining, totalDuration, size = 'md' }: RoundTimerProps) {
  const progress = totalDuration > 0 ? timeRemaining / totalDuration : 0
  const isLow = timeRemaining <= 5
  const isCritical = timeRemaining <= 3

  const sizes = {
    sm: { width: 80, stroke: 3, fontSize: 'text-lg' },
    md: { width: 120, stroke: 4, fontSize: 'text-3xl' },
    lg: { width: 160, stroke: 5, fontSize: 'text-5xl' },
  }

  const { width, stroke, fontSize } = sizes[size]
  const radius = (width - stroke * 2) / 2
  const circumference = 2 * Math.PI * radius

  const minutes = Math.floor(timeRemaining / 60)
  const seconds = Math.ceil(timeRemaining % 60)
  const display = minutes > 0
    ? `${minutes}:${seconds.toString().padStart(2, '0')}`
    : `${seconds}`

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width, height: width }}>
      {/* Background circle */}
      <svg width={width} height={width} className="absolute inset-0 -rotate-90">
        <circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth={stroke}
        />
        {/* Progress circle */}
        <motion.circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          fill="none"
          stroke={isCritical ? 'var(--error)' : isLow ? 'var(--warning)' : 'var(--accent)'}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
          transition={{ duration: 0.1 }}
        />
      </svg>

      {/* Time display */}
      <motion.span
        className={`
          ${fontSize} font-mono font-bold tabular-nums
          ${isCritical ? 'text-[var(--error)]' : isLow ? 'text-[var(--warning)]' : 'text-[var(--content-primary)]'}
        `}
        animate={isCritical ? { scale: [1, 1.1, 1] } : {}}
        transition={isCritical ? { duration: 0.5, repeat: Infinity } : {}}
      >
        {display}
      </motion.span>
    </div>
  )
}
