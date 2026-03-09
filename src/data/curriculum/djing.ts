// Curriculum DJING - Hip Hop for Life
// Tu guia en turntablism y manipulacion del sonido
import type { Lesson } from '@/types'

export const DJING_LESSONS: Lesson[] = [
  // ==================== NIVEL TOY ====================
  {
    id: 'djing-fundamentos',
    title: 'El Tocadiscos como Instrumento',
    description: 'Comprension del plato como generador de frecuencias, no como reproductor.',
    duration: '25 min',
    xpReward: 50,
    level: 'Toy',
    category: 'fundamentos',
    content: [
      { type: 'heading', content: 'Cambio de Mentalidad' },
      { type: 'diagram', content: 'Cómo funciona un tocadiscos: pastilla fonocaptora y tipos de agujas', imageUrl: 'https://img.youtube.com/vi/2eTUZE7YGCM/maxresdefault.jpg' },
      { type: 'text', content: 'El plato NO es un reproductor de musica. Es un INSTRUMENTO que genera frecuencias y te permite manipular el tiempo y el sonido en formas que ningun otro instrumento puede.' },
      { type: 'video_embed', content: 'Cómo funciona un tocadiscos: pastilla fonocaptora y tipos de agujas', videoId: '2eTUZE7YGCM' },
      { type: 'heading', content: 'La Cadena de Audio' },
      { type: 'list', content: 'Setup basico:', items: [
        'Platos (tornamesas) o controladores: La fuente de audio.',
        'Mezcladora (mixer): Controla volumen y EQ de cada canal.',
        'Crossfader: El "pulmon" de tus cortes, alterna entre canales.',
        'Monitoreo: Auriculares para preescuchar + monitores para el publico.'
      ]},
      { type: 'comparison', content: 'Analogico vs Digital', tableData: {
        header: ['Aspecto', 'Vinilo', 'Digital/Controlador'],
        rows: [
          ['Tacto', 'Autentico, resistencia real', 'Simulado'],
          ['Costo', 'Alto (platos + vinilos)', 'Medio-bajo'],
          ['Portabilidad', 'Dificil', 'Facil'],
          ['Aprendizaje', 'Curva pronunciada', 'Mas accesible'],
          ['Respeto OG', 'Maximo', 'Debe demostrarse']
        ]
      }},
      { type: 'tip', content: 'Mixxx es software gratuito que permite practicar sin inversion inicial. Ideal para nivel Toy.' }
    ],
    resources: [
      { type: 'video', title: 'How Turntables Work - Turntablism Explained', url: 'https://www.youtube.com/watch?v=2eTUZE7YGCM', description: 'El tocadiscos como instrumento musical: cómo funciona el pickup y la aguja' },
      { type: 'tool', title: 'Mixxx', url: 'https://mixxx.org/', description: 'Software DJ gratuito y open source' },
      { type: 'tool', title: 'Virtual DJ Home', url: 'https://www.virtualdj.com/download/', description: 'Version gratuita para practicar' }
    ]
  },
  {
    id: 'djing-baby-scratch',
    title: 'Baby Scratch y Memoria Muscular',
    description: 'El primer movimiento tecnico que todo DJ debe dominar.',
    duration: '30 min',
    xpReward: 55,
    level: 'Toy',
    category: 'tecnica',
    prerequisites: ['djing-fundamentos'],
    estimatedPracticeTime: '2 semanas',
    practicalExercises: [
      {
        id: 'baby-scratch-diario',
        type: 'physical',
        title: 'Baby Scratch Diario',
        instructions: 'Practica el baby scratch durante 15 minutos diarios por 2 semanas. El movimiento debe ser fluido, ritmico y natural.',
        duration: '15 min',
        frequency: 'diario',
        verificationMethod: 'timer'
      }
    ],
    content: [
      { type: 'heading', content: 'El Baby Scratch' },
      { type: 'diagram', content: 'Baby Scratch: el primer movimiento técnico del DJ', imageUrl: 'https://img.youtube.com/vi/_dbkZVeJkbg/maxresdefault.jpg' },
      { type: 'text', content: 'Tu primer movimiento tecnico: mover el vinilo adelante y atras con el crossfader ABIERTO, sin realizar cortes. Desarrolla la "memoria muscular" y sensibilidad en los dedos.' },
      { type: 'video_embed', content: 'Baby Scratch: técnica básica para aprender el primer movimiento del DJ', videoId: '_dbkZVeJkbg' },
      { type: 'heading', content: 'Tecnica Correcta' },
      { type: 'list', content: 'Pasos del baby scratch:', items: [
        '1. Coloca los dedos ligeramente sobre el vinilo, sin presionar demasiado',
        '2. Crossfader completamente abierto',
        '3. Empuja el disco hacia adelante (forward)',
        '4. Retrae el disco hacia atras (pull back)',
        '5. Mantén un ritmo constante, sincronizado con el beat'
      ]},
      { type: 'warning', content: 'No avances a tecnicas con crossfader hasta dominar el baby scratch. Es la base de TODO.' },
      { type: 'exercise', content: 'EJERCICIO: Practica baby scratch sobre un beat a 90 BPM. El scratch debe caer en tiempo con la caja (pulsos 2 y 4).' }
    ],
    resources: [
      { type: 'video', title: 'Baby Scratch Tutorial', url: 'https://www.youtube.com/watch?v=_dbkZVeJkbg', description: 'Tutorial basico de scratch' },
      { type: 'video', title: 'Baby Scratch: Memoria Muscular y Técnica Correcta', url: 'https://www.youtube.com/watch?v=r4d-_7kQ80c', description: 'Tutorial detallado con análisis de la posición de dedos y ritmo del baby scratch' }
    ]
  },

  // ==================== NIVEL APPRENTICE ====================
  {
    id: 'djing-beatmatching',
    title: 'Beatmatching Manual',
    description: 'Dominio de la igualacion de BPM sin ayuda de software.',
    duration: '40 min',
    xpReward: 70,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['djing-baby-scratch'],
    estimatedPracticeTime: '1 mes',
    content: [
      { type: 'heading', content: 'Por Que Manual?' },
      { type: 'diagram', content: 'Beatmatching manual: sincronización de BPM sin software', imageUrl: 'https://img.youtube.com/vi/XCawU6BE8P8/maxresdefault.jpg' },
      { type: 'text', content: 'El software hace sync automatico, pero un DJ de verdad debe dominar el beatmatching manual. Es como saber conducir con cambios manuales: te da control TOTAL y te prepara para situaciones donde la tecnologia falle.' },
      { type: 'video_embed', content: 'Beatmatching manual: sincronización de BPM por oído sin ayuda de software', videoId: 'XCawU6BE8P8' },
      { type: 'heading', content: 'El Proceso' },
      { type: 'list', content: 'Pasos del beatmatching:', items: [
        '1. Identifica el BPM de ambos tracks (usa el oido o el contador del software como referencia inicial).',
        '2. Ajusta el pitch/tempo del track entrante para acercarlo.',
        '3. Usa los auriculares: escucha el track entrante en un oido y el master en el otro.',
        '4. Empuja o frena el plato manualmente para sincronizar los bombos.',
        '5. Ajuste fino del pitch hasta que corran paralelos sin desviarse.'
      ]},
      { type: 'formula', content: 'Calculo de diferencia', formula: 'Si track A = 128 BPM y track B = 125 BPM, diferencia = 2.4%. Ajusta pitch +2.4% en track B.' },
      { type: 'exercise', content: 'EJERCICIO: Toma dos tracks del mismo genero con BPM similar (±3). Sincronizalos SIN mirar el contador de BPM del software. Solo oido y manos.' },
      { type: 'warning', content: 'No uses el boton SYNC durante el entrenamiento. Destruye tu desarrollo como DJ.' }
    ],
    resources: [
      { type: 'video', title: 'Beatmatching Tutorial', url: 'https://www.youtube.com/watch?v=XCawU6BE8P8', description: 'Tutorial de sincronizacion manual' },
      { type: 'video', title: 'Manual Beatmatching sin Sync - DJ Tutorial', url: 'https://www.youtube.com/watch?v=YaqAEcCchXw', description: 'Entrenamiento de beatmatching por oído sin ayuda de software' }
    ]
  },
  {
    id: 'djing-phrasing',
    title: 'Phrasing y Mezcla Armonica',
    description: 'Entender la estructura musical para transiciones invisibles.',
    duration: '35 min',
    xpReward: 65,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['djing-beatmatching'],
    content: [
      { type: 'heading', content: 'Phrasing' },
      { type: 'diagram', content: 'Phrasing y mezcla armónica: estructura musical de 4/8/16 compases', imageUrl: 'https://img.youtube.com/vi/Kn_1BSsz4Vw/maxresdefault.jpg' },
      { type: 'text', content: 'No basta con igualar el tempo. Debes entender las estructuras de 4, 8 y 16 compases para realizar transiciones INVISIBLES. El cambio debe ocurrir donde la musica lo pide naturalmente.' },
      { type: 'video_embed', content: 'Phrasing y estructura musical: cómo realizar transiciones invisibles con 4, 8 y 16 compases', videoId: 'Kn_1BSsz4Vw' },
      { type: 'list', content: 'Estructuras comunes:', items: [
        '4 compases: Unidad minima de cambio',
        '8 compases: Cambio de seccion tipico',
        '16 compases: Verso/estrofa completa',
        '32 compases: Seccion mayor (intro, outro)'
      ]},
      { type: 'heading', content: 'Mezcla Armonica' },
      { type: 'text', content: 'Las canciones tienen tonalidades. Mezclar canciones en tonalidades compatibles suena armonioso. Mezclar tonalidades incompatibles suena disonante.' },
      { type: 'tip', content: 'La rueda de Camelot es una herramienta visual para identificar tonalidades compatibles. Tonalidades adyacentes en la rueda mezclan bien.' },
      { type: 'exercise', content: 'EJERCICIO: Practica identificar el "uno" de cada frase de 8 compases. Todas tus entradas deben comenzar en el "uno".' }
    ],
    resources: [
      { type: 'video', title: 'Phrasing Explained', url: 'https://www.youtube.com/watch?v=Kn_1BSsz4Vw', description: 'Como entender la estructura' },
      { type: 'video', title: 'Harmonic Mixing y Camelot Wheel Explained', url: 'https://www.youtube.com/watch?v=ePxFvNGaBQk', description: 'Rueda de Camelot y mezcla armónica para transiciones perfectas' }
    ]
  },

  // ==================== NIVEL WRITER ====================
  {
    id: 'djing-scratches-basicos',
    title: 'Stab, Chirp, Transformer',
    description: 'Introduccion del crossfader en las tecnicas de scratch.',
    duration: '45 min',
    xpReward: 80,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['djing-baby-scratch'],
    estimatedPracticeTime: '1 mes',
    content: [
      { type: 'heading', content: 'Nivel Intermedio: El Crossfader' },
      { type: 'diagram', content: 'Stab, Chirp, Transformer: introducción del crossfader en el scratch', imageUrl: 'https://img.youtube.com/vi/4hVRMNJH3aY/maxresdefault.jpg' },
      { type: 'text', content: 'Ahora introduces el crossfader para cortar el sonido. Cada tecnica tiene un patron especifico de movimiento de disco + movimiento de fader.' },
      { type: 'video_embed', content: 'Transformer Scratch: introducción del crossfader en las técnicas intermedias', videoId: '4hVRMNJH3aY' },
      { type: 'glossary', content: 'Scratches intermedios', glossaryTerms: [
        { term: 'Stab', definition: 'Empuje adelante con fader cerrado, abrir al inicio del sonido, cerrar antes de retroceder. Resultado: solo escuchas el forward.' },
        { term: 'Chirp', definition: 'Similar al stab pero cerrando MAS rapido para un sonido "cortado", como un pajaro.' },
        { term: 'Transformer', definition: 'Disco lento + clics rapidos del fader, segmentando el sonido en rafagas. El clasico sonido "robotico".' }
      ]},
      { type: 'practice_routine', content: 'Rutina de scratches', routineItems: [
        { step: 'Baby scratch calentamiento', duration: '5 min', notes: 'Fluido y ritmico' },
        { step: 'Stabs en tiempo', duration: '10 min', notes: 'Forward en cada pulso' },
        { step: 'Chirps variando velocidad', duration: '10 min', notes: 'Rapido y cortado' },
        { step: 'Transformer sobre beat', duration: '10 min', notes: '4 clics por movimiento' }
      ]},
      { type: 'exercise', content: 'EJERCICIO: Dedica una semana a CADA tecnica antes de avanzar. Grabate y compara con tutoriales de referencia.' }
    ],
    resources: [
      { type: 'video', title: 'Transformer Scratch', url: 'https://www.youtube.com/watch?v=4hVRMNJH3aY', description: 'Tecnica del transformer' },
      { type: 'video', title: 'Chirp y Stab Scratch Tutorial', url: 'https://www.youtube.com/watch?v=WBhLLHbxLDk', description: 'Técnicas intermedias de scratch con crossfader: chirp, stab y sus variantes' }
    ]
  },
  {
    id: 'djing-flare',
    title: 'Flare y Scratches Avanzados',
    description: 'Tecnicas que definen al turntablista profesional.',
    duration: '50 min',
    xpReward: 90,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['djing-scratches-basicos'],
    estimatedPracticeTime: '2 meses',
    content: [
      { type: 'heading', content: 'El Flare' },
      { type: 'diagram', content: 'Flare y Crab: técnicas que definen al turntablista profesional', imageUrl: 'https://img.youtube.com/vi/PwW1l9b-KjY/maxresdefault.jpg' },
      { type: 'text', content: 'A diferencia del transformer, el flare comienza con el fader ABIERTO. Cierras brevemente para crear el corte, luego abres de nuevo. El disco se mueve continuamente.' },
      { type: 'video_embed', content: 'Flare Scratch: técnica avanzada que define al turntablista profesional', videoId: 'PwW1l9b-KjY' },
      { type: 'list', content: 'Tipos de flare:', items: [
        'Flare simple: Un clic por movimiento (2 sonidos por ciclo)',
        'Flare doble: Dos clics por movimiento (4 sonidos por ciclo)',
        'Orbit: Flares encadenados que crean un patron continuo'
      ]},
      { type: 'heading', content: 'El Crab' },
      { type: 'text', content: 'El Crab es la tecnica mas dificil de dominar. Usas 3-4 dedos (menique, anular, corazón, indice) golpeando el fader contra el pulgar. Genera 3-4 clics ULTRARAPIDOS en un solo movimiento.' },
      { type: 'warning', content: 'El Crab requiere MESES de practica. No te frustres si no sale al principio.' },
      { type: 'exercise', content: 'EJERCICIO DE DEDOS: Usa un ejercitador de dedos o pelota antiestres diariamente. La independencia de tendones es CRUCIAL para el Crab.' }
    ],
    resources: [
      { type: 'video', title: 'Flare Scratch', url: 'https://www.youtube.com/watch?v=PwW1l9b-KjY', description: 'Tutorial de flare' },
      { type: 'video', title: 'Crab Scratch Tutorial', url: 'https://www.youtube.com/watch?v=ZTPE0qdU5rk', description: 'Tutorial de DJ Angelo' }
    ]
  },

  // ==================== NIVEL OLD SCHOOL ====================
  {
    id: 'djing-historia',
    title: 'Los Pioneros: Herc, Flash, Theodore',
    description: 'Conocimiento obligatorio de los arquitectos que inventaron las tecnicas.',
    duration: '30 min',
    xpReward: 70,
    level: 'King',
    category: 'historia',
    prerequisites: ['knowledge-genesis'],
    content: [
      { type: 'heading', content: 'DJ Kool Herc y el Merry-Go-Round (1973)' },
      { type: 'diagram', content: 'Los pioneros del Hip Hop: DJ Kool Herc, Grandmaster Flash y Afrika Bambaataa', imageUrl: 'https://img.youtube.com/vi/82h6VTqA0B4/maxresdefault.jpg' },
      { type: 'text', content: 'En 1520 Sedgwick Avenue, Kool Herc descubrio que podia extender el "break" (interludio percusivo) indefinidamente usando dos copias del mismo disco de funk. Esta tecnica, llamada Merry-Go-Round, es el NACIMIENTO del breakbeat y, por ende, del Hip Hop.' },
      { type: 'video_embed', content: 'Los pioneros del Hip Hop: DJ Kool Herc, Grandmaster Flash y Afrika Bambaataa', videoId: '82h6VTqA0B4' },
      { type: 'heading', content: 'Los Tres Pilares' },
      { type: 'list', content: '', items: [
        'DJ Kool Herc: Inventor del Backspin y el Merry-Go-Round. Padre del Hip Hop.',
        'Grandmaster Flash: Innovador del crossfader y la precision tecnica. "Quick Mix Theory".',
        'Grand Wizard Theodore: Inventor accidental del Scratch en 1975 (su madre lo interrumpio y detuvo el disco con la mano).'
      ]},
      { type: 'timeline', content: 'Hitos del DJing', timelineEvents: [
        { year: 1973, event: 'Kool Herc inventa el Merry-Go-Round' },
        { year: 1975, event: 'Grand Wizard Theodore inventa el scratch' },
        { year: 1977, event: 'Grandmaster Flash perfecciona el Quick Mix' },
        { year: 1983, event: 'Herbie Hancock - Rockit lleva scratch al mainstream' },
        { year: 1991, event: 'Primer DMC World Championship' }
      ]},
      { type: 'heading', content: 'Los Sound Systems Jamaicanos' },
      { type: 'text', content: 'Los Sound Systems de Jamaica en los anos 50 son la RAIZ del DJing moderno. Kool Herc era jamaicano y trajo esta cultura al Bronx.' },
      { type: 'quote', content: '"Sin Kool Herc no hay Hip Hop. Sin Jamaica no hay Kool Herc."' }
    ],
    resources: [
      { type: 'video', title: 'DJ Pioneers: Kool Herc, Grandmaster Flash & Afrika Bambaataa', url: 'https://www.youtube.com/watch?v=82h6VTqA0B4', description: 'Historia de los pioneros del DJing y su impacto en el hip hop' },
      { type: 'documentary', title: 'El origen del Hip Hop', url: 'https://www.youtube.com/watch?v=fSbPeOi1xMs', description: 'Minidocumental historico' }
    ]
  },
  {
    id: 'djing-produccion',
    title: 'Beat Making y Sampling',
    description: 'Crear beats originales usando samples.',
    duration: '45 min',
    xpReward: 85,
    level: 'King',
    category: 'practica',
    content: [
      { type: 'heading', content: 'El Arte del Sampling' },
      { type: 'diagram', content: 'Cómo hacer tu primer beat en FL Studio: producción de Hip Hop', imageUrl: 'https://img.youtube.com/vi/N5_eFmUdh1o/maxresdefault.jpg' },
      { type: 'text', content: 'El sampling es tomar fragmentos de canciones existentes y transformarlos en algo nuevo. Es la base de la produccion Hip Hop desde sus origenes.' },
      { type: 'video_embed', content: 'Cómo hacer tu primer beat en FL Studio: producción de Hip Hop', videoId: 'N5_eFmUdh1o' },
      { type: 'list', content: 'Proceso basico:', items: [
        '1. Crate digging: Buscar discos con buenos breaks/melodias',
        '2. Identificar el fragmento a samplear',
        '3. Extraer y limpiar el sample',
        '4. Manipular: cambiar pitch, tempo, cortar, loopear',
        '5. Anadir drums, bajo, elementos propios'
      ]},
      { type: 'heading', content: 'Herramientas Gratuitas' },
      { type: 'list', content: 'Software para empezar:', items: [
        'BandLab: DAW completo online y gratuito',
        'LMMS: Alternativa gratuita a FL Studio',
        'Audacity: Editor de audio basico',
        'Looperman: Biblioteca de samples gratuitos'
      ]},
      { type: 'warning', content: 'El sampling tiene implicaciones legales. Para uso comercial necesitas clearance o samples libres de derechos.' },
      { type: 'exercise', content: 'EJERCICIO: Crea un beat de 16 compases usando solo samples gratuitos de Looperman. Debe tener: drums, bajo, melodia y al menos un sample vocal.' }
    ],
    resources: [
      { type: 'video', title: 'Beat Making for Beginners - Hip Hop Production', url: 'https://www.youtube.com/watch?v=N5_eFmUdh1o', description: 'Tutorial de producción de beats y sampling para DJs' },
      { type: 'tool', title: 'BandLab', url: 'https://www.bandlab.com/', description: 'DAW gratuito' },
      { type: 'tool', title: 'Looperman', url: 'https://www.looperman.com/', description: 'Samples gratuitos' }
    ]
  },

  // ==================== NIVEL KING ====================
  {
    id: 'djing-beat-juggling',
    title: 'Beat Juggling de Elite',
    description: 'La tecnica que separa al DJ de club del Turntablist profesional.',
    duration: '50 min',
    xpReward: 120,
    level: 'Legend',
    category: 'tecnica',
    prerequisites: ['djing-flare'],
    estimatedPracticeTime: '6 meses',
    content: [
      { type: 'heading', content: 'Que es Beat Juggling?' },
      { type: 'diagram', content: 'Beat Juggling de élite: la técnica que separa al DJ de club del turntablista', imageUrl: 'https://img.youtube.com/vi/8uLXqNcXn3k/maxresdefault.jpg' },
      { type: 'text', content: 'Beat Juggling consiste en crear ritmos TOTALMENTE NUEVOS utilizando dos vinilos (generalmente iguales). Deconstruyes una cancion y la recompones EN VIVO, creando sincopas y patrones que desafian el pulso original.' },
      { type: 'video_embed', content: 'Beat Juggling de élite: tutorial de campeón mundial DMC', videoId: '8uLXqNcXn3k' },
      { type: 'heading', content: 'Tecnicas de Beat Juggling' },
      { type: 'list', content: 'Patrones basicos:', items: [
        'Echo: Repetir el mismo fragmento alternando entre platos',
        'Stutter: Crear efecto de tartamudeo cortando y reiniciando',
        'Roll: Rodar sobre un fragmento creando un loop en vivo',
        'Phrase extension: Extender o acortar frases musicales'
      ]},
      { type: 'formula', content: 'Precision requerida', formula: 'A 90 BPM, un pulso = 0.66 seg. Semicorchea = 0.16 seg. Crab de 4 clics = 41 milisegundos por clic.' },
      { type: 'warning', content: 'El Beat Juggling requiere MESES de practica dedicada. No hay atajos. Si no estas dispuesto a invertir 2+ horas diarias, este nivel no es para ti.' }
    ],
    resources: [
      { type: 'video', title: 'Beat Juggling - DMC Champ', url: 'https://www.youtube.com/watch?v=8uLXqNcXn3k', description: 'Tutorial de campeon mundial' },
      { type: 'video', title: 'Beat Juggling Basics - Skratch School', url: 'https://www.youtube.com/watch?v=kkewLEraVm4', description: 'Tutorial básico de beat juggling: backspins, loops y sincronización de dos platos' }
    ]
  },
  {
    id: 'djing-ttm',
    title: 'Notacion TTM Profesional',
    description: 'El sistema de notacion universal para turntablism.',
    duration: '45 min',
    xpReward: 100,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['djing-beat-juggling'],
    content: [
      { type: 'heading', content: 'Turntablist Transcription Method' },
      { type: 'diagram', content: 'Cómo hacer el Chirp Scratch: técnica de scratching para DJ', imageUrl: 'https://img.youtube.com/vi/vXNOZCm7_yA/maxresdefault.jpg' },
      { type: 'text', content: 'El TTM es un sistema de notacion grafica donde el eje vertical representa el movimiento del disco y el horizontal el tiempo. Permite "leer" y "escribir" solos de scratch como partituras.' },
      { type: 'video_embed', content: 'Cómo hacer el Chirp Scratch: técnica de scratching para DJ', videoId: 'vXNOZCm7_yA' },
      { type: 'list', content: 'Elementos del TTM:', items: [
        'Linea horizontal: Tiempo, dividido en pulsos',
        'Curva ascendente: Disco hacia adelante (forward)',
        'Curva descendente: Disco hacia atras (pull back)',
        'Linea gruesa: Fader abierto (sonido)',
        'Linea fina/punteada: Fader cerrado (silencio)'
      ]},
      { type: 'heading', content: 'Aplicaciones del TTM' },
      { type: 'text', content: 'Con TTM puedes: documentar tus propias rutinas, estudiar rutinas de campeones, comunicar ideas a otros DJs, y analizar tecnicas frame por frame.' },
      { type: 'exercise', content: 'EJERCICIO: Transcribe un scratch basico (baby scratch + chirp) usando notacion TTM. Luego transcribe 8 compases de una rutina de DMC.' }
    ],
    resources: [
      { type: 'video', title: 'TTM Notation Explained - Turntable Technique Markings', url: 'https://www.youtube.com/watch?v=vXNOZCm7_yA', description: 'Introducción al sistema de notación TTM para scratching' },
      { type: 'document', title: 'TTM en Espanol', url: 'https://www.ttm-dj.com/TTM_Castellano.pdf', description: 'Sistema de notacion traducido' }
    ]
  },

  // ==================== LECCIONES AVANZADAS (del Manual Profesional) ====================
  {
    id: 'djing-ambidestreza',
    title: 'Neurología de la Ambidestreza: 2-Bar Q&A Drill',
    description: 'Comprende la lateralidad DJ y entrena la ambidestreza neuromotora con el ejercicio más efectivo del turntablismo.',
    duration: '35 min',
    xpReward: 75,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['djing-scratch-basico'],
    estimatedPracticeTime: '8 semanas de entrenamiento bilateral',
    content: [
      { type: 'heading', content: 'La Lateralidad en el Turntablismo' },
      { type: 'diagram', content: '¿Qué mano usar en el crossfader? Técnica de scratching ambidiestro', imageUrl: 'https://img.youtube.com/vi/8PrEulo7JDU/maxresdefault.jpg' },
      { type: 'text', content: 'Todo DJ desarrolla una asimetría natural: algunos dominan la "mano del disco" (mayor fluidez, fraseo musical, estilo), otros la "mano del fader" (precisión rítmica quirúrgica, velocidad de corte). Ninguna es superior — son capacidades complementarias.' },
      { type: 'video_embed', content: '¿Qué mano usar en el crossfader? Técnica de scratching ambidiestro', videoId: '8PrEulo7JDU' },
      { type: 'comparison', content: 'Mano dominante: disco vs. fader', tableData: {
        header: ['Aspecto', 'Dominancia en disco', 'Dominancia en fader'],
        rows: [
          ['Fortaleza', 'Fluidez expresiva y fraseo musical', 'Métrica milimétrica y velocidad de corte'],
          ['Estilo resultante', 'Scratcher melódico y expresivo', 'Percusionista técnico y matemático'],
          ['Riesgo', 'Ritmo menos preciso', 'Fraseo menos musical'],
          ['Corrección', 'Entrenar fader con metrónomo', 'Entrenar disco con ejercicios melódicos'],
        ]
      }},
      { type: 'tip', content: 'El modo "hamster" (señales del fader invertidas en el mixer) es una reprogramación mental completa. Requiere semanas de adaptación pero puede liberar asimetrías musculares.' },
      { type: 'heading', content: '2-Bar Q&A Drill: El Ejercicio Mandatorio' },
      { type: 'text', content: 'El "2-Bar Q&A Drill" es el ejercicio más efectivo para desarrollar ambidestreza real. No basta con aislar músculos; el cerebro debe aprender a codificar secuencias complejas en ambos hemisferios corporales.' },
      { type: 'formula', content: 'Protocolo del 2-Bar Q&A Drill', formula: 'PREGUNTA: Ejecuta tu secuencia de scratch favorita (2 compases) con tu mano dominante. Sin perder el beat. RESPUESTA: Replica inmediatamente la misma secuencia exacta —mismo ritmo, mismo empuje, misma técnica— con tu mano NO dominante. Repetir 20 veces por sesión.' },
      { type: 'practice_routine', content: 'Plan de 8 semanas para ambidestreza DJ', routineItems: [
        { step: 'Semanas 1-2 - Baby Scratch bilateral', duration: '20 min diarios', notes: 'Solo mano no dominante en disco. Sincronía básica con fader.' },
        { step: 'Semanas 3-4 - Transformer bilateral', duration: '25 min diarios', notes: 'Transformer con mano no dominante en fader. Cambiar config de setup.' },
        { step: 'Semanas 5-6 - 2-Bar Q&A formal', duration: '30 min diarios', notes: 'Protocolo completo: Pregunta dominante → Respuesta no dominante en loop.' },
        { step: 'Semanas 7-8 - Rutinas simétricas', duration: '30 min diarios', notes: 'Crear frases completas que funcionen igual en ambas manos.' },
      ]},
      { type: 'exercise', content: 'EJERCICIO SEMANAL: Elige un scratch que ya domines bien. Grábate ejecutándolo con tu mano dominante. Luego grábate intentándolo con la no dominante. Compara y trabaja el gap.' }
    ],
    resources: [
      { type: 'video', title: 'DJ Two Hand Scratch - Ambidexterity Training', url: 'https://www.youtube.com/watch?v=8PrEulo7JDU', description: 'Técnicas de scratching bilateral para desarrollar ambidestreza' },
      { type: 'document', title: 'Reddit Turntablists', url: 'https://www.reddit.com/r/Turntablists/', description: 'Comunidad con consejos de práctica bilateral' }
    ]
  },

  {
    id: 'djing-flare-crab',
    title: 'Flare y Crab: Biomecánica del Scratch Avanzado',
    description: 'Domina los scratches más técnicos: la física del phantom click, la ingeniería tensional del Crab y los combos Boomerang y Autobahn.',
    duration: '50 min',
    xpReward: 100,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['djing-scratch-basico'],
    estimatedPracticeTime: '3-4 semanas por técnica',
    content: [
      { type: 'heading', content: 'Taxonomía del Scratch: Del Baby al Combo' },
      { type: 'diagram', content: 'Flare y Crab: biomecánica avanzada del phantom click y técnica tensional', imageUrl: 'https://img.youtube.com/vi/LBPpww37_f4/maxresdefault.jpg' },
      { type: 'comparison', content: 'Clasificación de técnicas de scratch', tableData: {
        header: ['Categoría', 'Técnica', 'Pionero', 'Mecánica'],
        rows: [
          ['Sin Fader', 'Baby Scratch', 'Grand Wizzard Theodore', 'Movimiento armónico adelante/atrás simétrico sin crossfader'],
          ['Sin Fader', 'Tear Scratch', 'Múltiples pioneros', 'Desplazamiento asimétrico: empuje + retorno en 2 etapas (3 sílabas tonales)'],
          ['Fader Cerrado', 'Transformer', 'DJ Jazzy Jeff / Cash Money', 'Estado reposo = silencio. Ataques percusivos rápidos del fader sobre disco lento'],
          ['Fader Abierto', 'Chirp', 'DJ Jazzy Jeff', 'Avance fader abierto → cierre en ápice → retroceso cerrado → apertura al final'],
          ['Combinado', 'Flare', 'DJ Flare / DJ Q-Bert', 'Fader abierto con clics internos. Explota el "phantom click" inercial'],
          ['Combinado', 'Crab', 'DJ Q-Bert / ISP', '4 dedos en secuencia rápida contra resistencia del pulgar = ráfaga ametralladora'],
          ['Combo Avanzado', 'Autobahn', 'DJ Rafik', '9 notas en un ciclo: estructura de tresillos en métrica novenaria'],
        ]
      }},
      { type: 'heading', content: 'El Flare: El "Phantom Click"' },
      { type: 'text', content: 'El Flare explota un fenómeno físico único: cuando la mano invierte la dirección del disco, hay una fracción de segundo de velocidad cero (inercia cero). Este "phantom click" — silencio natural en el ápice — el oído lo percibe como un corte limpio idéntico al del crossfader, aunque esté completamente abierto.' },
      { type: 'video_embed', content: '15 Levels of Turntable Scratching: progresión visual de técnicas avanzadas', videoId: 'LBPpww37_f4' },
      { type: 'glossary', content: 'Variantes del Flare', glossaryTerms: [
        { term: '1-Click Flare (Base)', definition: 'Un clic físico en el trayecto de ida + phantom clicks en ápices = 4 notas totales por ciclo completo. Ratio eficiencia/esfuerzo máximo.' },
        { term: 'Orbit (2-Click Flare)', definition: 'Dos clics físicos en ida + dos en vuelta + phantom clicks de extremos = 6 notas perfectamente segmentadas por ciclo.' },
        { term: '3-Click Flare', definition: 'Prodigio de tensión de muñeca. Produce 8 notas completas por ciclo rotacional.' },
        { term: 'Swing Flare', definition: 'Inyecta groove de tresillo alterando asimétricamente el espacio entre clics. Carácter rítmico orgánico y funkero.' },
      ]},
      { type: 'heading', content: 'El Crab: Ingeniería Tensional de Alta Frecuencia' },
      { type: 'text', content: 'El Crab responde al mismo problema que el trémolo en guitarra flamenca: generar notas staccato más rápido que el límite del reflejo de la muñeca. El pulgar funciona como resorte; los 4 dedos (meñique → anular → medio → índice) golpean secuencialmente rebotando contra esa resistencia. Resultado: ráfaga de 4 cortes en milisegundos.' },
      { type: 'practice_routine', content: 'Progresión de entrenamiento para el Crab', routineItems: [
        { step: 'Semana 1 - Crab de 2 dedos', duration: '15 min diarios', notes: 'Solo índice + medio contra pulgar. Sincronizar con kick del beat.' },
        { step: 'Semana 2 - Crab de 3 dedos', duration: '20 min diarios', notes: 'Añadir anular. Mantener ritmo constante.' },
        { step: 'Semana 3 - Crab de 4 dedos', duration: '25 min diarios', notes: 'Meñique completo. Velocidad progresiva.' },
        { step: 'Semana 4 - Crab sobre loops', duration: '30 min diarios', notes: 'Integrar Crab en frases musicales de 2 compases.' },
      ]},
      { type: 'heading', content: 'El Autobahn: 9 Notas en Tresillos' },
      { type: 'formula', content: 'Fórmula del Autobahn', formula: 'Fwd Slice(2) + Fwd Dice(1) + Fwd Slice(2) + Fwd Dice(1) + Fwd Slice(2) + Rev Dice(1) = 9 notas. La estructura novenaria obliga a pensar en tresillos (3+3+3), creando poliritmia sobre el 4/4 del hip hop.' },
      { type: 'warning', content: 'El Autobahn crea disonancia cognitiva severa porque su métrica 9 choca con el compás 4/4. Es normal tardar semanas en sentirlo natural sobre el beat.' },
      { type: 'exercise', content: 'EJERCICIO: Practica el Autobahn a 60 BPM metrónomo hasta que las 9 notas caigan perfectas. Sube a 80 BPM. Grábate y analiza la regularidad de cada nota.' }
    ],
    resources: [
      { type: 'video', title: 'DJ Q-Bert - Filosofia del Scratch', url: 'https://www.youtube.com/watch?v=-unO0pug7nw', description: 'Perspectiva filosófica del turntablismo' },
      { type: 'video', title: '15 Levels of Turntable Scratching (WIRED)', url: 'https://www.youtube.com/watch?v=LBPpww37_f4', description: 'Progresión visual de técnicas' },
    ]
  },

  {
    id: 'djing-beat-juggling',
    title: 'Beat Juggling: Recomposición Estructural',
    description: 'Aprende a descomponer y reensamblar ritmos en tiempo real con dos platos: el arte del malabarismo temporal.',
    duration: '55 min',
    xpReward: 100,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['djing-flare-crab', 'djing-ambidestreza'],
    estimatedPracticeTime: '2-3 meses de práctica intensiva',
    content: [
      { type: 'heading', content: 'Qué es el Beat Juggling' },
      { type: 'diagram', content: 'Beat Juggling: descomposición y reensamblaje de ritmos en tiempo real con dos platos', imageUrl: 'https://img.youtube.com/vi/kkewLEraVm4/maxresdefault.jpg' },
      { type: 'text', content: 'El Beat Juggling NO es mezclar. Es recomponer. Con dos tocadiscos y copias del mismo disco, desfragmentas y reensamblas la obra original — presentando al público una composición rítmica que no existe en ninguno de los dos vinilos por separado.' },
      { type: 'video_embed', content: 'Beat Juggling Basics: tutorial esencial de backspins, loops y sincronización de dos platos', videoId: 'kkewLEraVm4' },
      { type: 'quote', content: '"El beat juggler trata el tocadiscos como un percusionista trata su batería. El bombo de un plato, la caja del otro." — Steve Dee, pionero del beat juggling' },
      { type: 'glossary', content: 'Bloques constructivos del Beat Juggling', glossaryTerms: [
        { term: 'Backspin', definition: 'Regresa manualmente el disco a un punto anterior con un giro rápido hacia atrás. Permite repetir un fragmento inmediatamente.' },
        { term: 'Stab (punción)', definition: 'Toca brevemente un elemento del disco y lo silencias antes de que siga reproduciendo. Crea percusión puntual.' },
        { term: 'Loop manual', definition: 'Combinas backspins de ambos platos para crear un loop infinito de un fragmento que originalmente solo duraba 1 beat.' },
        { term: 'Phase Shift', definition: 'Desplazas uno de los platos fracciones de beat para crear nuevas relaciones rítmicas entre los mismos samples.' },
      ]},
      { type: 'comparison', content: 'Beat Juggling vs. Scratch: diferencias fundamentales', tableData: {
        header: ['Aspecto', 'Scratching', 'Beat Juggling'],
        rows: [
          ['Escala temporal', 'Micro (milisegundos, fonemas)', 'Macro (compases, estructuras)'],
          ['Material', 'Cualquier muestra corta', 'Idealmente copia gemela del mismo disco'],
          ['Objetivo', 'Melodía, percusión, efecto tímbrico', 'Nuevo ritmo inexistente en el original'],
          ['Complejidad cognitiva', 'Coordinación mano-fader', 'Gestión de dos platos simultáneamente'],
          ['Pioneros', 'Q-Bert, Mix Master Mike', 'Steve Dee, X-Ecutioners'],
        ]
      }},
      { type: 'practice_routine', content: 'Protocolo de aprendizaje progresivo', routineItems: [
        { step: 'Mes 1 Fundamentos - Backspin preciso', duration: '30 min diarios', notes: 'Practica llevar el disco exactamente al downbeat. Sin cuantización: pulso humano.' },
        { step: 'Mes 1 Fundamentos - Stab en tiempo', duration: '20 min diarios', notes: 'Golpea el bombo del disco y siléncialo inmediatamente. Crear hi-hat con stabs.' },
        { step: 'Mes 2 Coordinación - Loop manual de 1 compás', duration: '40 min diarios', notes: 'Plato A reproduce. Plato B backspin al inicio mientras A suena. Intercambio continuo.' },
        { step: 'Mes 3 Composición - Sesión de juggling libre', duration: '1 hora diaria', notes: 'Crear una "composición" de 32 compases. Grabarla. Evaluarla. Mejorarla.' },
      ]},
      { type: 'exercise', content: 'EJERCICIO FUNDAMENTAL: Toma "Apache" de Incredible Bongo Band. Haz una copia idéntica en dos platos. Practica extender el break de 4 compases a 8, luego a 16, usando solo backspins. Este es el ejercicio que DJ Kool Herc hacía en 1973.' }
    ],
    resources: [
      { type: 'video', title: 'Beat Juggling Basics - Skratch School', url: 'https://www.youtube.com/watch?v=kkewLEraVm4', description: 'Tutorial básico esencial' },
      { type: 'video', title: 'Ultimate Beat Juggle Tutorial #1', url: 'https://www.youtube.com/watch?v=f5CjtXt5XW0', description: 'Tutorial completo con progresión' },
    ]
  },

  {
    id: 'djing-harmonic-mixing',
    title: 'Harmonic Mixing y Sistema Camelot',
    description: 'Mezcla en clave: comprende la rueda de Camelot y cómo las transiciones armónicas crean sets fluidos e impactantes.',
    duration: '40 min',
    xpReward: 75,
    level: 'Legend',
    category: 'teoria',
    prerequisites: ['djing-beat-juggling'],
    estimatedPracticeTime: '1 mes para internalizar el sistema',
    content: [
      { type: 'heading', content: 'Por Qué las Claves Importan' },
      { type: 'diagram', content: 'Harmonic Mixing y sistema Camelot: mezcla en clave para transiciones perfectas', imageUrl: 'https://img.youtube.com/vi/ePxFvNGaBQk/maxresdefault.jpg' },
      { type: 'text', content: 'Mezclar en clave significa que dos canciones están en tonalidades musicalmente compatibles. Cuando las claves chocan, el resultado es disonancia: algo "suena mal" aunque los BPM estén perfectos. El Harmonic Mixing elimina ese problema.' },
      { type: 'video_embed', content: 'Harmonic Mixing para principiantes: explicación visual completa del sistema Camelot', videoId: 'ePxFvNGaBQk' },
      { type: 'text', content: 'El sistema Camelot asigna un número (1-12) y una letra (A = menor, B = mayor) a cada tonalidad musical. Las tonalidades compatibles para mezclar son: misma clave, ±1 número (vecinos), y misma letra diferente número (relativas).' },
      { type: 'comparison', content: 'Movimientos compatibles en el sistema Camelot', tableData: {
        header: ['Movimiento', 'Ejemplo', 'Resultado auditivo', 'Dificultad'],
        rows: [
          ['Misma clave', '8A → 8A', 'Transición perfectamente fluida, invisible', 'Fácil'],
          ['±1 número', '8A → 9A o 7A', 'Transición natural, ligero cambio de energía', 'Fácil'],
          ['Mismo número, diferente letra', '8A → 8B', 'Cambio mayor/menor, dramático pero compatible', 'Medio'],
          ['+7 números (dominante)', '8A → 3A', 'Subida de tensión, efectivo en drops', 'Medio'],
          ['Salto libre', '8A → 5B', 'Alto riesgo de disonancia', 'Difícil'],
        ]
      }},
      { type: 'glossary', content: 'Vocabulario del Harmonic Mixing', glossaryTerms: [
        { term: 'Key (Tonalidad)', definition: 'La "casa" musical de una canción. Determina qué notas suenan bien juntas.' },
        { term: 'Mixed In Key', definition: 'Software que analiza tonalidades automáticamente y asigna etiquetas Camelot. Herramienta estándar profesional.' },
        { term: 'Energy Boost', definition: 'Subir +7 posiciones en Camelot para crear tensión y anticipación antes de un drop.' },
        { term: 'Perfect Match', definition: 'Misma clave exacta. La transición más invisible posible.' },
      ]},
      { type: 'tip', content: 'Usa Mixed In Key o rekordbox para analizar tu biblioteca. Etiqueta todas tus canciones con su código Camelot. En 2 semanas tu set sonará 10 veces más profesional.' },
      { type: 'practice_routine', content: 'Plan para dominar el Harmonic Mixing', routineItems: [
        { step: 'Semana 1 - Análisis de biblioteca', duration: '2-3 horas total', notes: 'Analiza todas tus canciones con Mixed In Key o rekordbox. Etiquétalas.' },
        { step: 'Semana 2 - Mezclas en misma clave', duration: '1 hora diaria', notes: 'Solo mezcla canciones con el mismo código Camelot exacto.' },
        { step: 'Semana 3 - Movimientos ±1', duration: '1 hora diaria', notes: 'Practica transiciones entre vecinos inmediatos en la rueda.' },
        { step: 'Semana 4 - DJ Set completo armónico', duration: '2 horas', notes: 'Prepara un set de 45 min donde CADA transición sea harmónicamente correcta.' },
      ]},
      { type: 'exercise', content: 'EJERCICIO: Elige 10 canciones de tu biblioteca. Analiza su clave. Construye una "cadena" armónica donde cada canción fluya a la siguiente sin disonancia.' }
    ],
    resources: [
      { type: 'video', title: 'Harmonic Mixing para Principiantes', url: 'https://www.youtube.com/watch?v=ePxFvNGaBQk', description: 'Explicación visual completa del sistema' },
      { type: 'video', title: 'Mix In Key con la Rueda Camelot', url: 'https://www.youtube.com/watch?v=1U40_W2nS3w', description: 'Tutorial práctico de Scratch DJ Academy' },
    ]
  },

  // ==================== LECCIONES NUEVAS (del Tratado Avanzado) ====================
  {
    id: 'djing-historia-tecnica',
    title: 'Génesis del Turntablismo: Del Sound System al Instrumento',
    description: 'Historia documentada de la evolución técnica del DJ: desde los sound systems jamaicanos hasta el turntablismo como disciplina instrumental virtuosa.',
    duration: '35 min',
    xpReward: 75,
    level: 'Writer',
    category: 'historia',
    prerequisites: ['djing-historia'],
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'La Raíz Jamaicana: Los Sound Systems' },
      { type: 'diagram', content: 'Génesis del turntablismo: del sound system jamaicano al instrumento musical', imageUrl: 'https://img.youtube.com/vi/jcOUYOg-dAM/maxresdefault.jpg' },
      { type: 'text', content: 'El turntablismo moderno no nació en el Bronx: nació en Jamaica. A finales de los años 50, los sound systems jamaicanos eran competiciones de audio en espacios abiertos donde operadores rivalizaban por tener el equipo más potente, los discos más exclusivos y la presentación más cautivadora. DJ Kool Herc —nacido en Kingston, Jamaica— trajo esta cultura al Bronx cuando su familia emigró en 1967. Sin los sound systems jamaicanos, no existe el Hip Hop.' },
      { type: 'video_embed', content: 'SCRATCH (2001): el documental definitivo del turntablismo por Doug Pray', videoId: 'jcOUYOg-dAM' },
      { type: 'heading', content: 'La Técnica Merry-Go-Round (1973)' },
      { type: 'text', content: 'El 11 de agosto de 1973, en 1520 Sedgwick Avenue, Bronx, Kool Herc celebró una fiesta de regreso a clases donde ejecutó por primera vez la técnica que cambiaría la música para siempre. Herc observó que los bailarines enloquecían durante los "breaks" instrumentales de los discos de funk —los momentos donde la batería y la percusión dominaban sin voces ni melodía. Usando dos copias idénticas del mismo disco, extendió ese break indefinidamente alternando entre los dos platos mediante backspins. Esto se llamó el Merry-Go-Round.' },
      { type: 'list', content: 'Los tres descubrimientos fundacionales de 1973-1977:', items: [
        'Backspin (Kool Herc, 1973): Girar el disco hacia atrás rápidamente para regresar al inicio del break. El primer gesto técnico del DJing.',
        'Scratch (Grand Wizard Theodore, 1975): Al frotar accidentalmente el disco bajo la aguja, Theodore descubrió que generaba un nuevo sonido rítmico. El nacimiento del scratch.',
        'Quick Mix Theory (Grandmaster Flash, 1977): Flash sistematizó el proceso de mezcla con precisión milimétrica, convirtiendo el arte en una técnica enseñable.'
      ]},
      { type: 'heading', content: 'La Transición: De Programador a Instrumentista' },
      { type: 'text', content: 'El DJ hasta los años 70 era un "programador musical": seleccionaba canciones y las reproducía en secuencia. La evolución técnica de Herc, Theodore y Flash transformó al DJ en un ejecutante instrumental activo. El momento de cristalización global llegó en los Grammy de 1984, cuando Grand Mixer DXT ejecutó rutinas de scratch en vivo con Herbie Hancock en "Rockit" ante millones de espectadores de televisión. Mix Master Mike describió ese momento como la epifanía que reveló al mundo que el tocadiscos era un instrumento musical completo.' },
      { type: 'comparison', content: 'Evolución técnica por décadas', tableData: {
        header: ['Década', 'Técnica dominante', 'Figuras clave', 'Impacto'],
        rows: [
          ['1970s', 'Backspin, Merry-Go-Round, Baby Scratch', 'Kool Herc, Grand Wizard Theodore, Grandmaster Flash', 'Nacimiento del Hip Hop y del breakbeat'],
          ['1980s', 'Transformer, Chirp, mezclas de club', 'DJ Jazzy Jeff, Cash Money, DJ Cheese', 'El scratch llega al mainstream y al estudio'],
          ['1990s', 'Flare, Crab, Beat Juggling, TTM', 'DJ Q-Bert, Mix Master Mike, ISP, X-Ecutioners', 'Nace el turntablism como disciplina instrumental'],
          ['2000s', 'Autobahn, combos avanzados, DVS', 'DJ Craze, DJ Rafik, DJ Shadow', 'Sistematización académica y competiciones globales'],
        ]
      }},
      { type: 'heading', content: 'El Documental Imprescindible: "Scratch" (2001)' },
      { type: 'text', content: 'El documental "Scratch" (2001) dirigido por Doug Pray es el documento histórico definitivo del turntablismo. Organizado en capítulos como "Elements", "Rockit", "Turntablism", "Battling" y "Digging", la película traza la línea evolutiva desde el nacimiento del género hasta la explosión del turntablismo como movimiento vanguardista. Es visualización obligatoria para cualquier DJ que aspire a entender la profundidad de su disciplina.' },
      { type: 'tip', content: 'Ver "Scratch" (2001) completo antes de esta lección te dará contexto emocional e histórico que ningún texto puede transmitir. Está disponible en YouTube (referencia en recursos).' },
      { type: 'exercise', content: 'EJERCICIO: Investiga y documenta la cadena de influencia: Jamaica → Bronx → Mundo. Escribe 5 conexiones específicas entre los sound systems jamaicanos y las técnicas que hoy practicas. ¿Qué elementos sobrevivieron intactos? ¿Qué evolucionó?' }
    ],
    resources: [
      { type: 'video', title: 'SCRATCH (2001) - Documental completo del turntablismo', url: 'https://www.youtube.com/watch?v=jcOUYOg-dAM', description: 'El documental definitivo del turntablismo por Doug Pray' },
      { type: 'video', title: 'DJ Pioneers: Kool Herc, Grandmaster Flash & Afrika Bambaataa', url: 'https://www.youtube.com/watch?v=82h6VTqA0B4', description: 'Historia documentada de los tres pilares fundadores del Hip Hop' },
      { type: 'video', title: 'Turntable Tutorial - Getting Started in Turntablism', url: 'https://www.youtube.com/watch?v=rM8q1bWcEbg', description: 'Introducción histórica y técnica para situar el aprendizaje en contexto' },
    ]
  },

  {
    id: 'djing-kinestesia',
    title: 'Kinestesia y Neuromotricidad del Turntablista',
    description: 'Neurología del movimiento y biomecánica aplicada al turntablismo: cómo el cerebro aprende movimientos complejos y cómo acelerar ese proceso.',
    duration: '40 min',
    xpReward: 100,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['djing-flare-crab', 'djing-ambidestreza'],
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'La Neurología del Movimiento Complejo' },
      { type: 'diagram', content: 'Kinestesia y neuromotricidad: biomécanica de la mano del disco y el fader', imageUrl: 'https://img.youtube.com/vi/ATKps4oVgcw/maxresdefault.jpg' },
      { type: 'text', content: 'Cada técnica de scratch que dominas no es solo "destreza manual": es una red neuronal codificada en tu corteza motora. El cerebro aprende movimientos complejos mediante un proceso en tres fases: fase cognitiva (pensar en cada movimiento conscientemente), fase asociativa (reducir errores, automatizar partes) y fase autónoma (ejecución sin pensamiento consciente, memoria muscular real). El objetivo de toda práctica es mover los movimientos de la fase cognitiva a la autónoma.' },
      { type: 'video_embed', content: '¿Con qué mano rasgar? Análisis de lateralidad y dominancia en el turntablismo', videoId: 'ATKps4oVgcw' },
      { type: 'heading', content: 'Biomecánica de la Mano del Disco' },
      { type: 'text', content: 'El error pedagógico más común en el turntablismo es usar las articulaciones grandes (hombro, codo) para mover el disco. La investigación biomecánica indica que casi toda la rotación controlada debe originarse en las falanges de los dedos y la articulación de la muñeca. Esto reduce la latencia inercial del peso del brazo y permite respuesta acústica inmediata y quirúrgica.' },
      { type: 'list', content: 'Configuración óptima de la mano del disco:', items: [
        'Dedo medio: asume el vector principal de tracción direccional.',
        'Índice y anular: apoyo estabilizador sobre el vinilo, firmemente plantados.',
        'Pulgar y meñique: libres de tensión, flotando sin presión vertical.',
        'Presión sobre el vinilo: mínima. Exceso de presión aumenta fricción con el slipmat y distorsiona el torque del motor.',
        'Sticker de referencia: marcar las 12 o las 3 en punto del disco para orientación visual al hacer backspins.'
      ]},
      { type: 'heading', content: 'Biomecánica del Crossfader' },
      { type: 'text', content: 'La mano del fader opera bajo principios completamente distintos a la mano del disco. Para técnicas de alta velocidad (Crab, Autobahn), el corte on/off debe activarse en la fracción de milímetro exacta en que el fader abandona el borde del riel. Un espacio muerto (cut-in distance) excesivo hace físicamente imposibles estas técnicas al requerir desplazamiento kinético mayor del que la anatomía puede ejecutar a velocidad de semicorchea.' },
      { type: 'comparison', content: 'Mano del disco vs. mano del fader: principios biomecánicos', tableData: {
        header: ['Aspecto', 'Mano del disco', 'Mano del fader'],
        rows: [
          ['Articulaciones activas', 'Falanges y muñeca (micro)', 'Dedos en secuencia rápida (macro a micro)'],
          ['Tipo de movimiento', 'Rotacional continuo, analógico', 'Percusivo, on/off, digital'],
          ['Fuente de velocidad', 'Reducir inercia del brazo, aislar muñeca', 'Tensión del pulgar como resorte (técnica Crab)'],
          ['Error más común', 'Usar hombro/codo en lugar de dedos', 'Espacio muerto excesivo en el fader'],
          ['Indicador de progreso', 'Fluidez y precisión tonal del scratch', 'Velocidad y regularidad de los cortes'],
        ]
      }},
      { type: 'heading', content: 'Cómo Acelerar la Memoria Muscular' },
      { type: 'list', content: 'Principios científicos de la adquisición motora aplicados al turntablismo:', items: [
        'Práctica deliberada: no repetir mecánicamente, sino con atención plena en el error específico que quieres corregir.',
        'Variación contextual: practicar a distintos BPMs (lento, medio, rápido). La mente consolida mejor bajo variación que bajo repetición monótona.',
        'Interleaving: alternar entre técnicas distintas en una sesión es más efectivo que bloques de una sola técnica.',
        'Sueño: la consolidación de memoria motora ocurre principalmente durante el sueño. Practicar antes de dormir y descansar bien acelera el aprendizaje significativamente.',
        'Grabarte: la retroalimentación visual/auditiva externa es insustituible. Tu oído interno siempre te engañará favorablemente.'
      ]},
      { type: 'tip', content: 'El "phantom click" del Flare es un fenómeno físico-neurológico: cuando la mano invierte la dirección del disco, hay inercia cero en el ápice. Tu cerebro debe aprender a EXPLOTAR ese silencio natural en lugar de ignorarlo. Es una reprogramación perceptiva, no solo motora.' },
      { type: 'warning', content: 'El síndrome del túnel carpiano y la tendinitis son riesgos reales para turntablistas. Calienta siempre 5 minutos antes (movimientos circulares de muñeca, extensiones de dedos). Descansa si sientes dolor. Las lesiones por sobreuso pueden terminar una carrera.' },
      { type: 'exercise', content: 'EJERCICIO DE AISLAMIENTO NEUROMOTOR: Toma tu técnica más débil. Practícala durante 10 minutos a 50% de la velocidad target con atención plena en cada micro-movimiento. Luego súbela al 75%. Al día siguiente repite. El objetivo es identificar exactamente en qué milisegundo del movimiento falla tu ejecución, no solo "practicar más". Grábate en video a cámara lenta para análisis posterior.' }
    ],
    resources: [
      { type: 'video', title: 'Which Hand Should You Scratch With? - Scratch DJ Tips', url: 'https://www.youtube.com/watch?v=ATKps4oVgcw', description: 'Análisis de lateralidad y dominancia en el turntablismo' },
      { type: 'video', title: 'DJ Q-Bert - Filosofía del Scratch y el Turntablismo', url: 'https://www.youtube.com/watch?v=-unO0pug7nw', description: 'Perspectiva del maestro sobre el aprendizaje motor del scratch' },
      { type: 'video', title: '15 Levels of Turntable Scratching (WIRED)', url: 'https://www.youtube.com/watch?v=LBPpww37_f4', description: 'Progresión visual completa para contextualizar el nivel técnico propio' },
    ]
  },

  {
    id: 'djing-beat-juggling-avanzado',
    title: 'Beat Juggling Avanzado: Recomposición Estructural',
    description: 'Más allá del loop básico: strobing, phase shift, pausing y pushing para recomponer estructuras rítmicas completas en tiempo real.',
    duration: '55 min',
    xpReward: 120,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['djing-beat-juggling'],
    estimatedPracticeTime: '3 meses de práctica intensiva',
    content: [
      { type: 'heading', content: 'La Diferencia Fundamental: Mezclar vs. Recomponer' },
      { type: 'diagram', content: 'Beat Juggling avanzado: pausing, pushing, strobing y phase shift', imageUrl: 'https://img.youtube.com/vi/MXdmR4T04CE/maxresdefault.jpg' },
      { type: 'text', content: 'El beat juggling básico extiende loops y crea ecos. El beat juggling avanzado va más lejos: recompone. Con técnicas avanzadas, no estás reproduciendo nada que existiera en el disco original — estás creando una composición rítmica nueva que no existe en ninguno de los dos vinilos por separado. Esta es la distinción entre un DJ técnicamente competente y un turntablista compositor.' },
      { type: 'video_embed', content: 'Ultimate Beat Juggle Tutorial: looping y backspin avanzado para recomposición rítmica', videoId: 'MXdmR4T04CE' },
      { type: 'quote', content: '"El beat juggler trata el tocadiscos como un percusionista trata su batería. El bombo de un plato, la caja del otro." — Steve Dee, pionero del beat juggling' },
      { type: 'heading', content: 'Las 5 Técnicas Avanzadas de Beat Juggling' },
      { type: 'glossary', content: 'Técnicas avanzadas de recomposición rítmica', glossaryTerms: [
        { term: 'Pausing (Inyección de silencio táctil)', definition: 'Frenar físicamente el disco en el ápice de un golpe percusivo. Añade silencios estáticos al espectro continuo, creando "breaks" artificiales dentro del loop. Practicado matemáticamente: golpear tiempos 1,2,3,4 de la izquierda, congelar la derecha, cruzar y continuar sin perder el compás.' },
        { term: 'Pushing (Aceleración de reubicación)', definition: 'Aplicar fuerza de rotación manual al borde del vinilo para hacerlo saltar exactamente 1 tiempo hacia adelante. Extirpa una nota del patrón original y precipita la colisión de la siguiente sílaba antes de su latencia esperada. Requiere calibración precisa de la fuerza aplicada.' },
        { term: 'Strobing / Chasing (Persecución estroboscópica)', definition: 'Alternar ráfagas de notas individuales rapidísimas (1/8 o 1/16) entre el plato izquierdo y el derecho sin que ninguno rebobine un compás completo. Genera trepidación estroboscópica sintética sobre la música base mientras la progresión armónica fluye cronológicamente.' },
        { term: 'Phase Shift (Desfase de fase)', definition: 'Desplazar uno de los platos fracciones de beat para crear nuevas relaciones rítmicas entre los mismos samples. El mismo break suena sincopado, desplazado, generando poliritmia con material idéntico.' },
        { term: 'Pattern Exchange (Intercambio simétrico)', definition: 'Técnica de las competiciones: ambos platos tienen el mismo pattern pero se van intercambiando los fragmentos de forma simétrica y matemática, creando la ilusión de un único instrumento siendo tocado desde dos fuentes independientes.' },
      ]},
      { type: 'heading', content: 'Trick Mixing vs. Beat Juggling Purista' },
      { type: 'comparison', content: 'Distinción académica entre estilos de juggling', tableData: {
        header: ['Criterio', 'Beat Juggling Purista', 'Trick Mixing'],
        rows: [
          ['Objetivo', 'Rediseñar la estructura rítmica completa', 'Aderezar el set con efectos periféricos'],
          ['Material', 'Dos copias del mismo disco, un compás máximo', 'Cualquier combinación, scratches esporádicos'],
          ['Resultado auditivo', 'Composición rítmica inédita, irreconocible del original', 'El set fluye con ornamentación técnica'],
          ['Exponentes', 'Steve Dee, X-Ecutioners, DJ Craze', 'J-Rocc (Beat Junkies), DJ Jazzy Jeff'],
          ['Contexto de uso', 'Competición, set de turntablismo', 'Club, mixtape, presentación en vivo'],
        ]
      }},
      { type: 'heading', content: 'El Ejercicio Fundacional: Apache' },
      { type: 'text', content: 'Este es el ejercicio que DJ Kool Herc hacía en 1973 y que todo beat juggler debe dominar antes de avanzar: toma "Apache" de Incredible Bongo Band. Haz una copia idéntica en dos platos. El break original dura 4 compases. Tu objetivo es extenderlo a 8, luego a 16, luego a 32 compases usando solo backspins precisos. Sin Phase Shift, sin Strobing — solo la sincronización pura de dos platos.' },
      { type: 'practice_routine', content: 'Protocolo de 12 semanas para beat juggling avanzado', routineItems: [
        { step: 'Semanas 1-3 - Backspin de precisión submilisegundo', duration: '30 min diarios', notes: 'El backspin debe aterrizar exactamente en el downbeat. Usa un metrónomo visual. Cero tolerancia a errores de timing.' },
        { step: 'Semanas 4-6 - Pausing y Pushing dominados', duration: '40 min diarios', notes: 'Pausing: frenar en tiempos específicos con precisión. Pushing: saltar exactamente 1 beat hacia adelante. Practica cada uno aislado.' },
        { step: 'Semanas 7-9 - Strobing entre dos platos', duration: '45 min diarios', notes: 'Alterna 1/8 notes entre platos sin rebobinar. El pattern debe sonar continuo y matemático, no caótico.' },
        { step: 'Semanas 10-12 - Composición libre de 32 compases', duration: '1 hora diaria', notes: 'Crea una composición usando las 5 técnicas. Grábala. Evalúala. Refínala hasta que suene intencional, no accidental.' },
      ]},
      { type: 'warning', content: 'La diferencia entre beat juggling avanzado y caos auditivo es la INTENCIÓN matemática. Cada técnica que usas debe estar al servicio de una idea rítmica específica. Si no puedes describir verbalmente qué vas a hacer antes de hacerlo, no estás listo para esa técnica en el set.' },
      { type: 'exercise', content: 'EJERCICIO DE COMPOSICIÓN: Toma cualquier breakbeat clásico (Amen Break, Think Break, Funky Drummer). Con dos copias en dos platos, crea una "variación" de 8 compases usando solo Pausing y Pushing. Sin loops automáticos, sin efectos digitales. Solo manos, discos y crossfader. Grábala en audio y analiza si el resultado suena intencional y musical.' }
    ],
    resources: [
      { type: 'video', title: 'Ultimate Beat Juggle Tutorial #4 - Looping y Backspinning', url: 'https://www.youtube.com/watch?v=MXdmR4T04CE', description: 'Tutorial avanzado de técnicas de looping y backspin preciso' },
      { type: 'video', title: 'Beat Juggling Basics - Skratch School', url: 'https://www.youtube.com/watch?v=kkewLEraVm4', description: 'Base sólida para construir las técnicas avanzadas' },
      { type: 'video', title: 'Beat Juggling Made Easy - DJ Tutorial Part 1', url: 'https://www.youtube.com/watch?v=EmdeYmrRR38', description: 'Progresión didáctica de básico a avanzado' },
    ]
  },

  {
    id: 'djing-sound-design-eq',
    title: 'Sound Design y EQ Creativo para DJ',
    description: 'El EQ no es solo un corrector de audio: es un instrumento expresivo. Domina kill switches, frequency sweeps, filtros resonantes y el espacio sonoro como herramienta creativa.',
    duration: '45 min',
    xpReward: 90,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['djing-beatmatching', 'djing-phrasing'],
    estimatedPracticeTime: '1 mes',
    content: [
      { type: 'heading', content: 'El EQ como Instrumento, No como Corrector' },
      { type: 'diagram', content: 'Sound Design y EQ creativo: kill switches, sweeps y espacio sonoro', imageUrl: 'https://img.youtube.com/vi/Ig8DeYYWgwY/maxresdefault.jpg' },
      { type: 'text', content: 'La mayoría de los DJs usan el EQ para corregir problemas de mezcla: bajar los bajos del track entrante para evitar conflictos. Eso es corrección. El turntablista avanzado usa el EQ de forma opuesta: como herramienta expresiva activa que esculpe el espacio sonoro en tiempo real, crea tensión dramática antes de drops y transforma la textura de dos canciones en algo que ninguna de las dos tiene por separado.' },
      { type: 'video_embed', content: 'Cómo configurar el EQ y curvas de fader en mezcladora Pioneer DJ', videoId: 'Ig8DeYYWgwY' },
      { type: 'heading', content: 'Anatomía del EQ en la Mezcladora de Battle' },
      { type: 'list', content: 'Las tres bandas fundamentales y su función expresiva:', items: [
        'HIGH (Altos / Agudos, 5-20 kHz): Platillos, hi-hats, presencia vocal, brillo. Killing los altos: el track suena "debajo del agua". Abrir los altos bruscamente en el drop: explosión de brillo.',
        'MID (Medios, 200 Hz - 5 kHz): La presencia de voces, guitarras, cuerpos de sintetizadores. La banda más musical. Un mid sweep durante 8 compases crea tensión narrativa insustituible.',
        'LOW (Graves / Bajos, 20-200 Hz): El bombo y el bajo. LA banda más crítica en el mixing. Nunca dos tracks con LOW abierto simultáneamente — el resultado es frecuencias interferentes y barro auditivo.'
      ]},
      { type: 'heading', content: 'Kill Switches: El Arte del Silencio Parcial' },
      { type: 'text', content: 'Los kill switches (EQ a mínimo absoluto, esencialmente silenciando una banda completa) son probablemente la herramienta más infrautilizada en el arsenal del DJ de Hip Hop. Un kill switch en los bajos durante 4 compases y su liberación en el downbeat del 5to compás tiene el mismo impacto emocional que un drop de EDM — pero con más musicalidad y control.' },
      { type: 'comparison', content: 'Kill switches: aplicaciones creativas', tableData: {
        header: ['Técnica', 'Banda', 'Duración típica', 'Efecto en el público'],
        rows: [
          ['Bass kill antes del drop', 'LOW', '4-8 compases', 'Tensión extrema, anticipación del golpe'],
          ['High kill en transición', 'HIGH', '8-16 compases', 'Suaviza la transición entre dos tracks de distinto brillo'],
          ['Mid kill + bass roll', 'MID', '2-4 compases', 'Vacía el espacio sonoro dramáticamente antes de un break'],
          ['Full kill momentáneo', 'LOW + MID', '1 compás', 'Respiro dramático, crea energía por contraste'],
          ['Mid sweep lento', 'MID (sweep)', '8-32 compases', 'Construcción narrativa gradual hacia el clímax'],
        ]
      }},
      { type: 'heading', content: 'Filtros Resonantes y Frequency Sweeps' },
      { type: 'text', content: 'Las mezcladoras avanzadas (Pioneer DJM-S series, Rane Seventy) incluyen filtros de paso bajo y paso alto con resonancia ajustable. Un filtro de paso bajo cerrándose gradualmente durante 16 compases crea una narrativa de "alejamiento" o "submersión" que ningún EQ paramétrico puede replicar. Abrirlo bruscamente en el drop crea el efecto de "explosión desde debajo del agua" que define muchos momentos climáticos del club moderno.' },
      { type: 'heading', content: 'Acústica de la Sala: Adaptarse al Espacio' },
      { type: 'text', content: 'El mismo set puede sonar radicalmente diferente en diferentes salas. Un club con mucha absorción acústica (alfombras, paneles, gente) necesita más HIGH para compensar. Una sala de hormigón o cerámica (muy reflectante) necesita menos HIGH y cuidado especial con los MID para evitar que las frecuencias se acumulen y se vuelvan agresivas. El turntablista profesional llega al venue con tiempo, escucha el PA en distintos puntos de la sala y ajusta el EQ master antes de empezar.' },
      { type: 'tip', content: 'La regla de oro del EQ en la cabina: si algo suena mal, el instinto es AÑADIR la frecuencia que crees que falta. El resultado profesional casi siempre viene de QUITAR la frecuencia que sobra. Un EQ plano siempre es el punto de partida; recortar es más musical que realzar.' },
      { type: 'warning', content: 'El "bass clash" (dos tracks con bajos abiertos simultáneamente) es el error más frecuente y más dañino en el mixing. Las frecuencias de 60-100 Hz de dos tracks distintos casi nunca están en fase y se cancelan parcialmente o crean distorsión. Kill siempre el LOW del track entrante hasta que la transición esté completada.' },
      { type: 'exercise', content: 'EJERCICIO DE EQ NARRATIVO: Toma un set de 20 minutos que ya domines. Rehazlo usando SOLO kill switches en el LOW para crear todos los momentos dramáticos. Sin scratch, sin beat juggling — solo EQ. Luego rehazlo usando solo el filtro de paso bajo. Compara los resultados y analiza cuándo cada herramienta es más efectiva.' }
    ],
    resources: [
      { type: 'video', title: 'How to Setup Channel, Crossfader and EQ Curve - Pioneer DJ', url: 'https://www.youtube.com/watch?v=Ig8DeYYWgwY', description: 'Configuración correcta del EQ y curvas de fader en la mezcladora' },
      { type: 'video', title: 'DJM-V10 Fader Curve Settings Tutorial', url: 'https://www.youtube.com/watch?v=OOtxptmCLug', description: 'Domina las curvas del crossfader y EQ en mezcladora profesional' },
      { type: 'video', title: 'How to Make a Turntablism Routine - Cut Class con DJ Angelo', url: 'https://www.youtube.com/watch?v=5Wodk1wGuJA', description: 'Cómo incorporar el EQ creativo en rutinas de turntablismo' },
    ]
  },

  {
    id: 'djing-competencias',
    title: 'Circuitos Competitivos: DMC, IDA y la Cultura del Battle',
    description: 'Historia y criterios de evaluación de los campeonatos mundiales de DJing. Cómo prepararse para competir y qué separa a los campeones del resto.',
    duration: '50 min',
    xpReward: 150,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['djing-ttm', 'djing-beat-juggling-avanzado'],
    estimatedPracticeTime: '6 meses de preparación para primera competición',
    content: [
      { type: 'heading', content: 'Por Qué Importan las Competiciones' },
      { type: 'diagram', content: 'Circuitos DMC e IDA: criterios de evaluación y preparación para competir', imageUrl: 'https://img.youtube.com/vi/k7V3_HkaYcY/maxresdefault.jpg' },
      { type: 'text', content: 'Las competiciones de DJ no son solo eventos de entretenimiento: son el mecanismo histórico que ha impulsado toda innovación técnica en el turntablismo. La presión de la competición forzó a DJ Q-Bert a inventar el Crab, a DJ Rafik a desarrollar el Autobahn, a los X-Ecutioners a sistematizar el beat juggling. Entender cómo funcionan los circuitos competitivos es entender la genealogía de las técnicas que practicas.' },
      { type: 'video_embed', content: 'SCRATCH (2001): el documental sobre el mundo competitivo del turntablismo', videoId: 'k7V3_HkaYcY' },
      { type: 'heading', content: 'DMC World DJ Championship: El Monte Olimpo del Turntablismo' },
      { type: 'text', content: 'El DMC (Disco Mix Club) se fundó en Londres en los años 80 como un club para DJs radiofónicos y experimentales. Hoy, respaldado por Technics y AlphaTheta, es el campeonato más prestigioso del mundo. Su categoría principal, el DMC Solo/Classic, es simple en su estructura pero despiadada en sus exigencias: 6 minutos ininterrumpidos, sin red, sin segunda oportunidad, ante un panel de jueces que son campeones pasados.' },
      { type: 'comparison', content: 'Categorías del DMC World DJ Championship', tableData: {
        header: ['Categoría', 'Formato', 'Duración', 'Enfoque'],
        rows: [
          ['DMC Solo/Classic', 'Rutina individual sin interrupción', '6 minutos exactos', 'Fundamentos técnicos, musicalidad, originalidad, showmanship'],
          ['DMC World Supremacy', 'Battle head-to-head, eliminación directa', '60-90 segundos por ronda', 'Destreza táctica, intimidación con samples, respuesta al oponente'],
          ['DMC Open', 'Combinación libre incluyendo controladores', 'Variable', 'Innovación, diversidad creativa, beats en vivo'],
        ]
      }},
      { type: 'heading', content: 'Los 4 Criterios de Evaluación del DMC Solo' },
      { type: 'list', content: 'Los jueces del DMC evalúan cuatro dimensiones separadas:', items: [
        'Foundation (Fundamentos técnicos): Integridad transicional, cueing milimétrico, pulcritud, rechazo de ruido indeseado. No hay puntos extra por complejidad si los fundamentos fallan.',
        'Musicalidad: Capacidad de guiar arcos dramáticos y transiciones harmónicamente pertinentes. La rutina debe contar una historia musical, no ser un catálogo frío de técnicas.',
        'Originalidad: Secuencias táctiles propias, técnicas nunca vistas en el escenario mundial. Los jueces son campeones: los trucos gastados no impresionan.',
        'Showmanship (Impacto y carisma): El factor dramático físico, la presencia escénica, la conexión emocional con el público. Una rutina técnicamente perfecta pero fría pierde ante una rutina ligeramente menos perfecta pero con alma.'
      ]},
      { type: 'heading', content: 'IDA (International DJ Association): La Liga del Purismo' },
      { type: 'text', content: 'La IDA, heredera de la ITF (International Turntablist Federation) de los años 90, divide sus categorías en dos mundos separados: la Technical Category (solo vinilo, sin computadoras, cero efectos digitales) y la Show Category (hibridación total con Ableton, grooveboxes, instrumentos en vivo). La Technical Category de la IDA es considerada por muchos puristas la competición más rigurosa del mundo: 3 minutos en semifinales, 2 minutos en rondas de batalla, 100% vinilo, 0% asistencia digital.' },
      { type: 'heading', content: 'Campeones que Definieron el Arte' },
      { type: 'list', content: 'Los nombres que construyeron el canon del turntablismo competitivo:', items: [
        'DJ Q-Bert (ISP): Múltiple campeón DMC, inventor del Crab, considerado el mayor técnico de todos los tiempos. Su filosofía: el scratch como idioma, no como truco.',
        'DJ Craze (Miami): Triple campeón DMC (1998, 1999, 2000). Dominaba todas las técnicas conocidas y las ejecutaba a velocidades que parecían imposibles en vivo.',
        'Jazzy Jeff (Philadelphia): Pioneer del Transformer scratch, 2x ganador del DMC, demostró que el turntablismo puede ser profundamente musical además de técnico.',
        'Mix Master Mike (ISP): Campeón DMC múltiple, DJ de los Beastie Boys. Puente entre el underground del turntablismo y el mercado masivo.',
        'DJ Rafik (Alemania): Inventor del Autobahn, múltiple campeón IDA. Demostró que la innovación técnica puede seguir avanzando décadas después del "clásico golden age".',
        'DJ Shadow (California): No un DJ de batalla, pero su álbum "Endtroducing..." (1996) —grabado íntegramente con samples— es la demostración de que el turntablismo puede ser alta composición musical.'
      ]},
      { type: 'heading', content: 'Cómo Prepararse para Competir' },
      { type: 'text', content: 'Una rutina DMC de 6 minutos requiere entre 6 y 12 meses de preparación para alguien con técnica sólida. El proceso no es solo practicar las técnicas — es componer, editar, ensayar la narrativa dramática, calcular exactamente qué va a pasar en cada uno de los 360 segundos, y luego repetirla hasta que pueda ejecutarse bajo la presión extrema de un escenario ante miles de personas y un panel de jueces que conocen cada técnica existente.' },
      { type: 'practice_routine', content: 'Hoja de ruta para la primera competición', routineItems: [
        { step: 'Meses 1-2 - Inventario técnico honesto', duration: 'Evaluación continua', notes: 'Lista todas las técnicas que dominas a nivel de ejecución estable (no "a veces me sale"). Solo compites con lo que puedes replicar 9/10 veces bajo presión.' },
        { step: 'Meses 3-4 - Composición de la rutina', duration: '2 horas diarias', notes: 'Diseña la narrativa: qué técnicas, en qué orden, cuál es el arco emocional. Mapea cada momento en el TTM. La estructura dramática importa tanto como la técnica.' },
        { step: 'Meses 5-6 - Ensayo bajo presión simulada', duration: '1-2 horas diarias', notes: 'Grábate ante cámara. Pide a otros DJs que observen y critiquen. Compite en jams locales antes del campeonato formal. La presión es una variable que no puedes entrenar sola en casa.' },
      ]},
      { type: 'tip', content: 'El secreto más contraintuitivo del battle DJing: los jueces prefieren una rutina de 4 técnicas ejecutadas perfectamente a una de 12 técnicas ejecutadas irregularmente. La consistencia bajo presión vale más que la amplitud del repertorio. Compite con lo que eres, no con lo que quieres ser.' },
      { type: 'exercise', content: 'EJERCICIO DE SIMULACRO: Diseña una rutina de 2 minutos usando solo las técnicas que ya dominas al 90%. Grábala ante cámara, en un espacio diferente a donde practicas normalmente (cambia el entorno para simular la presión). Mira el video con un DJ más experimentado y pide evaluación honesta según los 4 criterios del DMC: Foundation, Musicalidad, Originalidad, Showmanship.' }
    ],
    resources: [
      { type: 'video', title: 'SCRATCH (2001) - El documental del battle turntablism', url: 'https://www.youtube.com/watch?v=k7V3_HkaYcY', description: 'Cobertura del documental sobre el mundo competitivo del turntablismo' },
      { type: 'video', title: 'Beat Juggling - DMC Champ Tutorial', url: 'https://www.youtube.com/watch?v=8uLXqNcXn3k', description: 'Tutorial de técnicas de campeonato por un ex-campeón DMC' },
      { type: 'video', title: 'Scratch Like a Turntablist - Killer Phrase Routine', url: 'https://www.youtube.com/watch?v=qIyJPtBSr7g', description: 'Construcción de rutinas de frase al estilo competición' },
    ]
  }
]

export function getDjingLessons(): Lesson[] {
  return DJING_LESSONS
}

export function getDjingLessonById(id: string): Lesson | undefined {
  return DJING_LESSONS.find(l => l.id === id)
}
