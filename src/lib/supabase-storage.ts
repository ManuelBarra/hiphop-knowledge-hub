import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Server-side only — uses service role key to bypass RLS
export const supabaseStorage = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { persistSession: false },
})

export const GRAFFITI_BUCKET = 'graffiti'

/**
 * Upload a base64 data URL to Supabase Storage.
 * Returns the public URL of the uploaded file.
 */
export async function uploadGraffitiImage(
  dataUrl: string,
  path: string,
): Promise<string> {
  // Convert base64 data URL → Buffer
  const [header, base64] = dataUrl.split(',')
  const mimeMatch = header.match(/data:([^;]+)/)
  const contentType = mimeMatch ? mimeMatch[1] : 'image/png'
  const buffer = Buffer.from(base64, 'base64')

  const { error } = await supabaseStorage.storage
    .from(GRAFFITI_BUCKET)
    .upload(path, buffer, {
      contentType,
      upsert: false,
    })

  if (error) throw new Error(`Storage upload failed: ${error.message}`)

  const { data } = supabaseStorage.storage
    .from(GRAFFITI_BUCKET)
    .getPublicUrl(path)

  return data.publicUrl
}

/**
 * Delete a file from Supabase Storage by its public URL.
 */
export async function deleteGraffitiImage(publicUrl: string): Promise<void> {
  const url = new URL(publicUrl)
  // Path after /storage/v1/object/public/{bucket}/
  const pathParts = url.pathname.split(`/object/public/${GRAFFITI_BUCKET}/`)
  if (pathParts.length < 2) return

  await supabaseStorage.storage
    .from(GRAFFITI_BUCKET)
    .remove([decodeURIComponent(pathParts[1])])
}
