// Filmografia Obligatoria - Hip Hop for Life
import type { Documentary } from '@/types'

export const DOCUMENTARIES: Documentary[] = [
  // ==================== KNOWLEDGE / HISTORIA GENERAL ====================
  {
    id: 'rubble-kings',
    title: 'Rubble Kings',
    year: 2015,
    url: 'https://www.youtube.com/watch?v=caogULtTeLk',
    duration: '72 min',
    description: 'Documental sobre las pandillas del Bronx previo al nacimiento del Hip Hop. Esencial para entender el contexto sociopolitico de la tregua de Hoe Avenue.',
    requiredForBranches: ['knowledge'],
    level: 'Toy',
    thumbnail: '/thumbnails/rubble-kings.jpg'
  },
  {
    id: 'style-wars',
    title: 'Style Wars',
    year: 1983,
    url: 'https://www.youtube.com/watch?v=f9KxbaSU-Eo',
    duration: '70 min',
    description: 'El documental seminal sobre graffiti y breaking en Nueva York. Captura la escena en su momento mas puro.',
    requiredForBranches: ['graffiti', 'knowledge', 'breaking'],
    level: 'Toy'
  },
  {
    id: 'wild-style',
    title: 'Wild Style',
    year: 1983,
    url: 'https://www.youtube.com/watch?v=P6GW7dNmxh0',
    duration: '82 min',
    description: 'Primera pelicula de Hip Hop. Documental dramatizado con los verdaderos protagonistas de la cultura.',
    requiredForBranches: ['knowledge', 'graffiti'],
    level: 'Writer'
  },
  {
    id: 'beat-street',
    title: 'Beat Street',
    year: 1984,
    url: 'https://www.youtube.com/watch?v=dDsEqQyLTDk',
    duration: '105 min',
    description: 'Pelicula clasica que presenta DJing, MCing, Breaking y Graffiti en el contexto del Bronx de los 80.',
    requiredForBranches: ['knowledge', 'breaking'],
    level: 'Writer'
  },

  // ==================== MCING ====================
  {
    id: 'art-of-rap',
    title: 'Something from Nothing: The Art of Rap',
    year: 2012,
    url: 'https://www.youtube.com/watch?v=pRsutqE3V_0',
    duration: '111 min',
    description: 'Dirigido por Ice-T. Entrevistas con los mejores MCs sobre tecnica lirica, flow y la esencia del rap.',
    requiredForBranches: ['mcing'],
    level: 'King'
  },
  {
    id: 'freestyle-batalla',
    title: 'Batalla de los Gallos: El Documental',
    year: 2018,
    url: 'https://www.youtube.com/watch?v=8F5sQ9gP0_U',
    duration: '45 min',
    description: 'Historia de las competencias de freestyle en habla hispana y su impacto cultural.',
    requiredForBranches: ['mcing'],
    level: 'Writer'
  },
  {
    id: 'beef-hip-hop',
    title: 'Beef: Hip Hop Documentary',
    year: 2003,
    url: 'https://www.youtube.com/watch?v=_rTDC_TKZaM',
    duration: '90 min',
    description: 'Historia de las rivalidades mas famosas del Hip Hop y la cultura del battle rap.',
    requiredForBranches: ['mcing', 'knowledge'],
    level: 'King'
  },

  // ==================== DJING ====================
  {
    id: 'scratch',
    title: 'Scratch',
    year: 2001,
    url: 'https://archive.org/details/Scratch77DocMus2001DougPray.HiphopSpanish',
    duration: '92 min',
    description: 'Documental definitivo sobre el turntablism. Presenta a los mejores DJs del mundo explicando sus tecnicas.',
    requiredForBranches: ['djing'],
    level: 'King'
  },
  {
    id: 'dmc-world',
    title: 'DMC World DJ Championships',
    year: 2019,
    url: 'https://www.dmcdjchamps.com/',
    duration: '60 min',
    description: 'Historia del campeonato mundial de DJs y la evolucion del turntablism competitivo. Accede desde la web oficial del DMC.',
    requiredForBranches: ['djing'],
    level: 'Legend'
  },

  // ==================== BREAKING ====================
  {
    id: 'planet-bboy',
    title: 'Planet B-Boy',
    year: 2007,
    url: 'https://www.dailymotion.com/video/x2b1q32',
    duration: '95 min',
    description: 'Documental sobre el Battle of the Year y la escena global del breaking.',
    requiredForBranches: ['breaking'],
    level: 'King'
  },
  {
    id: 'freshest-kids',
    title: 'The Freshest Kids',
    year: 2002,
    url: 'https://www.youtube.com/watch?v=RxoWyGFSGuk',
    duration: '95 min',
    description: 'Historia completa del breaking desde sus origenes hasta la escena moderna.',
    requiredForBranches: ['breaking'],
    level: 'Writer'
  },

  // ==================== GRAFFITI ====================
  {
    id: 'exit-through-gift-shop',
    title: 'Exit Through the Gift Shop',
    year: 2010,
    url: 'https://watchdocumentaries.com/exit-through-the-gift-shop/',
    duration: '87 min',
    description: 'Documental de Banksy sobre el street art y la comercializacion del graffiti.',
    requiredForBranches: ['graffiti'],
    level: 'King'
  },
  {
    id: 'infamy',
    title: 'Infamy',
    year: 2005,
    url: 'https://archive.org/details/infamy_202304',
    duration: '93 min',
    description: 'Sigue a seis de los escritores de graffiti mas influyentes de Estados Unidos.',
    requiredForBranches: ['graffiti'],
    level: 'Writer'
  },
  {
    id: 'muelle-documental',
    title: 'Muelle: El Pionero',
    year: 2020,
    url: 'https://www.youtube.com/watch?v=O3V62Ms_xj8',
    duration: '25 min',
    description: 'Historia del primer escritor de graffiti autoctono en Espana.',
    requiredForBranches: ['graffiti'],
    level: 'Writer'
  }
]

export function getDocumentaryById(id: string): Documentary | undefined {
  return DOCUMENTARIES.find(d => d.id === id)
}

export function getDocumentariesByBranch(branchId: string): Documentary[] {
  return DOCUMENTARIES.filter(d => d.requiredForBranches.includes(branchId))
}

export function getDocumentariesByLevel(level: string): Documentary[] {
  return DOCUMENTARIES.filter(d => d.level === level)
}

export function getRequiredDocumentaries(branchId: string, level: string): Documentary[] {
  const levelOrder = ['Toy', 'Writer', 'King', 'Legend']
  const maxLevelIndex = levelOrder.indexOf(level)

  return DOCUMENTARIES.filter(d => {
    const docLevelIndex = levelOrder.indexOf(d.level)
    return d.requiredForBranches.includes(branchId) && docLevelIndex <= maxLevelIndex
  })
}
