'use client'

import { useState } from 'react'
import {
  Quote,
  List,
  Lightbulb,
  AlertTriangle,
  Dumbbell,
  Target,
  Timer,
  Download,
  Presentation,
  Maximize2,
  X,
} from 'lucide-react'
import type { LessonContent } from '@/types'

function PptEmbedBlock({ content }: { content: LessonContent }) {
  const [open, setOpen] = useState(false)
  if (!content.pptSrc) return null
  const pdfSrc = content.pptSrc.replace(/\.pptx$/, '.pdf')

  return (
    <>
      {/* Card trigger */}
      <div className="my-5 rounded-lg border border-[var(--border-subtle)] overflow-hidden">
        <div className="px-5 py-5 bg-[var(--surface-raised)] flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-[var(--accent)]/10 flex items-center justify-center shrink-0">
            <Presentation className="w-5 h-5 text-[var(--accent)]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase tracking-[0.12em] text-[var(--content-muted)] mb-1">Presentación</p>
            <p className="text-[var(--content-primary)] text-sm font-light leading-snug">{content.content}</p>
          </div>
        </div>
        <div className="px-5 pb-5 bg-[var(--surface-raised)] flex items-center gap-3">
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 text-xs font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-4 py-2 hover:opacity-90 transition-opacity"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Ver presentación
          </button>
          <a
            href={content.pptSrc}
            download
            className="inline-flex items-center gap-1.5 text-xs font-light text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            .pptx
          </a>
        </div>
      </div>

      {/* Full-screen modal */}
      {open && (
        <div
          className="fixed inset-0 z-[200] bg-black/90 flex flex-col"
          onClick={(e) => { if (e.target === e.currentTarget) setOpen(false) }}
        >
          {/* Modal header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2">
              <Presentation className="w-4 h-4 text-[var(--accent)]" />
              <span className="text-white/70 text-sm font-light">{content.content}</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={content.pptSrc}
                download
                className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/40 hover:text-white/80 transition-colors font-light"
              >
                <Download className="w-3.5 h-3.5" />
                Descargar
              </a>
              <button
                onClick={() => setOpen(false)}
                className="text-white/40 hover:text-white transition-colors"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* PDF viewer */}
          <iframe
            src={pdfSrc}
            title={content.content}
            className="flex-1 w-full"
          />
        </div>
      )}
    </>
  )
}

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

    case 'table':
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

    case 'local_video':
      return content.videoSrc ? (
        <div className="my-5 rounded-lg overflow-hidden border border-[var(--border-subtle)]">
          <video
            src={content.videoSrc}
            title={content.content}
            controls
            preload="metadata"
            className="w-full"
            style={{ maxHeight: '480px' }}
          />
          {content.content && (
            <div className="px-4 py-2 bg-[var(--surface-raised)] border-t border-[var(--border-subtle)]">
              <p className="text-[var(--content-muted)] text-xs font-light">{content.content}</p>
            </div>
          )}
        </div>
      ) : null

    case 'ppt_embed':
      return <PptEmbedBlock content={content} />

    default:
      return null
  }
}
