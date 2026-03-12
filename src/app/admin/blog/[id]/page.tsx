'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  FloppyDisk,
  Eye,
  SpinnerGap,
  X,
  Plus,
  Trash
} from '@phosphor-icons/react'

const CATEGORIES = [
  { id: 'historia', name: 'Historia' },
  { id: 'tecnica', name: 'Técnica' },
  { id: 'cultura', name: 'Cultura' },
  { id: 'entrevistas', name: 'Entrevistas' },
  { id: 'eventos', name: 'Eventos' },
]

interface PageProps {
  params: Promise<{ id: string }>
}

export default function EditBlogPostPage({ params }: PageProps) {
  const { id } = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 'cultura',
    tags: [] as string[],
    coverImage: '',
    published: false,
    featured: false,
  })

  const [newTag, setNewTag] = useState('')

  useEffect(() => {
    fetchPost()
  }, [id])

  const fetchPost = async () => {
    try {
      const res = await fetch(`/api/admin/posts/${id}`)
      if (!res.ok) throw new Error('Post no encontrado')
      const post = await res.json()
      setFormData({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        tags: post.tags || [],
        coverImage: post.coverImage || '',
        published: post.published,
        featured: post.featured,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }))
      setNewTag('')
    }
  }

  const removeTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }))
  }

  const handleSubmit = async (publish?: boolean) => {
    setError('')

    if (!formData.title || !formData.slug || !formData.excerpt || !formData.content || !formData.category) {
      setError('Por favor completa todos los campos requeridos')
      return
    }

    setSaving(true)
    try {
      const res = await fetch(`/api/admin/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          published: publish !== undefined ? publish : formData.published
        })
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Error al actualizar post')
      }

      router.push('/admin/blog')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    try {
      const res = await fetch(`/api/admin/posts/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Error al eliminar post')
      router.push('/admin/blog')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--surface-base)] pt-20 flex items-center justify-center">
        <SpinnerGap size={32} className="animate-spin text-[var(--accent)]" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--surface-base)] pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link
              href="/admin/blog"
              className="inline-flex items-center gap-2 text-sm text-[var(--content-muted)] hover:text-[var(--content-primary)] mb-2"
            >
              <ArrowLeft size={16} />
              Volver a posts
            </Link>
            <h1 className="text-2xl sm:text-3xl font-light text-[var(--content-primary)]">
              Editar Post
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border-default)] text-[var(--content-secondary)] rounded-lg hover:border-[var(--border-strong)] hover:text-[var(--content-primary)] transition-colors"
            >
              <Eye size={18} />
              {showPreview ? 'Editar' : 'Preview'}
            </button>
            {formData.published ? (
              <button
                onClick={() => handleSubmit(false)}
                disabled={saving}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border-default)] text-[var(--content-secondary)] rounded-lg hover:border-[var(--border-strong)] hover:text-[var(--content-primary)] transition-colors disabled:opacity-50"
              >
                Despublicar
              </button>
            ) : (
              <button
                onClick={() => handleSubmit(true)}
                disabled={saving}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 text-[var(--content-primary)] rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                Publicar
              </button>
            )}
            <button
              onClick={() => handleSubmit()}
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--accent)] text-[var(--gray-950)] rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {saving ? <SpinnerGap size={18} className="animate-spin" /> : <FloppyDisk size={18} />}
              Guardar
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        {showPreview ? (
          /* Preview Mode */
          <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-8">
            <div className="max-w-3xl mx-auto">
              <span className="text-sm text-[var(--accent)] font-medium mb-4 block">
                {CATEGORIES.find(c => c.id === formData.category)?.name}
              </span>
              <h1 className="text-3xl font-bold text-[var(--content-primary)] mb-4">{formData.title || 'Título del post'}</h1>
              <p className="text-lg text-[var(--content-muted)] mb-8">{formData.excerpt || 'Extracto del post...'}</p>
              <div className="prose prose-invert max-w-none">
                {formData.content.split('\n').map((line, i) => (
                  <p key={i} className="text-[var(--content-secondary)]">{line}</p>
                ))}
              </div>
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-[var(--border-subtle)]">
                  {formData.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-[var(--surface-overlay)] text-[var(--content-secondary)] rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Edit Mode */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-[var(--content-secondary)] mb-2">
                  Título *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Escribe el título del post..."
                  className="w-full px-4 py-3 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-lg text-[var(--content-primary)] placeholder:text-[var(--content-muted)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-medium text-[var(--content-secondary)] mb-2">
                  Slug *
                </label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                  placeholder="url-del-post"
                  className="w-full px-4 py-3 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-lg text-[var(--content-primary)] placeholder:text-[var(--content-muted)] focus:outline-none focus:border-[var(--accent)] font-mono text-sm"
                />
                <p className="text-xs text-[var(--content-muted)] mt-1">
                  URL: /blog/{formData.slug || 'slug-del-post'}
                </p>
              </div>

              {/* Excerpt */}
              <div>
                <label className="block text-sm font-medium text-[var(--content-secondary)] mb-2">
                  Extracto *
                </label>
                <textarea
                  value={formData.excerpt}
                  onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                  placeholder="Breve descripción del post..."
                  rows={3}
                  className="w-full px-4 py-3 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-lg text-[var(--content-primary)] placeholder:text-[var(--content-muted)] focus:outline-none focus:border-[var(--accent)] resize-none"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-[var(--content-secondary)] mb-2">
                  Contenido * (Markdown)
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Escribe el contenido del post en Markdown..."
                  rows={20}
                  className="w-full px-4 py-3 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-lg text-[var(--content-primary)] placeholder:text-[var(--content-muted)] focus:outline-none focus:border-[var(--accent)] resize-none font-mono text-sm"
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Status */}
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[var(--content-secondary)]">Estado</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    formData.published
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-[var(--surface-elevated)] text-[var(--content-secondary)]'
                  }`}>
                    {formData.published ? 'Publicado' : 'Borrador'}
                  </span>
                </div>
              </div>

              {/* Category */}
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <label className="block text-sm font-medium text-[var(--content-secondary)] mb-3">
                  Categoría *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2.5 bg-[var(--surface-overlay)] border border-[var(--border-default)] rounded-lg text-[var(--content-primary)] focus:outline-none focus:border-[var(--accent)]"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Tags */}
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <label className="block text-sm font-medium text-[var(--content-secondary)] mb-3">
                  Tags
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                    placeholder="Añadir tag..."
                    className="flex-1 px-3 py-2 bg-[var(--surface-overlay)] border border-[var(--border-default)] rounded-lg text-[var(--content-primary)] text-sm placeholder:text-[var(--content-muted)] focus:outline-none focus:border-[var(--accent)]"
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="p-2 bg-[var(--surface-overlay)] border border-[var(--border-default)] rounded-lg text-[var(--content-muted)] hover:text-[var(--content-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                {formData.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map(tag => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-[var(--surface-overlay)] rounded-full text-sm text-[var(--content-secondary)]"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="text-[var(--content-muted)] hover:text-red-400"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Cover Image */}
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <label className="block text-sm font-medium text-[var(--content-secondary)] mb-3">
                  Imagen de portada (URL)
                </label>
                <input
                  type="text"
                  value={formData.coverImage}
                  onChange={(e) => setFormData(prev => ({ ...prev, coverImage: e.target.value }))}
                  placeholder="https://..."
                  className="w-full px-3 py-2.5 bg-[var(--surface-overlay)] border border-[var(--border-default)] rounded-lg text-[var(--content-primary)] text-sm placeholder:text-[var(--content-muted)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              {/* Options */}
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                    className="w-4 h-4 rounded border-[var(--border-default)] bg-[var(--surface-overlay)] text-[var(--accent)] focus:ring-[var(--accent)]"
                  />
                  <span className="text-sm text-[var(--content-secondary)]">Destacar post</span>
                </label>
              </div>

              {/* Delete */}
              <div className="bg-[var(--surface-raised)] border border-red-500/20 rounded-xl p-4">
                {deleteConfirm ? (
                  <div className="space-y-3">
                    <p className="text-sm text-red-400">¿Estás seguro? Esta acción no se puede deshacer.</p>
                    <div className="flex gap-2">
                      <button
                        onClick={handleDelete}
                        className="flex-1 px-3 py-2 bg-red-500 text-[var(--content-primary)] rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
                      >
                        Eliminar
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(false)}
                        className="px-3 py-2 border border-[var(--border-default)] text-[var(--content-secondary)] rounded-lg text-sm hover:border-[var(--border-strong)] transition-colors"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setDeleteConfirm(true)}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-lg text-sm transition-colors"
                  >
                    <Trash size={16} />
                    Eliminar post
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
