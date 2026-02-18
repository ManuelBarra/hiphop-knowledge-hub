// Herramientas Externas Gratuitas - Hip Hop for Life
import type { ExternalTool } from '@/types'

export const EXTERNAL_TOOLS: ExternalTool[] = [
  // ==================== MCING ====================
  {
    name: 'RapScript',
    url: 'https://rapscript.net/es/',
    type: 'trainer',
    required: true,
    level: 'Writer',
    branches: ['mcing'],
    description: 'Generador de palabras aleatorias para entrenar freestyle. Configura idioma, dificultad e intervalo.'
  },
  {
    name: 'BandLab',
    url: 'https://www.bandlab.com/',
    type: 'daw',
    required: true,
    level: 'Writer',
    branches: ['mcing', 'djing'],
    description: 'DAW gratuito online. Graba, mezcla y masteriza sin necesidad de instalar software.',
    tutorialUrl: 'https://www.youtube.com/watch?v=CpkEgFWFdiE'
  },
  {
    name: 'App Red Bull Batalla',
    url: 'https://www.redbull.com/us-en/event-series/red-bull-batalla/batalla-de-los-gallos-app-promo',
    type: 'app',
    required: false,
    level: 'Legend',
    branches: ['mcing'],
    description: 'Aplicacion oficial de entrenamiento para freestylers. Incluye beats y generador de palabras.'
  },
  {
    name: 'Rhymezone',
    url: 'https://www.rhymezone.com/',
    type: 'resource',
    required: false,
    level: 'Toy',
    branches: ['mcing'],
    description: 'Diccionario de rimas, sinonimos y referencias para escritura lirica.'
  },
  {
    name: 'FundeuRAE Guia Freestyle',
    url: 'https://www.fundeu.es/documentos/GuiaFreestyleRedBullFundeuRAE.pdf',
    type: 'resource',
    required: true,
    level: 'Writer',
    branches: ['mcing'],
    description: 'Guia oficial de redaccion para freestyle. Figuras retoricas y ejemplos.'
  },

  // ==================== DJING ====================
  {
    name: 'Mixxx',
    url: 'https://mixxx.org/',
    type: 'software',
    required: true,
    level: 'Toy',
    branches: ['djing'],
    description: 'Software DJ gratuito y open source. Soporta controladores MIDI y vinilos de control.',
    tutorialUrl: 'https://manual.mixxx.org/2.3/en/chapters/introduction'
  },
  {
    name: 'Virtual DJ Home',
    url: 'https://www.virtualdj.com/download/',
    type: 'software',
    required: false,
    level: 'Toy',
    branches: ['djing'],
    description: 'Version gratuita para uso domestico. Excelente para principiantes.'
  },
  {
    name: 'Looperman',
    url: 'https://www.looperman.com/',
    type: 'resource',
    required: true,
    level: 'Writer',
    branches: ['djing', 'mcing'],
    description: 'Biblioteca gratuita de loops, samples y beats para produccion.'
  },
  {
    name: 'TTM PDF',
    url: 'https://www.ttm-dj.com/TTM_Castellano.pdf',
    type: 'resource',
    required: true,
    level: 'Legend',
    branches: ['djing'],
    description: 'Turntablist Transcription Method en espanol. Sistema de notacion para scratch.'
  },
  {
    name: 'BPM Tap',
    url: 'https://www.beatsperminuteonline.com/',
    type: 'trainer',
    required: false,
    level: 'Toy',
    branches: ['djing'],
    description: 'Herramienta para calcular BPM tocando al ritmo de la musica.'
  },

  // ==================== BREAKING ====================
  {
    name: 'Encyclopedia of Breakdancing',
    url: 'https://breakdancingninja.com/Music/Encyclopedia_Of_Breakdancing.pdf',
    type: 'resource',
    required: true,
    level: 'Toy',
    branches: ['breaking'],
    description: 'Enciclopedia completa de movimientos con descripciones e imagenes.'
  },
  {
    name: 'B-Boy/B-Girl Dojo',
    url: 'https://www.bboydojo.com/',
    type: 'resource',
    required: false,
    level: 'Writer',
    branches: ['breaking'],
    description: 'Tutoriales y recursos para breakers de todos los niveles.'
  },
  {
    name: 'Metronome Online',
    url: 'https://www.metronomeonline.com/',
    type: 'trainer',
    required: false,
    level: 'Toy',
    branches: ['breaking', 'mcing', 'djing'],
    description: 'Metronomo online para practicar ritmo y musicalidad.'
  },

  // ==================== GRAFFITI ====================
  {
    name: 'Krita',
    url: 'https://krita.org/',
    type: 'software',
    required: true,
    level: 'Writer',
    branches: ['graffiti'],
    description: 'Software de pintura digital gratuito y open source. Ideal para bocetos digitales.',
    tutorialUrl: 'https://docs.krita.org/en/tutorials.html'
  },
  {
    name: 'GIMP',
    url: 'https://www.gimp.org/',
    type: 'software',
    required: false,
    level: 'Writer',
    branches: ['graffiti'],
    description: 'Alternativa gratuita a Photoshop para edicion de imagenes y diseno.'
  },
  {
    name: 'GraffitiGoons',
    url: 'https://graffitigoons.com/',
    type: 'trainer',
    required: false,
    level: 'Toy',
    branches: ['graffiti'],
    description: 'Simulador de graffiti online colaborativo. Dibuja tags, piezas y wildstyles en muros compartidos.'
  },
  {
    name: 'Legal Walls',
    url: 'https://www.legal-walls.net/',
    type: 'resource',
    required: true,
    level: 'King',
    branches: ['graffiti'],
    description: 'Base de datos global de muros legales para pintar.'
  },
  {
    name: 'Wallspot',
    url: 'https://www.wallspot.org/',
    type: 'resource',
    required: false,
    level: 'King',
    branches: ['graffiti'],
    description: 'Plataforma para localizar y reservar muros legales en Barcelona y otras ciudades.'
  },
  {
    name: 'Bombing Science',
    url: 'https://www.bombingscience.com/',
    type: 'resource',
    required: false,
    level: 'Writer',
    branches: ['graffiti'],
    description: 'Tienda y recursos de graffiti con tutoriales y referencias.'
  },

  // ==================== KNOWLEDGE ====================
  {
    name: 'Cornell Hip Hop Collection',
    url: 'https://rmc.library.cornell.edu/hiphop/',
    type: 'resource',
    required: true,
    level: 'Toy',
    branches: ['knowledge'],
    description: 'Archivo historico de Cornell University. Flyers, fotos y documentos originales.'
  },
  {
    name: 'Hip Hop Declaration of Peace',
    url: 'https://static1.squarespace.com/static/515b8115e4b054dae3f9d4ec/t/5507b753e4b03d87d0ce6fe0/1426569043428/The+Hip+Hop+Declaration+of+Peace.pdf',
    type: 'resource',
    required: true,
    level: 'Toy',
    branches: ['knowledge'],
    description: 'Documento oficial de los 18 principios firmados en la ONU en 2001.'
  },
  {
    name: 'Graphic History of Hip Hop',
    url: 'https://resources.newamericanhistory.org/graphic-history-hip-hop-v1-1',
    type: 'resource',
    required: true,
    level: 'Toy',
    branches: ['knowledge'],
    description: 'Historia visual del Hip Hop en formato comic. Gratuita y accesible.'
  },
  {
    name: 'Hip Hop Timeline',
    url: 'https://rapealo.com/blog/hiphoptimeline/',
    type: 'resource',
    required: false,
    level: 'Writer',
    branches: ['knowledge'],
    description: 'Timeline interactivo de la historia del Hip Hop.'
  }
]

export function getToolsByBranch(branchId: string): ExternalTool[] {
  return EXTERNAL_TOOLS.filter(t => t.branches.includes(branchId))
}

export function getRequiredTools(branchId: string): ExternalTool[] {
  return EXTERNAL_TOOLS.filter(t => t.branches.includes(branchId) && t.required)
}

export function getToolsByLevel(branchId: string, level: string): ExternalTool[] {
  const levelOrder = ['Toy', 'Writer', 'King', 'Legend']
  const maxLevelIndex = levelOrder.indexOf(level)

  return EXTERNAL_TOOLS.filter(t => {
    const toolLevelIndex = levelOrder.indexOf(t.level)
    return t.branches.includes(branchId) && toolLevelIndex <= maxLevelIndex
  })
}

export function getToolsByType(type: string): ExternalTool[] {
  return EXTERNAL_TOOLS.filter(t => t.type === type)
}
