'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, Eye, Tag, ArrowLeft, ShareNetwork, User, ArrowUpRight } from '@phosphor-icons/react'
import { jomorEase } from '@/lib/motion'
import type { BlogPost } from '@/data/blog-posts'
import { CATEGORIES } from '@/data/blog-posts'

type Category = (typeof CATEGORIES)[number]

interface BlogPostDisplayProps {
  post: BlogPost
  category: Category | undefined
  relatedPosts: BlogPost[]
}

export default function BlogPostDisplay({ post, category, relatedPosts }: BlogPostDisplayProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const escapeHtml = (text: string) =>
    text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;')

  // Enhanced markdown to HTML conversion with better typography
  const renderContent = (content: string) => {
    return content
      .split('\n')
      .map((line, i) => {
        // Headers
        if (line.startsWith('# ')) {
          return (
            <h1 key={i} className="text-[clamp(1.75rem,3vw,2.5rem)] font-extralight text-[var(--content-primary)] mt-16 mb-6 tracking-tight leading-tight">
              {line.slice(2)}
            </h1>
          )
        }
        if (line.startsWith('## ')) {
          return (
            <h2 key={i} className="text-[clamp(1.5rem,2.5vw,2rem)] font-light text-[var(--content-primary)] mt-14 mb-5 tracking-tight leading-tight">
              {line.slice(3)}
            </h2>
          )
        }
        if (line.startsWith('### ')) {
          return (
            <h3 key={i} className="text-xl font-light text-[var(--content-primary)] mt-10 mb-4 tracking-tight">
              {line.slice(4)}
            </h3>
          )
        }

        // Blockquotes
        if (line.startsWith('> ')) {
          return (
            <blockquote key={i} className="border-l-2 border-[var(--accent)] pl-6 my-8 text-[var(--content-secondary)] font-light text-lg leading-relaxed italic">
              {line.slice(2)}
            </blockquote>
          )
        }

        // Horizontal rule
        if (line.startsWith('---')) {
          return <hr key={i} className="border-[var(--border-subtle)] my-12" />
        }

        // List items
        if (line.startsWith('- ') || line.startsWith('* ')) {
          return (
            <li key={i} className="text-[var(--content-secondary)] ml-6 my-2 font-light text-[1.0625rem] leading-[1.8] list-disc marker:text-[var(--accent)]">
              {line.slice(2)}
            </li>
          )
        }

        // Numbered list
        if (/^\d+\.\s/.test(line)) {
          return (
            <li key={i} className="text-[var(--content-secondary)] ml-6 my-2 font-light text-[1.0625rem] leading-[1.8] list-decimal marker:text-[var(--accent)]">
              {line.replace(/^\d+\.\s/, '')}
            </li>
          )
        }

        // Code blocks
        if (line.startsWith('```')) {
          return null // Skip code fence markers
        }

        // Empty lines
        if (line.trim() === '') {
          return <div key={i} className="h-4" />
        }

        // Bold text — escape HTML first to prevent XSS, then apply safe markdown transforms
        const boldRegex = /\*\*(.*?)\*\*/g
        const italicRegex = /\*(.*?)\*/g
        const processedLine = escapeHtml(line)
          .replace(boldRegex, '<strong class="text-[var(--content-primary)] font-medium">$1</strong>')
          .replace(italicRegex, '<em class="text-[var(--accent)]">$1</em>')

        // Regular paragraphs - optimized for desktop reading
        return (
          <p
            key={i}
            className="text-[var(--content-secondary)] text-[1.0625rem] lg:text-lg font-light leading-[1.85] my-5 tracking-normal"
            dangerouslySetInnerHTML={{ __html: processedLine }}
          />
        )
      })
  }

  return (
    <div className="min-h-screen">
      {/* Hero Header */}
      <section className="pt-10 sm:pt-12 lg:pt-16 pb-16 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: jomorEase }}
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 mb-12 group"
            >
              <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
              <span className="text-[11px] uppercase tracking-[0.1em]">Volver al blog</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: jomorEase, delay: 0.1 }}
          >
            {/* Category */}
            <span className="text-[11px] text-[var(--accent)] uppercase tracking-[0.15em] block mb-6 font-light">
              {category?.name}
            </span>

            {/* Title */}
            <h1 className="text-[clamp(2rem,4vw,4rem)] font-extralight text-[var(--content-primary)] leading-[1.15] tracking-tight max-w-4xl">
              {post.title}
            </h1>

            {/* Excerpt */}
            <div className="mt-8 max-w-2xl">
              <p className="text-[var(--content-secondary)] font-light leading-relaxed text-lg lg:text-xl">
                {post.excerpt}
              </p>
            </div>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 mt-10 text-sm text-[var(--content-muted)]">
              <span className="flex items-center gap-2 font-light">
                <User size={16} />
                {post.authorName}
              </span>
              <span className="flex items-center gap-2 font-light">
                <Calendar size={16} />
                {formatDate(post.publishedAt)}
              </span>
              <span className="flex items-center gap-2 font-light">
                <Eye size={16} />
                {post.views} lecturas
              </span>
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: jomorEase, delay: 0.4 }}
            className="h-px bg-[var(--border-default)] mt-12 origin-left"
          />
        </div>
      </section>

      {/* Cover Image */}
      <section className="px-6 lg:px-12 pb-16">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: jomorEase, delay: 0.3 }}
            className={`w-full h-72 md:h-96 lg:h-[28rem] rounded-2xl bg-gradient-to-br ${category?.color || 'from-purple-500 to-pink-500'} flex items-center justify-center relative overflow-hidden`}
          >
            <span className="text-[12rem] opacity-15">
              {post.category === 'historia' && '📜'}
              {post.category === 'tecnica' && '🎛️'}
              {post.category === 'cultura' && '🎤'}
              {post.category === 'entrevistas' && '🎙️'}
              {post.category === 'eventos' && '🎪'}
            </span>
            <div className="absolute inset-0 bg-black/10" />
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="grid grid-cols-12 gap-8">
            {/* Sidebar - Desktop only */}
            <aside className="hidden lg:block col-span-3">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: jomorEase, delay: 0.5 }}
                className="sticky top-32"
              >
                <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
                  Etiquetas
                </span>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-[10px] border border-[var(--border-subtle)] text-[var(--content-muted)] px-3 py-1.5 rounded-full uppercase tracking-wider font-light flex items-center gap-1.5"
                    >
                      <Tag size={10} />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="h-px bg-[var(--border-subtle)] my-8" />

                <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
                  Compartir
                </span>
                <button className="flex items-center gap-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 text-sm font-light">
                  <ShareNetwork size={16} />
                  Compartir articulo
                </button>
              </motion.div>
            </aside>

            {/* Main Content */}
            <article className="col-span-12 lg:col-span-9 xl:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: jomorEase, delay: 0.4 }}
                className="prose"
              >
                {renderContent(post.content)}
              </motion.div>
            </article>

            {/* Right margin - XL only */}
            <div className="hidden xl:block col-span-2" />
          </div>
        </div>
      </section>

      {/* Tags - Mobile only */}
      <section className="lg:hidden px-6 pb-12">
        <div className="max-w-[90rem] mx-auto">
          <div className="py-8 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <Link
                  key={tag}
                  href={`/blog?tag=${tag}`}
                  className="text-xs border border-[var(--border-subtle)] text-[var(--content-muted)] px-3 py-1.5 rounded-full font-light flex items-center gap-1.5 hover:border-[var(--border-default)] hover:text-[var(--content-primary)] transition-all duration-500"
                >
                  <Tag size={12} />
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Share CTA */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: jomorEase }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 py-10 border-y border-[var(--border-subtle)]"
          >
            <div>
              <p className="text-[var(--content-primary)] font-light text-xl">Te gusto este articulo?</p>
              <p className="text-[var(--content-muted)] text-sm font-light mt-2">
                Compartelo con tu crew y ayuda a difundir la cultura
              </p>
            </div>
            <button className="inline-flex items-center gap-3 text-sm font-light text-[var(--content-inverse)] bg-white rounded-full px-6 py-3 hover:bg-[var(--accent)] transition-all duration-500">
              <ShareNetwork size={16} />
              Compartir
            </button>
          </motion.div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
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
                Sigue leyendo
              </span>
              <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-extralight text-[var(--content-primary)] tracking-tight">
                Articulos <span className="italic text-[var(--accent)]">relacionados</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {relatedPosts.map((relatedPost, index) => {
                const relatedCategory = CATEGORIES.find(c => c.id === relatedPost.category)
                return (
                  <motion.div
                    key={relatedPost.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ delay: index * 0.1, duration: 0.5, ease: jomorEase }}
                  >
                    <Link
                      href={`/blog/${relatedPost.slug}`}
                      className="block group border border-[var(--border-subtle)] rounded-xl p-6 hover:border-[var(--border-default)] transition-all duration-500"
                    >
                      <span className="text-[10px] font-light text-[var(--accent)] uppercase tracking-[0.15em]">
                        {relatedCategory?.name}
                      </span>
                      <h3 className="text-lg font-light text-[var(--content-primary)] mt-3 mb-3 group-hover:text-[var(--accent)] transition-colors duration-500 leading-snug line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-sm text-[var(--content-muted)] font-light leading-relaxed line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                      <div className="flex items-center justify-end mt-4">
                        <ArrowUpRight size={18} className="text-[var(--content-muted)] group-hover:text-[var(--accent)] transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      )}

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
