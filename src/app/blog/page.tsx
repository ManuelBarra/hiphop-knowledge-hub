'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, Eye, Tag, ArrowUpRight, MagnifyingGlass } from '@phosphor-icons/react'
import { getPublishedPosts, getFeaturedPosts, CATEGORIES, BlogPost } from '@/data/blog-posts'
import { jomorEase } from '@/lib/motion'

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const allPosts = getPublishedPosts()
  const featuredPosts = getFeaturedPosts()

  const filteredPosts = allPosts.filter(post => {
    const matchesCategory = !selectedCategory || post.category === selectedCategory
    const matchesSearch = !searchQuery ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen">
      {/* Hero Header */}
      <section className="pt-16 sm:pt-20 lg:pt-24 pb-16 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: jomorEase }}
          >
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-6">
              Archivo Cultural
            </span>
            <h1 className="text-[clamp(2.5rem,5vw,5.5rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight">
              El <span className="italic text-[var(--accent)]">Blog</span>
            </h1>
            <div className="mt-8 max-w-xl">
              <p className="text-[var(--content-secondary)] font-light leading-relaxed text-lg">
                Historia, tecnica, cultura y todo lo que necesitas saber sobre el Hip Hop.
              </p>
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: jomorEase, delay: 0.3 }}
            className="h-px bg-[var(--border-default)] mt-16 origin-left"
          />
        </div>
      </section>

      {/* Search & Filters */}
      <section className="px-6 lg:px-12 pb-12">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: jomorEase }}
            className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between"
          >
            {/* Search */}
            <div className="relative w-full lg:w-80">
              <MagnifyingGlass size={18} className="text-[var(--content-muted)] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar articulos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border border-[var(--border-default)] rounded-full pl-12 pr-5 py-3 text-[var(--content-primary)] placeholder-[var(--content-muted)] focus:outline-none focus:border-white transition-colors duration-500 text-sm font-light"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-full text-xs font-light uppercase tracking-wider transition-all duration-500 ${
                  !selectedCategory
                    ? 'bg-white text-[var(--content-inverse)]'
                    : 'border border-[var(--border-subtle)] text-[var(--content-muted)] hover:border-[var(--border-default)] hover:text-[var(--content-primary)]'
                }`}
              >
                Todos
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-light uppercase tracking-wider transition-all duration-500 ${
                    selectedCategory === cat.id
                      ? 'bg-[var(--accent)] text-[var(--content-inverse)]'
                      : 'border border-[var(--border-subtle)] text-[var(--content-muted)] hover:border-[var(--border-default)] hover:text-[var(--content-primary)]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Posts */}
      {!selectedCategory && !searchQuery && featuredPosts.length > 0 && (
        <section className="px-6 lg:px-12 pb-24">
          <div className="max-w-[90rem] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: jomorEase }}
            >
              <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-8">
                Destacados
              </span>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredPosts.slice(0, 3).map((post, index) => (
                  <FeaturedCard key={post.id} post={post} index={index} formatDate={formatDate} />
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: jomorEase }}
            className="mb-12"
          >
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
              {selectedCategory
                ? CATEGORIES.find(c => c.id === selectedCategory)?.name
                : searchQuery
                ? `Resultados para "${searchQuery}"`
                : 'Todos los articulos'}
            </span>
            <div className="h-px bg-[var(--border-subtle)]" />
          </motion.div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-[var(--content-muted)] font-light">No se encontraron articulos.</p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {filteredPosts.map((post, index) => (
                <PostCard key={post.id} post={post} index={index} formatDate={formatDate} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Divider */}
      <section className="px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: jomorEase }}
            className="h-px bg-[var(--border-default)] origin-left"
          />
        </div>
      </section>
    </div>
  )
}

function FeaturedCard({ post, index, formatDate }: { post: BlogPost; index: number; formatDate: (d: string) => string }) {
  const category = CATEGORIES.find(c => c.id === post.category)

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index, duration: 0.6, ease: jomorEase }}
    >
      <Link href={`/blog/${post.slug}`} className="block group">
        <div className="border border-[var(--border-subtle)] rounded-2xl overflow-hidden hover:border-[var(--border-default)] transition-all duration-500">
          {/* Cover Image Placeholder */}
          <div className={`h-48 bg-gradient-to-br ${category?.color || 'from-purple-500 to-pink-500'} flex items-center justify-center relative overflow-hidden`}>
            <span className="text-7xl opacity-20">
              {post.category === 'historia' && '📜'}
              {post.category === 'tecnica' && '🎛️'}
              {post.category === 'cultura' && '🎤'}
              {post.category === 'entrevistas' && '🎙️'}
              {post.category === 'eventos' && '🎪'}
            </span>
            <div className="absolute inset-0 bg-black/20" />
          </div>

          <div className="p-6">
            <span className="text-[10px] font-light text-[var(--accent)] uppercase tracking-[0.15em]">
              {category?.name}
            </span>

            <h3 className="text-xl font-light text-[var(--content-primary)] mt-3 mb-3 group-hover:text-[var(--accent)] transition-colors duration-500 leading-snug line-clamp-2">
              {post.title}
            </h3>

            <p className="text-sm text-[var(--content-muted)] font-light leading-relaxed line-clamp-2 mb-5">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-between text-xs text-[var(--content-muted)]">
              <span className="flex items-center gap-2 font-light">
                <Calendar size={14} />
                {formatDate(post.publishedAt)}
              </span>
              <span className="flex items-center gap-2 font-light">
                <Eye size={14} />
                {post.views}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

function PostCard({ post, index, formatDate }: { post: BlogPost; index: number; formatDate: (d: string) => string }) {
  const category = CATEGORIES.find(c => c.id === post.category)
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: 0.05 * index, duration: 0.5, ease: jomorEase }}
    >
      <Link href={`/blog/${post.slug}`} className="block group">
        <div className="grid grid-cols-12 items-center gap-4 py-8 md:py-10">
          {/* Number */}
          <div className="col-span-2 md:col-span-1">
            <span className="text-sm text-[var(--content-muted)] font-light">
              {num}
            </span>
          </div>

          {/* Category Icon */}
          <div className="col-span-2 md:col-span-1">
            <span className="text-2xl">
              {post.category === 'historia' && '📜'}
              {post.category === 'tecnica' && '🎛️'}
              {post.category === 'cultura' && '🎤'}
              {post.category === 'entrevistas' && '🎙️'}
              {post.category === 'eventos' && '🎪'}
            </span>
          </div>

          {/* Title & Excerpt */}
          <div className="col-span-8 md:col-span-5">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-[10px] font-light text-[var(--accent)] uppercase tracking-[0.15em]">
                {category?.name}
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-light text-[var(--content-primary)] group-hover:text-[var(--accent)] transition-colors duration-500 tracking-tight leading-snug">
              {post.title}
            </h3>
            <p className="text-sm text-[var(--content-muted)] font-light mt-2 line-clamp-1 hidden md:block leading-relaxed">
              {post.excerpt}
            </p>
          </div>

          {/* Tags */}
          <div className="hidden md:flex col-span-3 gap-2 flex-wrap">
            {post.tags.slice(0, 2).map(tag => (
              <span
                key={tag}
                className="text-[10px] px-2.5 py-1 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light flex items-center gap-1"
              >
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>

          {/* Date & Arrow */}
          <div className="hidden md:flex col-span-2 items-center justify-end gap-4">
            <span className="text-xs text-[var(--content-muted)] font-light">
              {formatDate(post.publishedAt)}
            </span>
            <ArrowUpRight size={18} className="text-[var(--content-muted)] group-hover:text-[var(--accent)] transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
