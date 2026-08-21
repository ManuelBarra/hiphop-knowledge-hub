import { notFound } from 'next/navigation'
import { getPostBySlug, getPublishedPosts, CATEGORIES } from '@/data/blog-posts'
import BlogPostDisplay from './BlogPostDisplay'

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
    title: `${post.title} | Hip Hop 4 Life Blog`,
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
  const relatedPosts = getPublishedPosts()
    .filter(p => p.id !== post.id && p.category === post.category)
    .slice(0, 2)

  return (
    <BlogPostDisplay
      post={post}
      category={category}
      relatedPosts={relatedPosts}
    />
  )
}
