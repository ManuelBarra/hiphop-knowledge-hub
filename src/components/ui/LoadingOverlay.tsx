'use client'

import { motion, AnimatePresence } from 'framer-motion'

interface LoadingOverlayProps {
  isLoading: boolean
  message?: string
  progress?: number // 0-100
  fullScreen?: boolean
}

export function LoadingOverlay({
  isLoading,
  message = 'Cargando...',
  progress,
  fullScreen = false,
}: LoadingOverlayProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={`${
            fullScreen ? 'fixed inset-0' : 'absolute inset-0'
          } z-50 flex flex-col items-center justify-center bg-[var(--surface-base)]/90 backdrop-blur-sm`}
        >
          {/* Spinner */}
          <div className="relative w-12 h-12 mb-4">
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-[var(--border-subtle)]"
            />
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--accent)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
          </div>

          {/* Message */}
          <p className="text-[var(--content-secondary)] text-sm font-light mb-4">{message}</p>

          {/* Progress bar (optional) */}
          {typeof progress === 'number' && (
            <div className="w-48">
              <div className="h-1 bg-[var(--border-subtle)] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[var(--accent)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <p className="text-center text-[var(--content-muted)] text-xs mt-2">
                {Math.round(progress)}%
              </p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Simple inline loading spinner
export function LoadingSpinner({
  size = 'md',
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  const sizeClasses = {
    sm: 'w-4 h-4 border',
    md: 'w-6 h-6 border-2',
    lg: 'w-8 h-8 border-2',
  }

  return (
    <div
      className={`rounded-full border-[var(--border-subtle)] border-t-[var(--accent)] animate-spin ${sizeClasses[size]} ${className}`}
    />
  )
}

// Skeleton loader for content placeholders
export function Skeleton({
  className = '',
  variant = 'text',
}: {
  className?: string
  variant?: 'text' | 'circular' | 'rectangular'
}) {
  const variantClasses = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  }

  return (
    <div
      className={`bg-[var(--surface-elevated)] animate-pulse ${variantClasses[variant]} ${className}`}
    />
  )
}
