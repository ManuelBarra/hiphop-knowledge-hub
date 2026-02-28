import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

type RouteParams = { params: Promise<{ id: string }> }

// GET /api/admin/posts/[id] - Get single post
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth()
    const { id } = await params

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true }
    })

    if (user?.role !== 'admin') {
      return NextResponse.json({ error: 'Acceso denegado' }, { status: 403 })
    }

    const post = await prisma.blogPost.findUnique({
      where: { id }
    })

    if (!post) {
      return NextResponse.json({ error: 'Post no encontrado' }, { status: 404 })
    }

    return NextResponse.json(post)
  } catch (error) {
    console.error('Error fetching post:', error)
    return NextResponse.json({ error: 'Error al obtener post' }, { status: 500 })
  }
}

// PUT /api/admin/posts/[id] - Update post
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth()
    const { id } = await params

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true }
    })

    if (user?.role !== 'admin') {
      return NextResponse.json({ error: 'Acceso denegado' }, { status: 403 })
    }

    const existingPost = await prisma.blogPost.findUnique({
      where: { id }
    })

    if (!existingPost) {
      return NextResponse.json({ error: 'Post no encontrado' }, { status: 404 })
    }

    const body = await request.json()
    const { title, slug, excerpt, content, category, tags, coverImage, published, featured } = body

    // Check if new slug conflicts with existing post (except current)
    if (slug && slug !== existingPost.slug) {
      const slugExists = await prisma.blogPost.findUnique({
        where: { slug }
      })
      if (slugExists) {
        return NextResponse.json({ error: 'El slug ya existe' }, { status: 400 })
      }
    }

    // Determine publishedAt
    let publishedAt = existingPost.publishedAt
    if (published && !existingPost.published) {
      // Publishing for the first time
      publishedAt = new Date()
    } else if (!published) {
      // Unpublishing
      publishedAt = null
    }

    const updatedPost = await prisma.blogPost.update({
      where: { id },
      data: {
        title: title ?? existingPost.title,
        slug: slug ?? existingPost.slug,
        excerpt: excerpt ?? existingPost.excerpt,
        content: content ?? existingPost.content,
        category: category ?? existingPost.category,
        tags: tags ?? existingPost.tags,
        coverImage: coverImage !== undefined ? coverImage : existingPost.coverImage,
        published: published ?? existingPost.published,
        featured: featured ?? existingPost.featured,
        publishedAt,
      }
    })

    return NextResponse.json(updatedPost)
  } catch (error) {
    console.error('Error updating post:', error)
    return NextResponse.json({ error: 'Error al actualizar post' }, { status: 500 })
  }
}

// DELETE /api/admin/posts/[id] - Delete post
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth()
    const { id } = await params

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true }
    })

    if (user?.role !== 'admin') {
      return NextResponse.json({ error: 'Acceso denegado' }, { status: 403 })
    }

    const existingPost = await prisma.blogPost.findUnique({
      where: { id }
    })

    if (!existingPost) {
      return NextResponse.json({ error: 'Post no encontrado' }, { status: 404 })
    }

    await prisma.blogPost.delete({
      where: { id }
    })

    return NextResponse.json({ success: true, message: 'Post eliminado' })
  } catch (error) {
    console.error('Error deleting post:', error)
    return NextResponse.json({ error: 'Error al eliminar post' }, { status: 500 })
  }
}
