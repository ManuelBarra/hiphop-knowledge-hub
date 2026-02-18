// Curriculum PRODUCTION - Hip Hop for Life
// Tu guia para crear beats: Sampling, Sound Design y Mezcla
import type { Lesson, QuizQuestion } from '@/types'

export const PRODUCTION_LESSONS: Lesson[] = [
  // ==================== NIVEL TOY (3 lecciones) ====================
  {
    id: 'production-intro-daw',
    title: 'Introduccion al DAW',
    description: 'Tu primer contacto con una estacion de trabajo de audio digital.',
    duration: '30 min',
    xpReward: 50,
    level: 'Toy',
    category: 'fundamentos',
    estimatedPracticeTime: '1 semana',
    content: [
      { type: 'heading', content: 'Que es un DAW?' },
      { type: 'text', content: 'DAW significa Digital Audio Workstation (Estacion de Trabajo de Audio Digital). Es el software donde creas, grabas, editas y mezclas musica. Para produccion Hip Hop, los DAWs mas utilizados son FL Studio, Ableton Live, Logic Pro, y MPC Software.' },
      { type: 'list', content: 'DAWs populares en Hip Hop:', items: [
        'FL Studio - Usado por Metro Boomin, Southside, Murda Beatz',
        'Ableton Live - Favorito de productores experimentales',
        'Logic Pro - J Dilla, Dr. Dre (en sus inicios)',
        'MPC Software - Puente entre hardware y software'
      ]},
      { type: 'heading', content: 'Anatomia de un DAW' },
      { type: 'text', content: 'Todo DAW tiene componentes esenciales que debes dominar: la linea de tiempo (donde organizas tu proyecto), el mezclador (donde ajustas volumenes), el piano roll (donde programas notas MIDI), y el browser (donde accedes a sonidos y samples).' },
      { type: 'tip', content: 'No gastes tiempo debatiendo cual DAW es "mejor". Elige uno y DOMINALO. El 90% del proceso es igual en todos.' },
      { type: 'exercise', content: 'EJERCICIO: Descarga la version gratuita de un DAW (Cakewalk, GarageBand, o demo de FL Studio). Explora la interfaz durante 30 minutos sin intentar crear nada. Solo navega y familiarizate.' }
    ],
    resources: [
      { type: 'video', title: 'FL Studio Basics', url: 'https://www.youtube.com/watch?v=pDIsEZsalAo', description: 'Tutorial basico FL Studio' },
      { type: 'tool', title: 'Cakewalk by BandLab', url: 'https://www.bandlab.com/products/cakewalk', description: 'DAW profesional gratuito' }
    ]
  },
  {
    id: 'production-audio-digital',
    title: 'Audio Digital: Frecuencia y Bits',
    description: 'Conceptos fundamentales de como funciona el audio en tu computadora.',
    duration: '25 min',
    xpReward: 45,
    level: 'Toy',
    category: 'teoria',
    prerequisites: ['production-intro-daw'],
    estimatedPracticeTime: '3 dias',
    content: [
      { type: 'heading', content: 'Como tu computadora escucha' },
      { type: 'text', content: 'El sonido es una onda. Tu computadora convierte esas ondas en numeros a traves de un proceso llamado muestreo (sampling). La calidad del audio digital depende de dos factores: la frecuencia de muestreo (sample rate) y la profundidad de bits (bit depth).' },
      { type: 'comparison', content: 'Configuraciones de audio', tableData: {
        header: ['Configuracion', 'Sample Rate', 'Bit Depth', 'Uso'],
        rows: [
          ['CD Quality', '44.1 kHz', '16-bit', 'Distribucion final'],
          ['Studio Standard', '48 kHz', '24-bit', 'Produccion profesional'],
          ['High Resolution', '96 kHz', '32-bit', 'Mezcla/Mastering']
        ]
      }},
      { type: 'heading', content: 'Por que importa?' },
      { type: 'text', content: '44.1 kHz significa que tu computadora toma 44,100 "fotos" del sonido por segundo. 24-bit significa que cada "foto" puede tener 16 millones de niveles de volumen diferentes. Mas = mejor calidad, pero tambien mas espacio en disco.' },
      { type: 'warning', content: 'IMPORTANTE: Siempre trabaja en 24-bit minimo. Nunca grabes en 16-bit - perderas calidad que no puedes recuperar.' },
      { type: 'tip', content: 'Para Hip Hop, 44.1 kHz / 24-bit es mas que suficiente. No necesitas 96 kHz a menos que trabajes para cine.' }
    ],
    resources: [
      { type: 'document', title: 'Audio Basics Guide', url: 'https://www.izotope.com/en/learn/digital-audio-basics.html', description: 'Guia completa de Izotope' }
    ]
  },
  {
    id: 'production-primer-beat',
    title: 'Tu Primer Beat',
    description: 'Crea tu primer patron de bateria desde cero.',
    duration: '45 min',
    xpReward: 75,
    level: 'Toy',
    category: 'practica',
    prerequisites: ['production-audio-digital'],
    estimatedPracticeTime: '1 semana',
    practicalExercises: [
      {
        id: 'first-beat-exercise',
        type: 'audio',
        title: 'Patron Boom Bap Basico',
        instructions: 'Crea un patron de 4 compases con kick, snare y hi-hat siguiendo el template de la leccion.',
        duration: '1 hora',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'La Espina Dorsal: El Patron de Bateria' },
      { type: 'text', content: 'Todo beat Hip Hop comienza con los drums. El patron mas basico usa tres elementos: Kick (bombo), Snare (caja), y Hi-Hat (charles). La magia esta en DONDE los colocas.' },
      { type: 'heading', content: 'El Patron Boom Bap Clasico' },
      { type: 'text', content: 'En un compas de 4/4 (4 tiempos), el boom bap tradicional coloca el kick en los tiempos 1 y 3, y el snare en los tiempos 2 y 4. El hi-hat llena los espacios, usualmente en cada octavo de nota.' },
      { type: 'practice_routine', content: 'Rutina para tu primer beat', routineItems: [
        { step: 'Programa hi-hats en cada octavo (8 por compas)', duration: '5 min', notes: 'Mantelos simples' },
        { step: 'Anade kick en tiempo 1 y 3', duration: '5 min', notes: 'Bien centrados' },
        { step: 'Anade snare en tiempo 2 y 4', duration: '5 min', notes: 'El backbeat' },
        { step: 'Experimenta moviendo UN kick', duration: '10 min', notes: 'Aqui nace el groove' }
      ]},
      { type: 'tip', content: 'El secreto del Hip Hop es el SWING. Mueve tus hi-hats ligeramente fuera del grid perfecto. La imperfeccion es lo que suena humano.' },
      { type: 'quote', content: '"Si tu patron suena como una maquina, estas haciendo electronica. Hip Hop respira." - J Dilla' },
      { type: 'exercise', content: 'EJERCICIO: Crea 5 variaciones del patron basico. Mueve un solo elemento en cada variacion y escucha como cambia el feel.' }
    ],
    resources: [
      { type: 'audio', title: 'Drum Kit Gratis', url: 'https://splice.com/sounds/sample-packs/free', description: 'Samples gratuitos en Splice' }
    ]
  },

  // ==================== NIVEL APPRENTICE (4 lecciones) ====================
  {
    id: 'production-sampling-basics',
    title: 'El Arte del Sampling',
    description: 'Fundamentos legales, tecnicos y artisticos de samplear.',
    duration: '40 min',
    xpReward: 80,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['production-primer-beat'],
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'Sampling: El Corazon del Hip Hop' },
      { type: 'text', content: 'El sampling es tomar un fragmento de audio existente y transformarlo en algo nuevo. DJ Kool Herc invento el Hip Hop extendiendo los breaks de funk. Pete Rock, DJ Premier, y J Dilla llevaron el sampling a la categoria de arte.' },
      { type: 'warning', content: 'LEGAL: Usar samples sin clearance puede resultar en demandas. Aprende sobre "fair use" y siempre clearance samples para lanzamientos comerciales.' },
      { type: 'heading', content: 'Tecnicas de Sampling' },
      { type: 'list', content: 'Metodos principales:', items: [
        'Chop - Cortar el sample en piezas y rearreglarlas',
        'Loop - Usar una seccion completa en loop',
        'Flip - Cambiar pitch, tempo, o textura drasticamente',
        'Layer - Combinar multiples samples'
      ]},
      { type: 'heading', content: 'Donde Encontrar Samples' },
      { type: 'text', content: 'Los productores clasicos excavaban en tiendas de discos (crate digging). Hoy tienes Spotify, YouTube, y librerias royalty-free. Pero el vinilo sigue teniendo un sonido unico por su compresion natural.' },
      { type: 'tip', content: 'Tip de J Dilla: Escucha la introduccion de las canciones. Los primeros segundos antes de que entre la voz suelen tener las mejores partes aisladas.' }
    ],
    resources: [
      { type: 'documentary', title: 'The Art of Sampling', url: 'https://www.youtube.com/watch?v=oHp0bGIe-TI', description: 'Documental sobre la historia del sampling' },
      { type: 'tool', title: 'WhoSampled', url: 'https://www.whosampled.com/', description: 'Base de datos de samples' }
    ]
  },
  {
    id: 'production-drums-avanzados',
    title: 'Drums Avanzados',
    description: 'Layering, procesamiento y humanizacion de drums.',
    duration: '35 min',
    xpReward: 70,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['production-primer-beat'],
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'Mas Alla del Patron Basico' },
      { type: 'text', content: 'Un beat profesional tiene drums que GOLPEAN. Esto requiere layering (apilar sonidos), procesamiento (EQ, compresion, saturacion), y humanizacion (variaciones de velocidad y timing).' },
      { type: 'heading', content: 'Layering de Kick' },
      { type: 'list', content: 'Estructura de un kick profesional:', items: [
        'Sub layer - Frecuencias bajas (60-100 Hz) para el peso',
        'Punch layer - Frecuencias medias (100-200 Hz) para el ataque',
        'Click layer - Frecuencias altas (2-5 kHz) para la definicion'
      ]},
      { type: 'heading', content: 'Velocidad y Groove' },
      { type: 'text', content: 'En la vida real, nunca golpeas un drum con la misma fuerza dos veces. Varia la velocidad MIDI de tus hits entre 80-127 para que suene vivo. Los hi-hats especialmente se benefician de variaciones sutiles.' },
      { type: 'tip', content: 'Truco de Metro Boomin: Satura ligeramente tu bus de drums con un plugin de cinta (tape saturation). Anade cohesion y calor.' }
    ],
    resources: [
      { type: 'video', title: 'Drum Processing', url: 'https://www.youtube.com/results?search_query=hip+hop+drum+processing', description: 'Tutoriales de procesamiento' }
    ]
  },
  {
    id: 'production-melodias',
    title: 'Melodias y Armonia Basica',
    description: 'Teoria musical aplicada a la creacion de melodias Hip Hop.',
    duration: '45 min',
    xpReward: 85,
    level: 'Writer',
    category: 'teoria',
    prerequisites: ['production-sampling-basics'],
    estimatedPracticeTime: '3 semanas',
    content: [
      { type: 'heading', content: 'No Necesitas Ser Pianista' },
      { type: 'text', content: 'La mayoria de productores de Hip Hop no tienen formacion clasica. Lo que si necesitas es entender escalas basicas y como funcionan los acordes. Esto te permite crear melodias que "suenan bien" sin saber leer partituras.' },
      { type: 'heading', content: 'Escalas Esenciales' },
      { type: 'list', content: 'Las 3 escalas que debes conocer:', items: [
        'Escala Menor Natural - El sonido "triste" del Hip Hop (A-B-C-D-E-F-G)',
        'Escala Pentatonica Menor - 5 notas, imposible sonar mal (A-C-D-E-G)',
        'Escala Blues - La pentatonica menor + una nota extra para tension'
      ]},
      { type: 'heading', content: 'Progresiones de Acordes' },
      { type: 'text', content: 'Una progresion es una secuencia de acordes. En Hip Hop, las progresiones simples funcionan mejor porque dejan espacio para la voz. i-VI-III-VII (en menor) es una de las mas usadas.' },
      { type: 'tip', content: 'Hack: Si usas SOLO las teclas negras del piano, estas tocando la escala pentatonica de Gb. No puedes equivocarte.' },
      { type: 'exercise', content: 'EJERCICIO: Toca una melodia usando SOLO 4 notas de la escala pentatonica menor. Limitarte te obliga a ser creativo con el ritmo.' }
    ],
    resources: [
      { type: 'tool', title: 'Hooktheory', url: 'https://www.hooktheory.com/', description: 'Aprende teoria musical interactivamente' }
    ]
  },
  {
    id: 'production-808s',
    title: 'El Arte del 808',
    description: 'Domina el bajo sintetizado que define el Hip Hop moderno.',
    duration: '35 min',
    xpReward: 75,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['production-drums-avanzados'],
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'El Sonido Que Cambio Todo' },
      { type: 'text', content: 'El Roland TR-808 fue lanzado en 1980 y fue un fracaso comercial. Pero productores de Hip Hop (especialmente en el Sur) descubrieron que su kick podia extenderse para crear un bajo sintetizado unico. Hoy, el "808" es sinonimo de bajo en Hip Hop.' },
      { type: 'heading', content: 'Anatomia de un 808' },
      { type: 'list', content: 'Elementos clave:', items: [
        'Transient - El click inicial del kick',
        'Body - La cola sostenida que funciona como bajo',
        'Pitch - El 808 se toca como un instrumento melodico',
        'Glide - El deslizamiento entre notas (portamento)'
      ]},
      { type: 'heading', content: 'Tecnicas de Programacion' },
      { type: 'text', content: 'El 808 moderno se programa en el piano roll como un bajo, pero necesita atencion especial a la duracion de las notas. Si las notas se superponen, el sonido se corta abruptamente. Si hay espacio, pierdes el impacto.' },
      { type: 'tip', content: 'Secreto de Trap: El glide entre notas debe ser MUY rapido (30-50ms). Demasiado lento suena como slide de bajo electronico, no Hip Hop.' }
    ],
    resources: [
      { type: 'video', title: '808 Tutorial', url: 'https://www.youtube.com/results?search_query=808+bass+tutorial', description: 'Tutoriales de 808' }
    ]
  },

  // ==================== NIVEL WRITER (4 lecciones) ====================
  {
    id: 'production-sound-design',
    title: 'Sound Design para Productores',
    description: 'Crea tus propios sonidos desde cero usando sintesis.',
    duration: '50 min',
    xpReward: 100,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['production-808s'],
    estimatedPracticeTime: '1 mes',
    content: [
      { type: 'heading', content: 'Por Que Crear Tus Propios Sonidos?' },
      { type: 'text', content: 'Usar presets te hace sonar como todos los demas. El sound design te permite tener una paleta sonora UNICA. Productores como Flying Lotus, Timbaland, y Pharrell son reconocidos por sus sonidos distintivos.' },
      { type: 'heading', content: 'Tipos de Sintesis' },
      { type: 'list', content: 'Metodos fundamentales:', items: [
        'Sintesis Sustractiva - Empiezas con un sonido rico y filtras frecuencias (el mas comun)',
        'Sintesis FM - Frecuencias que modulan otras frecuencias (sonidos metalicos, campanas)',
        'Sintesis Wavetable - Recorre a traves de formas de onda (sonidos modernos, pads)',
        'Sampling/Granular - Manipula audio grabado a nivel de grano'
      ]},
      { type: 'heading', content: 'El Sintetizador Basico' },
      { type: 'text', content: 'Todo sintetizador tiene: Osciladores (generan la forma de onda), Filtros (esculpen el timbre), Amplificador (controla volumen), y Envolventes (ADSR - controlan como cambia el sonido en el tiempo).' },
      { type: 'exercise', content: 'EJERCICIO: Crea un 808 desde cero usando un sintetizador. Usa una onda sinusoidal, envolvente larga en el amplificador, y un poco de saturacion.' }
    ],
    resources: [
      { type: 'tool', title: 'Vital Synth', url: 'https://vital.audio/', description: 'Sintetizador wavetable gratuito y potente' }
    ]
  },
  {
    id: 'production-arreglo',
    title: 'Arreglo y Estructura',
    description: 'Como convertir un loop de 8 compases en una cancion completa.',
    duration: '40 min',
    xpReward: 90,
    level: 'Writer',
    category: 'profesional',
    prerequisites: ['production-melodias'],
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'El Problema del Loop Eterno' },
      { type: 'text', content: 'Muchos productores quedan atrapados haciendo loops de 8 compases que nunca se convierten en canciones. El arreglo es el arte de crear una narrativa musical que mantenga al oyente enganchado de principio a fin.' },
      { type: 'heading', content: 'Estructura Tipica de una Cancion Hip Hop' },
      { type: 'comparison', content: 'Estructura basica', tableData: {
        header: ['Seccion', 'Duracion', 'Funcion'],
        rows: [
          ['Intro', '4-8 compases', 'Establece el mood'],
          ['Verso 1', '16 compases', 'Primera historia'],
          ['Hook/Coro', '8 compases', 'Parte memorable, repetida'],
          ['Verso 2', '16 compases', 'Desarrollo'],
          ['Hook', '8 compases', 'Repeticion'],
          ['Bridge/Break', '8 compases', 'Contraste, sorpresa'],
          ['Outro', '4-8 compases', 'Resolucion']
        ]
      }},
      { type: 'heading', content: 'Tecnicas de Variacion' },
      { type: 'list', content: 'Como mantener interes:', items: [
        'Suma/resta - Introduce elementos gradualmente, quitalos antes del drop',
        'Filtros - Abre/cierra el filtro para crear tension',
        'Silencio - El espacio vacio antes del drop es PODEROSO',
        'One-shots - Efectos puntuales (risers, impacts, sweeps)'
      ]},
      { type: 'tip', content: 'Regla de oro: Si un elemento no cambia en 8 compases, el oyente se aburre. Siempre ten ALGO nuevo cada 4-8 compases.' }
    ],
    resources: [
      { type: 'video', title: 'Song Structure Analysis', url: 'https://www.youtube.com/results?search_query=hip+hop+song+structure', description: 'Analisis de estructuras' }
    ]
  },
  {
    id: 'production-mixing-intro',
    title: 'Introduccion a la Mezcla',
    description: 'Fundamentos de como hacer que todos los elementos suenen bien juntos.',
    duration: '55 min',
    xpReward: 110,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['production-arreglo'],
    estimatedPracticeTime: '1 mes',
    content: [
      { type: 'heading', content: 'Que es Mezclar?' },
      { type: 'text', content: 'La mezcla es el proceso de balancear todos los elementos de una cancion para que suenen cohesivos y cada instrumento tenga su espacio. Un beat increible puede sonar terrible si esta mal mezclado.' },
      { type: 'heading', content: 'Los 3 Ejes del Mixing' },
      { type: 'list', content: 'Donde vive cada elemento:', items: [
        'Volumen (arriba/abajo) - Que tan fuerte es cada elemento',
        'Frecuencia (grave/agudo) - EQ esculpe el timbre',
        'Espacio (izquierda/derecha/adelante/atras) - Pan y reverb'
      ]},
      { type: 'heading', content: 'Herramientas Esenciales' },
      { type: 'comparison', content: 'Plugins fundamentales', tableData: {
        header: ['Herramienta', 'Funcion', 'Uso Tipico'],
        rows: [
          ['EQ', 'Ajusta frecuencias', 'Limpiar, esculpir'],
          ['Compresor', 'Controla dinamica', 'Punch, consistencia'],
          ['Reverb', 'Crea espacio', 'Profundidad, ambiente'],
          ['Saturacion', 'Anade armonicos', 'Calidez, presencia']
        ]
      }},
      { type: 'warning', content: 'ERROR COMUN: Mezclar muy fuerte. Si tu master esta pegando 0dB constantemente, no hay dinamica y suena aplastado.' },
      { type: 'tip', content: 'Mezcla a volumen BAJO. Si suena bien despacio, sonara increible fuerte. Mezclar fuerte cansa tus oidos y te engana.' }
    ],
    resources: [
      { type: 'document', title: 'Mixing Guide', url: 'https://www.izotope.com/en/learn/mixing-basics.html', description: 'Guia de mezcla de Izotope' }
    ]
  },
  {
    id: 'production-voces',
    title: 'Grabacion y Procesamiento de Voces',
    description: 'Como grabar y mezclar vocals para que brillen en tu beat.',
    duration: '45 min',
    xpReward: 95,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['production-mixing-intro'],
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'La Voz es el Instrumento Principal' },
      { type: 'text', content: 'En Hip Hop, la voz del MC es lo mas importante. Tu trabajo como productor es crear espacio para la voz y asegurarte de que se escuche clara y potente en todo momento.' },
      { type: 'heading', content: 'Cadena de Grabacion' },
      { type: 'list', content: 'Signal chain basica:', items: [
        'Microfono - Condensador de diafragma grande para estudio',
        'Preamplificador - Amplifica la senal del mic',
        'Interfaz de Audio - Convierte analogico a digital',
        'DAW - Donde grabas y procesas'
      ]},
      { type: 'heading', content: 'Procesamiento de Voces Hip Hop' },
      { type: 'practice_routine', content: 'Cadena de efectos tipica', routineItems: [
        { step: 'EQ substractivo - Corta 80Hz hacia abajo', duration: '', notes: 'Elimina rumble' },
        { step: 'Compresion - Ratio 4:1, ataque medio', duration: '', notes: 'Consistencia' },
        { step: 'De-esser - Controla las "s" y "t"', duration: '', notes: 'Suavidad' },
        { step: 'EQ aditivo - Boost sutil en 3-5kHz', duration: '', notes: 'Presencia' },
        { step: 'Reverb/Delay - Muy sutil', duration: '', notes: 'Espacio' }
      ]},
      { type: 'tip', content: 'El secreto de las voces Hip Hop modernas: Dobles. Graba la misma linea 2-3 veces y panea las tomas extras ligeramente a izquierda/derecha.' }
    ],
    resources: [
      { type: 'video', title: 'Vocal Recording', url: 'https://www.youtube.com/results?search_query=hip+hop+vocal+recording', description: 'Tutoriales de grabacion' }
    ]
  },

  // ==================== NIVEL OLD SCHOOL (4 lecciones) ====================
  {
    id: 'production-historia',
    title: 'Historia de la Produccion Hip Hop',
    description: 'De los breaks del Bronx al trap de Atlanta: evolucion del sonido.',
    duration: '50 min',
    xpReward: 100,
    level: 'King',
    category: 'historia',
    prerequisites: ['production-voces'],
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'Las Eras del Sonido' },
      { type: 'timeline', content: 'Evolucion de la produccion', timelineEvents: [
        { year: 1973, event: 'DJ Kool Herc inventa el break - turntables como instrumento' },
        { year: 1983, event: 'Run-DMC - Minimalismo y drum machines' },
        { year: 1988, event: 'Sampling era dorada - Public Enemy, Bomb Squad' },
        { year: 1992, event: 'Dr. Dre - G-Funk, sintetizadores dominan' },
        { year: 1996, event: 'DJ Premier, Pete Rock - Boom bap en su apogeo' },
        { year: 2003, event: 'Crunk y primeros 808s modernos - Lil Jon' },
        { year: 2012, event: 'Trap explota - Lex Luger, Metro Boomin' },
        { year: 2020, event: 'Era del bedroom producer - Produccion democratizada' }
      ]},
      { type: 'heading', content: 'Productores Que Debes Estudiar' },
      { type: 'list', content: 'Maestros de cada era:', items: [
        'Marley Marl - Pionero del sampling de drums',
        'Dr. Dre - Definidor del sonido West Coast',
        'J Dilla - El mago del groove y el timing',
        'Timbaland - Innovacion ritmica constante',
        'Pharrell/Neptunes - Minimalismo con caracter',
        'Kanye West - Sampling emocional, soul chops',
        'Metro Boomin - Definidor del trap moderno'
      ]},
      { type: 'exercise', content: 'EJERCICIO: Elige un productor de cada era y analiza 3 beats suyos. Identifica sus tecnicas caracteristicas.' }
    ],
    resources: [
      { type: 'documentary', title: 'The Art of Organized Noize', url: 'https://www.youtube.com/watch?v=HqKGX_dLmzY', description: 'Historia de los productores de OutKast' }
    ]
  },
  {
    id: 'production-mixing-pro',
    title: 'Mezcla Profesional',
    description: 'Tecnicas avanzadas: sidechain, parallel compression, automation.',
    duration: '60 min',
    xpReward: 120,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['production-mixing-intro'],
    estimatedPracticeTime: '1 mes',
    content: [
      { type: 'heading', content: 'Llevando Tu Mezcla al Siguiente Nivel' },
      { type: 'text', content: 'Las tecnicas avanzadas de mezcla separan a los productores amateur de los profesionales. No son trucos magicos - son herramientas que resuelven problemas especificos.' },
      { type: 'heading', content: 'Sidechain Compression' },
      { type: 'text', content: 'El sidechain hace que un elemento "se agache" cuando otro suena. En Hip Hop, tipicamente el bajo o melodia se comprime con el kick como trigger. Esto crea el efecto de "bombeo" y asegura que el kick siempre corte.' },
      { type: 'heading', content: 'Parallel Compression (NY Compression)' },
      { type: 'text', content: 'Mezcla una version muy comprimida de un elemento con la original sin comprimir. Obtienes el punch de la compresion pesada sin perder la dinamica natural. Ideal para drums y voces.' },
      { type: 'heading', content: 'Automation' },
      { type: 'text', content: 'No todo debe sonar igual de principio a fin. Automatiza volumenes, filtros, y efectos para crear movimiento. El coro debe sentirse mas grande que el verso - la automatizacion logra esto.' },
      { type: 'tip', content: 'Tecnica de Metro Boomin: Automatiza un high-pass filter en todo el beat EXCEPTO el drop. Cuando el filtro se abre, el impacto es brutal.' }
    ],
    resources: [
      { type: 'video', title: 'Advanced Mixing', url: 'https://www.youtube.com/results?search_query=advanced+mixing+techniques', description: 'Tutoriales avanzados' }
    ]
  },
  {
    id: 'production-colaboracion',
    title: 'Colaboracion con Artistas',
    description: 'Como trabajar con MCs, managers, y otros productores.',
    duration: '35 min',
    xpReward: 80,
    level: 'King',
    category: 'profesional',
    prerequisites: ['production-voces'],
    estimatedPracticeTime: '1 semana',
    content: [
      { type: 'heading', content: 'Produccion es Trabajo en Equipo' },
      { type: 'text', content: 'Puedes ser el mejor productor del mundo, pero si no sabes comunicarte con artistas y navegar el negocio, tu carrera no despegara. La colaboracion es una habilidad que se practica.' },
      { type: 'heading', content: 'Trabajando con MCs' },
      { type: 'list', content: 'Mejores practicas:', items: [
        'Escucha su vision antes de imponer la tuya',
        'Envia versiones con y sin melodias/hooks para darles opciones',
        'No te ofendas si piden cambios - es colaboracion',
        'Guarda SIEMPRE los stems y el proyecto original'
      ]},
      { type: 'heading', content: 'El Negocio' },
      { type: 'comparison', content: 'Tipos de acuerdos', tableData: {
        header: ['Tipo', 'Descripcion', 'Rango Tipico'],
        rows: [
          ['Lease', 'El artista alquila el beat, tu retienes derechos', '$20-500'],
          ['Exclusive', 'Vendes todos los derechos del beat', '$500-10,000+'],
          ['Royalties', 'Porcentaje de las ganancias de la cancion', '2-5% publishing'],
          ['Work for Hire', 'Te pagan flat fee, sin derechos', 'Variable']
        ]
      }},
      { type: 'warning', content: 'SIEMPRE ten contratos por escrito. Los acuerdos verbales no valen nada cuando una cancion se hace viral.' }
    ],
    resources: [
      { type: 'document', title: 'Beat Lease Contract Template', url: 'https://www.beatstars.com/', description: 'BeatStars ofrece plantillas de contratos' }
    ]
  },
  {
    id: 'production-sampling-creativo',
    title: 'Sampling Creativo Avanzado',
    description: 'Tecnicas para transformar samples en algo irreconocible.',
    duration: '45 min',
    xpReward: 100,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['production-sampling-basics'],
    estimatedPracticeTime: '1 mes',
    content: [
      { type: 'heading', content: 'Mas Alla del Loop' },
      { type: 'text', content: 'Los mejores samples son los que nadie reconoce. Cuando transformas un fragmento de soul de los 70s en algo completamente nuevo, CREAS arte. Cuando solo loopeas, COPIAS.' },
      { type: 'heading', content: 'Tecnicas de Transformacion' },
      { type: 'list', content: 'Herramientas del samplerista avanzado:', items: [
        'Time-stretching extremo - Estira un sonido 400%+ para crear texturas',
        'Pitch-shifting - Cambia la tonalidad drasticamente (subir/bajar octavas)',
        'Reverse - Invierte el audio para crear swells y transiciones',
        'Granular synthesis - Descompone el audio en "granos" microscopicos',
        'Chop & rearrange - Corta en pedazos y crea nuevas melodias',
        'Layer & blend - Combina samples de fuentes completamente diferentes'
      ]},
      { type: 'heading', content: 'La Tecnica de J Dilla' },
      { type: 'text', content: 'Dilla era famoso por "detunar" sus samples ligeramente y colocar los chops fuera del grid. El resultado: un groove imperfecto pero increiblemente humano que nadie ha podido replicar exactamente.' },
      { type: 'exercise', content: 'EJERCICIO: Toma un sample de 4 segundos. Usando SOLO ese sample, crea un beat completo de 16 compases usando todas las tecnicas de transformacion.' }
    ],
    resources: [
      { type: 'documentary', title: 'J Dilla: Still Shining', url: 'https://www.youtube.com/results?search_query=j+dilla+documentary', description: 'Documentales sobre J Dilla' }
    ]
  },

  // ==================== NIVEL KING (3 lecciones) ====================
  {
    id: 'production-mastering',
    title: 'Mastering Fundamentals',
    description: 'El proceso final que prepara tu musica para el mundo.',
    duration: '50 min',
    xpReward: 120,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['production-mixing-pro'],
    estimatedPracticeTime: '1 mes',
    content: [
      { type: 'heading', content: 'Que es Mastering?' },
      { type: 'text', content: 'El mastering es el paso final antes de la distribucion. Su objetivo es asegurar que tu musica suene bien en TODOS los sistemas (desde AirPods hasta club systems) y tenga un volumen competitivo con otras canciones del genero.' },
      { type: 'warning', content: 'IMPORTANTE: El mastering NO arregla una mala mezcla. Si tu mezcla tiene problemas, el mastering solo los amplificara.' },
      { type: 'heading', content: 'Cadena de Mastering Tipica' },
      { type: 'practice_routine', content: 'Orden de plugins', routineItems: [
        { step: 'EQ correctivo - Ajustes sutiles de balance', duration: '', notes: 'Maximo +/- 2dB' },
        { step: 'Compresion glue - Une todos los elementos', duration: '', notes: 'Ratio bajo, 1-3dB reduccion' },
        { step: 'Saturacion/Exciter - Anade brillo y calor', duration: '', notes: 'Muy sutil' },
        { step: 'Limiter - Maximiza volumen sin clipear', duration: '', notes: '-1dB true peak para streaming' }
      ]},
      { type: 'heading', content: 'LUFS: El Nuevo Estandar' },
      { type: 'text', content: 'Spotify normaliza a -14 LUFS, Apple Music a -16 LUFS. Si tu master es mas fuerte, lo bajaran. Si es mas suave, lo pueden subir. Apunta a -14 LUFS integrado para streaming, -9 a -11 LUFS para club.' },
      { type: 'tip', content: 'No compitas en la "loudness war". Un master dinamico a -14 LUFS sonara mejor que uno aplastado a -6 LUFS despues de la normalizacion.' }
    ],
    resources: [
      { type: 'tool', title: 'Youlean Loudness Meter', url: 'https://youlean.co/youlean-loudness-meter/', description: 'Medidor de LUFS gratuito' }
    ]
  },
  {
    id: 'production-workflow',
    title: 'Optimizacion de Workflow',
    description: 'Como producir mas rapido sin sacrificar calidad.',
    duration: '40 min',
    xpReward: 100,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['production-mastering'],
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'La Velocidad Importa' },
      { type: 'text', content: 'Los productores mas exitosos pueden crear beats de calidad en horas, no dias. Esto no significa que trabajen descuidadamente - significa que han optimizado su proceso hasta el punto donde la tecnica es automatica.' },
      { type: 'heading', content: 'Templates' },
      { type: 'text', content: 'Crea un proyecto template con tu cadena de mezcla ya configurada. Cuando abras un proyecto nuevo, tus buses de drums, tu procesamiento de bajo, y tu estructura de efectos ya estan listos.' },
      { type: 'heading', content: 'Organizacion de Samples' },
      { type: 'list', content: 'Sistema de carpetas recomendado:', items: [
        'Drums > Kicks / Snares / Hats / Percs',
        'Melodics > Keys / Pads / Leads / Bass',
        'Vocals > Chops / One-shots / FX',
        'FX > Risers / Impacts / Transitions',
        'Favorites > Tus sonidos go-to para acceso rapido'
      ]},
      { type: 'heading', content: 'Atajos de Teclado' },
      { type: 'text', content: 'Aprende los atajos de tu DAW hasta que sean instintivos. Cada segundo que pasas buscando un menu es un segundo que te saca del flujo creativo.' },
      { type: 'tip', content: 'Regla de las 2 horas: Si no tienes algo solido en 2 horas, guarda y empieza otro beat. Forzar la creatividad raramente funciona.' }
    ],
    resources: [
      { type: 'video', title: 'Producer Workflow Tips', url: 'https://www.youtube.com/results?search_query=producer+workflow+optimization', description: 'Consejos de workflow' }
    ]
  },
  {
    id: 'production-sonido-unico',
    title: 'Desarrollando Tu Sonido Unico',
    description: 'El camino hacia una identidad sonora reconocible.',
    duration: '45 min',
    xpReward: 150,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['production-workflow'],
    estimatedPracticeTime: 'Continuo',
    content: [
      { type: 'heading', content: 'De Productor a Artista' },
      { type: 'text', content: 'Cualquiera puede aprender tecnica. Lo que separa a los grandes productores es tener un SONIDO - una huella sonora tan distintiva que los oyentes reconocen tu trabajo en segundos.' },
      { type: 'heading', content: 'Elementos de una Firma Sonora' },
      { type: 'list', content: 'Que hace reconocible a un productor:', items: [
        'Seleccion de sonidos - Los drums especificos que usas',
        'Patrones ritmicos - Tu forma de programar drums',
        'Armonia - Las progresiones y escalas que gravitas',
        'Mezcla - Como balanceas los elementos',
        'Tags - Tu firma de audio (opcional pero efectivo)'
      ]},
      { type: 'heading', content: 'El Proceso de Encontrarte' },
      { type: 'text', content: 'Tu sonido emerge naturalmente de tus influencias, limitaciones, y obsesiones. No puedes forzarlo. Pero puedes acelerarlo siendo MUY consciente de que decisiones tomas y por que.' },
      { type: 'quote', content: '"No intentes ser diferente. Intenta ser TU. La diferencia viene sola." - Pharrell Williams' },
      { type: 'heading', content: 'Ejercicio Final' },
      { type: 'exercise', content: 'EJERCICIO: Produce 10 beats seguidos usando las MISMAS limitaciones (mismos 5 sonidos de drum, misma escala, mismo tempo). Al final, analiza: Que patrones emergieron? Esos patrones son el inicio de TU sonido.' }
    ],
    resources: [
      { type: 'documentary', title: 'The Defiant Ones', url: 'https://www.hbo.com/the-defiant-ones', description: 'Documental sobre Dr. Dre y Jimmy Iovine' }
    ]
  }
]

// ==================== QUIZ QUESTIONS ====================
export const PRODUCTION_QUIZ: QuizQuestion[] = [
  {
    id: 'prod-q1',
    question: 'Que significa DAW?',
    options: [
      'Digital Audio Workstation',
      'Dynamic Audio Waveform',
      'Direct Audio Writer',
      'Digital Amplifier Workspace'
    ],
    correctIndex: 0,
    explanation: 'DAW significa Digital Audio Workstation - el software donde produces musica.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'prod-q2',
    question: 'Cual es la configuracion minima recomendada para grabar audio?',
    options: [
      '44.1 kHz / 16-bit',
      '44.1 kHz / 24-bit',
      '22 kHz / 8-bit',
      '96 kHz / 32-bit'
    ],
    correctIndex: 1,
    explanation: '44.1 kHz / 24-bit es el estandar minimo para produccion profesional.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'prod-q3',
    question: 'En el patron boom bap clasico, donde se coloca el snare?',
    options: [
      'Tiempos 1 y 3',
      'Tiempos 2 y 4',
      'Cada tiempo',
      'Solo en el tiempo 1'
    ],
    correctIndex: 1,
    explanation: 'El snare en tiempos 2 y 4 crea el "backbeat" caracteristico del Hip Hop.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'prod-q4',
    question: 'Que tecnica de sampling implica cortar un fragmento en pedazos y reorganizarlos?',
    options: [
      'Loop',
      'Flip',
      'Chop',
      'Layer'
    ],
    correctIndex: 2,
    explanation: 'Chopping es cortar el sample en piezas y rearreglarlas en un nuevo patron.',
    difficulty: 'intermediate',
    level: 'Writer'
  },
  {
    id: 'prod-q5',
    question: 'Que es el "glide" en un 808?',
    options: [
      'El click inicial',
      'El deslizamiento entre notas',
      'La cola sostenida',
      'La saturacion'
    ],
    correctIndex: 1,
    explanation: 'El glide (o portamento) es el deslizamiento suave entre dos notas.',
    difficulty: 'intermediate',
    level: 'Writer'
  },
  {
    id: 'prod-q6',
    question: 'Cual escala usa SOLO 5 notas y es imposible que suene mal?',
    options: [
      'Escala Mayor',
      'Escala Menor Natural',
      'Escala Pentatonica',
      'Escala Cromatica'
    ],
    correctIndex: 2,
    explanation: 'La pentatonica tiene 5 notas que siempre suenan bien juntas.',
    difficulty: 'intermediate',
    level: 'Writer'
  },
  {
    id: 'prod-q7',
    question: 'Que tipo de sintesis es la mas comun, donde filtras frecuencias de un sonido rico?',
    options: [
      'FM',
      'Wavetable',
      'Granular',
      'Sustractiva'
    ],
    correctIndex: 3,
    explanation: 'La sintesis sustractiva comienza con un sonido rico y filtra frecuencias.',
    difficulty: 'advanced',
    level: 'Writer'
  },
  {
    id: 'prod-q8',
    question: 'Cual es el objetivo del sidechain compression en Hip Hop?',
    options: [
      'Hacer el bajo mas fuerte',
      'Que un elemento "se agache" cuando otro suena',
      'Anadir reverb',
      'Eliminar frecuencias bajas'
    ],
    correctIndex: 1,
    explanation: 'El sidechain hace que elementos como el bajo se compriman cuando el kick suena, creando espacio.',
    difficulty: 'advanced',
    level: 'Writer'
  },
  {
    id: 'prod-q9',
    question: 'Que productor es famoso por colocar samples "fuera del grid" para un groove imperfecto?',
    options: [
      'Dr. Dre',
      'Metro Boomin',
      'J Dilla',
      'Timbaland'
    ],
    correctIndex: 2,
    explanation: 'J Dilla era conocido por su timing imperfecto pero increiblemente groovy.',
    difficulty: 'advanced',
    level: 'King'
  },
  {
    id: 'prod-q10',
    question: 'A cuantos LUFS normaliza Spotify la musica?',
    options: [
      '-6 LUFS',
      '-14 LUFS',
      '-20 LUFS',
      '-3 LUFS'
    ],
    correctIndex: 1,
    explanation: 'Spotify normaliza a -14 LUFS integrado para balancear el volumen entre canciones.',
    difficulty: 'expert',
    level: 'Legend'
  }
]

// Helper functions
export function getProductionLessonById(id: string): Lesson | undefined {
  return PRODUCTION_LESSONS.find(lesson => lesson.id === id)
}

export function getProductionLessonsByLevel(level: string): Lesson[] {
  return PRODUCTION_LESSONS.filter(lesson => lesson.level === level)
}

export function getProductionQuizByLevel(level: string): QuizQuestion[] {
  return PRODUCTION_QUIZ.filter(q => q.level === level)
}
