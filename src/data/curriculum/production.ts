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
      { type: 'heading', content: 'Arquitectura del DAW Profesional' },
      { type: 'video_embed', content: 'Anatomía del DAW: FL Studio y Ableton Live Essentials', videoId: 'pDIsEZsalAo' },
      { type: 'text', content: 'El DAW (Digital Audio Workstation) es el núcleo de mando de la producción. Más allá de un secuenciador, es un ecosistema de procesamiento en tiempo real. Para el Hip Hop, la elección del DAW suele basarse en el flujo de trabajo: FL Studio destaca por su Step Sequencer y Piano Roll intuitivo, mientras que Ableton Live es el estándar para manipulación avanzada de audio y performance.' },
      { type: 'list', content: 'Ecosistemas DAW Destacados:', items: [
        'FL Studio: El estándar de la industria para Trap y Hip Hop melódico. Motor de MIDI imbatible.',
        'Ableton Live: Preferido para sampling extremo, warping y diseño de sonido complejo.',
        'Logic Pro X: La suite completa para usuarios de macOS, excelente motor de mezcla.',
        'Pro Tools: El estándar tradicional para grabación vocal y mezcla final en estudios de élite.'
      ]},
      { type: 'heading', content: 'Componentes Críticos de la Interfaz' },
      { type: 'text', content: 'Todo DAW profesional se divide en cuatro áreas funcionales: El Browser (gestión de activos), el Secuenciador/Playlist (línea temporal), el Mixer (procesamiento de señal) y el Editor de MIDI (Piano Roll).' },
      { type: 'tip', content: 'Ley de la Herramienta: El DAW no hace la música, pero un mal conocimiento del software interrumpe el estado de "flow". Elige uno y domina sus atajos de teclado (Shortcuts) antes de saltar al siguiente.' },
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
      { type: 'heading', content: 'Física del Audio Digital' },
      { type: 'video_embed', content: 'Ingeniería de Audio: Sample Rate, Bit Depth y Teorema de Nyquist', videoId: 'zC5KFnSUPNo' },
      { type: 'text', content: 'El audio digital es una representación matemática de ondas analógicas. Capturarlo requiere precisión en dos ejes: Tiempo (Sample Rate) y Amplitud (Bit Depth). Entender estos conceptos es crítico para evitar el aliasing y garantizar el rango dinámico necesario para una mezcla profesional.' },
      { type: 'comparison', content: 'Estándares de la Industria', tableData: {
        header: ['Configuración', 'Sample Rate', 'Bit Depth', 'Headroom Teórico'],
        rows: [
          ['CD / Streaming', '44.1 kHz', '16-bit', '96 dB'],
          ['Studio Standard', '48 kHz', '24-bit', '144 dB'],
          ['High Resolution', '96 kHz', '32-bit Float', 'Headroom Virtual Infinito']
        ]
      }},
      { type: 'heading', content: 'El Teorema de Nyquist' },
      { type: 'text', content: 'La frecuencia de muestreo debe ser al menos el doble de la frecuencia más alta que queremos capturar. Como el oído humano escucha hasta los 20 kHz, un Sample Rate de 44.1 kHz es técnicamente suficiente para cubrir todo el espectro.' },
      { type: 'warning', content: 'GAUGE DE CALIDAD: Trabaja siempre a 24-bit. El bit depth de 16-bit es el estándar de exportación final, pero durante la producción necesitas los 144 dB de rango dinámico de los 24-bit para tener margen de maniobra (Headroom) sin distorsión digital.' },
    ],
    resources: [
      { type: 'video', title: 'Digital Audio Fundamentals - Sample Rate, Bit Depth and Frequency', url: 'https://www.youtube.com/watch?v=zC5KFnSUPNo', description: 'Fundamentos del audio digital: frecuencia de muestreo, profundidad de bits y Hz' },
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
      { type: 'heading', content: 'Ingeniería del Ritmo: El Primer Beat' },
      { type: 'video_embed', content: 'Construcción de Ritmos: Boom Bap y Trap Foundations', videoId: 'N5_eFmUdh1o' },
      { type: 'text', content: 'En el Hip Hop, la batería (Drums) no es un acompañamiento, es el motor percusivo dominante. La arquitectura de un beat profesional se basa en la relación entre el Kick (presión subsónica), el Snare (impacto de medios) y el Hi-Hat (fluidez de agudos).' },
      { type: 'heading', content: 'La Cuadrícula de 4/4 y el Backbeat' },
      { type: 'text', content: 'Casi todo el Hip Hop se compone en compás de 4/4. El "Backbeat" (el golpe en los tiempos 2 y 4) es lo que incita al movimiento de cuello. Un ritmo equilibrado alterna la tensión del Kick con la resolución del Snare.' },
      { type: 'practice_routine', content: 'Protocolo de Primer Beat', routineItems: [
        { step: 'Cargar 16th Note Hi-Hats', duration: '5 min', notes: 'Establece el pulso constante.' },
        { step: 'Posicionar Snare en tiempos 2 y 4', duration: '5 min', notes: 'Asegura el esqueleto rítmico.' },
        { step: 'Dibujar Kick en 1 y variaciones del 3', duration: '10 min', notes: 'Define el groove de la canción.' },
        { step: 'Ajustar Velocity (dinámicas)', duration: '10 min', notes: 'Humaniza los golpes para evitar el sonido robótico.' }
      ]},
      { type: 'tip', content: 'SECRETO DEL GROOVE: Desactiva el "Snap to Grid" ligeramente. Un hi-hat que llega 5ms tarde genera un feeling de "relax" (Atrás del beat), mientras que uno que llega 5ms antes genera urgencia (Adelante del beat).' },
    ],
    resources: [
      { type: 'video', title: 'How to Make Your First Hip Hop Beat - Beginner Tutorial', url: 'https://www.youtube.com/watch?v=N5_eFmUdh1o', description: 'Tutorial paso a paso para crear tu primer beat de hip hop desde cero' },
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
      { type: 'heading', content: 'Recontextualización: El Arte del Sampling' },
      { type: 'video_embed', content: 'Masterclass de Sampling: De la Excavación al Chop', videoId: '9_mmTgYEWy0' },
      { type: 'text', content: 'El sampling no es copia, es alquimia sonora. Consiste en tomar fragmentos de registros históricos (vinilo, grabaciones antiguas) y recontextualizarlos mediante procesos de re-afinación (Pitch shifting) y re-fragmentación (Chopping).' },
      { type: 'heading', content: 'Metodologías de Manipulación' },
      { type: 'list', content: 'Técnicas de Élite:', items: [
        'Flip: Reestructurar el orden de los fragmentos en un nuevo patrón rítmico.',
        'Filtering: Aplicar Low-pass o High-pass para crear el "efecto radio" o limpiar el bajo del sample.',
        'Pitch Shifting: Cambiar la tonalidad para adaptarlo a tu proyecto o crear texturas sobrenaturales.',
        'Warping: Ajustar el tempo de una grabación sin cambiar su tono original.'
      ]},
      { type: 'warning', content: 'AVISO LEGAL: El clearance de samples es obligatorio para lanzamientos comerciales. Si no tienes permiso, considera usar librerías royalty-free (Splice, Tracklib) o recurrir a la técnica del "Replay" (re-grabar la melodía con tus propios instrumentos).' },
    ],
    resources: [
      { type: 'video', title: 'Sampling Basics - How to Sample in Hip Hop Production', url: 'https://www.youtube.com/watch?v=9_mmTgYEWy0', description: 'Introducción al sampling: cómo seleccionar, cortar y usar samples en hip hop' },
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
      { type: 'heading', content: 'Diseño Percursivo Profesional' },
      { type: 'video_embed', content: 'Drum Layering Avanzado: Textura, Pegada y Dinámicas', videoId: '4t69Vr71ZOc' },
      { type: 'text', content: 'Un beat que suena "profesional" se distingue por la densidad de sus baterías. El secreto no es un solo sonido perfecto, sino el Layering (apilamiento) de múltiples fuentes para cubrir todo el espectro de frecuencias.' },
      { type: 'heading', content: 'Física del Layering de Kick' },
      { type: 'comparison', content: 'La Anatomía del Kick Híbrido', tableData: {
        header: ['Capa', 'Rango Frecuencia', 'Función Técnica'],
        rows: [
          ['Sub', '30 - 60 Hz', 'Sostén físico, lo que se siente en el pecho.'],
          ['Body / Thump', '60 - 150 Hz', 'La pegada fundamental del bombo.'],
          ['Click / Transient', '1 kHz - 5 kHz', 'Define el ataque y permite que el bombo "corte" en móviles.'],
          ['Texture / Room', 'Varios', 'Añade realismo y aire al golpe.' ]
        ]
      }},
      { type: 'tip', content: 'PROBLEMA DE FASE: Al apilar dos bombos, asegúrate de que sus ondas estén en fase. Si una sube mientras la otra baja, se cancelarán y perderás potencia. Invierte la polaridad para comprobar cuál suena más grueso.' },
    ],
    resources: [
      { type: 'video', title: 'Hip Hop Drum Layering Tutorial - Stack Drums Like A Pro', url: 'https://www.youtube.com/watch?v=4t69Vr71ZOc', description: 'Layering de kick, snare y hi-hat: cómo apilar y procesar drums profesionalmente' }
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
      { type: 'heading', content: 'Teoría Musical Aplicada al Beatmaking' },
      { type: 'video_embed', content: 'Melodías y Armonía: El Mapa de Notas del Hip Hop', videoId: 'rqZQzlvTsPw' },
      { type: 'text', content: 'No necesitas ser un concertista, pero entender la teoría de intervalos y escalas te permitirá construir melodías que "resuelvan" correctamente. El Hip Hop moderno se basa mayoritariamente en modos menores para evocar tensión y melancolía.' },
      { type: 'heading', content: 'Escalas de Oro del Productor' },
      { type: 'list', content: 'Las 3 Estructuras Esenciales:', items: [
        'Menor Natural: La base del 90% del Trap y Drill. Tensión constante.',
        'Pentatónica Menor: 5 notas que garantizan armonía. Ideal para solos y hooks.',
        'Menor Armónica: Añade el 7º grado elevado para ese sonido "oscuro/clásico" del estilo Wu-Tang o Scott Storch.'
      ]},
      { type: 'tip', content: 'HACK DE COMPOSICIÓN: Si te sientes bloqueado, usa una progresión i-VI-III-VII en una escala menor. Es la progresión más exitosa de la historia del rap moderno.' },
    ],
    resources: [
      { type: 'video', title: 'Hip Hop Melodies and Harmony - Music Theory for Producers', url: 'https://www.youtube.com/watch?v=rqZQzlvTsPw', description: 'Teoría musical aplicada al hip hop: melodías, armonía y progresiones de acordes' },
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
      { type: 'heading', content: 'La Ciencia del Grave: El 808' },
      { type: 'video_embed', content: 'Mezcla de Sub-Bajos: El Legado de la TR-808', videoId: 'ZGx11pdPJmM' },
      { type: 'text', content: 'El 808 no es un bombo, es un instrumento tonal. Dominarlo requiere equilibrio entre el golpe inicial (Click) y la cola sub-armónica (Body). Un 808 profesional debe sonar afinado con la melodía para evitar disonancias destructivas.' },
      { type: 'heading', content: 'Protocolo de Afinación del 808' },
      { type: 'list', content: 'Pasos Indispensables:', items: [
        '1. Identificar la tónica del sample (usualmente C o D).',
        '2. Ajustar el Root Note en el sampler del DAW.',
        '3. Programar siguiendo la progresión de bajos de la melodía.',
        '4. Aplicar Sidechain al Kick para evitar colisión de frecuencias.'
      ]},
      { type: 'tip', content: 'PARA MÓVILES: El oído humano no escucha frecuencias por debajo de 60Hz en altavoces de móvil. Añade saturación (armónicos) en el rango de los 150-300Hz para que el cerebro "crea" que está escuchando el subgrave.' },
    ],
    resources: [
      { type: 'video', title: '808 Bass Complete Guide - Roland TR-808 in Hip Hop Production', url: 'https://www.youtube.com/watch?v=ZGx11pdPJmM', description: 'Guía completa del 808: afinación, glide, programación en piano roll y técnicas de trap' }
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
      { type: 'heading', content: 'Arquitectura Sonora: Sound Design' },
      { type: 'video_embed', content: 'Síntesis para Beatmakers: Crea tus Propios Instrumentos', videoId: 'NJLIS2MkFe4' },
      { type: 'text', content: 'Depender de presets limita tu identidad sonora. El diseño de sonido te permite esculpir cada onda para que encaje perfectamente en tu mezcla. Entender el flujo de señal (Oscilador -> Filtro -> Amp) es la base de la síntesis sustractiva.' },
      { type: 'heading', content: 'La Envolvente ADSR' },
      { type: 'list', content: 'Control Temporal del Sonido:', items: [
        'Attack: ¿Qué tan rápido empieza el sonido? (Bajísimo para Kicks, alto para Pads).',
        'Decay: Tiempo que tarda en caer tras el pico inicial.',
        'Sustain: El nivel de volumen mientras mantienes pulsada la nota.',
        'Release: Cuánto tiempo "cola" deja el sonido al soltar la tecla.'
      ]},
      { type: 'tip', content: 'CREACIÓN DE 808: Empieza con una onda Senoidal (Sine Wave). Pon un Attack de 0. Pon un Decay medio-largo. Sustain al 0%. Añade un poco de saturación o distorsión. Acabas de crear un bajo industrial desde cero.' },
    ],
    resources: [
      { type: 'video', title: 'Sound Design for Hip Hop Producers - Synths and Synthesis', url: 'https://www.youtube.com/watch?v=NJLIS2MkFe4', description: 'Diseño de sonido para productores de hip hop: síntesis, samplers y efectos' },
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
      { type: 'heading', content: 'Arquitectura de Canción: El Arreglo' },
      { type: 'video_embed', content: 'De un Loop a un Master: Estructura y Arreglo Profesional', videoId: '96vqCBFV2E0' },
      { type: 'text', content: 'El mayor obstáculo del productor es el "Loop de 8 compases". El arreglo es el arte de la sustracción y la adición para crear una narrativa musical que soporte la voz del MC.' },
      { type: 'comparison', content: 'Planimetría del Beat Estándar', tableData: {
        header: ['Sección', 'Compases', 'Objetivo Dinámico'],
        rows: [
          ['Intro', '4 - 8', 'Familiarización con el mood y la atmósfera.'],
          ['Hook (Coro)', '8', 'Punto de máxima energía y recordación.'],
          ['Verso', '16', 'Espacio técnico para el despliegue del MC.'],
          ['Bridge (Puente)', '4 - 8', 'Contraste melódico para evitar fatiga auditiva.'],
          ['Outro', '4 - 8', 'Resolución y salida atmosférica.' ]
        ]
      }},
      { type: 'tip', content: 'REGLA DE LOS 8 COMPASES: Cada 8 compases debe ocurrir un cambio. Puede ser la retirada de un hi-hat, la adición de una textura o un cambio en la velocidad. Si nada cambia, el oyente se desconecta.' },
    ],
    resources: [
      { type: 'video', title: 'How To Arrange a Hip Hop Beat From Loop To Full Song', url: 'https://www.youtube.com/watch?v=96vqCBFV2E0', description: 'Arreglo completo: intro, verso, hook, bridge y técnicas de variación' }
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
      { type: 'heading', content: 'Fundamentos de la Mezcla Profesional' },
      { type: 'video_embed', content: 'Mezcla de Hip Hop: Balance, EQ y Rango Dinámico', videoId: '3Gmex_4hreQ' },
      { type: 'text', content: 'La mezcla no es añadir efectos; es esculpir espacio. El objetivo es que cada instrumento tenga su propio territorio frecuencial y dinámico. En el Hip Hop, la jerarquía es clara: Bombo, Caja y Voz dominan el plano frontal.' },
      { type: 'heading', content: 'Los 3 Ejes de la Mezcla' },
      { type: 'list', content: 'Mapa Tridimensional:', items: [
        'Eje X (Panorama): Ubicación izquierda-derecha. Deja el centro para Kick, Snare, Bajo y Voz Lead.',
        'Eje Y (Frecuencias): Altura. EQ para separar el bajo del bombo.',
        'Eje Z (Profundidad): Cercanía-lejanía. Controlada por Reverb, Delay y volumen relativo.'
      ]},
      { type: 'tip', content: 'GAUGE DE MEZCLA: Empieza mezclando solo con volúmenes (Leveling). Si no suena bien solo ajustando los faders, los plugins no lo arreglarán. Una buena mezcla comienza con un buen balance de niveles inicial.' },
    ],
    resources: [
      { type: 'video', title: 'Hip Hop Mixing Basics for Beginners - EQ, Compression and Levels', url: 'https://www.youtube.com/watch?v=3Gmex_4hreQ', description: 'Introducción al mixing: EQ, compresión, niveles y espacialidad en hip hop' },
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
      { type: 'diagram', content: 'Cómo grabar voces en FL Studio desde casa: tutorial de grabación vocal', imageUrl: 'https://img.youtube.com/vi/2WR-6Z9hf2s/maxresdefault.jpg' },
      { type: 'text', content: 'En Hip Hop, la voz del MC es lo mas importante. Tu trabajo como productor es crear espacio para la voz y asegurarte de que se escuche clara y potente en todo momento.' },
      { type: 'video_embed', content: 'Cómo grabar voces en FL Studio desde casa: tutorial de grabación vocal', videoId: '2WR-6Z9hf2s' },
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
      { type: 'video', title: 'Hip Hop Vocal Recording and Processing Tutorial', url: 'https://www.youtube.com/watch?v=2WR-6Z9hf2s', description: 'Cadena de grabación de voces: EQ, compresión, de-esser y técnica de dobles' }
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
      { type: 'diagram', content: 'Los mejores samples de Hip Hop de todos los tiempos', imageUrl: 'https://img.youtube.com/vi/smd-JKFLKxc/maxresdefault.jpg' },
      { type: 'video_embed', content: 'Los mejores samples de Hip Hop de todos los tiempos', videoId: 'smd-JKFLKxc' },
      { type: 'heading', content: 'Cronología de la Alquimia Sonora' },
      { type: 'timeline', content: 'Evolución de la Tecnología de Producción', timelineEvents: [
        { year: 1973, event: 'Block Parties de Kool Herc: Nacimiento del Loop de Breakbeat.' },
        { year: 1983, event: 'Run-DMC & Jam Master Jay: El minimalismo de la Roland TR-808 domina el sonido.' },
        { year: 1988, event: 'Emu SP-1200: La era dorada del sampling (12-bit, 26.04 kHz) comienza.' },
        { year: 1992, event: 'Dr. Dre / G-Funk: El sintetizador Moog y la instrumentación en vivo elevan la fidelidad.' },
        { year: 2003, event: 'J Dilla / The Soulquarians: Deconstrucción rítmica y el fin de la cuantización.' },
        { year: 2012, event: 'Trap Era / DAW Domination: Metro Boomin y Lex Luger definen el sonido del 808 distorsionado.' },
        { year: 2024, event: 'Neural Production: IA para Stem Separation y diseño de sonido regenerativo.' }
      ]},
      { type: 'heading', content: 'Productores — Arquetipos para Estudiar' },
      { type: 'list', content: 'Maestros del Oficio:', items: [
        'Marley Marl: El primer alquimista en chopear drums en la SP-1200.',
        'DJ Premier: La perfección del Scratch como textura rítmica y el Chop melódico.',
        'J Dilla: La humanización radical del ordenador y la técnica del "lazy feel".',
        'Timbaland: La polirritmia experimental y el uso de fuentes no convencionales.',
        'Kanye West: El maestro del "Soul Chop" y la orquestación emocional.',
        'Metro Boomin: La ingeniería del grave y la atmósfera cinematográfica del Trap.'
      ]},
      { type: 'tip', content: 'HISTORIA VIVA: No escuches el Hip Hop como entretenimiento. Escúchalo como un ingeniero: identifica la máquina (MPC vs DAW), detecta el sample original y analiza la técnica de mezcla de cada era.' },
    ],
    resources: [
      { type: 'video', title: 'The History of Hip Hop Production - From Sampling to Trap', url: 'https://www.youtube.com/watch?v=smd-JKFLKxc', description: 'Historia de la producción de hip hop desde el sampling hasta el trap moderno' },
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
      { type: 'heading', content: 'Técnicas de Ingeniería de Élite' },
      { type: 'video_embed', content: 'Dinámicas Avanzadas: Sidechain y Compresión Paralela', videoId: 'jgcORvsOepY' },
      { type: 'text', content: 'La mezcla profesional en Hip Hop se decide en la gestión del Rango Dinámico. No basta con subir volúmenes; se trata de controlar la energía para que el beat golpee con fuerza sin perder definición ni "ensuciar" el espectro.' },
      { type: 'heading', content: 'Sidechain: El Vacío Controlado' },
      { type: 'text', content: 'El sidechain es la técnica de usar el Kick como detonante (Trigger) para atenuar momentáneamente el Bajo u otros instrumentos. Esto garantiza que el impacto inicial (Transient) del bombo nunca colisione con el sostenido del bajo.' },
      { type: 'formula', content: 'Configuración Sidechain Profesional', formula: 'ATTACK: 0 ms (Inmediato). RELEASE: 10-30 ms (Sincronizado con la duración del kick). THRESHOLD: Ajustar hasta que ocurra un "ducking" de 3-6 dB en el bajo. RESULTADO: El kick tiene espacio libre para respirar y el bajo rellena el espacio inmediatamente después.' },
      { type: 'heading', content: 'Compresión Paralela (New York Style)' },
      { type: 'text', content: 'Consiste en mezclar una señal "seca" (Dry) con una copia extremadamente comprimida (Wet). Esto añade densidad y sustain a los drums sin destruir el ataque natural de los transitorios originales.' },
      { type: 'tip', content: 'LA REGLA DEL DROP: Automatiza un High-Pass Filter (Corte de graves) en el bus maestro justo antes del Drop (estribillo). Al quitar el bajo durante 1 compás y devolverlo de golpe, el impacto psicoacústico se duplica. El cerebro percibe el bajo como "más grande" por contraste.' },
    ],
    resources: [
      { type: 'video', title: 'Advanced Hip Hop Mixing - Sidechain, Parallel Compression and Automation', url: 'https://www.youtube.com/watch?v=jgcORvsOepY', description: 'Técnicas avanzadas de mezcla: NY Compression, sidechain creativo y automation por secciones' }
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
      { type: 'heading', content: 'El Ecosistema Profesional y Legal' },
      { type: 'video_embed', content: 'Protocolo de Colaboración: Del Estudio al Negocio', videoId: '2E59KEM1pqM' },
      { type: 'text', content: 'Ser productor no termina al exportar el archivo. El 50% del éxito profesional depende de tu capacidad para navegar acuerdos legales, gestionar derechos de autor y colaborar éticamente con artistas.' },
      { type: 'heading', content: 'Marco Legal del Beatmaking' },
      { type: 'comparison', content: 'Matriz de Licenciamiento de Beats', tableData: {
        header: ['Tipo de Licencia', 'Derechos Clave', 'Royalties (Publishing)', 'Ideal para...'],
        rows: [
          ['Lease (Alquiler)', 'Uso limitado (ej. 50k streams), no exclusivo.', 'Sueles retener el 50%', 'Artistas emergentes, presupuestos bajos.'],
          ['Exclusive (Exclusiva)', 'Venta total del derecho de uso. Nadie más puede comprarlo.', '50% para ti, 50% para el MC', 'Lanzamientos comerciales serios.'],
          ['Buyout (Cesión Total)', 'Renuncias a toda propiedad y autoría.', '0%', 'Música para publicidad o "Ghost producing".'],
          ['Collab Equity', 'Propiedad compartida desde el inicio.', 'Acuerdo mutuo', 'Trabajo en equipo de largo plazo.' ]
        ]
      }},
      { type: 'warning', content: 'GAUGE LEGAL: Nunca envíes un beat sin tags a un artista con el que no tengas un contrato firmado. Los acuerdos verbales no tienen validez en la resolución de disputas de Derechos de Autor (Copyright). Usa herramientas como BeatStars para automatizar contratos.' },
      { type: 'tip', content: 'ESTÉTICA DE ESTUDIO: Tu rol como productor es ser el psicólogo del MC. Crea una atmósfera que favorezca su confort: iluminación adecuada, temperatura controlada y un workflow invisible que nunca DETENGA el proceso creativo.' },
    ],
    resources: [
      { type: 'video', title: 'Music Collaboration Tips - Producer and Rapper Working Together', url: 'https://www.youtube.com/watch?v=2E59KEM1pqM', description: 'Cómo colaborar efectivamente entre productor y MC en proyectos musicales' },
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
      { type: 'heading', content: 'Manipulación Avanzada: Del Loop a la Textura' },
      { type: 'video_embed', content: 'Maestría en Sampling: Filtros, Granular y Reversa', videoId: 'jXYw7TpwBw0' },
      { type: 'text', content: 'El sampling creativo separa a los "looperos" de los productores con firma. Consiste en destruir la estructura original de un sonido para reconstruirla bajo un nuevo contexto emocional y armónico.' },
      { type: 'list', content: 'Herramientas de Transformación Profesional:', items: [
        'Time-Stretching "Texture": Estirar el audio sin corregir artefactos para crear un sonido granulado y fantasmagórico.',
        'Frequency Shifting: Desplazar los parciales armónicos para crear sonidos metálicos e industriales.',
        'Resampling: Grabar el sample procesado y volverlo a procesar. Las capas de procesamiento añaden una "pátina" única.',
        'Parallel Reverb Sampling: Aplicar reverb al 100% y grabar solo la cola (Wet) para usarla como un pad melódico.'
      ]},
      { type: 'tip', content: 'TRUCO DE J DILLA: No busques el sample perfecto, busca el fragmento imperfecto. Un acorde con un pequeño error de afinación o un residuo de vinilo suele tener más "alma" que una grabación digital limpia.' },
      { type: 'exercise', content: 'EJERCICIO: Toma un sample de una sola nota sostenida. Úsalo como oscilador en un sampler y construye una progresión de acordes completa usando solo ese fragmento. Documenta cómo cambió el timbre comparado con un sintetizador tradicional.' }
    ],
    resources: [
      { type: 'video', title: 'Advanced Sample Flipping Techniques - Creative Sampling Tutorial', url: 'https://www.youtube.com/watch?v=jXYw7TpwBw0', description: 'Técnicas avanzadas de creative sampling: flip de samples y transformación creativa' },
      { type: 'documentary', title: 'J Dilla: Still Shining', url: 'https://www.youtube.com/watch?v=2jhxIY3WNw0', description: 'Documental sobre la vida y el legado creativo de J Dilla, con testimonios de Pete Rock, Common, ?uestlove y otros colaboradores' }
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
      { type: 'heading', content: 'Mastering: El Final Path' },
      { type: 'video_embed', content: 'Ingeniería de Mastering: Estándares de Volumen y Dinámica', videoId: '3gu4tGDrY9w' },
      { type: 'text', content: 'El mastering no es "hacerlo sonar fuerte". Es la optimización técnica final para garantizar que la obra se traduzca correctamente en todos los sistemas de reproducción, desde auriculares de móvil hasta sistemas de club de 100,000 watts.' },
      { type: 'heading', content: 'La Guerra de los LUFS' },
      { type: 'comparison', content: 'Estándares de Normalización Digital', tableData: {
        header: ['Plataforma', 'Objetivo de Volumen (LUFS-I)', 'True Peak Máximo'],
        rows: [
          ['Spotify / Tidal', '-14.0 LUFS', '-1.0 dBTP'],
          ['Apple Music', '-16.0 LUFS', '-1.0 dBTP'],
          ['YouTube Music', '-13.0 a -14.0 LUFS', '-1.0 dBTP'],
          ['Club / DJ Use', '-9.0 a -7.0 LUFS', '-0.1 dBTP' ]
        ]
      }},
      { type: 'warning', content: 'PELIGRO DE NORMALIZACIÓN: Si envías un máster a -8 LUFS a Spotify, su algoritmo lo bajará 6 dB, pero si la dinámica ya está destruida por el limitador, tu canción sonará más débil y opaca que una masterizada a -14 LUFS con el mismo volumen final. Mezcla con aire.' },
      { type: 'practice_routine', content: 'Protocolo de Cadena de Mastering', routineItems: [
        { step: 'EQ Correctivo Mid/Side', duration: '', notes: 'Limpia resonancias en el centro y gestiona el ancho estéreo.' },
        { step: 'Compresor de Bus "Glue"', duration: '', notes: 'Ratio 1.5:1, Threshold bajo. Solo 1-2 dB de reducción para unir la mezcla.' },
        { step: 'Saturación de Clip Fijo (Soft Clipper)', duration: '', notes: 'Doma los picos más agresivos antes de llegar al limitador final.' },
        { step: 'Limitador "Brickwall"', duration: '', notes: 'Ajuste final para alcanzar el LUFS deseado sin distorsión audible.' }
      ]},
    ],
    resources: [
      { type: 'video', title: 'Music Mastering Tutorial for Beginners - Get Loud and Clear Mixes', url: 'https://www.youtube.com/watch?v=3gu4tGDrY9w', description: 'Tutorial de mastering: limiter, EQ y cómo sonar profesional' },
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
      { type: 'diagram', content: 'Trucos de mezcla y mastering en Ableton Live: workflow profesional', imageUrl: 'https://img.youtube.com/vi/jx2N1m0kUHE/maxresdefault.jpg' },
      { type: 'text', content: 'Los productores mas exitosos pueden crear beats de calidad en horas, no dias. Esto no significa que trabajen descuidadamente - significa que han optimizado su proceso hasta el punto donde la tecnica es automatica.' },
      { type: 'video_embed', content: 'Trucos de mezcla y mastering en Ableton Live: workflow profesional', videoId: 'jx2N1m0kUHE' },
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
      { type: 'video', title: 'Producer Workflow Optimization - Make Beats Faster and Smarter', url: 'https://www.youtube.com/watch?v=jx2N1m0kUHE', description: 'Cómo optimizar tu workflow: templates, organización de samples y rutinas creativas' }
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
      { type: 'diagram', content: 'Explora tu propio sonido: cómo encontrar y forjar tu estilo musical', imageUrl: 'https://img.youtube.com/vi/Okj5B_FPJP4/maxresdefault.jpg' },
      { type: 'text', content: 'Cualquiera puede aprender tecnica. Lo que separa a los grandes productores es tener un SONIDO - una huella sonora tan distintiva que los oyentes reconocen tu trabajo en segundos.' },
      { type: 'video_embed', content: 'Explora tu propio sonido: cómo encontrar y forjar tu estilo musical', videoId: 'Okj5B_FPJP4' },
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
      { type: 'video', title: 'Developing Your Unique Sound as a Music Producer', url: 'https://www.youtube.com/watch?v=Okj5B_FPJP4', description: 'Cómo desarrollar tu sonido propio y diferenciarte como productor musical' },
      { type: 'documentary', title: 'The Defiant Ones', url: 'https://www.hbo.com/the-defiant-ones', description: 'Documental sobre Dr. Dre y Jimmy Iovine' }
    ]
  },

  // ==================== LECCIONES AVANZADAS (del Tratado de Alquimia Sonora) ====================
  {
    id: 'production-chopping-avanzado',
    title: 'El Arte del Chopping y el Sampling Profundo',
    description: 'Domina la deconstrucción y recontextualización de samples: desde el SP-1200 hasta la stem separation con IA.',
    duration: '55 min',
    xpReward: 100,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['production-sampling-basics'],
    estimatedPracticeTime: '2-3 meses de práctica diaria',
    content: [
      { type: 'heading', content: 'El Chopping: Recontextualización Histórica' },
      { type: 'diagram', content: 'Chopping de samples y separación de stems en Logic Pro', imageUrl: 'https://img.youtube.com/vi/diARbwTYIYM/maxresdefault.jpg' },
      { type: 'text', content: 'El sampling no es copia — es recontextualización. El chopping consiste en cortar un disco de vinilo en fragmentos microscópicos (golpes de batería, acordes, ráfagas de trompeta) y reasignarlos a los pads de un sampler para tocar una melodía completamente nueva con sonidos viejos como materia prima.' },
      { type: 'video_embed', content: 'Chopping de samples y separación de stems en Logic Pro', videoId: 'diARbwTYIYM' },
      { type: 'comparison', content: 'Metodologías de chopping por herramienta', tableData: {
        header: ['Herramienta', 'Metodología', 'Ventaja', 'Limitación'],
        rows: [
          ['Ableton Live', 'Loop clip de 1 compás + desplazar punto de inicio dinámicamente', 'Flexibilidad y experimentación rápida', 'Menos intuitivo para trabajo en tiempo real'],
          ['Akai MPC Live II', 'Pantalla táctil + cortes de precisión de milisegundos en transitorios', 'Natural, inmediato, flujo similar al hardware original', 'Precio de entrada elevado'],
          ['FL Studio', 'Edison + Slicex para chopeo automático y manual', 'Integración con producción completa, atajos potentes', 'Curva de aprendizaje del ecosistema FL'],
          ['Hardware SP-1200 (vintage)', 'Solo 10 segundos de memoria. Grabar a 45rpm, reproducir a 33rpm para bajar tono', 'El aliasing y downsample crean la textura "golden era" auténtica', 'Muy limitado, raro y caro'],
        ]
      }},
      { type: 'heading', content: 'La Técnica del SP-1200 y el Sonido "Golden Era"' },
      { type: 'text', content: 'Los productores de los 80s grababan samples a 45rpm para que ocuparan menos memoria. Al reproducirlos a velocidad normal, el tono bajaba dramáticamente. La reducción de frecuencia de muestreo introducía aliasing y textura granulada — la firma sónica del hip hop clásico que ahora se emula con plugins de saturación lo-fi.' },
      { type: 'glossary', content: 'Técnicas avanzadas de sampling', glossaryTerms: [
        { term: 'Chopping por regiones', definition: 'Divide el loop matemáticamente en fracciones iguales sin respetar los golpes musicales. Inyecta aleatoriedad que descubre poliritmias ocultas en el material original.' },
        { term: 'Stem Separation (IA)', definition: 'Herramientas como LALAL.AI, Spleeter o iZotope RX desmezclan audio estéreo en componentes atómicos (voz, bajo, batería, melodía). Elimina la imposibilidad histórica de aislar un contrabajo de jazz enterrado en una mezcla compleja.' },
        { term: 'Layering de texturas', definition: 'Superponer la batería del vinilo (textura polvorienta) sobre one-shots digitales (energía moderna). El cerebro del oyente percibe ambas capas como un solo golpe con profundidad temporal.' },
        { term: 'Aliasing creativo', definition: 'La distorsión producida por downsamplear audio. La textura granulada del SP-1200 era "aliasing" accidental convertido en estética definitoria. Hoy se emula con plugins de lo-fi.' },
      ]},
      { type: 'practice_routine', content: 'Protocolo de entrenamiento de chopping', routineItems: [
        { step: 'Semana 1 - Record Digging', duration: '2 horas', notes: 'Busca 10 discos de soul/jazz de los 60-70s. Escúchalos identificando breaks de batería, acordes y melodías aislables.' },
        { step: 'Semana 2 - Chopping simple', duration: '1 hora diaria', notes: 'Toma un loop de 4 compases. Córtalo en 16 partes. Reasigna cada parte a un pad. Toca nueva melodía.' },
        { step: 'Semana 3 - Layering', duration: '1 hora diaria', notes: 'Combina tu loop choppeado con one-shots modernos de 808 y snare. Encuentra la mezcla correcta de textura y energía.' },
        { step: 'Semana 4 - Stem separation + chop', duration: '2 horas', notes: 'Usa iZotope RX o LALAL.AI para aislar componentes de una canción compleja. Samplea lo aislado.' },
      ]},
      { type: 'exercise', content: 'EJERCICIO CLÁSICO: Consigue "Impeach The President" de The Honeydrippers (1973). Este sample ha sido usado en más de 200 canciones de hip hop. Chopea el break de batería y construye un beat original. Documenta tus decisiones creativas.' }
    ],
    resources: [
      { type: 'video', title: 'Advanced Sample Chopping and Flipping - Hip Hop Production Tutorial', url: 'https://www.youtube.com/watch?v=diARbwTYIYM', description: 'Técnicas avanzadas de chopping: MPC workflow, pitching y recontextualización' },
      { type: 'document', title: 'WhoSampled.com', url: 'https://www.whosampled.com/', description: 'Base de datos completa de samples usados en hip hop' },
      { type: 'document', title: 'LALAL.AI - Stem Separation', url: 'https://www.lalal.ai/', description: 'Herramienta de separación de pistas con IA' },
    ]
  },

  {
    id: 'production-human-feel',
    title: 'Human Feel: J Dilla y la Micro-Rítmica',
    description: 'La técnica más copiada de la historia del beatmaking: cómo y por qué J Dilla rompió la cuantización para crear el groove más humano del hip hop.',
    duration: '50 min',
    xpReward: 100,
    level: 'King',
    category: 'teoria',
    prerequisites: ['production-chopping-avanzado'],
    estimatedPracticeTime: '3-6 meses para internalizar',
    content: [
      { type: 'heading', content: 'El Problema de la Cuantización Perfecta' },
      { type: 'diagram', content: 'Producción boom bap en MPC-1000: el groove y el feel humano', imageUrl: 'https://img.youtube.com/vi/d6r4CZeMRHs/maxresdefault.jpg' },
      { type: 'text', content: 'La cuantización automática encaja cada nota MIDI en una subdivisión matemáticamente perfecta. El resultado: ritmos esterilizados, sin emoción. Un metrónomo suena perfectamente cuantizado. Un ser humano jamás lo hace — y eso es lo que emociona.' },
      { type: 'video_embed', content: 'Producción boom bap en MPC-1000: el groove y el feel humano', videoId: 'd6r4CZeMRHs' },
      { type: 'quote', content: '"Las micro-desviaciones de Dilla no son errores de un ser humano torpe. Son elecciones compositivas altamente deliberadas facilitadas por la hiper-precisión del ordenador." — Análisis musicológico contemporáneo' },
      { type: 'comparison', content: 'Dónde Dilla desplazaba cada elemento', tableData: {
        header: ['Elemento', 'Dirección del desplazamiento', 'Efecto en el groove', 'Cantidad aproximada'],
        rows: [
          ['Charles pares', 'Ligeramente adelantados', 'Urgencia, empuje, sensación de "llegar antes"', '5-15ms antes del grid'],
          ['Charles impares', 'Ligeramente retrasados', 'Vaivén oscilante que imita la muñeca de un baterista', '10-20ms después'],
          ['Caja (snare)', 'Ligeramente antes del tiempo fuerte', 'Urgencia impulsiva, anticipa el downbeat', '5-10ms antes'],
          ['Bombo (kick)', 'Ligeramente retrasado', 'Pesadez hipnótica, "lazy feel", gravedad musical', '10-20ms después'],
          ['Melodías/samples', 'Variables, nunca cuantizadas', 'Sensación de improvisación y espontaneidad', 'Totalmente intuitivo'],
        ]
      }},
      { type: 'text', content: 'El resultado de estos desplazamientos opuestos: el bombo "arrastra" mientras la caja "empuja". Esta tensión rítmica interna es lo que hizo que músicos en vivo de talla mundial tuvieran que reevaluar cómo tocaban físicamente sus instrumentos para imitar la "programación defectuosa" de Dilla.' },
      { type: 'formula', content: 'Técnica de charles en dos pistas (MPC)', formula: 'PISTA 1: Charles en tiempos pares (2, 4, 6, 8...) - tocados sin cuantizar. PISTA 2: Charles en tiempos impares (1, 3, 5, 7...) - adelantar toda la pista 8-12 ms. RESULTADO: vaivén oscilante que replica la variación natural de muñeca humana.' },
      { type: 'tip', content: 'En el Akai MPC, el punto dulce del swing para lograr un ritmo atresillado es matemáticamente el 66%. Pero el swing de Dilla va más allá de ese algoritmo genérico.' },
      { type: 'practice_routine', content: 'Plan de 8 semanas para desarrollar Human Feel', routineItems: [
        { step: 'Semanas 1-2 - Escucha activa de Dilla', duration: '1 hora diaria', notes: 'Escucha "Donuts" (2006) con auriculares. Marca en papel cuándo el bombo suena "tarde" y cuándo la caja suena "temprana".' },
        { step: 'Semanas 3-4 - Programación sin cuantizar', duration: '1 hora diaria', notes: 'Crea un beat completo PROHIBIENDO el uso de cuantización automática. Todo grabado en tiempo real.' },
        { step: 'Semanas 5-6 - Nudge manual de elementos', duration: '1 hora diaria', notes: 'Toma un beat cuantizado perfectamente. Desplaza bombo +15ms hacia atrás, snare -5ms hacia adelante. Escucha el cambio.' },
        { step: 'Semanas 7-8 - Análisis comparativo', duration: '2 horas semana', notes: 'Crea 2 versiones del mismo beat: una cuantizada al 100%, una con Human Feel. Comparte ambas y recoge feedback.' },
      ]},
      { type: 'tip', content: 'Álbum de referencia obligatorio: "Donuts" de J Dilla (2006). Escúchalo completo sin otra actividad simultánea. Cada segundo es una lección de micro-rítmica.' },
      { type: 'exercise', content: 'EJERCICIO: Descarga un stem de batería perfectamente cuantizado. Abre el piano roll y manualmente desplaza: kick -15ms, snare +8ms, charles pares +12ms, charles impares -8ms. Compara la versión antes y después. ¿Cuál "respira" más?' }
    ],
    resources: [
      { type: 'video', title: 'J Dilla Groove Science - Human Feel and Micro-Rhythmic Analysis', url: 'https://www.youtube.com/watch?v=d6r4CZeMRHs', description: 'Análisis musicológico del timing de Dilla: desplazamientos micro-rítmicos y swing humanizado' },
    ]
  },

  {
    id: 'production-mezcla-frecuencias',
    title: 'Arquitectura de Frecuencias y Gain Staging',
    description: 'El pilar fundamental de la mezcla profesional: estructura de ganancia, ecualización de baterías y NY Compression.',
    duration: '60 min',
    xpReward: 100,
    level: 'King',
    category: 'practica',
    prerequisites: ['production-human-feel'],
    estimatedPracticeTime: 'Aplicar en cada proyecto desde hoy',
    content: [
      { type: 'heading', content: 'Gain Staging: El Fundamento Inviolable' },
      { type: 'diagram', content: 'Equilibrio frecuencial real en mezcla y mastering de Hip Hop', imageUrl: 'https://img.youtube.com/vi/gEt0JO_BEQw/maxresdefault.jpg' },
      { type: 'text', content: 'La Estructura de Ganancia controla los niveles de señal en TODAS las etapas: desde captura hasta canal maestro. Si la suma supera 0 dBFS, la señal se recorta irrecuperablemente: transitorios destruidos, distorsión inarmónica, artefactos digitales.' },
      { type: 'video_embed', content: 'Equilibrio frecuencial real en mezcla y mastering de Hip Hop', videoId: 'gEt0JO_BEQw' },
      { type: 'formula', content: 'Niveles profesionales de Gain Staging', formula: 'OBJETIVO: Canales individuales con picos de -12 a -6 dBFS. RMS orbitando 0 VU en vúmetro analógico. RESULTADO: Headroom amplio para procesar con plugins de hardware analógico en su sweet spot. Si el nivel base está corrupto, la mezcla sonará bidimensional y fatigante sin importar qué plugins uses.' },
      { type: 'comparison', content: 'Arquitectura espectral de la batería en hip hop urbano', tableData: {
        header: ['Componente', 'Región espectral', 'Diagnóstico y acción profesional'],
        rows: [
          ['Bombo', '40-60 Hz', 'Sub-armónica: define el latido del pecho. Exceso inunda la mezcla y compite letalmente con el bajo.'],
          ['Bombo', '60-100 Hz', 'Zona de pegada (Thump/Punch). Ligero refuerzo ancla el ritmo fundamentalmente.'],
          ['Bombo', '200-400 Hz', 'Resonancia de "cartón" (Boxiness). Corte sustractivo severo para limpiar el lodo.'],
          ['Bombo', '2k-5k Hz', 'Ataque del mazo (Thwack). Potenciar para audibilidad en móviles y auriculares baratos.'],
          ['Caja', '150-250 Hz', 'Cuerpo y gordura (Fatness). Ancla la caja contra la presencia del bajo en la mezcla.'],
          ['Caja', '400-900 Hz', 'Resonancia y anillo natural. Controlar sin eliminar o esterilizará el sonido.'],
          ['Caja', '3k-6k Hz', 'Crujido e impacto del palo (Crack/Attack). Refuerzo empuja la caja al frente de la mezcla.'],
          ['Charles', '<400 Hz', 'FILTRO PASO ALTO OBLIGATORIO. Elimina graves residuales sin información musical útil.'],
          ['Charles', '2k-4k Hz', 'Estridente y metálico. Cortes quirúrgicos para prevenir fatiga auditiva rápida.'],
          ['Charles', '>10k Hz', 'Añade "aire" y destello. Acompañar con LPF suave a 17 kHz para calmar digitales.'],
        ]
      }},
      { type: 'heading', content: 'NY Compression: La Batería Inmensa' },
      { type: 'formula', content: 'Protocolo NY Compression', formula: '1. SEÑAL ORIGINAL: sin tocar, preserva el ataque agudo de los transitorios. 2. COPIA en bus auxiliar: compresor con ratio 10:1 hasta limitación, ataque rápido (destruye picos), release corto (bombeo artificial). 3. MEZCLAR la copia comprimida al 20-30% del volumen de la original. RESULTADO: ataque afilado + cuerpo masivo y denso detrás del golpe.' },
      { type: 'comparison', content: 'Herramientas de saturación analógica: 4 topologías', tableData: {
        header: ['Topología', 'Origen', 'Perfil armónico', 'Uso ideal en beatmaking'],
        rows: [
          ['Cinta Magnética (Tape)', 'Grabadoras de carrete abierto', 'Compresión soft-knee + armónicos pares + roll-off de agudos', 'Bus maestro para cohesión, charles digitales punzantes'],
          ['Válvula de Vacío (Tube)', 'Amplificadores vintage', 'Distorsión de 2° orden (par): calidez, engorde musical del espectro grave', 'Bajos delgados, voces que necesitan presencia sin cambiar EQ'],
          ['Transformador', 'Inducción electromagnética con núcleos de hierro', 'Compresión asimétrica de graves, "peso de consola analógica grande"', 'Bus de batería completo para solidificar el golpe'],
          ['Estado Sólido (Transistor)', 'Semiconductores años 70', 'Armónicos impares (3°, 5°): incisivo, arenoso, agresivo, puntiagudo', 'Synth lead que necesita perforar, 808 en Drill de alta energía'],
        ]
      }},
      { type: 'exercise', content: 'EJERCICIO: Toma un beat ya mezclado. Configura un bus de compresión paralela (ratio 20:1, fast attack, auto-release). Mueve el fader del bus de 0% a 30%. Escucha cómo cambia la "pegada" sin alterar el transiente. Documenta la diferencia.' }
    ],
    resources: [
      { type: 'video', title: 'Gain Staging and Frequency Architecture for Hip Hop Beats', url: 'https://www.youtube.com/watch?v=gEt0JO_BEQw', description: 'Gain staging profesional, EQ de baterías por bandas y NY Compression aplicado a hip hop' },
    ]
  },

  {
    id: 'production-808-graves',
    title: 'El 808 y la Arquitectura del Grave',
    description: 'La ciencia completa del Roland TR-808: afinación, Sidechain, armónicos para móviles y gestión del espacio de graves en la mezcla moderna.',
    duration: '55 min',
    xpReward: 100,
    level: 'Legend',
    category: 'practica',
    prerequisites: ['production-mezcla-frecuencias'],
    estimatedPracticeTime: 'Aplicar en todo proyecto con 808',
    content: [
      { type: 'heading', content: 'El 808: Percusión + Instrumento Armónico' },
      { type: 'diagram', content: 'El secreto de mezcla de 808 Bass: sidechain, tuning y armónicos', imageUrl: 'https://img.youtube.com/vi/Fnpu6v5gG6w/maxresdefault.jpg' },
      { type: 'text', content: 'El Roland TR-808 ya no es solo un bombo — es la espina dorsal tonal del trap y hip hop moderno, cumpliendo simultáneamente roles de percusión inferior Y base armónica melódica. Su mezcla es una ciencia exigente con reglas irrompibles.' },
      { type: 'video_embed', content: 'El secreto de mezcla de 808 Bass: sidechain, tuning y armónicos', videoId: 'Fnpu6v5gG6w' },
      { type: 'comparison', content: 'Las tres fases acústicas del 808', tableData: {
        header: ['Fase', 'Rango de frecuencia', 'Función', 'Tratamiento'],
        rows: [
          ['Ataque (Clic)', '1-5 kHz', 'Transiente inicial que define el "punch" del golpe. Audible en todos los dispositivos.', 'Preservar sin comprimir. Ecualización mínima.'],
          ['Cuerpo tonal', '80-300 Hz', 'El tono definido que le da carácter melódico y armónico al 808.', 'EQ cuidadosa para armonía con la canción. Compresión ligera.'],
          ['Subgrave sostenido', '20-80 Hz', 'La profundidad física que sacude el espacio. Solo audible en sistemas grandes.', 'HPF a 30 Hz para limpiar subsónico inaudible. Saturación para traducibilidad.'],
        ]
      }},
      { type: 'formula', content: 'Regla 1: Afinación obligatoria', formula: 'El 808 DEBE estar en la clave armónica de la canción. Un subgrave desafinado causa estragos emocionales en la obra y disonancia destructiva con melodías y voces. Usa un plugin de tuning o tu oído entrenado.' },
      { type: 'formula', content: 'Regla 2: High Pass Filter a 30 Hz', formula: 'Las frecuencias < 30 Hz son imperceptibles para el oído humano pero consumen energía masiva de los altavoces. Eliminarlas recupera headroom valioso para comprimir y amplificar la mezcla completa sin que los limitadores se ahoguen.' },
      { type: 'formula', content: 'Regla 3: Sidechain con el Kick', formula: 'El 808 y el bombo comparten el mismo territorio espectral (60-100 Hz). Sin Sidechain, colisionan de fases. Solución: el bombo DISPARA el compresor del 808, hundiendo su volumen milisegundos mientras el kick percute. Cuando el transitorio del kick se disipa, el 808 recupera su volumen completo.' },
      { type: 'heading', content: 'Traducibilidad en Móviles: El Problema de los Subgraves' },
      { type: 'text', content: 'Las frecuencias < 60 Hz son físicamente incapaces de reproducirse en los altavoces de smartphones. El 808 desaparece. La solución: armónicos artificiales.' },
      { type: 'formula', content: 'Técnica de excitación armónica para móviles', formula: 'Añade saturación/distorsión multibanda en 150-300 Hz del 808. Esto genera sobretonos "sucios" en el rango medio. FENÓMENO PSICOACÚSTICO: el cerebro percibe esos armónicos en un móvil y RELLENA MATEMÁTICAMENTE la información faltante, simulando la percepción ilusoria del subgrave profundo.' },
      { type: 'practice_routine', content: 'Protocolo de mezcla de 808 profesional (5 pasos)', routineItems: [
        { step: 'Paso 1 - Afinar el 808', duration: '5 min', notes: 'Identifica la nota fundamental de tu melodía. Afina el 808 a esa nota con pitch shifter o muestreo re-tuneado.' },
        { step: 'Paso 2 - HPF a 30 Hz', duration: '2 min', notes: 'Aplica filtro paso alto en 30 Hz. Escucha la mezcla completa: ¿sonó más "limpia"? Debe hacerlo.' },
        { step: 'Paso 3 - Sidechain con kick', duration: '10 min', notes: 'Configura compresor en el canal del 808 disparado por el kick. Ratio 4:1, ataque instantáneo, release ~100ms.' },
        { step: 'Paso 4 - Prueba en móvil', duration: '5 min', notes: 'Exporta y escucha en el altavoz de tu smartphone. Si el 808 desaparece: añade saturación en 200 Hz hasta que lo sientas.' },
        { step: 'Paso 5 - Revisión en 3 sistemas', duration: '15 min', notes: 'Escucha en: auriculares, monitores de estudio, altavoz de móvil. El 808 debe sentirse en los 3.' },
      ]},
      { type: 'exercise', content: 'PROYECTO FINAL: Toma un beat de trap con 808. Aplica el protocolo completo de 5 pasos. Exporta la versión "antes" y "después". Comparte ambas versiones en una plataforma de feedback de productores y documenta los comentarios.' }
    ],
    resources: [
      { type: 'video', title: 'How to Mix 808s Professionally - Sidechain, Tuning and Harmonic Excitation', url: 'https://www.youtube.com/watch?v=Fnpu6v5gG6w', description: 'Protocolo completo de mezcla de 808: afinación obligatoria, sidechain con kick y traducibilidad en móviles' },
      { type: 'document', title: 'WhoSampled - Referencia de beats clasicos', url: 'https://www.whosampled.com/', description: 'Referencia para encontrar material de estudio' },
    ]
  },

  // ==================== NUEVAS LECCIONES ====================

  {
    id: 'production-equipamiento-pro',
    title: 'Equipamiento Profesional con Presupuesto Real',
    description: 'Monitores, interfaces de audio, cables y auriculares: como elegir el equipamiento correcto segun tu presupuesto y por que importa cada pieza.',
    duration: '35 min',
    xpReward: 65,
    level: 'Writer',
    category: 'fundamentos',
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'Por Que el Equipamiento Importa (y Por Que No Es Lo Mas Importante)' },
      { type: 'diagram', content: 'Mejora tu estudio: tratamiento acústico y posicionamiento de monitores', imageUrl: 'https://img.youtube.com/vi/d6i2ADYDLTs/maxresdefault.jpg' },
      { type: 'text', content: 'El equipamiento no hace al productor, pero el equipamiento inadecuado distorsiona tu percepcion del sonido. Mezclar en altavoces de portatil o auriculares de consumo es como pintar con los ojos vendados: el resultado final no se traducira correctamente a otros sistemas. El objetivo no es gastar mas, es gastar inteligentemente.' },
      { type: 'video_embed', content: 'Mejora tu estudio: tratamiento acústico y posicionamiento de monitores', videoId: 'd6i2ADYDLTs' },
      { type: 'tip', content: 'Regla de oro: un entorno acustico tratado con monitores baratos suena MEJOR que un estudio con monitores de lujo en una habitacion sin tratar. Invierte primero en el espacio.' },
      { type: 'heading', content: 'Monitores de Estudio: Campo Plano y Respuesta Honesta' },
      { type: 'text', content: 'Un monitor de estudio (o "nearfield monitor") esta disenado para reproducir el audio con la mayor fidelidad posible, sin realzar graves ni agudos artificialmente. A diferencia de los altavoces de consumo, que colorean el sonido para que "suene bien", los monitores de estudio te dicen la verdad. Esa honestidad es lo que necesitas para mezclar con precision.' },
      { type: 'comparison', content: 'Nearfield vs Midfield: diferencias clave', tableData: {
        header: ['Caracteristica', 'Nearfield', 'Midfield'],
        rows: [
          ['Distancia optima de escucha', '60-90 cm del oyente', '1.5-3 metros del oyente'],
          ['Potencia tipica', '5-8 pulgadas de woofer', '8-12 pulgadas de woofer'],
          ['Uso ideal', 'Estudios caseros y pequenos', 'Salas de control profesionales'],
          ['Influencia del cuarto', 'Menor (escucha mas directa)', 'Mayor (mas campo reverberante)'],
          ['Ejemplos populares', 'Yamaha HS5, Adam A5X, KRK Rokit 5', 'Genelec 8040, Adam A77X'],
        ]
      }},
      { type: 'list', content: 'Posicionamiento correcto de los monitores (triangulo de escucha):', items: [
        'Forma un triangulo equilatero: tu cabeza y los dos monitores a la misma distancia entre si',
        'Los tweeters deben estar al nivel de tus orejas cuando estes sentado',
        'Inclina ligeramente los monitores hacia tu posicion de escucha (10-15 grados)',
        'Separa los monitores del fondo y las paredes laterales al menos 30 cm',
        'Nunca pongas un monitor en la esquina de la habitacion: acumula graves descontrolados',
      ]},
      { type: 'heading', content: 'Interfaz de Audio: El Corazon Digital-Analogico' },
      { type: 'text', content: 'La interfaz de audio convierte la senal analogica de micros e instrumentos a digital (ADC) y viceversa (DAC). Su calidad determina la fidelidad de todo lo que grabas y escuchas. Los dos parametros tecnicos mas importantes son el bit depth (profundidad de bits) y el sample rate (frecuencia de muestreo).' },
      { type: 'comparison', content: 'Bit depth y sample rate: que significan realmente', tableData: {
        header: ['Parametro', 'Valor comun', 'Que define', 'Recomendacion'],
        rows: [
          ['Bit depth', '16 bit (CD) / 24 bit (estudio)', 'Rango dinamico. 16 bit = 96 dB. 24 bit = 144 dB de headroom.', 'Trabaja siempre en 24 bit. El 32 bit float es ideal si tu DAW lo soporta.'],
          ['Sample rate', '44.1 kHz / 48 kHz / 96 kHz', 'Frecuencias mas altas reproducibles. Nyquist: el doble del maximo audible.', '44.1 kHz para musica final. 48 kHz si el destino es video/cine.'],
          ['Latencia', 'Medida en milisegundos', 'Retardo entre tocas y escuchas. Buffer size lo controla.', 'Buffer 64-128 muestras al grabar, 512+ al mezclar.'],
          ['Preamp', 'Incorporado o externo', 'Amplificacion de la senal del micro. Define el color y el ruido de fondo.', 'Una buena interfaz tiene preamps transparentes. Focusrite, PreSonus, Universal Audio son referencias.'],
        ]
      }},
      { type: 'heading', content: 'Cables: El Ruido de Fondo que Arruina Mezclas' },
      { type: 'text', content: 'La diferencia entre un cable balanceado (XLR o TRS) y uno no balanceado (TS o RCA) no es de calidad de audio — es de rechazo de ruido electromagnetico. En cables cortos (< 2 metros), la diferencia es minima. En cables largos o en entornos con mucha interferencia electromagnetica (computadoras, routers, cables de corriente), el cable balanceado elimina el ruido que el no balanceado acumula.' },
      { type: 'list', content: 'Tipos de conexiones y cuando usar cada una:', items: [
        'XLR (3 pines) - Balanceado. Para micros y monitores de estudio con entrada XLR',
        'TRS (jack 6.3mm con 2 anillos) - Balanceado. Para monitores e instrumentos en distancias largas',
        'TS (jack 6.3mm con 1 anillo) - No balanceado. Para guitarras, bajo, sintetizadores en distancias cortas',
        'RCA (par rojo/blanco) - No balanceado. Evitar en entornos de estudio',
        'USB/Thunderbolt - Para interfaces de audio modernas. La calidad del cable importa para la estabilidad',
      ]},
      { type: 'heading', content: 'Auriculares: Cerrados vs Abiertos' },
      { type: 'text', content: 'Los auriculares son tu mejor herramienta de mezcla cuando el cuarto no esta acusticamente tratado. La diferencia entre cerrados y abiertos no es de calidad sino de uso especifico.' },
      { type: 'comparison', content: 'Auriculares cerrados vs abiertos', tableData: {
        header: ['Tipo', 'Caracteristica principal', 'Usa para', 'Ejemplos'],
        rows: [
          ['Cerrados (closed-back)', 'Aislamiento del entorno. Leakage minimo. Grave ligeramente exagerado.', 'Grabar con micro (evita que el micro capte el audio). Producir en entornos ruidosos.', 'Sony MDR-7506, Audio-Technica ATH-M50x, Beyerdynamic DT 770 Pro'],
          ['Abiertos (open-back)', 'Soundstage natural y amplio. Imagen estereo mas precisa. Sin aislamiento.', 'Mezcla y mastering. Escucha de referencia. Control de estereo.', 'Sennheiser HD 600, AKG K702, Beyerdynamic DT 990 Pro'],
        ]
      }},
      { type: 'heading', content: 'Hardware MPC vs Software: El Debate Eterno' },
      { type: 'text', content: 'El MPC hardware (Akai MPC One, MPC Live, MPC X) y su equivalente en software tienen capacidades casi identicas en 2024. La diferencia real es ergonomica y psicologica, no tecnica.' },
      { type: 'list', content: 'Ventajas del hardware MPC:', items: [
        'Workflow tactil: tocar pads fisicos cambia como piensas la musica',
        'Sin distracciones de pantalla de computadora (redes sociales, notificaciones)',
        'Portabilidad real sin necesidad de laptop',
        'Swing y timing cuantizado con feel de hardware',
        'Ideal para el proceso creativo y la improvisacion',
      ]},
      { type: 'list', content: 'Ventajas del software (DAW + controlador MIDI):', items: [
        'Precio inicial mucho menor',
        'Acceso inmediato a plugins y efectos practicamente ilimitados',
        'Edicion visual mas flexible y precisa',
        'Colaboracion y sharing de proyectos mas sencillo',
        'Actualizaciones constantes de funcionalidades',
      ]},
      { type: 'tip', content: 'Setup minimo profesional con presupuesto limitado: Laptop con DAW gratuito (GarageBand / LMMS) + auriculares cerrados usados ($40-80 de segunda mano) + interfaz de audio basica (Focusrite Scarlett Solo, ~$120). Con esto puedes hacer beats que suenen a nivel profesional si dominas el proceso.' },
      { type: 'exercise', content: 'EJERCICIO PRACTICO: Exporta un beat tuyo y escuchalo en 5 sistemas diferentes: auriculares cerrados, auriculares abiertos si tienes, altavoz de movil, altavoz Bluetooth portatil, y altavoces de computadora. Anota como cambia la percepcion de los graves y el stereo en cada sistema. Eso te dira que elementos necesitas ajustar para que tu mezcla traduzca bien.' },
    ],
    resources: [
      { type: 'video', title: 'Studio Monitor Placement Guide - Produce Like A Pro', url: 'https://www.youtube.com/watch?v=d6i2ADYDLTs', description: 'Posicionamiento correcto de monitores y configuracion del triangulo de escucha', duration: '18 min' },
      { type: 'video', title: 'Audio Interface Explained - Focusrite', url: 'https://www.youtube.com/watch?v=INSrEWgKJVM', description: 'Como funciona una interfaz de audio: ADC, DAC, preamps y latencia explicados', duration: '12 min' },
      { type: 'video', title: 'Best Budget Studio Setup 2024 - In The Lab', url: 'https://www.youtube.com/watch?v=2Xt4E5rxF2A', description: 'Setup profesional con presupuesto limitado: que comprar primero', duration: '22 min' },
      { type: 'document', title: 'Sweetwater - Guia de auriculares de estudio', url: 'https://www.sweetwater.com/insync/closed-back-vs-open-back-headphones/', description: 'Comparativa detallada entre auriculares cerrados y abiertos para produccion' },
    ]
  },

  {
    id: 'production-sintesis-avanzada',
    title: 'Sintesis Avanzada para Hip Hop',
    description: 'Sintesis sustractiva y aditiva a fondo: osciladores, filtros resonantes, envelopes ADSR y modulacion LFO para crear sonidos sinteticos caracteristicos del hip hop moderno.',
    duration: '50 min',
    xpReward: 90,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['production-sound-design'],
    estimatedPracticeTime: '4 semanas',
    content: [
      { type: 'heading', content: 'Los Dos Grandes Paradigmas de Sintesis' },
      { type: 'diagram', content: 'Aprende síntesis sustractiva de la forma más fácil', imageUrl: 'https://img.youtube.com/vi/fs6oF-O-kPc/maxresdefault.jpg' },
      { type: 'text', content: 'Toda la sintesis sonora moderna deriva de dos principios fundamentales con logicas opuestas. La sintesis sustractiva parte de un sonido rico en armonicos (complejo) y elimina frecuencias con filtros para esculpir el resultado. La sintesis aditiva parte de cero y construye el sonido sumando ondas simples hasta lograr el timbre deseado. El hip hop usa ambas, pero la sustractiva domina por su rapidez y caracter analogico.' },
      { type: 'video_embed', content: 'Aprende síntesis sustractiva de la forma más fácil', videoId: 'fs6oF-O-kPc' },
      { type: 'comparison', content: 'Sintesis sustractiva vs aditiva', tableData: {
        header: ['Aspecto', 'Sustractiva', 'Aditiva'],
        rows: [
          ['Punto de partida', 'Onda rica en armonicos (saw, square)', 'Onda sinusoidal pura (sine)', ],
          ['Proceso central', 'Filtrar para eliminar frecuencias', 'Sumar sines con distintas amplitudes y fases'],
          ['Hardware clasico', 'Moog Minimoog, Roland SH-101, Prophet-5', 'Hammond Organ, Kawai K5'],
          ['Software equivalente', 'Serum, Sylenth1, Massive', 'Camel Audio Alchemy, Native Instruments FM8 (FM es una variante aditiva)'],
          ['Ideal para hip hop', 'Sub-bass, leads, pads analogicos', 'Bells, texturas cristalinas, voces sinteticas'],
        ]
      }},
      { type: 'heading', content: 'Los 4 Osciladores Fundamentales y Sus Usos en Hip Hop' },
      { type: 'text', content: 'Un oscilador genera la onda sonora base. La forma de esa onda determina el contenido armonico y, por tanto, el caracter timbrico del sonido. Cada forma de onda tiene un ADN sonoro distinto con aplicaciones especificas en produccion.' },
      { type: 'comparison', content: 'Formas de onda: caracteristicas y usos en hip hop', tableData: {
        header: ['Forma de onda', 'Contenido armonico', 'Caracter sonoro', 'Uso tipico en hip hop'],
        rows: [
          ['Sine (sinusoidal)', 'Solo fundamental, cero armonicos', 'Puro, redondo, suave. Sin caracter timbrico propio.', 'Sub-bass puro, 808 fundamental, tonos de bajo profundo. La base de todo sintetizador de graves.'],
          ['Square (cuadrada)', 'Solo armonicos impares (1, 3, 5, 7...)', 'Hueco, nasal, claramente sintetico. Como un clarinete digital.', 'Leads con caracter retro, pads de sintetizador analogico clasico, efectos de videojuego.'],
          ['Sawtooth (diente de sierra)', 'Todos los armonicos (pares e impares)', 'Brillante, agresivo, lleno, cortante. El mas rico en armonicos.', 'Super-saw para pads de trap masivos, leads potentes, basslines con presencia en el medio.'],
          ['Triangle (triangular)', 'Armonicos impares debiles (caen mas rapido que square)', 'Suave, mas puro que el square pero con ligero caracter', 'Sub-bass alternativo al sine, flautas sinteticas, leads suaves'],
        ]
      }},
      { type: 'tip', content: 'Para un 808 sintetizado desde cero: empieza con un oscilador sine a la nota fundamental. Baja la octava 2-3 veces. Aplica un pitch envelope corto que baje rapidamente (el caracteristico "dip" del 808). Listo. Ese es el nucleo de cualquier 808 sintetico.' },
      { type: 'heading', content: 'Filtros Resonantes: Esculpir el Sonido con Precision' },
      { type: 'text', content: 'El filtro es el corazon de la sintesis sustractiva. Su funcion es eliminar frecuencias del oscilador para dar forma al timbre. El parametro mas critico junto al cutoff es la resonancia (tambien llamada Q o emphasis): cuando sube, el filtro amplifica las frecuencias justo en el punto de corte, creando ese sonido caracteristicamente "wah" o "squelchy" que define decadas de musica electronica y hip hop.' },
      { type: 'list', content: 'Tipos de filtro y sus aplicaciones:', items: [
        'Low Pass Filter (LPF) - Deja pasar frecuencias bajas, corta las altas. El mas comun en sintesis sustractiva. Abre el filtro para revelar brillo, cierralo para oscurecer.',
        'High Pass Filter (HPF) - Elimina graves y medios-bajos. En sintesis: crea texturas aereas y brillantes. En mezcla: limpia el barro del subgrave.',
        'Band Pass Filter (BPF) - Solo deja pasar una banda media de frecuencias. Sonido nasal y enfocado. Clasico en filtros de voz robotica.',
        'Notch/Band Reject - Elimina una banda especifica. Util para suprimir frecuencias molestas de resonancia.',
        'Resonancia alta con LPF cerrado - Crea una nota de "pico" en el cutoff. Con modulacion LFO sobre el cutoff genera el clasico wah de bassline.',
      ]},
      { type: 'heading', content: 'Envelopes ADSR: Dar Vida y Forma al Sonido en el Tiempo' },
      { type: 'text', content: 'Un envelope ADSR controla como evoluciona un parametro (tipicamente la amplitud o el filtro cutoff) a lo largo del tiempo de una nota. Es la diferencia entre un sonido plano y robotico y uno organico y expresivo. ADSR son las siglas de Attack, Decay, Sustain y Release.' },
      { type: 'comparison', content: 'Los 4 parametros del envelope ADSR', tableData: {
        header: ['Parametro', 'Que controla', 'Valor bajo (rapido/corto)', 'Valor alto (lento/largo)'],
        rows: [
          ['Attack', 'Tiempo desde key-on hasta el pico maximo de amplitud', 'Sonido percutivo e inmediato (bombo, pluck)', 'Sonido que entra suavemente (pad ambiental, strings)'],
          ['Decay', 'Tiempo desde el pico hasta el nivel de sustain', 'El sonido cae rapidamente al nivel de sustain', 'El sonido baja lentamente despues del ataque'],
          ['Sustain', 'Nivel de volumen mientras la tecla esta presionada (0-100%)', 'El sonido casi desaparece mientras se mantiene la nota', 'El sonido se mantiene a volumen casi completo'],
          ['Release', 'Tiempo desde soltar la tecla hasta silencio total', 'El sonido se corta abruptamente al soltar', 'El sonido decae suavemente (reverb natural)'],
        ]
      }},
      { type: 'list', content: 'Configuraciones ADSR clasicas en hip hop:', items: [
        '808 / Sub-bass: Attack 0ms, Decay largo (500-2000ms segun duracion de la nota), Sustain 0%, Release corto. El decay ES la nota del 808.',
        'Pad suave: Attack largo (300-800ms), Decay medio, Sustain alto (70-90%), Release largo (1-2s). Entrada suave, se mantiene al tocar.',
        'Pluck de piano sintetico: Attack 0ms, Decay corto-medio (100-300ms), Sustain 0%, Release corto. El caracter percutivo del pluck.',
        'Lead sintetico: Attack 0ms o muy corto, Decay 0ms, Sustain al 100%, Release segun el groove. Nota estable mientras mantienes.',
        'Brass / Viento: Attack medio (50-150ms), Decay corto, Sustain alto, Release medio. Simula el tiempo de respuesta de un instrumento de viento.',
      ]},
      { type: 'heading', content: 'Modulacion: LFO y Envelope Modulation' },
      { type: 'text', content: 'La modulacion es lo que transforma un sonido estatico en algo vivo y en movimiento. Un LFO (Low Frequency Oscillator) es un oscilador que vibra muy lentamente (0.01-20 Hz, generalmente sub-audible) y cuya salida se usa para mover automaticamente otro parametro: el cutoff del filtro, el pitch, el volumen o el panorama.' },
      { type: 'list', content: 'Usos clasicos del LFO en hip hop:', items: [
        'LFO sobre pitch (vibrato): modulacion sutil del tono. Depth bajo para realismo, alto para efecto disco/funk. Rate 4-8 Hz.',
        'LFO sobre cutoff del filtro (wah sintetico): crea el movimiento ondulante clasico de los basslines funk. Sincroniza el rate al BPM.',
        'LFO sobre amplitud (tremolo): variacion de volumen ritmica. Con rate sincronizado al compas crea efectos ritmicos automticos.',
        'LFO sobre panorama (auto-pan): mueve el sonido de lado a lado. Crea sensacion de movimiento y amplitud en el stereo field.',
        'Sample and Hold LFO: el LFO "salta" a valores aleatorios en lugar de moverse suavemente. Efecto glitchy y robotico caracteristico del hip hop experimental.',
      ]},
      { type: 'exercise', content: 'EJERCICIO SINTESIS: En tu sintetizador favorito (Serum, Vital, Surge o cualquier otro), crea estos 3 sonidos desde cero usando solo osciladores, filtro y envelope: (1) Un sub-bass de 808 sintetico usando sine wave + pitch envelope. (2) Un pad suave de trap usando sawtooth + LPF con resonancia baja + envelope de ataque lento. (3) Un pluck de piano sintetico usando square wave + LPF cerrado + envelope de decay corto.' },
      { type: 'warning', content: 'Error comun: subir la resonancia demasiado alta en el rango del subgrave puede generar un pico de volumen extremo que distorsiona o dania altavoces de poca potencia. Baja el volumen del sintetizador antes de explorar resonancias altas en frecuencias bajas.' },
    ],
    resources: [
      { type: 'video', title: 'Subtractive Synthesis Explained - Produce Like A Pro', url: 'https://www.youtube.com/watch?v=fs6oF-O-kPc', description: 'Sintesis sustractiva explicada desde cero con ejemplos practicos en Serum', duration: '25 min' },
      { type: 'video', title: 'How to Make 808s From Scratch - In The Lab', url: 'https://www.youtube.com/watch?v=H9lS7AVQQSA', description: 'Crear un 808 sintetico desde un oscilador sine: pitch envelope y afinacion', duration: '15 min' },
      { type: 'video', title: 'LFO Modulation Hip Hop Beats - Underbelly', url: 'https://www.youtube.com/watch?v=fM2aR4Q0lhk', description: 'Modulacion LFO aplicada a beats de hip hop: wah, tremolo, auto-pan', duration: '18 min' },
      { type: 'video', title: 'ADSR Envelope Full Tutorial - Syntorial', url: 'https://www.youtube.com/watch?v=A6ppFkROt_E', description: 'Envelopes ADSR explicados visualmente con ejemplos de cada parametro', duration: '20 min' },
    ]
  },

  {
    id: 'production-acustica-estudio',
    title: 'Acustica del Estudio Casero',
    description: 'Modos de resonancia, absorcion, difusion y tratamiento acustico DIY para que tu cuarto deje de mentirte cuando mezclas.',
    duration: '45 min',
    xpReward: 80,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['production-mixing-intro'],
    estimatedPracticeTime: '3 semanas',
    content: [
      { type: 'heading', content: 'Por Que Tu Cuarto Esta Mintiendo en Tus Mezclas' },
      { type: 'diagram', content: '¿Cómo tratar acústicamente tu home studio? Verdades y mitos', imageUrl: 'https://img.youtube.com/vi/ntwD3SqW8r8/maxresdefault.jpg' },
      { type: 'text', content: 'Cuando mezclas en un cuarto sin tratamiento acustico, lo que escuchas no es solo el audio de tu DAW — es el audio mas el comportamiento de las ondas de sonido en ese espacio. Las reflexiones de las paredes llegan a tus oidos milisegundos despues del sonido directo, cancelandose o amplificandose con el. El resultado: ciertos graves suenan exageradamente fuertes en tu cuarto (nodo) y otros son inaudibles (antinodo), aunque esten bien en la mezcla.' },
      { type: 'video_embed', content: '¿Cómo tratar acústicamente tu home studio? Verdades y mitos', videoId: 'ntwD3SqW8r8' },
      { type: 'heading', content: 'Modos de Resonancia: El Problema Especifico de las Habitaciones Pequenas' },
      { type: 'text', content: 'Un modo de resonancia (o "room mode") ocurre cuando la longitud de onda de una frecuencia es exactamente divisible por la dimension de la habitacion. Esa frecuencia rebota entre las paredes opuestas en fase, acumulando energia — se escucha exageradamente fuerte. Las habitaciones pequenas (2-4 metros de dimension) sufren modos de resonancia en el rango 40-300 Hz, exactamente donde viven los graves y el cuerpo de los instrumentos.' },
      { type: 'tip', content: 'Como detectar modos de resonancia: reproduce un tono de prueba de frecuencia variable (puedes encontrar generadores de frecuencia online) en tu cuarto. Cuando escuches que cierta frecuencia de repente suena mucho mas fuerte o desaparece al moverte por el cuarto, ahi tienes un modo. Herramienta gratuita: Room EQ Wizard (REW) + un micro de medicion basico.' },
      { type: 'heading', content: 'Absorcion, Reflexion y Difusion: Las 3 Herramientas del Tratamiento' },
      { type: 'text', content: 'El tratamiento acustico no consiste en eliminar todo el sonido del cuarto — eso crearia un espacio "seco" antinatural que cansa el oido rapidamente. El objetivo es controlar las reflexiones problematicas y los modos de resonancia manteniendo un decay de reverb natural y controlado. Las tres herramientas son absorcion, reflexion controlada y difusion.' },
      { type: 'comparison', content: 'Las tres herramientas del tratamiento acustico', tableData: {
        header: ['Herramienta', 'Como funciona', 'Que problema resuelve', 'Materiales'],
        rows: [
          ['Absorcion', 'Convierte energia sonora en calor friccionando el aire en material poroso', 'Reflexiones tempranas de medios y agudos. Con grosor suficiente, tambien graves.', 'Espuma acustica (agudos/medios), lana de roca (todo el espectro), algodon, fieltro'],
          ['Bass traps (trampa de graves)', 'Absorcion especializada en graves: material denso y grueso en esquinas donde la energia de graves se acumula', 'Modos de resonancia en graves y subgrave. El problema mas comun en estudios caseros.', 'Paneles gruesos de lana de roca (10-15 cm), espuma de alta densidad en esquinas'],
          ['Difusion', 'Dispersa las reflexiones en multiples direcciones en lugar de absorberlas', 'Sonido demasiado "muerto" por exceso de absorcion. Da sensacion de espacio natural.', 'Difusores QRD de madera, estanterias llenas de libros, superficies irregulares'],
        ]
      }},
      { type: 'warning', content: 'La espuma acustica de colores que venden en Amazon (la que parece cartones de huevos) absorbe principalmente frecuencias altas. Es practicamente inutil para controlar graves y modos de resonancia. No es un tratamiento profesional — es decoracion que da falsa seguridad. Para graves necesitas lana de roca densa o paneles de al menos 10 cm de grosor.' },
      { type: 'heading', content: 'Room Treatment DIY con Presupuesto Bajo' },
      { type: 'text', content: 'Un tratamiento acustico efectivo no requiere gastar miles de dolares en paneles comerciales. Los materiales de construccion comunes tienen excelentes propiedades acusticas si se usan correctamente. La clave es la densidad del material y el grosor: mas grosor = mas absorcion de graves.' },
      { type: 'list', content: 'Soluciones DIY efectivas ordenadas por presupuesto:', items: [
        'GRATIS - Posicionamiento estrategico: coloca ropa (abrigos, edredones) en las primeras reflexiones laterales. Llena las esquinas con ropa colgada para atrapar graves basicamente.',
        'GRATIS - Estanterias con libros: una estanteria llena de libros de distintos tamanos actua como difusor acustico excelente. Colocalas en la pared trasera a tus espaldas.',
        'LOW COST - Colchon o futon: colocado en una esquina o contra la pared trasera, un colchon absorbe una cantidad sorprendente de energia de graves.',
        'MEDIO - Paneles de lana de roca DIY: compra paneles de lana mineral de construccion (Rockwool o Isover, densidad 40-60 kg/m3), cubre con tela transpirable y monta en bastidor de madera. Coste: ~$20-40 por panel de 60x120 cm.',
        'MEDIO - Bass corners: llena las 4 esquinas del techo con paneles de lana de roca de 15 cm de grosor. Las esquinas son donde se acumula la energia de graves — es el tratamiento mas efectivo por euro invertido.',
      ]},
      { type: 'heading', content: 'Primera Reflexion: El Punto Mas Critico a Tratar' },
      { type: 'text', content: 'La "primera reflexion" es el punto de la pared lateral donde el sonido de tu monitor rebota y llega a tu oido casi al mismo tiempo que el sonido directo. Esta reflexion causa comb filtering: interferencia destructiva que colorea el sonido. Es el primer punto a tratar en cualquier estudio.' },
      { type: 'list', content: 'Como encontrar y tratar las primeras reflexiones:', items: [
        'Metodo del espejo: pide a alguien que deslice un espejo por la pared lateral mientras tu te sientas en tu posicion de mezcla. Cada punto donde veas el tweeter del monitor en el espejo es una primera reflexion.',
        'Coloca un panel absorbente de al menos 5 cm de grosor en ese punto (lana de roca cubierta con tela)',
        'Trata tambien las reflexiones del techo (entre tu cabeza y el monitor) y la pared trasera',
        'No trates la pared directamente detras de los monitores con exceso de absorcion: un poco de reflexion ahi ayuda a la sensacion de profundidad',
      ]},
      { type: 'heading', content: 'Auriculares vs Monitores en un Cuarto Sin Tratar' },
      { type: 'text', content: 'Esta es la verdad que ningun fabricante de monitores quiere admitir: mezclar con auriculares de referencia en un cuarto sin tratamiento acustico produce mezclas mas consistentes que mezclar con monitores caros en ese mismo cuarto sin tratar. Los auriculares eliminan la variable del cuarto. Su principal desventaja es la imagen estereo exagerada (el "en la cabeza" vs "en el espacio").' },
      { type: 'tip', content: 'Flujo de trabajo recomendado: mezcla principalmente en auriculares de referencia abiertos (Sennheiser HD600, Beyerdynamic DT990) y usa los monitores solo para verificar la traduccion de graves y el stereo field. Cuando el cuarto este tratado, invierte el ratio.' },
      { type: 'exercise', content: 'PROYECTO ACUSTICO: Toma un beat con graves prominentes. Escuchalo sentado en tu posicion de mezcla normal. Luego muevetelo al centro exacto de tu habitacion (alejado de todas las paredes). Notaras que los graves cambian — el cuarto estaba coloreando tu percepcion. Ese es el problema que el tratamiento acustico resuelve. Documenta las diferencias que escuchas.' },
    ],
    resources: [
      { type: 'video', title: 'Home Studio Acoustic Treatment - Produce Like A Pro', url: 'https://www.youtube.com/watch?v=ntwD3SqW8r8', description: 'Tratamiento acustico casero: donde colocar paneles y bass traps para el maximo impacto', duration: '28 min' },
      { type: 'video', title: 'DIY Acoustic Panels Build - RBMA', url: 'https://www.youtube.com/watch?v=UQFCjSAq7GY', description: 'Construccion de paneles acusticos DIY paso a paso con materiales de construccion', duration: '20 min' },
      { type: 'video', title: 'Room Modes Explained Simply - Acoustics Insider', url: 'https://www.youtube.com/watch?v=WU9FbmqCELQ', description: 'Modos de resonancia en habitaciones pequenas: como detectarlos y tratarlos', duration: '16 min' },
      { type: 'document', title: 'Room EQ Wizard - Software gratuito de medicion acustica', url: 'https://www.roomeqwizard.com/', description: 'Herramienta gratuita para medir la acustica de tu cuarto con un micro basico' },
    ]
  },

  {
    id: 'production-legalidades-samples',
    title: 'Legalidades del Sampling: Derechos y Contratos',
    description: 'Clearance de samples, master rights vs publishing, contratos con artistas, distribucion digital y como evitar problemas legales en tu carrera como productor.',
    duration: '40 min',
    xpReward: 75,
    level: 'King',
    category: 'profesional',
    prerequisites: ['production-sampling-basics'],
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'La Realidad Legal del Sampling en el Hip Hop' },
      { type: 'diagram', content: 'Qué es el sampling y cómo hacerlo legalmente: licencias musicales', imageUrl: 'https://img.youtube.com/vi/gHt_yTwNAiM/maxresdefault.jpg' },
      { type: 'text', content: 'El hip hop nacio del sampling — y casi murio en los tribunales. Desde el caso Biz Markie vs Gilbert O\'Sullivan en 1991, que establecio que samplear sin permiso es una infraccion de derechos de autor, la industria discografica ha tenido que navegar un sistema legal complejo que puede hacer que un beat de exito se convierta en un problema millonario. Entender el marco legal no es opcional para cualquier productor serio.' },
      { type: 'video_embed', content: 'Qué es el sampling y cómo hacerlo legalmente: licencias musicales', videoId: 'gHt_yTwNAiM' },
      { type: 'heading', content: 'Los Dos Derechos de Autor en una Grabacion Musical' },
      { type: 'text', content: 'Cada cancion comercial tiene dos capas separadas de propiedad intelectual que deben ser autorizadas independientemente cuando quieres samplearla. Ignorar cualquiera de los dos puede resultar en demanda, incluso si tienes permiso del otro.' },
      { type: 'comparison', content: 'Master Rights vs Publishing Rights', tableData: {
        header: ['Derecho', 'Que protege', 'Quien lo posee tipicamente', 'Para samplear necesitas'],
        rows: [
          ['Master Rights (Derechos de Master)', 'La grabacion sonora especifica — el archivo de audio tal como fue grabado', 'El sello discografico (o el artista si es independiente)', 'Licencia del sello o artista que posee el master. Generalmente el mas caro de obtener.'],
          ['Publishing Rights (Derechos de Publicacion)', 'La composicion: la melodia y la letra escritas', 'El compositor y/o su editorial musical (publishing company)', 'Licencia de sync o mechanical del compositor o su editorial. Puede obtenerse independientemente del master.'],
        ]
      }},
      { type: 'tip', content: 'Si replicas (re-grabas) un sample en lugar de usar la grabacion original, solo necesitas el Publishing Rights (la licencia mecanica de la composicion). Evitas el Master Rights. Esto se llama "replay" y es la solucion mas comun para samplear con menor costo.' },
      { type: 'heading', content: 'Clearance de Samples: Cuanto Cuesta y Como Funciona' },
      { type: 'text', content: 'El "clearance" es el proceso de obtener permiso legal para usar un sample. No existe un precio estandar — cada caso se negocia individualmente dependiendo de la popularidad de la cancion sampleada, cuanto del sample se usa, y el exito proyectado del nuevo lanzamiento. Las cifras pueden ir de unos cientos de dolares para artistas independientes hasta cientos de miles para canciones icónicas.' },
      { type: 'list', content: 'Como funciona el proceso de clearance:', items: [
        '1. Identifica quien posee el master (el sello discografico) y quien posee el publishing (compositor/editorial)',
        '2. Contacta a ambos por separado — los departamentos de licensing de los sellos y las editoriales musicales',
        '3. Describe el uso: cuantos segundos, como se usa en la nueva cancion, proyeccion de ventas/streams',
        '4. Negocia: tipicamente se paga una tarifa plana inicial + royalties (porcentaje de las ganancias futuras)',
        '5. Firma los contratos de licencia por escrito antes de distribuir la cancion',
        '6. Registra la nueva cancion con los royalties acordados ante la sociedad de gestion de derechos correspondiente',
      ]},
      { type: 'heading', content: 'Contratos Esenciales para Productores' },
      { type: 'text', content: 'Mas alla del sampling, un productor profesional debe entender y usar contratos en cada colaboracion. Los contratos no son desconfianza — son claridad. Evitan conflictos futuros sobre quien posee que y quien gana cuanto.' },
      { type: 'comparison', content: 'Contratos fundamentales para productores', tableData: {
        header: ['Contrato', 'Para que sirve', 'Que debe incluir'],
        rows: [
          ['Split Sheet', 'Documento que establece quien posee que porcentaje de una cancion', 'Nombre legal de todos los colaboradores, porcentaje de publishing de cada uno, firma de todos. Debe hacerse ANTES de que la cancion se distribuya.'],
          ['Producer Agreement / Lease Beat', 'Contrato entre el productor y el artista/sello que compra un beat', 'Precio, tipo de licencia (exclusiva/no exclusiva), royalties del productor, credito obligatorio, territorio y duracion.'],
          ['Work for Hire', 'El productor cede todos los derechos al cliente a cambio de pago unico', 'El productor NO recibe royalties futuros. Necesita compensacion inicial significativa. Comun en trabajos para cine/TV/comerciales.'],
          ['Co-Production Agreement', 'Dos o mas productores colaboran en un beat', 'Division de royalties de produccion, creditos, como se toman decisiones sobre licencias futuras del beat.'],
        ]
      }},
      { type: 'heading', content: 'Distribucion Digital y Registro de Derechos' },
      { type: 'text', content: 'Cuando distributes musica en plataformas digitales (Spotify, Apple Music, etc.), es tu responsabilidad declarar correctamente los samples que usas. Las plataformas usan sistemas como Content ID de YouTube que detectan automaticamente samples — si el propietario reclama el audio, las ganancias van a ellos o la cancion puede ser retirada.' },
      { type: 'list', content: 'Pasos para proteger tu musica en distribucion digital:', items: [
        'Registra tus composiciones en ASCAP o BMI (USA), SGAE (Espana), o la entidad de gestion de tu pais en Latinoamerica — SAYCO (Colombia), SACM (Mexico), SADAIC (Argentina), entre otras — para cobrar royalties de ejecucion publica',
        'Declara todos los samples al distribuidor (DistroKid, TuneCore, CD Baby) — ellos verifican o te piden prueba de clearance',
        'Un sample no autorizado puede resultar en monetizacion tomada por el reclamante, eliminacion de plataformas, o demanda civil',
        'Los "sample packs" y loops comerciales incluyen licencias de uso — lee los terminos: algunos prohiben uso comercial sin licencia adicional',
        'Registra los splits de tu cancion en plataformas como Songtrust o DistroKid Split Pay para que los colaboradores cobren directamente',
      ]},
      { type: 'heading', content: 'Como Evitar Problemas Legales: Alternativas al Sampling Directo' },
      { type: 'text', content: 'Ademas del clearance formal, existen estrategias tecnicas y creativas que permiten usar la esencia de un sample sin infringir derechos de autor — o con una exposicion legal significativamente menor.' },
      { type: 'list', content: 'Alternativas legales al sampling directo:', items: [
        'Replay / Re-recording: re-graba el sample con musicos reales. Solo necesitas licencia de publishing (mas barata). Muchas plataformas aceptan replays mas facilmente.',
        'Interpolacion: escribe una nueva melodia inspirada en la original pero suficientemente diferente para ser considerada obra nueva. Legal, pero subjetivo — un abogado debe evaluar el caso.',
        'Sample-free production: usa sample packs con licencia libre (Splice, Loopmasters) o crea todo desde cero. Cero riesgo legal.',
        'Interpolacion declarada: si tu nueva melodia es claramente derivada de la original, declara el credito de publishing al original y negocia el porcentaje. Muchos compositores prefieren esto a una demanda.',
        'Obras en dominio publico: grabaciones anteriores a 1928 (USA) generalmente estan en dominio publico. Busca en bibliotecas de dominio publico como archive.org.',
      ]},
      { type: 'heading', content: 'Casos Famosos: Litigios que Cambiaron la Industria' },
      { type: 'text', content: 'La historia legal del hip hop esta marcada por casos que establecieron precedentes que aun rigen hoy. Conocerlos es entender los limites de lo que es legalmente posible y los riesgos reales de samplear sin permiso.' },
      { type: 'list', content: 'Casos clave que todo productor debe conocer:', items: [
        'Biz Markie vs Gilbert O\'Sullivan (1991): Biz sampleó "Alone Again (Naturally)" sin permiso. El juez calificó el acto de "piratería". Resultado: todas las copias del album retiradas, demanda millonaria. Este caso convirtio el clearance de samples en obligatorio para sellos comerciales.',
        'Bridgeport Music vs Dimension Films (2004): se sampleó 2 segundos de guitarra de Funkadelic. La corte establecio la regla "Get a license or do not sample": cualquier sample de un master, sin importar el tamano, requiere clearance.',
        'VM Music vs Kanye West (N\'Dea Davenport sampling en "Bound 2"): settlement confidencial. Ejemplo de que incluso el productor mas poderoso negocia cuando samplea sin autorizar.',
        'Kendrick Lamar - "The Heart Part 5" (2022): uso de "P.Y.T." de Michael Jackson con clearance completo. Ejemplo de sampling declarado y autorizado de alto perfil.',
        'Thicke / Williams vs Marvin Gaye Estate (2015): "Blurred Lines" no sampleó directamente — solo tenia un "feel" similar. El jurado fallo por infraccion. Caso controversial que abrio el concepto de "sonido" como objeto de derechos, no solo notas especificas.',
      ]},
      { type: 'warning', content: 'AVISO IMPORTANTE: Este contenido es educativo y no constituye asesoramiento legal. Las leyes de derechos de autor varian significativamente entre paises. Para cualquier decision commercial real sobre samples, consulta a un abogado especializado en propiedad intelectual y derecho musical.' },
      { type: 'exercise', content: 'EJERCICIO PRACTICO: Elige un beat de hip hop clasico que uses samples reconocibles (puedes buscar en WhoSampled.com). Investiga: (1) Quienes son los propietarios del master original, (2) quien posee el publishing de la composicion, (3) si el artista declaro publicamente haber obtenido clearance. Documenta el proceso de investigacion como si tuvieras que presentar un informe legal.' },
    ],
    resources: [
      { type: 'video', title: 'Sample Clearance Explained - RBMA', url: 'https://www.youtube.com/watch?v=gHt_yTwNAiM', description: 'Proceso de clearance de samples explicado por profesionales de la industria discografica', duration: '22 min' },
      { type: 'video', title: 'Music Copyright for Producers - Rick Barker', url: 'https://www.youtube.com/watch?v=kI7RU4MbWKQ', description: 'Master rights vs publishing rights: diferencias y como negociar licencias', duration: '25 min' },
      { type: 'video', title: 'How to Fill Out a Split Sheet - DistroKid', url: 'https://www.youtube.com/watch?v=cX1wvqz-T3k', description: 'Como completar un split sheet correctamente antes de distribuir una cancion', duration: '12 min' },
      { type: 'document', title: 'WhoSampled - Base de datos de samples en musica', url: 'https://www.whosampled.com/', description: 'Base de datos completa de samples usados en hip hop: ideal para investigar antes de samplear' },
      { type: 'document', title: 'ASCAP - Registro de derechos musicales', url: 'https://www.ascap.com/', description: 'Registro de tu musica para cobrar royalties de ejecucion publica en USA' },
    ]
  },

  {
    id: 'production-productores-legendarios',
    title: 'Flujo de Trabajo de Productores Legendarios',
    description: 'Analisis profundo del workflow de J Dilla, Dr. Dre, Timbaland, Metro Boomin y Kaytranada: que aprender de cada uno para desarrollar tu propio sonido.',
    duration: '60 min',
    xpReward: 100,
    level: 'Legend',
    category: 'historia',
    prerequisites: ['production-workflow', 'production-historia'],
    estimatedPracticeTime: '6 meses (aplicar gradualmente)',
    content: [
      { type: 'heading', content: 'Por Que Estudiar a los Maestros' },
      { type: 'diagram', content: 'Como J Dilla humanizo el groove en su MPC3000', imageUrl: 'https://img.youtube.com/vi/SENzTt3ftiU/maxresdefault.jpg' },
      { type: 'text', content: 'Un productor que solo escucha lo que ya sabe hacer nunca crece. Estudiar el flujo de trabajo de los maestros no significa copiarlos — significa entender las decisiones tecnicas y artisticas que crearon un sonido inconfundible, para luego tomar esas herramientas y hacer algo propio. Cada productor legendario resolvio el mismo problema (hacer musica que conecte) de una manera radicalmente diferente.' },
      { type: 'video_embed', content: 'How J Dilla Humanized His MPC3000 - Vox Earworm', videoId: 'SENzTt3ftiU' },
      { type: 'heading', content: 'J Dilla: El Swing Humanizado y la MPC como Instrumento' },
      { type: 'text', content: 'James Yancey, conocido como J Dilla, es posiblemente el productor mas influyente de la historia del hip hop. Su impacto no viene de la tecnologia ni de los presupuestos — viene de una relacion completamente personal con el timing y el groove que desafio todas las convenciones de la produccion digital.' },
      { type: 'list', content: 'Elementos tecnicos del flujo de trabajo de J Dilla:', items: [
        'MPC3000 y MPC60 como instrumentos principales — tocaba los pads a mano, en tiempo real, sin cuantizacion o con cuantizacion deliberadamente baja',
        'Swing humanizado: el timing de Dilla cae voluntariamente "fuera de la cuadricula" — adelantado, atrasado, con micro-variaciones que dan sensacion de que una persona real esta tocando',
        'Chop technique personal: choppear samples de soul, funk y jazz en fragmentos minimos y reorganizarlos de manera que son irreconocibles como material original pero mantienen el feeling',
        'Layering de samples de una misma cancion — usaba diferentes partes de un mismo disco para crear el beat, la melodia y la percusion de un beat completo',
        'Pitch shifting creativo: transportar samples fuera de su tono original para crear tensiones armonicas inesperadas',
        'Drums "out of the box": los hi-hats de Dilla no estan en la subdivisicion esperada — crean polirritmos implicitos que hacen mover el cuerpo de manera diferente',
      ]},
      { type: 'tip', content: 'El experimento Dilla: programa un beat en tu DAW. Cuantiza todo al 100%. Escuchalo. Luego desactiva la cuantizacion y reprograma el mismo beat tocando a mano los pads o teclado. Siente la diferencia en el groove. El segundo tiene "human feel" — eso era el secreto de Dilla.' },
      { type: 'heading', content: 'Dr. Dre: Sonic Branding y el Proceso de A&R' },
      { type: 'text', content: 'Andre Young, Dr. Dre, no es un tecnico informatico del sonido — es un director de orquesta. Su genio no es la programacion de beats (tiene co-productores que hacen eso) sino su capacidad extraordinaria para imaginar el sonido final de una cancion, dirigir a musicos y tecnicos hacia esa vision, y reconocer exactamente cuando algo es lo suficientemente bueno.' },
      { type: 'list', content: 'El workflow de Dr. Dre:', items: [
        'Trabaja con musicos de sesion reales: gran parte del "G-funk" y de los beats de Aftermath tienen instrumentos tocados en vivo (guitar, bass, keys, horns), no solo samples',
        'Layering de frecuencias: Dre construye el bajo en multiples capas — un sine puro para el sub, un bassline de bajo electrico para los medios, y saturacion en los altos para presencia en moviles',
        'Proceso de revision intenso: Dre es famoso por escuchar un beat decenas de veces en diferentes sistemas antes de aprobarlo. Tarda semanas en un beat donde otros tardarian horas.',
        'A&R activo: Dre no solo produce — decide que artistas firmar, que canciones grabar, que singles lanzar. La produccion y la A&R son inseparables en su workflow.',
        'Sonic branding: cada era de Dre tiene un sonido inconfundible — G-funk en los 90, el sonido cinematico de 2001, el minimalismo oscuro de Compton. Cada album construye una identidad sonora coherente.',
        'Ambiente de estudio: Dre trabaja en sesiones largas con un equipo selecto. El resultado del equipo es mas importante que el brillo individual.',
      ]},
      { type: 'heading', content: 'Timbaland: Texturas Ritmicas y Sidechain Creativo' },
      { type: 'text', content: 'Timothy Mosley, Timbaland, redefinió el r&b y el hip hop en los 90 y 2000 con un sonido que nadie habia escuchado antes. Su contribucion principal fue introducir texturas ritmicas de la musica del mundo (bollywood, afrobeats, musica arabe) en el mainstream americano, creando beats que sobian genuinamente fuera de este planeta.' },
      { type: 'list', content: 'Elementos caracteristicos del workflow de Timbaland:', items: [
        'Samples de musica no occidental: uso de loops de tabla india, percusion africana y orientalismo sonoro cuando era completamente ajeno al hip hop mainstream',
        'Sidechain como elemento melodico: Timbaland usaba compresores con sidechain no solo para claridad sino para crear el "pumping" como parte del ritmo — una textura que sentia como una respiracion en el beat',
        'Percusion organica + electronica: combinacion de caja y bombo reales con clicks, glitches y samples percutivos digitales creando capas de textura ritmica',
        'Melodia en los hi-hats: los hi-hat patterns de Timbaland no son simples subdivisiones — son melodias percutivas con acentos y variaciones que cuentan una historia ritmica propia',
        'Sampling de su propio archivo: Timbaland construyo una vasta libreria de sonidos propios y samples personales que reutiliza de manera creativa — cada produccion tiene ADN de sus beats anteriores',
      ]},
      { type: 'heading', content: 'Metro Boomin: Minimalismo Estrategico y el 808 como Melodia' },
      { type: 'text', content: 'Leland Wayne, Metro Boomin, es el arquitecto del sonido del trap moderno. Su genius es saber exactamente lo que NO poner en un beat. En una era de saturacion sonora, Metro construyo un estilo basado en el espacio: pocas notas, silencios deliberados, y un 808 que no solo sostiene los graves sino que cuenta la melodia principal.' },
      { type: 'list', content: 'El workflow de Metro Boomin:', items: [
        'Minimalismo: un beat de Metro tipicamente tiene 4-6 elementos maximos. Cada elemento tiene su espacio propio sin competencia.',
        'El 808 como instrumento melodico principal: en muchos de sus beats el 808 no acompana la melodia — ES la melodia. Las notas del 808 cuentan la historia armonica mientras el sintetizador solo pone contexto.',
        'Maximalismo estrategico: cuando Metro SUBE la intensidad, la diferencia es dramatica porque el beat era minimalista antes. El contraste crea el impacto emocional.',
        'Sample de horror/cinematic: uso de samples de bandas sonoras de peliculas de terror y cine de accion para crear tension emocional — convirtio el trap en un genero cinematico.',
        'Branding de tags: el "Metro Boomin want some more, n***a" no es solo una firma — es marketing. El tag inmediatamente establece expectativas de calidad en el oyente.',
        'Colaboracion con artistas: Metro adapta su sonido al artista. Los beats para Future suenan diferentes a los de Drake o Travis Scott — mismo productor, personalidad sonora distinta segun el canvas.',
      ]},
      { type: 'heading', content: 'Kaytranada: Sintesis Funk y Sampling Moderno' },
      { type: 'text', content: 'Louis Celestin, Kaytranada, representa la evolucion del hip hop hacia la musica de baile de alta calidad. Su workflow es un puente entre la tradicion del sampling de hip hop y la produccion electronica moderna, con una conexion organica al funk y al r&b que lo hace inconfundible.' },
      { type: 'list', content: 'El workflow de Kaytranada:', items: [
        'Sintesis y sampling en igual proporcion: Kaytranada no elige entre sintetizar o samplear — los usa simultaneamente. Un beat puede tener un loop de funk sampleado mas leads sinteticos propios mas percussion programada.',
        'El groove como prioridad absoluta: antes que la armonia o la melodia, el ritmo y el groove son el primer elemento que construye. Todo lo demas sirve al groove.',
        'Chords de jazz reharmonizados: samplea acordes de r&b/funk y los recontextualiza en progresiones inesperadas. El resultado suena familiar pero fresco.',
        'Basses en capas: combina sub-bass sintetico con basslines tocados en teclado para tener presencia en todo el espectro de frecuencias.',
        'Sample flipping rapido: en entrevistas, Kaytranada describe encontrar un sample y construir un beat completo en menos de 3 horas. La velocidad creativa es parte de su proceso.',
      ]},
      { type: 'comparison', content: 'Que aprender de cada productor legendario', tableData: {
        header: ['Productor', 'Leccion principal', 'Aplicacion practica'],
        rows: [
          ['J Dilla', 'El timing humano vale mas que la precision mecanica', 'Desactiva la cuantizacion al 100% en tus baterias. Deja que respiren.'],
          ['Dr. Dre', 'La calidad requiere tiempo y multiples revisiones', 'Escucha tus beats en 5 sistemas diferentes antes de considerar que estan terminados.'],
          ['Timbaland', 'El mundo es una libreria de texturas ritmicas', 'Explora musica de culturas que no conoces y encuentra ritmos que no existen en el hip hop.'],
          ['Metro Boomin', 'El espacio es tan importante como las notas', 'Elimina un elemento de tu proximo beat. Si suena mejor, mantenerlo fuera fue la decision correcta.'],
          ['Kaytranada', 'La velocidad creativa evita el over-thinking', 'Pon un timer de 2 horas para completar un beat desde cero. No lo abras despues. Escucha lo que hiciste.'],
        ]
      }},
      { type: 'exercise', content: 'PROYECTO DE ESTUDIO: Elige UNO de los productores de esta leccion. Busca un documental o entrevista extensa de ese productor (YouTube, Red Bull Music Academy, Genius). Mientras lo ves, toma notas de: (1) su hardware/software principal, (2) por donde empieza a construir un beat (ritmo, melodia, bass), (3) una decision estetica especifica que mencione. Luego crea un beat intentando aplicar SOLO esa decision estetica. Compara el resultado con tu estilo habitual.' },
    ],
    resources: [
      { type: 'video', title: 'How J Dilla Humanized His MPC3000 - Vox Earworm', url: 'https://www.youtube.com/watch?v=SENzTt3ftiU', description: 'Analisis del "Dilla feel": como J Dilla abandono la cuantizacion para humanizar el groove en su MPC3000', duration: '10 min' },
      { type: 'video', title: 'Remembering The Genius of J Dilla - Red Bull Music Academy', url: 'https://www.youtube.com/watch?v=XK_NrMSg6Ks', description: 'Colaboradores y amigos de J Dilla (Erykah Badu, A Tribe Called Quest, Waajeed) recuerdan su legado' },
      { type: 'video', title: 'Metro Boomin Production Secrets - Genius', url: 'https://www.youtube.com/watch?v=DkeiKbqa5_M', description: 'Metro Boomin explica sus tecnicas de produccion en entrevista de Genius', duration: '20 min' },
      { type: 'video', title: 'Kaytranada Making A Beat - Red Bull Music Academy', url: 'https://www.youtube.com/watch?v=9zQROPMFniw', description: 'Kaytranada construye un beat en directo explicando su proceso creativo', duration: '30 min' },
      { type: 'video', title: 'Timbaland Production Techniques Breakdown - RBMA', url: 'https://www.youtube.com/watch?v=cZr0kGTFBkI', description: 'Analisis de las tecnicas ritmicas y sidechain creativo de Timbaland', duration: '25 min' },
      { type: 'document', title: 'Red Bull Music Academy - Masterclasses de Produccion', url: 'https://www.redbullmusicacademy.com/', description: 'Archivo de masterclasses y documentales de los productores mas influyentes del hip hop' },
    ]
  },
  // ==================== LECCIONES AVANZADAS 2026 (del Tratado Integral) ====================
  {
    id: 'production-teoria-armonica-trap',
    title: 'Teoría Armónica Avanzada: Intercambio Modal para Trap',
    description: 'Más allá de la escala menor básica: cómo usar la escala menor armónica, el intercambio modal y el tritono para crear tensión psicoacústica en el trap y hip hop oscuro.',
    duration: '50 min',
    xpReward: 95,
    level: 'Writer',
    category: 'teoria',
    prerequisites: ['production-melodias'],
    estimatedPracticeTime: '3-4 semanas',
    content: [
      { type: 'heading', content: 'Por Qué la Teoría Importa en el Trap' },
      { type: 'diagram', content: 'Music Theory for Producers: Minor Scales and Modal Interchange', imageUrl: 'https://img.youtube.com/vi/rqZQzlvTsPw/maxresdefault.jpg' },
      { type: 'text', content: 'El trap no suena oscuro por accidente — es el resultado de aplicar matemáticamente escalas y progresiones específicas. La atmósfera tensa y amenazante que define los beats de Metro Boomin, Southside o Wheezy no es intuición pura: es intercambio modal aplicado de forma consistente.' },
      { type: 'heading', content: 'Escala Menor Natural vs Escala Menor Armónica' },
      { type: 'comparison', content: 'Diferencias entre escala menor natural y armónica en La menor', tableData: {
        header: ['Escala', 'Notas (La menor)', '7º grado', 'Acorde V (quinto)'],
        rows: [
          ['Menor Natural (Eólica)', 'A-B-C-D-E-F-G', 'Sol natural (G)', 'Mi menor (Em) — sin tensión'],
          ['Menor Armónica', 'A-B-C-D-E-F-G#', 'Sol sostenido (G#)', 'Mi mayor (E) — dominante con tritono'],
        ]
      }},
      { type: 'text', content: 'El cambio es de un solo semitono —elevar el séptimo grado— pero el efecto armónico es radical. Al usar la escala menor armónica, el quinto acorde se convierte en mayor o dominante, creando una tensión intrínseca que la escala menor natural no tiene. Es el secreto detrás de las melodías que "resuelven" dramáticamente al final de un bucle.' },
      { type: 'heading', content: 'El Tritono: La Física de la Tensión' },
      { type: 'text', content: 'Al elevar el séptimo grado en La menor (Sol → Sol#), se crea un tritono entre Sol# y Re. Acústicamente, el tritono es el intervalo más inestable de la música occidental: sus frecuencias no forman una proporción simple y el oído humano los percibe como tensión irresoluible. La resolución hacia la tónica (V→i) libera esa tensión de forma catártica — es el climax dramático que aparece al final de cada ciclo de 4 u 8 compases en el trap profesional.' },
      { type: 'formula', content: 'Mecánica del intercambio modal V→i', formula: 'ESCALA MENOR NATURAL: i - VII - VI - VII (sin tensión). INTERCAMBIO MODAL: en el acorde V, cambiar a escala menor armónica. El G# (sensible) anhela ascender a A (tónica). El D desciende a C (tercera menor). RESULTADO: resolución dramática que da climax al final de cada frase.' },
      { type: 'heading', content: 'Aplicación Práctica: FL Studio Scale Highlighting' },
      { type: 'list', content: 'Pasos para aplicar intercambio modal en el DAW:', items: [
        'En FL Studio: abre el Piano Roll → botón Scale Highlighting → elige "A Minor" (Harmonic Minor para el acorde V)',
        'Construye la progresión principal en escala menor natural: i (Am) - VI (F) - III (C) - VII (G)',
        'En el compás donde va el acorde V: cambia el resaltado a "Harmonic Minor" — el G# aparece como nota válida',
        'Toca el acorde E mayor (E-G#-B) en ese compás. Sientes la tensión aumentar.',
        'Regresa a Am en el primer tiempo del compás siguiente: la resolución V→i.',
        'En Ableton y Logic: usa "Scale" MIDI effect con Harmonic Minor para filtrar automáticamente las notas correctas',
      ]},
      { type: 'tip', content: 'El "Wheezy outro" que oyes al final de muchos beats de trap es frecuentemente una variación de la resolución V→i con menor armónica. Es la firma armónica del trap profesional: tensión acumulada durante 4 compases, liberación en el primero del siguiente ciclo.' },
      { type: 'heading', content: 'El Rango Óptimo del 808 y la Elección de Tonalidad' },
      { type: 'text', content: 'La física del 808 dicta que las frecuencias más contundentes se ubican entre 41 Hz y 49 Hz (notas E1-G1: Mi, Fa, Sol). Por eso gran parte del trap se compone en Mi menor (E minor) o Fa menor (F minor): las notas fundamentales del 808 caen exactamente en el rango de máxima "gordura" y peso percibido. Componer en Do menor obliga al 808 a tocar C1 (32 Hz), que es casi inaudible. Componer en La menor con las frases melódicas altas pero el 808 en E1-F1 es la solución profesional.' },
      { type: 'comparison', content: 'Tonalidades recomendadas para maximizar el impacto del 808', tableData: {
        header: ['Tonalidad', 'Nota fundamental del 808', 'Frecuencia', 'Resultado'],
        rows: [
          ['Mi menor (E minor)', 'E1', '41 Hz', 'Óptimo — máxima presión en el pecho y subgrave definido'],
          ['Fa menor (F minor)', 'F1', '43.6 Hz', 'Óptimo — el más usado en trap comercial moderno'],
          ['Sol menor (G minor)', 'G1', '49 Hz', 'Muy bueno — ligeramente más alto, más "punch" menos "depth"'],
          ['La menor (A minor)', 'A1', '55 Hz', 'Funcional — menos sub pero más cuerpo tonal en el 808'],
          ['Do menor (C minor)', 'C1', '32 Hz', 'Problemático — el 808 en C1 se pierde en sistemas pequeños'],
        ]
      }},
      { type: 'practice_routine', content: 'Ejercicio de intercambio modal en 4 pasos', routineItems: [
        { step: 'Paso 1 — Construye la progresión base', duration: '15 min', notes: 'Crea un loop de 4 compases en Fa menor natural: Fm - Db - Ab - Eb. Escúchalo varias veces.' },
        { step: 'Paso 2 — Añade el acorde V alterado', duration: '10 min', notes: 'En el compás 4, sustituye Eb por C mayor (C-E-G). Ahora tienes el intercambio modal. Escucha la tensión.' },
        { step: 'Paso 3 — Resuelve a la tónica', duration: '5 min', notes: 'Añade un quinto compás regresando a Fm. La resolución V→i debe sonar catártica.' },
        { step: 'Paso 4 — Aplica al 808', duration: '20 min', notes: 'Programa las notas del 808 siguiendo la progresión. El 808 en F1 durante los compases Fm, bajando a C1 en el acorde C. Siente cómo el sub complementa la tensión armónica.' },
      ]},
      { type: 'exercise', content: 'EJERCICIO DE ANÁLISIS: Busca en YouTube "Mask Off - Future instrumental breakdown". Identifica en qué momento de la frase el 808 resuelve hacia la tónica y en qué compás suena la tensión del V acorde. La flauta samplada de "Prison Song" de Donald Byrd está en escala menor con resoluciones armónicas clásicas. Eso es lo que hace que el loop sea hipnótico.' },
    ],
    resources: [
      { type: 'video', title: 'Music Theory for Trap Producers - Minor Scales and Modal Interchange', url: 'https://www.youtube.com/watch?v=rqZQzlvTsPw', description: 'Teoría musical aplicada al trap: escala menor armónica e intercambio modal explicado para productores', duration: '25 min' },
      { type: 'video', title: 'Why Trap Music Sounds Scary - Tritone and Minor Harmonic Scale', url: 'https://www.youtube.com/watch?v=Y6jbBq48DsI', description: 'Explicación de la física del tritono y cómo genera tensión psicoacústica en el trap', duration: '18 min' },
      { type: 'tool', title: 'Hooktheory - Chord Progressions in Minor Keys', url: 'https://www.hooktheory.com/', description: 'Explora progresiones de acordes en modo menor y sus patrones en música popular' },
    ]
  },

  {
    id: 'production-hihats-trap',
    title: 'Hi-Hat Engineering: Tresillos, Rolls y Polirritmia',
    description: 'La ingeniería completa de los platillos del trap moderno: tresillos, redobles en fusas, modulación de tono automatizada y cómo crear polirritmias que hacen mover el cuerpo de forma diferente.',
    duration: '45 min',
    xpReward: 85,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['production-drums-avanzados'],
    estimatedPracticeTime: '4-6 semanas de práctica diaria',
    content: [
      { type: 'heading', content: 'Los Hi-Hats Como Instrumento Melódico' },
      { type: 'diagram', content: 'Trap Hi Hat Programming Tutorial - Triplets, Rolls and Pitch', imageUrl: 'https://img.youtube.com/vi/4t69Vr71ZOc/maxresdefault.jpg' },
      { type: 'text', content: 'El trap abandonó los patrones rectos de corcheas del boom bap clásico en favor de subdivisiones microscópicas y polirritmias. Un hi-hat de trap profesional no solo lleva el ritmo — crea energía cinética, anticipa el snare, y puede ser tan melódico como un instrumento de notas. La diferencia entre un beat aficionado y uno profesional frecuentemente se reduce a los 16 tracks de hi-hats.' },
      { type: 'heading', content: 'Los 4 Pilares de la Programación de Hi-Hats' },
      { type: 'comparison', content: 'Técnicas de secuenciación de hi-hats modernos', tableData: {
        header: ['Técnica', 'Configuración en DAW', 'Efecto psicoacústico'],
        rows: [
          ['Tresillos (Triplets)', 'Cambiar la rejilla del Piano Roll a 1/3 o 1/6. Cada beat contiene 3 notas en lugar de 2.', 'Transición perceptual de conteo binario a ternario. Genera movimiento rodante y errático que distingue el trap del pop.'],
          ['Redobles (Rolls)', 'Dibujar notas en valores de fusa (1/32) o semifusa (1/64) en ráfagas de 2-6 notas.', 'Adorno transicional ("flare"). Anticipa el snare o el primer tiempo. Crea expectación y tensión rítmica.'],
          ['Modulación de Tono', 'Automatizar el pitch de notas individuales dentro de un redoble (+2, +4, +7 semitonos).', 'Convierte el hi-hat en instrumento melódico. Cambios de tono crean "ear candy" que sostiene la atención.'],
          ['Swing y Groove', 'Desplazar las notas débiles fuera de la cuantización perfecta (swing 52-60%).', 'Elimina la rigidez digital. El ritmo respira y se siente humano, orgánico, como si una persona lo estuviera tocando.'],
        ]
      }},
      { type: 'heading', content: 'Programar Tresillos: El Paso a Paso' },
      { type: 'practice_routine', content: 'Configuración de tresillos por DAW', routineItems: [
        { step: 'FL Studio', duration: '', notes: 'En el Step Sequencer: clic derecho en el botón de tiempo → elige 1/3 beat. En Piano Roll: menú Grid → 1/3 o selecciona "Triplet" en la dropdown del snap.' },
        { step: 'Ableton Live', duration: '', notes: 'En el Clip editor: abre el piano roll → menú "Grid" → selecciona 1/8T (triplet). Las notas se alinean en subdivisión de tresillo automáticamente.' },
        { step: 'Logic Pro', duration: '', notes: 'En Piano Roll: menú Snap → "Triplet". O usa el editor de cuantización con "1/8 Triplet" como valor base.' },
        { step: 'MPC (hardware)', duration: '', notes: 'En el Sequencer: presiona MENU → Note Repeat → activa "Triplet". Toca el pad del hi-hat en tiempo real — la MPC inserta tresillos automáticamente.' },
      ]},
      { type: 'heading', content: 'Redobles: Cómo Programar Flares' },
      { type: 'text', content: 'Un redoble bien programado es una aceleración hacia el snare que hace que el oyente anticipe inconscientemente el impacto. Los productores profesionales lo usan con precisión quirúrgica: generalmente en el tiempo débil del compás 3 o 4, los últimos 2 tiempos antes del snare del compás siguiente.' },
      { type: 'list', content: 'Reglas de los redobles profesionales:', items: [
        'Duración del roll: máximo 4-8 notas en 1/32 o 1/64. Un roll más largo pierde impacto.',
        'Velocidad del roll: programar con velocity decreciente (127 → 90 → 60) para que suene natural, como una aceleración que pierde fuerza.',
        'Posición: el roll debe terminar EXACTAMENTE en el downbeat del snare, no después.',
        'Frecuencia: no más de 1-2 rolls por compás en el verso. En el estribillo pueden multiplicarse.',
        'Variación: nunca el mismo roll dos compases consecutivos. Cambia la longitud, el tono o la posición para mantener al oyente alerta.',
      ]},
      { type: 'heading', content: 'Modulación de Tono: Hi-Hats que Cantan' },
      { type: 'text', content: 'La técnica de pitch modulation transforma los hi-hats de simple elemento rítmico a instrumento melódico. En producers como Travis Scott o Don Toliver, el hi-hat tiene su propia línea melódica que complementa el 808 sin competir con él.' },
      { type: 'formula', content: 'Técnica de pitch modulation en Piano Roll', formula: 'PROCEDIMIENTO: 1) Dibuja un roll de 8 notas en 1/32. 2) Selecciona cada nota individualmente. 3) Asigna pitches ascendentes: nota 1 = 0 semitonos, nota 2 = +2, nota 3 = +4, nota 4 = +7, nota 5 = +9, nota 6 = +12... RESULTADO: el hi-hat "sube" melódicamente durante el roll, creando un arpegio percusivo.' },
      { type: 'heading', content: 'Síncopa y Polirritmia: Robando del Jazz y la Bossa Nova' },
      { type: 'text', content: 'Los mejores productores de trap contemporáneo estudian géneros que no son trap. La síncopa del son cubano, el vaivén de la bossa nova, la asimetría del afrobeat: todos estos patrones tienen poliritmias que, extraídas de su contexto y aplicadas al trap, generan beats que "mueven diferente". La forma más simple de incorporar síncopa es acentuar el tiempo débil del compás (el "y" entre tiempos fuertes) con un hi-hat open o una variación de velocity.' },
      { type: 'tip', content: 'Técnica de 2 pistas de hi-hat: PISTA 1: closed hi-hat en corcheas regulares. PISTA 2: open hi-hat en tresillos paneable al centro. RESULTADO: el cerebro escucha ambos simultáneamente y crea una polirritmia implícita. Es el secreto de muchos beats de Future.' },
      { type: 'exercise', content: 'EJERCICIO AVANZADO: Crea un beat de 8 compases con estas restricciones específicas: (1) hi-hat principal en tresillos compases 1-4, (2) cambiar a corcheas compases 5-8, (3) añadir un roll en fusa justo antes de cada snare del compás 8, (4) modular el tono del último roll +12 semitonos. Escucha el contraste entre las dos secciones y cómo el roll marca la transición.' },
    ],
    resources: [
      { type: 'video', title: 'How to Make Trap Hi-Hat Patterns - Triplets, Rolls and Pitch Modulation', url: 'https://www.youtube.com/watch?v=4t69Vr71ZOc', description: 'Tutorial completo de programación de hi-hats para trap: tresillos, rolls y técnicas de pitch', duration: '22 min' },
      { type: 'video', title: 'Metro Boomin Hi-Hat Tutorial - How to Program Trap Drums', url: 'https://www.youtube.com/watch?v=DkeiKbqa5_M', description: 'Análisis del estilo de programación de hi-hats de Metro Boomin con ejemplos en DAW', duration: '18 min' },
    ]
  },

  {
    id: 'production-vocal-chain-pro',
    title: 'Cadena Vocal Profesional: Ingeniería de Voces de Trap y Rap',
    description: 'Arquitectura completa del procesamiento vocal profesional: dual compression FET+óptico, excitación armónica, Auto-Tune técnico, ad-libs avanzados y templates de sesión para artistas impacientes.',
    duration: '60 min',
    xpReward: 110,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['production-voces'],
    estimatedPracticeTime: '2-3 meses de mezclas reales',
    content: [
      { type: 'heading', content: 'Por Qué la Cadena Vocal Define el Sonido del Género' },
      { type: 'diagram', content: 'Professional Rap Vocal Chain for Industry Vocals', imageUrl: 'https://img.youtube.com/vi/8mhTXq-Epyw/maxresdefault.jpg' },
      { type: 'text', content: 'En la música urbana, el instrumental proporciona el lienzo pero la voz es el conducto primario de la emoción y el centro de gravedad comercial. El estándar del trap moderno requiere una producción vocal excepcionalmente presente, densa, saturada y con profundidad espacial. Ningún plugin por sí solo logra esto — requiere una arquitectura de cadena secuencial de 7 intervenciones acumulativas.' },
      { type: 'heading', content: 'La Arquitectura Completa de la Cadena Vocal (7 Etapas)' },
      { type: 'practice_routine', content: 'Orden de procesamiento vocal profesional', routineItems: [
        { step: '1. Noise Gate / Expansor', duration: '', notes: 'Threshold: detecta el ruido de fondo de la cabina en silencio. Attack rápido (1ms). Ratio 10:1. Elimina zumbidos y clics en pausas sin afectar la voz.' },
        { step: '2. Auto-Tune (retune speed = 0ms)', duration: '', notes: 'Velocidad de corrección a 0 milisegundos para el efecto robótico de trap. Para corrección transparente: 25-50ms. Situar ANTES de cualquier EQ para que trabaje con señal cruda.' },
        { step: '3. EQ Substractivo (HPF + campanas negativas)', duration: '', notes: 'High-pass filter a 80-100 Hz para eliminar ruido subsónico. Cortar frecuencias "cajosas" (nasales) a 300-500 Hz con campana estrecha Q=4. Identificar resonancias de la habitación con barrido manual.' },
        { step: '4. Compresor FET (Ataque ultrarrápido)', duration: '', notes: 'Emulación de 1176 (UAD, Waves). Ataque 0.1ms, Release 60ms. Ratio 8:1. Captura y doma transitorios vocales violentos y consonantes explosivas. Reducción 3-5dB. NO es para calidez — es para control de picos.' },
        { step: '5. Compresor Óptico (Calidez y nivel)', duration: '', notes: 'Emulación LA-2A (UAD, Waves). Ataque más lento (~10ms), Release automático. Ratio 4:1. Nivela el volumen global y aporta calidez analógica y densidad al cuerpo de la voz. Trabaja donde el FET ya dомó los picos.' },
        { step: '6. De-Esser (sibilancias) + EQ Aditivo (aire)', duration: '', notes: 'De-esser: campana dinámica centrada en 6-9 kHz. EQ aditivo: shelving suave en 12-16 kHz (+2dB) para "aire". Excitador armónico (Slate Fresh Air, Aural Exciter) para presencia sin agresividad.' },
        { step: '7. Efectos espaciales (send auxiliares)', duration: '', notes: 'Delay estéreo (EchoBoy): 1/8 note, feedback 25%, wet solo en aux. Reverb plate (Valhalla, Lustrous): predelay 20ms, decay 1.2s, high-cut a 8kHz. La reverb cortada en agudos suena profesional y no "barata".' },
      ]},
      { type: 'heading', content: 'Dual Compression: Por Qué Dos Compresores en Serie' },
      { type: 'text', content: 'Las vocales de rap tienen rango dinámico errático: un MC puede susurrar y gritar en la misma frase. Un solo compresor configurado para los picos aplasta la dinámica natural. Dos compresores en serie dividen la carga: el FET captura el 20% más agresivo de los picos con ataque instantáneo, y el óptico se encarga del 80% restante con más suavidad. El resultado es una voz controlada que suena naturalmente dinámica.' },
      { type: 'heading', content: 'Compresión Paralela (NY Compression) para Voces' },
      { type: 'text', content: 'Para voces que necesitan agresión extrema sin destruir su dinámica natural, se usa la compresión New York o paralela. Se enruta una copia de la voz a un canal auxiliar con un compresor configurado en modo destructivo (ratio 20:1, ataque inmediato, release lento). Esta señal aplastada y saturada se mezcla debajo de la voz prístina a volumen muy bajo. El resultado psicoacústico: la voz retiene claridad y dinámica pero adquiere peso, densidad y "pegada" que la ancla a los graves.' },
      { type: 'heading', content: 'Procesamiento de Ad-Libs: La Capa Secundaria' },
      { type: 'text', content: 'Los ad-libs (las exclamaciones y comentarios rítmicos secundarios) no buscan inteligibilidad lírica sino amplitud estéreo y percusión vocal. Su procesamiento es radicalmente diferente al de la voz principal.' },
      { type: 'list', content: 'Procesamiento específico para ad-libs:', items: [
        'EQ severo: corte masivo en graves (HPF a 300 Hz) Y agudos (LPF a 8 kHz). Efecto "radio" — no compiten frecuencialmente con la voz principal.',
        'Pitch alterado: Little AlterBoy (Soundtoys) para forzar el tono a una octava baja o alta artificial. Crea el "doble fantasma" característico del trap.',
        'Panning extremo: ad-lib izquierda panada a -70, ad-lib derecha a +70. Nunca en el centro donde vive la voz principal.',
        'Reverb inmensa: 3-5 segundos de decay, mucho más que la voz principal. Los ad-libs deben "flotar" en el espacio.',
        'Pitch automation: deslizamientos de tono en ad-libs específicos (efecto "swoosh" que sube o baja) usando pitch bend automation.',
      ]},
      { type: 'heading', content: 'Templates de Sesión: Preparación para Artistas Impacientes' },
      { type: 'text', content: 'Un artista de trap en sesión no tiene paciencia para esperar 20 minutos mientras el ingeniero configura plugins. Los templates profesionales tienen todo pre-rutado: cuando el artista entra a grabar, la voz ya fluye automáticamente a través del gate, Auto-Tune y la compresión inicial, sonando casi mezclada en tiempo real. Esto permite al artista escuchar monitoreo prístino y grabar tomas más seguras.' },
      { type: 'list', content: 'Elementos de un template de sesión profesional:', items: [
        'Canal de voz principal (Lead): cadena completa de 7 etapas pre-cargada pero desactivada.',
        'Canal de dobles vocales: procesamiento idéntico al lead pero con ligero pitch-shift (cents ±3-8) y delay de timing corto (10-20ms) para engrosar.',
        'Canales de ad-libs (L/R): procesamiento de radio con panning y reverb ya configurados.',
        'Send auxiliares: 3 buses pre-configurados (Delay corto, Delay largo, Reverb). Cada canal ya tiene sends ruteados con volúmenes por defecto.',
        'Bus de voces master: compresor glue y EQ broad para cohesión del conjunto vocal.',
        'Exportar como .als (Ableton), .logicx (Logic) o .flp (FL Studio) para reutilizar en cada sesión.',
      ]},
      { type: 'heading', content: 'Freezing y Committing: Gestión de CPU' },
      { type: 'text', content: 'Una sesión de trap típica tiene 30-50 tracks de voces entre lead, dobles y ad-libs, cada uno con 5-7 plugins de procesamiento. Esto agota rápidamente la CPU de cualquier ordenador. La solución profesional es el freezing (Logic/Ableton) o el committing (Pro Tools): renderizar en tiempo real la cadena de plugins de una pista a un archivo de audio simple, liberando los recursos de CPU sin perder el procesamiento aplicado.' },
      { type: 'tip', content: 'Regla de Abbey Road para la reverb: inserta un EQ en el canal de reverb (no en el insert de la voz — en el canal auxiliar de la reverb). Aplica un HPF a 200 Hz y un LPF a 10 kHz en la reverb. La reverb que pierde graves y agudos suena como un estudio de los años 60 — warm, presente, no digital.' },
      { type: 'exercise', content: 'PROYECTO PRÁCTICO: Graba o descarga una vocal rap cruda sin procesar (puedes encontrar acapellas en Acapella Heaven o YouTube). Construye la cadena de 7 etapas desde cero. Documenta: (1) qué cambió en cada etapa, (2) qué parámetro tuvo más impacto, (3) cómo cambia la voz al activar/desactivar la compresión paralela. Exporta la versión "raw" y la versión procesada.' },
    ],
    resources: [
      { type: 'video', title: 'Professional Rap Vocal Chain for Industry Vocals - Pro Tools Mixing Tutorial', url: 'https://www.youtube.com/watch?v=8mhTXq-Epyw', description: 'Cadena vocal completa: gate, Auto-Tune, dual compression, de-esser, excitación armónica y efectos espaciales' },
      { type: 'video', title: 'Mixing Hip Hop Chorus, Ad-Libs and Background Vocals Tutorial', url: 'https://www.youtube.com/watch?v=n9uF4LG0wM4', description: 'Cómo procesar ad-libs para que complementen la voz principal sin competir: EQ de radio, panning y reverb' },
      { type: 'tool', title: 'Soundtoys Little AlterBoy - Pitch Shifting Creativo', url: 'https://www.soundtoys.com/product/little-alterboy/', description: 'Plugin para alterar formantes y pitch de ad-libs en tiempo real' },
      { type: 'tool', title: 'Valhalla VintageVerb - Reverb de Referencia', url: 'https://valhalladsp.com/shop/reverb/valhalla-vintage-verb/', description: 'Reverberación de referencia para voces: plates y rooms con respuesta natural' },
    ]
  },

  {
    id: 'production-negocio-productor',
    title: 'El Negocio del Productor: Beat Leasing, Puntos y SGAE',
    description: 'El ecosistema completo del negocio musical para productores: estructura de beat leasing en BeatStars/Airbit, tipos de licencias, puntos del productor en sellos, splits editoriales, y registro en SGAE para productores en España.',
    duration: '55 min',
    xpReward: 100,
    level: 'King',
    category: 'profesional',
    prerequisites: ['production-legalidades-samples'],
    estimatedPracticeTime: '2-4 semanas para configurar tu negocio',
    content: [
      { type: 'heading', content: 'De Productor a Empresario' },
      { type: 'diagram', content: 'Ultimate Guide to Online Beat Licensing: BeatStars Beat Licenses Explained', imageUrl: 'https://img.youtube.com/vi/50KzmCUFXcg/maxresdefault.jpg' },
      { type: 'text', content: 'Internet desplazó el poder corporativo de los sellos hacia los productores independientes. El modelo de beat leasing ha convertido un solo instrumental en un activo que genera ingresos recurrentes ilimitados. Entender la arquitectura legal y comercial de este ecosistema es tan importante como saber programar un beat.' },
      { type: 'heading', content: 'Plataformas de Beat Leasing: BeatStars y Airbit' },
      { type: 'text', content: 'Plataformas como BeatStars y Airbit son los mercados donde los productores venden licencias de sus instrumentales directamente a artistas de todo el mundo, sin intermediarios ni sellos. Un productor sube el beat, establece precios por tipo de licencia, y recibe pagos automáticos con contratos generados automáticamente.' },
      { type: 'comparison', content: 'Estructura de licencias de beat leasing', tableData: {
        header: ['Tipo de Licencia', 'Precio típico', 'Qué incluye', 'Restricciones clave'],
        rows: [
          ['Basic MP3 Lease', '$20-50', 'Archivo MP3 estéreo. Uso para grabación y distribución limitada.', 'Máximo 2.500 streams. Máximo 1.000 descargas pagadas. Sin uso en TV/sync. Crédito obligatorio.'],
          ['Premium WAV Lease', '$50-100', 'Archivo WAV sin comprimir (mejor calidad). Más distribución permitida.', 'Máximo 10.000 streams. Sin stems incluidos. Sin exclusividad. Crédito obligatorio.'],
          ['Unlimited Lease + Stems', '$150-300', 'Stems/trackouts separados (kick, bajo, melodía, etc.). Streams ilimitados.', 'Sin exclusividad — el productor puede seguir vendiéndolo. Content ID: múltiples artistas pueden reclamar el mismo beat en YouTube.'],
          ['Exclusive Rights', '$300-5.000+', 'El beat se retira del mercado permanentemente. Uso ilimitado.', 'El productor conserva los derechos de composición (PA-Copyright) salvo pacto contrario. El buyer obtiene el master recording.'],
        ]
      }},
      { type: 'warning', content: 'IMPORTANTE sobre Content ID con leases no exclusivos: si múltiples artistas graban sobre el mismo beat y lo suben a YouTube, los sistemas Content ID de YouTube detectan el beat como material duplicado. Cada artista que distribuyó el beat puede reclamar el contenido de los demás. Resultado: la monetización de YouTube se bloquea o se reparte entre todos los licenciatarios. Los leases ilimitados anulan el derecho del artista a monetizar agresivamente via Content ID personal.' },
      { type: 'heading', content: 'Puntos del Productor en Contratos de Sello' },
      { type: 'text', content: 'Cuando un artista firmado con un sello discográfico usa tu beat en un álbum comercial, la compensación trasciende el pago inicial. Entran en juego los "producer points" — una participación porcentual en las regalías de master recording (SR-Copyright) que el sello paga sobre cada venta y stream.' },
      { type: 'formula', content: 'Mecánica de los producer points', formula: 'RANGO ESTÁNDAR: 3% (productor emergente) → 8% (productor de nombre). BASE DE CÁLCULO: sobre el "dealer price" neto del sello (precio de venta menos costos de distribución). RECOUPMENT: los puntos no se pagan hasta que el artista recupera el adelanto recibido del sello. SOLUCIÓN: la "Letter of Direction" fuerza al sello a pagar los puntos del productor DIRECTAMENTE, sin esperar el recoupment del artista.' },
      { type: 'list', content: 'Cómo proteger tus producer points en un contrato de sello:', items: [
        'Negocia siempre los puntos ANTES de ceder el beat al artista, no después de firmado el contrato con el sello.',
        'Exige una "Letter of Direction" (carta de instrucción) firmada por el sello, autorizando el pago directo al productor independientemente del recoupment del artista.',
        'Registra el beat con número de isrc antes de la distribución para identificar todas las explotaciones comerciales.',
        'Tus producer points se aplican sobre el master recording royalty rate del sello — usualmente el 18-22% del dealer price que el sello paga al artista.',
        'Si eres co-productor, divide los puntos proporcionalmente al trabajo aportado (documentado en el co-production agreement).',
      ]},
      { type: 'heading', content: 'El Publishing Split 50/50: Tu Derecho Como Compositor' },
      { type: 'text', content: 'El productor que crea la melodía de un instrumental no solo cobra producer points del master — también es co-compositor y tiene derecho a una parte del PA-Copyright (Publishing). La norma del gremio establece un reparto 50/50 entre el productor instrumental y el letrista vocal. Si el artista no quiere negociar el split, considera no ceder el beat o cederlo con el split ya acordado por escrito antes de que grabe.' },
      { type: 'comparison', content: 'Las dos fuentes de ingresos del productor en un sello', tableData: {
        header: ['Fuente', 'Tipo de derecho', 'Cuándo se paga', 'Porcentaje típico'],
        rows: [
          ['Producer Points', 'Master Recording (SR-Copyright)', 'Después del recoupment del artista (sin Letter of Direction)', '3-8% del royalty del master'],
          ['Publishing Split', 'Composición (PA-Copyright)', 'Directamente desde PROs (SGAE, ASCAP, BMI) sin depender del sello', '50% del publishing de la melodía'],
        ]
      }},
      { type: 'heading', content: 'Sociedades de Gestión de Derechos: SGAE (España) y Sus Equivalentes en Latinoamérica' },
      { type: 'text', content: 'Cada país tiene su propia entidad de gestión colectiva que recauda los derechos de autor cuando tu música suena en radio, televisión, clubs, restaurantes o cines. En España es la SGAE (Sociedad General de Autores y Editores) — pero SGAE es exclusivamente española, no una entidad latinoamericana. Cada país de Latinoamérica tiene la suya propia: SAYCO en Colombia, SACM en México, SADAIC en Argentina, entre otras. Registrar tus beats en la entidad de tu país es el mecanismo para cobrar estas regalías de ejecución pública y proteger legalmente tu obra contra plagios.' },
      { type: 'comparison', content: 'Entidades de gestión de derechos de autor por país', tableData: {
        header: ['País', 'Entidad', 'Ámbito'],
        rows: [
          ['España', 'SGAE (Sociedad General de Autores y Editores)', 'Gestiona derechos de ejecución pública en todo el territorio español'],
          ['Colombia', 'SAYCO (Sociedad de Autores y Compositores de Colombia)', 'Entidad equivalente para productores y compositores colombianos'],
          ['México', 'SACM (Sociedad de Autores y Compositores de México)', 'Entidad equivalente para productores y compositores mexicanos'],
          ['Argentina', 'SADAIC (Sociedad Argentina de Autores y Compositores de Música)', 'Entidad equivalente para productores y compositores argentinos'],
          ['Resto de Latinoamérica', 'Entidad nacional propia de cada país (ej. APDAYC en Perú, SCD en Chile)', 'Consulta la sociedad de gestión de tu país — casi todos tienen la suya'],
        ]
      }},
      { type: 'list', content: 'Proceso actualizado de registro en SGAE para productores en España (2025-2026):', items: [
        'AFILIACIÓN: entra en sgae.es → "Hazte socio" → elige categoría "Autor Musical" (no "Cesionario" ni "Editor" salvo que tengas empresa). El trámite es 100% digital desde 2023.',
        'FORMATO DE ENTREGA: ya no se requiere notación en pentagrama. SGAE acepta archivos MIDI o MP3 de las obras. Exporta el beat masterizado en MP3 desde tu DAW.',
        'REGISTRO DE OBRA: en el área privada de sgae.es → "Mis Obras" → "Registrar nueva obra" → sube el MP3, completa título, autores y porcentajes del split.',
        'PLATAFORMA SHAMUSIC: servicio asociado que agiliza el registro individual de beats y permite protección urgente en menos de 24 horas para distribuciones inminentes.',
        'ROYALTIES RECURRENTES: una vez registrado, SGAE recauda automáticamente cuando tu obra suena en emisoras nacionales, discotecas, tiendas y medios audiovisuales de España.',
        'DISTRIBUCIÓN INTERNACIONAL: SGAE tiene acuerdos con más de 140 sociedades en el mundo (ASCAP, BMI, PRS, SACEM, y las entidades latinoamericanas como SAYCO, SACM y SADAIC). Si tu canción suena en otro país con el que existe convenio de reciprocidad, tu sociedad local recauda en tu nombre y te transfiere el monto — el proceso de afiliación es equivalente en SAYCO, SACM y SADAIC, aunque cada una tiene su propio portal y trámites.',
      ]},
      { type: 'heading', content: 'Plataformas de Samples con Licencia Clara: Alternativa Legal al Muestreo' },
      { type: 'comparison', content: 'Plataformas de samples legalmente seguros', tableData: {
        header: ['Plataforma', 'Tipo de catálogo', 'Modelo legal'],
        rows: [
          ['Tracklib', 'Música real grabada (soul, jazz, funk de décadas pasadas)', 'Contratos automatizados. Suscripción + porcentaje de regalías transparente. Clearance de master Y publishing en un solo paso.'],
          ['Splice', 'Loops y one-shots creados por productores modernos', 'Royalty-free via créditos mensuales. Descarga = licencia. Sin clearance adicional para uso comercial.'],
          ['LANDR Samples', 'Samples de alta calidad generados para uso profesional', 'Suscripción mensual. Todos los samples son libres de regalías para uso comercial y sincronización.'],
          ['Universal Music for Creators', 'Archivo de Universal Music Group', 'Licencias pre-negociadas para creators digitales. Modelo de revenue share.'],
        ]
      }},
      { type: 'exercise', content: 'EJERCICIO PRÁCTICO: Si estás en España, ve a sgae.es y registra una cuenta (es gratuito). Navega hasta "Mis Obras" y analiza el formulario de registro. Identifica exactamente qué campos completarías para un beat tuyo: título, coautores, porcentajes, género musical. No tienes que registrar nada aún — el objetivo es conocer el proceso antes de que lo necesites urgentemente.' },
    ],
    resources: [
      { type: 'video', title: 'Ultimate Guide to Online Beat Licensing - BeatStars Beat Licenses Explained', url: 'https://www.youtube.com/watch?v=50KzmCUFXcg', description: 'Guía completa de venta de beats en BeatStars: tipos de licencias, precios y configuración' },
      { type: 'video', title: 'Producer Points Explained - Music Industry Contracts', url: 'https://www.youtube.com/watch?v=kI7RU4MbWKQ', description: 'Cómo negociar producer points con sellos discográficos: Letter of Direction y recoupment explicados', duration: '25 min' },
      { type: 'document', title: 'SGAE - Registro de obras musicales', url: 'https://www.sgae.es/', description: 'Portal oficial de la SGAE para registro de obras y gestión de derechos en España' },
      { type: 'document', title: 'BeatStars - Plataforma de venta de beats', url: 'https://www.beatstars.com/', description: 'La plataforma de beat leasing más grande del mundo: configura tu tienda y vende licencias' },
      { type: 'document', title: 'Tracklib - Samples con clearance legal', url: 'https://www.tracklib.com/', description: 'Muestreo legal de música real: clearance de master y publishing en un solo paso' },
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
