'use client'

import { useState, useEffect } from 'react'
import {
  SpinnerGap, MagnifyingGlass, CaretLeft, CaretRight,
  DotsThreeVertical, CheckCircle, Trash, UserGear, ArrowCounterClockwise,
} from '@phosphor-icons/react'

type AdminUser = {
  id: string
  name: string | null
  email: string
  role: string
  emailVerified: string | null
  createdAt: string
  progress: { totalPoints: number; currentStreak: number } | null
  premiumAccess: { source: string; grantedAt: string } | null
  _count: { graffitiPieces: number }
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 })
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [actionMenu, setActionMenu] = useState<string | null>(null)

  useEffect(() => {
    loadUsers(1)
  }, [roleFilter])

  const loadUsers = async (page = 1) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '20',
        ...(searchQuery && { search: searchQuery }),
        ...(roleFilter && { role: roleFilter }),
      })
      const res = await fetch(`/api/admin/users?${params}`)
      const data = await res.json()
      setUsers(data.users)
      setPagination(data.pagination)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleAction = async (userId: string, action: string, data?: Record<string, unknown>) => {
    if (action === 'delete' && !confirm('¿Eliminar este usuario permanentemente?')) return

    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, action, data }),
      })
      if (res.ok) loadUsers(pagination.page)
    } catch (error) {
      console.error(error)
    }
    setActionMenu(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--content-primary)]">Usuarios</h1>
        <span className="text-sm text-[var(--content-secondary)]">{pagination.total} total</span>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <MagnifyingGlass size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--content-secondary)]" />
          <input
            type="text"
            placeholder="Buscar por nombre o email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && loadUsers(1)}
            className="w-full bg-[var(--surface-raised)] border border-[var(--border-strong)] rounded-lg pl-9 pr-4 py-2 text-sm text-[var(--content-primary)] placeholder-zinc-500 focus:outline-none focus:border-purple-500"
          />
        </div>
        <button
          onClick={() => loadUsers(1)}
          className="bg-purple-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-600 transition-colors"
        >
          Buscar
        </button>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="bg-[var(--surface-raised)] border border-[var(--border-strong)] rounded-lg px-3 py-2 text-sm text-[var(--content-primary)] focus:outline-none focus:border-purple-500"
        >
          <option value="">Todos los roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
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
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Usuario</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Rol</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">XP</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Premium</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Estado</th>
                <th className="text-right text-xs text-[var(--content-secondary)] font-medium p-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-b border-[var(--border-subtle)] hover:bg-[var(--border-subtle)]">
                  <td className="p-4">
                    <p className="text-[var(--content-primary)] font-medium text-sm">{user.name || 'Sin nombre'}</p>
                    <p className="text-xs text-[var(--content-secondary)]">{user.email}</p>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded ${
                      user.role === 'admin' ? 'bg-purple-500/20 text-purple-400' : 'bg-[var(--surface-elevated)] text-[var(--content-secondary)]'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-[var(--content-primary)]">
                    {user.progress?.totalPoints ?? 0}
                  </td>
                  <td className="p-4">
                    {user.premiumAccess ? (
                      <span className="text-xs px-2 py-1 rounded bg-green-500/20 text-green-400">
                        {user.premiumAccess.source}
                      </span>
                    ) : (
                      <span className="text-xs text-[var(--content-secondary)]">free</span>
                    )}
                  </td>
                  <td className="p-4">
                    {user.emailVerified ? (
                      <span className="text-green-400 text-xs">Verificado</span>
                    ) : (
                      <span className="text-yellow-400 text-xs">Pendiente</span>
                    )}
                  </td>
                  <td className="p-4 text-right relative">
                    <button
                      onClick={() => setActionMenu(actionMenu === user.id ? null : user.id)}
                      className="p-1 hover:bg-[var(--surface-elevated)] rounded"
                    >
                      <DotsThreeVertical size={16} className="text-[var(--content-secondary)]" />
                    </button>

                    {actionMenu === user.id && (
                      <div className="absolute right-4 top-12 bg-[var(--surface-overlay)] border border-[var(--border-strong)] rounded-lg shadow-xl z-10 py-1 min-w-[180px]">
                        {!user.emailVerified && (
                          <button
                            onClick={() => handleAction(user.id, 'verifyEmail')}
                            className="w-full text-left px-4 py-2 text-sm text-[var(--content-primary)] hover:bg-[var(--surface-elevated)] flex items-center gap-2"
                          >
                            <CheckCircle size={15} />
                            Verificar email
                          </button>
                        )}
                        <button
                          onClick={() => handleAction(user.id, 'changeRole', { role: user.role === 'admin' ? 'user' : 'admin' })}
                          className="w-full text-left px-4 py-2 text-sm text-[var(--content-primary)] hover:bg-[var(--surface-elevated)] flex items-center gap-2"
                        >
                          <UserGear size={15} />
                          {user.role === 'admin' ? 'Quitar admin' : 'Hacer admin'}
                        </button>
                        <button
                          onClick={() => handleAction(user.id, 'resetProgress')}
                          className="w-full text-left px-4 py-2 text-sm text-yellow-400 hover:bg-[var(--surface-elevated)] flex items-center gap-2"
                        >
                          <ArrowCounterClockwise size={15} />
                          Reset progreso
                        </button>
                        <hr className="border-[var(--border-default)] my-1" />
                        <button
                          onClick={() => handleAction(user.id, 'delete')}
                          className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-[var(--surface-elevated)] flex items-center gap-2"
                        >
                          <Trash size={15} />
                          Eliminar
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-[var(--border-default)]">
          <p className="text-sm text-[var(--content-secondary)]">{pagination.total} usuarios</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => loadUsers(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="p-2 rounded hover:bg-[var(--surface-elevated)] disabled:opacity-40"
            >
              <CaretLeft size={16} className="text-[var(--content-secondary)]" />
            </button>
            <span className="text-sm text-[var(--content-secondary)]">
              {pagination.page} / {pagination.totalPages}
            </span>
            <button
              onClick={() => loadUsers(pagination.page + 1)}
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
