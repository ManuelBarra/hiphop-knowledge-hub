'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Clock, ArrowUpRight, CaretDown, CaretUp, YoutubeLogo } from '@phosphor-icons/react'

// ════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════

export interface VideoReferenceData {
  url: string
  title: string
  timestamp?: string
  description: string
  duration?: string
}

interface VideoReferenceProps {
  videos: VideoReferenceData[]
  className?: string
}

// ════════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════════

function getYouTubeId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : null
}

function getYouTubeThumbnail(url: string): string {
  const videoId = getYouTubeId(url)
  return videoId ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` : ''
}

// ════════════════════════════════════════════════════════════════
// COMPONENT
// ════════════════════════════════════════════════════════════════

export default function VideoReference({ videos, className = '' }: VideoReferenceProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const [playingIndex, setPlayingIndex] = useState<number | null>(null)

  if (videos.length === 0) return null

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <YoutubeLogo size={20} className="text-red-500" weight="fill" />
        <h3 className="text-sm font-medium text-[var(--content-secondary)] uppercase tracking-wider">
          Videos Recomendados
        </h3>
      </div>

      <div className="space-y-3">
        {videos.map((video, index) => {
          const isExpanded = expandedIndex === index
          const isPlaying = playingIndex === index
          const videoId = getYouTubeId(video.url)

          return (
            <motion.div
              key={index}
              className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl overflow-hidden"
              initial={false}
              animate={{ borderColor: isExpanded ? 'var(--accent)' : 'var(--border-default)' }}
            >
              {/* Header - Always visible */}
              <button
                onClick={() => setExpandedIndex(isExpanded ? null : index)}
                className="w-full flex items-center gap-4 p-4 text-left hover:bg-[var(--surface-overlay)]/50 transition-colors"
              >
                {/* Thumbnail */}
                <div className="relative w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-[var(--surface-overlay)]">
                  {videoId && (
                    <img
                      src={getYouTubeThumbnail(video.url)}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <Play size={20} className="text-[var(--content-primary)]" weight="fill" />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-[var(--content-primary)] line-clamp-1">
                    {video.title}
                  </h4>
                  <div className="flex items-center gap-3 mt-1 text-xs text-[var(--content-muted)]">
                    {video.timestamp && (
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {video.timestamp}
                      </span>
                    )}
                    {video.duration && (
                      <span>{video.duration}</span>
                    )}
                  </div>
                </div>

                {/* Expand icon */}
                <div className="text-[var(--content-muted)]">
                  {isExpanded ? <CaretUp size={16} /> : <CaretDown size={16} />}
                </div>
              </button>

              {/* Expanded content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 space-y-4">
                      {/* Description */}
                      <p className="text-sm text-[var(--content-secondary)] leading-relaxed">
                        {video.description}
                      </p>

                      {/* Video embed or link */}
                      {isPlaying && videoId ? (
                        <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
                          <iframe
                            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1${video.timestamp ? `&start=${parseTimestamp(video.timestamp)}` : ''}`}
                            title={video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 w-full h-full"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setPlayingIndex(index)}
                            className="flex items-center gap-2 px-4 py-2 bg-red-500 text-[var(--content-primary)] rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
                          >
                            <Play size={16} weight="fill" />
                            Ver aquí
                          </button>
                          <a
                            href={video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 border border-[var(--border-default)] text-[var(--content-secondary)] rounded-lg text-sm hover:border-[var(--border-strong)] hover:text-[var(--content-primary)] transition-colors"
                          >
                            <ArrowUpRight size={16} />
                            Abrir en YouTube
                          </a>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

// Parse timestamp like "1:30" or "1:30:00" to seconds
function parseTimestamp(timestamp: string): number {
  const parts = timestamp.split(':').map(Number)
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2]
  } else if (parts.length === 2) {
    return parts[0] * 60 + parts[1]
  }
  return 0
}
