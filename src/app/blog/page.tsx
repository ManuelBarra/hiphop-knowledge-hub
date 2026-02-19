'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, Eye, Tag, ArrowRight, Search } from 'lucide-react'
import { getPublishedPosts, getFeaturedPosts, CATEGORIES, BlogPost } from '@/data/blog-posts'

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
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 pt-20">
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            El <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Blog</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Historia, tecnica, cultura y todo lo que necesitas saber sobre el Hip Hop.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-xl mx-auto mb-8"
        >
          <div className="relative">
            <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar articulos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500"
            />
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              !selectedCategory
                ? 'bg-purple-500 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
            }`}
          >
            Todos
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat.id
                  ? `bg-gradient-to-r ${cat.color} text-white`
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Featured Posts */}
        {!selectedCategory && !searchQuery && featuredPosts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="text-xl font-bold text-white mb-6">Destacados</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPosts.slice(0, 3).map((post, index) => (
                <FeaturedCard key={post.id} post={post} index={index} formatDate={formatDate} />
              ))}
            </div>
          </motion.section>
        )}

        {/* All Posts */}
        <section>
          <h2 className="text-xl font-bold text-white mb-6">
            {selectedCategory
              ? CATEGORIES.find(c => c.id === selectedCategory)?.name
              : searchQuery
              ? `Resultados para "${searchQuery}"`
              : 'Todos los articulos'}
          </h2>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-zinc-400">No se encontraron articulos.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredPosts.map((post, index) => (
                <PostCard key={post.id} post={post} index={index} formatDate={formatDate} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

function FeaturedCard({ post, index, formatDate }: { post: BlogPost; index: number; formatDate: (d: string) => string }) {
  const category = CATEGORIES.find(c => c.id === post.category)

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index }}
    >
      <Link href={`/blog/${post.slug}`} className="block group">
        <div className="bg-zinc-900/50 border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all">
          {/* Cover Image Placeholder */}
          <div className={`h-40 bg-gradient-to-br ${category?.color || 'from-purple-500 to-pink-500'} flex items-center justify-center`}>
            <span className="text-6xl opacity-30">
              {post.category === 'historia' && '📜'}
              {post.category === 'tecnica' && '🎛️'}
              {post.category === 'cultura' && '🎤'}
              {post.category === 'entrevistas' && '🎙️'}
              {post.category === 'eventos' && '🎪'}
            </span>
          </div>

          <div className="p-5">
            <span className={`text-xs font-medium bg-gradient-to-r ${category?.color} bg-clip-text text-transparent`}>
              {category?.name}
            </span>

            <h3 className="text-lg font-bold text-white mt-2 mb-2 group-hover:text-purple-400 transition-colors line-clamp-2">
              {post.title}
            </h3>

            <p className="text-sm text-zinc-400 line-clamp-2 mb-4">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {formatDate(post.publishedAt)}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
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

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index }}
    >
      <Link href={`/blog/${post.slug}`} className="block group">
        <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-6 hover:border-purple-500/50 transition-all flex gap-6">
          {/* Mini Cover */}
          <div className={`hidden sm:flex w-24 h-24 shrink-0 rounded-lg bg-gradient-to-br ${category?.color || 'from-purple-500 to-pink-500'} items-center justify-center`}>
            <span className="text-3xl opacity-50">
              {post.category === 'historia' && '📜'}
              {post.category === 'tecnica' && '🎛️'}
              {post.category === 'cultura' && '🎤'}
              {post.category === 'entrevistas' && '🎙️'}
              {post.category === 'eventos' && '🎪'}
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <span className={`text-xs font-medium bg-gradient-to-r ${category?.color} bg-clip-text text-transparent`}>
                {category?.name}
              </span>
              <span className="text-xs text-zinc-500 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {formatDate(post.publishedAt)}
              </span>
            </div>

            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
              {post.title}
            </h3>

            <p className="text-sm text-zinc-400 line-clamp-2 mb-3">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {post.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-xs bg-zinc-800 text-zinc-400 px-2 py-1 rounded flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>

              <span className="text-purple-400 text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                Leer <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
