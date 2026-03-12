'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { SpinnerGap, CheckCircle, PencilSimple, FileText } from '@phosphor-icons/react'
import type { DocStatus } from '@/stores/bar-analyzer-store'

const STATUS_CONFIG: Record<DocStatus, { label: string; color: string; icon: React.ElementType }> = {
  new:    { label: 'Nuevo',     color: '#71717a', icon: FileText },
  draft:  { label: 'Borrador',  color: '#f59e0b', icon: PencilSimple },
  saved:  { label: 'Guardado',  color: '#10b981', icon: CheckCircle },
  saving: { label: 'Guardando', color: '#3b82f6', icon: SpinnerGap },
}

interface StatusBadgeProps {
  status: DocStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status]
  const Icon = config.icon

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={status}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.15 }}
        className="flex items-center gap-1.5 px-2 py-0.5 rounded-full"
        style={{ backgroundColor: config.color + '15', color: config.color }}
      >
        <Icon
          size={11}
          className={status === 'saving' ? 'animate-spin' : ''}
        />
        <span className="text-[10px] font-medium tracking-wide">{config.label}</span>
      </motion.div>
    </AnimatePresence>
  )
}
