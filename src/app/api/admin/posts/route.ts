import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { sanitizeSlug, sanitizeText } from '@/lib/sanitize'

// GET /api/admin/posts - List all posts (admin only)
export async function GET(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    // Check if user is admin
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true }
    })

    if (user?.role !== 'admin') {
      return NextResponse.json({ error: 'Acceso denegado' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') // 'published', 'draft', 'all'
    const category = searchParams.get('category')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    const where: Record<string, unknown> = {}

    if (status === 'published') {
      where.published = true
    } else if (status === 'draft') {
      where.published = false
    }

    if (category) {
      where.category = category
    }

    const [posts, total] = await Promise.all([
      prisma.blogPost.findMany({
        where,
        orderBy: { updatedAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          slug: true,
          title: true,
          excerpt: true,
          category: true,
          tags: true,
          authorName: true,
          published: true,
          featured: true,
          views: true,
          createdAt: true,
          updatedAt: true,
          publishedAt: true,
        }
      }),
      prisma.blogPost.count({ where })
    ])

    return NextResponse.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching posts:', error)
    return NextResponse.json({ error: 'Error al obtener posts' }, { status: 500 })
  }
}

// POST /api/admin/posts - Create new post
export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true, name: true }
    })

    if (user?.role !== 'admin') {
      return NextResponse.json({ error: 'Acceso denegado' }, { status: 403 })
    }

    const body = await request.json()
    const { title, slug, excerpt, content, category, tags, coverImage, published, featured } = body

    // Validate required fields
    if (!title || !slug || !excerpt || !content || !category) {
      return NextResponse.json({ error: 'Faltan campos requeridos' }, { status: 400 })
    }

    // Sanitizar inputs
    const sanitizedSlug = sanitizeSlug(slug)
    const sanitizedTitle = sanitizeText(title, 200)
    const sanitizedExcerpt = sanitizeText(excerpt, 500)

    if (!sanitizedSlug) {
      return NextResponse.json({ error: 'El slug no es válido' }, { status: 400 })
    }

    // Check if slug already exists
    const existingPost = await prisma.blogPost.findUnique({
      where: { slug: sanitizedSlug }
    })

    if (existingPost) {
      return NextResponse.json({ error: 'El slug ya existe' }, { status: 400 })
    }

    const post = await prisma.blogPost.create({
      data: {
        title: sanitizedTitle,
        slug: sanitizedSlug,
        excerpt: sanitizedExcerpt,
        content, // Admin-only content (markdown) — no escaping para preservar formato
        category,
        tags: tags || [],
        coverImage,
        authorId: session.user.id,
        authorName: user.name || 'HH4LIFE Team',
        published: published || false,
        featured: featured || false,
        publishedAt: published ? new Date() : null,
      }
    })

    return NextResponse.json(post, { status: 201 })
  } catch (error) {
    console.error('Error creating post:', error)
    return NextResponse.json(
      { error: 'No se pudo crear el post. Intenta de nuevo.', code: 'POST_CREATE_FAILED' },
      { status: 500 }
    )
  }
}

