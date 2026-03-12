'use client'

import { TextAa, ChartBar, ClockCounterClockwise } from '@phosphor-icons/react'
import { useBarAnalyzerStore, type ActivePanel } from '@/stores/bar-analyzer-store'

const TABS: Array<{ panel: ActivePanel; label: string; icon: React.ElementType }> = [
  { panel: 'editor',  label: 'Editor',     icon: TextAa },
  { panel: 'results', label: 'Análisis',   icon: ChartBar },
  { panel: 'history', label: 'Historial',  icon: ClockCounterClockwise },
]

interface MobileTabBarProps {
  hasSession: boolean
  hasNewResult: boolean
}

export function MobileTabBar({ hasSession, hasNewResult }: MobileTabBarProps) {
  const activePanel = useBarAnalyzerStore((s) => s.activePanel)
  const setActivePanel = useBarAnalyzerStore((s) => s.setActivePanel)

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[var(--surface-base)] backdrop-blur-sm border-t border-[var(--border-subtle)] pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around h-14">
        {TABS.map(({ panel, label, icon: Icon }) => {
          // Hide history tab if no session
          if (panel === 'history' && !hasSession) return null

          const isActive = activePanel === panel
          const showBadge = panel === 'results' && hasNewResult && activePanel !== 'results'

          return (
            <button
              key={panel}
              onClick={() => setActivePanel(panel)}
              className={`flex flex-col items-center gap-0.5 px-4 py-1 min-w-[64px] transition-colors ${
                isActive ? 'text-[var(--accent)]' : 'text-[var(--content-tertiary)]'
              }`}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className="relative">
                <Icon size={20} weight={isActive ? 'fill' : 'regular'} />
                {showBadge && (
                  <span className="absolute -top-0.5 -right-1 w-2 h-2 bg-[var(--accent)] rounded-full" />
                )}
              </div>
              <span className="text-[10px]">{label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
