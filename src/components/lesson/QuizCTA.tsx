import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

interface QuizCTAProps {
  branchId: string
}

export function QuizCTA({ branchId }: QuizCTAProps) {
  return (
    <section className="px-6 lg:px-12 pb-32">
      <div className="max-w-[90rem] mx-auto py-16 border-y border-[var(--border-subtle)] text-center">
        <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
          Evaluación
        </span>
        <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-extralight text-[var(--content-primary)] tracking-tight mb-3">
          ¿Listo para el quiz?
        </h2>
        <p className="text-[var(--content-muted)] font-light mb-8">
          Pon a prueba tu conocimiento y gana más XP
        </p>
        <Link
          href={`/doforlove/${branchId}/quiz`}
          className="inline-flex items-center gap-3 text-sm font-light text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-6 py-3 hover:bg-white hover:text-[var(--content-inverse)] transition-all duration-500"
        >
          Hacer Quiz
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  )
}
