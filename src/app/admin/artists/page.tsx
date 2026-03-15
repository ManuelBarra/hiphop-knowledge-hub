'use client'

import { useState, useEffect } from 'react'
import {
  SpinnerGap, CaretLeft, CaretRight, MagnifyingGlass,
  CheckCircle, XCircle, Trash,
} from '@phosphor-icons/react'

type Artist = {
  id: string
  stageName: string
  bio: string | null
  city: string | null
  country: string | null
  branches: string
  isVerified: boolean
  isActive: boolean
  avatarUrl: string | null
  instagram: string | null
  soundcloud: string | null
  spotify: string | null
  youtube: string | null
  createdAt: string
  user: { name: string | null; email: string }
}

export default function AdminArtistsPage() {
  const [artists, setArtists] = useState<Artist[]>([])
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 })
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    loadArtists(1)
  }, [])

  const loadArtists = async (page = 1) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '20',
        ...(search && { search }),
      })
      const res = await fetch(`/api/admin/artists?${params}`)
      const data = await res.json()
      setArtists(data.artists)
      setPagination(data.pagination)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const toggleField = async (artistId: string, field: 'isVerified' | 'isActive', current: boolean) => {
    await fetch('/api/admin/artists', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ artistId, [field]: !current }),
    })
    loadArtists(pagination.page)
  }

  const deleteArtist = async (id: string) => {
    if (!confirm('¿Eliminar este perfil de artista?')) return
    await fetch(`/api/admin/artists?id=${id}`, { method: 'DELETE' })
    loadArtists(pagination.page)
  }

  const parseBranches = (branches: string): string => {
    try {
      const arr = JSON.parse(branches)
      return Array.isArray(arr) ? arr.join(', ') : branches
    } catch {
      return branches
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--content-primary)]">Hip Hop Heads</h1>
        <span className="text-sm text-[var(--content-secondary)]">{pagination.total} artistas</span>
      </div>

      {/* Search */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <MagnifyingGlass size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--content-secondary)]" />
          <input
            type="text"
            placeholder="Buscar artista o ciudad..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && loadArtists(1)}
            className="w-full bg-[var(--surface-raised)] border border-[var(--border-strong)] rounded-lg pl-9 pr-4 py-2 text-sm text-[var(--content-primary)] placeholder-zinc-500 focus:outline-none focus:border-purple-500"
          />
        </div>
        <button
          onClick={() => loadArtists(1)}
          className="bg-purple-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-600 transition-colors"
        >
          Buscar
        </button>
      </div>

      {/* Table */}
      <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-12">
            <SpinnerGap size={24} className="text-purple-500 animate-spin" />
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--border-default)]">
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Artista</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Ramas</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Ciudad</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Verificado</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Activo</th>
                <th className="text-right text-xs text-[var(--content-secondary)] font-medium p-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {artists.map(artist => (
                <tr key={artist.id} className="border-b border-[var(--border-subtle)] hover:bg-[var(--border-subtle)]">
                  <td className="p-4">
                    <p className="text-sm font-medium text-[var(--content-primary)]">{artist.stageName}</p>
                    <p className="text-xs text-[var(--content-secondary)]">{artist.user.email}</p>
                  </td>
                  <td className="p-4 text-xs text-[var(--content-secondary)]">
                    {parseBranches(artist.branches) || '—'}
                  </td>
                  <td className="p-4 text-sm text-[var(--content-secondary)]">
                    {[artist.city, artist.country].filter(Boolean).join(', ') || '—'}
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleField(artist.id, 'isVerified', artist.isVerified)}
                      className={`flex items-center gap-1 text-xs px-2 py-1 rounded transition-colors ${
                        artist.isVerified
                          ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30'
                          : 'bg-[var(--surface-overlay)] text-[var(--content-secondary)] hover:border-blue-400 border border-transparent'
                      }`}
                    >
                      {artist.isVerified ? <CheckCircle size={12} weight="fill" /> : <XCircle size={12} />}
                      {artist.isVerified ? 'Verificado' : 'No verificado'}
                    </button>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleField(artist.id, 'isActive', artist.isActive)}
                      className={`text-xs px-2 py-1 rounded transition-colors ${
                        artist.isActive
                          ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                          : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                      }`}
                    >
                      {artist.isActive ? 'Activo' : 'Inactivo'}
                    </button>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => deleteArtist(artist.id)}
                      className="p-1.5 text-red-400 hover:bg-red-500/10 rounded transition-colors"
                    >
                      <Trash size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="flex items-center justify-between p-4 border-t border-[var(--border-default)]">
          <p className="text-sm text-[var(--content-secondary)]">{pagination.total} artistas</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => loadArtists(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="p-2 rounded hover:bg-[var(--surface-elevated)] disabled:opacity-40"
            >
              <CaretLeft size={16} className="text-[var(--content-secondary)]" />
            </button>
            <span className="text-sm text-[var(--content-secondary)]">
              {pagination.page} / {pagination.totalPages}
            </span>
            <button
              onClick={() => loadArtists(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
              className="p-2 rounded hover:bg-[var(--surface-elevated)] disabled:opacity-40"
            >
              <CaretRight size={16} className="text-[var(--content-secondary)]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
