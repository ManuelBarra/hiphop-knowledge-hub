/**
 * Uploads DJing videos from ~/Desktop/videodj/ to Supabase Storage.
 * Maps original filenames → slug names used in djing.ts
 * Run with: node scripts/upload-djing-videos.mjs
 */

import { createClient } from '@supabase/supabase-js'
import { readFileSync, statSync } from 'fs'
import { join } from 'path'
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
const SOURCE_DIR = '/Users/manuel.barra/Desktop/videodj'

// Maps: slug used in djing.ts → actual filename on disk
const MAPPING = {
  'tocadiscos.mp4':              'El_Tocadiscos__De_Reproductor_a_Instrumento.mp4',
  'beatmatching.mp4':            'El_Arte_del_Beatmatching.mp4',
  'arte-scratch.mp4':            'El_Arte_del_Scratch.mp4',
  'deconstruyendo-scratch.mp4':  'Deconstruyendo_el_Scratch.mp4',
  'accidente-arte.mp4':          'Del_Accidente_al_Arte.mp4',
  'arte-beat.mp4':               'El_arte_del_beat.mp4',
  'beat-juggling-compositor.mp4':'Beat_Juggling__El_DJ_Compositor.mp4',
  'academia-turntablism.mp4':    'La_Academia_del_Turntablism.mp4',
  'mezcla-armonica.mp4':         'El_Arte_de_la_Mezcla_Arm\u00f3nica.mp4',
  'dj-ia.mp4':                   'El_DJ_y_la_IA__Remasterizando_el_Futuro.mp4',
  'manual-dj-profesional.mp4':   'El_Manual_del_DJ_Profesional.mp4',
  'ciencia-mezcla.mp4':          'La_Ciencia_de_la_Mezcla.mp4',
  'arsenal-dj.mp4':              'El_Arsenal_del_DJ_Moderno.mp4',
  'anatomia-mezcla.mp4':         'Anatom\u00eda_de_la_Mezcla.mp4',
  'ciencia-sesion.mp4':          'La_ciencia_de_la_sesi\u00f3n_de_DJ.mp4',
  'dj-2026.mp4':                 'El_DJ_en_2026__De_la_Cabina_al_Algoritmo.mp4',
  'guia-supervivencia.mp4':      'Gu\u00eda_de_Supervivencia_DJ_2026.mp4',
  'ritmo-revolucion.mp4':        'Ritmo_a_la_Revoluci\u00f3n.mp4',
  'kinestesia-plato.mp4':        'La_kinestesia_del_plato.mp4',
  'eq-arma-secreta.mp4':         'El_Arma_Secreta_del_DJ__EQ.mp4',
}

const MAX_SIZE = 50 * 1024 * 1024 // 50MB (Supabase free tier limit)

async function main() {
  const uploaded = []
  const toCompress = []

  console.log(`Uploading DJing videos → ${BUCKET}/djing/\n`)

  for (const [slug, filename] of Object.entries(MAPPING)) {
    const filePath = join(SOURCE_DIR, filename)

    let size
    try {
      size = statSync(filePath).size
    } catch {
      console.log(`  ⚠ Not found: ${filename}`)
      continue
    }

    const sizeMB = (size / 1024 / 1024).toFixed(1)

    if (size > MAX_SIZE) {
      console.log(`  ⏭ Skipping ${slug} (${sizeMB}MB > 50MB — needs compression)`)
      toCompress.push({ slug, filename, sizeMB })
      continue
    }

    const remotePath = `djing/${slug}`
    process.stdout.write(`  Uploading ${slug} (${sizeMB}MB)...`)

    const buffer = readFileSync(filePath)
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(remotePath, buffer, { contentType: 'video/mp4', upsert: true })

    if (error) {
      console.log(` ✗ ${error.message}`)
    } else {
      const { data } = supabase.storage.from(BUCKET).getPublicUrl(remotePath)
      console.log(` ✓`)
      uploaded.push({ slug, publicUrl: data.publicUrl })
    }
  }

  // Summary
  console.log('\n\n=== UPLOADED — update djing.ts ===\n')
  for (const { slug, publicUrl } of uploaded) {
    console.log(`  '/videos/djing/${slug}'`)
    console.log(`    → '${publicUrl}'`)
    console.log()
  }

  if (toCompress.length > 0) {
    console.log('\n=== NEEDS COMPRESSION (>50MB) ===')
    console.log('HandBrake settings: H.264 · CRF 26 · 720p · Preset Fast\n')
    for (const { slug, filename, sizeMB } of toCompress) {
      console.log(`  ${filename} (${sizeMB}MB) → slug: ${slug}`)
    }
    console.log('\nAfter compressing, replace the files in ~/Desktop/videodj/ and re-run this script.')
  }
}

main().catch(err => {
  console.error('Error:', err.message)
  process.exit(1)
})
