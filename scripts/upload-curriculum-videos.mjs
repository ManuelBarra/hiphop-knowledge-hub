/**
 * Uploads curriculum MP4 videos to Supabase Storage.
 * Run with: node scripts/upload-curriculum-videos.mjs
 * Requires: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env
 */

import { createClient } from '@supabase/supabase-js'
import { readFileSync, readdirSync, statSync } from 'fs'
import { join, basename } from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'
import { config } from 'dotenv'

const __dirname = dirname(fileURLToPath(import.meta.url))
config({ path: join(__dirname, '..', '.env') })

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
)

const BUCKET = 'curriculum'
const DIRS = [
  { local: join(__dirname, '..', 'public', 'curriculum', 'mcing'), remote: 'mcing' },
  // Add more branches here as needed:
  // { local: join(__dirname, '..', 'public', 'videos', 'djing'), remote: 'djing' },
]

async function ensureBucket() {
  const { error } = await supabase.storage.createBucket(BUCKET, {
    public: true,
    allowedMimeTypes: ['video/mp4', 'video/webm'],
  })
  if (error && !error.message.includes('already exists')) {
    throw new Error(`Could not create bucket: ${error.message}`)
  }
}

async function uploadDir(localDir, remotePrefix) {
  const files = readdirSync(localDir).filter(f => f.endsWith('.mp4'))
  if (files.length === 0) {
    console.log(`  No MP4 files found in ${localDir}`)
    return []
  }

  const results = []

  for (const file of files) {
    const filePath = join(localDir, file)
    const size = statSync(filePath).size

    if (size === 0) {
      console.log(`  ⚠ Skipping ${file} (0 bytes)`)
      continue
    }

    const remotePath = `${remotePrefix}/${file}`
    const sizeMB = (size / 1024 / 1024).toFixed(1)
    process.stdout.write(`  Uploading ${file} (${sizeMB}MB)...`)

    const buffer = readFileSync(filePath)

    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(remotePath, buffer, {
        contentType: 'video/mp4',
        upsert: true,
      })

    if (error) {
      console.log(` ✗ ${error.message}`)
    } else {
      const { data } = supabase.storage.from(BUCKET).getPublicUrl(remotePath)
      console.log(` ✓`)
      results.push({ file, remotePath, publicUrl: data.publicUrl })
    }
  }

  return results
}

async function main() {
  console.log('Creating/verifying bucket...')
  await ensureBucket()

  const allResults = []

  for (const { local, remote } of DIRS) {
    console.log(`\nUploading from ${local} → ${BUCKET}/${remote}/`)
    const results = await uploadDir(local, remote)
    allResults.push(...results)
  }

  if (allResults.length === 0) {
    console.log('\nNo files were uploaded.')
    return
  }

  console.log('\n\n=== URL MAPPING ===')
  console.log('Update these videoSrc values in your curriculum data files:\n')
  for (const { file, publicUrl } of allResults) {
    const localPath = `/curriculum/mcing/${file}`
    console.log(`  "${localPath}"`)
    console.log(`    → "${publicUrl}"`)
    console.log()
  }

  console.log('\nDone! Copy the URLs above into the corresponding videoSrc fields.')
}

main().catch(err => {
  console.error('Error:', err)
  process.exit(1)
})
