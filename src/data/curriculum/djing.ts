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
      { type: 'text', content: 'El plato NO es un reproductor de musica. Es un INSTRUMENTO que genera frecuencias y te permite manipular el tiempo y el sonido en formas que ningun otro instrumento puede.' },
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
      { type: 'text', content: 'Tu primer movimiento tecnico: mover el vinilo adelante y atras con el crossfader ABIERTO, sin realizar cortes. Desarrolla la "memoria muscular" y sensibilidad en los dedos.' },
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
      { type: 'video', title: 'Baby Scratch Tutorial', url: 'https://www.youtube.com/watch?v=_dbkZVeJkbg', description: 'Tutorial basico de scratch' }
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
      { type: 'text', content: 'El software hace sync automatico, pero un DJ de verdad debe dominar el beatmatching manual. Es como saber conducir con cambios manuales: te da control TOTAL y te prepara para situaciones donde la tecnologia falle.' },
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
      { type: 'video', title: 'Beatmatching Tutorial', url: 'https://www.youtube.com/watch?v=XCawU6BE8P8', description: 'Tutorial de sincronizacion manual' }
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
      { type: 'text', content: 'No basta con igualar el tempo. Debes entender las estructuras de 4, 8 y 16 compases para realizar transiciones INVISIBLES. El cambio debe ocurrir donde la musica lo pide naturalmente.' },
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
      { type: 'video', title: 'Phrasing Explained', url: 'https://www.youtube.com/watch?v=Kn_1BSsz4Vw', description: 'Como entender la estructura' }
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
      { type: 'text', content: 'Ahora introduces el crossfader para cortar el sonido. Cada tecnica tiene un patron especifico de movimiento de disco + movimiento de fader.' },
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
      { type: 'video', title: 'Transformer Scratch', url: 'https://www.youtube.com/watch?v=4hVRMNJH3aY', description: 'Tecnica del transformer' }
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
      { type: 'text', content: 'A diferencia del transformer, el flare comienza con el fader ABIERTO. Cierras brevemente para crear el corte, luego abres de nuevo. El disco se mueve continuamente.' },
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
      { type: 'text', content: 'En 1520 Sedgwick Avenue, Kool Herc descubrio que podia extender el "break" (interludio percusivo) indefinidamente usando dos copias del mismo disco de funk. Esta tecnica, llamada Merry-Go-Round, es el NACIMIENTO del breakbeat y, por ende, del Hip Hop.' },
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
      { type: 'text', content: 'El sampling es tomar fragmentos de canciones existentes y transformarlos en algo nuevo. Es la base de la produccion Hip Hop desde sus origenes.' },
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
      { type: 'text', content: 'Beat Juggling consiste en crear ritmos TOTALMENTE NUEVOS utilizando dos vinilos (generalmente iguales). Deconstruyes una cancion y la recompones EN VIVO, creando sincopas y patrones que desafian el pulso original.' },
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
      { type: 'video', title: 'Beat Juggling - DMC Champ', url: 'https://www.youtube.com/watch?v=8uLXqNcXn3k', description: 'Tutorial de campeon mundial' }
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
      { type: 'text', content: 'El TTM es un sistema de notacion grafica donde el eje vertical representa el movimiento del disco y el horizontal el tiempo. Permite "leer" y "escribir" solos de scratch como partituras.' },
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
      { type: 'document', title: 'TTM en Espanol', url: 'https://www.ttm-dj.com/TTM_Castellano.pdf', description: 'Sistema de notacion traducido' }
    ]
  }
]

export function getDjingLessons(): Lesson[] {
  return DJING_LESSONS
}

export function getDjingLessonById(id: string): Lesson | undefined {
  return DJING_LESSONS.find(l => l.id === id)
}
