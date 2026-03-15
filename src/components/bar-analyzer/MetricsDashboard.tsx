'use client'

import type { AnalysisResult } from '@/lib/bar-analyzer/types'

// ════════════════════════════════════════════════════════════════
// RDF Gauge — SVG tacómetro visual
// ════════════════════════════════════════════════════════════════

function RDFGauge({ score }: { score: number }) {
  const radius = 40
  const strokeWidth = 6
  const circumference = Math.PI * radius // half circle
  const progress = (score / 100) * circumference
  const rotation = -180 // start from left

  // Color based on score
  const color = score >= 70 ? '#10b981' : score >= 40 ? '#f59e0b' : '#f43f5e'
  const label = score >= 70 ? 'Elite' : score >= 40 ? 'Sólido' : 'Básico'

  return (
    <div className="flex flex-col items-center">
      <svg width="96" height="56" viewBox="0 0 96 56" className="overflow-visible">
        {/* Background arc */}
        <path
          d={`M 8 48 A ${radius} ${radius} 0 0 1 88 48`}
          fill="none"
          style={{ stroke: 'var(--surface-overlay)' }}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {/* Progress arc */}
        <path
          d={`M 8 48 A ${radius} ${radius} 0 0 1 88 48`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circumference}`}
          className="transition-all duration-700"
        />
      </svg>
      <div className="text-center -mt-6">
        <span className="text-2xl font-extralight text-[var(--content-primary)]">{score}</span>
        <p className="text-[9px] uppercase tracking-widest mt-0.5" style={{ color }}>
          {label}
        </p>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════════
// Stats Grid
// ════════════════════════════════════════════════════════════════

interface MetricsDashboardProps {
  result: AnalysisResult
}

export function MetricsDashboard({ result }: MetricsDashboardProps) {
  const stats = [
    { label: 'Barras', value: result.totalBars },
    { label: 'Síl. prom.', value: result.avgSyllables },
    { label: 'Mín.', value: result.minSyllables },
    { label: 'Máx.', value: result.maxSyllables },
  ]

  const rhymeStats = [
    { label: 'Rimas', value: result.rdf.totalRhymes },
    { label: 'Multi', value: result.rdf.multiRhymeCount },
    { label: 'Longitud avg', value: result.rdf.avgMatchLength },
    { label: 'Longitud máx', value: result.rdf.maxMatchLength },
  ]

  return (
    <div className="space-y-4">
      {/* RDF Gauge */}
      <div className="flex items-center gap-4 p-4 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl">
        <RDFGauge score={result.rdf.flowScore} />
        <div className="flex-1">
          <p className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-widest">Flow & Técnica</p>
          <p className="text-xs text-[var(--content-secondary)] font-light mt-1">
            RDF: {result.rdf.rdfScore} · {result.rdf.totalRhymes} rimas · {result.rdf.multiRhymeCount} multis
          </p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-px bg-[var(--surface-overlay)] rounded-2xl overflow-hidden">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-[var(--surface-raised)] px-4 py-4 text-center">
            <p className="text-xl font-extralight text-[var(--content-primary)]">{stat.value}</p>
            <p className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-wider mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Rhyme stats */}
      <div className="grid grid-cols-4 gap-px bg-[var(--surface-overlay)] rounded-xl overflow-hidden">
        {rhymeStats.map((stat) => (
          <div key={stat.label} className="bg-[var(--surface-raised)] px-3 py-3 text-center">
            <p className="text-sm font-extralight text-[var(--content-primary)]">{stat.value}</p>
            <p className="text-[9px] text-[var(--content-tertiary)] uppercase tracking-wider mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
