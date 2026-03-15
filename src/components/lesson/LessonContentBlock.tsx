import {
  Quote,
  List,
  Lightbulb,
  AlertTriangle,
  Dumbbell,
  Target,
  Timer,
} from 'lucide-react'
import type { LessonContent } from '@/types'

interface LessonContentBlockProps {
  content: LessonContent
}

export function LessonContentBlock({ content }: LessonContentBlockProps) {
  switch (content.type) {
    case 'heading':
      return (
        <h3 className="text-xl font-light text-[var(--content-primary)] mb-3 mt-6 first:mt-0 tracking-tight">
          {content.content}
        </h3>
      )

    case 'text':
      return (
        <p className="text-[var(--content-secondary)] font-light leading-relaxed mb-4">
          {content.content}
        </p>
      )

    case 'quote':
      return (
        <blockquote className="border-l border-[var(--accent)] pl-6 py-3 my-6">
          <Quote className="w-4 h-4 text-[var(--accent)] mb-2" />
          <p className="text-[var(--content-secondary)] font-light italic">{content.content}</p>
        </blockquote>
      )

    case 'list':
      return (
        <div className="my-4">
          {content.content && (
            <p className="text-[var(--content-secondary)] font-light mb-3 flex items-center gap-2">
              <List className="w-4 h-4 text-[var(--accent)]" />
              {content.content}
            </p>
          )}
          <ul className="space-y-2 pl-4">
            {content.items?.map((item, i) => (
              <li
                key={i}
                className="text-[var(--content-secondary)] font-light flex items-start gap-2 text-sm"
              >
                <span className="text-[var(--accent)] mt-1 shrink-0">—</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )

    case 'tip':
      return (
        <div className="my-5 py-4 px-5 border border-[var(--element-djing)]/30 bg-[var(--element-djing)]/5 rounded-lg flex items-start gap-3">
          <Lightbulb className="w-4 h-4 text-[var(--element-djing)] shrink-0 mt-0.5" />
          <p className="text-[var(--content-secondary)] text-sm font-light">{content.content}</p>
        </div>
      )

    case 'diagram':
      return content.imageUrl ? (
        <div className="my-5 rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-raised)]">
          <img
            src={content.imageUrl}
            alt={content.content}
            className="w-full object-cover max-h-72"
            loading="lazy"
            onError={(e) => {
              ;(e.target as HTMLImageElement).style.display = 'none'
            }}
          />
          {content.content && (
            <div className="px-4 py-2 border-t border-[var(--border-subtle)]">
              <p className="text-[var(--content-muted)] text-xs font-light italic">
                {content.content}
              </p>
            </div>
          )}
        </div>
      ) : null

    case 'warning':
      return (
        <div className="my-5 py-4 px-5 border border-orange-500/30 bg-orange-500/5 rounded-lg flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
          <p className="text-[var(--content-secondary)] text-sm font-light">{content.content}</p>
        </div>
      )

    case 'exercise':
      return (
        <div className="my-5 py-4 px-5 border border-[var(--accent)]/30 bg-[var(--accent)]/5 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Dumbbell className="w-4 h-4 text-[var(--accent)]" />
            <span className="text-[10px] uppercase tracking-wider text-[var(--accent)] font-medium">
              Ejercicio
            </span>
          </div>
          <p className="text-[var(--content-secondary)] text-sm font-light">{content.content}</p>
        </div>
      )

    case 'formula':
      return (
        <div className="my-5 py-4 px-5 bg-[var(--surface-raised)] rounded-lg border border-[var(--border-subtle)]">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-3.5 h-3.5 text-[var(--content-muted)]" />
            <span className="text-[10px] uppercase tracking-wider text-[var(--content-muted)]">
              {content.content}
            </span>
          </div>
          <code className="text-sm text-[var(--accent)] font-mono">{content.formula}</code>
        </div>
      )

    case 'comparison':
      return (
        <div className="my-5">
          {content.content && (
            <p className="text-[var(--content-muted)] text-[11px] uppercase tracking-wider mb-3">
              {content.content}
            </p>
          )}
          {content.tableData && (
            <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-raised)]">
                    {content.tableData.header.map((h, i) => (
                      <th
                        key={i}
                        className="px-4 py-3 text-left text-[10px] uppercase tracking-wider text-[var(--content-muted)] font-medium"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {content.tableData.rows.map((row, ri) => (
                    <tr
                      key={ri}
                      className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--surface-raised)] transition-colors"
                    >
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-4 py-3 font-light ${
                            ci === 0
                              ? 'text-[var(--content-primary)]'
                              : 'text-[var(--content-secondary)]'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )

    case 'timeline':
      return (
        <div className="my-5">
          {content.content && (
            <p className="text-[var(--content-muted)] text-[11px] uppercase tracking-wider mb-4">
              {content.content}
            </p>
          )}
          <div className="space-y-0">
            {content.timelineEvents?.map((event, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                  {i < (content.timelineEvents?.length ?? 0) - 1 && (
                    <div className="w-px flex-1 bg-[var(--border-subtle)] my-1" />
                  )}
                </div>
                <div className="pb-4">
                  <span className="text-[10px] uppercase tracking-wider text-[var(--accent)] font-medium">
                    {event.year}
                  </span>
                  <p className="text-[var(--content-secondary)] text-sm font-light mt-0.5">
                    {event.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    case 'glossary':
      return (
        <div className="my-5">
          {content.content && (
            <p className="text-[var(--content-muted)] text-[11px] uppercase tracking-wider mb-3">
              {content.content}
            </p>
          )}
          <div className="space-y-3">
            {content.glossaryTerms?.map((term, i) => (
              <div
                key={i}
                className="py-3 px-4 border border-[var(--border-subtle)] rounded-lg hover:border-[var(--border-default)] transition-colors"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-[var(--content-primary)] font-medium text-sm shrink-0">
                    {term.term}
                  </span>
                  <span className="text-[var(--border-default)] text-xs">—</span>
                  <span className="text-[var(--content-secondary)] text-sm font-light">
                    {term.definition}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    case 'practice_routine':
      return (
        <div className="my-5">
          {content.content && (
            <div className="flex items-center gap-2 mb-3">
              <Timer className="w-4 h-4 text-[var(--accent)]" />
              <p className="text-[var(--content-muted)] text-[11px] uppercase tracking-wider">
                {content.content}
              </p>
            </div>
          )}
          <div className="space-y-2">
            {content.routineItems?.map((item, i) => (
              <div
                key={i}
                className="grid grid-cols-12 gap-3 py-3 px-4 bg-[var(--surface-raised)] rounded-lg border border-[var(--border-subtle)]"
              >
                <div className="col-span-1 flex items-start pt-0.5">
                  <span className="text-[10px] text-[var(--content-muted)] font-medium">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="col-span-7">
                  <p className="text-[var(--content-primary)] text-sm font-light">{item.step}</p>
                  {item.notes && (
                    <p className="text-[var(--content-muted)] text-xs mt-0.5 font-light">
                      {item.notes}
                    </p>
                  )}
                </div>
                <div className="col-span-4 flex justify-end items-start">
                  <span className="text-[10px] px-2 py-1 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full font-light">
                    {item.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    case 'video_embed':
      return content.videoId ? (
        <div className="my-5 rounded-lg overflow-hidden border border-[var(--border-subtle)]">
          <div className="aspect-video">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${content.videoId}`}
              title={content.content}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
          {content.content && (
            <div className="px-4 py-2 bg-[var(--surface-raised)] border-t border-[var(--border-subtle)]">
              <p className="text-[var(--content-muted)] text-xs font-light">{content.content}</p>
            </div>
          )}
        </div>
      ) : null

    default:
      return null
  }
}
