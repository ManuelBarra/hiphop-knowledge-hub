'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft } from '@phosphor-icons/react'
import { jomorEase } from '@/lib/motion'

interface PageHeaderProps {
  backHref?: string
  backLabel?: string
  overline?: string
  title: React.ReactNode
  description?: string
  divider?: boolean
  className?: string
}

export default function PageHeader({
  backHref,
  backLabel = 'Volver',
  overline,
  title,
  description,
  divider = true,
  className = '',
}: PageHeaderProps) {
  return (
    <section className={`pt-10 sm:pt-12 lg:pt-16 pb-16 px-6 lg:px-12 ${className}`}>
      <div className="max-w-[90rem] mx-auto">
        {backHref && (
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 mb-8 group"
          >
            <ArrowLeft
              size={14}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            <span className="text-[11px] uppercase tracking-[0.1em]">{backLabel}</span>
          </Link>
        )}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: jomorEase }}
        >
          {overline && (
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-6">
              {overline}
            </span>
          )}
          <h1 className="text-[clamp(2.5rem,5vw,5.5rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight">
            {title}
          </h1>
          {description && (
            <div className="mt-8 max-w-xl">
              <p className="text-[var(--content-secondary)] font-light leading-relaxed">
                {description}
              </p>
            </div>
          )}
        </motion.div>

        {divider && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: jomorEase, delay: 0.3 }}
            className="h-px bg-[var(--border-default)] mt-16 origin-left"
          />
        )}
      </div>
    </section>
  )
}
