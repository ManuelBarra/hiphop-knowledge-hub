'use client'

import type { GlossaryTerm } from '@/types'

interface GlossaryCardProps {
  title?: string
  terms: GlossaryTerm[]
}

export function GlossaryCard({ title, terms }: GlossaryCardProps) {
  return (
    <div className="my-6 bg-[var(--border-subtle)] rounded-lg border border-[var(--border-default)] overflow-hidden">
      {title && (
        <div className="px-4 py-2 bg-[var(--border-subtle)] border-b border-[var(--border-default)]">
          <h4 className="text-sm font-semibold text-purple-400">{title}</h4>
        </div>
      )}
      <div className="divide-y divide-[var(--border-subtle)]">
        {terms.map((term, index) => (
          <div key={index} className="px-4 py-3 hover:bg-[var(--border-subtle)] transition-colors">
            <dt className="font-medium text-[var(--content-primary)] mb-1">{term.term}</dt>
            <dd className="text-sm text-gray-400">{term.definition}</dd>
          </div>
        ))}
      </div>
    </div>
  )
}

// Version inline para uso dentro de texto
export function GlossaryInline({
  term,
  definition
}: {
  term: string
  definition: string
}) {
  return (
    <span className="group relative cursor-help">
      <span className="border-b border-dotted border-purple-400 text-purple-400">
        {term}
      </span>
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-gray-800 text-sm text-[var(--content-primary)] rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 w-64 text-center z-50 shadow-xl">
        {definition}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-gray-800" />
      </span>
    </span>
  )
}
