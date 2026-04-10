import { getAllLessons } from '../src/data/curriculum/index';
import * as fs from 'fs';
import * as path from 'path';

async function main() {
  const lessons = getAllLessons();
  const csvRows: string[] = [];
  
  // Header
  csvRows.push('Rama,Nivel,ID Leccion,Titulo Leccion,Tipo Recurso,Titulo Recurso,URL/Source');

  for (const lesson of lessons) {
    const branchId = lesson.id.split('-')[0].toUpperCase();
    const level = lesson.level;
    const lessonId = lesson.id;
    const lessonTitle = lesson.title;

    // Check content for videos
    for (const content of lesson.content) {
      if (content.type === 'local_video') {
        csvRows.push(`${branchId},${level},${lessonId},"${lessonTitle.replace(/"/g, '""')}",Video Local,"${content.content?.replace(/"/g, '""') || ''}","${content.videoSrc || ''}"`);
      } else if (content.type === 'video_embed') {
        csvRows.push(`${branchId},${level},${lessonId},"${lessonTitle.replace(/"/g, '""')}",Video Embed,"${content.content?.replace(/"/g, '""') || ''}","${content.videoId || ''}"`);
      }
    }

    // Check resources for videos
    for (const resource of lesson.resources) {
      if (resource.type === 'video' || resource.type === 'documentary') {
        csvRows.push(`${branchId},${level},${lessonId},"${lessonTitle.replace(/"/g, '""')}",${resource.type === 'video' ? 'Video' : 'Documental'},"${resource.title.replace(/"/g, '""')}","${resource.url}"`);
      }
    }

    // If no videos/resources found, at least add the lesson title
    const hasVideo = lesson.content.some(c => c.type === 'local_video' || c.type === 'video_embed') || 
                     lesson.resources.some(r => r.type === 'video' || r.type === 'documentary');
    
    if (!hasVideo) {
      csvRows.push(`${branchId},${level},${lessonId},"${lessonTitle.replace(/"/g, '""')}",N/A,,`);
    }
  }

  const csvContent = csvRows.join('\n');
  const outputPath = path.join(process.cwd(), 'curriculum_lessons.csv');
  fs.writeFileSync(outputPath, csvContent);
  console.log(`CSV generado exitosamente en: ${outputPath}`);
  console.log(`Total de lecciones procesadas: ${lessons.length}`);
}

main().catch(err => {
  console.error('Error generando el CSV:', err);
  process.exit(1);
});
