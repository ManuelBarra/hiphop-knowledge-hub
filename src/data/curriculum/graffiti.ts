// Curriculum GRAFFITI - Hip Hop for Life
// Tu guia en arte visual urbano: del tag al wildstyle
import type { Lesson } from '@/types'

export const GRAFFITI_LESSONS: Lesson[] = [
  // ==================== NIVEL TOY ====================
  {
    id: 'graffiti-historia',
    title: 'De TAKI 183 a Muelle',
    description: 'Historia del graffiti desde sus origenes hasta la escena espanola.',
    duration: '30 min',
    xpReward: 55,
    level: 'Toy',
    category: 'historia',
    documentaryRequired: ['style-wars'],
    content: [
      { type: 'heading', content: 'Los Pioneros' },
      { type: 'text', content: 'El graffiti moderno nacio en Philadelphia (CORNBREAD) y Nueva York (TAKI 183) a finales de los 60s. Los writers empezaron firmando ("tagging") por toda la ciudad. Los trenes del subway se convirtieron en lienzos rodantes.' },
      { type: 'timeline', content: 'Historia del graffiti', timelineEvents: [
        { year: 1967, event: 'CORNBREAD comienza en Philadelphia' },
        { year: 1969, event: 'TAKI 183 populariza el tag en NYC' },
        { year: 1971, event: 'Articulo del NY Times sobre TAKI 183' },
        { year: 1973, event: 'Primeros whole cars (vagones completos)' },
        { year: 1983, event: 'Style Wars documenta la escena' },
        { year: 1985, event: 'Muelle activo en Madrid' }
      ]},
      { type: 'list', content: 'Leyendas del aerosol:', items: [
        'TAKI 183: Popularizo el tag en NYC (1969-1971)',
        'DONDI: Maestro del estilo en trenes',
        'SEEN: "El padrino del graffiti"',
        'LADY PINK: Pionera femenina',
        'PHASE 2: Creador del bubble style',
        'FUTURA 2000: Innovador abstracto'
      ]},
      { type: 'heading', content: 'Muelle: El Pionero Espanol' },
      { type: 'text', content: 'Juan Carlos Arguello ("Muelle") fue el pionero del graffiti autoctono en Madrid. Su evolucion desde una firma simple hasta un logotipo tridimensional con sombras demuestra como desarrollar una MARCA PERSONAL.' },
      { type: 'quote', content: '"El graffiti es la voz de los que no tienen voz." - Futura 2000' }
    ],
    resources: [
      { type: 'documentary', title: 'Style Wars (1983)', url: 'https://www.youtube.com/watch?v=f9KxbaSU-Eo', description: 'Documental seminal del graffiti' },
      { type: 'video', title: 'Quien fue Muelle?', url: 'https://www.youtube.com/watch?v=O3V62Ms_xj8', description: 'Historia del primer writer espanol' }
    ]
  },
  {
    id: 'graffiti-estilos',
    title: 'Progresion: Tag a Wildstyle',
    description: 'Evolucion tecnica estricta desde la firma hasta la complejidad maxima.',
    duration: '35 min',
    xpReward: 60,
    level: 'Toy',
    category: 'fundamentos',
    estimatedPracticeTime: '2 meses',
    practicalExercises: [
      {
        id: 'blackbook-100',
        type: 'writing',
        title: '100 Tags',
        instructions: 'Llena un blackbook (cuaderno) con 100 versiones de tu tag antes de tocar una lata. Varia estilos, inclinaciones y velocidades.',
        duration: '1 mes',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'El Tag (La Firma)' },
      { type: 'text', content: 'Estudio de la caligrafia gestual, el flow de la linea y la velocidad. Un buen tag debe ser: legible, rapido y tener estilo PROPIO. El dominio del "Handstyle" es prerrequisito para cualquier mural.' },
      { type: 'comparison', content: 'Progresion estilistica', tableData: {
        header: ['Nivel', 'Estilo', 'Caracteristicas'],
        rows: [
          ['1', 'Tag', 'Firma simple, una linea, rapida'],
          ['2', 'Throw-up', '2 colores, bubble letters, rapido'],
          ['3', 'Pieza', 'Multicolor, detallado, planificado'],
          ['4', 'Wildstyle', 'Letras entrelazadas, flechas, complejo']
        ]
      }},
      { type: 'heading', content: 'Throw-ups y Block Letters' },
      { type: 'text', content: 'Letras con volumen simple, legibles y de ejecucion rapida. Generalmente 2 colores: outline + fill. La velocidad es crucial.' },
      { type: 'heading', content: 'Piezas (Pieces)' },
      { type: 'text', content: 'Trabajo elaborado con multiples colores, efectos y detalles. Requiere planificacion y tiempo.' },
      { type: 'heading', content: 'Wildstyle' },
      { type: 'text', content: 'El nivel MAXIMO. Letras complejas, entrelazadas y distorsionadas. Las flechas y conexiones NO son decoracion aleatoria: son elementos ESTRUCTURALES.' },
      { type: 'warning', content: 'Domina el tag antes de intentar piezas. La base de TODO es el control de la mano y el spray. Sin fundamentos, el wildstyle es caos visual.' }
    ],
    resources: [
      { type: 'video', title: 'How to Draw Wildstyle', url: 'https://www.youtube.com/watch?v=e7t79-uAFxA', description: 'Tutorial avanzado de letras' }
    ]
  },

  // ==================== NIVEL APPRENTICE ====================
  {
    id: 'graffiti-herramientas',
    title: 'Herramientas Digitales (Krita/GIMP)',
    description: 'Software gratuito para bocetos y diseno.',
    duration: '40 min',
    xpReward: 65,
    level: 'Writer',
    category: 'practica',
    content: [
      { type: 'heading', content: 'Por Que Digital?' },
      { type: 'text', content: 'El boceto digital permite experimentar sin gastar materiales. Puedes probar colores, proporciones y composiciones antes de ir al muro.' },
      { type: 'heading', content: 'Krita: El Estandar Gratuito' },
      { type: 'text', content: 'Krita es software de pintura digital gratuito y open source. Tiene pinceles que simulan aerosol y marcadores.' },
      { type: 'list', content: 'Herramientas esenciales en Krita:', items: [
        'Pincel de spray: Para simular aerosol',
        'Pincel de tinta: Para outlines limpios',
        'Capas: Separa outline, fill, fondo',
        'Degradados: Para efectos de fade',
        'Transformar: Ajustar proporciones'
      ]},
      { type: 'heading', content: 'GIMP para Edicion' },
      { type: 'text', content: 'GIMP es util para editar fotos de tus piezas, crear mockups y preparar portfolio.' },
      { type: 'exercise', content: 'EJERCICIO: Crea un boceto digital de tu nombre en estilo bubble letters usando Krita. Usa al menos 3 colores mas outline.' }
    ],
    resources: [
      { type: 'tool', title: 'Krita', url: 'https://krita.org/', description: 'Software de pintura digital gratuito' },
      { type: 'tool', title: 'GIMP', url: 'https://www.gimp.org/', description: 'Editor de imagenes gratuito' }
    ]
  },
  {
    id: 'graffiti-tag-avanzado',
    title: 'Handstyle Avanzado',
    description: 'Desarrollar una firma distintiva y reconocible.',
    duration: '35 min',
    xpReward: 70,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['graffiti-estilos'],
    content: [
      { type: 'heading', content: 'El Handstyle Personal' },
      { type: 'text', content: 'Tu tag es tu identidad. Debe ser unico, fluido y ejecutable rapidamente. Los mejores tags son reconocibles incluso desde lejos.' },
      { type: 'list', content: 'Elementos de un buen handstyle:', items: [
        'Flujo continuo: Minimos levantamientos de la mano',
        'Ritmo: Variacion entre grueso y fino',
        'Proporciones: Letras equilibradas',
        'Elementos distintivos: Coronas, estrellas, flechas',
        'Velocidad: Ejecutable en segundos'
      ]},
      { type: 'heading', content: 'Estilos de Tag' },
      { type: 'list', content: 'Variaciones:', items: [
        'Script: Cursivo, fluido',
        'Print: Letras separadas, legibles',
        'Calligraphy: Influencia caligrafica',
        'Punk: Agresivo, angular',
        'Sleek: Minimalista, limpio'
      ]},
      { type: 'exercise', content: 'EJERCICIO: Desarrolla 5 versiones diferentes de tu tag. Practica cada una hasta poder ejecutarla en menos de 3 segundos.' }
    ],
    resources: [
      { type: 'video', title: 'Handstyle Tutorial', url: 'https://www.graffiti-empire.com/graffiti-tags-and-handstyles/', description: 'Como desarrollar tu firma' }
    ]
  },

  // ==================== NIVEL WRITER ====================
  {
    id: 'graffiti-throwups',
    title: 'Throw-ups y Block Letters',
    description: 'Letras con volumen, rapidas y efectivas.',
    duration: '40 min',
    xpReward: 75,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['graffiti-tag-avanzado'],
    content: [
      { type: 'heading', content: 'El Throw-up' },
      { type: 'text', content: 'El throw-up es el paso entre el tag y la pieza. Letras con volumen, generalmente 2 colores (fill + outline), ejecutables en minutos.' },
      { type: 'list', content: 'Tecnica de throw-up:', items: [
        '1. Dibuja las letras base (outline rapido)',
        '2. Rellena con el color principal',
        '3. Outline final mas definido',
        '4. Opcional: highlights, sombras simples'
      ]},
      { type: 'heading', content: 'Block Letters' },
      { type: 'text', content: 'Letras geometricas, solidas, con peso visual. La base para entender proporciones y construccion.' },
      { type: 'comparison', content: 'Throw-up vs Pieza', tableData: {
        header: ['Aspecto', 'Throw-up', 'Pieza'],
        rows: [
          ['Tiempo', '5-15 min', '1-4 horas'],
          ['Colores', '2-3', '5+'],
          ['Detalle', 'Minimo', 'Alto'],
          ['Proposito', 'Cantidad/bombing', 'Calidad/arte']
        ]
      }},
      { type: 'exercise', content: 'EJERCICIO: Practica throw-ups cronometrados. Meta: completar tu nombre en 10 minutos con fill + outline limpio.' }
    ],
    resources: [
      { type: 'video', title: 'Throw-up Tutorial', url: 'https://graffitibible.com/how-to-do-throw-ups/', description: 'Tecnica rapida' }
    ]
  },
  {
    id: 'graffiti-characters',
    title: 'Creacion de Characters',
    description: 'Personajes que complementan las letras.',
    duration: '45 min',
    xpReward: 80,
    level: 'Writer',
    category: 'tecnica',
    content: [
      { type: 'heading', content: 'El Character' },
      { type: 'text', content: 'Los characters son personajes que acompanan las letras. Pueden ser caricaturas, figuras abstractas, mascotas o cualquier elemento figurativo.' },
      { type: 'list', content: 'Estilos de character:', items: [
        'Cartoon: Influencia de comics/animacion',
        'Realista: Retratos, figuras humanas',
        'Abstracto: Formas organicas, surrealismo',
        'Mascota: Personaje recurrente personal',
        'Iconico: Simbolos y logos'
      ]},
      { type: 'heading', content: 'Integracion con Letras' },
      { type: 'text', content: 'Un buen character complementa las letras, no compite con ellas. Deben formar una composicion equilibrada.' },
      { type: 'exercise', content: 'EJERCICIO: Disena un character que represente tu estilo. Practicalo hasta poder dibujarlo consistentemente.' }
    ],
    resources: [
      { type: 'video', title: 'Character Design', url: 'https://www.bombingscience.com/graffiti-tutorial-video-graff-characters/', description: 'Como crear personajes' }
    ]
  },
  {
    id: 'graffiti-perspectiva',
    title: 'Perspectiva y Trampantojo',
    description: 'Geometria descriptiva aplicada al arte urbano.',
    duration: '50 min',
    xpReward: 85,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['graffiti-throwups'],
    content: [
      { type: 'heading', content: 'Perspectiva Conica' },
      { type: 'text', content: 'El graffiti moderno exige conocimientos de dibujo tecnico. La perspectiva con 1 y 2 puntos de fuga da tridimensionalidad coherente a las letras.' },
      { type: 'list', content: 'Tipos de perspectiva:', items: [
        '1 punto de fuga: Profundidad simple, frontal',
        '2 puntos de fuga: Angulos, esquinas',
        '3 puntos de fuga: Vista extrema, dramatica',
        'Perspectiva forzada: Ilusion optica'
      ]},
      { type: 'heading', content: 'Pseudo-Perspectiva y Perspectiva Forzada' },
      { type: 'text', content: 'Tecnicas avanzadas para crear profundidad extrema o ilusiones opticas donde las letras parecen FLOTAR o EMERGER del muro.' },
      { type: 'heading', content: 'Teoria del Color' },
      { type: 'list', content: 'Principios esenciales:', items: [
        'Colores complementarios para sombras y brillos',
        'Tecnicas de degradado (fade) con aerosol',
        'Contraste para legibilidad a distancia',
        'Temperatura de color para profundidad'
      ]},
      { type: 'exercise', content: 'EJERCICIO: Dibuja tu nombre en perspectiva de 2 puntos de fuga. Las lineas de construccion deben ser visibles.' }
    ],
    resources: [
      { type: 'video', title: 'Advanced Graffiti 3D', url: 'https://www.youtube.com/watch?v=NcVEvKbh0rU', description: 'Tutorial de perspectiva' },
      { type: 'video', title: 'Pseudo Perspective', url: 'https://www.youtube.com/watch?v=91AQQ_qzNLQ', description: 'Tecnica avanzada' }
    ]
  },

  // ==================== NIVEL OLD SCHOOL ====================
  {
    id: 'graffiti-legal',
    title: 'Muros Legales y Etiqueta',
    description: 'Gestion de espacios legales y normas de la comunidad.',
    duration: '30 min',
    xpReward: 65,
    level: 'King',
    category: 'practica',
    content: [
      { type: 'heading', content: 'Espacios Legales' },
      { type: 'text', content: 'Los muros legales permiten practicar y crear sin riesgo. Existen en casi todas las ciudades. Aprender a encontrarlos y usarlos correctamente es esencial.' },
      { type: 'heading', content: 'Etiqueta de Muros de Rotacion' },
      { type: 'list', content: 'Reglas no escritas:', items: [
        'Respeta piezas recientes de mayor calidad',
        'No pises work de menos de 2 semanas',
        'Si es mejor que lo tuyo, NO lo tapes',
        'Comunica con la escena local',
        'Limpia tu basura (latas vacias, caps)'
      ]},
      { type: 'heading', content: 'Encontrar Muros' },
      { type: 'list', content: 'Recursos:', items: [
        'Legal Walls: Base de datos global',
        'Grupos locales de graffiti',
        'Asociaciones culturales',
        'Ayuntamientos (programas de arte urbano)',
        'Negocios que buscan murales'
      ]},
      { type: 'tip', content: 'El paso de ilegal a legal no es "venderse". Es EVOLUCIONAR. Los pioneros tambien pintaron murales comisionados.' }
    ],
    resources: [
      { type: 'tool', title: 'Legal Walls', url: 'https://www.legal-walls.net/', description: 'Base de datos de muros legales' }
    ]
  },
  {
    id: 'graffiti-wildstyle',
    title: 'Wildstyle Maestro',
    description: 'Dominio del estilo mas complejo y codificado.',
    duration: '55 min',
    xpReward: 100,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['graffiti-perspectiva'],
    content: [
      { type: 'heading', content: 'Anatomia del Wildstyle' },
      { type: 'text', content: 'El wildstyle es el doctorado del lettering. Letras que se entrelazan, flechas, conexiones, extensiones - todo con proposito estructural.' },
      { type: 'list', content: 'Elementos del wildstyle:', items: [
        'Flechas: Direccion, movimiento, agresividad',
        'Conexiones: Unen letras, crean fluidez',
        'Extensiones: Rompen el rectangulo, dinamismo',
        'Entrelazado: Letras que pasan unas sobre otras',
        'Bits: Pequenos elementos decorativos'
      ]},
      { type: 'heading', content: 'Legibilidad vs Complejidad' },
      { type: 'text', content: 'El wildstyle mas avanzado puede ser ilegible para el ojo no entrenado. Hay un equilibrio entre complejidad y comunicacion.' },
      { type: 'warning', content: 'El wildstyle sin fundamentos solidos es solo caos. Domina cada nivel anterior primero.' },
      { type: 'exercise', content: 'EJERCICIO: Estudia 10 piezas wildstyle de maestros. Analiza: como conectan las letras? donde van las flechas? cual es la estructura?' }
    ],
    resources: [
      { type: 'video', title: 'Wildstyle Step by Step', url: 'https://www.youtube.com/watch?v=82VSf8xcHwo', description: 'Alfabeto wildstyle' }
    ]
  },

  // ==================== NIVEL KING ====================
  {
    id: 'graffiti-profesional',
    title: 'Portfolio y Contratos',
    description: 'Transicion a carrera profesional como muralista.',
    duration: '45 min',
    xpReward: 95,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['graffiti-legal'],
    content: [
      { type: 'heading', content: 'El Portfolio Profesional' },
      { type: 'text', content: 'Para trabajar profesionalmente necesitas un portfolio que demuestre tu rango, consistencia y profesionalismo.' },
      { type: 'list', content: 'Elementos del portfolio:', items: [
        'Fotos de alta calidad de tus mejores piezas',
        'Proceso: bocetos a pieza final',
        'Variedad: lettering, characters, murales completos',
        'Contexto: ubicacion, tamano, cliente',
        'Testimonios de clientes anteriores'
      ]},
      { type: 'heading', content: 'Presupuestos y Contratos' },
      { type: 'list', content: 'Consideraciones:', items: [
        'Tamano del muro (m2)',
        'Complejidad del diseno',
        'Materiales (quién los provee)',
        'Tiempo estimado',
        'Derechos de imagen',
        'Condiciones del espacio'
      ]},
      { type: 'heading', content: 'Derechos y Legales' },
      { type: 'text', content: 'Como artista, tienes derechos sobre tu obra. Entiende copyright, licencias y contratos antes de aceptar trabajos.' },
      { type: 'warning', content: 'NUNCA trabajes sin contrato por escrito. Protege tu trabajo y tu tiempo.' }
    ],
    resources: [
      { type: 'document', title: 'Guia de Contratos para Artistas', url: 'https://guitarrec.com/contratos-musicales-guia-completa/', description: 'Aspectos legales' }
    ]
  }
]

export function getGraffitiLessons(): Lesson[] {
  return GRAFFITI_LESSONS
}

export function getGraffitiLessonById(id: string): Lesson | undefined {
  return GRAFFITI_LESSONS.find(l => l.id === id)
}
