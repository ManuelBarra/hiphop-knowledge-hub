'use client'

import { AILyricAnalysis } from '@/lib/bar-analyzer/ai-types'

const CLUSTER_COLORS = [
  '#f59e0b', // amber (A)
  '#3b82f6', // blue (B)
  '#10b981', // emerald (C)
  '#ec4899', // pink (D)
  '#8b5cf6', // purple (E)
  '#ef4444', // red (F)
  '#14b8a6', // teal (G)
  '#f97316', // orange (H)
]

function getClusterColor(clusterId: string): string {
  if (!clusterId) return 'transparent'
  const charCode = clusterId.charCodeAt(0) - 65
  const index = Math.max(0, charCode) % CLUSTER_COLORS.length
  return CLUSTER_COLORS[index]
}

// ─── Score Ring ─────────────────────────────────────────────────
function ScoreRing({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 42
  const offset = circumference - (score / 100) * circumference
  const color = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : score >= 40 ? '#f97316' : '#ef4444'

  return (
    <div className="relative w-28 h-28 flex-shrink-0">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border-subtle)" strokeWidth="6" />
        <circle
          cx="50" cy="50" r="42" fill="none"
          stroke={color} strokeWidth="6" strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-[var(--content-primary)]">{score}</span>
        <span className="text-[9px] text-[var(--content-tertiary)] uppercase tracking-widest">score</span>
      </div>
    </div>
  )
}

// ─── Radar Chart (SVG) ─────────────────────────────────────────
function RadarChart({ breakdown }: { breakdown: AILyricAnalysis['technicalBreakdown'] }) {
  const categories = [
    { key: 'rima', label: 'Rima', value: breakdown?.rima ?? 0 },
    { key: 'flow', label: 'Flow', value: breakdown?.flow ?? 0 },
    { key: 'wordplay', label: 'Wordplay', value: breakdown?.wordplay ?? 0 },
    { key: 'storytelling', label: 'Story', value: breakdown?.storytelling ?? 0 },
    { key: 'vocabulario', label: 'Vocab', value: breakdown?.vocabulario ?? 0 },
  ]
  const n = categories.length
  const cx = 100, cy = 100, R = 70

  function polarToXY(angle: number, radius: number) {
    const rad = (angle - 90) * (Math.PI / 180)
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) }
  }

  const angleStep = 360 / n
  const gridLevels = [0.25, 0.5, 0.75, 1]

  const dataPoints = categories.map((c, i) => {
    const angle = i * angleStep
    const r = (c.value / 100) * R
    return polarToXY(angle, r)
  })

  const dataPath = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ') + ' Z'

  return (
    <div className="w-full max-w-[220px] mx-auto">
      <svg viewBox="0 0 200 200" className="w-full">
        {/* Grid */}
        {gridLevels.map((level) => {
          const pts = Array.from({ length: n }, (_, i) => {
            const p = polarToXY(i * angleStep, R * level)
            return `${p.x},${p.y}`
          }).join(' ')
          return <polygon key={level} points={pts} fill="none" stroke="var(--border-subtle)" strokeWidth="0.5" opacity="0.5" />
        })}

        {/* Axes */}
        {categories.map((_, i) => {
          const end = polarToXY(i * angleStep, R)
          return <line key={i} x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="var(--border-subtle)" strokeWidth="0.5" opacity="0.4" />
        })}

        {/* Data fill */}
        <polygon points={dataPoints.map(p => `${p.x},${p.y}`).join(' ')} fill="#f59e0b" fillOpacity="0.15" stroke="#f59e0b" strokeWidth="1.5" />

        {/* Data dots */}
        {dataPoints.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill="#f59e0b" />
        ))}

        {/* Labels */}
        {categories.map((c, i) => {
          const labelR = R + 16
          const pos = polarToXY(i * angleStep, labelR)
          return (
            <text
              key={i} x={pos.x} y={pos.y}
              textAnchor="middle" dominantBaseline="central"
              fill="var(--content-secondary)"
              fontSize="8" fontWeight="500"
            >
              {c.label}
            </text>
          )
        })}

        {/* Score values */}
        {categories.map((c, i) => {
          const valR = R + 26
          const pos = polarToXY(i * angleStep, valR)
          return (
            <text
              key={`val-${i}`} x={pos.x} y={pos.y}
              textAnchor="middle" dominantBaseline="central"
              fill="var(--content-tertiary)"
              fontSize="7"
            >
              {c.value}
            </text>
          )
        })}
      </svg>
    </div>
  )
}

// ─── Main Component ────────────────────────────────────────────
export function AiLyricDisplay({ analysis }: { analysis: AILyricAnalysis }) {
  if (!analysis?.lines?.length) return null

  return (
    <div className="space-y-6">
      
      {/* ── Score Header ── */}
      <div className="flex items-center gap-6 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-5">
        <ScoreRing score={analysis.score ?? 0} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-[var(--content-primary)] capitalize px-2 py-0.5 rounded bg-[var(--surface-base)] border border-[var(--border-subtle)]">
              {analysis.suggestedFlow}
            </span>
            <span className="text-xs text-[var(--content-tertiary)]">
              Densidad: {analysis.rhymeDensity}%
            </span>
          </div>
          <p className="text-sm text-[var(--content-secondary)] leading-relaxed line-clamp-4">
            {analysis.feedback}
          </p>
        </div>
      </div>

      {/* ── Main Lyric Block ── */}
      <div className="font-mono text-[14px] leading-7 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4 md:p-6">
        {analysis.lines.map((line, i) => (
          <div key={i} className="flex items-baseline gap-3 mb-1 hover:bg-[var(--surface-base)] rounded px-2 py-0.5 -mx-2 transition-colors">
            {/* Syllable Counter */}
            <span className="flex-shrink-0 w-6 text-right text-[10px] text-[var(--content-muted)] tabular-nums select-none">
              {line.syllables}
            </span>
            
            {/* Text Parts */}
            <span className="flex-1 break-words">
              {line.parts.map((p, j) => {
                const color = p.clusterId ? getClusterColor(p.clusterId) : undefined
                return (
                  <span
                    key={j}
                    style={{
                      color: color || 'inherit',
                      fontWeight: color ? 600 : 400,
                      textDecoration: p.isInternal ? `underline wavy ${color}80` : 'none',
                      textUnderlineOffset: '4px',
                    }}
                    title={p.clusterId ? `Rima ${p.clusterId}${p.isInternal ? ' (Interna)' : ''}` : undefined}
                    className={p.clusterId ? 'cursor-default' : ''}
                  >
                    {p.text}
                  </span>
                )
              })}
            </span>

            {/* Metaphor dot */}
            {analysis.metaphors?.some(m => m.lineIndex === line.lineIndex) && (
              <span className="text-[10px] text-[#a855f7] opacity-60" title="Metáfora">◆</span>
            )}
          </div>
        ))}
      </div>

      {/* ── Radar + Slang side by side ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Radar Chart */}
        {analysis.technicalBreakdown && (
          <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-5">
            <h3 className="text-[11px] uppercase tracking-widest text-[var(--content-muted)] mb-3">Desglose Técnico</h3>
            <RadarChart breakdown={analysis.technicalBreakdown} />
          </div>
        )}

        {/* Slang Dictionary */}
        {analysis.slangDictionary?.length > 0 && (
          <div className="border border-[var(--border-default)] rounded-xl overflow-hidden">
            <div className="bg-[var(--surface-base)] px-4 py-2.5 border-b border-[var(--border-default)]">
              <h3 className="text-[11px] uppercase tracking-widest text-[var(--accent-primary,#f59e0b)]">Street Dictionary</h3>
            </div>
            <div className="p-4 bg-[var(--surface-raised)] space-y-2 max-h-[250px] overflow-y-auto">
              {analysis.slangDictionary.map((s, idx) => (
                <div key={idx} className="text-sm">
                  <span className="font-semibold text-[var(--content-primary)] mr-1.5">{s.word}:</span>
                  <span className="text-[var(--content-secondary)]">{s.meaning}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Metaphors / Punches ── */}
      {analysis.metaphors?.length > 0 && (
        <div className="border border-[var(--border-default)] rounded-xl overflow-hidden">
          <div className="bg-[var(--surface-base)] px-4 py-2.5 border-b border-[var(--border-default)]">
            <h3 className="text-[11px] uppercase tracking-widest text-[#a855f7]">Bar Decoder</h3>
          </div>
          <div className="p-4 bg-[var(--surface-raised)] space-y-3">
            {analysis.metaphors.map((m, idx) => (
              <div key={idx} className="text-sm border-l-2 border-[#a855f7] pl-3">
                <p className="font-mono text-xs text-[var(--content-muted)] mb-0.5">&ldquo;{m.quote}&rdquo;</p>
                <p className="text-[var(--content-secondary)] leading-relaxed">{m.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Improvements ── */}
      {analysis.improvements?.length > 0 && (
        <div className="border border-[var(--border-default)] rounded-xl overflow-hidden">
          <div className="bg-[var(--surface-base)] px-4 py-2.5 border-b border-[var(--border-default)]">
            <h3 className="text-[11px] uppercase tracking-widest text-[#10b981]">Reescrituras Sugeridas</h3>
          </div>
          <div className="p-4 bg-[var(--surface-raised)] space-y-4">
            {analysis.improvements.map((imp, idx) => (
              <div key={idx} className="text-sm space-y-1.5">
                <div className="flex items-start gap-2">
                  <span className="text-[10px] text-red-400 bg-red-400/10 px-1.5 py-0.5 rounded font-medium flex-shrink-0">ANTES</span>
                  <p className="font-mono text-xs text-[var(--content-muted)] line-through">{imp.original}</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[10px] text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded font-medium flex-shrink-0">AHORA</span>
                  <p className="font-mono text-xs text-[var(--content-primary)] font-medium">{imp.rewritten}</p>
                </div>
                <p className="text-[11px] text-[var(--content-tertiary)] italic pl-14">{imp.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Cultural References + Comparable Artists ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {analysis.culturalReferences?.length > 0 && (
          <div className="border border-[var(--border-default)] rounded-xl overflow-hidden">
            <div className="bg-[var(--surface-base)] px-4 py-2.5 border-b border-[var(--border-default)]">
              <h3 className="text-[11px] uppercase tracking-widest text-[var(--content-muted)]">Referencias Culturales</h3>
            </div>
            <div className="p-4 bg-[var(--surface-raised)] space-y-2">
              {analysis.culturalReferences.map((ref, idx) => (
                <div key={idx} className="text-sm">
                  <span className="font-medium text-[var(--content-primary)]">{ref.reference}</span>
                  <span className="text-[var(--content-tertiary)] ml-1.5">— {ref.context}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {analysis.comparableArtists?.length > 0 && (
          <div className="border border-[var(--border-default)] rounded-xl overflow-hidden">
            <div className="bg-[var(--surface-base)] px-4 py-2.5 border-b border-[var(--border-default)]">
              <h3 className="text-[11px] uppercase tracking-widest text-[var(--content-muted)]">Estilo Similar A</h3>
            </div>
            <div className="p-4 bg-[var(--surface-raised)] flex flex-wrap gap-2">
              {analysis.comparableArtists.map((artist, idx) => (
                <span
                  key={idx}
                  className="text-xs font-medium text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-3 py-1 bg-[var(--surface-base)]"
                >
                  {artist}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
