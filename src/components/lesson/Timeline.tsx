'use client'

import type { TimelineEvent } from '@/types'

interface TimelineProps {
  title?: string
  events: TimelineEvent[]
}

export function Timeline({ title, events }: TimelineProps) {
  // Ordenar eventos por ano
  const sortedEvents = [...events].sort((a, b) => a.year - b.year)

  return (
    <div className="my-6">
      {title && (
        <h4 className="text-sm font-semibold text-gray-400 mb-4">{title}</h4>
      )}
      <div className="relative">
        {/* Linea vertical */}
        <div className="absolute left-[60px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-purple-500/50 to-transparent" />

        {/* Eventos */}
        <div className="space-y-4">
          {sortedEvents.map((event, index) => (
            <div key={index} className="flex items-start gap-4 group">
              {/* Ano */}
              <div className="w-[50px] flex-shrink-0 text-right">
                <span className="text-sm font-bold text-purple-400">
                  {event.year}
                </span>
              </div>

              {/* Punto */}
              <div className="relative flex-shrink-0">
                <div className="w-4 h-4 rounded-full bg-purple-500 border-2 border-black group-hover:scale-125 transition-transform" />
              </div>

              {/* Evento */}
              <div className="flex-1 pb-4">
                <p className="text-sm text-gray-300 group-hover:text-[var(--content-primary)] transition-colors">
                  {event.event}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
