'use client'

import { motion } from 'framer-motion'
import { LucideIcon, Inbox } from 'lucide-react'
import { Button } from './Button'

interface EmptyStateProps {
  icon?: LucideIcon
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <div className="w-16 h-16 rounded-full bg-[var(--surface-elevated)] flex items-center justify-center mb-6">
        <Icon className="w-8 h-8 text-[var(--content-muted)]" />
      </div>

      <h3 className="text-lg font-light text-[var(--content-primary)] mb-2">{title}</h3>

      {description && (
        <p className="text-[var(--content-muted)] font-light text-sm max-w-md mb-6">
          {description}
        </p>
      )}

      {action && (
        <Button intent="secondary" size="sm" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </motion.div>
  )
}
