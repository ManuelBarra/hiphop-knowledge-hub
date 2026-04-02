'use client'

import { useState, useEffect, useRef } from 'react'
import { SpinnerGap, CaretLeft, CaretRight, Plus, X, QrCode, DownloadSimple, Star } from '@phosphor-icons/react'
import QRCode from 'qrcode'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://hiphop-for-life.com'

type PromoCode = {
  id: string
  code: string
  batch: string
  isArtist: boolean
  usedBy: string | null
  usedAt: string | null
  createdAt: string
}

export default function AdminPromosPage() {
  const [codes, setCodes] = useState<PromoCode[]>([])
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 })
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [genCount, setGenCount] = useState('10')
  const [genBatch, setGenBatch] = useState('manual')
  const [genIsArtist, setGenIsArtist] = useState(false)
  const [genLoading, setGenLoading] = useState(false)
  const [genResult, setGenResult] = useState('')
  const [qrModal, setQrModal] = useState<PromoCode | null>(null)
  const qrCanvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => { loadCodes(1) }, [statusFilter])

  useEffect(() => {
    if (qrModal && qrCanvasRef.current) {
      const url = `${BASE_URL}/pricing?code=${qrModal.code}`
      QRCode.toCanvas(qrCanvasRef.current, url, {
        width: 280,
        margin: 2,
        color: { dark: '#ffffff', light: '#18181b' },
      })
    }
  }, [qrModal])

  const loadCodes = async (page = 1) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: page.toString(), limit: '30', status: statusFilter })
      const res = await fetch(`/api/admin/promos?${params}`)
      const data = await res.json()
      setCodes(data.codes)
      setPagination(data.pagination)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const generateCodes = async () => {
    setGenLoading(true)
    try {
      const res = await fetch('/api/admin/promos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count: parseInt(genCount), batch: genBatch, isArtist: genIsArtist }),
      })
      const data = await res.json()
      setGenResult(`✓ ${data.count} códigos creados${genIsArtist ? ' (Hip Hop Head)' : ''}`)
      loadCodes(1)
      setShowForm(false)
    } catch {
      setGenResult('Error generando códigos')
    } finally {
      setGenLoading(false)
    }
  }

  const deactivateCode = async (codeId: string) => {
    if (!confirm('¿Desactivar este código?')) return
    await fetch('/api/admin/promos', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ codeId, action: 'deactivate' }),
    })
    loadCodes(pagination.page)
  }

  const downloadQR = () => {
    if (!qrCanvasRef.current || !qrModal) return
    const link = document.createElement('a')
    link.download = `qr-${qrModal.code}.png`
    link.href = qrCanvasRef.current.toDataURL('image/png')
    link.click()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold text-[var(--content-primary)]">Códigos Promo</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <Plus size={16} />
          Generar códigos
        </button>
      </div>

      {/* Generate form */}
      {showForm && (
        <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-[var(--content-primary)]">Nuevo lote</h2>
            <button onClick={() => setShowForm(false)}>
              <X size={16} className="text-[var(--content-secondary)]" />
            </button>
          </div>
          <div className="flex gap-3 flex-wrap items-end">
            <div>
              <label className="text-xs text-[var(--content-secondary)] block mb-1">Cantidad</label>
              <input
                type="number" min="1" max="100"
                value={genCount}
                onChange={(e) => setGenCount(e.target.value)}
                className="bg-[var(--surface-overlay)] border border-[var(--border-strong)] rounded-lg px-3 py-2 text-sm text-[var(--content-primary)] w-24 focus:outline-none focus:border-purple-500"
              />
            </div>
            <div className="flex-1 min-w-[180px]">
              <label className="text-xs text-[var(--content-secondary)] block mb-1">Nombre del lote</label>
              <input
                type="text"
                value={genBatch}
                onChange={(e) => setGenBatch(e.target.value)}
                placeholder="ej: launch, promo-marzo"
                className="w-full bg-[var(--surface-overlay)] border border-[var(--border-strong)] rounded-lg px-3 py-2 text-sm text-[var(--content-primary)] focus:outline-none focus:border-purple-500"
              />
            </div>
            {/* Artist toggle */}
            <div>
              <label className="text-xs text-[var(--content-secondary)] block mb-1">Tipo</label>
              <button
                onClick={() => setGenIsArtist(!genIsArtist)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm border transition-colors ${
                  genIsArtist
                    ? 'bg-yellow-500/20 border-yellow-500 text-yellow-400'
                    : 'bg-[var(--surface-overlay)] border-[var(--border-strong)] text-[var(--content-secondary)]'
                }`}
              >
                <Star size={14} weight={genIsArtist ? 'fill' : 'regular'} />
                {genIsArtist ? 'Hip Hop Head' : 'Regular'}
              </button>
            </div>
            <button
              onClick={generateCodes}
              disabled={genLoading}
              className="bg-purple-500 hover:bg-purple-600 disabled:opacity-40 text-white px-4 py-2 rounded-lg text-sm transition-colors"
            >
              {genLoading ? 'Generando...' : 'Generar'}
            </button>
          </div>
          {genIsArtist && (
            <p className="text-xs text-yellow-400/80 mt-3 flex items-center gap-1">
              <Star size={12} weight="fill" />
              Los códigos Hip Hop Head dan acceso premium de por vida al artista
            </p>
          )}
          {genResult && <p className="text-xs text-green-400 mt-3">{genResult}</p>}
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2">
        {[
          { value: 'all', label: 'Todos' },
          { value: 'available', label: 'Disponibles' },
          { value: 'used', label: 'Usados' },
        ].map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setStatusFilter(value)}
            className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
              statusFilter === value
                ? 'bg-purple-500 text-white'
                : 'bg-[var(--surface-raised)] border border-[var(--border-strong)] text-[var(--content-secondary)] hover:border-purple-500'
            }`}
          >
            {label}
          </button>
        ))}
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
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Código</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Lote</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Tipo</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Estado</th>
                <th className="text-left text-xs text-[var(--content-secondary)] font-medium p-4">Usado por</th>
                <th className="text-right text-xs text-[var(--content-secondary)] font-medium p-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {codes.map(code => (
                <tr key={code.id} className="border-b border-[var(--border-subtle)] hover:bg-[var(--border-subtle)]">
                  <td className="p-4">
                    <code className="text-sm font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded">
                      {code.code}
                    </code>
                  </td>
                  <td className="p-4 text-sm text-[var(--content-secondary)]">{code.batch}</td>
                  <td className="p-4">
                    {code.isArtist ? (
                      <span className="flex items-center gap-1 text-xs px-2 py-1 rounded bg-yellow-500/20 text-yellow-400 w-fit">
                        <Star size={10} weight="fill" />
                        Hip Hop Head
                      </span>
                    ) : (
                      <span className="text-xs text-[var(--content-muted)]">Regular</span>
                    )}
                  </td>
                  <td className="p-4">
                    {!code.usedBy ? (
                      <span className="text-xs px-2 py-1 rounded bg-green-500/20 text-green-400">Disponible</span>
                    ) : code.usedBy === 'DEACTIVATED' ? (
                      <span className="text-xs px-2 py-1 rounded bg-red-500/20 text-red-400">Desactivado</span>
                    ) : (
                      <span className="text-xs px-2 py-1 rounded bg-[var(--surface-elevated)] text-[var(--content-secondary)]">Usado</span>
                    )}
                  </td>
                  <td className="p-4 text-xs text-[var(--content-secondary)]">
                    {code.usedBy && code.usedBy !== 'DEACTIVATED' ? code.usedBy.slice(0, 8) + '...' : '—'}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      {!code.usedBy && (
                        <>
                          <button
                            onClick={() => setQrModal(code)}
                            className="flex items-center gap-1 text-xs text-[var(--content-secondary)] hover:text-purple-400 transition-colors"
                          >
                            <QrCode size={14} />
                            QR
                          </button>
                          <button
                            onClick={() => deactivateCode(code.id)}
                            className="text-xs text-red-400 hover:underline"
                          >
                            Desactivar
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="flex items-center justify-between p-4 border-t border-[var(--border-default)]">
          <p className="text-sm text-[var(--content-secondary)]">{pagination.total} códigos</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => loadCodes(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="p-2 rounded hover:bg-[var(--surface-elevated)] disabled:opacity-40"
            >
              <CaretLeft size={16} className="text-[var(--content-secondary)]" />
            </button>
            <span className="text-sm text-[var(--content-secondary)]">
              {pagination.page} / {pagination.totalPages}
            </span>
            <button
              onClick={() => loadCodes(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
              className="p-2 rounded hover:bg-[var(--surface-elevated)] disabled:opacity-40"
            >
              <CaretRight size={16} className="text-[var(--content-secondary)]" />
            </button>
          </div>
        </div>
      </div>

      {/* QR Modal */}
      {qrModal && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setQrModal(null)}
        >
          <div
            className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-[var(--content-primary)]">QR Code</h3>
                {qrModal.isArtist && (
                  <span className="flex items-center gap-1 text-xs text-yellow-400 mt-0.5">
                    <Star size={10} weight="fill" />
                    Hip Hop Head — acceso de por vida
                  </span>
                )}
              </div>
              <button onClick={() => setQrModal(null)}>
                <X size={16} className="text-[var(--content-secondary)]" />
              </button>
            </div>

            {/* QR Canvas */}
            <div className="flex justify-center mb-4 rounded-xl overflow-hidden">
              <canvas ref={qrCanvasRef} />
            </div>

            {/* Code */}
            <p className="text-center font-mono text-sm text-purple-400 bg-purple-500/10 rounded-lg py-2 mb-2">
              {qrModal.code}
            </p>

            {/* URL */}
            <p className="text-center text-[10px] text-[var(--content-muted)] mb-4 break-all">
              {BASE_URL}/pricing?code={qrModal.code}
            </p>

            {/* Download */}
            <button
              onClick={downloadQR}
              className="w-full flex items-center justify-center gap-2 bg-purple-500 hover:bg-purple-600 text-white rounded-xl py-2.5 text-sm font-medium transition-colors"
            >
              <DownloadSimple size={16} />
              Descargar QR
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
