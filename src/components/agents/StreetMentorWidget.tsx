'use client'

/**
 * StreetMentorWidget — Sidebar/dashboard widget that shows personalized
 * lesson recommendations from the Street Mentor AI.
 *
 * Designed to integrate into the main dashboard or curriculum page sidebar.
 */

import { motion } from 'framer-motion'
import { useStreetMentor } from '@/lib/hooks/useAgent'
import type { MentorRecommendation } from '@/lib/agents/core/agent-types'

const BRANCH_COLORS: Record<string, string> = {
  mcing: '#ff6b35',
  djing: '#7c3aed',
  breaking: '#0ea5e9',
  graffiti: '#10b981',
  knowledge: '#f59e0b',
  production: '#ec4899',
}

const BRANCH_ICONS: Record<string, string> = {
  mcing: '🎤',
  djing: '🎧',
  breaking: '💃',
  graffiti: '🎨',
  knowledge: '📚',
  production: '🎛️',
}

const PRIORITY_BADGE: Record<string, { label: string; color: string }> = {
  high: { label: 'Prioridad', color: '#ff4444' },
  medium: { label: 'Recomendado', color: '#ff8800' },
  low: { label: 'Opcional', color: '#666' },
}

interface RecommendationCardProps {
  rec: MentorRecommendation
  index: number
}

function RecommendationCard({ rec, index }: RecommendationCardProps) {
  const color = BRANCH_COLORS[rec.branchId] ?? '#888'
  const icon = BRANCH_ICONS[rec.branchId] ?? '🎵'
  const badge = PRIORITY_BADGE[rec.priority]

  return (
    <motion.a
      href={`/doforlove/${rec.branchId}`}
      id={`mentor-rec-${index}`}
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ x: 4 }}
      style={{
        display: 'block',
        textDecoration: 'none',
        padding: '0.875rem 1rem',
        background: `${color}08`,
        border: `1px solid ${color}25`,
        borderLeft: `3px solid ${color}`,
        borderRadius: '0.75rem',
        marginBottom: '0.625rem',
        cursor: 'pointer',
        transition: 'background 0.2s',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1rem' }}>{icon}</span>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#e0e0e0' }}>
            {rec.title}
          </span>
        </div>
        <span
          style={{
            fontSize: '0.65rem',
            fontWeight: 700,
            color: badge.color,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            whiteSpace: 'nowrap',
            marginLeft: '0.5rem',
          }}
        >
          {badge.label}
        </span>
      </div>

      <p style={{ fontSize: '0.75rem', color: '#888', margin: 0, lineHeight: 1.4 }}>
        {rec.reason}
      </p>

      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
        <span style={{ fontSize: '0.7rem', color: color }}>+{rec.estimatedXP} XP</span>
        <span style={{ fontSize: '0.7rem', color: '#666' }}>~{rec.estimatedMinutes} min</span>
      </div>
    </motion.a>
  )
}

export function StreetMentorWidget() {
  const { recommendations, isLoading, error, refetch } = useStreetMentor(true)

  if (isLoading) {
    return (
      <div
        id="street-mentor-widget"
        style={{
          padding: '1.25rem',
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <span>🎤</span>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#888' }}>Street Mentor AI</span>
        </div>
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
            style={{
              height: 72,
              background: 'rgba(255,255,255,0.04)',
              borderRadius: '0.75rem',
              marginBottom: '0.625rem',
            }}
          />
        ))}
      </div>
    )
  }

  if (error || !recommendations) {
    return (
      <div
        id="street-mentor-widget"
        style={{
          padding: '1.25rem',
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '1rem',
          textAlign: 'center',
        }}
      >
        <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '0.5rem' }}>🎤</span>
        <p style={{ fontSize: '0.8rem', color: '#666', margin: '0 0 0.75rem' }}>
          Street Mentor no disponible
        </p>
        <button
          onClick={refetch}
          style={{
            fontSize: '0.75rem',
            color: '#888',
            background: 'none',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '0.5rem',
            padding: '0.375rem 0.75rem',
            cursor: 'pointer',
          }}
        >
          Reintentar
        </button>
      </div>
    )
  }

  return (
    <motion.div
      id="street-mentor-widget"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        padding: '1.25rem',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '1rem',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.875rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <motion.span
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            style={{ fontSize: '1rem' }}
          >
            🎤
          </motion.span>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#e0e0e0' }}>Street Mentor AI</span>
        </div>
        <button
          id="mentor-refetch-btn"
          onClick={refetch}
          title="Actualizar recomendaciones"
          style={{
            background: 'none',
            border: 'none',
            color: '#555',
            fontSize: '0.75rem',
            cursor: 'pointer',
            padding: '0.25rem',
          }}
        >
          ↻
        </button>
      </div>

      {/* Greeting */}
      <p style={{ fontSize: '0.8rem', color: '#aaa', marginBottom: '1rem', fontStyle: 'italic', lineHeight: 1.4 }}>
        &ldquo;{recommendations.greeting}&rdquo;
      </p>

      {/* Recommendations */}
      {recommendations.recommendations.slice(0, 3).map((rec, i) => (
        <RecommendationCard key={`${rec.branchId}-${rec.itemId}`} rec={rec} index={i} />
      ))}

      {/* Focus suggestion */}
      {recommendations.focusSuggestion && (
        <div
          style={{
            marginTop: '0.75rem',
            padding: '0.625rem 0.875rem',
            background: 'rgba(255, 200, 0, 0.05)',
            border: '1px solid rgba(255, 200, 0, 0.15)',
            borderRadius: '0.625rem',
          }}
        >
          <p style={{ fontSize: '0.72rem', color: '#cc9900', margin: 0, lineHeight: 1.4 }}>
            💡 {recommendations.focusSuggestion}
          </p>
        </div>
      )}

      {/* Motivational */}
      {recommendations.motivationalMessage && (
        <p style={{ fontSize: '0.7rem', color: '#555', marginTop: '0.75rem', marginBottom: 0, fontStyle: 'italic', lineHeight: 1.4 }}>
          &ldquo;{recommendations.motivationalMessage}&rdquo;
        </p>
      )}
    </motion.div>
  )
}
