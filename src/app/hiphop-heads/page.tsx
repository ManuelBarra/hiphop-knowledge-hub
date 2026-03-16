'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  InstagramLogo,
  YoutubeLogo,
  SoundcloudLogo,
  SpotifyLogo,
  Globe,
  MicrophoneStage,
  Disc,
  PersonSimpleRun,
  Grains,
  Brain,
  MusicNotes,
  Seal,
  X,
  CaretRight,
  MapPin,
} from '@phosphor-icons/react'
import { jomorEase } from '@/lib/motion'
import { FEATURED_ARTISTS, BRANCH_LABELS, getArtistsByBranch } from '@/data/artists'
import type { Artist } from '@/types'

// ────────────────────────────────────────────────────
// CONSTANTS
// ────────────────────────────────────────────────────

const BRANCH_FILTERS = [
  { value: 'all',        label: 'Todos',      icon: MicrophoneStage },
  { value: 'mcing',      label: 'MCing',      icon: MicrophoneStage },
  { value: 'djing',      label: 'DJing',      icon: Disc },
  { value: 'breaking',   label: 'Breaking',   icon: PersonSimpleRun },
  { value: 'graffiti',   label: 'Graffiti',   icon: Grains },
  { value: 'knowledge',  label: 'Knowledge',  icon: Brain },
  { value: 'production', label: 'Producción', icon: MusicNotes },
]

const BRANCH_COLORS: Record<string, string> = {
  mcing:      'text-amber-400 bg-amber-400/10 border-amber-400/20',
  djing:      'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  breaking:   'text-green-400 bg-green-400/10 border-green-400/20',
  graffiti:   'text-pink-400 bg-pink-400/10 border-pink-400/20',
  knowledge:  'text-violet-400 bg-violet-400/10 border-violet-400/20',
  production: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
}

const AVATAR_GRADIENTS = [
  'from-amber-500 to-orange-600',
  'from-cyan-500 to-blue-600',
  'from-green-500 to-emerald-600',
  'from-pink-500 to-rose-600',
  'from-violet-500 to-purple-600',
  'from-yellow-500 to-amber-600',
]

// ────────────────────────────────────────────────────
// ARTIST CARD
// ────────────────────────────────────────────────────

function ArtistCard({ artist, index, onClick }: {
  artist: Artist
  index: number
  onClick: () => void
}) {
  const gradient = AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length]
  const initial = artist.stageName[0].toUpperCase()

  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12, scale: 0.97 }}
      transition={{ duration: 0.4, ease: jomorEase, delay: (index % 6) * 0.05 }}
      onClick={onClick}
      className="group relative flex flex-col bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl overflow-hidden text-left hover:border-[var(--border-strong)] transition-all duration-500 hover:-translate-y-1"
    >
      {/* Avatar area */}
      <div className="relative h-40 overflow-hidden">
        {artist.avatarUrl ? (
          <Image
            src={artist.avatarUrl}
            alt={artist.stageName}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
            <span className="text-5xl font-extralight text-[var(--content-primary)]/80 select-none">{initial}</span>
          </div>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-raised)] via-transparent to-transparent opacity-80" />

        {/* Verified badge */}
        {artist.isVerified && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
            <Seal size={12} className="text-amber-400" weight="fill" />
            <span className="text-[10px] text-amber-400 font-light">Verificado</span>
          </div>
        )}

        {/* Branch tags */}
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
          {artist.branches.slice(0, 2).map((branch) => (
            <span
              key={branch}
              className={`text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full border font-light ${BRANCH_COLORS[branch]}`}
            >
              {BRANCH_LABELS[branch]}
            </span>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-1">
          <h3 className="text-base font-light text-[var(--content-primary)] leading-tight">{artist.stageName}</h3>
          <CaretRight
            size={14}
            className="text-[var(--content-tertiary)] group-hover:text-[var(--content-primary)] group-hover:translate-x-1 transition-all duration-300 mt-0.5 flex-shrink-0"
          />
        </div>

        {artist.city && (
          <p className="text-[11px] text-[var(--content-secondary)] flex items-center gap-1 mb-3">
            <MapPin size={10} weight="fill" />
            {artist.city}, {artist.country}
          </p>
        )}

        {artist.bio && (
          <p className="text-xs text-[var(--content-secondary)] font-light leading-relaxed line-clamp-2 flex-1">
            {artist.bio}
          </p>
        )}

        {/* Social quick links */}
        <div className="flex items-center gap-3 mt-4 pt-3 border-t border-[var(--border-default)]">
          {artist.instagram && (
            <a
              href={`https://instagram.com/${artist.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[var(--content-tertiary)] hover:text-pink-400 transition-colors"
            >
              <InstagramLogo size={16} />
            </a>
          )}
          {artist.youtube && (
            <a
              href={`https://youtube.com/@${artist.youtube}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[var(--content-tertiary)] hover:text-red-400 transition-colors"
            >
              <YoutubeLogo size={16} />
            </a>
          )}
          {artist.soundcloud && (
            <a
              href={`https://soundcloud.com/${artist.soundcloud}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[var(--content-tertiary)] hover:text-orange-400 transition-colors"
            >
              <SoundcloudLogo size={16} />
            </a>
          )}
          {artist.spotify && (
            <a
              href={`https://open.spotify.com/artist/${artist.spotify}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[var(--content-tertiary)] hover:text-green-400 transition-colors"
            >
              <SpotifyLogo size={16} />
            </a>
          )}

          {/* Tracks count */}
          {artist.tracks.length > 0 && (
            <span className="ml-auto text-[10px] text-[var(--content-tertiary)] font-light">
              {artist.tracks.length} {artist.tracks.length === 1 ? 'track' : 'tracks'}
            </span>
          )}
        </div>
      </div>
    </motion.button>
  )
}

// ────────────────────────────────────────────────────
// ARTIST MODAL
// ────────────────────────────────────────────────────

function ArtistModal({ artist, onClose }: { artist: Artist; onClose: () => void }) {
  const gradient = AVATAR_GRADIENTS[FEATURED_ARTISTS.indexOf(artist) % AVATAR_GRADIENTS.length]
  const initial = artist.stageName[0].toUpperCase()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.4, ease: jomorEase }}
        className="bg-[var(--surface-base)] border border-[var(--border-default)] rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero */}
        <div className="relative h-48 overflow-hidden rounded-t-3xl">
          {artist.avatarUrl ? (
            <Image src={artist.avatarUrl} alt={artist.stageName} fill sizes="672px" className="object-cover" />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${gradient}`} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-base)] via-[var(--surface-base)]/40 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
          >
            <X size={16} />
          </button>

          {/* Avatar initials if no image */}
          {!artist.avatarUrl && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-7xl font-extralight text-[var(--content-primary)]/60">{initial}</span>
            </div>
          )}
        </div>

        <div className="p-6 -mt-6 relative">
          {/* Name + verified */}
          <div className="flex items-start justify-between mb-1">
            <h2 className="text-3xl font-extralight text-[var(--content-primary)]">{artist.stageName}</h2>
            {artist.isVerified && (
              <div className="flex items-center gap-1.5 mt-2">
                <Seal size={18} className="text-amber-400" weight="fill" />
                <span className="text-xs text-amber-400">Verificado</span>
              </div>
            )}
          </div>

          {artist.city && (
            <p className="text-sm text-[var(--content-secondary)] flex items-center gap-1.5 mb-4">
              <MapPin size={12} weight="fill" />
              {artist.city}, {artist.country}
            </p>
          )}

          {/* Branches */}
          <div className="flex flex-wrap gap-2 mb-6">
            {artist.branches.map((branch) => (
              <span
                key={branch}
                className={`text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border font-light ${BRANCH_COLORS[branch]}`}
              >
                {BRANCH_LABELS[branch]}
              </span>
            ))}
          </div>

          {/* Bio */}
          {artist.bio && (
            <p className="text-sm text-[var(--content-primary)] font-light leading-relaxed mb-6">{artist.bio}</p>
          )}

          {/* Social links */}
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[var(--border-default)]">
            {artist.instagram && (
              <a
                href={`https://instagram.com/${artist.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[var(--content-secondary)] hover:text-pink-400 transition-colors"
              >
                <InstagramLogo size={18} />
                <span className="text-xs">@{artist.instagram}</span>
              </a>
            )}
            {artist.youtube && (
              <a
                href={`https://youtube.com/@${artist.youtube}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[var(--content-secondary)] hover:text-red-400 transition-colors"
              >
                <YoutubeLogo size={18} />
              </a>
            )}
            {artist.soundcloud && (
              <a
                href={`https://soundcloud.com/${artist.soundcloud}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[var(--content-secondary)] hover:text-orange-400 transition-colors"
              >
                <SoundcloudLogo size={18} />
              </a>
            )}
            {artist.spotify && (
              <a
                href={`https://open.spotify.com/artist/${artist.spotify}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[var(--content-secondary)] hover:text-green-400 transition-colors"
              >
                <SpotifyLogo size={18} />
              </a>
            )}
            {artist.website && (
              <a
                href={artist.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
              >
                <Globe size={18} />
              </a>
            )}
          </div>

          {/* Tracks */}
          {artist.tracks.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs uppercase tracking-widest text-[var(--content-secondary)] mb-3">Tracks</h3>
              <div className="space-y-2">
                {artist.tracks.map((track) => (
                  <a
                    key={track.id}
                    href={track.youtubeUrl || track.soundcloudUrl || track.spotifyUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 bg-[var(--surface-raised)] rounded-xl hover:bg-[var(--surface-overlay)] transition-colors group"
                  >
                    <div>
                      <p className="text-sm text-[var(--content-primary)] font-light">{track.title}</p>
                      <p className="text-xs text-[var(--content-secondary)]">
                        {track.genre} {track.releaseYear && `· ${track.releaseYear}`}
                      </p>
                    </div>
                    <YoutubeLogo size={16} className="text-[var(--content-tertiary)] group-hover:text-red-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Events */}
          {artist.events.length > 0 && (
            <div>
              <h3 className="text-xs uppercase tracking-widest text-[var(--content-secondary)] mb-3">Eventos</h3>
              <div className="space-y-2">
                {artist.events.map((event) => (
                  <div key={event.id} className="p-3 bg-[var(--surface-raised)] rounded-xl">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-[var(--content-primary)] font-light">{event.title}</p>
                        {event.venue && (
                          <p className="text-xs text-[var(--content-secondary)]">{event.venue}</p>
                        )}
                        <p className="text-xs text-[var(--content-secondary)]">
                          <MapPin size={10} className="inline mr-1" weight="fill" />
                          {event.city}, {event.country}
                        </p>
                      </div>
                      <span className="text-xs text-[var(--content-tertiary)] font-mono tabular-nums">
                        {new Date(event.eventDate).toLocaleDateString('es-AR', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    {event.ticketUrl && (
                      <a
                        href={event.ticketUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-xs text-amber-400 hover:text-amber-300 transition-colors"
                      >
                        Conseguir entradas →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

// ────────────────────────────────────────────────────
// PAGE
// ────────────────────────────────────────────────────

export default function HipHopHeadsPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null)

  const artists = getArtistsByBranch(activeFilter)

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-16 sm:pt-20 lg:pt-24 pb-16 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: jomorEase }}
          >
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-6">
              Comunidad
            </span>
            <h1 className="text-[clamp(2.5rem,5vw,5.5rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight">
              Hip Hop{' '}
              <span className="italic text-[var(--accent)]">Heads</span>
            </h1>
            <p className="mt-6 text-[var(--content-secondary)] font-light leading-relaxed text-lg max-w-2xl">
              MCers, DJs, writers, breakers y productores. La escena real documentada desde dentro, sin pasar por medios convencionales. Con foco en Latinoamérica.
            </p>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: jomorEase, delay: 0.3 }}
            className="h-px bg-[var(--border-default)] mt-12 origin-left"
          />
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 lg:px-12 pb-8">
        <div className="max-w-[90rem] mx-auto">
          <div className="flex flex-wrap gap-2">
            {BRANCH_FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`flex items-center gap-2 text-[11px] px-4 py-2 rounded-full uppercase tracking-wider font-light transition-all duration-300 ${
                  activeFilter === f.value
                    ? 'bg-[var(--accent)] text-[var(--content-inverse)]'
                    : 'border border-[var(--border-default)] text-[var(--content-muted)] hover:border-[var(--border-strong)] hover:text-[var(--content-primary)]'
                }`}
              >
                <f.icon size={12} />
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Artists Grid */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto">
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {artists.map((artist, i) => (
                <ArtistCard
                  key={artist.id}
                  artist={artist}
                  index={i}
                  onClick={() => setSelectedArtist(artist)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {artists.length === 0 && (
            <div className="py-24 text-center">
              <p className="text-[var(--content-muted)] font-light">
                Todavía no hay perfiles en esta rama. La escena está creciendo.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Join CTA */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="border border-[var(--border-subtle)] rounded-3xl p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-[11px] text-[var(--content-muted)] uppercase tracking-widest mb-3">¿Eres parte de la escena?</p>
              <h2 className="text-2xl font-extralight text-[var(--content-primary)] mb-2">Agrega tu perfil</h2>
              <p className="text-sm text-[var(--content-muted)] font-light max-w-md">
                Si haces MCing, DJing, Breaking, Graffiti, Conocimiento o Producción y quieres un perfil verificado en la plataforma, escríbenos. Sin filtros de fama.
              </p>
            </div>
            <a
              href="mailto:hola@hiphopknowledgehub.com"
              className="flex-shrink-0 inline-flex items-center gap-3 text-sm font-light text-[var(--content-inverse)] bg-[var(--accent)] rounded-full px-6 py-3 hover:opacity-90 transition-opacity"
            >
              <MicrophoneStage size={16} />
              Quiero mi perfil
            </a>
          </div>
        </div>
      </section>

      {/* Artist Modal */}
      <AnimatePresence>
        {selectedArtist && (
          <ArtistModal
            artist={selectedArtist}
            onClose={() => setSelectedArtist(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
