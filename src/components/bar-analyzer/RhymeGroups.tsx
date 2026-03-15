'use client'

import type { AnalysisResult, RhymeScheme } from '@/lib/bar-analyzer/types'

const SCHEME_DESCRIPTIONS: Record<RhymeScheme, string> = {
  'AABB': 'Pareados — versos consecutivos riman entre sí.',
  'ABAB': 'Alterna — el 1 rima con el 3, el 2 con el 4.',
  'ABBA': 'Abrazada — el 1 rima con el 4, el 2 con el 3.',
  'AAAA': 'Monorrima — todos los versos tienen la misma rima.',
  'mixed': 'Mixta — combinación de esquemas distintos.',
  'free': 'Libre — sin esquema de rima definido.',
}

interface RhymeGroupsProps {
  result: AnalysisResult
}

export function RhymeGroups({ result }: RhymeGroupsProps) {
  const rhymingClusters = [...result.rhymeClusters.entries()]
    .filter(([, lines]) => lines.length >= 2)

  return (
    <div className="space-y-4">
      {/* Rhyme scheme */}
      <div className="flex items-center gap-3 p-4 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl">
        <div className="text-center min-w-[64px]">
          <p className="text-2xl font-mono font-extralight text-[var(--accent)]">
            {result.rhymeScheme}
          </p>
          <p className="text-[9px] text-[var(--content-tertiary)] uppercase tracking-widest">Esquema</p>
        </div>
        <p className="text-xs text-[var(--content-secondary)] font-light leading-relaxed flex-1">
          {SCHEME_DESCRIPTIONS[result.rhymeScheme]}
        </p>
      </div>

      {/* Cluster groups */}
      {rhymingClusters.length > 0 && (
        <div>
          <p className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-widest mb-3">
            Grupos de rima
          </p>
          <div className="flex flex-wrap gap-2">
            {rhymingClusters.map(([clusterId, lines]) => {
              const color = result.clusterColors.get(clusterId) || 'var(--content-muted)'
              // Get the rhyme ending from the first match in this cluster
              const match = result.rhymeMatches.find((m) => m.clusterId === clusterId)
              const ending = match?.endA || ''

              return (
                <div
                  key={clusterId}
                  className="flex items-center gap-2 px-3 py-1.5 bg-[var(--surface-raised)] rounded-full"
                >
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: color }}
                  />
                  {ending && (
                    <span className="text-xs font-mono text-[var(--content-primary)]">-{ending}</span>
                  )}
                  <span className="text-[10px] text-[var(--content-tertiary)]">
                    ({lines.map((l) => l + 1).join(', ')})
                  </span>
                  {match && (
                    <span
                      className="text-[9px] font-mono px-1 rounded"
                      style={{
                        color: color,
                        backgroundColor: color + '15',
                      }}
                    >
                      {match.quality[0].toUpperCase()}
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Multi-syllabic rhymes */}
      {result.multiRhymes.length > 0 && (
        <div>
          <p className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-widest mb-3">
            Rimas multisilábicas ({result.multiRhymes.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {result.multiRhymes.slice(0, 10).map((multi, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-1.5 bg-[var(--surface-raised)] rounded-full border border-[var(--border-default)]"
              >
                <span className="text-xs font-mono text-[var(--accent)]">
                  {multi.vowelPattern}
                </span>
                <span className="text-[10px] text-[var(--content-tertiary)]">
                  ×{multi.matchLength} · v.{multi.lines.map((l) => l + 1).join(',')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
