import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'
import { uploadGraffitiImage } from '@/lib/supabase-storage'

const MAX_SIZE_MB = 4
const MAX_THUMB_SIZE_KB = 500
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024
const MAX_THUMB_SIZE_BYTES = MAX_THUMB_SIZE_KB * 1024

/**
 * POST /api/graffiti/upload
 * Accepts { imageData: string (base64), thumbnail: string (base64) }
 * Uploads both to Supabase Storage and returns { imageUrl, thumbnailUrl }
 */
export async function POST(request: NextRequest) {
  const session = await auth()

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
  }

  // Rate limit: same as graffiti creation
  const identifier = getClientIdentifier(request, session.user.id)
  const rateLimitResult = await rateLimiters.graffitiUpload.check(`graffiti-upload:${identifier}`)
  if (!rateLimitResult.success) return rateLimitResponse(rateLimitResult)

  try {
    const body = await request.json()
    const { imageData, thumbnail } = body as { imageData: string; thumbnail: string }

    if (!imageData?.startsWith('data:image/') || !thumbnail?.startsWith('data:image/')) {
      return NextResponse.json({ error: 'Formato de imagen inválido' }, { status: 400 })
    }

    // Size check on full image
    const base64Data = imageData.split(',')[1] ?? ''
    const sizeInBytes = Math.ceil((base64Data.length * 3) / 4)
    if (sizeInBytes > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: `Imagen principal demasiado grande. Máximo ${MAX_SIZE_MB}MB` },
        { status: 400 },
      )
    }

    // Size check on thumbnail
    const thumbBase64Data = thumbnail.split(',')[1] ?? ''
    const thumbSizeInBytes = Math.ceil((thumbBase64Data.length * 3) / 4)
    if (thumbSizeInBytes > MAX_THUMB_SIZE_BYTES) {
      return NextResponse.json(
        { error: `Miniatura demasiado grande. Máximo ${MAX_THUMB_SIZE_KB}KB` },
        { status: 400 },
      )
    }

    const timestamp = Date.now()
    const userId = session.user.id

    const [imageUrl, thumbnailUrl] = await Promise.all([
      uploadGraffitiImage(imageData, `${userId}/${timestamp}/full.png`),
      uploadGraffitiImage(thumbnail, `${userId}/${timestamp}/thumb.jpg`),
    ])

    return NextResponse.json({ imageUrl, thumbnailUrl })
  } catch (err) {
    console.error('Graffiti upload error:', err)
    return NextResponse.json({ error: 'Error al subir la imagen' }, { status: 500 })
  }
}
