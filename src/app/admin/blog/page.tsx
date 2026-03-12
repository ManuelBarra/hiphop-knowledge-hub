'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Plus,
  MagnifyingGlass,
  Eye,
  PencilSimple,
  Trash,
  CaretLeft,
  CaretRight,
  Check,
  X,
  Star,
  SpinnerGap,
  ArrowLeft,
  Funnel
} from '@phosphor-icons/react'

interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  category: string
  tags: string[]
  authorName: string
  published: boolean
  featured: boolean
  views: number
  createdAt: string
  updatedAt: string
  publishedAt: string | null
}

interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

const CATEGORIES = [
  { id: 'historia', name: 'Historia', color: 'bg-amber-500/20 text-amber-400' },
  { id: 'tecnica', name: 'Técnica', color: 'bg-blue-500/20 text-blue-400' },
  { id: 'cultura', name: 'Cultura', color: 'bg-purple-500/20 text-purple-400' },
  { id: 'entrevistas', name: 'Entrevistas', color: 'bg-green-500/20 text-green-400' },
  { id: 'eventos', name: 'Eventos', color: 'bg-pink-500/20 text-pink-400' },
]

export default function AdminBlogPage() {
  const router = useRouter()
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 20, total: 0, totalPages: 0 })
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const fetchPosts = async (page = 1) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '20',
        status: statusFilter,
      })
      if (categoryFilter) params.append('category', categoryFilter)

      const res = await fetch(`/api/admin/posts?${params}`)
      if (!res.ok) throw new Error('Error fetching posts')

      const data = await res.json()
      setPosts(data.posts)
      setPagination(data.pagination)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [statusFilter, categoryFilter])

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/posts/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Error deleting post')
      fetchPosts(pagination.page)
      setDeleteConfirm(null)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const togglePublish = async (post: BlogPost) => {
    try {
      const res = await fetch(`/api/admin/posts/${post.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: !post.published })
      })
      if (!res.ok) throw new Error('Error updating post')
      fetchPosts(pagination.page)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const toggleFeatured = async (post: BlogPost) => {
    try {
      const res = await fetch(`/api/admin/posts/${post.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ featured: !post.featured })
      })
      if (!res.ok) throw new Error('Error updating post')
      fetchPosts(pagination.page)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(search.toLowerCase())
  )

  const getCategoryStyle = (categoryId: string) => {
    return CATEGORIES.find(c => c.id === categoryId)?.color || 'bg-[var(--surface-elevated)] text-[var(--content-primary)]'
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-[var(--surface-base)] pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 text-sm text-[var(--content-muted)] hover:text-[var(--content-primary)] mb-2"
            >
              <ArrowLeft size={16} />
              Volver al panel
            </Link>
            <h1 className="text-2xl sm:text-3xl font-light text-[var(--content-primary)]">
              Gestión de Blog
            </h1>
          </div>
          <Link
            href="/admin/blog/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--accent)] text-[var(--gray-950)] rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            <Plus size={18} weight="bold" />
            Nuevo Post
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="relative flex-1">
            <MagnifyingGlass size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--content-muted)]" />
            <input
              type="text"
              placeholder="Buscar posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-lg text-[var(--content-primary)] placeholder:text-[var(--content-muted)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-2">
            <Funnel size={18} className="text-[var(--content-muted)]" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'published' | 'draft')}
              className="px-3 py-2.5 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-lg text-[var(--content-primary)] focus:outline-none focus:border-[var(--accent)]"
            >
              <option value="all">Todos</option>
              <option value="published">Publicados</option>
              <option value="draft">Borradores</option>
            </select>
          </div>

          {/* Category filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2.5 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-lg text-[var(--content-primary)] focus:outline-none focus:border-[var(--accent)]"
          >
            <option value="">Todas las categorías</option>
            {CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        {/* Posts Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <SpinnerGap size={32} className="animate-spin text-[var(--accent)]" />
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[var(--content-muted)]">No se encontraron posts</p>
          </div>
        ) : (
          <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--border-default)]">
                    <th className="text-left px-4 py-3 text-xs font-medium text-[var(--content-muted)] uppercase tracking-wider">Título</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-[var(--content-muted)] uppercase tracking-wider">Categoría</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-[var(--content-muted)] uppercase tracking-wider">Estado</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-[var(--content-muted)] uppercase tracking-wider">Vistas</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-[var(--content-muted)] uppercase tracking-wider">Fecha</th>
                    <th className="text-right px-4 py-3 text-xs font-medium text-[var(--content-muted)] uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {filteredPosts.map((post) => (
                    <motion.tr
                      key={post.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-[var(--surface-overlay)]/50 transition-colors"
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {post.featured && (
                            <Star size={16} className="text-[var(--accent)]" weight="fill" />
                          )}
                          <div>
                            <p className="font-medium text-[var(--content-primary)] line-clamp-1">{post.title}</p>
                            <p className="text-sm text-[var(--content-muted)] line-clamp-1">{post.excerpt}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`px-2 py-1 text-xs rounded-full ${getCategoryStyle(post.category)}`}>
                          {CATEGORIES.find(c => c.id === post.category)?.name || post.category}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => togglePublish(post)}
                          className={`flex items-center gap-1.5 px-2 py-1 text-xs rounded-full transition-colors ${
                            post.published
                              ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                              : 'bg-[var(--surface-elevated)] text-[var(--content-secondary)] hover:bg-[var(--surface-elevated)]'
                          }`}
                        >
                          {post.published ? <Check size={12} /> : <X size={12} />}
                          {post.published ? 'Publicado' : 'Borrador'}
                        </button>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1 text-sm text-[var(--content-muted)]">
                          <Eye size={14} />
                          {post.views}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-[var(--content-muted)]">
                        {formatDate(post.updatedAt)}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => toggleFeatured(post)}
                            className={`p-2 rounded-lg transition-colors ${
                              post.featured
                                ? 'text-[var(--accent)] bg-[var(--accent)]/10'
                                : 'text-[var(--content-muted)] hover:text-[var(--accent)] hover:bg-[var(--surface-overlay)]'
                            }`}
                            title={post.featured ? 'Quitar destacado' : 'Destacar'}
                          >
                            <Star size={16} weight={post.featured ? 'fill' : 'regular'} />
                          </button>
                          <Link
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            className="p-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] hover:bg-[var(--surface-overlay)] rounded-lg transition-colors"
                            title="Ver"
                          >
                            <Eye size={16} />
                          </Link>
                          <Link
                            href={`/admin/blog/${post.id}`}
                            className="p-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] hover:bg-[var(--surface-overlay)] rounded-lg transition-colors"
                            title="Editar"
                          >
                            <PencilSimple size={16} />
                          </Link>
                          {deleteConfirm === post.id ? (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleDelete(post.id)}
                                className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                                title="Confirmar"
                              >
                                <Check size={16} />
                              </button>
                              <button
                                onClick={() => setDeleteConfirm(null)}
                                className="p-2 text-[var(--content-muted)] hover:bg-[var(--surface-overlay)] rounded-lg transition-colors"
                                title="Cancelar"
                              >
                                <X size={16} />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeleteConfirm(post.id)}
                              className="p-2 text-[var(--content-muted)] hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                              title="Eliminar"
                            >
                              <Trash size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--border-default)]">
                <p className="text-sm text-[var(--content-muted)]">
                  Mostrando {((pagination.page - 1) * pagination.limit) + 1} - {Math.min(pagination.page * pagination.limit, pagination.total)} de {pagination.total}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => fetchPosts(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    className="p-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] hover:bg-[var(--surface-overlay)] rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <CaretLeft size={16} />
                  </button>
                  <span className="text-sm text-[var(--content-secondary)]">
                    {pagination.page} / {pagination.totalPages}
                  </span>
                  <button
                    onClick={() => fetchPosts(pagination.page + 1)}
                    disabled={pagination.page === pagination.totalPages}
                    className="p-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] hover:bg-[var(--surface-overlay)] rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <CaretRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
