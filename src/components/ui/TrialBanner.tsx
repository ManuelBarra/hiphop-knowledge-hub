'use client'

import { useState } from 'react'
import Link from 'next/link'
import { X, Crown } from 'lucide-react'
import { useUserProgress } from '@/lib/hooks/useUserProgress'
import { useSession } from 'next-auth/react'

export default function TrialBanner() {
  const { status } = useSession()
  const { isInTrial, trialDaysLeft, isLoading } = useUserProgress()
  const [dismissed, setDismissed] = useState(false)

  if (status !== 'authenticated' || isLoading || !isInTrial || dismissed) return null

  const urgent = trialDaysLeft <= 2

  return (
    <div className={`border-b transition-colors duration-500 ${
      urgent
        ? 'bg-orange-500/10 border-orange-500/20'
        : 'bg-[var(--accent)]/8 border-[var(--accent)]/15'
    }`}>
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-12 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Crown className={`w-3.5 h-3.5 shrink-0 ${urgent ? 'text-orange-400' : 'text-[var(--accent)]'}`} />
          <p className="text-[11px] font-light text-[var(--content-secondary)]">
            <span className={`font-medium ${urgent ? 'text-orange-400' : 'text-[var(--accent)]'}`}>
              Trial gratuito
            </span>
            {' · '}
            {trialDaysLeft === 1
              ? 'Último día'
              : `${trialDaysLeft} días restantes`}
            {' — '}
            <span className="text-[var(--content-muted)] hidden sm:inline">
              Desbloquea King y Legend para siempre.{' '}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/pricing"
            className={`text-[11px] font-light transition-opacity hover:opacity-70 ${
              urgent ? 'text-orange-400' : 'text-[var(--accent)]'
            }`}
          >
            Activar Premium — €10/año →
          </Link>
          <button
            onClick={() => setDismissed(true)}
            className="text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  )
}
