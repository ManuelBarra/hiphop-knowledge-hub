import { BookOpen, Wrench, Users, Eye, Lightning, ArrowRight } from '@phosphor-icons/react';
import type { Icon } from '@phosphor-icons/react';

// ════════════════════════════════════════════════════════════════
// SHARED TYPES
// ════════════════════════════════════════════════════════════════

export interface HipHopElement {
  number: string;
  total: string;
  name: string;
  id: string;
  tagline: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  accentColor: string;
  href: string;
  cta: string;
}

export interface ExplainerCard {
  icon: Icon;
  title: string;
  description: string;
  color: string;
}

export interface MethodologyPillar {
  icon: Icon;
  title: string;
  description: string;
  color: string;
}

export interface PlatformFeature {
  number: string;
  name: string;
  description: string;
  href: string;
}

export interface MindsetPrinciple {
  title: string;
  description: string;
  quote: string;
  author: string;
}

// ════════════════════════════════════════════════════════════════
// DATA
// ════════════════════════════════════════════════════════════════

export const elements: HipHopElement[] = [
  {
    number: '01',
    total: '06',
    name: 'MCing',
    id: 'mcing',
    tagline: 'La Palabra como Arma',
    description:
      'El microfono es tu herramienta. El flow es tu firma. Aprende a construir barras que impacten, dominar la metrica y encontrar tu voz.',
  },
  {
    number: '02',
    total: '06',
    name: 'DJing',
    id: 'djing',
    tagline: 'La Arquitectura del Ritmo',
    description:
      'Todo empezo con dos platos y un mixer. Descubre como el DJ construye el paisaje sonoro sobre el que todo lo demas existe.',
  },
  {
    number: '03',
    total: '06',
    name: 'Breaking',
    id: 'breaking',
    tagline: 'El Cuerpo como Instrumento',
    description:
      'Toprock, footwork, power moves, freeze. Cada movimiento cuenta una historia. El breaking es conversacion sin palabras.',
  },
  {
    number: '04',
    total: '06',
    name: 'Graffiti',
    id: 'graffiti',
    tagline: 'Conquistar la Ciudad',
    description:
      'Desde el tag hasta el mural. El graffiti es identidad visual, territorio marcado, grito silencioso en las paredes de la ciudad.',
  },
  {
    number: '05',
    total: '06',
    name: 'Conocimiento',
    id: 'knowledge',
    tagline: 'El Quinto Elemento',
    description:
      'Sin conocimiento, todo lo demas es entretenimiento. La historia, la Zulu Nation, la Declaracion de Paz. El porque detras del que.',
  },
  {
    number: '06',
    total: '06',
    name: 'Produccion',
    id: 'production',
    tagline: 'Crear desde Cero',
    description:
      'El beatmaker es el arquitecto invisible. Sampling, sintesis, secuenciacion. Construye la base sobre la que el MC escribe.',
  },
];

export const stats: Stat[] = [
  { value: '50+', label: 'Anos de Historia' },
  { value: '6', label: 'Elementos' },
  { value: '1', label: 'Cultura' },
  { value: '∞', label: 'Posibilidades' },
];

export const heroSlides: HeroSlide[] = [
  {
    id: 'doforlove',
    title: 'Do It For Love',
    subtitle: '119 lecciones en 6 ramas. De Toy a Legend. El currículo más completo de cultura Hip Hop.',
    accentColor: 'var(--accent)',
    href: '/doforlove',
    cta: 'Explora el mapa',
  },
  {
    id: 'bar-counter',
    title: 'Analizador de Barras',
    subtitle: 'Cuenta sílabas, detecta esquemas de rima y analiza la métrica de tus barras en tiempo real.',
    accentColor: 'var(--element-mcing)',
    href: '/tools/bar-counter',
    cta: 'Analiza tus barras',
  },
  {
    id: 'machines',
    title: 'Máquinas',
    subtitle: 'Tutoriales de MPC, SP-404, Roland y más. Aprende a usar las herramientas que definieron el sonido.',
    accentColor: 'var(--element-production)',
    href: '/tools/machines',
    cta: 'Explora las máquinas',
  },
  {
    id: 'freestyle',
    title: 'Freestyle Trainer',
    subtitle: 'Beats de productores reales, palabras aleatorias y un cronómetro. Entrena tu flow.',
    accentColor: 'var(--element-breaking)',
    href: '/tools/freestyle',
    cta: 'Empieza a rapear',
  },
  {
    id: 'graffiti',
    title: 'Graffiti Challenge',
    subtitle: 'Canvas de spray digital con fondos de spots reales de todo el mundo. Deja tu firma.',
    accentColor: 'var(--element-graffiti)',
    href: '/graffiti',
    cta: 'Entra al muro',
  },
  {
    id: 'hiphop-heads',
    title: 'Hip Hop Heads',
    subtitle: 'Perfiles de artistas y figuras de la escena. La comunidad que mantiene viva la cultura.',
    accentColor: 'var(--element-djing)',
    href: '/hiphop-heads',
    cta: 'Conoce la escena',
  },
  {
    id: 'ranking',
    title: 'Ranking',
    subtitle: 'Los MCs, writers y b-boys con más XP de la plataforma. Demuestra lo que sabes.',
    accentColor: 'var(--accent)',
    href: '/leaderboard',
    cta: 'Ver ranking',
  },
  {
    id: 'games',
    title: 'Juegos',
    subtitle: 'Pasapalabra Hip Hop, Drinking Game y más. Aprende jugando con la cultura.',
    accentColor: 'var(--element-breaking)',
    href: '/games',
    cta: 'Juega ahora',
  },
];

export const explainerCards: ExplainerCard[] = [
  {
    icon: BookOpen,
    title: 'Curriculum estructurado',
    description: '119 lecciones en 6 ramas. Progresión clara de Toy a Legend con contenido verificado y recursos reales.',
    color: 'var(--element-knowledge)',
  },
  {
    icon: Wrench,
    title: 'Herramientas creativas',
    description: 'Canvas de graffiti digital, analizador de barras para MCs, freestyle trainer con beats de productores reales.',
    color: 'var(--element-mcing)',
  },
  {
    icon: Users,
    title: 'Comunidad activa',
    description: 'Leaderboard, perfiles de Hip Hop Heads y Graffiti Wall pública donde toda la escena puede dejar su firma.',
    color: 'var(--element-djing)',
  },
];

export const methodologyPillars: MethodologyPillar[] = [
  {
    icon: Eye,
    title: 'Observa',
    description: 'Estudia a los maestros, documéntate, absorbe la cultura. El conocimiento empieza con la curiosidad.',
    color: 'var(--element-knowledge)',
  },
  {
    icon: Lightning,
    title: 'Practica',
    description: 'El conocimiento sin acción es entretenimiento. La repetición consciente forja la maestría.',
    color: 'var(--element-mcing)',
  },
  {
    icon: ArrowRight,
    title: 'Comparte',
    description: 'Enseñar es la forma más alta de aprender. Cada uno enseña uno. La cultura crece cuando se comparte.',
    color: 'var(--element-graffiti)',
  },
];

export const platformFeatures: PlatformFeature[] = [
  {
    number: '01',
    name: 'Do It For Love',
    description: 'Curriculum de 6 ramas con niveles Toy → Legend',
    href: '/doforlove',
  },
  {
    number: '02',
    name: 'Graffiti Challenge',
    description: 'Canvas de spray digital con fondos de spots reales',
    href: '/graffiti',
  },
  {
    number: '03',
    name: 'Hip Hop Heads',
    description: 'Perfiles verificados de artistas y figuras de la escena',
    href: '/hiphop-heads',
  },
  {
    number: '04',
    name: 'Analizador de Barras',
    description: 'Cuenta sílabas y analiza esquemas de rima en tiempo real',
    href: '/tools/bar-counter',
  },
  {
    number: '05',
    name: 'Ranking',
    description: 'Los MCs, writers y b-boys con más XP de la plataforma',
    href: '/leaderboard',
  },
  {
    number: '06',
    name: 'For Fun',
    description: 'Freestyle Trainer, Pasapalabra, Drinking Game y más',
    href: '/games',
  },
];

export const mindsetPrinciples: MindsetPrinciple[] = [
  {
    title: 'El camino no es lineal',
    description: 'Los bloqueos creativos son parte del proceso. Cada artista que admiras ha tenido días donde nada funciona. Eso no te hace menos capaz—te hace humano.',
    quote: '"I have not failed. I\'ve just found 10,000 ways that won\'t work."',
    author: 'Thomas Edison (citado por DJ Premier)',
  },
  {
    title: 'La disciplina supera a la motivación',
    description: 'La motivación es un visitante, no un residente. La disciplina es lo que te mantiene practicando cuando la emoción se desvanece. Los grandes no esperan inspiración—la crean.',
    quote: '"El que practica un día si y otro no, nunca aprende."',
    author: 'Proverbio de la Zulu Nation',
  },
  {
    title: 'No compitas, evoluciona',
    description: 'Tu único rival eres tú de ayer. Compararte con otros solo roba energía que podrías usar para mejorar. Celebra el progreso de los demás—eleva el nivel para todos.',
    quote: '"Stay in your lane. Focus on your game."',
    author: 'KRS-One',
  },
];

export const AUTOPLAY_INTERVAL = 6000;
export const RESUME_DELAY = 10000;
