'use client'

import { useState, useEffect } from 'react'
import { SpinnerGap, CaretLeft, CaretRight } from '@phosphor-icons/react'

type AuditLog = {
  id: string
  adminId: string
  adminEmail: string
  action: string
  targetType: string
  targetId: string | null
  details: string | null
  createdAt: string
}

const ACTION_COLORS: Record<string, string> = {
  DELETE_USER: 'text-red-400 bg-red-500/10',
  DELETE_GRAFFITI: 'text-red-400 bg-red-500/10',
  DELETE_ARTIST: 'text-red-400 bg-red-500/10',
  CHANGE_ROLE: 'text-purple-400 bg-purple-500/10',
  XP_MANUAL_ADJUST: 'text-yellow-400 bg-yellow-500/10',
  RESET_PROGRESS: 'text-orange-400 bg-orange-500/10',
  VERIFY_EMAIL: 'text-blue-400 bg-blue-500/10',
  TOGGLE_HOT_GRAFFITI: 'text-orange-400 bg-orange-500/10',
  GENERATE_PROMOS: 'text-green-400 bg-green-500/10',
  DEACTIVATE_PROMO: 'text-red-400 bg-red-500/10',
  CREATE_ARTIST: 'text-green-400 bg-green-500/10',
  UPDATE_ARTIST: 'text-blue-400 bg-blue-500/10',
}

const PERIODS = [
  { value: '', label: 'Todo' },
  { value: '24h', label: '24h' },
  { value: '7d', label: '7 días' },
  { value: '30d', label: '30 días' },
]

const ACTIONS = [
  '', 'DELETE_USER', 'CHANGE_ROLE', 'XP_MANUAL_ADJUST', 'RESET_PROGRESS',
  'VERIFY_EMAIL', 'DELETE_GRAFFITI', 'TOGGLE_HOT_GRAFFITI',
  'GENERATE_PROMOS', 'DEACTIVATE_PROMO', 'CREATE_ARTIST', 'UPDATE_ARTIST', 'DELETE_ARTIST',
]

export default function AdminAuditPage() {
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 })
  const [loading, setLoading] = useState(true)
  const [period, setPeriod] = useState('')
  const [action, setAction] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    loadLogs(1)
  }, [period, action])

  const loadLogs = async (page = 1) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '30',
        ...(period && { period }),
        ...(action && { action }),
      })
      const res = await fetch(`/api/admin/audit?${params}`)
      const data = await res.json()
      setLogs(data.logs)
      setPagination(data.pagination)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (iso: string) => {
    const d = new Date(iso)
    return d.toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' })
  }

  const parseDetails = (details: string | null) => {
    if (!details) return null
    try {
      return JSON.parse(details)
    } catch {
      return details
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--content-primary)]">Audit Log</h1>
        <span className="text-sm text-[var(--content-secondary)]">{pagination.total} entradas</span>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        {PERIODS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setPeriod(value)}
            className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
              period === value
                ? 'bg-purple-500 text-white'
                : 'bg-[var(--surface-raised)] border border-[var(--border-strong)] text-[var(--content-secondary)] hover:border-purple-500'
            }`}
          >
            {label}
          </button>
        ))}
        <select
          value={action}
          onChange={(e) => setAction(e.target.value)}
          className="bg-[var(--surface-raised)] border border-[var(--border-strong)] rounded-lg px-3 py-1.5 text-sm text-[var(--content-primary)] focus:outline-none focus:border-purple-500"
        >
          <option value="">Todas las acciones</option>
          {ACTIONS.filter(Boolean).map(a => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-12">
            <SpinnerGap size={24} className="text-purple-500 animate-spin" />
          </div>
        ) : logs.length === 0 ? (
          <p className="text-center text-[var(--content-secondary)] py-12 text-sm">No hay entradas en el audit log</p>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--border-default)]">
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Fecha</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Admin</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Acción</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Tipo</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Target ID</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Detalles</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(log => {
                const details = parseDetails(log.details)
                const colorClass = ACTION_COLORS[log.action] ?? 'text-[var(--content-secondary)] bg-[var(--surface-overlay)]'
                return (
                  <tr key={log.id} className="border-b border-[var(--border-subtle)] hover:bg-[var(--border-subtle)]">
                    <td className="p-4 text-xs text-[var(--content-secondary)] whitespace-nowrap">
                      {formatDate(log.createdAt)}
                    </td>
                    <td className="p-4 text-xs text-[var(--content-secondary)]">
                      {log.adminEmail}
                    </td>
                    <td className="p-4">
                      <span className={`text-xs px-2 py-1 rounded font-mono ${colorClass}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-[var(--content-secondary)]">{log.targetType}</td>
                    <td className="p-4 text-xs font-mono text-[var(--content-secondary)]">
                      {log.targetId ? log.targetId.slice(0, 12) + '…' : '—'}
                    </td>
                    <td className="p-4">
                      {details && (
                        <button
                          onClick={() => setExpanded(expanded === log.id ? null : log.id)}
                          className="text-xs text-purple-400 hover:underline"
                        >
                          {expanded === log.id ? 'Ocultar' : 'Ver'}
                        </button>
                      )}
                      {expanded === log.id && details && (
                        <pre className="mt-2 text-xs bg-[var(--surface-overlay)] rounded p-2 text-[var(--content-secondary)] max-w-[300px] overflow-auto">
                          {JSON.stringify(details, null, 2)}
                        </pre>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}

        <div className="flex items-center justify-between p-4 border-t border-[var(--border-default)]">
          <p className="text-sm text-[var(--content-secondary)]">{pagination.total} entradas</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => loadLogs(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="p-2 rounded hover:bg-[var(--surface-elevated)] disabled:opacity-40"
            >
              <CaretLeft size={16} className="text-[var(--content-secondary)]" />
            </button>
            <span className="text-sm text-[var(--content-secondary)]">
              {pagination.page} / {pagination.totalPages}
            </span>
            <button
              onClick={() => loadLogs(pagination.page + 1)}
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
