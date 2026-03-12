'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  Users, TrendUp, Medal, BookOpen, CurrencyDollar,
  SpinnerGap, Shield, MagnifyingGlass, CaretLeft, CaretRight,
  DotsThreeVertical, CheckCircle, Trash, UserGear, ArrowCounterClockwise,
  PaintBrush, FileText, Flame
} from '@phosphor-icons/react'
import Link from 'next/link'

type Stats = {
  overview: {
    totalUsers: number
    verifiedUsers: number
    verificationRate: number
    activeSubscriptions: number
    monthlyRevenue: string
  }
  growth: {
    today: number
    thisWeek: number
    thisMonth: number
  }
  engagement: {
    lessonsCompleted: number
    quizAttempts: number
    certificates: number
    graffitiPieces: number
  }
  recentUsers: Array<{
    id: string
    name: string | null
    email: string
    createdAt: string
    emailVerified: string | null
  }>
  topUsers: Array<{
    name: string
    xp: number
    streak: number
  }>
  branchStats: Array<{
    branch: string
    totalXP: number
    users: number
  }>
}

type User = {
  id: string
  name: string | null
  email: string
  role: string
  emailVerified: string | null
  createdAt: string
  progress: { totalPoints: number; currentStreak: number } | null
  subscription: { plan: string; status: string } | null
  _count: { certificates: number; graffitiPieces: number }
}

const branchNames: Record<string, string> = {
  mcing: 'MCing',
  djing: 'DJing',
  breaking: 'Breaking',
  graffiti: 'Graffiti',
  knowledge: 'Knowledge',
  production: 'Production'
}

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<Stats | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [usersPagination, setUsersPagination] = useState({ page: 1, totalPages: 1, total: 0 })
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'overview' | 'users'>('overview')
  const [actionMenu, setActionMenu] = useState<string | null>(null)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
    }
  }, [status, router])

  useEffect(() => {
    if (session?.user) {
      loadStats()
      loadUsers()
    }
  }, [session])

  const loadStats = async () => {
    try {
      const res = await fetch('/api/admin/stats')
      if (res.status === 403) {
        router.push('/')
        return
      }
      const data = await res.json()
      setStats(data)
    } catch (error) {
      console.error('Error loading stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadUsers = async (page = 1) => {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '10',
        ...(searchQuery && { search: searchQuery })
      })

      const res = await fetch(`/api/admin/users?${params}`)
      const data = await res.json()

      setUsers(data.users)
      setUsersPagination(data.pagination)
    } catch (error) {
      console.error('Error loading users:', error)
    }
  }

  const handleUserAction = async (userId: string, action: string, data?: Record<string, unknown>) => {
    if (action === 'delete' && !confirm('Seguro que quieres eliminar este usuario?')) {
      return
    }

    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, action, data })
      })

      if (res.ok) {
        loadUsers(usersPagination.page)
        loadStats()
      }
    } catch (error) {
      console.error('Error:', error)
    }

    setActionMenu(null)
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-[var(--surface-base)] flex items-center justify-center">
        <SpinnerGap size={32} className="text-purple-500 animate-spin" />
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="min-h-screen bg-[var(--surface-base)] flex items-center justify-center">
        <p className="text-red-500">Error cargando datos o acceso denegado</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--surface-base)]">
      {/* Header */}
      <header className="border-b border-[var(--border-default)] bg-black/50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield size={24} className="text-purple-500" />
            <h1 className="text-xl font-bold text-[var(--content-primary)]">Admin Dashboard</h1>
          </div>
          <Link href="/" className="text-sm text-[var(--content-secondary)] hover:text-[var(--content-primary)]">
            Volver al sitio
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'overview'
                ? 'bg-purple-500 text-[var(--content-primary)]'
                : 'bg-[var(--surface-overlay)] text-[var(--content-secondary)] hover:bg-[var(--surface-elevated)]'
            }`}
          >
            Resumen
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'users'
                ? 'bg-purple-500 text-[var(--content-primary)]'
                : 'bg-[var(--surface-overlay)] text-[var(--content-secondary)] hover:bg-[var(--surface-elevated)]'
            }`}
          >
            Usuarios
          </button>
        </div>

        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Overview Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <div className="flex items-center gap-2 text-[var(--content-secondary)] mb-2">
                  <Users size={16} />
                  <span className="text-sm">Total Usuarios</span>
                </div>
                <p className="text-3xl font-bold text-[var(--content-primary)]">{stats.overview.totalUsers}</p>
                <p className="text-xs text-green-500 mt-1">+{stats.growth.today} hoy</p>
              </div>

              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <div className="flex items-center gap-2 text-[var(--content-secondary)] mb-2">
                  <CheckCircle size={16} />
                  <span className="text-sm">Verificados</span>
                </div>
                <p className="text-3xl font-bold text-[var(--content-primary)]">{stats.overview.verifiedUsers}</p>
                <p className="text-xs text-[var(--content-secondary)] mt-1">{stats.overview.verificationRate}% rate</p>
              </div>

              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <div className="flex items-center gap-2 text-[var(--content-secondary)] mb-2">
                  <TrendUp size={16} />
                  <span className="text-sm">Suscripciones</span>
                </div>
                <p className="text-3xl font-bold text-[var(--content-primary)]">{stats.overview.activeSubscriptions}</p>
                <p className="text-xs text-[var(--content-secondary)] mt-1">activas</p>
              </div>

              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <div className="flex items-center gap-2 text-[var(--content-secondary)] mb-2">
                  <CurrencyDollar size={16} />
                  <span className="text-sm">MRR</span>
                </div>
                <p className="text-3xl font-bold text-[var(--content-primary)]">${stats.overview.monthlyRevenue}</p>
                <p className="text-xs text-[var(--content-secondary)] mt-1">mensual</p>
              </div>
            </div>

            {/* Engagement Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <BookOpen size={20} className="text-blue-500 mb-2" />
                <p className="text-2xl font-bold text-[var(--content-primary)]">{stats.engagement.lessonsCompleted}</p>
                <p className="text-xs text-[var(--content-secondary)]">Lecciones completadas</p>
              </div>
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <FileText size={20} className="text-green-500 mb-2" />
                <p className="text-2xl font-bold text-[var(--content-primary)]">{stats.engagement.quizAttempts}</p>
                <p className="text-xs text-[var(--content-secondary)]">Quizzes realizados</p>
              </div>
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <Medal size={20} className="text-amber-500 mb-2" />
                <p className="text-2xl font-bold text-[var(--content-primary)]">{stats.engagement.certificates}</p>
                <p className="text-xs text-[var(--content-secondary)]">Certificados</p>
              </div>
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <PaintBrush size={20} className="text-pink-500 mb-2" />
                <p className="text-2xl font-bold text-[var(--content-primary)]">{stats.engagement.graffitiPieces}</p>
                <p className="text-xs text-[var(--content-secondary)]">Piezas de graffiti</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Top Users */}
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-6">
                <h2 className="text-lg font-bold text-[var(--content-primary)] mb-4">Top Usuarios por XP</h2>
                <div className="space-y-3">
                  {stats.topUsers.map((user, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-[var(--surface-overlay)] flex items-center justify-center text-xs text-[var(--content-secondary)]">
                          {i + 1}
                        </span>
                        <span className="text-[var(--content-primary)]">{user.name}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <span className="text-purple-400">{user.xp} XP</span>
                        <span className="text-orange-400 flex items-center gap-1">
                          <Flame size={12} />
                          {user.streak}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Branch Stats */}
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-6">
                <h2 className="text-lg font-bold text-[var(--content-primary)] mb-4">XP por Rama</h2>
                <div className="space-y-3">
                  {stats.branchStats.map(branch => (
                    <div key={branch.branch}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-[var(--content-primary)]">{branchNames[branch.branch]}</span>
                        <span className="text-[var(--content-secondary)]">{branch.totalXP} XP · {branch.users} usuarios</span>
                      </div>
                      <div className="h-2 bg-[var(--surface-overlay)] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                          style={{ width: `${Math.min((branch.totalXP / 50000) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Search */}
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <MagnifyingGlass size={20} className="text-[var(--content-secondary)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar por nombre o email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && loadUsers(1)}
                  className="w-full bg-[var(--surface-raised)] border border-[var(--border-strong)] rounded-lg pl-10 pr-4 py-2 text-[var(--content-primary)] placeholder-zinc-500 focus:outline-none focus:border-purple-500"
                />
              </div>
              <button
                onClick={() => loadUsers(1)}
                className="bg-purple-500 text-[var(--content-primary)] px-4 py-2 rounded-lg hover:bg-purple-600"
              >
                Buscar
              </button>
            </div>

            {/* Users Table */}
            <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--border-default)]">
                    <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Usuario</th>
                    <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Rol</th>
                    <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">XP</th>
                    <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Plan</th>
                    <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Estado</th>
                    <th className="text-right text-xs text-[var(--content-secondary)] font-medium p-4">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id} className="border-b border-[var(--border-subtle)] hover:bg-[var(--border-subtle)]">
                      <td className="p-4">
                        <p className="text-[var(--content-primary)] font-medium">{user.name || 'Sin nombre'}</p>
                        <p className="text-xs text-[var(--content-secondary)]">{user.email}</p>
                      </td>
                      <td className="p-4">
                        <span className={`text-xs px-2 py-1 rounded ${
                          user.role === 'admin' ? 'bg-purple-500/20 text-purple-400' : 'bg-[var(--surface-elevated)] text-[var(--content-secondary)]'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4 text-[var(--content-primary)]">
                        {user.progress?.totalPoints || 0}
                      </td>
                      <td className="p-4">
                        <span className={`text-xs px-2 py-1 rounded ${
                          user.subscription?.status === 'active'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-[var(--surface-elevated)] text-[var(--content-secondary)]'
                        }`}>
                          {user.subscription?.plan || 'free'}
                        </span>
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
                          <div className="absolute right-4 top-12 bg-[var(--surface-overlay)] border border-[var(--border-strong)] rounded-lg shadow-xl z-10 py-1 min-w-[160px]">
                            {!user.emailVerified && (
                              <button
                                onClick={() => handleUserAction(user.id, 'verifyEmail')}
                                className="w-full text-left px-4 py-2 text-sm text-[var(--content-primary)] hover:bg-[var(--surface-elevated)] flex items-center gap-2"
                              >
                                <CheckCircle size={16} />
                                Verificar email
                              </button>
                            )}
                            <button
                              onClick={() => handleUserAction(user.id, 'changeRole', {
                                role: user.role === 'admin' ? 'user' : 'admin'
                              })}
                              className="w-full text-left px-4 py-2 text-sm text-[var(--content-primary)] hover:bg-[var(--surface-elevated)] flex items-center gap-2"
                            >
                              <UserGear size={16} />
                              {user.role === 'admin' ? 'Quitar admin' : 'Hacer admin'}
                            </button>
                            <button
                              onClick={() => handleUserAction(user.id, 'resetProgress')}
                              className="w-full text-left px-4 py-2 text-sm text-yellow-400 hover:bg-[var(--surface-elevated)] flex items-center gap-2"
                            >
                              <ArrowCounterClockwise size={16} />
                              Reset progreso
                            </button>
                            <button
                              onClick={() => handleUserAction(user.id, 'delete')}
                              className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-[var(--surface-elevated)] flex items-center gap-2"
                            >
                              <Trash size={16} />
                              Eliminar
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination */}
              <div className="flex items-center justify-between p-4 border-t border-[var(--border-default)]">
                <p className="text-sm text-[var(--content-secondary)]">
                  {usersPagination.total} usuarios total
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => loadUsers(usersPagination.page - 1)}
                    disabled={usersPagination.page === 1}
                    className="p-2 rounded hover:bg-[var(--surface-elevated)] disabled:opacity-50"
                  >
                    <CaretLeft size={16} className="text-[var(--content-secondary)]" />
                  </button>
                  <span className="text-sm text-[var(--content-secondary)]">
                    {usersPagination.page} / {usersPagination.totalPages}
                  </span>
                  <button
                    onClick={() => loadUsers(usersPagination.page + 1)}
                    disabled={usersPagination.page === usersPagination.totalPages}
                    className="p-2 rounded hover:bg-[var(--surface-elevated)] disabled:opacity-50"
                  >
                    <CaretRight size={16} className="text-[var(--content-secondary)]" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  )
}
