'use client'

import { Play, ExternalLink, BookOpen } from 'lucide-react'
import type { Resource } from '@/types'

interface SuggestedVideoProps {
  videoResources: Resource[]
  nonVideoResources: Resource[]
  playingVideoUrl: string | null
  onPlayVideo: (url: string) => void
  getYouTubeId: (url: string) => string | null
}

export function SuggestedVideo({
  videoResources,
  nonVideoResources,
  playingVideoUrl,
  onPlayVideo,
  getYouTubeId,
}: SuggestedVideoProps) {
  if (!videoResources.length) return null

  const mainVideo = videoResources[0]
  const videoId = getYouTubeId(mainVideo.url)
  const isPlaying = playingVideoUrl === mainVideo.url

  return (
    <div className="mt-8 pt-8 border-t border-[var(--border-subtle)]">
      <p className="text-[10px] uppercase tracking-wider text-[var(--content-muted)] mb-3 flex items-center gap-1.5">
        <Play className="w-3 h-3 text-red-500" />
        Video Sugerido
      </p>

      {isPlaying && videoId ? (
        <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={mainVideo.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
      ) : (
        <div
          className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group bg-[var(--surface-raised)]"
          onClick={() =>
            videoId ? onPlayVideo(mainVideo.url) : window.open(mainVideo.url, '_blank')
          }
        >
          {videoId && (
            <img
              src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
              alt={mainVideo.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                ;(e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
              }}
            />
          )}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 group-hover:bg-black/40 transition-colors">
            <div className="w-14 h-14 flex items-center justify-center bg-red-600 rounded-full group-hover:scale-110 transition-transform mb-3">
              <Play className="w-6 h-6 text-[var(--content-primary)] ml-0.5" />
            </div>
            <p className="text-[var(--content-primary)] text-sm font-light text-center px-6 line-clamp-2">
              {mainVideo.title}
            </p>
            {mainVideo.description && (
              <p className="text-[var(--content-primary)]/60 text-xs mt-1 text-center px-8 line-clamp-1">
                {mainVideo.description}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mt-3">
        <div className="flex flex-wrap gap-2">
          {videoResources.slice(1).map((v, i) => (
            <button
              key={i}
              onClick={() => onPlayVideo(v.url)}
              className="inline-flex items-center gap-1.5 text-[11px] font-light px-3 py-1.5 border border-[var(--border-subtle)] text-[var(--content-secondary)] rounded-full hover:border-red-500/40 hover:text-red-400 transition-colors"
            >
              <Play className="w-2.5 h-2.5" />
              {v.title}
            </button>
          ))}
        </div>
        <a
          href={mainVideo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-light text-[var(--content-muted)] hover:text-[var(--accent)] transition-colors shrink-0 ml-3"
        >
          <ExternalLink className="w-3 h-3" />
          Ver en YouTube
        </a>
      </div>

      {nonVideoResources.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-[var(--border-subtle)]">
          {nonVideoResources.map((resource, i) => (
            <a
              key={i}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-light px-3 py-1.5 border border-[var(--border-subtle)] text-[var(--content-secondary)] rounded-full hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <BookOpen className="w-3 h-3" />
              {resource.title}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
