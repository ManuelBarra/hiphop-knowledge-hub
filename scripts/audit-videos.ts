// Audita los videos de YouTube embebidos en el currículo usando la YouTube Data API v3.
// Uso: npx tsx scripts/audit-videos.ts
import * as fs from 'fs'
import * as path from 'path'
import { getAllLessons } from '../src/data/curriculum/index'

process.loadEnvFile(path.join(__dirname, '..', '.env'))

const API_KEY = process.env.YOUTUBE_API_KEY
if (!API_KEY) {
  console.error('Falta YOUTUBE_API_KEY en .env')
  process.exit(1)
}

interface VideoUsage {
  branchId: string
  lessonId: string
  lessonTitle: string
  level: string
  videoId: string
}

function extractVideoUsages(): VideoUsage[] {
  const lessons = getAllLessons()
  const usages: VideoUsage[] = []

  for (const lesson of lessons) {
    for (const block of lesson.content) {
      if (block.type === 'video_embed' && block.videoId) {
        usages.push({
          branchId: lesson.id.split('-')[0],
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          level: lesson.level,
          videoId: block.videoId,
        })
      }
    }
  }

  return usages
}

interface YouTubeVideoStatus {
  id: string
  embeddable: boolean
  privacyStatus: string
  title: string
}

async function fetchVideoStatuses(ids: string[]): Promise<Map<string, YouTubeVideoStatus>> {
  const result = new Map<string, YouTubeVideoStatus>()
  const uniqueIds = [...new Set(ids)]

  for (let i = 0; i < uniqueIds.length; i += 50) {
    const batch = uniqueIds.slice(i, i + 50)
    const url = `https://www.googleapis.com/youtube/v3/videos?part=status,snippet&id=${batch.join(',')}&key=${API_KEY}`
    const res = await fetch(url)
    if (!res.ok) {
      const body = await res.text()
      throw new Error(`YouTube API error ${res.status}: ${body}`)
    }
    const data = await res.json()
    for (const item of data.items ?? []) {
      result.set(item.id, {
        id: item.id,
        embeddable: item.status?.embeddable ?? false,
        privacyStatus: item.status?.privacyStatus ?? 'unknown',
        title: item.snippet?.title ?? '(sin título)',
      })
    }
  }

  return result
}

async function main() {
  const usages = extractVideoUsages()
  console.log(`Encontrados ${usages.length} embeds de video en ${new Set(usages.map(u => u.videoId)).size} videos únicos.\n`)

  const statuses = await fetchVideoStatuses(usages.map(u => u.videoId))

  const byBranch = new Map<string, VideoUsage[]>()
  for (const u of usages) {
    if (!byBranch.has(u.branchId)) byBranch.set(u.branchId, [])
    byBranch.get(u.branchId)!.push(u)
  }

  let report = '# Auditoría de Videos — YouTube Data API v3\n\n'
  let okCount = 0
  let blockedCount = 0
  let missingCount = 0

  for (const [branchId, branchUsages] of byBranch) {
    report += `## Rama: ${branchId}\n\n`
    for (const u of branchUsages) {
      const status = statuses.get(u.videoId)
      if (!status) {
        report += `- ❌ **MISSING** — Lección "${u.lessonTitle}" (${u.level}): videoId \`${u.videoId}\` no existe, es privado, o fue eliminado.\n`
        missingCount++
      } else if (!status.embeddable) {
        report += `- ❌ **BLOQUEADO** — Lección "${u.lessonTitle}" (${u.level}): "${status.title}" (${u.videoId}) — embedding deshabilitado por el dueño.\n`
        blockedCount++
      } else if (status.privacyStatus !== 'public' && status.privacyStatus !== 'unlisted') {
        report += `- ⚠️ **${status.privacyStatus.toUpperCase()}** — Lección "${u.lessonTitle}" (${u.level}): "${status.title}" (${u.videoId})\n`
        missingCount++
      } else {
        report += `- ✅ OK — Lección "${u.lessonTitle}" (${u.level}): "${status.title}" (${u.videoId})\n`
        okCount++
      }
    }
    report += '\n'
  }

  report += `## Resumen\n\n- ✅ OK: ${okCount}\n- ❌ Bloqueados/faltantes: ${blockedCount + missingCount}\n- Total: ${usages.length}\n`

  const outPath = path.join(__dirname, '..', 'video-audit-report.md')
  fs.writeFileSync(outPath, report)
  console.log(report)
  console.log(`\nReporte guardado en ${outPath}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
