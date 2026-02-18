// Curriculum BREAKING - Hip Hop for Life
// Tu guia en B-boying/B-girling, la danza del Hip Hop
import type { Lesson } from '@/types'

export const BREAKING_LESSONS: Lesson[] = [
  // ==================== NIVEL TOY ====================
  {
    id: 'breaking-historia',
    title: 'Rock Steady Crew y Origenes',
    description: 'Conocimiento de las crews legendarias y el contexto del baile.',
    duration: '25 min',
    xpReward: 50,
    level: 'Toy',
    category: 'historia',
    prerequisites: ['knowledge-genesis'],
    content: [
      { type: 'heading', content: 'El Nacimiento del Breaking' },
      { type: 'text', content: 'El Breaking (termino correcto frente al mediatico "breakdance") nacio en el South Bronx a principios de los 70s. Los B-boys y B-girls bailaban durante los "breaks" que DJ Kool Herc extendia con su tecnica Merry-Go-Round.' },
      { type: 'warning', content: 'El termino correcto es BREAKING o B-boying/B-girling. "Breakdance" es un termino comercial de los 80s rechazado por la comunidad.' },
      { type: 'heading', content: 'Rock Steady Crew' },
      { type: 'text', content: 'Fundada en el Bronx en 1977 por Jimmy D y JoJo. Figuras como Crazy Legs y Ken Swift llevaron el baile de los parques a escenarios mundiales. La RSC no es solo un grupo de baile: es una FAMILIA EXTENDIDA y sistema de soporte social.' },
      { type: 'list', content: 'Crews legendarias:', items: [
        'Rock Steady Crew (1977): La mas influyente y longeva.',
        'New York City Breakers: Llevaron el breaking a los medios mainstream.',
        'Dynamic Rockers: Rivales historicos de Rock Steady.',
        'Zulu Kings: Relacionados con la Universal Zulu Nation.',
        'Floor Lords: Innovadores de footwork.'
      ]},
      { type: 'quote', content: '"Breaking es expresion pura. Es contar tu historia sin palabras." - Crazy Legs' }
    ],
    resources: [
      { type: 'documentary', title: 'Beat Street (1984)', url: 'https://www.youtube.com/watch?v=dDsEqQyLTDk', description: 'Pelicula clasica de la cultura' },
      { type: 'video', title: 'Historia de Rock Steady Crew', url: 'https://hiphopelements.com/v2/Knowledge/RocksteadyHistory.htm', description: 'Archivo historico' }
    ]
  },
  {
    id: 'breaking-fundamentos',
    title: 'Los 4 Fundamentos',
    description: 'Dominio de los cuatro niveles espaciales del Breaking.',
    duration: '35 min',
    xpReward: 65,
    level: 'Toy',
    category: 'fundamentos',
    estimatedPracticeTime: '1 mes',
    content: [
      { type: 'heading', content: 'Los Cuatro Niveles' },
      { type: 'text', content: 'El Breaking se divide en cuatro fundamentos que representan diferentes niveles espaciales y tipos de movimiento.' },
      { type: 'comparison', content: 'Los 4 fundamentos', tableData: {
        header: ['Fundamento', 'Nivel', 'Descripcion'],
        rows: [
          ['Toprock', 'De pie', 'Baile de pie, carta de presentacion'],
          ['Footwork', 'Suelo', 'Trabajo de pies con manos como soporte'],
          ['Power Moves', 'Dinamico', 'Movimientos acrobaticos con inercia'],
          ['Freezes', 'Estatico', 'Posturas de congelacion']
        ]
      }},
      { type: 'heading', content: 'Toprock (Nivel Superior)' },
      { type: 'text', content: 'El baile de pie. Es tu CARTA DE PRESENTACION antes de descender al suelo. Demuestra estilo y actitud.' },
      { type: 'list', content: 'Pasos obligatorios:', items: ['Indian Step', 'Cross Step', 'Salsa Step', 'Kick & Spin', 'March Step'] },
      { type: 'heading', content: 'Footwork / Downrock (Nivel Inferior)' },
      { type: 'text', content: 'Trabajo de pies con las manos como soporte en el suelo. Desarrolla agilidad y ritmo.' },
      { type: 'list', content: 'Pasos clave:', items: ['6-step (FUNDAMENTAL)', '3-step', 'CCs', 'Sweeps', 'Hooks'] },
      { type: 'warning', content: 'Empieza por Toprock y Footwork. Los Power Moves vienen DESPUES de tener fuerza y coordinacion. Saltarse etapas = lesiones.' }
    ],
    resources: [
      { type: 'document', title: 'Encyclopedia of Breakdancing', url: 'https://breakdancingninja.com/Music/Encyclopedia_Of_Breakdancing.pdf', description: 'Enciclopedia completa de movimientos' }
    ]
  },

  // ==================== NIVEL APPRENTICE ====================
  {
    id: 'breaking-calistenia',
    title: 'Calistenia B-Boy Especifica',
    description: 'Programa obligatorio para prevencion de lesiones y mejora del rendimiento.',
    duration: '40 min',
    xpReward: 70,
    level: 'Writer',
    category: 'fundamentos',
    estimatedPracticeTime: '2 meses',
    practicalExercises: [
      {
        id: 'rutina-calistenia',
        type: 'physical',
        title: 'Rutina de Calistenia',
        instructions: 'Realiza esta rutina 3 veces por semana durante un mes ANTES de intentar power moves.',
        duration: '45 min',
        frequency: '3x semana',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'Entrenamiento Isometrico' },
      { type: 'text', content: 'Ejercicios estaticos para fortalecer tendones y estabilizadores, CRUCIALES para los freezes.' },
      { type: 'practice_routine', content: 'Rutina isometrica', routineItems: [
        { step: 'Planchas', duration: '3 series max', notes: 'Core activado' },
        { step: 'L-sits', duration: '3x15-30 seg', notes: 'Piernas paralelas al suelo' },
        { step: 'Pino contra pared', duration: '3x30-60 seg', notes: 'Brazos bloqueados' },
        { step: 'Hollow body hold', duration: '3x30 seg', notes: 'Espalda baja pegada al suelo' }
      ]},
      { type: 'heading', content: 'Fuerza Explosiva' },
      { type: 'list', content: 'Para altura y velocidad en power moves:', items: [
        'Sentadillas con salto: 3x15',
        'Flexiones pliometricas: 3x10',
        'Burpees: 3x10',
        'Mountain climbers: 3x30 seg'
      ]},
      { type: 'heading', content: 'Flexibilidad Activa' },
      { type: 'text', content: 'Estiramientos dinamicos ANTES de practicar, estaticos DESPUES.' },
      { type: 'list', content: 'Areas criticas:', items: [
        'Apertura de cadera (para Flares y Windmills)',
        'Flexibilidad de hombros',
        'Movilidad de munecas (las mas castigadas)',
        'Isquiotibiales'
      ]},
      { type: 'warning', content: 'Sin esta base de fuerza y flexibilidad, el riesgo de lesion en power moves es MUY ALTO.' }
    ],
    resources: [
      { type: 'video', title: 'Freeze Conditioning', url: 'https://www.youtube.com/watch?v=o0xTZislze8', description: 'Ejercicios de equilibrio para freezes' },
      { type: 'video', title: 'Bboy Conditioning Workout', url: 'https://www.youtube.com/watch?v=j-EvSNXXOrA', description: 'Rutina completa de fuerza' }
    ]
  },
  {
    id: 'breaking-toprock',
    title: 'Toprock Avanzado',
    description: 'Expandir el vocabulario de pie con estilo propio.',
    duration: '35 min',
    xpReward: 65,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['breaking-fundamentos'],
    content: [
      { type: 'heading', content: 'Mas Alla de lo Basico' },
      { type: 'text', content: 'El toprock basico te permite entrar al cypher. El toprock avanzado te hace DESTACAR antes de tocar el suelo.' },
      { type: 'list', content: 'Pasos avanzados:', items: [
        'Power Step: Variaciones con saltos',
        'Shuffle: Deslizamientos laterales',
        'Kick patterns: Combinaciones de patadas',
        'Spins: Giros de pie',
        'Floor touches: Toques al suelo sin bajar'
      ]},
      { type: 'heading', content: 'Desarrollar Estilo Propio' },
      { type: 'text', content: 'Tu toprock debe reflejar tu personalidad. Algunos son agresivos, otros fluidos, otros geometricos. Encuentra TU expresion.' },
      { type: 'exercise', content: 'EJERCICIO: Graba tu toprock de 30 segundos. Analiza: hay repeticiones? variedad de niveles? expresion facial? Mejora cada elemento.' }
    ],
    resources: [
      { type: 'video', title: 'Advanced Toprock', url: 'https://www.youtube.com/watch?v=ISx-VKDrCuI', description: 'Tutorial de pasos avanzados' }
    ]
  },

  // ==================== NIVEL WRITER ====================
  {
    id: 'breaking-footwork',
    title: 'Footwork Complejo',
    description: 'Patrones avanzados de trabajo de pies en el suelo.',
    duration: '45 min',
    xpReward: 80,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['breaking-toprock'],
    content: [
      { type: 'heading', content: 'Del 6-Step a Patrones Complejos' },
      { type: 'text', content: 'El 6-step es la base, pero el footwork de elite combina multiples patrones, transiciones y variaciones.' },
      { type: 'list', content: 'Patrones avanzados:', items: [
        'CCs (Coffee Grinders): Giros con pierna extendida',
        'Shuffles: Cambios rapidos de peso',
        'Threads: Pasar piernas entre brazos',
        'Pretzel: Giros con piernas cruzadas',
        'Kick outs: Extensiones explosivas'
      ]},
      { type: 'heading', content: 'Transiciones' },
      { type: 'text', content: 'Un buen breaker fluye entre patrones sin pausas obvias. Las transiciones son tan importantes como los movimientos.' },
      { type: 'exercise', content: 'EJERCICIO: Crea una secuencia de 32 tiempos combinando al menos 4 patrones diferentes con transiciones fluidas.' }
    ],
    resources: [
      { type: 'video', title: 'Footwork Tutorials', url: 'https://www.youtube.com/watch?v=7SRuyFEZfAI', description: 'Patrones complejos' }
    ]
  },
  {
    id: 'breaking-power-basicos',
    title: 'Power Moves Basicos',
    description: 'Introduccion segura a los movimientos acrobaticos.',
    duration: '50 min',
    xpReward: 90,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['breaking-calistenia'],
    estimatedPracticeTime: '3 meses',
    content: [
      { type: 'heading', content: 'Progresion de Power Moves' },
      { type: 'text', content: 'Los power moves usan inercia y fuerza centrifuga. Son espectaculares pero requieren MUCHA preparacion fisica.' },
      { type: 'list', content: 'Orden de aprendizaje recomendado:', items: [
        '1. Backspin: Girar sobre la espalda (entrada a power)',
        '2. Shoulder freeze: Base para windmill',
        '3. Windmill: Girar sobre hombros/espalda',
        '4. Swipe: Movimiento de transicion',
        '5. Flare: Derivado de gimnasia'
      ]},
      { type: 'heading', content: 'El Windmill' },
      { type: 'text', content: 'El windmill es el power move mas iconico. Giras sobre los hombros y espalda con las piernas abiertas en V.' },
      { type: 'practice_routine', content: 'Progresion Windmill', routineItems: [
        { step: 'Backspin limpio', duration: '2 semanas', notes: '10 rotaciones minimo' },
        { step: 'Shoulder freeze solido', duration: '1 semana', notes: '30 seg sin caer' },
        { step: 'Baby windmill (con ayuda)', duration: '2 semanas', notes: 'Entender el momentum' },
        { step: 'Windmill completo', duration: '4 semanas', notes: '3 rotaciones continuas' }
      ]},
      { type: 'warning', content: 'SIEMPRE entrena power moves sobre superficie acolchada. Las lesiones de cuello y muneca pueden ser graves.' }
    ],
    resources: [
      { type: 'video', title: 'Windmill Tutorial', url: 'https://www.youtube.com/watch?v=nOMUE6Pfw2I', description: 'Paso a paso' }
    ]
  },

  // ==================== NIVEL OLD SCHOOL ====================
  {
    id: 'breaking-musicalidad',
    title: 'Bailar la Musica',
    description: 'Conectar el movimiento con los elementos musicales.',
    duration: '40 min',
    xpReward: 80,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['breaking-footwork'],
    content: [
      { type: 'heading', content: 'Mas Alla del Ritmo Basico' },
      { type: 'text', content: 'Un B-boy de verdad no solo sigue el beat: interpreta la musica. Reacciona a los breaks, los drops, las melodias.' },
      { type: 'list', content: 'Elementos a escuchar:', items: [
        'El bombo: Tu base ritmica principal',
        'La caja: Acentos y golpes',
        'Hi-hats: Detalles y velocidad',
        'Melodia: Expresion y sentimiento',
        'Breaks: Momentos para destacar'
      ]},
      { type: 'heading', content: 'Tocar los Sonidos' },
      { type: 'text', content: 'Cada sonido de la musica puede tener un movimiento correspondiente. Un hit del snare puede ser un freeze. Un crescendo puede ser un power move.' },
      { type: 'exercise', content: 'EJERCICIO: Escoge una cancion con breakbeats. Mapea cada seccion musical a un tipo de movimiento. Practica hasta que la coreografia surja naturalmente.' }
    ],
    resources: [
      { type: 'video', title: 'Musicality in Breaking', url: 'https://www.youtube.com/watch?v=YnL7qWeQFfk', description: 'Como interpretar la musica' }
    ]
  },
  {
    id: 'breaking-battles',
    title: 'Historia de Battles',
    description: 'Evolucion de las competencias de breaking.',
    duration: '35 min',
    xpReward: 75,
    level: 'King',
    category: 'historia',
    prerequisites: ['breaking-historia'],
    content: [
      { type: 'heading', content: 'De las Calles a los Estadios' },
      { type: 'text', content: 'Las batallas de breaking comenzaron en las calles del Bronx como forma de resolver conflictos sin violencia. Hoy son eventos internacionales con millones de espectadores.' },
      { type: 'timeline', content: 'Historia de battles', timelineEvents: [
        { year: 1977, event: 'Primeras batallas callejeras documentadas' },
        { year: 1983, event: 'Breaking llega a MTV y peliculas' },
        { year: 1990, event: 'Battle of the Year comienza en Alemania' },
        { year: 2004, event: 'Red Bull BC One primera edicion' },
        { year: 2024, event: 'Breaking debuta en Juegos Olimpicos Paris' }
      ]},
      { type: 'heading', content: 'Formatos de Competencia' },
      { type: 'list', content: 'Tipos de battles:', items: [
        '1 vs 1: El formato clasico, puro',
        'Crew vs Crew: Trabajo en equipo',
        'All styles: Incluye otros estilos de danza',
        '7 to Smoke: Eliminacion continua',
        'Cypher battles: Formato circular informal'
      ]}
    ],
    resources: [
      { type: 'documentary', title: 'Planet B-Boy', url: 'https://www.dailymotion.com/video/x2b1q32', description: 'Documental sobre BOTY' }
    ]
  },

  // ==================== NIVEL KING ====================
  {
    id: 'breaking-signature',
    title: 'Crear Movimientos Propios',
    description: 'Desarrollar vocabulario unico y reconocible.',
    duration: '45 min',
    xpReward: 100,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['breaking-power-basicos'],
    content: [
      { type: 'heading', content: 'El Signature Move' },
      { type: 'text', content: 'Un signature move es un movimiento unico que te identifica. Cuando la gente lo ve, sabe que eres TU. Es el sello de un verdadero King.' },
      { type: 'list', content: 'Como desarrollar movimientos propios:', items: [
        'Combina elementos de diferentes fundamentos',
        'Experimenta con transiciones inusuales',
        'Anade variaciones personales a movimientos clasicos',
        'Incorpora elementos de otras disciplinas',
        'Escucha a tu cuerpo: que se siente natural para ti?'
      ]},
      { type: 'heading', content: 'Documentar y Perfeccionar' },
      { type: 'text', content: 'Graba todo. Analiza. Perfecciona. Un signature move debe ser ejecutable consistentemente bajo presion.' },
      { type: 'exercise', content: 'EJERCICIO: Crea 3 movimientos o transiciones originales. Documentalas en video. Perfeccionalas durante un mes hasta poder ejecutarlas impecablemente.' }
    ],
    resources: [
      { type: 'video', title: 'Developing Original Moves', url: 'https://www.youtube.com/watch?v=bilUor0bv3g', description: 'Como crear tu estilo' }
    ]
  },
  {
    id: 'breaking-judging',
    title: 'Judging y Criterios',
    description: 'Como se evaluan las batallas profesionalmente.',
    duration: '40 min',
    xpReward: 90,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['breaking-battles'],
    content: [
      { type: 'heading', content: 'Criterios de Evaluacion' },
      { type: 'text', content: 'En competencias profesionales, los jueces evaluan multiples dimensiones del baile.' },
      { type: 'comparison', content: 'Criterios de judging', tableData: {
        header: ['Criterio', 'Peso', 'Que se evalua'],
        rows: [
          ['Fundamentos', '25%', 'Dominio de toprock, footwork, freezes, power'],
          ['Originalidad', '25%', 'Movimientos unicos, creatividad'],
          ['Dinamica', '20%', 'Variedad de niveles, velocidades, energia'],
          ['Musicalidad', '15%', 'Conexion con la musica, interpretacion'],
          ['Ejecucion', '15%', 'Limpieza, control, precision']
        ]
      }},
      { type: 'heading', content: 'Battle IQ' },
      { type: 'text', content: 'Mas alla de la tecnica, un King entiende la estrategia de battle: cuando atacar, cuando responder, como leer al oponente.' },
      { type: 'list', content: 'Elementos de Battle IQ:', items: [
        'Respuesta directa: Contestar al oponente',
        'Gestion de energia: No agotar todo en la primera ronda',
        'Lectura del publico: Alimentar su energia',
        'Control emocional: No dejarse provocar'
      ]}
    ],
    resources: [
      { type: 'document', title: 'Red Bull BC One Judging', url: 'https://www.redbull.com/int-en/judges-criteria-breaking-competitions', description: 'Criterios oficiales' }
    ]
  }
]

export function getBreakingLessons(): Lesson[] {
  return BREAKING_LESSONS
}

export function getBreakingLessonById(id: string): Lesson | undefined {
  return BREAKING_LESSONS.find(l => l.id === id)
}
