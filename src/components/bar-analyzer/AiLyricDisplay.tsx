import { AILyricAnalysis } from '@/lib/bar-analyzer/ai-types'

const CLUSTER_COLORS = [
  '#f59e0b', // amber (A)
  '#3b82f6', // blue (B)
  '#10b981', // emerald (C)
  '#ec4899', // pink (D)
  '#8b5cf6', // purple (E)
  '#ef4444', // red (F)
  '#14b8a6', // teal (G)
]

function getClusterColor(clusterId: string): string {
  if (!clusterId) return 'transparent'
  const charCode = clusterId.charCodeAt(0) - 65
  const index = Math.max(0, charCode) % CLUSTER_COLORS.length
  return CLUSTER_COLORS[index]
}

export function AiLyricDisplay({ analysis }: { analysis: AILyricAnalysis }) {
  if (!analysis?.lines?.length) return null

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* ── Main Lyric Block ── */}
      <div className="font-mono text-[15px] leading-8 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-5 md:p-8 shadow-sm">
        {analysis.lines.map((line, i) => (
          <div key={i} className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-3">
            {/* Syllable Counter */}
            <div className="flex-shrink-0 w-8 text-right text-[11px] text-[var(--content-muted)] select-none">
              {line.syllables}
            </div>
            
            {/* Text Parts */}
            <div className="text-[var(--content-primary)] flex-1 break-words">
              {line.parts.map((p, j) => {
                const color = p.clusterId ? getClusterColor(p.clusterId) : undefined
                
                return (
                  <span
                    key={j}
                    style={{
                      color: color ? color : 'inherit',
                      fontWeight: color ? 600 : 400,
                      textDecoration: p.isInternal ? `underline wavy ${color}80` : 'none',
                      textUnderlineOffset: '4px'
                    }}
                    title={p.clusterId ? `Rima Grupo ${p.clusterId}${p.isInternal ? ' (Interna)' : ''}` : undefined}
                    className={`transition-colors ${p.clusterId ? 'cursor-default' : ''}`}
                  >
                    {p.text}
                  </span>
                )
              })}
            </div>
            
            {/* Metaphor indicator icon if any metaphor applies */}
            {analysis.metaphors.some(m => m.lineIndex === line.lineIndex || m.lineIndex === i) && (
              <span 
                className="text-xs text-[var(--accent-primary,#f59e0b)] border border-[var(--accent-primary,#f59e0b)] rounded-full w-5 h-5 inline-flex items-center justify-center opacity-70 ml-2"
                title="Esta línea contiene una metáfora (ver abajo)"
              >
                *
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ── Rap Metrics & Mentor Feedback ── */}
        <div className="space-y-6">
          <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-5">
            <h3 className="text-[11px] uppercase tracking-widest text-[var(--content-muted)] mb-4">Mentor Feedback</h3>
            <p className="text-sm text-[var(--content-secondary)] leading-relaxed">
              {analysis.feedback}
            </p>
            <div className="mt-5 flex items-center gap-4 text-xs">
              <div className="flex flex-col">
                <span className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-wider">Flow</span>
                <span className="text-[var(--content-primary)] font-medium capitalize">{analysis.suggestedFlow}</span>
              </div>
              <div className="h-6 w-px bg-[var(--border-subtle)]" />
              <div className="flex flex-col">
                <span className="text-[10px] text-[var(--content-tertiary)] uppercase tracking-wider">Densidad Rimas</span>
                <span className="text-[var(--content-primary)] font-medium">{analysis.rhymeDensity}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Semantic Decoders (Slang & Metaphors) ── */}
        <div className="space-y-6">
          {analysis.slangDictionary?.length > 0 && (
            <div className="border border-[var(--border-default)] rounded-xl overflow-hidden">
              <div className="bg-[var(--surface-base)] px-4 py-2.5 border-b border-[var(--border-default)]">
                <h3 className="text-[11px] uppercase tracking-widest text-[var(--accent-primary,#f59e0b)]">Slang Dictionary</h3>
              </div>
              <div className="p-4 bg-[var(--surface-raised)] space-y-3">
                {analysis.slangDictionary.map((s, idx) => (
                  <div key={idx} className="text-sm">
                    <span className="font-semibold text-[var(--content-primary)] mr-2">{s.word}:</span>
                    <span className="text-[var(--content-secondary)]">{s.meaning}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {analysis.metaphors?.length > 0 && (
            <div className="border border-[var(--border-default)] rounded-xl overflow-hidden">
              <div className="bg-[var(--surface-base)] px-4 py-2.5 border-b border-[var(--border-default)]">
                <h3 className="text-[11px] uppercase tracking-widest text-[#a855f7]">Bar Decoder (Metáforas/Punches)</h3>
              </div>
              <div className="p-4 bg-[var(--surface-raised)] space-y-4">
                {analysis.metaphors.map((m, idx) => (
                  <div key={idx} className="text-sm border-l-2 border-[#a855f7] pl-3">
                    <p className="font-mono text-xs text-[var(--content-muted)] mb-1">"{m.quote}"</p>
                    <p className="text-[var(--content-secondary)] leading-relaxed">{m.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
