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
  /** Path relative to /public — replace with per-slide images when available */
  image: string;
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
    tagline: 'La Palabra Como Arma',
    description:
      'El micrófono es el arma más poderosa de la cultura. Aquí aprendes a construir barras que impacten, dominar la métrica, entender el flow y encontrar tu voz. Desde los fundamentos del rap hasta las técnicas de batalla.',
  },
  {
    number: '02',
    total: '06',
    name: 'DJing',
    id: 'djing',
    tagline: 'La Arquitectura del Ritmo',
    description:
      'Todo empezó con dos platos y un mixer en el Bronx. El DJ no pone música: construye el momento. Aprende teoría musical, técnica de mezcla, y por qué el DJ es el corazón del Hip Hop.',
  },
  {
    number: '03',
    total: '06',
    name: 'Breaking',
    id: 'breaking',
    tagline: 'El Cuerpo Como Instrumento',
    description:
      'Toprock, footwork, power moves, freeze. No es acrobacia: es una conversación sin palabras con la música y con tu rival. El breaking tiene un lenguaje propio que lleva años dominar.',
  },
  {
    number: '04',
    total: '06',
    name: 'Graffiti',
    id: 'graffiti',
    tagline: 'Conquistar la Ciudad',
    description:
      'Desde el tag hasta el mural. El graffiti es identidad visual, territorio marcado y grito silencioso en las paredes de la ciudad. Aprende estilos, can control y el código que rige la escena.',
  },
  {
    number: '05',
    total: '06',
    name: 'Conocimiento',
    id: 'knowledge',
    tagline: 'El Quinto Elemento',
    description:
      'Sin conocimiento, todo lo demás es entretenimiento. La historia de los cinco elementos, la Zulu Nation, la Declaración de Paz. El porqué detrás de todo lo que ves y escuchas.',
  },
  {
    number: '06',
    total: '06',
    name: 'Produccion',
    id: 'production',
    tagline: 'Crear Desde Cero',
    description:
      'El beatmaker es el arquitecto invisible. Sampling, síntesis, secuenciación. Aprende a construir la base sonora sobre la que el MC escribe su historia. Del MPC a los DAWs modernos.',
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
    subtitle: 'Aprende la cultura que cambió el mundo. 119 lecciones en 6 ramas. De Toy a Legend, sin saltarse pasos.',
    accentColor: 'var(--accent)',
    href: '/doforlove',
    cta: 'Explora el mapa',
    image: '/images/slides/doforlove.jpg',
  },
  {
    id: 'bar-counter',
    title: 'Cereal Bars',
    subtitle: 'Escribe tus barras, pega el texto y en segundos sabes cuántas sílabas tienes, cómo riman y si tu flow encaja en el beat.',
    accentColor: 'var(--element-mcing)',
    href: '/tools/bar-counter',
    cta: 'Analiza tus barras',
    image: '/images/slides/bar-counter.jpg',
  },
  {
    id: 'freestyle',
    title: 'Freestyle Training',
    subtitle: 'Pon el beat, espera la palabra y empieza a rapear. El entrenamiento más real para desarrollar flow y soltar el miedo al escenario.',
    accentColor: 'var(--element-breaking)',
    href: '/tools/freestyle',
    cta: 'Empieza a rapear',
    image: '/images/slides/freestyle.jpg',
  },
  {
    id: 'graffiti',
    title: 'Graffiti Challenge',
    subtitle: 'Canvas de spray digital con física real. Fondos de spots de todo el mundo. Pinta, guarda y comparte tu pieza en la galería.',
    accentColor: 'var(--element-graffiti)',
    href: '/graffiti',
    cta: 'Entra al muro',
    image: '/images/slides/graffiti.jpg',
  },
  {
    id: 'hiphop-heads',
    title: 'Hip Hop Heads',
    subtitle: 'Artistas, DJs, writers, breakers y productores. Perfiles reales de quienes viven la cultura. La escena vista desde dentro.',
    accentColor: 'var(--element-djing)',
    href: '/hiphop-heads',
    cta: 'Conoce la escena',
    image: '/images/slides/hiphop-heads.jpg',
  },
  {
    id: 'blog',
    title: 'Blog',
    subtitle: 'Historia, análisis y cultura escrita desde dentro. Todo lo que pasa en la escena hip hop, sin filtros ni protocolo.',
    accentColor: 'var(--element-knowledge)',
    href: '/blog',
    cta: 'Leer el blog',
    image: '/images/slides/blog.jpg',
  },
  {
    id: 'ranking',
    title: 'Ranking',
    subtitle: 'Cada lección, quiz y ejercicio suma XP. El ranking muestra quién trabaja. La única forma de subir es aprender de verdad.',
    accentColor: 'var(--accent)',
    href: '/leaderboard',
    cta: 'Ver ranking',
    image: '/images/slides/ranking.jpg',
  },
  {
    id: 'games',
    title: 'Juegos',
    subtitle: 'Pasapalabra Hip Hop para testear tu conocimiento. Drinking Game para la crew. Aprende jugando, sin excusas.',
    accentColor: 'var(--element-breaking)',
    href: '/games',
    cta: 'Juega ahora',
    image: '/images/slides/games.jpg',
  },
];

export const explainerCards: ExplainerCard[] = [
  {
    icon: BookOpen,
    title: 'Currículo estructurado',
    description: '119 lecciones organizadas en 6 ramas. Progresión de Toy a Legend con teoría, videos y ejercicios prácticos verificados. Un camino claro para cada elemento del Hip Hop.',
    color: 'var(--element-knowledge)',
  },
  {
    icon: Wrench,
    title: 'Herramientas que usas',
    description: 'Analiza tus barras en tiempo real, entrena el freestyle con beats reales, pinta en el canvas de graffiti digital. Construidas para que practiques, no solo para que leas.',
    color: 'var(--element-mcing)',
  },
  {
    icon: Users,
    title: 'Comunidad y ranking',
    description: 'Leaderboard global, perfiles de Hip Hop Heads y Graffiti Wall pública. La cultura se vive con otros. Aquí está la escena.',
    color: 'var(--element-djing)',
  },
  {
    icon: Lightning,
    title: 'Progresión y certificados',
    description: 'Sistema de XP que registra tu avance en cada rama. Al alcanzar el nivel Legend obtienes un certificado verificable. El reconocimiento que te has ganado.',
    color: 'var(--accent)',
  },
];

export const methodologyPillars: MethodologyPillar[] = [
  {
    icon: Eye,
    title: 'Observa',
    description: 'Estudia a los maestros antes de imitar a nadie. Documéntate en las fuentes originales, no en los resúmenes. El conocimiento verdadero empieza con la curiosidad honesta.',
    color: 'var(--element-knowledge)',
  },
  {
    icon: Lightning,
    title: 'Practica',
    description: 'El conocimiento sin acción es solo información. Usa las herramientas de la plataforma todos los días. La disciplina construye lo que la motivación no puede sostener.',
    color: 'var(--element-mcing)',
  },
  {
    icon: ArrowRight,
    title: 'Comparte',
    description: 'Enseñar es la forma más alta de aprender. Cuando compartes lo que sabes, lo multiplicas. La cultura del Hip Hop creció porque cada uno enseñó a uno.',
    color: 'var(--element-graffiti)',
  },
];

export const platformFeatures: PlatformFeature[] = [
  {
    number: '01',
    name: 'Do It For Love',
    description: '6 ramas × hasta 27 lecciones. Cada lección incluye teoría, video, ejercicios y recursos verificados. Avanzas completando contenido real, no rellenando formularios.',
    href: '/doforlove',
  },
  {
    number: '02',
    name: 'Graffiti Challenge',
    description: 'Canvas de spray digital con física de partículas. Elige fondo, cap y paleta profesional. Guarda tu pieza en la galería o descárgala. Para practicar técnica antes de ir al muro.',
    href: '/graffiti',
  },
  {
    number: '03',
    name: 'Hip Hop Heads',
    description: 'Directorio de artistas, DJs, writers, breakers y productores. Explora discografía, eventos próximos y biografías reales. La escena hip hop sin pasar por los medios convencionales.',
    href: '/hiphop-heads',
  },
  {
    number: '04',
    name: 'Cereal Bars',
    description: 'Pega tu letra, pulsa analizar. Detecta sílabas por verso, esquema de rima y te avisa si tus barras encajan en el beat. El entrenamiento técnico del MC para mejorar de verdad.',
    href: '/tools/bar-counter',
  },
  {
    number: '05',
    name: 'Ranking',
    description: 'Cada lección completada, quiz aprobado y ejercicio realizado suma XP. El ranking es público. La única forma de subir es aprender. ¿Cuánto sabes realmente?',
    href: '/leaderboard',
  },
  {
    number: '06',
    name: 'For Fun',
    description: 'Pasapalabra Hip Hop para testear conocimiento. Drinking Game para la crew. Freestyle Trainer con beats de productores reales. Aprender sin aburrirse también es cultura.',
    href: '/games',
  },
];

export const mindsetPrinciples: MindsetPrinciple[] = [
  {
    title: 'El camino no es lineal',
    description: 'Habrá días donde escribas veinte barras sin que ninguna valga. Donde grabes y lo borres todo. Donde sientas que no avanzas. Eso no te hace menos capaz: te hace exactamente igual que todos los que hoy admiras.',
    quote: '"I have not failed. I\'ve just found 10,000 ways that won\'t work."',
    author: 'Thomas Edison (citado por DJ Premier)',
  },
  {
    title: 'La disciplina supera a la motivación',
    description: 'La motivación es un visitante que viene y va. La disciplina es el residente permanente. Los grandes del Hip Hop no esperaban tener ganas: ponían el beat y empezaban. Tú también puedes.',
    quote: '"El que practica un día si y otro no, nunca aprende."',
    author: 'Proverbio de la Zulu Nation',
  },
  {
    title: 'No compitas, evoluciona',
    description: 'Tu único rival eres tú de ayer. Cada vez que abres esta plataforma y aprendes algo que no sabías, ya ganaste. El ranking existe para motivarte, no para definirte.',
    quote: '"Stay in your lane. Focus on your game."',
    author: 'KRS-One',
  },
];

export const AUTOPLAY_INTERVAL = 6000;
export const RESUME_DELAY = 10000;
