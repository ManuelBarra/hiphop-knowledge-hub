// Curriculum KNOWLEDGE - Hip Hop for Life
// Tu guia en el quinto elemento: filosofia, historia y valores
import type { Lesson } from '@/types'

export const KNOWLEDGE_LESSONS: Lesson[] = [
  // ==================== NIVEL TOY ====================
  {
    id: 'knowledge-genesis',
    title: 'Genesis Sociopolitica: Hoe Avenue 1971',
    description: 'Analisis critico del contexto que dio origen al Hip Hop en el South Bronx.',
    duration: '25 min',
    xpReward: 50,
    level: 'Toy',
    category: 'historia',
    estimatedPracticeTime: '1 semana',
    content: [
      { type: 'heading', content: 'El South Bronx: Zona Cero' },
      { type: 'text', content: 'Para comprender la esencia del Hip Hop, debes analizar criticamente el contexto socioeconomico del sur del Bronx a finales de los anos 60 y principios de los 70. La construccion del Cross Bronx Expressway fracturo vecindarios, acelerando el "white flight" y concentrando a comunidades afroamericanas, caribenas y latinas en un entorno de infraestructura colapsada.' },
      { type: 'warning', content: 'La narrativa no se centra en la victimizacion, sino en la RESILIENCIA CREATIVA.' },
      { type: 'heading', content: 'La Reunion de Paz de Hoe Avenue (1971)' },
      { type: 'text', content: 'El 2 de diciembre de 1971, Cornell Benjamin ("Black Benjie"), mediador de paz de los Ghetto Brothers, fue asesinado mientras negociaba una tregua. En lugar de iniciar una guerra, Benjamin Melendez convoco una cumbre de paz.' },
      { type: 'timeline', content: 'Cronologia del nacimiento', timelineEvents: [
        { year: 1959, event: 'Comienza construccion del Cross Bronx Expressway' },
        { year: 1968, event: 'Incendios y abandono urbano alcanzan su pico' },
        { year: 1971, event: 'Asesinato de Black Benjie y Tregua de Hoe Avenue' },
        { year: 1973, event: 'Primera block party de DJ Kool Herc' },
        { year: 1977, event: 'Fundacion de Rock Steady Crew' }
      ]},
      { type: 'text', content: 'El 8 de diciembre de 1971, en el Boys Club de Hoe Avenue, se reunieron representantes de pandillas: Black Spades, Savage Skulls, Seven Immortals y Turbans. Esta tregua fue el "Big Bang" sociologico que permitio el nacimiento del Hip Hop.' },
      { type: 'list', content: 'Impacto historico de la tregua:', items: [
        'Libertad de movimiento: Los jovenes podian cruzar "fronteras" territoriales hacia las block parties',
        'Transformacion de energia: Afrika Bambaataa (Black Spades) redirigió las pandillas hacia la Universal Zulu Nation',
        'Intercambio cultural: Polinizacion cruzada entre ritmos latinos y funk afroamericano'
      ]},
      { type: 'quote', content: '"El Hip Hop nacio porque la violencia se transformo en competencia artistica." - Afrika Bambaataa' },
      { type: 'tip', content: 'Documental obligatorio: "Rubble Kings" - Contexto completo de las pandillas previo al Hip Hop.' },
      { type: 'exercise', content: 'EJERCICIO: Investiga el Cross Bronx Expressway y su impacto en las comunidades. Escribe un parrafo conectando este evento con la necesidad de expresion artistica.' }
    ],
    resources: [
      { type: 'documentary', title: 'Rubble Kings', url: 'https://www.youtube.com/watch?v=caogULtTeLk', description: 'Documental sobre las pandillas del Bronx' },
      { type: 'archive', title: 'Cornell Hip Hop Collection', url: 'https://rmc.library.cornell.edu/hiphop/', description: 'Archivo historico de Cornell University' },
      { type: 'document', title: 'Graphic History of Hip Hop', url: 'https://resources.newamericanhistory.org/graphic-history-hip-hop-v1-1', description: 'Historia visual gratuita' }
    ],
    documentaryRequired: ['rubble-kings']
  },
  {
    id: 'knowledge-declaration',
    title: 'La Declaracion de Paz del Hip Hop',
    description: 'Estudio de los 18 principios presentados ante la ONU en 2001.',
    duration: '30 min',
    xpReward: 60,
    level: 'Toy',
    category: 'teoria',
    prerequisites: ['knowledge-genesis'],
    estimatedPracticeTime: '2 semanas',
    practicalExercises: [
      {
        id: 'declaration-essay',
        type: 'writing',
        title: 'Ensayo sobre Principio 7',
        instructions: 'Escribe un ensayo de 500 palabras sobre como aplicarias el Principio 7 (la cultura no esta a la venta) en tu carrera artistica.',
        duration: '2 horas',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'Un Documento Normativo, No Sugerente' },
      { type: 'text', content: 'La Declaracion de Paz del Hip Hop fue firmada en la sede de las Naciones Unidas el 16 de mayo de 2001. Este documento establece que el Hip Hop es una cultura internacional de paz y prosperidad, NO un producto de consumo masivo.' },
      { type: 'heading', content: 'Los 18 Principios Fundamentales' },
      { type: 'list', content: 'Principios clave que debes memorizar:', items: [
        'Principio 1: Hip Hop es un termino que describe nuestra conciencia colectiva independiente.',
        'Principio 4 (Conciencia): Reconocemos nuestra influencia en la sociedad, especialmente en los ninos.',
        'Principio 7 (Economia): Los elementos pueden intercambiarse por dinero, pero la cultura NO esta a la venta.',
        'Principio 12 (No Violencia): La cultura no participa en ninguna forma de odio, engano, prejuicio o robo.',
        'Principio 15 (Ecologia): Respeto por la naturaleza y el planeta como "padre nutricio".',
        'Principio 18: Hip Hop es una cultura de paz y prosperidad para todos.'
      ]},
      { type: 'comparison', content: 'Comparacion entre cultura y producto', tableData: {
        header: ['Aspecto', 'Cultura Hip Hop', 'Producto Comercial'],
        rows: [
          ['Valor', 'Intrinseco, espiritual', 'Monetario'],
          ['Transmision', 'Mentoría, comunidad', 'Compra-venta'],
          ['Propiedad', 'Colectiva', 'Corporativa'],
          ['Proposito', 'Transformacion social', 'Ganancia']
        ]
      }},
      { type: 'quote', content: '"Hip Hop is a culture of peace and prosperity." - Declaracion, Principio 18' },
      { type: 'tip', content: 'La Declaracion tiene 18 principios. Un verdadero estudiante de la cultura debe conocerlos TODOS.' },
      { type: 'exercise', content: 'EJERCICIO: Descarga y lee completa la Declaracion de Paz. Identifica los 3 principios que mas resuenan contigo y explicar por que.' }
    ],
    resources: [
      { type: 'document', title: 'Hip Hop Declaration of Peace (PDF)', url: 'https://static1.squarespace.com/static/515b8115e4b054dae3f9d4ec/t/5507b753e4b03d87d0ce6fe0/1426569043428/The+Hip+Hop+Declaration+of+Peace.pdf', description: 'Documento oficial completo' }
    ]
  },

  // ==================== NIVEL APPRENTICE ====================
  {
    id: 'knowledge-gospel',
    title: 'Filosofia: El Evangelio y H-LAW',
    description: 'Introduccion al marco conceptual H-LAW de KRS-One.',
    duration: '35 min',
    xpReward: 75,
    level: 'Writer',
    category: 'teoria',
    prerequisites: ['knowledge-declaration'],
    estimatedPracticeTime: '1 mes',
    practicalExercises: [
      {
        id: 'hlaw-diary',
        type: 'daily',
        title: 'Diario H-LAW',
        instructions: 'Durante una semana, lleva un diario aplicando H-LAW. Documenta como cada dia trabajaste en Salud, Amor, Conciencia y Riqueza.',
        duration: '15 min/dia',
        frequency: 'diario',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'Del Understanding al Overstanding' },
      { type: 'text', content: 'El texto "The Gospel of Hip Hop" de KRS-One introduce el concepto de "Overstanding" (comprension superior) frente al simple "Understanding" (entendimiento). No basta con saber, hay que COMPRENDER PROFUNDAMENTE.' },
      { type: 'glossary', content: 'Conceptos clave', glossaryTerms: [
        { term: 'Understanding', definition: 'Conocimiento basico, intelectual. Saber que algo existe.' },
        { term: 'Overstanding', definition: 'Comprension profunda. Integrar el conocimiento en tu vida y acciones.' },
        { term: 'Innerstanding', definition: 'Conocimiento interno. Lo que sabes sin que nadie te lo ensenara.' }
      ]},
      { type: 'heading', content: 'El Marco H-LAW' },
      { type: 'list', content: 'Los cuatro pilares del desarrollo personal:', items: [
        'H (Health - Salud): La preservacion fisica y mental es el primer deber. Sin salud, no hay expresion artistica sostenible.',
        'L (Love - Amor): El amor por la cultura y la comunidad es el motor de la creatividad.',
        'A (Awareness - Conciencia): El conocimiento de la historia, el entorno politico y social es OBLIGATORIO.',
        'W (Wealth - Riqueza): Redefinicion de riqueza no solo como capital financiero, sino como riqueza de recursos, espiritu y comunidad.'
      ]},
      { type: 'diagram', content: 'Marco H-LAW', imageUrl: '/diagrams/hlaw-framework.svg' },
      { type: 'quote', content: '"Hip Hop no es algo que hacemos, es algo que VIVIMOS." - KRS-One' },
      { type: 'warning', content: 'H-LAW no es una religion. Es un marco filosofico para el desarrollo personal dentro de la cultura.' }
    ],
    resources: [
      { type: 'document', title: 'Resumen The Gospel of Hip Hop', url: 'https://www.blinkist.com/en/books/the-gospel-of-hip-hop-en', description: 'Resumen de conceptos clave' },
      { type: 'video', title: 'KRS-One explica el Gospel', url: 'https://www.youtube.com/watch?v=GlKVEKJPN2s', description: 'Entrevista sobre el libro' }
    ]
  },
  {
    id: 'knowledge-cinco-elementos',
    title: 'Los 5 Elementos y su Interconexion',
    description: 'Comprension holistica de MCing, DJing, Breaking, Graffiti y Conocimiento.',
    duration: '25 min',
    xpReward: 55,
    level: 'Writer',
    category: 'fundamentos',
    prerequisites: ['knowledge-genesis'],
    content: [
      { type: 'heading', content: 'El Conocimiento como Pegamento' },
      { type: 'text', content: 'Sin el Conocimiento, el rap se reduce a balbuceo, el break a gimnasia y el graffiti a vandalismo. Este elemento cohesiona y da significado a todos los demas.' },
      { type: 'list', content: 'Los cinco elementos:', items: [
        'MCing (Oratoria Ritmica): El arte de la palabra como herramienta de expresion y cambio social.',
        'DJing (Turntablism): La manipulacion del sonido como creacion de nuevas realidades musicales.',
        'Breaking (Danza Cinetica): La expresion corporal que transforma la energia en movimiento artistico.',
        'Graffiti (Artes Visuales): La reclamacion del espacio publico como lienzo de identidad.',
        'Conocimiento (Filosofia): La brujula moral e historica que guia todo el movimiento.'
      ]},
      { type: 'comparison', content: 'Cada elemento y su funcion', tableData: {
        header: ['Elemento', 'Expresion', 'Medio', 'Proposito'],
        rows: [
          ['MCing', 'Verbal', 'Palabra', 'Comunicar verdad'],
          ['DJing', 'Sonora', 'Musica', 'Crear atmosfera'],
          ['Breaking', 'Fisica', 'Cuerpo', 'Liberar energia'],
          ['Graffiti', 'Visual', 'Imagen', 'Reclamar espacio'],
          ['Conocimiento', 'Intelectual', 'Ideas', 'Dar sentido']
        ]
      }},
      { type: 'warning', content: 'No necesitas dominar todos los elementos, pero SI debes conocerlos y RESPETARLOS. Eso es ser parte de la cultura.' },
      { type: 'heading', content: 'El Cipher como Metodologia' },
      { type: 'text', content: 'El Cipher (circulo) es el espacio sagrado donde el conocimiento fluye. A diferencia de las filas de pupitres, el Cipher democratiza: todos son iguales, el conocimiento circula, y cada uno entra al centro para demostrar su habilidad.' }
    ],
    resources: [
      { type: 'documentary', title: 'Style Wars (1983)', url: 'https://www.youtube.com/watch?v=f9KxbaSU-Eo', description: 'Documental seminal sobre la cultura' },
      { type: 'documentary', title: 'Wild Style (1983)', url: 'https://www.youtube.com/watch?v=P6GW7dNmxh0', description: 'Primera pelicula de Hip Hop' }
    ],
    documentaryRequired: ['style-wars']
  },

  // ==================== NIVEL WRITER ====================
  {
    id: 'knowledge-impacto',
    title: 'Impacto Social del Hip Hop',
    description: 'Como el Hip Hop ha transformado comunidades y movimientos sociales.',
    duration: '30 min',
    xpReward: 70,
    level: 'Writer',
    category: 'teoria',
    prerequisites: ['knowledge-cinco-elementos'],
    content: [
      { type: 'heading', content: 'De las Calles a los Movimientos' },
      { type: 'text', content: 'El Hip Hop ha sido vehiculo de transformacion social desde su genesis. No es solo entretenimiento: es activismo, educacion y empoderamiento comunitario.' },
      { type: 'list', content: 'Ejemplos de impacto social:', items: [
        'Public Enemy y el activismo politico en los 80s-90s',
        'Kendrick Lamar y la conversacion sobre racismo sistemico',
        'Hip Hop Education en escuelas de todo el mundo',
        'Reduccion de violencia de pandillas a traves de la cultura'
      ]},
      { type: 'heading', content: 'Hip Hop como Herramienta Educativa' },
      { type: 'text', content: 'Universidades como Harvard, Cornell y NYU tienen programas academicos de Hip Hop. La UNESCO reconoce su valor como patrimonio cultural inmaterial.' },
      { type: 'quote', content: '"El Hip Hop es la CNN de la gente negra" - Chuck D, Public Enemy' },
      { type: 'exercise', content: 'EJERCICIO: Investiga un ejemplo de como el Hip Hop ha impactado positivamente una comunidad en tu pais. Prepara una presentacion de 5 minutos.' }
    ],
    resources: [
      { type: 'video', title: 'Hip Hop Education', url: 'https://www.pbs.org/show/fight-power-how-hip-hop-changed-world/', description: 'El Hip Hop en la educacion formal' }
    ]
  },

  // ==================== NIVEL OLD SCHOOL ====================
  {
    id: 'knowledge-documentales',
    title: 'Filmografia Obligatoria',
    description: 'Los documentales esenciales que todo estudiante debe ver.',
    duration: '20 min + horas de visualizacion',
    xpReward: 80,
    level: 'King',
    category: 'historia',
    prerequisites: ['knowledge-impacto'],
    documentaryRequired: ['style-wars', 'wild-style', 'beat-street', 'art-of-rap', 'rubble-kings'],
    content: [
      { type: 'heading', content: 'El Canon Cinematografico' },
      { type: 'text', content: 'Estos documentales son el equivalente a los textos clasicos en literatura. No son opcionales: son REQUISITOS para entender la cultura en profundidad.' },
      { type: 'list', content: 'Filmografia esencial:', items: [
        'Style Wars (1983) - Graffiti y Breaking en su era dorada',
        'Wild Style (1983) - Primera pelicula de Hip Hop',
        'Beat Street (1984) - Los 4 elementos en el Bronx',
        'Rubble Kings (2015) - Contexto de pandillas pre-Hip Hop',
        'The Art of Rap (2012) - Tecnica lirica explicada por maestros'
      ]},
      { type: 'warning', content: 'Ver estos documentales no es "entretenimiento". Es ESTUDIO. Toma notas, analiza, y discute con otros estudiantes.' },
      { type: 'exercise', content: 'EJERCICIO: Ve Style Wars y escribe un analisis de 1000 palabras sobre como el documental presenta la tension entre arte y vandalismo.' }
    ],
    resources: [
      { type: 'documentary', title: 'Style Wars', url: 'https://www.youtube.com/watch?v=f9KxbaSU-Eo', description: 'El documental seminal' },
      { type: 'documentary', title: 'Wild Style', url: 'https://www.youtube.com/watch?v=P6GW7dNmxh0', description: 'Primera pelicula de Hip Hop' }
    ]
  },
  {
    id: 'knowledge-latino',
    title: 'Hip Hop Latinoamericano',
    description: 'Historia y evolucion del Hip Hop en America Latina y Espana.',
    duration: '35 min',
    xpReward: 75,
    level: 'King',
    category: 'historia',
    prerequisites: ['knowledge-documentales'],
    content: [
      { type: 'heading', content: 'Raices Latinas en el Bronx' },
      { type: 'text', content: 'Los puertorriquenos del Bronx fueron co-creadores del Hip Hop desde el inicio. DJ Disco Wiz (primer DJ latino), Rock Steady Crew con su mayoria boricua, y la fusion de ritmos caribenos con funk fueron fundamentales.' },
      { type: 'timeline', content: 'Hip Hop Latino', timelineEvents: [
        { year: 1981, event: 'Vico C lanza primeros temas de rap en espanol' },
        { year: 1989, event: 'Muelle activo en Madrid' },
        { year: 1996, event: 'Nace la escena de freestyle en Mexico' },
        { year: 2005, event: 'Primera Red Bull Batalla de los Gallos' },
        { year: 2017, event: 'Explosion de la FMS en Argentina' }
      ]},
      { type: 'heading', content: 'Escenas Nacionales' },
      { type: 'list', content: 'Paises con escenas fuertes:', items: [
        'Mexico: Control Machete, Cartel de Santa, escena de freestyle',
        'Argentina: Illya Kuryaki, cuna del freestyle competitivo moderno',
        'Chile: Ana Tijoux, escena underground fuerte',
        'Espana: SFDK, Violadores del Verso, escena de graffiti legendaria',
        'Colombia: Crack Family, escena emergente',
        'Puerto Rico: Vico C, cuna del reggaeton'
      ]},
      { type: 'exercise', content: 'EJERCICIO: Investiga la historia del Hip Hop en tu pais. Identifica a los pioneros y crea una linea temporal local.' }
    ],
    resources: [
      { type: 'video', title: 'Historia del Hip Hop Latino', url: 'https://www.youtube.com/watch?v=lwQhBP6df44', description: 'Documental sobre la escena latina' }
    ]
  },

  // ==================== NIVEL KING ====================
  {
    id: 'knowledge-mentoria',
    title: 'Legado y Transmision del Conocimiento',
    description: 'Como convertirse en mentor y preservar la cultura.',
    duration: '40 min',
    xpReward: 100,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['knowledge-latino', 'knowledge-gospel'],
    content: [
      { type: 'heading', content: 'El Deber del King' },
      { type: 'text', content: 'Alcanzar el nivel King no es el final del camino: es el comienzo de tu responsabilidad con la cultura. Un King debe ensenar, preservar y expandir el conocimiento a las nuevas generaciones.' },
      { type: 'list', content: 'Responsabilidades del mentor:', items: [
        'Transmitir la historia correcta, sin distorsiones comerciales',
        'Corregir errores conceptuales en la comunidad',
        'Apoyar a los Toys sin humillarlos',
        'Crear espacios seguros para el aprendizaje',
        'Documentar la cultura local para las futuras generaciones'
      ]},
      { type: 'heading', content: 'Metodos de Transmision' },
      { type: 'text', content: 'La cultura Hip Hop tradicionalmente se transmite de forma oral y practica. El cipher, el taller y la jam son los espacios naturales de ensenanza.' },
      { type: 'quote', content: '"Each one teach one" - Principio fundamental de transmision en la cultura' },
      { type: 'exercise', content: 'EJERCICIO FINAL: Disena un taller de 2 horas para introducir a jovenes al elemento que dominas. Incluye teoria, practica y recursos.' }
    ],
    resources: [
      { type: 'document', title: 'Guia de Mentoria Hip Hop', url: 'https://www.alloftheabovehiphop.org/', description: 'Recursos para mentores' }
    ]
  }
]

export function getKnowledgeLessons(): Lesson[] {
  return KNOWLEDGE_LESSONS
}

export function getKnowledgeLessonById(id: string): Lesson | undefined {
  return KNOWLEDGE_LESSONS.find(l => l.id === id)
}
