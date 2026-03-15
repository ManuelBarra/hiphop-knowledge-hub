'use client'

import { motion } from 'framer-motion'
import { useBarAnalyzerStore } from '@/stores/bar-analyzer-store'
import type { AnalyzerSettings } from '@/lib/bar-analyzer/types'

function ToggleSwitch({
  checked, onChange, label,
}: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center gap-2 text-xs transition-colors"
    >
      <div
        className="w-7 h-4 rounded-full relative transition-colors duration-200"
        style={{ backgroundColor: checked ? 'var(--accent)' : 'var(--border-default)' }}
      >
        <div
          className="w-3 h-3 bg-[var(--content-primary)] rounded-full absolute top-0.5 transition-transform duration-200"
          style={{ transform: checked ? 'translateX(13px)' : 'translateX(2px)' }}
        />
      </div>
      <span className={checked ? 'text-[var(--content-primary)]' : 'text-[var(--content-tertiary)]'}>{label}</span>
    </button>
  )
}

export function SettingsPanel() {
  const settings = useBarAnalyzerStore((s) => s.settings)
  const updateSettings = useBarAnalyzerStore((s) => s.updateSettings)

  const update = <K extends keyof AnalyzerSettings>(key: K, value: AnalyzerSettings[K]) => {
    updateSettings({ [key]: value })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="bg-[var(--surface-raised)] border-b border-[var(--border-default)] px-4 sm:px-6 py-4"
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <ToggleSwitch
          checked={settings.seseo}
          onChange={(v) => update('seseo', v)}
          label="Seseo (LATAM)"
        />
        <ToggleSwitch
          checked={settings.commaBreaksSinalefa}
          onChange={(v) => update('commaBreaksSinalefa', v)}
          label="Coma rompe sinalefa"
        />
        <ToggleSwitch
          checked={settings.sinalefaStrict}
          onChange={(v) => update('sinalefaStrict', v)}
          label="Choque tónico estricto"
        />
        <div className="flex items-center gap-2 text-xs text-[var(--content-tertiary)] sm:ml-auto">
          <span>Ventana:</span>
          <select
            value={settings.windowSize}
            onChange={(e) => update('windowSize', Number(e.target.value))}
            className="bg-[var(--surface-overlay)] text-[var(--content-primary)] rounded px-2 py-1 text-xs border-0 focus:outline-none cursor-pointer"
          >
            {[4, 6, 8, 12, 16].map((n) => (
              <option key={n} value={n}>{n} versos</option>
            ))}
          </select>
        </div>
      </div>
    </motion.div>
  )
}
