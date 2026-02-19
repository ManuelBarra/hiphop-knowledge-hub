import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Calendar, Eye, Tag, ArrowLeft, Share2, User } from 'lucide-react'
import { getPostBySlug, getPublishedPosts, CATEGORIES } from '@/data/blog-posts'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = getPublishedPosts()
  return posts.map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return { title: 'Post no encontrado' }
  }

  return {
    title: `${post.title} | HHKH Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.authorName],
      tags: post.tags,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const category = CATEGORIES.find(c => c.id === post.category)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Simple markdown to HTML conversion
  const renderContent = (content: string) => {
    return content
      .split('\n')
      .map((line, i) => {
        // Headers
        if (line.startsWith('# ')) {
          return <h1 key={i} className="text-3xl font-bold text-white mt-8 mb-4">{line.slice(2)}</h1>
        }
        if (line.startsWith('## ')) {
          return <h2 key={i} className="text-2xl font-bold text-white mt-6 mb-3">{line.slice(3)}</h2>
        }
        if (line.startsWith('### ')) {
          return <h3 key={i} className="text-xl font-bold text-white mt-5 mb-2">{line.slice(4)}</h3>
        }

        // Blockquotes
        if (line.startsWith('> ')) {
          return (
            <blockquote key={i} className="border-l-4 border-purple-500 pl-4 my-4 italic text-zinc-300">
              {line.slice(2)}
            </blockquote>
          )
        }

        // Horizontal rule
        if (line.startsWith('---')) {
          return <hr key={i} className="border-zinc-700 my-8" />
        }

        // List items
        if (line.startsWith('- ') || line.startsWith('* ')) {
          return (
            <li key={i} className="text-zinc-300 ml-4 my-1">
              {line.slice(2)}
            </li>
          )
        }

        // Numbered list
        if (/^\d+\.\s/.test(line)) {
          return (
            <li key={i} className="text-zinc-300 ml-4 my-1 list-decimal">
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
          return <br key={i} />
        }

        // Bold text
        const boldRegex = /\*\*(.*?)\*\*/g
        const italicRegex = /\*(.*?)\*/g
        let processedLine = line
          .replace(boldRegex, '<strong class="text-white font-bold">$1</strong>')
          .replace(italicRegex, '<em>$1</em>')

        // Regular paragraphs
        return (
          <p
            key={i}
            className="text-zinc-300 leading-relaxed my-2"
            dangerouslySetInnerHTML={{ __html: processedLine }}
          />
        )
      })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 pt-20">
      <article className="max-w-3xl mx-auto px-4 py-12">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al blog
        </Link>

        {/* Header */}
        <header className="mb-8">
          {/* Category */}
          <span className={`inline-block text-sm font-medium bg-gradient-to-r ${category?.color} bg-clip-text text-transparent mb-4`}>
            {category?.name}
          </span>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-black text-white mb-4">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-lg text-zinc-400 mb-6">
            {post.excerpt}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500 pb-6 border-b border-zinc-800">
            <span className="flex items-center gap-2">
              <User className="w-4 h-4" />
              {post.authorName}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              {post.views} lecturas
            </span>
          </div>
        </header>

        {/* Cover Image Placeholder */}
        <div className={`w-full h-64 md:h-80 rounded-2xl bg-gradient-to-br ${category?.color || 'from-purple-500 to-pink-500'} flex items-center justify-center mb-8`}>
          <span className="text-8xl opacity-30">
            {post.category === 'historia' && '📜'}
            {post.category === 'tecnica' && '🎛️'}
            {post.category === 'cultura' && '🎤'}
            {post.category === 'entrevistas' && '🎙️'}
            {post.category === 'eventos' && '🎪'}
          </span>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          {renderContent(post.content)}
        </div>

        {/* Tags */}
        <div className="mt-12 pt-6 border-t border-zinc-800">
          <div className="flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <Link
                key={tag}
                href={`/blog?tag=${tag}`}
                className="text-sm bg-zinc-800 text-zinc-400 px-3 py-1.5 rounded-full hover:bg-zinc-700 transition-colors flex items-center gap-1"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </Link>
            ))}
          </div>
        </div>

        {/* Share */}
        <div className="mt-8 p-6 bg-zinc-900/50 border border-white/10 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white font-bold mb-1">Te gusto este articulo?</h3>
              <p className="text-sm text-zinc-400">Compartelo con tu crew</p>
            </div>
            <button className="flex items-center gap-2 bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors">
              <Share2 className="w-4 h-4" />
              Compartir
            </button>
          </div>
        </div>

        {/* Related Posts Placeholder */}
        <div className="mt-12">
          <h2 className="text-xl font-bold text-white mb-6">Sigue leyendo</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {getPublishedPosts()
              .filter(p => p.id !== post.id && p.category === post.category)
              .slice(0, 2)
              .map(relatedPost => (
                <Link
                  key={relatedPost.id}
                  href={`/blog/${relatedPost.slug}`}
                  className="block p-4 bg-zinc-900/50 border border-white/10 rounded-xl hover:border-purple-500/50 transition-all"
                >
                  <h3 className="text-white font-medium mb-2 line-clamp-2">
                    {relatedPost.title}
                  </h3>
                  <p className="text-sm text-zinc-400 line-clamp-2">
                    {relatedPost.excerpt}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </article>
    </div>
  )
}
