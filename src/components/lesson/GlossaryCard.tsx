'use client'

import type { GlossaryTerm } from '@/types'

interface GlossaryCardProps {
  title?: string
  terms: GlossaryTerm[]
}

export function GlossaryCard({ title, terms }: GlossaryCardProps) {
  return (
    <div className="my-6 bg-white/5 rounded-lg border border-white/10 overflow-hidden">
      {title && (
        <div className="px-4 py-2 bg-white/5 border-b border-white/10">
          <h4 className="text-sm font-semibold text-purple-400">{title}</h4>
        </div>
      )}
      <div className="divide-y divide-white/5">
        {terms.map((term, index) => (
          <div key={index} className="px-4 py-3 hover:bg-white/5 transition-colors">
            <dt className="font-medium text-white mb-1">{term.term}</dt>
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
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-gray-800 text-sm text-white rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 w-64 text-center z-50 shadow-xl">
        {definition}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-gray-800" />
      </span>
    </span>
  )
}
