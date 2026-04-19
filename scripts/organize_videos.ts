/* eslint-disable @typescript-eslint/no-explicit-any */
import { getAllLessons } from '../src/data/curriculum/index';
import * as fs from 'fs';
import * as path from 'path';

// Source paths
const BASE_PATH = '/Users/manuel.barra/Desktop/hiphopforlife';
const MCING_SRC = path.join(BASE_PATH, 'MCING');
const DJING_SRC = path.join(BASE_PATH, 'videodj');

// Target paths
const ORGANIZED_ROOT = path.join(BASE_PATH, 'ORGANIZADO');

const LEVELS = ['Toy', 'Writer', 'King', 'Legend'];

// Manual overrides to solve "NO MATCH" cases
const MANUAL_OVERRIDES: Record<string, string> = {
  'mcing-fisiologia': '01-Control_de_Aire_para_MCs.mp4',
  'mcing-protocolo-aire': '04-Protocolo_de_Control_de_Aire.mp4',
  'mcing-ipa-fonetica': '19-Ingenieria_del_Sonido_Lirico.mp4',
  'mcing-rimas-avanzadas': '20-Taxonomía_de_Rimas.mp4',
  'mcing-psicologia-performance': 'psicología_del_performance.mp4',
  'mcing-microfono-acustica': 'Lección_de_Acústica_para_MCs.mp4',
  'mcing-doble-tempo': 'Anatomía_de_la_Velocidad.mp4',
  'mcing-fisiologia-avanzada': 'La_ciencia_de_una_voz_sana.mp4',
  'mcing-dispositivos-retoricos': 'El Arsenal Expresivo del MC.mp4',
  'mcing-faid': 'La_Alquimia_de_la_Limitacion.mp4',
  'mcing-fms-criterios': 'La_ingenieria_del_remate.mp4',

  'djing-fundamentos': 'El_Tocadiscos__De_Reproductor_a_Instrumento.mp4',
  'djing-beat-juggling': 'Beat_Juggling__El_DJ_Compositor.mp4',
  'djing-ia-2026': 'El_DJ_y_la_IA__Remasterizando_el_Futuro.mp4',
  'djing-certificacion': 'El_Manual_del_DJ_Profesional.mp4',
  'djing-produccion': 'El_arte_del_beat.mp4',
  'djing-ttm': 'La_Academia_del_Turntablism.mp4',
  'djing-lectura-pista': 'La_ciencia_de_la_sesión_de_DJ.mp4',
  'djing-legal-rider': 'Guía_de_Supervivencia_DJ_2026.mp4',
  'djing-historia-tecnica': 'Ritmo_a_la_Revolución.mp4',
  'djing-kinestesia': 'La_kinestesia_del_plato.mp4',
  'djing-sound-design-eq': 'El_Arma_Secreta_del_DJ__EQ.mp4'
};

const normalize = (s: string) => s.toLowerCase()
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]/g, ' ')
  .trim();

function findMatch(lesson: any, files: string[]) {
  // 1. Check manual overrides first
  if (MANUAL_OVERRIDES[lesson.id]) {
    const override = MANUAL_OVERRIDES[lesson.id];
    if (files.includes(override)) return override;
  }

  const normTitle = normalize(lesson.title);
  
  // 2. Check if videoSrc matches
  const localVideo = lesson.content.find((c: any) => c.type === 'local_video');
  if (localVideo && localVideo.videoSrc) {
    const srcName = normalize(path.basename(localVideo.videoSrc).replace('.mp4', ''));
    const match = files.find(f => normalize(f.replace('.mp4', '')) === srcName);
    if (match) return match;
  }

  // 3. Exact word match in title
  const exactMatch = files.find(f => normalize(f).includes(normTitle));
  if (exactMatch) return exactMatch;

  // 4. Percentage match (heuristic)
  const titleWords = normTitle.split(' ').filter(w => w.length > 3);
  const fuzzyMatch = files.find(f => {
    const normF = normalize(f);
    const matchedWords = titleWords.filter(w => normF.includes(w));
    return matchedWords.length / titleWords.length >= 0.7;
  });

  return fuzzyMatch;
}

function organizeBranch(branchId: string, srcDir: string, lessons: any[]) {
  console.log(`\n--- Organizando rama: ${branchId.toUpperCase()} ---`);
  if (!fs.existsSync(srcDir)) return;

  const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.mp4'));
  const remainingFiles = new Set(files);
  const branchRoot = path.join(ORGANIZED_ROOT, branchId.toUpperCase());

  // Ensure Organized folders exist
  LEVELS.forEach((level, idx) => {
    fs.mkdirSync(path.join(branchRoot, `${idx + 1}-${level}`), { recursive: true });
  });
  fs.mkdirSync(path.join(branchRoot, 'Z-Extra_Sin_Mapear'), { recursive: true });

  lessons.forEach((l, index) => {
    const match = findMatch(l, Array.from(remainingFiles));
    const order = (index + 1).toString().padStart(2, '0');
    const levelIdx = LEVELS.indexOf(l.level);
    const targetDir = path.join(branchRoot, `${levelIdx + 1}-${l.level}`);
    
    // Naming convention: [Order] - [LessonTitle].mp4
    const sanitizedTitle = l.title.replace(/[\/\\?%*:|"<>]/g, '-');
    const newName = `${order} - ${sanitizedTitle}.mp4`;

    if (match) {
      const srcFile = path.join(srcDir, match);
      const targetFile = path.join(targetDir, newName);

      fs.copyFileSync(srcFile, targetFile);
      remainingFiles.delete(match);
      console.log(`  [OK] ${order}: ${match} -> ${newName}`);
    } else {
      console.log(`  [❌] ${order}: ${l.title} (No hay video)`);
    }
  });

  // Move remaining files to extra folder
  remainingFiles.forEach(f => {
    const srcFile = path.join(srcDir, f);
    const targetFile = path.join(branchRoot, 'Z-Extra_Sin_Mapear', f);
    fs.copyFileSync(srcFile, targetFile);
  });
  
  if (remainingFiles.size > 0) {
    console.log(`  [!] ${remainingFiles.size} archivos enviados a 'Z-Extra_Sin_Mapear'`);
  }
}

function main() {
  const allLessons = getAllLessons();
  const mcingLessons = allLessons.filter(l => l.id.startsWith('mcing'));
  const djingLessons = allLessons.filter(l => l.id.startsWith('djing'));

  // Clean previous "ORGANIZADO" for a fresh start
  if (fs.existsSync(ORGANIZED_ROOT)) {
    fs.rmSync(ORGANIZED_ROOT, { recursive: true, force: true });
  }
  fs.mkdirSync(ORGANIZED_ROOT, { recursive: true });

  organizeBranch('mcing', MCING_SRC, mcingLessons);
  organizeBranch('djing', DJING_SRC, djingLessons);

  console.log('\n¡Éxito! Los videos están organizados en: ' + ORGANIZED_ROOT);
}

main();
