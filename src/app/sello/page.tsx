'use client'

import { useState, useEffect } from 'react'
import {
  Play,
  Pause,
  Heart,
  ShareNetwork,
  MusicNote,
  VinylRecord,
  ArrowUpRight,
  SpinnerGap,
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { jomorEase } from '@/lib/motion'

interface SelloTrack {
  id: string
  title: string
  artist: string
  isVerified: boolean
  coverUrl: string | null
  genre: string | null
  bpm: number | null
  releaseYear: number | null
  soundcloudUrl: string | null
  youtubeUrl: string | null
  spotifyUrl: string | null
  isForSale: boolean
  price: number | null
}

interface SelloStats {
  trackCount: number
  artistCount: number
}

const CONTACT_EMAIL = 'sello@hiphopforlife.com'

function ExternalLink({ url, label }: { url: string; label: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[10px] text-[var(--accent)] hover:underline font-light"
    >
      {label}
    </a>
  )
}

function TrackRow({
  track,
  index,
  isPlaying,
  onPlay,
}: {
  track: SelloTrack
  index: number
  isPlaying: boolean
  onPlay: () => void
}) {
  const [liked, setLiked] = useState(false)
  const externalUrl = track.soundcloudUrl || track.youtubeUrl || track.spotifyUrl

  return (
    <div
      className={`group grid grid-cols-12 items-center gap-4 py-5 transition-colors duration-300 ${
        isPlaying ? 'bg-[var(--surface-overlay)]/50' : ''
      }`}
    >
      {/* Number / Play */}
      <div className="col-span-1">
        <button onClick={onPlay} className="w-8 h-8 flex items-center justify-center">
          {isPlaying ? (
            <Pause size={14} weight="fill" className="text-[var(--accent)]" />
          ) : (
            <>
              <span className="text-sm text-[var(--content-muted)] font-light group-hover:hidden">
                {String(index + 1).padStart(2, '0')}
              </span>
              <Play
                size={14}
                weight="fill"
                className="text-[var(--content-muted)] hidden group-hover:block"
              />
            </>
          )}
        </button>
      </div>

      {/* Track Info */}
      <div className="col-span-5 md:col-span-4 min-w-0">
        <h4
          className={`font-light truncate ${isPlaying ? 'text-[var(--accent)]' : 'text-[var(--content-primary)]'}`}
        >
          {track.title}
        </h4>
        <p className="text-xs text-[var(--content-muted)] font-light truncate">
          {track.artist}
          {track.isVerified && (
            <span className="ml-1.5 text-[var(--accent)]">✓</span>
          )}
        </p>
      </div>

      {/* Genre / BPM */}
      <div className="hidden md:block col-span-2 text-sm text-[var(--content-muted)] font-light">
        {track.genre ?? '—'}
        {track.bpm && (
          <span className="block text-[10px] text-[var(--content-muted)]/60">
            {track.bpm} BPM
          </span>
        )}
      </div>

      {/* Year */}
      <div className="hidden md:block col-span-2 text-sm text-[var(--content-muted)] font-light">
        {track.releaseYear ?? '—'}
      </div>

      {/* Actions */}
      <div className="col-span-6 md:col-span-3 flex items-center justify-end gap-2">
        {externalUrl && <ExternalLink url={externalUrl} label="Escuchar" />}
        <button
          onClick={() => setLiked(!liked)}
          className={`p-2 transition-colors duration-300 ${
            liked
              ? 'text-[var(--feedback-error)]'
              : 'text-[var(--content-muted)] hover:text-[var(--content-primary)]'
          }`}
        >
          <Heart size={16} weight={liked ? 'fill' : 'regular'} />
        </button>
        <button
          onClick={() => {
            if (externalUrl) navigator.clipboard.writeText(externalUrl)
          }}
          className="p-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-300"
        >
          <ShareNetwork size={16} />
        </button>
      </div>
    </div>
  )
}

export default function SelloPage() {
  const [tracks, setTracks] = useState<SelloTrack[]>([])
  const [stats, setStats] = useState<SelloStats>({ trackCount: 0, artistCount: 0 })
  const [loading, setLoading] = useState(true)
  const [currentTrackId, setCurrentTrackId] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    fetch('/api/sello')
      .then(r => r.json())
      .then(data => {
        setTracks(data.tracks ?? [])
        setStats(data.stats ?? { trackCount: 0, artistCount: 0 })
        if (data.tracks?.length > 0) setCurrentTrackId(data.tracks[0].id)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const current = tracks.find(t => t.id === currentTrackId)

  const handlePlay = (trackId: string) => {
    if (currentTrackId === trackId) {
      setIsPlaying(!isPlaying)
    } else {
      setCurrentTrackId(trackId)
      setIsPlaying(true)
    }
  }

  const statsRow = [
    { label: 'Tracks', value: loading ? '—' : stats.trackCount.toString() },
    { label: 'Artistas', value: loading ? '—' : stats.artistCount.toString() },
    { label: 'Nuevo track', value: 'Cada viernes' },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-16 sm:pt-20 lg:pt-24 pb-24 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: jomorEase }}
          >
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-6">
              Comunidad
            </span>
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-[clamp(2.5rem,5vw,5.5rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight">
                Sello{' '}
                <span className="italic text-[var(--accent)]">Underground</span>
              </h1>
              {!loading && tracks.length === 0 && (
                <span className="self-start mt-3 text-[10px] px-2.5 py-1 rounded-full border border-[var(--accent)]/40 text-[var(--accent)] font-light uppercase tracking-wider">
                  Próximamente
                </span>
              )}
            </div>
            <div className="mt-8 max-w-xl">
              <p className="text-[var(--content-secondary)] font-light leading-relaxed">
                Musica exclusiva de artistas de la comunidad.
                Beats, instrumentales y tracks que mantienen viva la cultura.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: jomorEase, delay: 0.3 }}
            className="h-px bg-[var(--border-default)] mt-16 origin-left"
          />
        </div>
      </section>

      {/* Now Playing + Stats */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {/* Now Playing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: jomorEase }}
              className="md:col-span-2 py-10 md:pr-12 md:border-r border-[var(--border-subtle)]"
            >
              <span className="text-[10px] px-3 py-1 border border-[var(--accent)]/30 text-[var(--accent)] rounded-full uppercase tracking-wider font-light">
                Reproduciendo ahora
              </span>

              <div className="flex items-center gap-8 mt-8">
                <div className="w-24 h-24 bg-[var(--surface-overlay)] rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {current?.coverUrl ? (
                    <img src={current.coverUrl} alt={current.title} className="w-full h-full object-cover" />
                  ) : (
                    <VinylRecord
                      size={48}
                      className={`text-[var(--content-muted)] ${isPlaying ? 'animate-spin' : ''}`}
                      style={{ animationDuration: '3s' }}
                    />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h2 className="text-2xl font-light text-[var(--content-primary)] truncate">
                    {current?.title || 'Selecciona un track'}
                  </h2>
                  <p className="text-[var(--content-muted)] font-light text-sm">
                    {current?.artist || '—'}
                    {current?.isVerified && (
                      <span className="ml-1.5 text-[var(--accent)]">✓</span>
                    )}
                  </p>

                  {/* External listen link */}
                  {current && (current.soundcloudUrl || current.youtubeUrl || current.spotifyUrl) && (
                    <a
                      href={current.soundcloudUrl || current.youtubeUrl || current.spotifyUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 text-xs text-[var(--accent)] hover:underline font-light"
                    >
                      <MusicNote size={12} />
                      Escuchar en {current.soundcloudUrl ? 'SoundCloud' : current.youtubeUrl ? 'YouTube' : 'Spotify'}
                      <ArrowUpRight size={12} />
                    </a>
                  )}

                  {/* Controls */}
                  <div className="flex items-center gap-4 mt-6">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-10 h-10 bg-[var(--accent)] text-[var(--content-inverse)] rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
                    >
                      {isPlaying ? (
                        <Pause size={16} weight="fill" />
                      ) : (
                        <Play size={16} weight="fill" className="ml-0.5" />
                      )}
                    </button>
                    {current?.genre && (
                      <span className="text-[10px] px-2.5 py-1 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light">
                        {current.genre}
                      </span>
                    )}
                    {current?.bpm && (
                      <span className="text-[10px] text-[var(--content-muted)] font-light">
                        {current.bpm} BPM
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: jomorEase }}
              className="md:pl-12 divide-y divide-[var(--border-subtle)]"
            >
              {statsRow.map((stat) => (
                <div key={stat.label} className="py-6 first:pt-0 md:first:pt-6">
                  <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-2">
                    {stat.label}
                  </span>
                  <p className="text-xl font-light text-[var(--content-primary)]">{stat.value}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Track List */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="mb-8">
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em]">
              Todos los Tracks
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <SpinnerGap size={32} className="animate-spin text-[var(--accent)]" />
            </div>
          ) : tracks.length === 0 ? (
            <div className="text-center py-24 border-y border-[var(--border-subtle)]">
              <MusicNote size={48} className="text-[var(--content-muted)] mx-auto mb-4" />
              <h3 className="text-xl font-light text-[var(--content-primary)] mb-2">
                La discoteca esta vacia
              </h3>
              <p className="text-sm text-[var(--content-muted)] font-light">
                Se el primero en enviar tu musica al Sello Underground
              </p>
            </div>
          ) : (
            <>
              {/* Table Header */}
              <div className="grid grid-cols-12 items-center gap-4 py-3 border-b border-[var(--border-subtle)] text-[10px] text-[var(--content-muted)] uppercase tracking-wider font-light">
                <div className="col-span-1">#</div>
                <div className="col-span-5 md:col-span-4">Titulo</div>
                <div className="hidden md:block col-span-2">Genero</div>
                <div className="hidden md:block col-span-2">Año</div>
                <div className="col-span-6 md:col-span-3 text-right">Acciones</div>
              </div>

              <div className="divide-y divide-[var(--border-subtle)]">
                {tracks.map((track, index) => (
                  <TrackRow
                    key={track.id}
                    track={track}
                    index={index}
                    isPlaying={currentTrackId === track.id && isPlaying}
                    onPlay={() => handlePlay(track.id)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Submit CTA */}
      <section className="px-6 lg:px-12 pb-32">
        <div className="max-w-[90rem] mx-auto py-16 border-y border-[var(--border-subtle)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
                Participa
              </span>
              <h2 className="text-[clamp(1.5rem,3vw,2.75rem)] font-extralight text-[var(--content-primary)] tracking-tight mb-4">
                Tienes musica que{' '}
                <span className="italic text-[var(--accent)]">compartir?</span>
              </h2>
              <p className="text-[var(--content-secondary)] font-light leading-relaxed max-w-lg">
                Si eres artista y quieres que tu musica forme parte del Sello Underground,
                envianos tu material.
              </p>
            </div>
            <div className="flex justify-start md:justify-end">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Quiero%20enviar%20mi%20m%C3%BAsica&body=Hola%2C%20soy%20artista%20y%20me%20gustar%C3%ADa%20que%20mi%20m%C3%BAsica%20forme%20parte%20del%20Sello%20Underground.`}
                className="inline-flex items-center gap-3 text-sm font-light text-[var(--content-inverse)] bg-[var(--accent)] rounded-full px-6 py-3 hover:opacity-90 transition-opacity duration-400"
              >
                Enviar mi musica
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
