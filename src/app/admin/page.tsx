'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Users, TrendUp, BookOpen, CurrencyDollar,
  SpinnerGap, CheckCircle, PaintBrush, FileText, Flame,
  Lightning, MagnifyingGlass,
} from '@phosphor-icons/react'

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
    graffitiPieces: number
  }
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

const branchNames: Record<string, string> = {
  mcing: 'MCing',
  djing: 'DJing',
  breaking: 'Breaking',
  graffiti: 'Graffiti',
  knowledge: 'Knowledge',
  production: 'Production'
}

const BRANCHES = ['mcing', 'djing', 'breaking', 'graffiti', 'knowledge', 'production']

export default function AdminOverview() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<Stats | null>(null)

  // XP Manual state
  const [xpSearch, setXpSearch] = useState('')
  const [xpUserId, setXpUserId] = useState('')
  const [xpAmount, setXpAmount] = useState('')
  const [xpReason, setXpReason] = useState('')
  const [xpBranch, setXpBranch] = useState('')
  const [xpStatus, setXpStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')
  const [xpResult, setXpResult] = useState('')

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const res = await fetch('/api/admin/stats')
      const data = await res.json()
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to load stats')
      }
      setStats(data)
    } catch (error) {
      console.error('Error loading stats:', error)
      setStats(null) // Ensures the UI shows "Error cargando datos" instead of crashing
    } finally {
      setLoading(false)
    }
  }

  const searchUser = async () => {
    if (!xpSearch.trim()) return
    try {
      const res = await fetch(`/api/admin/users?search=${encodeURIComponent(xpSearch)}&limit=1`)
      const data = await res.json()
      if (data.users?.length > 0) {
        setXpUserId(data.users[0].id)
        setXpResult(`Usuario: ${data.users[0].name || data.users[0].email}`)
      } else {
        setXpResult('Usuario no encontrado')
        setXpUserId('')
      }
    } catch {
      setXpResult('Error buscando usuario')
    }
  }

  const applyXP = async () => {
    if (!xpUserId || !xpAmount || !xpReason) return
    setXpStatus('loading')
    try {
      const res = await fetch('/api/admin/xp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: xpUserId,
          amount: parseInt(xpAmount),
          reason: xpReason,
          ...(xpBranch && { branchId: xpBranch }),
        }),
      })
      const data = await res.json()
      if (res.ok) {
        setXpStatus('ok')
        setXpResult(`XP aplicado. Nuevo total: ${data.newTotal}`)
        setXpAmount('')
        setXpReason('')
        setXpUserId('')
        setXpSearch('')
      } else {
        setXpStatus('error')
        setXpResult(data.error || 'Error')
      }
    } catch {
      setXpStatus('error')
      setXpResult('Error de red')
    }
    setTimeout(() => setXpStatus('idle'), 3000)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <SpinnerGap size={32} className="text-purple-500 animate-spin" />
      </div>
    )
  }

  if (!stats) {
    return <p className="text-red-500">Error cargando datos</p>
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-[var(--content-primary)]">Overview</h1>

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

      {/* Engagement */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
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

      {/* XP Manual */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-6"
      >
        <div className="flex items-center gap-2 mb-6">
          <Lightning size={20} className="text-yellow-500" weight="fill" />
          <h2 className="text-lg font-bold text-[var(--content-primary)]">Ajuste Manual de XP</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* User search */}
          <div className="space-y-3">
            <label className="text-sm text-[var(--content-secondary)]">Buscar usuario</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <MagnifyingGlass size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--content-secondary)]" />
                <input
                  type="text"
                  placeholder="Email o nombre..."
                  value={xpSearch}
                  onChange={(e) => setXpSearch(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && searchUser()}
                  className="w-full bg-[var(--surface-overlay)] border border-[var(--border-strong)] rounded-lg pl-9 pr-3 py-2 text-sm text-[var(--content-primary)] placeholder-zinc-500 focus:outline-none focus:border-purple-500"
                />
              </div>
              <button
                onClick={searchUser}
                className="bg-[var(--surface-overlay)] border border-[var(--border-strong)] px-3 py-2 rounded-lg text-sm text-[var(--content-primary)] hover:border-purple-500 transition-colors"
              >
                Buscar
              </button>
            </div>
            {xpResult && (
              <p className={`text-xs ${xpUserId ? 'text-green-400' : 'text-yellow-400'}`}>{xpResult}</p>
            )}
          </div>

          {/* XP form */}
          <div className="space-y-3">
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-xs text-[var(--content-secondary)] mb-1 block">Cantidad (+ o -)</label>
                <input
                  type="number"
                  placeholder="ej: 50 o -25"
                  value={xpAmount}
                  onChange={(e) => setXpAmount(e.target.value)}
                  className="w-full bg-[var(--surface-overlay)] border border-[var(--border-strong)] rounded-lg px-3 py-2 text-sm text-[var(--content-primary)] placeholder-zinc-500 focus:outline-none focus:border-purple-500"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-[var(--content-secondary)] mb-1 block">Rama (opcional)</label>
                <select
                  value={xpBranch}
                  onChange={(e) => setXpBranch(e.target.value)}
                  className="w-full bg-[var(--surface-overlay)] border border-[var(--border-strong)] rounded-lg px-3 py-2 text-sm text-[var(--content-primary)] focus:outline-none focus:border-purple-500"
                >
                  <option value="">General</option>
                  {BRANCHES.map(b => (
                    <option key={b} value={b}>{branchNames[b]}</option>
                  ))}
                </select>
              </div>
            </div>
            <input
              type="text"
              placeholder="Motivo (ej: corrección manual, premio)"
              value={xpReason}
              onChange={(e) => setXpReason(e.target.value)}
              className="w-full bg-[var(--surface-overlay)] border border-[var(--border-strong)] rounded-lg px-3 py-2 text-sm text-[var(--content-primary)] placeholder-zinc-500 focus:outline-none focus:border-purple-500"
            />
            <button
              onClick={applyXP}
              disabled={!xpUserId || !xpAmount || !xpReason || xpStatus === 'loading'}
              className="w-full bg-purple-500 hover:bg-purple-600 disabled:opacity-40 text-white py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {xpStatus === 'loading' ? 'Aplicando...' : xpStatus === 'ok' ? 'Aplicado ✓' : 'Aplicar XP'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
