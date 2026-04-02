'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MicrophoneStage, Disc, PersonSimpleRun, Grains, Brain, MusicNotes,
  Plus, Trash, SpinnerGap, Check, Warning, CalendarBlank, Link,
  InstagramLogo, YoutubeLogo, SoundcloudLogo, SpotifyLogo, Globe,
  PencilSimple, X,
} from '@phosphor-icons/react'
import { jomorEase } from '@/lib/motion'

// ────────────────────────────────────────────────────
// TYPES
// ────────────────────────────────────────────────────

interface ArtistProfile {
  id: string
  stageName: string
  bio?: string
  city?: string
  country?: string
  branches: string[]
  instagram?: string
  soundcloud?: string
  spotify?: string
  youtube?: string
  website?: string
  avatarUrl?: string
}

interface Track {
  id: string
  title: string
  youtubeUrl?: string
  soundcloudUrl?: string
  spotifyUrl?: string
  genre?: string
  releaseYear?: number
}

interface ArtistEvent {
  id: string
  title: string
  venue?: string
  city?: string
  country?: string
  eventDate: string
  ticketUrl?: string
  isOnline: boolean
}

const BRANCH_OPTIONS = [
  { value: 'mcing', label: 'MCing', icon: MicrophoneStage },
  { value: 'djing', label: 'DJing', icon: Disc },
  { value: 'breaking', label: 'Breaking', icon: PersonSimpleRun },
  { value: 'graffiti', label: 'Graffiti', icon: Grains },
  { value: 'knowledge', label: 'Knowledge', icon: Brain },
  { value: 'production', label: 'Producción', icon: MusicNotes },
]

// ────────────────────────────────────────────────────
// TABS
// ────────────────────────────────────────────────────

type Tab = 'profile' | 'tracks' | 'events'

// ────────────────────────────────────────────────────
// PROFILE FORM
// ────────────────────────────────────────────────────

function ProfileForm({ profile, onSave }: { profile: ArtistProfile; onSave: (p: ArtistProfile) => void }) {
  const [form, setForm] = useState(profile)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  const toggle = (branch: string) => {
    setForm((prev) => ({
      ...prev,
      branches: prev.branches.includes(branch)
        ? prev.branches.filter((b) => b !== branch)
        : [...prev.branches, branch],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const res = await fetch('/api/artist/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    setSaving(false)

    if (res.ok) {
      const updated = await res.json()
      onSave(updated)
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } else {
      const data = await res.json()
      setError(data.error || 'Error al guardar')
    }
  }

  const field = (key: keyof ArtistProfile, label: string, placeholder: string, icon?: React.ReactNode) => (
    <div>
      <label className="block text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-2">{label}</label>
      <div className="relative">
        {icon && <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--content-muted)]">{icon}</span>}
        <input
          type="text"
          value={(form[key] as string) ?? ''}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          placeholder={placeholder}
          className={`w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-3 text-sm font-light text-[var(--content-primary)] placeholder-[var(--content-muted)] focus:outline-none focus:border-[var(--border-default)] transition-colors ${icon ? 'pl-11 pr-4' : 'px-4'}`}
        />
      </div>
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {field('stageName', 'Nombre artístico *', 'Tu tag / nombre en la escena')}

      <div>
        <label className="block text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-2">Bio</label>
        <textarea
          value={form.bio ?? ''}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
          placeholder="Cuéntanos tu historia en la escena..."
          rows={4}
          className="w-full bg-transparent border border-[var(--border-subtle)] rounded-2xl py-3 px-4 text-sm font-light text-[var(--content-primary)] placeholder-[var(--content-muted)] focus:outline-none focus:border-[var(--border-default)] transition-colors resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {field('city', 'Ciudad', 'Buenos Aires')}
        {field('country', 'País', 'Argentina')}
      </div>

      <div>
        <label className="block text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-3">Ramas</label>
        <div className="flex flex-wrap gap-2">
          {BRANCH_OPTIONS.map(({ value, label, icon: Icon }) => {
            const active = form.branches.includes(value)
            return (
              <button
                key={value}
                type="button"
                onClick={() => toggle(value)}
                className={`flex items-center gap-2 text-xs px-4 py-2 rounded-full border transition-all duration-200 ${
                  active
                    ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--gray-950)]'
                    : 'border-[var(--border-default)] text-[var(--content-muted)] hover:border-[var(--border-strong)]'
                }`}
              >
                <Icon size={12} />
                {label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field('instagram', 'Instagram', 'nombredeusuario', <InstagramLogo size={15} />)}
        {field('youtube', 'YouTube', '@canal', <YoutubeLogo size={15} />)}
        {field('soundcloud', 'SoundCloud', 'nombredeusuario', <SoundcloudLogo size={15} />)}
        {field('spotify', 'Spotify (Artist ID)', 'id del artista', <SpotifyLogo size={15} />)}
        {field('website', 'Sitio web', 'https://...', <Globe size={15} />)}
        {field('avatarUrl', 'URL de foto de perfil', 'https://...', <Link size={15} />)}
      </div>

      {error && (
        <p className="text-[var(--feedback-error)] text-sm flex items-center gap-2">
          <Warning size={16} /> {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="flex items-center gap-2 bg-[var(--accent)] text-[var(--gray-950)] text-sm font-light py-3 px-6 rounded-full hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {saving ? (
          <><SpinnerGap size={16} className="animate-spin" /> Guardando...</>
        ) : saved ? (
          <><Check size={16} /> Guardado</>
        ) : (
          <><PencilSimple size={16} /> Guardar cambios</>
        )}
      </button>
    </form>
  )
}

// ────────────────────────────────────────────────────
// TRACKS MANAGER
// ────────────────────────────────────────────────────

function TracksManager() {
  const [tracks, setTracks] = useState<Track[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', youtubeUrl: '', genre: '', releaseYear: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/artist/tracks')
      .then((r) => r.json())
      .then((data) => { setTracks(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const res = await fetch('/api/artist/tracks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        releaseYear: form.releaseYear ? parseInt(form.releaseYear) : null,
      }),
    })

    setSaving(false)

    if (res.ok) {
      const created = await res.json()
      setTracks((prev) => [created, ...prev])
      setForm({ title: '', youtubeUrl: '', genre: '', releaseYear: '' })
      setShowForm(false)
    } else {
      const data = await res.json()
      setError(data.error || 'Error al agregar')
    }
  }

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/artist/tracks/${id}`, { method: 'DELETE' })
    if (res.ok) setTracks((prev) => prev.filter((t) => t.id !== id))
  }

  if (loading) return <div className="py-12 flex justify-center"><SpinnerGap size={24} className="animate-spin text-[var(--accent)]" /></div>

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[var(--content-muted)] font-light">{tracks.length} {tracks.length === 1 ? 'track' : 'tracks'}</p>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 text-xs border border-[var(--border-default)] rounded-full px-4 py-2 hover:border-[var(--border-strong)] transition-colors"
        >
          {showForm ? <X size={12} /> : <Plus size={12} />}
          {showForm ? 'Cancelar' : 'Agregar track'}
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAdd}
            className="border border-[var(--border-subtle)] rounded-2xl p-5 space-y-3 overflow-hidden"
          >
            <input type="text" placeholder="Título del track *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-2.5 px-4 text-sm font-light focus:outline-none focus:border-[var(--border-default)] transition-colors" />
            <input type="url" placeholder="URL de YouTube (https://youtube.com/watch?v=...)" value={form.youtubeUrl} onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })} className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-2.5 px-4 text-sm font-light focus:outline-none focus:border-[var(--border-default)] transition-colors" />
            <div className="grid grid-cols-2 gap-3">
              <input type="text" placeholder="Género (boom-bap, trap...)" value={form.genre} onChange={(e) => setForm({ ...form, genre: e.target.value })} className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-2.5 px-4 text-sm font-light focus:outline-none focus:border-[var(--border-default)] transition-colors" />
              <input type="number" placeholder="Año de lanzamiento" value={form.releaseYear} onChange={(e) => setForm({ ...form, releaseYear: e.target.value })} min="1970" max="2030" className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-2.5 px-4 text-sm font-light focus:outline-none focus:border-[var(--border-default)] transition-colors" />
            </div>
            {error && <p className="text-[var(--feedback-error)] text-xs">{error}</p>}
            <button type="submit" disabled={saving} className="flex items-center gap-2 bg-[var(--accent)] text-[var(--gray-950)] text-xs py-2.5 px-5 rounded-full hover:opacity-90 disabled:opacity-50">
              {saving ? <SpinnerGap size={14} className="animate-spin" /> : <Plus size={14} />}
              Agregar
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-2">
        {tracks.map((track) => (
          <div key={track.id} className="flex items-center justify-between p-4 bg-[var(--surface-raised)] rounded-xl group">
            <div>
              <p className="text-sm font-light text-[var(--content-primary)]">{track.title}</p>
              <p className="text-xs text-[var(--content-muted)]">
                {[track.genre, track.releaseYear].filter(Boolean).join(' · ')}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {track.youtubeUrl && (
                <a href={track.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--content-tertiary)] hover:text-red-400 transition-colors">
                  <YoutubeLogo size={16} />
                </a>
              )}
              <button onClick={() => handleDelete(track.id)} className="text-[var(--content-tertiary)] hover:text-[var(--feedback-error)] transition-colors opacity-0 group-hover:opacity-100">
                <Trash size={15} />
              </button>
            </div>
          </div>
        ))}
        {tracks.length === 0 && (
          <p className="text-center text-sm text-[var(--content-muted)] py-8">Sin tracks todavía. Agrega tu primera música.</p>
        )}
      </div>
    </div>
  )
}

// ────────────────────────────────────────────────────
// EVENTS MANAGER
// ────────────────────────────────────────────────────

function EventsManager() {
  const [events, setEvents] = useState<ArtistEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', venue: '', city: '', country: '', eventDate: '', ticketUrl: '', isOnline: false })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/artist/events')
      .then((r) => r.json())
      .then((data) => { setEvents(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const res = await fetch('/api/artist/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    setSaving(false)

    if (res.ok) {
      const created = await res.json()
      setEvents((prev) => [...prev, created].sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime()))
      setForm({ title: '', venue: '', city: '', country: '', eventDate: '', ticketUrl: '', isOnline: false })
      setShowForm(false)
    } else {
      const data = await res.json()
      setError(data.error || 'Error al agregar')
    }
  }

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/artist/events/${id}`, { method: 'DELETE' })
    if (res.ok) setEvents((prev) => prev.filter((e) => e.id !== id))
  }

  if (loading) return <div className="py-12 flex justify-center"><SpinnerGap size={24} className="animate-spin text-[var(--accent)]" /></div>

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[var(--content-muted)] font-light">{events.length} {events.length === 1 ? 'evento' : 'eventos'}</p>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 text-xs border border-[var(--border-default)] rounded-full px-4 py-2 hover:border-[var(--border-strong)] transition-colors"
        >
          {showForm ? <X size={12} /> : <CalendarBlank size={12} />}
          {showForm ? 'Cancelar' : 'Agregar evento'}
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAdd}
            className="border border-[var(--border-subtle)] rounded-2xl p-5 space-y-3 overflow-hidden"
          >
            <input type="text" placeholder="Nombre del evento *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-2.5 px-4 text-sm font-light focus:outline-none focus:border-[var(--border-default)] transition-colors" />
            <input type="text" placeholder="Venue / lugar" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-2.5 px-4 text-sm font-light focus:outline-none focus:border-[var(--border-default)] transition-colors" />
            <div className="grid grid-cols-2 gap-3">
              <input type="text" placeholder="Ciudad" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-2.5 px-4 text-sm font-light focus:outline-none focus:border-[var(--border-default)] transition-colors" />
              <input type="text" placeholder="País" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-2.5 px-4 text-sm font-light focus:outline-none focus:border-[var(--border-default)] transition-colors" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-[var(--content-muted)] uppercase tracking-wider mb-1.5">Fecha *</label>
                <input type="date" value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} required className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-2.5 px-4 text-sm font-light focus:outline-none focus:border-[var(--border-default)] transition-colors" />
              </div>
              <input type="url" placeholder="URL de entradas" value={form.ticketUrl} onChange={(e) => setForm({ ...form, ticketUrl: e.target.value })} className="w-full bg-transparent border border-[var(--border-subtle)] rounded-full py-2.5 px-4 text-sm font-light focus:outline-none focus:border-[var(--border-default)] transition-colors mt-auto" />
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={form.isOnline} onChange={(e) => setForm({ ...form, isOnline: e.target.checked })} className="w-4 h-4 rounded" />
              <span className="text-xs text-[var(--content-secondary)] font-light">Evento online</span>
            </label>
            {error && <p className="text-[var(--feedback-error)] text-xs">{error}</p>}
            <button type="submit" disabled={saving} className="flex items-center gap-2 bg-[var(--accent)] text-[var(--gray-950)] text-xs py-2.5 px-5 rounded-full hover:opacity-90 disabled:opacity-50">
              {saving ? <SpinnerGap size={14} className="animate-spin" /> : <CalendarBlank size={14} />}
              Agregar
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-2">
        {events.map((event) => (
          <div key={event.id} className="flex items-start justify-between p-4 bg-[var(--surface-raised)] rounded-xl group">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-light text-[var(--content-primary)]">{event.title}</p>
              <p className="text-xs text-[var(--content-muted)]">
                {[event.venue, event.city, event.country].filter(Boolean).join(' · ')}
              </p>
              <p className="text-xs text-[var(--content-tertiary)] font-mono mt-0.5">
                {new Date(event.eventDate).toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' })}
              </p>
            </div>
            <button onClick={() => handleDelete(event.id)} className="text-[var(--content-tertiary)] hover:text-[var(--feedback-error)] transition-colors opacity-0 group-hover:opacity-100 ml-3 mt-0.5">
              <Trash size={15} />
            </button>
          </div>
        ))}
        {events.length === 0 && (
          <p className="text-center text-sm text-[var(--content-muted)] py-8">Sin eventos programados todavía.</p>
        )}
      </div>
    </div>
  )
}

// ────────────────────────────────────────────────────
// PAGE
// ────────────────────────────────────────────────────

export default function ArtistDashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<Tab>('profile')
  const [profile, setProfile] = useState<ArtistProfile | null>(null)
  const [loadingProfile, setLoadingProfile] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
      return
    }
    if (status === 'authenticated' && !session.user.isArtist) {
      router.push('/profile')
      return
    }
    if (status === 'authenticated') {
      fetch('/api/artist/profile')
        .then((r) => r.json())
        .then((data) => { setProfile(data); setLoadingProfile(false) })
        .catch(() => setLoadingProfile(false))
    }
  }, [status, session, router])

  if (status === 'loading' || loadingProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <SpinnerGap size={32} className="animate-spin text-[var(--accent)]" />
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <Warning size={32} className="text-[var(--feedback-error)] mx-auto mb-4" />
          <p className="text-[var(--content-muted)]">No se pudo cargar el perfil de artista.</p>
        </div>
      </div>
    )
  }

  const TABS: { id: Tab; label: string }[] = [
    { id: 'profile', label: 'Perfil' },
    { id: 'tracks', label: 'Música' },
    { id: 'events', label: 'Eventos' },
  ]

  return (
    <div className="min-h-screen px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: jomorEase }}
        className="max-w-2xl mx-auto"
      >
        {/* Header */}
        <div className="mb-10">
          <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-2">
            Hip Hop Heads
          </span>
          <h1 className="text-3xl font-extralight text-[var(--content-primary)]">
            {profile.stageName}
          </h1>
          <p className="text-sm text-[var(--content-muted)] font-light mt-1">
            Gestiona tu perfil en la escena
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b border-[var(--border-subtle)]">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-sm font-light transition-all duration-200 -mb-px border-b-2 ${
                activeTab === tab.id
                  ? 'border-[var(--accent)] text-[var(--content-primary)]'
                  : 'border-transparent text-[var(--content-muted)] hover:text-[var(--content-secondary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'profile' && profile && (
              <ProfileForm profile={profile} onSave={setProfile} />
            )}
            {activeTab === 'tracks' && <TracksManager />}
            {activeTab === 'events' && <EventsManager />}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
