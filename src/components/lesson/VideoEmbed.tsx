'use client'

import { useState } from 'react'
import { Play, ArrowSquareOut } from '@phosphor-icons/react'

interface VideoEmbedProps {
  videoId?: string
  url?: string
  title?: string
}

export function VideoEmbed({ videoId, url, title }: VideoEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  // Extraer videoId de URL si no se proporciona directamente
  const extractVideoId = (url: string): string | null => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /vimeo\.com\/(\d+)/
    ]

    for (const pattern of patterns) {
      const match = url.match(pattern)
      if (match) return match[1]
    }
    return null
  }

  const id = videoId || (url ? extractVideoId(url) : null)

  if (!id && !url) {
    return null
  }

  // Si no podemos embeber, mostrar link externo
  if (!id) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-3 bg-red-600/20 border border-red-500/30 rounded-lg text-red-400 hover:bg-red-600/30 transition-colors"
      >
        <Play size={20} weight="fill" />
        <span>Ver video: {title || 'Video externo'}</span>
        <ArrowSquareOut size={16} className="ml-auto" />
      </a>
    )
  }

  // Thumbnail placeholder antes de cargar
  if (!isLoaded) {
    return (
      <div
        className="relative aspect-video bg-gray-800 rounded-lg overflow-hidden cursor-pointer group"
        onClick={() => setIsLoaded(true)}
      >
        <img
          src={`https://img.youtube.com/vi/${id}/maxresdefault.jpg`}
          alt={title || 'Video thumbnail'}
          className="w-full h-full object-cover"
          onError={e => {
            // Fallback a thumbnail de menor calidad
            (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition-colors">
          <div className="w-16 h-16 flex items-center justify-center bg-red-600 rounded-full group-hover:scale-110 transition-transform">
            <Play size={32} className="text-[var(--content-primary)] ml-1" weight="fill" />
          </div>
        </div>
        {title && (
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
            <p className="text-sm font-medium text-[var(--content-primary)]">{title}</p>
          </div>
        )}
      </div>
    )
  }

  // Iframe embebido
  return (
    <div className="relative aspect-video rounded-lg overflow-hidden">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title || 'Video'}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
      />
    </div>
  )
}
