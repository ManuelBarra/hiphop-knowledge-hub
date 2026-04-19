/* eslint-disable @typescript-eslint/no-explicit-any */
import { getAllLessons } from '../src/data/curriculum/index';
import * as fs from 'fs';
import * as path from 'path';

// Helper to normalize strings for comparison
const normalize = (s: string) => s.toLowerCase()
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // remove accents
  .replace(/[^a-z0-9]/g, ' ');

async function main() {
  const allLessons = getAllLessons();
  const mcingLessons = allLessons.filter(l => l.id.startsWith('mcing'));
  const djingLessons = allLessons.filter(l => l.id.startsWith('djing'));

  const mcingPath = '/Users/manuel.barra/Desktop/hiphopforlife/MCING';
  const djingPath = '/Users/manuel.barra/Desktop/hiphopforlife/videodj';

  const mcingFiles = fs.readdirSync(mcingPath).filter(f => f.endsWith('.mp4'));
  const djingFiles = fs.readdirSync(djingPath).filter(f => f.endsWith('.mp4'));

  const mapping: any = { mcing: [], djing: [] };

  const findMatch = (lessonTitle: string, files: string[]) => {
    const normTitle = normalize(lessonTitle);
    // Exact match in filename
    let match = files.find(f => normalize(f).includes(normTitle));
    if (match) return match;
    
    // Fuzzy match: check if common words overlap significantly
    const titleWords = normTitle.split(' ').filter(w => w.length > 3);
    match = files.find(f => {
      const normF = normalize(f);
      return titleWords.every(w => normF.includes(w));
    });
    
    return match;
  };

  const getSourceFilename = (l: any) => {
    const localVideo = l.content.find((c: any) => c.type === 'local_video');
    if (localVideo && localVideo.videoSrc) {
      return path.basename(localVideo.videoSrc);
    }
    return null;
  };

  mcingLessons.forEach((l, index) => {
    const srcFile = getSourceFilename(l);
    let matchedFile = null;

    if (srcFile) {
      matchedFile = mcingFiles.find(f => normalize(f) === normalize(srcFile));
    }
    
    if (!matchedFile) {
      matchedFile = findMatch(l.title, mcingFiles);
    }

    mapping.mcing.push({
      order: index + 1,
      level: l.level,
      lessonId: l.id,
      lessonTitle: l.title,
      matchedFile: matchedFile || '❌ NO MATCH'
    });
  });

  djingLessons.forEach((l, index) => {
    const srcFile = getSourceFilename(l);
    let matchedFile = null;

    if (srcFile) {
      matchedFile = djingFiles.find(f => normalize(f) === normalize(srcFile));
    }
    
    if (!matchedFile) {
      matchedFile = findMatch(l.title, djingFiles);
    }

    mapping.djing.push({
      order: index + 1,
      level: l.level,
      lessonId: l.id,
      lessonTitle: l.title,
      matchedFile: matchedFile || '❌ NO MATCH'
    });
  });

  // Also find unmatched files
  const matchedMcingFiles = mapping.mcing.map((m: any) => m.matchedFile);
  const unmatchedMcing = mcingFiles.filter(f => !matchedMcingFiles.includes(f));
  
  const matchedDjingFiles = mapping.djing.map((m: any) => m.matchedFile);
  const unmatchedDjing = djingFiles.filter(f => !matchedDjingFiles.includes(f));

  // Generate Markdown report
  let report = '# Video Mapping Report\n\n';
  
  report += '## MCING Mapping\n\n';
  report += '| # | Level | Lesson Title | Matched File |\n';
  report += '| --- | --- | --- | --- |\n';
  mapping.mcing.forEach((m: any) => {
    report += `| ${m.order} | ${m.level} | ${m.lessonTitle} | ${m.matchedFile} |\n`;
  });

  report += '\n### Unmatched MCING Files\n';
  unmatchedMcing.forEach(f => report += `- ${f}\n`);

  report += '\n---\n\n## DJING Mapping\n\n';
  report += '| # | Level | Lesson Title | Matched File |\n';
  report += '| --- | --- | --- | --- |\n';
  mapping.djing.forEach((m: any) => {
    report += `| ${m.order} | ${m.level} | ${m.lessonTitle} | ${m.matchedFile} |\n`;
  });

  report += '\n### Unmatched DJING Files\n';
  unmatchedDjing.forEach(f => report += `- ${f}\n`);

  fs.writeFileSync('video_mapping_report.md', report);
  console.log('Report generated: video_mapping_report.md');
}

main().catch(console.error);
