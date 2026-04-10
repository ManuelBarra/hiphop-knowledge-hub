import fs from 'fs';
import path from 'path';
import { BRANCH_LESSONS } from './src/data/lessons-data';

let report = "# Reporte de Videos y Lecciones (Do For Love)\n\n";

for (const branch of BRANCH_LESSONS) {
  report += `## Rama: ${branch.branchId}\n`;
  for (const lesson of branch.lessons) {
    report += `- **Lección**: ${lesson.title} (${lesson.level})\n`;
    const videos = (lesson.resources || []).filter(r => r.type === 'video');
    if (videos.length === 0) {
      report += `  ❌ NO tiene video.\n`;
    } else {
      for (const v of videos) {
        if (v.url.includes('youtube.com') || v.url.includes('youtu.be')) {
          report += `  ⚠️ Video de YouTube (Externa): ${v.url} (${v.title})\n`;
        } else {
          report += `  ✅ Video Propio: ${v.url} (${v.title})\n`;
        }
      }
    }
  }
  report += `\n`;
}

fs.writeFileSync('/Users/manuel.barra/Desktop/_Web-Codigo/claude/Proyectos/hiphop-project/hiphop-knowledge-hub/video-report.md', report);
console.log("Report generated at video-report.md");
