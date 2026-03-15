'use client'

import { useState } from 'react'
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  SpeakerHigh,
  Heart,
  ShareNetwork,
  MusicNote,
  VinylRecord,
  ArrowUpRight,
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { jomorEase } from '@/lib/motion'

interface Track {
  id: string
  title: string
  artist: string
  duration: string
  plays: number
  liked: boolean
}

// Coming soon placeholder tracks — will be replaced with real DB data
const mockTracks: Track[] = [
  { id: '1', title: 'Underground Anthem', artist: 'MC Raices', duration: '3:45', plays: 1234, liked: false },
  { id: '2', title: 'Callejero', artist: 'B-Flow', duration: '4:12', plays: 892, liked: true },
  { id: '3', title: 'Desde el Bronx', artist: 'DJ Scratch Master', duration: '3:28', plays: 2341, liked: false },
  { id: '4', title: 'Cypher Session', artist: 'La Crew', duration: '5:01', plays: 567, liked: false },
  { id: '5', title: 'Old School Vibes', artist: 'MC Veterano', duration: '4:33', plays: 1876, liked: true },
]

const CONTACT_EMAIL = 'sello@hiphopforlife.com'

function TrackRow({ track, index, isPlaying, onPlay }: { track: Track; index: number; isPlaying: boolean; onPlay: () => void }) {
  const [liked, setLiked] = useState(track.liked)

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
            <span className="text-sm text-[var(--content-muted)] font-light group-hover:hidden">
              {String(index + 1).padStart(2, '0')}
            </span>
          )}
          {!isPlaying && (
            <Play size={14} weight="fill" className="text-[var(--content-muted)] hidden group-hover:block" />
          )}
        </button>
      </div>

      {/* Track Info */}
      <div className="col-span-5 md:col-span-4 min-w-0">
        <h4 className={`font-light truncate ${isPlaying ? 'text-[var(--accent)]' : 'text-[var(--content-primary)]'}`}>
          {track.title}
        </h4>
        <p className="text-xs text-[var(--content-muted)] font-light truncate">{track.artist}</p>
      </div>

      {/* Duration */}
      <div className="hidden md:block col-span-2 text-sm text-[var(--content-muted)] font-light">
        {track.duration}
      </div>

      {/* Plays */}
      <div className="hidden md:block col-span-2 text-sm text-[var(--content-muted)] font-light">
        {track.plays.toLocaleString()}
      </div>

      {/* Actions */}
      <div className="col-span-6 md:col-span-3 flex items-center justify-end gap-2">
        <button
          onClick={() => setLiked(!liked)}
          className={`p-2 transition-colors duration-300 ${
            liked ? 'text-[var(--feedback-error)]' : 'text-[var(--content-muted)] hover:text-[var(--content-primary)]'
          }`}
        >
          <Heart size={16} weight={liked ? 'fill' : 'regular'} />
        </button>
        <button className="p-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-300">
          <ShareNetwork size={16} />
        </button>
      </div>
    </div>
  )
}

export default function SelloPage() {
  const [currentTrack, setCurrentTrack] = useState<string | null>('1')
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(75)

  const current = mockTracks.find(t => t.id === currentTrack)

  const handlePlay = (trackId: string) => {
    if (currentTrack === trackId) {
      setIsPlaying(!isPlaying)
    } else {
      setCurrentTrack(trackId)
      setIsPlaying(true)
    }
  }

  const stats = [
    { label: 'Tracks', value: '42' },
    { label: 'Artistas', value: '18' },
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
              <span className="self-start mt-3 text-[10px] px-2.5 py-1 rounded-full border border-amber-500/40 text-amber-400 font-light uppercase tracking-wider">
                Próximamente
              </span>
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
                <div className="w-24 h-24 bg-[var(--surface-overlay)] rounded-lg flex items-center justify-center flex-shrink-0">
                  <VinylRecord size={48} className={`text-[var(--content-muted)] ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '3s' }} />
                </div>

                <div className="flex-1 min-w-0">
                  <h2 className="text-2xl font-light text-[var(--content-primary)] truncate">
                    {current?.title || 'Selecciona un track'}
                  </h2>
                  <p className="text-[var(--content-muted)] font-light text-sm">{current?.artist || '—'}</p>

                  {/* Progress Bar */}
                  <div className="mt-6">
                    <div className="progress-bar h-1">
                      <div className="progress-bar-fill" style={{ width: '33%' }} />
                    </div>
                    <div className="flex justify-between text-[10px] text-[var(--content-muted)] font-light mt-2">
                      <span>1:23</span>
                      <span>{current?.duration || '0:00'}</span>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center gap-4 mt-4">
                    <button className="p-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-300">
                      <SkipBack size={16} />
                    </button>
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-10 h-10 bg-[var(--accent)] text-[var(--gray-950)] rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
                    >
                      {isPlaying ? <Pause size={16} weight="fill" /> : <Play size={16} weight="fill" className="ml-0.5" />}
                    </button>
                    <button className="p-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-300">
                      <SkipForward size={16} />
                    </button>
                    <div className="flex items-center gap-2 ml-4">
                      <SpeakerHigh size={14} className="text-[var(--content-muted)]" />
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={volume}
                        onChange={(e) => setVolume(Number(e.target.value))}
                        className="w-16 accent-[var(--accent)]"
                      />
                    </div>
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
              {stats.map((stat) => (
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

          {/* Table Header */}
          <div className="grid grid-cols-12 items-center gap-4 py-3 border-b border-[var(--border-subtle)] text-[10px] text-[var(--content-muted)] uppercase tracking-wider font-light">
            <div className="col-span-1">#</div>
            <div className="col-span-5 md:col-span-4">Titulo</div>
            <div className="hidden md:block col-span-2">Duracion</div>
            <div className="hidden md:block col-span-2">Plays</div>
            <div className="col-span-6 md:col-span-3 text-right">Acciones</div>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {mockTracks.map((track, index) => (
              <TrackRow
                key={track.id}
                track={track}
                index={index}
                isPlaying={currentTrack === track.id && isPlaying}
                onPlay={() => handlePlay(track.id)}
              />
            ))}
          </div>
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
                className="inline-flex items-center gap-3 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-3 hover:opacity-90 transition-opacity duration-400"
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
