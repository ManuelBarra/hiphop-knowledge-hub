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
      { type: 'diagram', content: 'El South Bronx en 1973 - Contexto sociopolítico del nacimiento del Hip Hop', imageUrl: 'https://img.youtube.com/vi/0iCx0r2ZGjQ/maxresdefault.jpg' },
      { type: 'text', content: 'Para comprender la esencia del Hip Hop, debes analizar criticamente el contexto socioeconomico del sur del Bronx a finales de los anos 60 y principios de los 70. La construccion del Cross Bronx Expressway fracturo vecindarios, acelerando el "white flight" y concentrando a comunidades afroamericanas, caribenas y latinas en un entorno de infraestructura colapsada.' },
      { type: 'video_embed', content: 'The Birth of Hip Hop - DJ Kool Herc 1973 Bronx Party', videoId: '0iCx0r2ZGjQ' },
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
      { type: 'video', title: 'The Birth of Hip Hop - DJ Kool Herc 1973 Bronx Party', url: 'https://www.youtube.com/watch?v=0iCx0r2ZGjQ', description: 'El origen del hip hop en 1973 en el Bronx con DJ Kool Herc y la primera fiesta' },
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
      { type: 'diagram', content: 'Declaración de Paz del Hip Hop - Afrika Bambaataa ante la ONU 2001', imageUrl: 'https://img.youtube.com/vi/R0lkeOHVVU4/maxresdefault.jpg' },
      { type: 'text', content: 'La Declaracion de Paz del Hip Hop fue firmada en la sede de las Naciones Unidas el 16 de mayo de 2001. Este documento establece que el Hip Hop es una cultura internacional de paz y prosperidad, NO un producto de consumo masivo.' },
      { type: 'video_embed', content: 'Afrika Bambaataa and the Hip Hop Declaration of Peace', videoId: 'R0lkeOHVVU4' },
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
      { type: 'video', title: 'Afrika Bambaataa and the Hip Hop Declaration of Peace', url: 'https://www.youtube.com/watch?v=R0lkeOHVVU4', description: 'La Declaración de Paz del Hip Hop de Afrika Bambaataa y la Universal Zulu Nation' },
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
      { type: 'diagram', content: 'El Gospel of Hip Hop - KRS-One y los 18 principios de la cultura', imageUrl: 'https://img.youtube.com/vi/nxUpzRgopSU/maxresdefault.jpg' },
      { type: 'text', content: 'El texto "The Gospel of Hip Hop" de KRS-One introduce el concepto de "Overstanding" (comprension superior) frente al simple "Understanding" (entendimiento). No basta con saber, hay que COMPRENDER PROFUNDAMENTE.' },
      { type: 'video_embed', content: 'KRS-One explica el Gospel of Hip Hop', videoId: 'nxUpzRgopSU' },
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
      { type: 'video', title: 'KRS-One explica el Gospel', url: 'https://www.youtube.com/watch?v=nxUpzRgopSU', description: 'Entrevista sobre el libro' }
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
      { type: 'diagram', content: 'Los 5 elementos del Hip Hop - MCing, DJing, Breaking, Graffiti y Knowledge', imageUrl: 'https://img.youtube.com/vi/mi3MZ5aSNpw/maxresdefault.jpg' },
      { type: 'text', content: 'Sin el Conocimiento, el rap se reduce a balbuceo, el break a gimnasia y el graffiti a vandalismo. Este elemento cohesiona y da significado a todos los demas.' },
      { type: 'video_embed', content: 'The 5 Elements of Hip Hop Culture Explained', videoId: 'mi3MZ5aSNpw' },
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
      { type: 'video', title: 'The 5 Elements of Hip Hop Culture Explained', url: 'https://www.youtube.com/watch?v=mi3MZ5aSNpw', description: 'Los cinco elementos de la cultura hip hop y su interconexión' },
      { type: 'documentary', title: 'Style Wars (1983)', url: 'https://www.youtube.com/watch?v=5S0ZZ4lK7eU', description: 'Documental seminal sobre la cultura' },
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
      { type: 'diagram', content: 'Impacto cultural del Hip Hop - Transformación social global desde el Bronx', imageUrl: 'https://img.youtube.com/vi/lwQhBP6df44/maxresdefault.jpg' },
      { type: 'text', content: 'El Hip Hop ha sido vehiculo de transformacion social desde su genesis. No es solo entretenimiento: es activismo, educacion y empoderamiento comunitario.' },
      { type: 'video_embed', content: 'Best Hip Hop Documentaries - El impacto cultural del Hip Hop', videoId: 'lwQhBP6df44' },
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
      { type: 'video', title: 'Hip Hop Education', url: 'https://www.pbs.org/show/fight-power-how-hip-hop-changed-world/', description: 'El Hip Hop en la educacion formal' },
      { type: 'video', title: 'Best Hip Hop Documentaries You Must Watch', url: 'https://www.youtube.com/watch?v=lwQhBP6df44', description: 'Los mejores documentales de hip hop para entender el impacto cultural global del movimiento' }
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
      { type: 'diagram', content: 'Documentales esenciales del Hip Hop - Archivo audiovisual de la cultura', imageUrl: 'https://img.youtube.com/vi/lwQhBP6df44/maxresdefault.jpg' },
      { type: 'text', content: 'Estos documentales son el equivalente a los textos clasicos en literatura. No son opcionales: son REQUISITOS para entender la cultura en profundidad.' },
      { type: 'video_embed', content: 'Best Hip Hop Documentaries You Must Watch', videoId: 'lwQhBP6df44' },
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
      { type: 'video', title: 'Best Hip Hop Documentaries You Must Watch', url: 'https://www.youtube.com/watch?v=lwQhBP6df44', description: 'Los mejores documentales de hip hop para entender la cultura en profundidad' },
      { type: 'documentary', title: 'Style Wars', url: 'https://www.youtube.com/watch?v=5S0ZZ4lK7eU', description: 'El documental seminal' },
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
      { type: 'diagram', content: 'Hip Hop Latino - La escena latina desde el Bronx hasta LATAM', imageUrl: 'https://img.youtube.com/vi/lwQhBP6df44/maxresdefault.jpg' },
      { type: 'text', content: 'Los puertorriquenos del Bronx fueron co-creadores del Hip Hop desde el inicio. DJ Disco Wiz (primer DJ latino), Rock Steady Crew con su mayoria boricua, y la fusion de ritmos caribenos con funk fueron fundamentales.' },
      { type: 'video_embed', content: 'Historia del Hip Hop Latino - Documental', videoId: 'lwQhBP6df44' },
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
      { type: 'diagram', content: 'Tradición oral del Hip Hop - Mentoría y transmisión del conocimiento', imageUrl: 'https://img.youtube.com/vi/w-c8AruKTck/maxresdefault.jpg' },
      { type: 'text', content: 'Alcanzar el nivel King no es el final del camino: es el comienzo de tu responsabilidad con la cultura. Un King debe ensenar, preservar y expandir el conocimiento a las nuevas generaciones.' },
      { type: 'video_embed', content: 'Hip Hop Mentorship - Oral Tradition and Legacy', videoId: 'w-c8AruKTck' },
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
      { type: 'video', title: 'Hip Hop Mentorship - Oral Tradition and Legacy', url: 'https://www.youtube.com/watch?v=w-c8AruKTck', description: 'La tradición oral en el hip hop: mentoría, legado y transmisión del conocimiento' },
      { type: 'document', title: 'Guia de Mentoria Hip Hop', url: 'https://www.alloftheabovehiphop.org/', description: 'Recursos para mentores' }
    ]
  },

  // ==================== LECCIONES PROFUNDAS (desde Manual Facultad del Conocimiento) ====================
  {
    id: 'knowledge-18-principios',
    title: 'Los 18 Principios — Análisis Completo',
    description: 'Estudio detallado de cada uno de los 18 principios de la Declaración de Paz presentada ante Naciones Unidas, con análisis del Principio 7.',
    duration: '45 min',
    xpReward: 90,
    level: 'Writer',
    category: 'teoria',
    prerequisites: ['knowledge-declaration'],
    practicalExercises: [
      {
        id: 'principio-7-ensayo',
        type: 'writing',
        title: 'Ensayo — El Principio 7',
        instructions: 'Escribe un ensayo de 500 palabras sobre el Principio 7. Incluye: qué significa exactamente, cómo se puede ganar dinero SIN vender la cultura, y un ejemplo concreto de un artista que lo haya violado y uno que lo haya respetado.',
        duration: '2 horas',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'La Declaración — Contexto y Peso' },
      { type: 'diagram', content: 'Los 18 Principios del Hip Hop - Filosofía H-LAW de KRS-One', imageUrl: 'https://img.youtube.com/vi/nxUpzRgopSU/maxresdefault.jpg' },
      { type: 'text', content: 'El documento fue elaborado en 2001 con la participación de pioneros y practicantes de todo el mundo, y declaraba al Hip Hop una "conciencia colectiva independiente" con sus propios valores, principios y responsabilidades. No es una declaración de intenciones: es un código ético.' },
      { type: 'video_embed', content: 'KRS-One — Philosophy of Hip Hop', videoId: 'nxUpzRgopSU' },
      { type: 'comparison', content: 'Datos del documento', tableData: {
        header: ['Dato', 'Detalle'],
        rows: [
          ['Título oficial', 'Hip Hop Declaration of Peace'],
          ['Año', '2001'],
          ['Número de principios', '18'],
          ['Promovido ante', 'Naciones Unidas — conferencia de Durban, Sudáfrica'],
          ['Redactores principales', 'KRS-One y colaboradores de Stop the Violence Movement'],
          ['Estatus', 'Documento de referencia en hip hop studies y políticas públicas juveniles']
        ]
      }},
      { type: 'heading', content: 'Los 18 Principios — Tabla Completa' },
      { type: 'comparison', content: 'Todos los principios de la Declaración', tableData: {
        header: ['N°', 'Principio', 'Dimensión'],
        rows: [
          ['1', 'El Hip Hop es un órgano vivo de la cultura humana', 'Identidad'],
          ['2', 'El Hip Hop exige respeto por todas las formas de vida', 'Ética'],
          ['3', 'El Hip Hop exige respeto por el medio ambiente', 'Ecología'],
          ['4', 'El Hip Hop promueve la no violencia entre sus practicantes', 'Paz'],
          ['5', 'El Hip Hop promueve la salud y el bienestar de sus practicantes', 'Salud'],
          ['6', 'El Hip Hop promueve el conocimiento de sí mismo y de la comunidad', 'Conocimiento'],
          ['7', 'La cultura no está a la venta', 'Economía / Soberanía'],
          ['8', 'El Hip Hop se opone a la discriminación racial, sexual y religiosa', 'Igualdad'],
          ['9', 'El Hip Hop respeta las tradiciones de los Cinco Elementos', 'Tradición'],
          ['10', 'El Hip Hop promueve el diálogo en lugar del conflicto', 'Comunicación'],
          ['11', 'El Hip Hop construye comunidades y no las destruye', 'Comunidad'],
          ['12', 'El Hip Hop no promueve comportamientos criminales', 'Legalidad'],
          ['13', 'El Hip Hop apoya la educación como herramienta de liberación', 'Educación'],
          ['14', 'El Hip Hop promueve la autosuficiencia económica', 'Autonomía'],
          ['15', 'El Hip Hop fomenta la responsabilidad social de sus líderes', 'Liderazgo'],
          ['16', 'El Hip Hop valora la integridad ética en todos sus practicantes', 'Integridad'],
          ['17', 'El Hip Hop apoya la igualdad de género', 'Género'],
          ['18', 'El Hip Hop se compromete con la paz global', 'Paz global']
        ]
      }},
      { type: 'heading', content: 'Análisis del Principio 7: La Pregunta Más Difícil' },
      { type: 'text', content: 'El Principio 7 es el más debatido. Su significado no es una prohibición de la comercialización per se, sino una afirmación de soberanía cultural: los valores, la ética y la identidad central del Hip Hop no pueden ser comprados, vendidos ni fragmentados por intereses externos.' },
      { type: 'comparison', content: 'La distinción crucial del Principio 7', tableData: {
        header: ['Acción', '¿Vende la Cultura?', 'Justificación'],
        rows: [
          ['Cobrar por una actuación', 'No', 'El arte se intercambia por dinero; la cultura permanece íntegra'],
          ['Firmar con un sello manteniendo control creativo', 'No', 'La comercialización con autonomía es compatible con la cultura'],
          ['Modificar el contenido por presión del sello', 'Sí', 'La soberanía creativa se sacrifica por conveniencia comercial'],
          ['Usar estética Hip Hop para publicitar productos sin conexión', 'Sí', 'La identidad visual se vacía de contenido cultural'],
          ['Negar la historia negra del Hip Hop por imagen de marca', 'Sí', 'Se destruye la memoria colectiva por rentabilidad']
        ]
      }},
      { type: 'quote', content: '"Un artista puede ganar dinero con su arte sin vender su cultura, siempre que mantenga el control creativo, el compromiso ético y la autenticidad histórica." — Análisis del Principio 7' },
      { type: 'list', content: 'Aplicación concreta de los principios más accionables:', items: [
        'Principio 4 (No violencia): Las batallas de rap son competencia simbólica, no incitación a la violencia',
        'Principio 6 (Knowledge of Self): Estudiar la historia del Hip Hop no es opcional — es una obligación cultural',
        'Principio 9 (Tradición): Respetar el trabajo de los pioneros. No usar técnicas sin conocer su origen',
        'Principio 13 (Educación): Cada King tiene la obligación de enseñar a los Toys. "Each one teach one"',
        'Principio 16 (Integridad): No plagiar, no mentir sobre tu nivel, no robar créditos de creación'
      ]},
      { type: 'exercise', content: 'EJERCICIO: Descarga y lee la Declaración completa. Para cada principio, escribe en una frase cómo lo aplicarás en tu práctica artística. Son 18 frases: una por principio. Guárdalas como tu código personal.' }
    ],
    resources: [
      { type: 'document', title: 'Hip Hop Declaration of Peace — Documento Completo', url: 'https://static1.squarespace.com/static/515b8115e4b054dae3f9d4ec/t/5507b753e4b03d87d0ce6fe0/1426569043428/The+Hip+Hop+Declaration+of+Peace.pdf', description: 'PDF oficial con los 18 principios' },
      { type: 'video', title: 'KRS-One — Philosophy of Hip Hop', url: 'https://www.youtube.com/watch?v=nxUpzRgopSU', description: 'KRS-One explica la filosofía detrás de la Declaración' }
    ]
  },

  {
    id: 'knowledge-hlaw-profundo',
    title: 'H-LAW: Los Cuatro Pilares del Hiphoppa',
    description: 'Análisis profundo del marco filosófico Health-Love-Awareness-Wealth de KRS-One: el camino hacia la maestría integral en la cultura.',
    duration: '50 min',
    xpReward: 95,
    level: 'King',
    category: 'teoria',
    prerequisites: ['knowledge-gospel', 'knowledge-18-principios'],
    estimatedPracticeTime: '4 semanas',
    practicalExercises: [
      {
        id: 'hlaw-diario-semana',
        type: 'daily',
        title: 'Diario H-LAW — 7 días',
        instructions: 'Durante 7 días consecutivos lleva un diario aplicando H-LAW. Cada día responde: ¿Qué hice por mi Salud? ¿Por mi Amor (comunidad/cultura)? ¿Por mi Consciencia (qué aprendí)? ¿Por mi Riqueza (qué construí)?',
        duration: '15 min',
        frequency: 'diario',
        verificationMethod: 'self'
      },
      {
        id: 'arbol-influencias',
        type: 'writing',
        title: 'Árbol de Influencias Musicales',
        instructions: 'Dibuja un árbol genealógico de tus influencias. Traza desde los artistas que escuchas hoy hasta el Hip Hop clásico, el funk, el soul y el jazz. Identifica al menos 3 generaciones de influencias.',
        duration: '1 hora',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'El Concepto de Hiphoppa' },
      { type: 'diagram', content: 'H-LAW en profundidad - Hip Hop as a Way of Life: ética y práctica', imageUrl: 'https://img.youtube.com/vi/FKECSq2fyP8/maxresdefault.jpg' },
      { type: 'text', content: 'El término "Hiphoppa" (con mayúscula, sin espacio) designa a quien no solo practica el Hip Hop como arte, sino que lo habita como filosofía de vida. La distinción es fundamental: se puede ser rapero sin ser Hiphoppa. Se puede ser DJ sin ser Hiphoppa. Pero no se puede ser Hiphoppa sin el compromiso integral con los cuatro pilares de H-LAW.' },
      { type: 'video_embed', content: 'KRS-One — Lecture on Hip Hop Philosophy', videoId: 'FKECSq2fyP8' },
      { type: 'quote', content: '"El Hiphoppa es el Hip Hop. No hace Hip Hop, es Hip Hop." — KRS-One, The Gospel of Hip Hop' },
      { type: 'heading', content: 'H — Health (Salud): El Primer Instrumento' },
      { type: 'text', content: 'El pilar de la Salud parte de una premisa radical: el cuerpo y la mente del artista son su primer y más fundamental instrumento. Antes que los tocadiscos, los micrófonos, los aerosoles o las zapatillas de baile, existe el cuerpo vivo del practicante. El cuidado de ese instrumento es una obligación artística antes que médica.' },
      { type: 'comparison', content: 'Las cuatro dimensiones de la Salud en H-LAW', tableData: {
        header: ['Dimensión', 'Contenido', 'Aplicación Práctica'],
        rows: [
          ['Salud Física', 'Alimentación consciente, movimiento regular, descanso suficiente', 'El breaking exige condición física; el MCing exige control vocal y respiratorio'],
          ['Salud Mental', 'Reflexión, meditación, escritura', 'El Hip Hop como herramienta de procesamiento emocional y construcción de sentido'],
          ['Salud Espiritual', 'Cultivo de conexión con algo más grande', 'No necesariamente religiosa: comunidad, historia, creación artística'],
          ['Salud Comunitaria', 'Cuidado del entorno, las relaciones e instituciones', 'La salud individual está vinculada a la salud del barrio']
        ]
      }},
      { type: 'heading', content: 'L — Love (Amor): Respeto Radical por la Vida' },
      { type: 'list', content: 'Las cuatro expresiones del Amor en H-LAW:', items: [
        'Amor por los pioneros: conocimiento y reconocimiento de quienes crearon la cultura',
        'Amor por la comunidad: compromiso activo con el bienestar del entorno',
        'Amor por la verdad: negativa a fingir, a copiar sin crédito, a mentir sobre la historia',
        'Amor como fuerza productiva: la energía del amor convierte la privación en creación'
      ]},
      { type: 'heading', content: 'A — Awareness (Consciencia): El Estudio Constante' },
      { type: 'text', content: 'Para el Hiphoppa, la ignorancia de la propia historia no es una limitación neutral: es una forma de colonización interna. La Consciencia exige el estudio sistemático como práctica continua.' },
      { type: 'glossary', content: 'Metodologías de Awareness', glossaryTerms: [
        { term: 'Estudio histórico', definition: 'Lectura de fuentes primarias y secundarias sobre historia africana, afroamericana y latinoamericana. No Wikipedia — fuentes académicas y testimonios directos.' },
        { term: 'Escucha activa', definition: 'Análisis crítico de grabaciones históricas del Hip Hop con atención a técnica, contenido y contexto histórico.' },
        { term: 'Archivo y memoria oral', definition: 'Entrevistas con pioneros de tu escena local, documentación de historias que no están escritas en ningún libro.' },
        { term: 'Análisis de medios', definition: 'Estudio crítico de cómo el Hip Hop es representado (y distorsionado) en medios comerciales y plataformas digitales.' }
      ]},
      { type: 'heading', content: 'W — Wealth (Riqueza): Autosuficiencia Integral' },
      { type: 'comparison', content: 'Los cuatro tipos de Riqueza en H-LAW', tableData: {
        header: ['Tipo', 'Descripción', 'Ejemplo Concreto'],
        rows: [
          ['Riqueza económica', 'Autosuficiencia sin dependencia de instituciones extractivas', 'Tener tu propio estudio, gestionar tus derechos, cobrar por tu trabajo'],
          ['Riqueza cultural', 'Posesión y transmisión del conocimiento histórico y estético', 'Conocer la historia completa del Hip Hop, enseñarla a otros'],
          ['Riqueza relacional', 'Redes de apoyo mutuo, mentoría, colaboración intergeneracional', 'Tu crew, tus mentores, los Toys que mentorizas'],
          ['Riqueza espiritual', 'Profundidad de carácter, integridad, capacidad de crear sentido', 'Crear desde la autenticidad, sin traicionar tus valores por dinero']
        ]
      }},
      { type: 'heading', content: 'La Integración: H-LAW como Sistema Circular' },
      { type: 'text', content: 'Los cuatro pilares forman un sistema circular: la Salud es posible gracias al Amor. La Consciencia fortalece la Salud. La Riqueza requiere Consciencia. El Amor genera Riqueza comunitaria.' },
      { type: 'quote', content: '"H-LAW no es una lista de cosas que hacer. Es una manera de ver la realidad." — KRS-One' },
      { type: 'exercise', content: 'EVALUACIÓN H-LAW: Dibuja cuatro cuadrantes (H, L, A, W). Para cada uno, puntúate del 1 al 10 HOY. Escribe una acción concreta para mejorar en el cuadrante con menor puntuación esta semana. Repite la evaluación en 30 días.' }
    ],
    resources: [
      { type: 'document', title: 'The Gospel of Hip Hop — KRS-One (2009)', url: 'https://www.powerhousebooks.com/books/the-gospel-of-hip-hop-first-instrument/', description: 'La obra magna de la filosofía del Quinto Elemento (~700 páginas)' },
      { type: 'video', title: 'KRS-One — Lecture on Hip Hop Philosophy', url: 'https://www.youtube.com/watch?v=FKECSq2fyP8', description: 'Conferencia universitaria sobre la filosofía H-LAW' }
    ]
  },

  {
    id: 'knowledge-cypher-metodologia',
    title: 'El Cypher: Democracia Radical del Conocimiento',
    description: 'El círculo de práctica como metodología pedagógica: origen, estructura, reglas implícitas y cómo aplicarlo en cualquier contexto de enseñanza.',
    duration: '40 min',
    xpReward: 85,
    level: 'King',
    category: 'teoria',
    prerequisites: ['knowledge-cinco-elementos'],
    content: [
      { type: 'heading', content: 'Qué es el Cypher y Por Qué Importa' },
      { type: 'diagram', content: 'El Cypher - Metodología del círculo sagrado del Hip Hop', imageUrl: 'https://img.youtube.com/vi/RoT0YFIsq5A/maxresdefault.jpg' },
      { type: 'text', content: 'El Cypher es uno de los espacios pedagógicos más antiguos y persistentes del Hip Hop. El círculo elimina el frente y la espalda, el escenario y el público. En un círculo no hay jerarquía espacial: todos están al mismo nivel. La autoridad se basa exclusivamente en la calidad de lo que se aporta, no en el estatus previo o la edad.' },
      { type: 'video_embed', content: 'The Hip Hop Cypher: Culture, Rules and Methodology', videoId: 'RoT0YFIsq5A' },
      { type: 'heading', content: 'Las Reglas Implícitas del Cypher' },
      { type: 'comparison', content: 'Código de conducta del Cypher', tableData: {
        header: ['Norma', 'Descripción', 'Por qué existe'],
        rows: [
          ['Entrada', 'Se entra cuando hay espacio. No se interrumpe. No se pide permiso: se espera el momento', 'Respeto al flujo del intercambio colectivo'],
          ['Escucha activa', 'Cuando otro está en el centro, todos observan con atención total', 'Sin escucha activa, el Cypher se convierte en actuaciones desconectadas'],
          ['Respuesta', 'Lo que se aporta debe estar en diálogo con lo anterior', 'El Cypher es una conversación, no un montaje de solos independientes'],
          ['Crítica', 'Directa, inmediata e impersonal. Se critica lo que se hace, no a quien lo hace', 'La impersonalidad permite crecer sin humillar'],
          ['Salida', 'Se sale con la misma discreción con que se entra. Sin saludos grandilocuentes', 'La modestia es parte del código de honor']
        ]
      }},
      { type: 'heading', content: 'Las Cuatro Fases del Aprendizaje en el Cypher' },
      { type: 'glossary', content: 'Fases pedagógicas del Cypher', glossaryTerms: [
        { term: 'Observación', definition: 'Antes de participar, el neófito observa durante semanas o meses. No es pasividad: es absorción activa de técnica, estilo y valores.' },
        { term: 'Imitación', definition: 'Se aprende copiando a los mejores, con el objetivo de encontrar la propia voz. La imitación sin diferenciación final es plagio.' },
        { term: 'Diferenciación', definition: 'El Cypher premia lo original. Debes añadir algo propio al idioma colectivo para que el círculo te reconozca.' },
        { term: 'Retroalimentación', definition: 'La reacción del círculo (o su ausencia) es la calificación más honesta posible. No se puede falsificar.' }
      ]},
      { type: 'list', content: 'Principios para adaptar el Cypher en contextos educativos formales:', items: [
        'Preservar la horizontalidad: el facilitador no ocupa el centro, rota como cualquier participante',
        'Mantener la escucha activa como norma explícita: no se puede aprender en el Cypher sin escuchar',
        'Proteger la crítica constructiva: sin feedback real, el Cypher degenera en actuación vacía',
        'Respetar el silencio: no estar en el centro es una posición tan válida como estarlo',
        'Evitar la documentación invasiva: grabar el Cypher lo transforma; solo con consenso pleno del grupo'
      ]},
      { type: 'warning', content: 'Un Cypher institucionalizado sin respetar sus principios no es un Cypher: es una actividad grupal cualquiera. La forma sin el espíritu pierde su poder pedagógico.' },
      { type: 'exercise', content: 'ORGANIZA UN CYPHER: Reúne al menos 4 personas. Establece las reglas antes de empezar. Elige un tema (freestyle, intercambio de conocimiento, poesía improvisada). Mínimo 20 minutos. Después, pide a cada participante que describa una cosa que aprendió observando a los demás.' }
    ],
    resources: [
      { type: 'video', title: 'The Hip Hop Cypher: Culture, Rules and Methodology', url: 'https://www.youtube.com/watch?v=RoT0YFIsq5A', description: 'El cypher como espacio de cultura hip hop: reglas, metodología y significado' },
      { type: 'archive', title: 'Cornell Hip Hop Collection', url: 'https://rmc.library.cornell.edu/hiphop/', description: 'Mayor repositorio mundial de cultura Hip Hop' },
      { type: 'document', title: "Can't Stop, Won't Stop — Jeff Chang (2005)", url: 'https://us.macmillan.com/books/9780312425791/cantsto-pwontstop', description: 'La historia cultural más completa del Hip Hop' }
    ]
  },

  {
    id: 'knowledge-plan-12-semanas',
    title: 'Plan de Estudios: 12 Semanas del Quinto Elemento',
    description: 'El programa académico estructurado para dominar el Knowledge of Self con lecturas, Cyphers, archivos y un proyecto final de manifiesto personal.',
    duration: '30 min (introducción)',
    xpReward: 100,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['knowledge-hlaw-profundo', 'knowledge-cypher-metodologia'],
    estimatedPracticeTime: '12 semanas',
    content: [
      { type: 'heading', content: 'Por Qué un Plan Estructurado de 12 Semanas' },
      { type: 'diagram', content: 'Plan de 12 semanas - Roadmap de estudio de la cultura Hip Hop', imageUrl: 'https://img.youtube.com/vi/oR8W_MOvyrs/maxresdefault.jpg' },
      { type: 'text', content: 'El Conocimiento de Sí Mismo no se puede "estudiar" en un fin de semana. Sin estructura, el aprendizaje tiende a centrarse en lo que ya conocemos y evitar lo que nos resulta difícil. Este plan garantiza cobertura sistemática de todos los pilares del Quinto Elemento.' },
      { type: 'video_embed', content: 'Hip Hop Culture Study Guide - 12 Week Learning Plan', videoId: 'oR8W_MOvyrs' },
      { type: 'comparison', content: 'Programa de 12 semanas', tableData: {
        header: ['Semana', 'Enfoque', 'Tarea Principal'],
        rows: [
          ['1', 'Contexto histórico pre-Hip Hop', "Leer Can't Stop, Won't Stop caps. 1-4. Ver Wild Style (1983). Mapa mental del contexto del Bronx."],
          ['2', 'La Tregua de Hoe Avenue', 'Investigar los Ghetto Brothers. Consultar Cornell Collection (1971-73). Cypher temático: ¿Qué es la paz?'],
          ['3', 'Afrika Bambaataa y la Zulu Nation', 'Escuchar discografía de Bambaataa 1973-84. Analizar un discurso de la Zulu Nation.'],
          ['4', 'Los Cinco Elementos', 'Leer introducción de The Gospel of Hip Hop. Ver Style Wars (1983). Cypher: ¿Qué es el conocimiento?'],
          ['5', 'La Declaración de Paz', 'Leer los 18 principios con comentario. Ensayo de 500 palabras sobre el Principio 7. Debate en Cypher.'],
          ['6', 'H-LAW: Health y Love', 'Leer The Gospel of Hip Hop, Parte I. Diario de salud (7 días). Cypher: ¿Qué me da vida?'],
          ['7', 'H-LAW: Awareness', 'Leer The Gospel of Hip Hop, Parte II. Genealogía cultural personal. Árbol de influencias musicales.'],
          ['8', 'H-LAW: Wealth', 'Leer The Gospel of Hip Hop, Parte III. Analizar modelos de negocio en el Hip Hop independiente.'],
          ['9', 'El Cypher como metodología', 'Práctica intensiva de Cypher. Análisis de grabaciones históricas de Cyphers del Bronx.'],
          ['10', 'Cornell Hip Hop Collection', 'Análisis de 10 flyers y 10 fotografías (1976-84). Informe de 1.000 palabras.'],
          ['11', 'El Hip Hop en tu ciudad', 'Investigar el Hip Hop local. Entrevistar a un pionero si es posible.'],
          ['12', 'Integración y proyecto final', 'Cypher de cierre. Presentación de tu Manifiesto personal del Quinto Elemento (500-1000 palabras).']
        ]
      }},
      { type: 'heading', content: 'Bibliografía Esencial' },
      { type: 'comparison', content: 'Lecturas del programa', tableData: {
        header: ['Autor', 'Obra', 'Descripción'],
        rows: [
          ['KRS-One (2009)', 'The Gospel of Hip Hop: The First Instrument', 'Obra fundamental de la filosofía del Quinto Elemento (~700 págs.)'],
          ["Chang, Jeff (2005)", "Can't Stop, Won't Stop", 'La historia cultural más completa del Hip Hop'],
          ['Caro, Robert (1974)', 'The Power Broker', 'Contexto urbano esencial para entender el Bronx'],
          ['Rose, Tricia (1994)', 'Black Noise', 'Primer análisis académico serio del Hip Hop'],
          ['Bradley, Adam (2009)', 'Book of Rhymes: The Poetics of Hip Hop', 'Análisis de las letras del rap como poesía']
        ]
      }},
      { type: 'heading', content: 'Archivos Primarios Digitales (Gratuitos)' },
      { type: 'list', content: 'Recursos de archivo accesibles online:', items: [
        'Cornell University Hip Hop Collection (hip-hop.library.cornell.edu): el archivo más completo del mundo. Flyers, fotografías, grabaciones y correspondencia de 1973-1984.',
        'Smithsonian Institution: colección de artefactos del Hip Hop, incluyendo equipos originales de DJs pioneros.',
        'New York Public Library — Schomburg Center: archivos sobre el Black Arts Movement y el Bronx.',
        'Universal Zulu Nation Archives: documentos internos y comunicados de la organización de Afrika Bambaataa.'
      ]},
      { type: 'heading', content: 'Documentales del Programa' },
      { type: 'glossary', content: 'Filmografía por semana', glossaryTerms: [
        { term: 'Wild Style (1983)', definition: 'Semana 1. Primera película de ficción sobre el Hip Hop. Director: Charlie Ahearn.' },
        { term: 'Style Wars (1983)', definition: 'Semana 4. El documento audiovisual más importante sobre el graffiti del metro de Nueva York.' },
        { term: 'Rubble Kings (2015)', definition: 'Apoyo semana 2. Contexto de las pandillas previas al Hip Hop y la tregua de Hoe Avenue.' },
        { term: 'Hip-Hop Evolution (Netflix)', definition: 'Semanas 3-8. Historia técnica y cultural con análisis por era. 4 temporadas.' },
        { term: 'Something From Nothing: The Art of Rap (2012)', definition: 'Semanas 6-8. El análisis más completo jamás filmado sobre el proceso creativo de los grandes MC.' }
      ]},
      { type: 'heading', content: 'El Proyecto Final: Tu Manifiesto' },
      { type: 'text', content: 'Al finalizar las 12 semanas, debes escribir tu Manifiesto personal del Quinto Elemento: un documento de 500-1000 palabras donde explicas qué significa para ti el Knowledge of Self, cómo has cambiado durante el programa, y cuáles son tus compromisos concretos como practicante del Hip Hop.' },
      { type: 'quote', content: '"El Conocimiento de Sí Mismo no tiene un punto de llegada. Es una práctica continua, un compromiso renovado cada día con la pregunta más antigua: ¿Quién soy y qué hago con lo que soy?" — Manual de la Facultad del Conocimiento' },
      { type: 'exercise', content: 'PRIMER PASO HOY: Escribe una versión inicial de tu manifiesto (200 palabras) antes de comenzar el programa. Guárdala con fecha. Al terminar las 12 semanas, léela y observa cómo ha cambiado tu perspectiva.' }
    ],
    resources: [
      { type: 'video', title: 'Hip Hop Culture Study Guide - 12 Week Learning Plan', url: 'https://www.youtube.com/watch?v=oR8W_MOvyrs', description: 'Guía de estudio de cultura hip hop en 12 semanas para entender sus raíces' },
      { type: 'archive', title: 'Cornell Hip Hop Collection', url: 'https://rmc.library.cornell.edu/hiphop/', description: 'El mayor archivo mundial de cultura Hip Hop' },
      { type: 'document', title: "Can't Stop, Won't Stop — Jeff Chang", url: 'https://us.macmillan.com/books/9780312425791/cantsto-pwontstop', description: 'Historia cultural completa del Hip Hop' },
      { type: 'documentary', title: 'Hip-Hop Evolution (Netflix)', url: 'https://www.netflix.com/title/80141782', description: 'Serie documental de 4 temporadas' },
      { type: 'documentary', title: 'Something From Nothing: The Art of Rap (2012)', url: 'https://www.youtube.com/watch?v=hjIbkjKlMcU', description: 'Proceso creativo de los grandes MC explicado por ellos mismos' }
    ]
  },

  // ==================== LECCIONES NUEVAS ====================

  {
    id: 'knowledge-contexto-historico',
    title: 'El Bronx en Llamas: Crisis Urbana 1950–1975',
    description: 'Análisis profundo del contexto histórico que creó las condiciones materiales para el nacimiento del Hip Hop: la autopista que destruyó 60,000 hogares, la epidemia de incendios y el colapso del Estado.',
    duration: '30 min',
    xpReward: 60,
    level: 'Toy',
    category: 'historia',
    estimatedPracticeTime: '1 semana',
    content: [
      { type: 'heading', content: 'Robert Moses y la Autopista que Destruyó el Bronx' },
      { type: 'diagram', content: 'Contexto histórico del Bronx - Crisis urbana y origen de la cultura Hip Hop', imageUrl: 'https://img.youtube.com/vi/c9NuQBeHyqg/maxresdefault.jpg' },
      { type: 'text', content: 'Entre 1955 y 1963, el urbanista Robert Moses dirigió la construcción del Cross Bronx Expressway, una autopista de 11 kilómetros que atravesó el corazón del sur del Bronx. El historiador Robert Caro, en su monumental obra The Power Broker (1974), documentó cómo este proyecto destruyó más de 60,000 hogares y desplazó a entre 60,000 y 250,000 residentes, en su mayoría afroamericanos y puertorriqueños. Moses eligió deliberadamente la ruta que partía comunidades ya establecidas, ignorando alternativas que habrían causado menos daño.' },
      { type: 'video_embed', content: 'The Bronx Is Burning - History Documentary', videoId: 'c9NuQBeHyqg' },
      { type: 'warning', content: 'Dato crítico: Moses tenía alternativas técnicas que habrían evitado la destrucción de barrios residenciales. Eligió la ruta más destructiva. Esta no fue negligencia, fue política.' },
      { type: 'heading', content: 'La Geografía de la Exclusión (1960–1970)' },
      { type: 'text', content: 'La destrucción de vecindarios cohesionados produjo un efecto dominó. Las familias desplazadas fueron reubicadas en proyectos de vivienda social superpoblados (los "projects") sin servicios ni comunidad. Los propietarios blancos de clase media huyeron hacia los suburbios en el fenómeno conocido como "white flight". En una década, el sur del Bronx pasó de ser un barrio de clase trabajadora estable a una zona de abandono institucional sistemático.' },
      { type: 'list', content: 'Consecuencias documentadas de la Cross Bronx Expressway:', items: [
        'Destrucción de más de 60,000 hogares entre 1955 y 1963 (Robert Caro, The Power Broker, 1974)',
        'Desplazamiento de comunidades judías, irlandesas, afroamericanas y puertorriqueñas establecidas',
        'Devaluación masiva de propiedades en el entorno inmediato a la autopista',
        'Fragmentación de redes de apoyo comunitario que tardaron décadas en reconstruirse',
        'Concentración de población pobre sin alternativas de movilidad geográfica'
      ]},
      { type: 'heading', content: 'La Epidemia de Incendios (1970–1975): Un Crimen Sistemático' },
      { type: 'text', content: 'Entre 1970 y 1975, el sur del Bronx sufrió una epidemia de incendios sin precedentes en una ciudad norteamericana en tiempos de paz. Según los registros del Departamento de Bomberos de Nueva York, el Bronx perdió más del 40% de su parque habitacional en ese periodo. La investigación posterior demostró que muchos incendios eran provocados por propietarios que, incapaces de vender edificios abandonados y deteriorados, preferían cobrar los seguros contra incendios.' },
      { type: 'text', content: 'La administración municipal, en lugar de reforzar los servicios contra incendios, los redujo. Un informe de 1972 de la Rand Corporation recomendó al Ayuntamiento de Nueva York cerrar cuarteles de bomberos en el Bronx basándose en modelos matemáticos que no contemplaban el impacto social. La decisión fue implementada. Los incendios se multiplicaron. Las comunidades que no podían pagar para irse, se quedaron entre las ruinas.' },
      { type: 'warning', content: 'El South Bronx llegó a ser conocido como "Fort Apache" o "el Bronx que arde". Los medios presentaban estas imágenes como evidencia del "fracaso" de las comunidades negras e hispanas. La causa real era la política urbana del Estado.' },
      { type: 'heading', content: 'Desempleo Juvenil al 60%: La Generación sin Futuro' },
      { type: 'text', content: 'Para 1973, la tasa de desempleo juvenil en algunas zonas del sur del Bronx superaba el 60%. El Estado había retirado servicios básicos: escuelas con recursos mínimos, hospitales saturados, transporte público deteriorado, espacios públicos abandonados. Los jóvenes que crecieron entre edificios quemados y sin perspectivas laborales formales fueron exactamente quienes crearon el Hip Hop.' },
      { type: 'text', content: 'Esta es la paradoja histórica fundamental: las mismas políticas que destruyeron el Bronx crearon las condiciones para que emergiera uno de los movimientos culturales más influyentes del siglo XX. La creatividad no nació a pesar de la crisis. Nació dentro de ella, como respuesta específica a ella.' },
      { type: 'list', content: 'Condiciones materiales que produjeron el Hip Hop:', items: [
        'Abundancia de espacios públicos abandonados: parques, callejones, techos, sótanos vacíos donde organizar fiestas sin coste',
        'Equipamiento descartado: sistemas de sonido, discos de vinilo, equipos electrónicos abandonados o de segunda mano',
        'Tiempo libre forzado por el desempleo: las block parties ocurrían porque la alternativa era no hacer nada',
        'Necesidad de pertenencia: las crews culturales llenaron el vacío dejado por las instituciones',
        'Urgencia expresiva: la crisis creó algo que decir y la necesidad de decirlo'
      ]},
      { type: 'tip', content: 'Para entender el Hip Hop como forma de resistencia cultural, debes primero entender contra qué resistía. La pobreza no fue el telón de fondo accidental del Hip Hop: fue la condición que lo hizo necesario.' },
      { type: 'exercise', content: 'INVESTIGACIÓN: Lee los capítulos 15-18 de The Power Broker de Robert Caro (disponible en bibliotecas). Identifica tres decisiones concretas de Moses que afectaron específicamente al sur del Bronx. Responde: ¿Podría haber nacido el Hip Hop sin la destrucción que Moses causó? ¿Por qué?' }
    ],
    resources: [
      { type: 'video', title: 'The Bronx Is Burning - History Documentary', url: 'https://www.youtube.com/watch?v=c9NuQBeHyqg', description: 'Documental sobre la crisis urbana del Bronx en los años 70 y su impacto en las comunidades' },
      { type: 'video', title: 'Rubble Kings (Official Trailer) - Documental sobre el Bronx y las pandillas', url: 'https://www.youtube.com/watch?v=xZkBIABFPaQ', description: 'Documental sobre las pandillas del Bronx antes del Hip Hop y la tregua de paz' },
      { type: 'video', title: 'Robert Moses and the Cross Bronx Expressway', url: 'https://www.youtube.com/watch?v=hVTg3mfXf10', description: 'Análisis del urbanista Robert Moses y el impacto devastador de la Cross Bronx Expressway' },
      { type: 'document', title: 'The Power Broker — Robert Caro (1974)', url: 'https://www.penguinrandomhouse.com/books/86756/the-power-broker-by-robert-a-caro/', description: 'La obra definitiva sobre Robert Moses y la destrucción del Bronx. Lectura obligatoria.' }
    ]
  },

  {
    id: 'knowledge-precursores',
    title: 'Raíces Profundas: Las Tradiciones que Crearon el Hip Hop',
    description: 'Las tradiciones musicales y culturales precursoras del Hip Hop: el signifying del blues y jazz, los Last Poets, los sound systems jamaicanos y el Black Arts Movement como antecedentes directos del movimiento.',
    duration: '35 min',
    xpReward: 60,
    level: 'Toy',
    category: 'historia',
    estimatedPracticeTime: '1 semana',
    content: [
      { type: 'heading', content: 'El Hip Hop No Nació de la Nada' },
      { type: 'diagram', content: 'Precursores del Hip Hop - Los Last Poets, Gil Scott-Heron y el spoken word', imageUrl: 'https://img.youtube.com/vi/10C-Q3NIlzU/maxresdefault.jpg' },
      { type: 'text', content: 'Uno de los errores más comunes en el estudio del Hip Hop es tratarlo como un fenómeno surgido de la nada en el Bronx en 1973. La realidad es que el Hip Hop es el punto de convergencia de al menos cuatro tradiciones culturales afrodiasporáticas con décadas de desarrollo previo. Comprender estas tradiciones es comprender la profundidad del proyecto cultural del Hip Hop.' },
      { type: 'video_embed', content: 'The Last Poets - When the Revolution Comes (1970)', videoId: '10C-Q3NIlzU' },
      { type: 'heading', content: 'Signifying: La Resignificación Verbal del Blues y el Jazz' },
      { type: 'text', content: 'El "signifying" es una práctica de comunicación verbal de larga tradición en la cultura afroamericana, estudiada en profundidad por el crítico literario Henry Louis Gates Jr. en The Signifying Monkey (1988). Consiste en la resignificación irónica, paródica o crítica del lenguaje: decir una cosa usando las palabras de otra, revertir el significado de términos para subvertir la autoridad cultural dominante.' },
      { type: 'text', content: 'El blues y el jazz desarrollaron esta práctica a través de décadas: letras con doble sentido, improvisaciones que "respondían" a otras grabaciones, la tradición de "toasting" (narración oral rítmica con humor y crítica social). Los MCs del Hip Hop son los herederos directos de esta tradición: el rap como arte verbal es signifying elevado a sistema.' },
      { type: 'tip', content: 'Cuando escuchas a un MC "samplear" una frase de otro artista para darle un sentido nuevo, estás viendo signifying en acción. No es robo: es una práctica cultural con siglos de historia.' },
      { type: 'heading', content: 'Los Last Poets: El Eslabón Directo' },
      { type: 'text', content: 'Los Last Poets son probablemente el antecedente más directo del rap. Formados en el Harlem de 1968 a raíz del asesinato de Martin Luther King, el grupo original incluía a Gylan Kain, David Nelson y Abiodun Oyewole. Su primer álbum homónimo (1970) presenta poesía oral sobre percusión de congas: ritmo, palabras y mensaje político fusionados exactamente como haría el rap tres años después.' },
      { type: 'list', content: 'Características de los Last Poets que prefiguran el MCing:', items: [
        'Vocalización rítmica sobre percusión: la estructura básica del rap antes de que existiera el rap',
        'Compromiso político explícito: hablar de opresión, identidad y resistencia como obligación artística',
        'Conciencia de la tradición oral africana como fundamento de la expresión afroamericana',
        'Uso del inglés vernáculo afroamericano (AAVE) como lengua legítima de creación artística',
        'Actuación colectiva y diálogo entre voces: el antecedente del MC battle y el cypher'
      ]},
      { type: 'text', content: 'Gil Scott-Heron, contemporáneo de los Last Poets, lleva esta tradición hacia un registro más cercano al soul y el jazz. Su pieza "The Revolution Will Not Be Televised" (1970) es posiblemente la primera grabación de la historia donde alguien habla en lugar de cantar sobre un ritmo en un contexto de crítica social directa. Afrika Bambaataa y KRS-One han citado explícitamente a los Last Poets como influencia fundacional.' },
      { type: 'heading', content: 'Sound Systems Jamaicanos: La Tecnología del Hip Hop' },
      { type: 'text', content: 'La práctica del DJ del Hip Hop no nació en el Bronx: nació en Kingston, Jamaica, en la década de 1950. Los sound systems jamaicanos eran sistemas de amplificación portátiles —a menudo enormes, con altavoces construidos artesanalmente— que permitían organizar fiestas al aire libre sin local fijo. La competencia entre sound systems (el "sound clash") era el entretenimiento central de las comunidades de clase trabajadora jamaicana.' },
      { type: 'text', content: 'Clive Campbell, que sería conocido como DJ Kool Herc, emigró de Kingston a Nueva York en 1967 con 12 años. Su padre traía discos jamaicanos. Herc creció viendo y escuchando los sound systems de su barrio de origen. Cuando organizó su primera fiesta en el Bronx en 1973, transplantó ese modelo al contexto norteamericano: el sistema de sonido potente, la figura del DJ como conductor de la experiencia colectiva, la fiesta en el espacio público como acto de afirmación comunitaria.' },
      { type: 'list', content: 'Elementos del sound system jamaicano que Herc trasplantó al Bronx:', items: [
        'El "selector" (DJ) como maestro de ceremonias y líder cultural de la comunidad',
        'El "toaster" (cantante improvisado) como antecedente directo del MC: acompañaba al DJ con frases animando a la multitud',
        'La técnica de mezclar discos en vivo para mantener el ritmo continuo sin parar la música',
        'La competencia entre DJs como forma de rivalidad que sustituye a la violencia',
        'La fiesta en espacio público (parque, calle, aparcamiento) como acto político de ocupación del territorio'
      ]},
      { type: 'heading', content: 'Black Arts Movement (1965–1975): La Estética Como Política' },
      { type: 'text', content: 'El Black Arts Movement fue la expresión cultural del Black Power. Liderado por figuras como Amiri Baraka (LeRoi Jones), Larry Neal y Nikki Giovanni, el movimiento propuso que el arte afroamericano debía ser definido por y para la comunidad afroamericana, rechazando los criterios estéticos de la cultura blanca dominante. Su influencia sobre el Hip Hop es profunda aunque indirecta.' },
      { type: 'list', content: 'Principios del Black Arts Movement que el Hip Hop heredó:', items: [
        'La cultura como instrumento de liberación, no como entretenimiento neutral',
        'La afirmación de la estética urbana y vernácula como arte legítimo',
        'El artista como intelectual orgánico de su comunidad (en términos de Gramsci)',
        'El rechazo de la asimilación cultural como forma de traición a la identidad',
        'La tradición oral como forma de conocimiento igual de válida que la escritura académica'
      ]},
      { type: 'tip', content: 'La filosofía del Quinto Elemento de KRS-One es directamente deudora del Black Arts Movement: la idea de que el Hip Hop no es entretenimiento sino una forma de conocimiento y liberación viene de ahí.' },
      { type: 'exercise', content: 'ESCUCHA ACTIVA: Busca "The Last Poets - When the Revolution Comes (1970)" en YouTube. Escúchalo completo. Luego escucha cualquier canción de hip hop de tema político. Identifica tres elementos concretos que conecten ambas grabaciones. ¿Qué continuó? ¿Qué cambió?' }
    ],
    resources: [
      { type: 'video', title: 'The Last Poets - When the Revolution Comes (1970)', url: 'https://www.youtube.com/watch?v=10C-Q3NIlzU', description: 'Grabación histórica de Los Last Poets, antecedente directo del rap político' },
      { type: 'video', title: 'Gil Scott-Heron - The Revolution Will Not Be Televised', url: 'https://www.youtube.com/watch?v=QnJFhuOWgXg', description: 'La pieza más icónica del spoken word político afroamericano, 1970' },
      { type: 'video', title: 'History of Jamaican Sound Systems - The Origins of Hip Hop DJing', url: 'https://www.youtube.com/watch?v=L_XMtMaUVKM', description: 'Historia de los sound systems jamaicanos y su conexión con el Hip Hop del Bronx' },
      { type: 'video', title: 'Hip-Hop Evolution: Episode 1 - It\'s a Party (Netflix)', url: 'https://www.youtube.com/watch?v=cf9C4fJjofU', description: 'Primer episodio de la serie documental de Netflix sobre los orígenes del Hip Hop' },
      { type: 'document', title: "Can't Stop, Won't Stop — Jeff Chang, Capítulos 1-3", url: 'https://us.macmillan.com/books/9780312425791/cantsto-pwontstop', description: 'Los capítulos iniciales de Chang cubren en detalle las tradiciones precursoras del Hip Hop' }
    ]
  },

  {
    id: 'knowledge-pioneros',
    title: 'Genealogía de los Pioneros: Herc, Flash y Theodore',
    description: 'Análisis detallado de los tres pioneros del DJing que inventaron el lenguaje técnico del Hip Hop: DJ Kool Herc y el breakbeat, Grandmaster Flash y la Quick Mix Theory, Grand Wizard Theodore y el scratch.',
    duration: '30 min',
    xpReward: 75,
    level: 'Writer',
    category: 'historia',
    estimatedPracticeTime: '1 semana',
    content: [
      { type: 'heading', content: 'La Genealogía del Hip Hop: Tres Innovaciones, Tres Hombres' },
      { type: 'diagram', content: 'Pioneros del Hip Hop - Kool Herc, Grandmaster Flash y Afrika Bambaataa', imageUrl: 'https://img.youtube.com/vi/cf9C4fJjofU/maxresdefault.jpg' },
      { type: 'text', content: 'La historia técnica del DJ del Hip Hop puede contarse como una cadena de tres innovaciones fundamentales, cada una construida sobre la anterior. DJ Kool Herc aisló el breakbeat. Grandmaster Flash lo perfeccionó científicamente. Grand Wizard Theodore añadió el scratch. Juntos, en apenas cinco años, inventaron el lenguaje que define el sonido del Hip Hop hasta hoy.' },
      { type: 'video_embed', content: 'Hip-Hop Evolution: Kool Herc, Grandmaster Flash y los orígenes', videoId: 'cf9C4fJjofU' },
      { type: 'heading', content: 'DJ Kool Herc: El Origen (1973)' },
      { type: 'text', content: 'Clive Campbell nació en Kingston, Jamaica, el 16 de abril de 1955. Emigró a Nueva York en 1967 con su familia, instalándose en el 1520 de Sedgwick Avenue, en el Bronx. Conocido en su barrio como "Herc" (por su constitución física), desarrolló desde adolescente un interés obsesivo por los sistemas de sonido, heredado de la tradición jamaicana de su familia.' },
      { type: 'text', content: 'El 11 de agosto de 1973, su hermana Cindy organizó una fiesta en la sala de recreación del edificio donde vivían para recaudar dinero para útiles escolares. Herc actuó como DJ. Esa noche, usando dos copias del mismo disco de vinilo en dos tocadiscos Technics, desarrolló la técnica que cambiaría la historia de la música.' },
      { type: 'list', content: 'La técnica Merry-Go-Round (también llamada "b-beat" o "breakbeat loop"):', items: [
        'Herc observó que los b-boys respondían físicamente solo durante el fragmento percusivo de una canción: el "break"',
        'En lugar de dejar que la canción continuara, identificó ese momento exacto y lo aisló',
        'Usando dos copias del mismo disco en dos tocadiscos, tocaba el break de uno mientras volvía el otro al inicio del break',
        'El resultado: el break se extendía indefinidamente, manteniendo a los bailarines en movimiento continuo',
        'La técnica se llamó "Merry-Go-Round" porque el disco giraba en círculo continuo como un tiovivo'
      ]},
      { type: 'text', content: 'Los discos favoritos de Herc para sus breaks incluían "Bongo Rock" de Michael Viner\'s Incredible Bongo Band, "Give It Up or Turnit a Loose" de James Brown, y "Apache (Jump On It)" de The Incredible Bongo Band. El sonido de estos breaks es el ADN sonoro del Hip Hop.' },
      { type: 'tip', content: 'Herc también introdujo otra innovación que suele olvidarse: contrató a dos amigos para que animaran al público mientras él mezclaba. Los llamó "Coke La Rock" y "Clark Kent". Eran los primeros MCs de la historia del Hip Hop.' },
      { type: 'heading', content: 'Grandmaster Flash: La Quick Mix Theory (1975–1977)' },
      { type: 'text', content: 'Joseph Saddler, nacido en Barbados el 1 de enero de 1958 y criado en el Bronx, conoció la técnica de Herc a través de la comunidad y quedó fascinado por ella. Pero Herc tenía un problema técnico: sus mezclas eran imprecisas. Saddler, que estudiaba electrónica en la Samuel Gompers Vocational Technical High School, decidió resolver el problema científicamente.' },
      { type: 'text', content: 'Durante dos años, Saddler —ahora conocido como Grandmaster Flash— desarrolló lo que llamó la "Quick Mix Theory": un conjunto de técnicas para mezclar discos con precisión milimétrica. El proceso de desarrollo fue riguroso y obsesivo: practiqaba durante horas en su habitación, experimentando con diferentes métodos de cueing y puntos de entrada.' },
      { type: 'list', content: 'Las tres innovaciones técnicas de Grandmaster Flash:', items: [
        'El "clock theory": marcar con tiza blanca el punto exacto del break en el disco para poder encontrarlo de forma instantánea en la oscuridad de un club',
        'El "cueing": usar los auriculares para escuchar el disco que aún no está sonando en los altavoces, sincronizando el tempo antes de la mezcla',
        'El "punch phrasing": insertar fragmentos rítmicos de un disco en la mezcla del otro de forma quirúrgica, creando combinaciones nuevas'
      ]},
      { type: 'text', content: 'Flash también instaló en su equipo un "peek-a-boo system": una tira de luces que le permitía ver el disco en la oscuridad y marcar el punto exacto del break. La precisión que conseguía era imposible hasta entonces. Sus sets en el club Audubon Ballroom de 1977 fueron legendarios: los b-boys podían bailar durante horas sobre loops perfectos.' },
      { type: 'heading', content: 'Grand Wizard Theodore: El Scratch (1977–1978)' },
      { type: 'text', content: 'Theodore Livingston, conocido como Grand Wizard Theodore, nació el 5 de marzo de 1963 en el Bronx. Aprendió a ser DJ observando a Grandmaster Flash, que era amigo de su familia. La leyenda que el propio Theodore cuenta es que el scratch nació por accidente: su madre entró a su habitación a pedirle que bajara el volumen, y él frenó el disco con la mano mientras hablaba con ella. Cuando la mano rozó el vinilo girando, produjo un sonido que nunca había escuchado.' },
      { type: 'text', content: 'Theodore tenía 13 años. En lugar de descartarlo como ruido, reconoció el potencial musical del sonido. Pasó meses desarrollando la técnica: mover el disco hacia adelante y hacia atrás sobre la aguja mientras el disco contrario mantiene el ritmo. El resultado era un nuevo instrumento musical que no existía antes y que no requería más equipo que el que cualquier DJ ya tenía.' },
      { type: 'tip', content: 'El scratch es un ejemplo perfecto de la filosofía del Hip Hop: tomar lo que tienes, lo que otros consideran desecho o limitación, y convertirlo en arte. Theodore no inventó el scratch con un equipo sofisticado. Lo inventó en su habitación con lo que tenía.' },
      { type: 'heading', content: 'La Cadena de Transmisión: Cómo Cada Uno Construyó Sobre el Anterior' },
      { type: 'text', content: 'Lo que hace extraordinaria esta historia no es solo la genialidad individual de estos tres DJs. Es el modo en que el conocimiento se transmitió y desarrolló dentro de la comunidad. Herc fue mentor informal de Flash. Flash fue mentor de Theodore. El conocimiento circuló a través de cyphers, observación y práctica compartida —exactamente el modelo pedagógico que el Hip Hop codificaría como parte central de su filosofía.' },
      { type: 'list', content: 'La línea de transmisión del conocimiento del DJing:', items: [
        'DJ Kool Herc (1973): inventa el breakbeat loop. No patenta, no monopoliza. Comparte en fiestas comunitarias abiertas.',
        'Grandmaster Flash (1975-77): perfecciona la técnica, añade precisión científica, desarrolla el punch phrasing y el cueing.',
        'Grand Wizard Theodore (1977-78): añade el scratch, ampliando el vocabulario expresivo del DJ de la mezcla al instrumento.',
        'DJ Jazzy Jeff, DJ Cash Money y otros (1980s): desarrollan el scratch hasta convertirlo en un arte con sus propias técnicas nombradas: baby scratch, transformer scratch, flare.',
        'La cadena continúa: cada generación aprende de la anterior y añade su propia innovación.'
      ]},
      { type: 'exercise', content: 'INVESTIGACIÓN SONORA: Escucha "Apache (Jump On It)" de The Incredible Bongo Band completa. Identifica el momento exacto donde empieza el "break". Luego escucha "Rapper\'s Delight" de Sugarhill Gang (1979) e identifica qué fragmento samplearon. Por último, busca cualquier set de scratch de DJ Jazzy Jeff y observa cómo desarrolló lo que Theodore inventó. Documenta tus observaciones.' }
    ],
    resources: [
      { type: 'video', title: 'Hip-Hop Evolution: Kool Herc, Grandmaster Flash y los orígenes', url: 'https://www.youtube.com/watch?v=cf9C4fJjofU', description: 'Serie Netflix - cómo Kool Herc y Flash desarrollaron las técnicas fundacionales del DJing' },
      { type: 'video', title: 'Grandmaster Flash Explains the Quick Mix Theory', url: 'https://www.youtube.com/watch?v=6Oybf2DP4iQ', description: 'Flash explica en primera persona cómo desarrolló su técnica de mezcla científica' },
      { type: 'video', title: 'Grand Wizard Theodore - Invención del Scratch', url: 'https://www.youtube.com/watch?v=Hp9BDR9WJJo', description: 'Theodore cuenta la historia del scratch en primera persona' },
      { type: 'video', title: 'DJ Kool Herc: The Founder of Hip Hop', url: 'https://www.youtube.com/watch?v=BmkIoOZADyk', description: 'Documental sobre la figura de DJ Kool Herc y la primera block party de 1973' },
      { type: 'document', title: "Can't Stop Won't Stop — Jeff Chang, Capítulo 3: 'To the Break of Dawn'", url: 'https://us.macmillan.com/books/9780312425791/cantsto-pwontstop', description: 'El análisis más completo de los pioneros del DJing del Bronx escrito hasta la fecha' }
    ]
  },

  {
    id: 'knowledge-archivo-recursos',
    title: 'Investigación de Archivo: Recursos Primarios del Hip Hop',
    description: 'Guía completa para hacer investigación seria sobre Hip Hop: la Cornell University Hip Hop Collection, el Smithsonian, el Schomburg Center, los archivos de la Zulu Nation y la bibliografía académica esencial.',
    duration: '25 min',
    xpReward: 100,
    level: 'King',
    category: 'teoria',
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'Por Qué la Investigación de Archivo Importa' },
      { type: 'diagram', content: 'Archivo histórico del Hip Hop - Cornell University y el Smithsonian', imageUrl: 'https://img.youtube.com/vi/sPzp_RZbe4M/maxresdefault.jpg' },
      { type: 'text', content: 'La historia del Hip Hop está siendo escrita ahora mismo, y quien controla las fuentes controla el relato. Demasiada historia del Hip Hop se basa en mitos, errores repetidos y narrativas comerciales que sirven a intereses que no son los de la comunidad. La investigación de archivo —trabajar con fuentes primarias— es la única forma de acceder a lo que realmente ocurrió.' },
      { type: 'video_embed', content: 'Cornell Hip Hop Archive - Introduction and Access Guide', videoId: 'sPzp_RZbe4M' },
      { type: 'warning', content: 'Advertencia metodológica: Muchas "historias del Hip Hop" populares en internet están basadas en otras fuentes secundarias, que a su vez están basadas en otras secundarias. Siempre que sea posible, remontarse a la fuente primaria: el flyer original, la grabación de la época, la entrevista con el testigo directo.' },
      { type: 'heading', content: 'Cornell University Hip Hop Collection: El Archivo Central' },
      { type: 'text', content: 'La Cornell University Hip Hop Collection, alojada en la biblioteca Kroch de la Universidad de Cornell (Ithaca, Nueva York), es el mayor archivo académico del mundo dedicado a la cultura Hip Hop. La colección fue iniciada a finales de la década de 1990 y hoy contiene miles de objetos de los años fundacionales del movimiento (1973–1984).' },
      { type: 'list', content: 'Qué contiene la Cornell Hip Hop Collection:', items: [
        'Flyers originales de block parties del Bronx (1973-1984): los anuncios hechos a mano o en mimeógrafo que convocaban las primeras fiestas',
        'Fotografías inéditas de las primeras escenas: b-boys en calles del Bronx, DJs con sus equipos, grafitis en el metro',
        'Grabaciones en casete de sets en directo de DJ Kool Herc, Grandmaster Flash, Afrika Bambaataa y otros pioneros',
        'Correspondencia personal: cartas entre pioneros, comunicados de la Universal Zulu Nation',
        'Ropa, equipamiento y objetos materiales de la cultura original',
        'Colecciones de discos de vinilo con anotaciones manuscritas de los DJs'
      ]},
      { type: 'text', content: 'El archivo es accesible de forma parcial a través de su portal digital en rmc.library.cornell.edu/hiphop. Para acceder a los materiales físicos se requiere solicitud previa. El personal del archivo está especializado en Hip Hop Studies y puede orientar la investigación.' },
      { type: 'tip', content: 'Los flyers del Cornell Archive son documentos históricos de primer orden. Un flyer de una block party de 1976 te dice: quién actuó, dónde, cuánto costó la entrada, cómo se anunció el evento, qué estética visual tenía la cultura en ese momento. Es historia material, no solo sonora.' },
      { type: 'heading', content: 'Smithsonian Institution: Los Objetos de la Historia' },
      { type: 'text', content: 'La Smithsonian Institution (Washington D.C.) conserva en su National Museum of American History una colección de artefactos del Hip Hop que incluye equipos originales de DJs pioneros, ropa, fotografías y grabaciones. El ingreso de objetos del Hip Hop al Smithsonian fue en sí mismo un acto político: reconocía al Hip Hop como parte del patrimonio cultural norteamericano oficial.' },
      { type: 'text', content: 'La colección digital del Smithsonian incluye entrevistas en video con pioneros realizadas por sus propios investigadores. Estas entrevistas tienen un valor documental excepcional: son conversaciones donde los propios protagonistas explican en detalle técnico y cultural lo que ocurrió.' },
      { type: 'heading', content: 'Schomburg Center for Research in Black Culture' },
      { type: 'text', content: 'El Schomburg Center, parte del sistema de la New York Public Library y ubicado en Harlem, es el mayor repositorio del mundo de materiales sobre la diáspora africana. Para el Hip Hop, su importancia es doble: contiene los archivos del Black Arts Movement que precede al Hip Hop, y tiene una colección específica sobre la historia afroamericana del Bronx y Harlem de los años 60 y 70.' },
      { type: 'list', content: 'Recursos del Schomburg relevantes para el estudio del Hip Hop:', items: [
        'Archivos del Black Arts Movement: publicaciones, panfletos, programas de eventos (1965-1975)',
        'Colección de fotografías del Bronx y Harlem en los años 70: las mismas calles donde nació el Hip Hop',
        'Archivos sonoros de spoken word y poesía oral afroamericana de los años 60 y 70',
        'Colección de prensa afroamericana: periódicos que documentaron el Hip Hop cuando los medios blancos lo ignoraban',
        'Entrevistas de historia oral con residentes del Bronx de los años 70'
      ]},
      { type: 'heading', content: 'Universal Zulu Nation Archives' },
      { type: 'text', content: 'La Universal Zulu Nation, fundada por Afrika Bambaataa en 1973, mantuvo desde sus inicios una práctica de documentación interna. Sus archivos incluyen comunicados internos, actas de reuniones, publicaciones de la organización y correspondencia con otras organizaciones culturales. El acceso a estos materiales requiere contacto directo con la organización, que mantiene capítulos activos en varias ciudades.' },
      { type: 'heading', content: 'Bibliografía Esencial: Los Libros que Todo Estudiante Serio Debe Leer' },
      { type: 'list', content: 'Bibliografía fundamental en orden de prioridad:', items: [
        'KRS-One (2009). The Gospel of Hip Hop: The First Instrument. PowerHouse Books. ~700 páginas. La obra filosófica central del Quinto Elemento. Obligatoria.',
        "Chang, Jeff (2005). Can't Stop, Won't Stop: A History of the Hip-Hop Generation. St. Martin's Press. La historia cultural más rigurosa y completa. Primer libro a leer.",
        'Caro, Robert (1974). The Power Broker: Robert Moses and the Fall of New York. Knopf. Contexto urbano imprescindible. Premio Pulitzer.',
        'Rose, Tricia (1994). Black Noise: Rap Music and Black Culture in Contemporary America. Wesleyan University Press. Primer análisis académico serio. Perspectiva de género.',
        "George, Nelson (1998). Hip Hop America. Viking. Historia más accesible que Chang, buena introducción.",
        'Bradley, Adam (2009). Book of Rhymes: The Poetics of Hip Hop. Basic Civitas. Análisis literario de las letras del rap como poesía.',
        'Fricke, Jim y Ahearn, Charlie, eds. (2002). Yes Yes Y\'All. Da Capo Press. Historia oral de la primera década del Hip Hop.',
        'Gates Jr., Henry Louis (1988). The Signifying Monkey. Oxford University Press. Marco teórico para entender el MCing como tradición verbal afroamericana.'
      ]},
      { type: 'tip', content: 'Estrategia de lectura recomendada: Lee Can\'t Stop Won\'t Stop primero (historia narrativa accesible). Luego The Gospel of Hip Hop (filosofía). Luego Black Noise (análisis académico). Este orden te da primero el contexto, luego la filosofía, luego las herramientas críticas.' },
      { type: 'exercise', content: 'PRÁCTICA DE ARCHIVO: Accede a rmc.library.cornell.edu/hiphop y navega la colección digital. Encuentra un flyer de una block party de antes de 1980. Analízalo: ¿Qué información contiene? ¿Qué estética tiene? ¿Qué dice sobre la cultura del momento? Escribe 300 palabras de análisis histórico basándote exclusivamente en ese objeto.' }
    ],
    resources: [
      { type: 'video', title: 'Cornell Hip Hop Archive - Introduction and Access Guide', url: 'https://www.youtube.com/watch?v=sPzp_RZbe4M', description: 'Guía de acceso y contenidos del mayor archivo académico de Hip Hop del mundo', duration: '15 min' },
      { type: 'video', title: 'Smithsonian Hip Hop Collection - Behind the Scenes', url: 'https://www.youtube.com/watch?v=2HKT5T3LFOA', description: 'Visita al Smithsonian Institution y su colección de artefactos históricos del Hip Hop', duration: '12 min' },
      { type: 'video', title: 'Jeff Chang - Can\'t Stop Won\'t Stop: Historia del Hip Hop', url: 'https://www.youtube.com/watch?v=rqhzJe3fScI', description: 'Jeff Chang habla sobre su investigación para el libro más completo de historia del Hip Hop', duration: '18 min' },
      { type: 'archive', title: 'Cornell University Hip Hop Collection — Acceso Digital', url: 'https://rmc.library.cornell.edu/hiphop/', description: 'El mayor archivo académico del mundo de cultura Hip Hop. Acceso gratuito a colecciones digitalizadas.' },
      { type: 'archive', title: 'Smithsonian Institution — Hip Hop Collection Online', url: 'https://www.si.edu/spotlight/hip-hop', description: 'Colecciones digitales del Smithsonian sobre cultura Hip Hop, con objetos y entrevistas' },
      { type: 'document', title: "Can't Stop Won't Stop — Jeff Chang (2005)", url: 'https://us.macmillan.com/books/9780312425791/cantsto-pwontstop', description: 'La historia cultural más completa del Hip Hop. Primer libro a leer para cualquier estudiante serio.' }
    ]
  },

  {
    id: 'knowledge-glosario-critico',
    title: 'Glosario Crítico: El Lenguaje del Hip Hop desde Adentro',
    description: 'Definiciones de los términos centrales del Hip Hop desde la perspectiva interna de la cultura, no desde diccionarios académicos externos. El lenguaje como práctica política.',
    duration: '25 min',
    xpReward: 75,
    level: 'Writer',
    category: 'vocabulario',
    estimatedPracticeTime: '1 semana',
    content: [
      { type: 'heading', content: 'Por Qué Importan las Definiciones' },
      { type: 'diagram', content: 'Glosario crítico del Hip Hop - Terminología y vocabulario cultural', imageUrl: 'https://img.youtube.com/vi/U5v5vzpqzUE/maxresdefault.jpg' },
      { type: 'text', content: 'El lenguaje del Hip Hop no es slang informal ni jerga de moda. Es un vocabulario técnico y filosófico desarrollado dentro de la cultura para nombrar realidades, prácticas y valores que los lenguajes disponibles fuera no podían nombrar con precisión. Definir estos términos desde fuera —desde diccionarios comerciales, desde medios de comunicación mainstream— produce inevitablemente distorsiones que falsifican la cultura.' },
      { type: 'video_embed', content: 'Hip Hop Glossary - Key Terms Explained by Real Heads', videoId: 'U5v5vzpqzUE' },
      { type: 'text', content: 'El glosario que sigue está construido desde la perspectiva interna de la cultura Hip Hop, a partir de las definiciones que los propios practicantes han elaborado. Donde las definiciones externas difieren de las internas, la diferencia es en sí misma significativa y merece análisis.' },
      { type: 'heading', content: 'Términos de Identidad y Rol' },
      { type: 'list', content: 'Quién es quién en el Hip Hop:', items: [
        'B-Boy / B-Girl: Practicante del breaking. La "B" viene de "break" (el fragmento musical aislado por el DJ), NO de "bronx" ni de "boy". Es un término de respeto que designa a quien domina el breaking con nivel. "Breaking Boy/Girl" sería la traducción literal.',
        'MC (Emcee / Master of Ceremonies): El artista del micrófono. Históricamente era quien animaba al público en las block parties mientras el DJ mezclaba. Hoy designa cualquier artista del rap. La distinción: un rapero hace rap; un MC domina el arte del micrófono con conocimiento, técnica y presencia escénica.',
        'DJ (Disc Jockey): En el Hip Hop original, el DJ era el centro de la experiencia: seleccionaba los discos, mezclaba los breaks, conducía la energía de la fiesta. No es un acompañante del MC: históricamente es la figura principal.',
        'Graf Writer / Graffiti Writer: Artista del graffiti. "Writer" (escritor) es el término correcto interno, no "grafitero" ni "vándalo". Designa a quien domina la escritura urbana con técnica reconocida por la comunidad.',
        'Head: Aficionado serio al Hip Hop con conocimiento profundo de su historia y sus fundamentos. "Hip Hop head" es un cumplido: designa a alguien que conoce de verdad, que ha estudiado.',
        'Hiphoppa: Término de KRS-One. Quien no solo practica el Hip Hop como arte sino que lo habita como filosofía de vida. Implica compromiso con los valores del Quinto Elemento.'
      ]},
      { type: 'heading', content: 'Términos de Calidad y Valor' },
      { type: 'list', content: 'El sistema de valoración del Hip Hop:', items: [
        'Dope: Excelente, de alta calidad. Término de afirmación máxima. "That\'s dope" significa que algo tiene el nivel.',
        'Ill: (también "ill") Extraordinariamente bueno. Paradójicamente, "ill" (enfermo) se convirtió en término de elogio porque la excelencia extrema se percibe como algo fuera de lo normal, casi patológico.',
        'Fresh: Nuevo, original, de estilo propio. "Fresh" no es solo "nuevo": implica que algo tiene calidad estética reconocible, un sello propio.',
        'Wack: Malo, sin calidad, falso. El opuesto de "dope". Más que una falta técnica, "wack" designa algo que carece de autenticidad o de nivel reconocible.',
        'Biter: Quien copia a otro sin acreditar la fuente ni añadir nada propio. En el Hip Hop, hacer "biting" es una de las ofensas más serias: viola la ética de la originalidad y del reconocimiento.',
        'Raw: Crudo, sin procesar, auténtico. Música o arte "raw" tiene una autenticidad directa, sin pulidos comerciales que diluyan su fuerza.'
      ]},
      { type: 'heading', content: 'Términos de Espacio y Comunidad' },
      { type: 'list', content: 'Los espacios donde ocurre el Hip Hop:', items: [
        'Cypher / Cipher: Círculo de práctica. Espacio donde los practicantes se reúnen en círculo para improvisar, observar y aprender. No es solo un formato de actuación: es una institución pedagógica. También tiene connotaciones filosóficas en la numerología de la Nation of Gods and Earths.',
        'Session: Reunión de práctica. Una "session" de breaking, de rap o de DJ es un espacio de trabajo colectivo informal donde se desarrollan técnicas y se comparte conocimiento.',
        'Battle: Competencia directa entre dos practicantes o equipos. El battle sustituye el conflicto físico con competencia cultural: la creatividad y la técnica como forma de rivalidad. Tiene reglas implícitas y jueces que pueden ser el propio público.',
        'Crew: Colectivo de practicantes del Hip Hop. La unidad social básica de la cultura. Una crew no es un grupo de amigos: es un colectivo con identidad compartida, que se apoya mutuamente y responde colectivamente ante la comunidad. No confundir con pandilla.',
        'Posse: Grupo de apoyo informal. Menos estructurado que una crew. El "posse" de un artista incluye a quienes le acompañan en su trayectoria sin ser necesariamente miembros formales de su crew.',
        'Represent: Actuar como representante digno de tu comunidad, tu ciudad o tu crew. "Representing" es una responsabilidad: cuando actúas, actúas en nombre de todos los que vienen de donde tú vienes.'
      ]},
      { type: 'heading', content: 'Términos Técnicos por Elemento' },
      { type: 'list', content: 'Vocabulario técnico del DJing y la producción:', items: [
        'Break / Breakbeat: El fragmento percusivo de una canción que el DJ aisla y repite. El "break" es el momento donde todo lo demás se retira y queda solo el ritmo. Es el corazón sonoro del Hip Hop.',
        'Sample: Fragmento de una grabación existente utilizado en una nueva producción. El sampling no es solo una técnica musical: es una práctica de citación cultural, de homenaje y de resignificación.',
        'Flow: La forma en que un MC entrega sus rimas: el ritmo, la cadencia, la fluidez sobre el beat. El flow es personal e irrepetible: es la firma sonora del artista.',
        'Bars: Unidades de medida del rap. "16 bars" es el estándar de un verso de rap. "Spitting bars" significa rapear. "Hard bars" son rimas especialmente impactantes técnicamente.',
        'Hook: El estribillo o parte repetida de una canción. En el Hip Hop, el hook es el elemento más memorable, diseñado para quedarse en la cabeza.',
        'Bridge: Sección de transición entre partes de una canción que rompe el patrón establecido, añadiendo contraste o desarrollo temático.'
      ]},
      { type: 'list', content: 'Vocabulario técnico del Graffiti:', items: [
        'Tag: La firma del writer. La forma más básica de graffiti: el nombre o alias del artista escrito de forma característica. Es el punto de entrada al graffiti y la base de todo lo demás.',
        'Throw-up: Forma de graffiti más elaborada que el tag pero más rápida que el piece. Generalmente dos colores: el relleno y el contorno. Se hace rápido, de noche, en espacios de alto tránsito.',
        'Piece: (masterpiece) La forma más elaborada de graffiti. Letras complejas, colores múltiples, efectos visuales. Un piece requiere tiempo, habilidad y riesgo. Es la máxima expresión del graffiti como arte.',
        '5th Element: El Quinto Elemento, el Knowledge of Self. La conciencia histórica y filosófica que da coherencia ética a los cuatro elementos artísticos.',
        '9th Wonder: Término informal para designar el nivel más alto de conocimiento o habilidad en cualquier elemento del Hip Hop. Referencia al productor del mismo nombre.'
      ]},
      { type: 'heading', content: 'Términos de Conflicto y Ética' },
      { type: 'list', content: 'El sistema de valores del Hip Hop:', items: [
        'Beef: Conflicto personal o artístico entre artistas o crews. El beef se expresa públicamente a través de "diss tracks" (canciones de ataque). Tiene una historia larga y a veces violenta, aunque la filosofía del Quinto Elemento propone resolverlo siempre en el cypher, no en la calle.',
        'Diss: Insulto o ataque dirigido a otro artista, generalmente en una canción. El "diss track" es una forma reconocida de conflict resolution dentro del Hip Hop: mejor una canción que un golpe.',
        'Keep it real: Mantener autenticidad y honestidad con los propios orígenes, valores y comunidad. No actuar de forma diferente a como uno realmente es para complacer a públicos o mercados externos.',
        'Sellout: Artista que abandona sus valores culturales y comunitarios por éxito comercial. El término más cercano al Principio 7 de la Declaración de Paz: "La cultura no está a la venta."'
      ]},
      { type: 'tip', content: 'El glosario del Hip Hop es un lenguaje vivo que evoluciona con la cultura. Nuevos términos surgen constantemente en cada región del mundo donde el Hip Hop se practica. Aprender el vocabulario interno no es memorizar definiciones: es entender el sistema de valores que esas palabras codifican.' },
      { type: 'exercise', content: 'EJERCICIO DE VOCABULARIO: Escucha una canción de hip hop de tu elección y transcribe la letra. Identifica al menos 10 términos del vocabulario interno del Hip Hop que aparezcan. Para cada uno, escribe: (1) qué significa técnicamente, (2) qué valor cultural codifica, (3) si su significado ha cambiado respecto al uso original.' }
    ],
    resources: [
      { type: 'video', title: 'Hip Hop Glossary - Key Terms Explained by Real Heads', url: 'https://www.youtube.com/watch?v=U5v5vzpqzUE', description: 'Glosario de términos del Hip Hop explicados por practicantes con contexto cultural real', duration: '20 min' },
      { type: 'video', title: 'What is a Cypher? Hip Hop Culture Explained', url: 'https://www.youtube.com/watch?v=dPXSCsFsLKk', description: 'Explicación profunda del cypher como institución cultural y espacio pedagógico del Hip Hop', duration: '12 min' },
      { type: 'video', title: 'The Language of Hip Hop - KRS-One on Terminology', url: 'https://www.youtube.com/watch?v=hC8CH_7vGds', description: 'KRS-One explica la terminología del Hip Hop desde la perspectiva filosófica del Quinto Elemento', duration: '15 min' },
      { type: 'document', title: 'The Gospel of Hip Hop — KRS-One (2009), Glosario Final', url: 'https://www.powerhousebooks.com/books/the-gospel-of-hip-hop-the-first-instrument/', description: 'El glosario de 700 páginas de KRS-One contiene las definiciones más rigurosas desde dentro de la cultura' },
      { type: 'video', title: 'Hip Hop Slang Evolution: From 1973 to Today', url: 'https://www.youtube.com/watch?v=qZgBRKZhsFw', description: 'Evolución del vocabulario del Hip Hop desde sus orígenes hasta la actualidad', duration: '25 min' }
    ]
  }
]

export function getKnowledgeLessons(): Lesson[] {
  return KNOWLEDGE_LESSONS
}

export function getKnowledgeLessonById(id: string): Lesson | undefined {
  return KNOWLEDGE_LESSONS.find(l => l.id === id)
}
