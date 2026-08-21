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
      { type: 'text', content: 'El tocadiscos (turntable) opera bajo el principio de la transducción fonocaptora: convierte la energía mecánica de la aguja recorriendo el surco del vinilo en una señal eléctrica. Para un DJ, el plato NO es un reproductor passivo, es un instrumento de control táctil sobre el tiempo y la frecuencia.' },
      { type: 'video_embed', content: 'El Tocadiscos: Fundamentos Técnicos y Mecánica', videoId: '2eTUZE7YGCM' },
      { type: 'heading', content: 'La Cadena de Audio' },
      { type: 'list', content: 'Ecosistema Técnico:', items: [
        'Platos (Direct Drive): Motores de alto par (torque) necesarios para manipular el disco sin frenar el motor.',
        'Cápsula y Aguja (Stylus): Esféricas para scratch (más estables) vs. Elípticas para alta fidelidad.',
        'Mezcladora (Mixer): El centro del ruteo donde ecualizamos y sumamos señales.',
        'Crossfader: La pieza maestra. Dependiendo de su curva (cut/fade), permite desde mezclas suaves hasta cortes ultrarápidos.'
      ]},
      { type: 'comparison', content: 'Analógico vs Digital', tableData: {
        header: ['Aspecto', 'Vinilo Real', 'Controlador / DVS'],
        rows: [
          ['Latencia', 'Cero absoluta', 'Milisegundos (depende del buffer)'],
          ['Tacto', 'Inercia física real', 'Resistencia simulada'],
          ['Costo x Track', 'Alto (compra de vinilo)', 'Bajo (archivo digital)'],
          ['Portabilidad', 'Compleja (peso y fragilidad)', 'Extremadamente alta'],
          ['Curva de Aprendizaje', 'Muy alta (exige oído y tacto)', 'Media (asistida por ayudas visuales)']
        ]
      }},
      { type: 'tip', content: 'Si vas a empezar con vinilo real, busca platos de "tracción directa". Los platos de correa (belt drive) no sirven para pinchar porque el motor no tiene fuerza suficiente para recuperar la velocidad tras tocar el disco.' }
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
      { type: 'heading', content: 'La Percepción del Tiempo' },
      { type: 'diagram', content: 'Beatmatching manual: sincronización de ondas y tempo', imageUrl: 'https://img.youtube.com/vi/HGqG8tCDP-g/maxresdefault.jpg' },
      { type: 'text', content: 'El software hace el trabajo mediante algoritmos de detección de transitorios (sync), pero un DJ profesional debe entrenar su cerebro para procesar dos ritmos distintos simultáneamente. El beatmatching manual desarrolla una conexión íntima con la música que el botón Sync jamás podrá sustituir.' },
      { type: 'video_embed', content: 'El Arte del Beatmatching: Sincronización Manual Paso a Paso', videoId: 'HGqG8tCDP-g' },
      { type: 'heading', content: 'El Proceso Técnico' },
      { type: 'list', content: 'Pasos críticos:', items: [
        '1. Preescucha: El track B solo suena en tus cascos. Ajusta el volumen para no perder la referencia del track A (Master) que suena fuera.',
        '2. El "One": Suelta el track B exactamente en el primer bombo de la frase del track A.',
        '3. Pitch Control: Identifica cuál track va más rápido. Si B se adelanta, baja el pitch; si se retrasa, sube.',
        '4. Ajuste motor: Usa ligeramente el eje central del plato para acelerar o el borde del vinilo para frenar momentáneamente.',
        '5. El Cuadrado Perfecto: Repite hasta que los tracks corran paralelos durante al menos 32 compases sin desviarse.'
      ]},
      { type: 'formula', content: 'Matemática del Pitch Control', formula: 'Variación de Velocidad (%) = (BPM Nuevo - BPM Original) / BPM Original * 100' },
      { type: 'exercise', content: 'EJERCICIO: Sincroniza dos tracks del mismo género. Una vez sincronizados, mueve el pitch de uno de ellos y vuelve a sincronizarlo usando únicamente el oído. Hazlo 10 veces seguidas.' },
      { type: 'warning', content: 'El uso excesivo del SYNC atrofia el desarrollo del oído rítmico. Úsalo solo cuando la técnica manual sea tan natural que no necesites pensar en ella.' }
    ],
    resources: [
      { type: 'video', title: 'Beatmatching Tutorial', url: 'https://www.youtube.com/watch?v=HGqG8tCDP-g', description: 'Tutorial de sincronizacion manual' },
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
      { type: 'heading', content: 'Arquitectura del Sonido: Corte vs Movimiento' },
      { type: 'diagram', content: 'Stab, Chirp, Transformer: biomecánica del crossfader', imageUrl: 'https://img.youtube.com/vi/_rBaJVO5FBA/maxresdefault.jpg' },
      { type: 'text', content: 'El crossfader es el "pulmón" del scratch. Mientras una mano manipula el tiempo (disco), la otra modula la amplitud (volumen) en pulsos precisos. El secreto de un buen scratch no es la velocidad, sino la limpieza de los cortes.' },
      { type: 'video_embed', content: 'Transformer Scratch con DJ Babu (Beat Junkies Institute of Sound)', videoId: '_rBaJVO5FBA' },
      { type: 'glossary', content: 'Vocabulario del Scratch Intermedio', glossaryTerms: [
        { term: 'Stab', definition: 'El movimiento comienza con el fader cerrado. Se abre justo al empujar el sonido (forward) y se cierra antes de terminar el movimiento. El sonido "apuñala" el beat.' },
        { term: 'Chirp', definition: 'Cierre del fader y retorno del disco coordinados. Produce un sonido agudo similar al canto de un pájaro. Exige sincronización milimétrica.' },
        { term: 'Transformer', definition: 'Invento de Grandmaster Flash inspirado en los robots ochenteros. El disco se mueve lento mientras el fader realiza cortes rápidos (clics). El sonido se fragmenta en ráfagas.' }
      ]},
      { type: 'practice_routine', content: 'Entrenamiento Diario', routineItems: [
        { step: 'Aislamiento de Stabs', duration: '10 min', notes: 'Haz 16 stabs seguidos sin fallar el tiempo.' },
        { step: 'Síncopa de Chirps', duration: '10 min', notes: 'Intenta hacer chirps en contratiempo.' },
        { step: 'Independencia de Transformer', duration: '15 min', notes: 'Mueve el disco lo más lento posible mientras el fader va al máximo de clics.' }
      ]},
      { type: 'tip', content: 'Asegúrate de que el cut-lag (espacio muerto) de tu fader sea el mínimo posible. Un fader que tarda mucho en abrir matará la definición de tus stabs.' }
    ],
    resources: [
      { type: 'video', title: 'Transformer Scratch', url: 'https://www.youtube.com/watch?v=4hVRMNJH3aY', description: 'Tecnica del transformer' },
      { type: 'video', title: 'Transformer Scratch Tutorial con DJ Babu', url: 'https://www.youtube.com/watch?v=_rBaJVO5FBA', description: 'Técnica de transformer scratch explicada por DJ Babu, Beat Junkies Institute of Sound' }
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
      { type: 'heading', content: 'El Salto al Turntablismo de Élite' },
      { type: 'diagram', content: 'Flare y Crab: geometría del sonido y biomecánica digital', imageUrl: 'https://img.youtube.com/vi/ZTPE0qdU5rk/maxresdefault.jpg' },
      { type: 'text', content: 'Mientras que el transformer empieza cerrado, el Flare empieza ABIERTO. Es una técnica de "clic de aire" que duplica o triplica el número de sonidos por cada movimiento de mano. Dominar el Flare es el rito de pasaje para cualquier DJ que aspire a competir.' },
      { type: 'video_embed', content: 'Tutorial de Flare y Crab: Geometría de las Manos', videoId: 'ZTPE0qdU5rk' },
      { type: 'list', content: 'Variantes de Flare:', items: [
        '1-Click Flare: Genera 2 sonidos (abierto -> clic rápido -> abierto).',
        '2-Click Flare (Orbit): Genera 3 sonidos por trayecto. Es la base de los combos más rápidos.',
        'Flare Inverso: Cambia el sentido rítmico, ideal para síncopas complejas.'
      ]},
      { type: 'heading', content: 'Biomecánica del Crab' },
      { type: 'text', content: 'El Crab no es un golpe, es un trémolo. Se inspira en la técnica de guitarra flamenca: usa la tensión del pulgar como resorte para que los dedos (meñique a índice) "reboten" contra el fader sucesivamente. Esto permite alcanzar velocidades inhumanas de hasta 4 clics por ciclo.' },
      { type: 'warning', content: 'No intentes hacer el Crab usando fuerza bruta. Se basa en la relajación muscular y el rebote. Si te duele la mano, para y relaja.' },
      { type: 'exercise', content: 'ENTRENAMIENTO: Practica el movimiento del Crab en seco (sin música) contra el borde de una mesa durante 5 minutos varias veces al día para fortalecer la secuencia de dedos.' }
    ],
    resources: [
      { type: 'video', title: 'Flare Scratch', url: 'https://www.youtube.com/watch?v=PwW1l9b-KjY', description: 'Tutorial de flare' },
      { type: 'video', title: 'Crab Scratch Tutorial', url: 'https://www.youtube.com/watch?v=ZTPE0qdU5rk', description: 'Tutorial de DJ Angelo' }
    ]
  },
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
      { type: 'diagram', content: 'La Genesis del Hip Hop: 1520 Sedgwick Avenue', imageUrl: 'https://img.youtube.com/vi/82h6VTqA0B4/maxresdefault.jpg' },
      { type: 'text', content: 'En el Bronx de 1973, DJ Kool Herc descubrió que la energía de la fiesta alcanzaba su pico durante los "breaks" instrumentales. Al usar dos copias del mismo disco para extender estos fragmentos indefinidamente (técnica del Merry-Go-Round), Herc no solo inventó el breakbeat, sino que proporcionó el espacio físico y temporal definitivo para que los B-Boys y MCs pudieran expresarse.' },
      { type: 'video_embed', content: 'La Evolución de los Pioneros: Herc, Flash y Bambaataa', videoId: '82h6VTqA0B4' },
      { type: 'heading', content: 'La Santísima Trinidad del DJing' },
      { type: 'list', content: 'Innovaciones Clave:', items: [
        'DJ Kool Herc: El concepto de "The Break" y el Sound System jamaicano adaptado al Bronx.',
        'Grandmaster Flash: La precisión científica. Inventó el Quick Mix Theory y el Backspin como método de repetición exacta.',
        'Grand Wizard Theodore: El accidente que cambió la historia. En 1975, mientras su madre lo regañaba, detuvo el disco con la mano, descubriendo accidentalmente el Scratch.'
      ]},
      { type: 'timeline', content: 'Hitos del Turntablismo', timelineEvents: [
        { year: 1973, event: 'Herc extiende el primer Break en una fiesta del Bronx.' },
        { year: 1975, event: 'Theodore descubre el scratch por accidente.' },
        { year: 1977, event: 'Flash perfecciona el crossfader y la medición de compases.' },
        { year: 1983, event: 'Grandmixer D.ST lanza "Rockit" con Herbie Hancock, llevando el scratch al mundo.' }
      ]},
      { type: 'quote', content: '"Yo no inventé el DJing, yo inventé el control sobre el sonido." — Grandmaster Flash' }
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
      { type: 'heading', content: 'El Arte de la Deconstrucción Musical' },
      { type: 'diagram', content: 'Anatomía de un Beat: Bombo, Caja y Sample Chopped', imageUrl: 'https://img.youtube.com/vi/N5_eFmUdh1o/maxresdefault.jpg' },
      { type: 'text', content: 'El sampling no es un robo, es un collage auditivo. Consiste en extraer un fragmento (sample) de una obra existente y recontextualizarlo para crear una nueva pieza. Un DJ que produce entiende la estructura rítmica para que el beat no solo suene bien, sino que sea "pinchable".' },
      { type: 'video_embed', content: 'Producción de Beats para DJs: De la Teoría a la Práctica', videoId: 'N5_eFmUdh1o' },
      { type: 'list', content: 'Flujo de Trabajo (Workflow):', items: [
        '1. Crate Digging: La búsqueda obsesiva de sonidos olvidados o texturas únicas.',
        '2. Chopping: Trocear el break o la melodía en partes pequeñas para reorganizarlas.',
        '3. Layering: Superponer sonidos (ej. un kick de 808 bajo un bombo de disco de funk) para ganar potencia.',
        '4. Sequencing: Ordenar los elementos en un patrón polirítmico.',
        '5. Mixing Básica: EQ y compresión para que el sample se asiente con los drums.'
      ]},
      { type: 'heading', content: 'Ecosistema de Producción' },
      { type: 'text', content: 'Desde el legendario MPC60 de Roger Linn hasta los DAWs modernos como FL Studio, Ableton o BandLab, la tecnología ha democratizado la creación. Lo importante no es la herramienta, sino tu oído para encontrar el "bucle perfecto".' },
      { type: 'warning', content: 'Clearance legal: Si usas samples de artistas conocidos para fines comerciales, necesitas permiso legal. Como DJ Toy o Writer, usa material libre de derechos (Royalty Free) para evitar bloqueos.' }
    ],
    resources: [
      { type: 'video', title: 'Beat Making for Beginners - Hip Hop Production', url: 'https://www.youtube.com/watch?v=N5_eFmUdh1o', description: 'Tutorial de producción de beats y sampling para DJs' },
      { type: 'tool', title: 'BandLab', url: 'https://www.bandlab.com/', description: 'DAW gratuito' },
      { type: 'tool', title: 'Looperman', url: 'https://www.looperman.com/', description: 'Samples gratuitos' }
    ]
  },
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
      { type: 'heading', content: 'Deconstrucción y Recomposición Rítmica' },
      { type: 'diagram', content: 'Metodología del Beat Juggling: Loops, Strobing y Pase de Beats', imageUrl: 'https://img.youtube.com/vi/kkewLEraVm4/maxresdefault.jpg' },
      { type: 'text', content: 'El Beat Juggling es la máxima expresión del DJ como músico de orquesta rítmica. Consiste en utilizar dos copias del mismo disco para aislar sonidos (kicks, snares) y crear un patrón rítmico totalmente nuevo en vivo. No solo manipulas el disco, estás RE-ESCRIBIENDO la partitura original mediante el control físico del tiempo.' },
      { type: 'video_embed', content: 'Masterclass de Beat Juggling: Técnicas de Competición', videoId: '8uLXqNcXn3k' },
      { type: 'list', content: 'Técnicas Fundamentales:', items: [
        'Backspinning de Precisión: Retornar el disco manualmente al punto exacto para crear un loop infinito de 1 o 2 compases.',
        'Strobing: Alternar ráfagas rápidas de sonido entre ambos platos para crear una síncopa nerviosa y energética.',
        'Pushing & Pausing: Retrasar o adelantar el plato intencionalmente para cambiar el "swing" del beat.',
        'Body Tricks: Integrar movimientos físicos (detrás de la espalda, con el codo) en la rutina de juggling.'
      ]},
      { type: 'formula', content: 'Precisión Milimétrica', formula: 'A 90 BPM, el margen de error para un backspin limpio es inferior a los 50 milisegundos.' },
      { type: 'warning', content: 'Esta técnica exige una memoria muscular perfecta de los puntos de marca (stickers) en tu vinilo. Si no puedes soltar el disco exactamente en el "uno" el 100% de las veces, el público escuchará el desfase (drift).' }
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
      { type: 'heading', content: 'Cifrado del Turntablismo: TTM' },
      { type: 'diagram', content: 'Sistema de Notación TTM: el lenguaje gráfico del DJ', imageUrl: 'https://img.youtube.com/vi/cfT0RZ1QaZk/maxresdefault.jpg' },
      { type: 'text', content: 'Al igual que un pianista usa partituras, el Turntablist dispone del Turntablist Transcription Method (TTM). Es un sistema gráfico donde el eje vertical representa la posición del disco y el horizontal el tiempo. Permite documentar rutinas complejas y compartirlas con la comunidad global.' },
      { type: 'video_embed', content: 'Introducción al Sistema TTM: Lectura y Escritura de Scratches', videoId: 'cfT0RZ1QaZk' },
      { type: 'list', content: 'Simbología Vital:', items: [
        'Líneas ascendentes/descendentes: Dirección del disco (Fwd / Rev).',
        'Zonas de silencio: Bloques donde el crossfader está cerrado.',
        'Puntos de ataque: El lugar exacto del sonido donde ocurre el corte.',
        'Velocidad de rampa: La inclinación de la línea define la velocidad (tonalidad) del scratch.'
      ]},
      { type: 'exercise', content: 'EJERCICIO: Busca la "partitura" TTM de un Orbit y trata de ejecutarla leyendo solo el gráfico. Es el nivel máximo de comprensión técnica.' }
    ],
    resources: [
      { type: 'video', title: 'TTM Notation Explained - Turntable Technique Markings', url: 'https://www.youtube.com/watch?v=cfT0RZ1QaZk', description: 'Introducción al sistema de notación TTM para scratching' },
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
    prerequisites: ['djing-scratches-basicos'],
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
    prerequisites: ['djing-scratches-basicos'],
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
    id: 'djing-beat-juggling-intro',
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
      { type: 'video_embed', content: 'Masterclass: Mezcla Armónica y Sistema Camelot', videoId: 'ePxFvNGaBQk' },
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

  // ==================== LECCIONES DEL MANUAL PROFESIONAL 2026 ====================
  {
    id: 'djing-ia-2026',
    title: 'IA y el DJ en 2026: El Exoesqueleto Creativo',
    description: 'Cómo la Inteligencia Artificial está transformando el DJing moderno: stems en tiempo real, biometría de audiencias y el debate humano vs. máquina.',
    duration: '35 min',
    xpReward: 85,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['djing-competencias'],
    content: [
      { type: 'heading', content: 'El Nuevo Paradigma: La IA como Exoesqueleto' },
      { type: 'diagram', content: 'Algoriddim djay Pro AI: separación de stems y mezcla asistida por IA en tiempo real', imageUrl: 'https://img.youtube.com/vi/w_Po6gbYD70/maxresdefault.jpg' },
      { type: 'text', content: 'En 2026, la Inteligencia Artificial en el DJing trasciende la simple sincronización de ritmos (sync). Los asistentes de mezcla de nueva generación emplean algoritmos de aprendizaje automático capaces de analizar la microestructura de las composiciones sonoras y decodificar el impacto emocional intrínseco de cada pista.' },
      { type: 'video_embed', content: 'IA en la Cabina: Deconstrucción por Stems en Tiempo Real', videoId: 'w_Po6gbYD70' },
      { type: 'heading', content: 'Separación de Stems en Tiempo Real' },
      { type: 'text', content: 'La tecnología de separación de stems en tiempo real es la innovación más disruptiva para la cabina desde el CDJ. Herramientas como el ecosistema Algoriddim djay Pro permiten aislar instantáneamente las frecuencias vocales, los arreglos instrumentales y la percusión de una pista estéreo pregrabada, facilitando la creación de mashups y remezclas exclusivas directamente en directo.' },
      { type: 'list', content: 'Capacidades de stems en tiempo real (2026):', items: [
        'Extracción de vocals: separar la voz de una pista comercial en vivo para usarla sobre otro beat.',
        'Aislamiento de percusión: extraer el loop de batería y layerear sobre instrumentales propias.',
        'Separation de instrumentales: quitar la batería para crear versiones acapella + melodía.',
        'Neural mix: mezclar stems individuales de dos canciones creando combinaciones imposibles en el studio tradicional.',
        'Exportación sin compresión: stems de máxima calidad para remezclas analíticas posteriores.'
      ]},
      { type: 'heading', content: 'IA para Masterización Automática y Análisis de Audiencia' },
      { type: 'text', content: 'Las redes neuronales actuales son capaces de masterizar automáticamente grabaciones de sets en vivo, corrigiendo imperfecciones transitorias y optimizando el rango dinámico para cumplir con los estándares de sonoridad LUFS exigidos por las plataformas de streaming. A nivel de club, el desarrollo de sensores biométricos y cámaras de análisis algorítmico evalúa en tiempo real las expresiones faciales, el nivel de energía térmica y el movimiento cinético del público para retroalimentar la selección musical del DJ.' },
      { type: 'comparison', content: 'IA en el DJing: aplicaciones por nivel de madurez (2026)', tableData: {
        header: ['Aplicación IA', 'Madurez Tecnológica', 'Adopción en Cabina', 'Impacto Real'],
        rows: [
          ['Sync automático de BPM', 'Madura (>10 años)', 'Universal', 'Bajo (herramienta básica)'],
          ['Stem separation en tiempo real', 'Avanzada (2023-2026)', 'Alta en setups premium', 'Alto — transforma la actuación'],
          ['Harmonic mixing sugerido por IA', 'Madura', 'Alta', 'Medio — acelera decisiones'],
          ['Análisis biométrico de audiencia', 'Experimental', 'Muy baja', 'Potencial alto, sin estándar'],
          ['Masterización automática post-set', 'Avanzada', 'Media', 'Alto para distribución digital'],
          ['Avatares virtuales / Actuación VR', 'Emergente', 'Baja', 'Disruptivo a medio plazo'],
        ]
      }},
      { type: 'heading', content: 'El Debate: ¿La IA Sustituye al DJ?' },
      { type: 'quote', content: '"La conexión empática y emocional entre el artista humano y su audiencia permanece inalterable. La IA se erige no como un sustituto, sino como un exoesqueleto creativo."' },
      { type: 'text', content: 'La literatura técnica y los profesionales coinciden: la IA no puede replicar la capacidad de lectura emocional del público, la narrativa artística biográfica ni la conexión física entre el DJ y la sala. Lo que sí automatiza son las tareas mecánicas repetitivas: análisis de BPM, etiquetado de tonalidades, transiciones básicas. El DJ que adopta estas herramientas libera ciclos cognitivos para enfocarse en lo irreemplazable: la selección musical con alma, la manipulación emocional de la sala y la construcción de identidad artística.' },
      { type: 'heading', content: 'Realidad Virtual y Actuaciones Holográficas' },
      { type: 'text', content: 'Proyectos como las actuaciones holográficas del tipo Hatsune Miku y los ecosistemas algorítmicos de plataformas como Mubert introducen entidades virtuales e hiperrealistas que permiten actuaciones inmersivas a distancia. Para el DJ humano, esto no es una amenaza sino una extensión: la identidad artística puede existir simultáneamente en múltiples geografías mediante representación holográfica o avatar interactivo, sin requerir la presencia física.' },
      { type: 'tip', content: 'La herramienta más valiosa que debes dominar en 2026 no es el stem separation en sí, sino la habilidad de integrar estas capacidades en tu flujo creativo sin perder tu voz artística. La IA hace lo técnico mecánico; tú haces lo humano irreproducible.' },
      { type: 'exercise', content: 'EJERCICIO: Descarga la versión de prueba de Algoriddim djay Pro. Elige una pista conocida y activa el Neural Mix para separar sus stems en tiempo real. Experimenta mezclando los vocals de esa pista sobre el beat de otra completamente diferente. Documenta qué combinaciones suenan musicalmente coherentes y por qué.' }
    ],
    resources: [
      { type: 'video', title: 'Algoriddim djay Pro AI - Neural Mix y Stems en Tiempo Real', url: 'https://www.youtube.com/watch?v=w_Po6gbYD70', description: 'Demo oficial de separación de stems e IA en djay Pro 5' },
      { type: 'tool', title: 'Algoriddim djay Pro', url: 'https://www.algoriddim.com/', description: 'Software DJ con IA para stems, neural mix y mezcla asistida' },
      { type: 'tool', title: 'Mubert', url: 'https://mubert.com/', description: 'Generación de música por IA para contextos de streaming y actuación' }
    ]
  },

  {
    id: 'djing-certificacion',
    title: 'Certificación Académica: Berklee, DJP y los Estándares Globales',
    description: 'Panorama de los programas académicos que definen el estándar profesional del DJ en 2026: Berklee College, DJP Music School, Point Blank y el DJ Test.',
    duration: '30 min',
    xpReward: 70,
    level: 'Writer',
    category: 'profesional',
    content: [
      { type: 'heading', content: 'La Profesionalización del Sector' },
      { type: 'video_embed', content: 'Berklee Online: Programas de Certificación DJ Profesional', videoId: 'BiAfYdHhDu8' },
      { type: 'diagram', content: 'Estándares Académicos en el DJing Moderno', imageUrl: 'https://img.youtube.com/vi/BiAfYdHhDu8/maxresdefault.jpg' },
      { type: 'text', content: 'La profesionalización definitiva del sector ha impulsado la creación de infraestructuras pedagógicas rigurosas y estandarizadas. La obtención de una certificación como DJ profesional exige la superación de módulos que integran destreza biomecánica, teoría musical, ingeniería de audio y estrategias de negocio en la industria musical.' },
      { type: 'heading', content: 'Berklee College of Music: El Estándar Internacional' },
      { type: 'text', content: 'Berklee ofrece programas de pregrado especializados en DJing moderno. Su curso "Learn to DJ with Traktor" (código mtec-365), estructurado como un curso online de 12 semanas con un valor de 3 créditos académicos ($1.575 USD), guía al estudiante desde los fundamentos de la mezcla hasta el diseño de actuaciones en directo complejas.' },
      { type: 'list', content: 'Resultados de aprendizaje exigidos en Berklee (programa Traktor):', items: [
        'Diseño de sets cohesivos con narrativa musical definida.',
        'Ejecución magistral del beatmatching manual y automático.',
        'Mezcla por frases (phrasing) de 8 y 16 compases.',
        'Uso quirúrgico de ecualizadores (EQ) y filtros en transiciones.',
        'Personalización avanzada de la interfaz Traktor Pro.',
        'BeatJump, modo Flux y técnicas avanzadas de bucle.',
        'Remixing: warping de audio, mapeo de tempo, diseño de sonido.'
      ]},
      { type: 'comparison', content: 'Programas de certificación DJ 2026', tableData: {
        header: ['Institución', 'Enfoque', 'Duración', 'Herramientas Principales'],
        rows: [
          ['Berklee College (EE.UU.)', 'Transición básico → actuación creativa en vivo', 'Online, 12 semanas (3 créditos, $1.575)', 'Traktor Pro, MIDI avanzado'],
          ['Berklee Remixing', 'Deconstrucción, warping y stems para distribución', 'Online, 12 semanas (3 créditos, $1.575)', 'A cappellas, stems, DAWs'],
          ['DJP Music School (Madrid)', 'Certificación técnica DVS y software multipista', 'Presencial, prácticas ilimitadas', 'Serato, Rekordbox, Pioneer/Technics'],
          ['YMS Valencia', 'Producción musical integral + DJing experto', '660 horas (330 teoría + 330 práctica)', 'Ableton Suite, Max for Live'],
          ['Point Blank (Londres/Ibiza)', 'Carrera DJ/Productor, posicionamiento industrial', 'Presencial y online, mentoría', 'Ableton, hardware profesional'],
          ['Pulse Barcelona', 'Escena electrónica catalana, clases one-to-one', 'Presencial y online', 'CDJ-3000, Technics, Ableton'],
        ]
      }},
      { type: 'heading', content: 'El Módulo DJP Music School: Estructura por Niveles' },
      { type: 'text', content: 'El "Programa Certificado DJ Profesional" de DJP Music School está diseñado en módulos progresivos de alta densidad. El Módulo 1 evalúa conceptos fundamentales: arquitectura de la cabina, estructura musical, ajuste de ritmos, sincronización entre vinilos y reproductores digitales (CDJ), manejo de Serato y Rekordbox, y operativa con DVS (Digital Vinyl System). El Módulo 2 exige dominio de mezcla armónica, 3-Deck Mixing, efectos externos, Hot Cues y preparación rigurosa de bibliotecas.' },
      { type: 'heading', content: 'El DJ Test: Autodiagnóstico Profesional' },
      { type: 'text', content: 'El "DJ Test" es una herramienta de autodiagnóstico donde los profesionales son calificados en un espectro porcentual (0-100) sobre cinco dimensiones clave.' },
      { type: 'list', content: 'Dimensiones del DJ Test:', items: [
        'Equipamiento: Conocimiento técnico del hardware y software de la cabina.',
        'Descubrimiento musical: Capacidad para encontrar y curar nueva música de calidad.',
        'Técnicas analógicas: Dominio del scratching, beatmatching manual y manipulación física del vinilo.',
        'Lectura de audiencia: Habilidad para leer y responder a la sala en tiempo real.',
        'Táctica de promoción comercial: Gestión de marca, presencia digital y relaciones con promotores.'
      ]},
      { type: 'tip', content: 'La certificación académica no reemplaza las horas en la cabina, pero sí establece credibilidad ante promotores, venues y agencias de booking que buscan profesionales que puedan demostrar fundamentos sólidos y verificables.' },
      { type: 'exercise', content: 'EJERCICIO DE AUTODIAGNÓSTICO: Aplica el marco del DJ Test a tu propio nivel actual. Puntúate del 0 al 10 en cada dimensión (equipamiento, descubrimiento musical, técnicas analógicas, lectura de audiencia, táctica comercial). Identifica tus dos dimensiones más débiles y diseña un plan de 3 meses para mejorarlas específicamente.' }
    ],
    resources: [
      { type: 'video', title: 'Berklee Online - DJ Courses and Music Production', url: 'https://www.youtube.com/watch?v=BiAfYdHhDu8', description: 'Descripción general de los programas académicos de DJing en Berklee Online' },
      { type: 'tool', title: 'Berklee Online - DJ Courses', url: 'https://online.berklee.edu/', description: 'Cursos certificados online de Berklee para DJs y productores' },
      { type: 'tool', title: 'DJP Music School', url: 'https://www.djpmusicschool.com/', description: 'Escuela DJ profesional en Madrid con certificación técnica' }
    ]
  },

  {
    id: 'djing-psicoac-avanzada',
    title: 'Psicoacústica y Arquitectura Musical del DJ Profesional',
    description: 'Fundamentos científicos de la mezcla: phrasing matemático, Memory Cues en Rekordbox, Rueda de Camelot avanzada y equilibrio frecuencial multibanda para transiciones de calidad de masterización.',
    duration: '45 min',
    xpReward: 90,
    level: 'King',
    category: 'teoria',
    prerequisites: ['djing-phrasing', 'djing-harmonic-mixing'],
    content: [
      { type: 'heading', content: 'El Phrasing como Competencia Base de la Pirámide' },
      { type: 'video_embed', content: 'La Ciencia de la Mezcla: Phrasing y Arquitectura Musical', videoId: 'Kn_1BSsz4Vw' },
      { type: 'diagram', content: 'Memory Cues en Rekordbox: Estructura Visual de la Pista', imageUrl: 'https://img.youtube.com/vi/Kn_1BSsz4Vw/maxresdefault.jpg' },
      { type: 'text', content: 'La unidad de medida crítica para el DJ profesional no es el compás individual, sino la "frase" musical. La inmensa mayoría de las pistas diseñadas para la pista de baile están estructuradas rítmicamente en macro-bloques de 8 o 16 compases. Cualquier evento significativo — introducción de un instrumento, entrada del vocal principal, el drop — ocurre matemáticamente al inicio de una nueva frase.' },
      { type: 'text', content: 'Si un DJ superpone los ritmos de dos canciones pero ignora la alineación de sus frases estructurales, la energía de ambas pistas colisionará de manera disonante, interrumpiendo la biomecánica del baile. Los tutores avanzados enfatizan que el phrasing debe ser la competencia base en la pirámide de habilidades, antecediendo a cualquier intento de aplicar ecualización o efectos.' },
      { type: 'heading', content: 'Memory Cues en Rekordbox: Taxonomía Profesional' },
      { type: 'text', content: 'La pedagogía moderna exige el uso metódico del software para mapear visualmente cada bloque estructural. En Rekordbox, los Memory Cues (puntos de memoria) deben insertarse al inicio de cada frase crítica y organizarse con una taxonomía de nombres estandarizada.' },
      { type: 'list', content: 'Sistema de Memory Cues recomendado por la industria:', items: [
        'INTRO: Inicio de la introducción instrumental (sin vocals ni drop).',
        'VOCAL IN: Primera entrada de elementos vocales o líricos.',
        'BUILD: Inicio del build-up hacia el drop (si existe).',
        'DROP: El punto climático de energía máxima.',
        'BREAK: Sección de descanso o breakdown instrumental.',
        'OUTRO: Comienzo del fade-out o sección final mixable.',
        'MIX IN: El punto óptimo para iniciar la mezcla entrante.',
        'MIX OUT: El punto límite donde la canción debe haber salido.'
      ]},
      { type: 'heading', content: 'Mezcla Armónica Avanzada: Más Allá del Camelot Básico' },
      { type: 'text', content: 'El sistema Camelot simplifica la tonalidad musical en 24 códigos (1A-12A, 1B-12B). La mezcla armónica avanzada va más allá de los movimientos básicos para explorar las relaciones funcionales entre tonalidades: dominante, subdominante y modos paralelos.' },
      { type: 'comparison', content: 'Movimientos armónicos avanzados en el Círculo de Quintas', tableData: {
        header: ['Relación Tonal', 'Movimiento Camelot', 'Efecto Emocional', 'Uso Óptimo'],
        rows: [
          ['Misma tonalidad', 'e.g. 8A → 8A', 'Perfectamente fluida, invisible', 'Mezclas largas de club, continuidad pura'],
          ['Vecino inmediato', '8A → 9A o 7A', 'Ligero cambio de energía, natural', 'Transiciones estándar de 16 compases'],
          ['Relativa mayor/menor', '8A → 8B', 'Cambio de carácter dramático pero compatible', 'Cambios de mood intencionales'],
          ['Subdominante (+5)', '8A → 1A', 'Relajación y resolución, reduce tensión', 'Descenso de energía controlado'],
          ['Dominante (+7)', '8A → 3A', 'Tensión acumulativa, anticipación', 'Builds hacia drops, momentos climáticos'],
          ['Sustitución tritonal (+6)', '8A → 2A', 'Disonancia funcional, moderno y audaz', 'Sets de vanguardia, electrónica experimental'],
        ]
      }},
      { type: 'heading', content: 'El Método del Equilibrio Frecuencial: Psicoacústica en la Cabina' },
      { type: 'text', content: 'Cuando dos pistas se superponen durante una transición, sus frecuencias interactúan acústicamente. El DJ profesional aplica el "Método del Equilibrio Frecuencial": usa psicoacústica, compresión multibanda y ecualización paramétrica para garantizar que las frecuencias graves y agudas de las pistas en transición no se cancelen entre sí, manteniendo un estándar de masterización de superventas en el entorno acústico del club.' },
      { type: 'list', content: 'Principios del equilibrio frecuencial en transiciones:', items: [
        'Nunca dos bajos simultáneos abiertos: las frecuencias de 60-100 Hz de dos pistas distintas casi nunca están en fase; se cancelan o crean distorsión.',
        'Corte de medios en la entrada: bajar los medios del track entrante durante 8 compases suaviza la percepción de "dos canciones a la vez".',
        'Brillo gradual: los altos del track entrante deben subir progresivamente, no bruscamente, para evitar la sensación de choque.',
        'Compresión multibanda mental: el DJ debe imaginar la firma espectral de cada canción y anticipar los conflictos antes de que ocurran.',
        'Stem analysis: usar visualizadores espectrales en Rekordbox o Serato para identificar dónde viven las frecuencias problemáticas de cada pista.'
      ]},
      { type: 'formula', content: 'El ciclo de transición profesional', formula: 'Compás 1-8: Track A full / Track B sin bajos → Compás 9-16: Track A sin bajos / Track B full → Compás 17-24: Fade completo de Track A, ajuste fino de EQ en Track B. Duración total de transición: 16-32 compases para calidad de club.' },
      { type: 'tip', content: 'Herramientas como Mixing Key 11 Pro escanean masivamente las bibliotecas musicales, identifican claves, sugieren alteraciones tonales y permiten exportar archivos segmentados por stems. Invertir en un análisis correcto de tu biblioteca antes de actuar multiplica la calidad de cada transición.' },
      { type: 'exercise', content: 'EJERCICIO AVANZADO: Toma 5 pistas de tu biblioteca y analiza su espectro frecuencial en un visualizador. Identifica en qué rango de Hz está el elemento dominante de cada una. Luego construye una secuencia de transiciones donde cada pareja de canciones tenga perfiles frecuenciales complementarios (una con bajo pesado + otra con medios ricos). Mezcla la secuencia aplicando el protocolo de equilibrio frecuencial y graba el resultado para análisis.' }
    ],
    resources: [
      { type: 'video', title: 'Harmonic Mixing y Camelot Wheel - Tutorial avanzado', url: 'https://www.youtube.com/watch?v=ePxFvNGaBQk', description: 'Mezcla armónica avanzada: Rueda de Camelot y movimientos del Círculo de Quintas' },
      { type: 'video', title: 'Memory Cues en Rekordbox - Organización profesional', url: 'https://www.youtube.com/watch?v=1U40_W2nS3w', description: 'Cómo insertar y nombrar Memory Cues en Rekordbox para sets de club' },
      { type: 'tool', title: 'Mixing Key 11 Pro', url: 'https://www.mixedinkey.com/', description: 'Software de análisis de tonalidades y stems para bibliotecas DJ' }
    ]
  },

  {
    id: 'djing-hardware-profesional',
    title: 'Ecosistema de Hardware Profesional: CDJ-3000, Mezcladores y Platos Híbridos',
    description: 'Guía técnica completa del hardware de cabina profesional en 2026: especificaciones del CDJ-3000, mezcladores de gama alta, rotarios de boutique y la revolución de los platos híbridos.',
    duration: '50 min',
    xpReward: 85,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['djing-fundamentos'],
    content: [
      { type: 'heading', content: 'El Estándar Industrial: Pioneer CDJ-3000' },
      { type: 'diagram', content: 'Pioneer CDJ-3000: el reproductor profesional estándar de la industria en clubs y festivales', imageUrl: 'https://img.youtube.com/vi/0v9gQP8p6NE/maxresdefault.jpg' },
      { type: 'text', content: 'El ecosistema dominante en la infraestructura global de clubs de alta gama, grandes festivales y productoras de eventos recae sobre la arquitectura de Pioneer DJ (AlphaTheta). El reproductor insignia es el Pioneer CDJ-3000, considerado el pilar no negociable en los Riders Técnicos de los artistas top mundiales. Su supremacía se basa en unas especificaciones de ingeniería acústica de grado audiófilo y procesadores multinúcleo que garantizan cero latencia bajo estrés térmico.' },
      { type: 'video_embed', content: 'El Arsenal del DJ Moderno: Equipamiento y Setup', videoId: 'eMTsbk_EXfE' },
      { type: 'comparison', content: 'Especificaciones técnicas del Pioneer CDJ-3000', tableData: {
        header: ['Métrica', 'Especificación'],
        rows: [
          ['Convertidor D/A', '32 bit'],
          ['Distorsión Armónica Total (THD)', '< 0.0018 %'],
          ['Respuesta de Frecuencia', '4 Hz — 40.000 Hz'],
          ['Nivel de Salida de Audio', '2.0 Vrms (1 kHz, 0 dB)'],
          ['Pantalla', 'LCD HD táctil a color de 9 pulgadas'],
          ['Hot Cues de hardware', '8 Hot Cues con iluminación RGB'],
          ['Conectividad', 'Pro DJ Link (LAN), USB, SD Card'],
          ['Peso', '5.5 kg'],
          ['Dimensiones', '329 × 118 × 453 mm'],
        ]
      }},
      { type: 'heading', content: 'Mezcladores: Del Estándar al Purismo Rotario' },
      { type: 'text', content: 'El flujo de señal de los reproductores se concentra en mezcladores multicanal de alto rendimiento. Las beast analógico-digitales como el DJM-V10 (6 canales, compresión individual por canal) y el estándar industrial DJM-A9 dictan el paradigma de la ecualización de club. Paralelamente, los puristas del sonido profundo están adoptando mezcladores rotarios de boutique como el AlphaTheta Euphonia, que prescinde de faders lineales verticales en favor de potenciómetros circulares, maximizando la delicadeza en las curvas de mezcla.' },
      { type: 'list', content: 'Mezcladores de referencia por segmento (2026):', items: [
        'Pioneer DJM-A9: Estándar absoluto de club. 4 canales, Magvel Pro fader, filtros avanzados, interfaz de audio integrada.',
        'Pioneer DJM-V10: 6 canales con compresión individual. El mezclador de festival de máxima flexibilidad.',
        'Allen & Heath Xone:96: Favorito de los DJs de techno y deep house. Filtros analógicos Xone legendarios.',
        'AlphaTheta Euphonia: Mezclador rotario premium. Sin crossfader, control puro mediante potenciómetros. Precio: >$2.000.',
        'Rane Seventy-Two MKII: El mezclador de batalla estándar para turntablistas y scratch DJs. Magnet crossfader.',
        'Pioneer DJM-S11: Mezclador all-in-one para trabajo standalone con stems integrados y platinas virtuales.'
      ]},
      { type: 'heading', content: 'La Revolución: Los Platos Híbridos' },
      { type: 'text', content: 'La innovación material más asombrosa de 2026 se encuentra en el dominio del tocadiscos híbrido. El Pioneer PLX-CRSS12 fusiona la reproducción analógica de vinilos genuinos con un control DVS (Digital Vinyl System) libre de brazo fonocaptor, eliminando el salto de aguja por subgraves en grandes estadios.' },
      { type: 'comparison', content: 'Comparativa de giradiscos 2026', tableData: {
        header: ['Modelo', 'Naturaleza', 'Precio USD', 'Wow/Flutter', 'Conectividad'],
        rows: [
          ['Pioneer PLX-CRSS12', 'Híbrido: Analógico + DVS sin aguja', '$1.399', '≤ 0.15% WRMS', 'USB-C, RCA analógico, MAGVEL CLAMP'],
          ['Rane Twelve MKII', 'Controlador MIDI motorizado (sin vinilo real)', '$899', 'N/A (digital)', 'USB-B, MIDI'],
          ['Technics SL-1200 MK7', 'Analógico direct-drive clásico', '$1.699 (GR)', '0.025% WRMS', 'RCA phono fijo + tierra'],
          ['Technics SL-1200 MK2 (usado)', 'Analógico clásico (el estándar histórico)', '$600-1.000', '0.025% WRMS', 'RCA phono fijo + tierra'],
        ]
      }},
      { type: 'heading', content: 'El PLX-CRSS12: Por Qué es Disruptivo' },
      { type: 'text', content: 'El PLX-CRSS12 neutraliza el némesis histórico del turntablista: el salto de aguja por ondas expansivas de subgraves en grandes estadios. La información de rotación se transmite mediante el sistema MAGVEL CLAMP (disco de control magnético sin aguja), lo que permite regular la resistencia del plato según preferencia neuromuscular. Además, integra Performance Pads mapeables por MIDI en el chasis del plato e incorpora pantallas OLED para retroalimentación visual en vivo.' },
      { type: 'heading', content: 'Sistemas All-in-One: Para Setups Autónomos' },
      { type: 'text', content: 'Para bedroom DJs, streaming studios y eventos corporativos sin necesidad de transportar múltiples equipos, el mercado 2026 ofrece robustas alternativas all-in-one. Controladores como el Pioneer Opus Quad y el AlphaTheta XDJ-AZ integran la potencia del CDJ y el mezclador en un único chasis, sin necesidad de ordenador portátil. Estos equipos ejecutan directamente desde USB/SD con el motor Rekordbox integrado.' },
      { type: 'tip', content: 'La inversión en hardware de cabina debe alinearse con tu contexto real: ¿estás en gira regular? → CDJ-3000 + DJM-A9 es obligatorio. ¿Streamer desde estudio o eventos corporativos? → Un all-in-one es más eficiente. ¿Turntablista purista? → Technics SL-1200 + Rane Seventy-Two + Serato DVS.' },
      { type: 'exercise', content: 'EJERCICIO DE CONOCIMIENTO DE RIDER: Diseña el rider técnico ideal para un set tuyo de 60 minutos en un festival mediano. Especifica modelo exacto de reproductores, mezclador, monitores de cabina, número de tomas de corriente y espacio de mesa requerido. Compara tu rider con los riders publicados por DJs de nivel similar en su sitio web o EPK.' }
    ],
    resources: [
      { type: 'video', title: 'Pioneer CDJ-3000 - Overview Completo', url: 'https://www.youtube.com/watch?v=0v9gQP8p6NE', description: 'Tutorial oficial del CDJ-3000: todas las funciones del reproductor estándar de la industria' },
      { type: 'tool', title: 'Pioneer DJ', url: 'https://www.pioneerdj.com/', description: 'Catálogo oficial de hardware CDJ, DJM y All-in-One' }
    ]
  },

  {
    id: 'djing-record-pools',
    title: 'Record Pools y Curaduría Musical Profesional',
    description: 'Sistema profesional de adquisición y gestión de música: plataformas de record pools, arquitecturas de clasificación y la construcción de una biblioteca fonográfica de élite.',
    duration: '35 min',
    xpReward: 75,
    level: 'Writer',
    category: 'profesional',
    prerequisites: ['djing-fundamentos'],
    content: [
      { type: 'heading', content: 'La Espina Dorsal del DJ: Su Biblioteca Musical' },
      { type: 'video_embed', content: 'Estrategia de Gestión de Biblioteca y Record Pools', videoId: 'zogIlsdL0js' },
      { type: 'diagram', content: 'Record Pools profesionales: BPM Supreme, DJcity y gestión de biblioteca musical para DJs', imageUrl: 'https://img.youtube.com/vi/zogIlsdL0js/maxresdefault.jpg' },
      { type: 'text', content: 'La capacidad de poseer el archivo fonográfico adecuado, en la calidad audiófila requerida y de manera lícita, es el prerrequisito ineludible del éxito.' },
      { type: 'heading', content: '¿Qué es un DJ Record Pool?' },
      { type: 'text', content: 'Un DJ Record Pool es una plataforma digital de consorcio donde, mediante el pago de una suscripción mensual o anual unificada, los DJs reciben acceso de tarifa plana y derechos de descarga ilimitada para mantener el audio perpetuamente en sus discos duros. La propuesta de valor reside en la optimización previa de las canciones para el uso en cabina: versiones Intro y Outro con rejillas de percusión extra, Acapellas aisladas, instrumentales, edits limpios (clean) sin blasfemias para radio y eventos.' },
      { type: 'comparison', content: 'Record Pools principales en 2026', tableData: {
        header: ['Plataforma', 'Especialidad', 'Costo/mes', 'App Móvil'],
        rows: [
          ['BPM Supreme', 'Omnigénero, equilibrio óptimo para formatos comerciales', '$19.99', 'Sí'],
          ['Digital DJ Pool', 'Velocidad de descarga, profesionales con restricciones temporales', '$20.00', 'Sí'],
          ['DJcity', 'Hegemonía en Hip-Hop, Reggaetón y R&B comercial', '$30.00', 'No'],
          ['zipDJ', 'Catálogo curado para electrónica pura (House, Techno, D&B)', '$35.00', 'No'],
          ['Direct Music Service (DMS)', 'Bodas, eventos privados móviles, Open Format retro', 'Variable', 'Variable'],
          ['Club Killers', 'EDM, Big Room y bangers de festival de alta energía', 'Variable', 'Variable'],
          ['Promo Only', 'Material audiovisual sincronizado para Video-DJs corporativos', 'Variable', 'Variable'],
        ]
      }},
      { type: 'heading', content: 'Bandcamp: El Abrevadero del Talento Exclusivo' },
      { type: 'text', content: 'Paralelamente a los record pools de comercialización masiva, la adquisición de rarezas experimentales y el apoyo directo al productor underground depende de plataformas de pago por pista como Bandcamp. En 2026, Bandcamp se establece como el abrevadero donde el talento minucioso encuentra material sin comprimir que garantiza exclusividad, alejando el set de un DJ del sonido genérico clónico propagado por las masas.' },
      { type: 'heading', content: 'Arquitectura de la Biblioteca: Taxonomía Profesional' },
      { type: 'text', content: 'Una gestión defectuosa de etiquetado semántico convierte miles de terabytes de música en ruido inutilizable durante la alta tensión de una actuación. La biblioteca profesional requiere una taxonomía de clasificación impecable.' },
      { type: 'list', content: 'Sistema de etiquetado recomendado para biblioteca DJ:', items: [
        'BPM: Analizado automáticamente por Rekordbox o Serato. Verificar manualmente los géneros irregulares (jazz, soul, latin).',
        'Key (Tonalidad): Código Camelot asignado por Mixed In Key o Rekordbox. Obligatorio para harmonic mixing.',
        'Energía (1-10): Escala subjetiva de intensidad. 1 = ambient / 10 = festival peak time.',
        'Fecha de lanzamiento: Para secciones throwback, nostalgia y periodización histórica.',
        'Género primario y secundario: Clasificación dual para pistas que cruzan estilos.',
        'Versión: Intro / Outro / Clean / Acapella / Instrumental / Remix. Crítico para el workflow de cabina.',
        'Playlists de contexto: "Boda aperitivo", "Club 2AM", "Festival build", "Chill warm-up". Organizar por escenario de actuación, no solo por género.'
      ]},
      { type: 'tip', content: 'Rekordbox permite exportar colecciones completas con todos los metadatos, Hot Cues y Memory Cues a USB. La preparación de la biblioteca antes de cada actuación, dedicando 30-60 minutos a revisar el material nuevo y organizar playlists contextuales, es el hábito que diferencia al profesional del amateur.' },
      { type: 'warning', content: 'La descarga de música desde plataformas sin licencia (YouTube rippers, sitios de descarga ilegales) tiene implicaciones legales directas y también de calidad: las conversiones no autorizadas frecuentemente tienen artefactos de compresión, BPM incorrectos y ausencia de las versiones editadas para DJ. El pool de pago es una inversión en la calidad de tu trabajo, no un gasto.' },
      { type: 'exercise', content: 'EJERCICIO DE GESTIÓN: Toma tu biblioteca actual. Identifica cuántas canciones tienen: (a) BPM analizado, (b) tonalidad/key asignada, (c) etiqueta de energía, (d) versión clasificada (intro/outro/clean/remix). Diseña un protocolo de etiquetado para el 100% de tu biblioteca y comprométete a mantenerlo actualizado. El objetivo es poder construir un set de 60 minutos en 15 minutos de preparación.' }
    ],
    resources: [
      { type: 'video', title: 'Los Mejores Record Pools para DJs - Comparativa 2024', url: 'https://www.youtube.com/watch?v=zogIlsdL0js', description: 'Comparativa detallada de BPM Supreme, DJcity, zipDJ y otros record pools profesionales' },
      { type: 'tool', title: 'BPM Supreme', url: 'https://www.bpmsupreme.com/', description: 'Record pool omnigénero, recomendado para DJs versátiles' },
      { type: 'tool', title: 'DJcity', url: 'https://www.djcity.com/', description: 'El pool de referencia para Hip-Hop, R&B y Reggaetón' },
      { type: 'tool', title: 'Bandcamp', url: 'https://bandcamp.com/', description: 'Plataforma de compra directa para material exclusivo y underground' }
    ]
  },

  {
    id: 'djing-lectura-pista',
    title: 'Reading the Crowd: Neuropsicología del Entretenimiento en Vivo',
    description: 'La habilidad más valiosa e intangible del DJ: leer y manipular emocionalmente la pista de baile. Señales cinésicas, empatía cognitiva vs. asertividad temática y la carpeta de crossovers como sonda de reconocimiento.',
    duration: '40 min',
    xpReward: 90,
    level: 'King',
    category: 'profesional',
    prerequisites: ['djing-phrasing', 'djing-harmonic-mixing'],
    content: [
      { type: 'heading', content: 'La Habilidad que No Enseña el Software' },
      { type: 'video_embed', content: 'Neuropsicología del Entretenimiento: Lectura de Pista', videoId: 'isM2DcyBuAQ' },
      { type: 'diagram', content: 'Reading the crowd: neuropsicología del entretenimiento y lectura de la pista de baile', imageUrl: 'https://img.youtube.com/vi/isM2DcyBuAQ/maxresdefault.jpg' },
      { type: 'text', content: 'Un dominio algorítmico del tempo y un conocimiento enciclopédico de la discografía son atributos vacíos si no están subordinados a la habilidad más valiosa del repertorio de un DJ: la capacidad para leer y manipular emocionalmente la pista de baile.' },
      { type: 'heading', content: 'La Metodología del Scan Visual Continuo' },
      { type: 'text', content: 'La metodología empírica descarta la permanencia del campo visual del DJ anclado en las ondas espectrales del monitor digital. Para procesar la retroalimentación biorrítmica de la audiencia, el profesional debe operar el hardware basándose puramente en la memoria táctil del controlador o el vinilo, permitiendo que sus ojos escaneen constantemente el entorno físico de la pista.' },
      { type: 'list', content: 'Indicadores primarios de conexión con la pista (antes de la explosión cinética):', items: [
        'Nodding (asentimiento rítmico de la cabeza): El indicador más fiable de que el compás ha conectado. Precursor neurológico del baile sostenido.',
        'Foot tapping (pulsación inconsciente del pie): El cuerpo sigue el ritmo antes de que la mente lo decida conscientemente.',
        'Shoulder movement (movimiento de hombros): Señal de que el groove está siendo procesado sensorialmente.',
        'Group formation (grupos que se organizan): Las personas que se acercan entre sí indican cohesión de la experiencia.',
        'Floor density (densidad en pista): Si la pista se despuebla progresivamente, la selección musical no está funcionando.',
        'Drink-to-dance ratio: Si la mayoría está bebiendo y mirando pero sin bailar, el set necesita ajuste de energía o género.'
      ]},
      { type: 'heading', content: 'Los Dos Constructos Cognitivos: Empatía y Asertividad' },
      { type: 'comparison', content: 'Empatía Cognitiva vs. Asertividad Temática', tableData: {
        header: ['Dimensión', 'Empatía Cognitiva', 'Asertividad Temática'],
        rows: [
          ['Definición', 'Proyección psicológica sobre la psique de la audiencia: entender qué emociones requiere la sala en cada momento', 'Capacidad de mantener el rumbo de la narrativa artística en momentos de duda o presión externa'],
          ['Cuándo activarla', 'Cuando la pista se despuebla, la energía cae o hay señales claras de desconexión', 'Cuando hay solicitudes incompatibles o cuando el set está funcionando y la tentación es desviarse'],
          ['Fallo por exceso', 'Perder identidad artística propia; set genérico y sin carácter', 'Perder al público; narcisismo artístico que vacía la pista'],
          ['Indicadores de éxito', 'La pista recupera densidad y energía después de un pivote', 'El set mantiene coherencia narrativa y el público confía en el DJ como guía emocional'],
        ]
      }},
      { type: 'heading', content: 'Empatía en Acción: El Pivote Musical' },
      { type: 'text', content: 'Si una secuencia de pistas sofisticadas pero disonantes está despoblando la pista (caída drástica de densidad y movimiento en la sala), la empatía obliga al ejecutante a pivotar su selección musical inmediatamente, reconociendo que la experiencia compartida supera las ambiciones individualistas de validación personal. El ego artístico es el enemigo número uno del DJ empático.' },
      { type: 'heading', content: 'Asertividad en Acción: Las Solicitudes y los Descensos de Energía' },
      { type: 'text', content: 'La asertividad temática implica saber cuándo implementar descensos deliberados de energía para fatigar biológicamente a la pista, creando la tensión necesaria para el próximo estallido emocional. También implica la firmeza diplomática para declinar sugerencias musicales inapropiadas o incompatibles con la progresión armónica del evento. Rechazar una solicitud de forma cortés pero firme protege la narrativa del set.' },
      { type: 'heading', content: 'La Carpeta de Crossovers: Sonda de Reconocimiento' },
      { type: 'text', content: 'Una técnica heurística recomendada por residentes de élite es la implementación sistemática de la "carpeta de crossovers, mashups y remixes" durante los primeros tercios de la sesión. Desplegar estas pistas familiares remezcladas en el formato base del evento actúa como sonda de reconocimiento: al observar las micro-reacciones del público, el DJ infiere la composición demográfica de la sala y puede trazar de forma predictiva la ruta estilística para el resto de la noche.' },
      { type: 'tip', content: 'La regla de los 3 movimientos: si has hecho 3 cambios consecutivos de energía o estilo y la pista sigue sin responder, no hagas el cuarto cambio inmediatamente. Mantén el último estado por 8-16 compases y observa. A veces la sala necesita tiempo para procesar y la impaciencia del DJ destruye el proceso.' },
      { type: 'warning', content: 'El "DJ Test" público: nunca testees material experimental en las primeras 2 horas de un set en una sala que no conoces. Los primeros 60-90 minutos son para establecer confianza con la audiencia mediante material conocido y probado. El testeo de material nuevo va en el momento de máxima conexión, cuando el público ya confía en tu criterio.' },
      { type: 'exercise', content: 'EJERCICIO DE OBSERVACIÓN: Ve a un evento de DJ como espectador (sin actuar). Dedica los primeros 30 minutos exclusivamente a observar la relación entre la música y el movimiento de la sala. Documenta: ¿qué tipo de pistas generan más densidad en pista? ¿En qué momento del set se producen los picos y valles de energía? ¿Cómo responde el DJ cuando la pista cae? Compara las decisiones del DJ con lo que tú habrías hecho.' }
    ],
    resources: [
      { type: 'video', title: 'How to Read the Crowd as a DJ - Técnicas Profesionales', url: 'https://www.youtube.com/watch?v=isM2DcyBuAQ', description: 'Estrategias profesionales para leer y responder a la audiencia en tiempo real' },
      { type: 'video', title: 'DJ Energy and Crowd Control - Advanced Techniques', url: 'https://www.youtube.com/watch?v=Kn_1BSsz4Vw', description: 'Control de energía y gestión de la narrativa emocional del set' }
    ]
  },

  {
    id: 'djing-marca-booking',
    title: 'Construcción de Marca, Ghost Production y Ecosistema Comercial',
    description: 'De técnico a empresario: producción original, la realidad del ghost production en la industria, marketing omnicanal, EPK profesional y el modelo de booking en España.',
    duration: '45 min',
    xpReward: 100,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['djing-competencias'],
    content: [
      { type: 'heading', content: 'El DJ como Emprendedor' },
      { type: 'video_embed', content: 'Estrategias de Branding y Marketing para DJs', videoId: 'A2kEHixFpVM' },
      { type: 'diagram', content: 'Construcción de marca para DJ: redes sociales, EPK, Spotify for Artists y ecosistema de booking', imageUrl: 'https://img.youtube.com/vi/A2kEHixFpVM/maxresdefault.jpg' },
      { type: 'text', content: 'La maestría acústica debe conjugarse con el espíritu empresarial para consolidar la viabilidad financiera en el competitivo mercado global de 2026. La figura del DJ ha trascendido el mero acto de reproducción musical para erigirse en el de un emprendedor, director de marketing y curador de su propia identidad corporativa.' },
      { type: 'heading', content: 'La Producción Original como Vector de Autoridad' },
      { type: 'text', content: 'Resulta estadísticamente inviable para un talento ascender a la escala de festivales y estadios masivos limitándose a reproducir el catálogo ajeno. La creación y el lanzamiento de producciones propias establece autoridad en la industria, inyecta un elemento diferenciador irreplicable en el directo y constituye el vector magnético principal para atraer patrocinadores y agencias.' },
      { type: 'heading', content: 'Ghost Production: La Realidad de la Industria' },
      { type: 'text', content: 'Es un dato de dominio público dentro de la anatomía corporativa de la industria que un porcentaje significativo del talento listado en el DJ Mag Top 100 delega activamente la compleja ingeniería de estudio a productores asalariados en la sombra (Ghost Producers). Esta tercerización contractual de la labor de composición permite a los DJs centrar todo su caudal energético en el diseño de su identidad de marca, el rendimiento en giras y la gestión masiva de audiencias.' },
      { type: 'comparison', content: 'Modelos de producción: ventajas y compromisos', tableData: {
        header: ['Modelo', 'Ventajas', 'Compromisos', 'Perfil Típico'],
        rows: [
          ['Producción propia', 'Autenticidad máxima, control creativo total, narrativa artística coherente', 'Alto costo temporal (500-1000h por álbum), requiere skills de producción avanzados', 'DJ/Producer tipo Madlib, DJ Shadow, Four Tet'],
          ['Ghost Production', 'Libera tiempo para marca, giras y performance; output rápido', 'Desconexión entre identidad pública y producción; riesgo reputacional si se revela', 'DJs de festival EDM, DJ Mag Top 100 comerciales'],
          ['Colaboración abierta', 'Combina fuerzas, crédito compartido, comunidad', 'División de royalties, posibles conflictos creativos', 'Equipos como The Chainsmokers, Disclosure'],
          ['Stems y edits propios', 'Exclusividad en el set, diferenciación sin producción full', 'Limitado a remezclas del material existente', 'DJ técnicos de club que priorizan la actuación'],
        ]
      }},
      { type: 'heading', content: 'Marketing Omnicanal: El Ecosistema Digital del DJ' },
      { type: 'text', content: 'El marketing contemporáneo demanda una cadencia implacable de distribución en redes sociales. El ecosistema algorítmico de Instagram (Reels) y TikTok favorece el material fragmentario y dinámico: behind-the-scenes, tutoriales de transiciones de 15 segundos y fragmentos visuales crudos de la cabina en directo.' },
      { type: 'list', content: 'Infraestructura de marca digital obligatoria para el DJ profesional:', items: [
        'Spotify for Artists: Perfil verificado, Artist Pick actualizado, lanzamientos con pitching previo a playlists editoriales.',
        'Electronic Press Kit (EPK): Documento profesional con foto de alta resolución, bio bilingüe (ES/EN), rider técnico, listado de actuaciones anteriores, links de redes sociales y contacto de booking.',
        'Newsletter / Email directo: Lista propia de contactos es el único canal que no depende de algoritmos externos.',
        'Bandsintown: Sincronización automática de fechas de actuación para distribución en redes afiliadas.',
        'SoundCloud / Mixcloud: Repositorio de mixes y sets grabados para el proceso de booking inicial.',
        'YouTube channel: Sets grabados en video, tutoriales y contenido educativo posicionan como autoridad técnica.'
      ]},
      { type: 'heading', content: 'El Ecosistema de Booking en España: Modelo Barcelona' },
      { type: 'text', content: 'La expansión geográfica requiere infraestructura logística que proporcionan las agencias de booking y management. En la Península Ibérica, y singularmente en Barcelona, la industria exhibe un modelo fértil construido sobre pilares como el Sónar y el Primavera Sound, complementados por propuestas anuales y emergentes.' },
      { type: 'list', content: 'Agencias de booking especializadas en España (2026):', items: [
        'Surtribe Agency: Dominante en talento emergente para el mercado de géneros urbanos (reggaetón, dembow, hip-hop). Sede dual Madrid-Barcelona.',
        'Stelar Booking / Dskonnect: Electrónica pura, techno industrial y vanguardia. Artistas como Arcanoid, Pelacha, Alderaan.',
        'TT Music / Mixpeople: Representación 360° desde dance pop ibérico hasta operaciones masivas de alquiler de hardware audiovisual corporativo.',
        'Independencia inicial: Los primeros 2-3 años de carrera raramente involucran una agencia. Autogestión + networking directo con promotores locales es la ruta más frecuente.'
      ]},
      { type: 'heading', content: 'El Ecosistema de Booking en Latinoamérica' },
      { type: 'text', content: 'El modelo latinoamericano funciona de forma análoga al español, pero descentralizado en polos regionales en lugar de una única ciudad de referencia: México (CDMX, Guadalajara, Tulum), Colombia (Bogotá, Medellín), Argentina (Buenos Aires), Chile (Santiago) y Brasil (São Paulo, Río de Janeiro) sostienen escenas de club, reguetón, techno y música urbana con sus propias agencias de booking regionales, festivales insignia (como Tomorrowland Brasil/Chile, EDC México, Nrmal, Baum Festival) y circuitos de promotores locales. En lugar de depender de un nombre de agencia específico —que cambia rápido y varía por país—, lo relevante es el patrón: cada mercado nacional tiene 2-3 agencias dominantes por género que un DJ debe investigar localmente antes de plantear una gira.' },
      { type: 'list', content: 'Cómo identificar agencias de booking regionales en Latinoamérica:', items: [
        'Investiga el lineup de los festivales insignia de tu género en el país objetivo y rastrea qué agencia representa a los headliners nacionales.',
        'Las agencias regionales suelen especializarse por género (urbano/reggaetón, techno/house, hip-hop) igual que en España — identifica cuál domina tu nicho en cada país.',
        'El networking en showcases de festivales (BPM Latam, Nrmal, Baum) y comunidades de productores locales suele ser la puerta de entrada real, más que el contacto en frío.',
        'Al igual que en España, la autogestión y el trabajo directo con promotores de club es la ruta inicial más común antes de firmar con una agencia regional.'
      ]},
      { type: 'list', content: 'Fuentes de monetización del DJ moderno (diversificación requerida):', items: [
        'Gig fees (honorarios de espectáculos): La fuente principal. Variable según nivel, mercado y tipo de evento.',
        'Regalías mecánicas por streaming: Requiere producciones propias distribuidas en plataformas.',
        'Ventas de merchandising: Camisetas, vinilos limitados, productos físicos con identidad de marca.',
        'Contenido educativo / Masterclasses: Enseñar técnica online es un ingreso recurrente con baja inversión de tiempo marginal.',
        'Influencer marketing para marcas de audio: Patrocinios de Pioneer DJ, Serato, Sennheiser, etc. para artistas con audiencias verificadas.',
        'Sincronización: Licenciar música propia para publicidad, films, videojuegos.'
      ]},
      { type: 'exercise', content: 'EJERCICIO DE MARCA: Crea tu EPK básico. Incluye: foto profesional de cabina, bio de 150 palabras (primera persona, en español e inglés), lista de 5 venues donde has actuado, rider técnico simplificado (2 CDJ-3000 o similar + mezclador + booth monitors) y 2-3 links de sets grabados. Envíalo a 3 promotores locales de tu ciudad esta semana. El booking empieza con el primer email enviado.' }
    ],
    resources: [
      { type: 'video', title: 'Cómo Construir tu Marca como DJ en 2024 - Estrategia Completa', url: 'https://www.youtube.com/watch?v=A2kEHixFpVM', description: 'Estrategia omnicanal para DJs: redes sociales, EPK, Spotify for Artists y booking' },
      { type: 'video', title: 'Ghost Production en la Industria: La Verdad sobre los DJs Top', url: 'https://www.youtube.com/watch?v=k7V3_HkaYcY', description: 'Realidad del ghost production en el mundo del DJing profesional' },
      { type: 'tool', title: 'Bandsintown for Artists', url: 'https://artists.bandsintown.com/', description: 'Sincronización de fechas de gira para distribución en redes afiliadas' }
    ]
  },

  {
    id: 'djing-legal-rider',
    title: 'Rider Técnico, SGAE y el Marco Legal del DJ en 2026',
    description: 'Derechos de autor, contratos profesionales, rider técnico detallado y la nueva jurisprudencia de la IA musical: navegando el marco legal del DJ contemporáneo.',
    duration: '50 min',
    xpReward: 110,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['djing-marca-booking'],
    content: [
      { type: 'heading', content: 'El DJ Opera Sobre el Tejido Legal' },
      { type: 'video_embed', content: 'Marco Legal del DJ: Contratos y Copyright', videoId: '0m7rI_CQ0Hs' },
      { type: 'diagram', content: 'Anatomía Jurídica del DJ Profesional', imageUrl: 'https://img.youtube.com/vi/0m7rI_CQ0Hs/maxresdefault.jpg' },
      { type: 'text', content: 'La inmersión en la élite comercial del DJ no escapa a la rigidez de las estructuras legales. Un artista moderno opera invariablemente sobre el tejido de la Propiedad Intelectual, los contratos mercantiles y la inminente frontera regulatoria de los modelos de IA generativa musical en 2026.' },
      { type: 'heading', content: 'El Contrato de Actuación: Anatomía Profesional' },
      { type: 'text', content: 'La relación entre la agencia representativa del DJ y el promotor local queda cementada a través de un contrato formal que establece inamoviblemente las fechas, la ubicación, el porcentaje de honorarios garantizados, la retención de impuestos, las disposiciones sobre videograbaciones o streaming, y el régimen sancionador en caso de incumplimiento flagrante.' },
      { type: 'list', content: 'Cláusulas imprescindibles en todo contrato de actuación DJ:', items: [
        'Honorario garantizado vs. porcentaje de taquilla: Establecer cuál prevalece y en qué condiciones.',
        'Retención fiscal sobre el caché: El promotor suele estar obligado a retener un porcentaje del caché para la declaración fiscal del artista — en España es el IRPF; en Latinoamérica cada país tiene su propio régimen (retención en la fuente, ISR, etc.), así que verifica siempre la normativa fiscal vigente en el país donde actúas.',
        'Cláusula de grabación/streaming: Autorización explícita o denegación de grabar, retransmitir o distribuir la actuación.',
        'Cláusula de cancelación: Quién asume los costos si cancela el promotor vs. si cancela el artista, con plazos específicos.',
        'Rider técnico como anexo contractual: El rider forma parte del contrato; su incumplimiento puede ser motivo de rescisión con honorarios.',
        'Cláusula de exclusividad territorial: Radio geográfico y temporal en el que el DJ no puede actuar para la competencia.'
      ]},
      { type: 'heading', content: 'El Technical Rider: El Documento Más Importante del Escenario' },
      { type: 'text', content: 'El Rider Técnico es un pliego de requerimientos no negociables que el promotor está jurídicamente obligado a facilitar in situ para asegurar la viabilidad tecnológica de la actuación. La ausencia o degradación del material provisto genera un incumplimiento material que puede habilitar al artista para suspender el evento con el cobro íntegro de su caché.' },
      { type: 'list', content: 'Rider técnico estándar de un DJ de nivel medio-alto en 2026:', items: [
        'Reproductores: 2x Pioneer CDJ-3000 (o CDJ-2000NXS2 como mínimo aceptable) interconectados mediante cable LAN para Pro DJ Link.',
        'Mezcladora: Pioneer DJM-A9 o DJM-900NXS2 como mínimo. Si hay vinilos: Rane Seventy-Two + 2x Technics SL-1200 MK7.',
        'Monitores de cabina: Par de booth monitors estéreo posicionados a nivel de oídos, con amplificación separada controlable desde la cabina.',
        'Conectividad: Mínimo 3 tomas de corriente independientes + adaptadores de la región de origen del artista.',
        'Espacio físico: Mesa de mínimo 120 cm de largo con iluminación de trabajo. Espacio seguro y accesible para discos duros y accesorios.',
        'Conectividad a internet: Para Rekordbox streaming o integración de redes sociales en directo (si aplica).',
        'Stage plot: Mapa de escenario con medidas exactas para festivals que involucren setups B2B o formatos complejos.'
      ]},
      { type: 'heading', content: 'SGAE y Derechos de Comunicación Pública en España' },
      { type: 'text', content: 'Para el despliegue de la industria musical en España, el marco de los derechos patrimoniales recae bajo la tutela de la SGAE (Sociedad General de Autores y Editores). Esta entidad gestiona colectivamente los derechos de más de 120.000 socios creativos. La comunicación pública del repertorio de música grabada impone sobre los recintos físicos la obligación de negociar y tributar una licencia de explotación de uso comercial.' },
      { type: 'list', content: 'Obligaciones SGAE para venues y DJs en España:', items: [
        'Discotecas, salas de fiesta y bares musicales: El recinto —no el DJ— es el obligado tributario ante la SGAE por la música reproducida.',
        'Streaming de actuaciones: La retransmisión online de sets con música comercial requiere licencias adicionales de la SGAE para el ámbito digital.',
        'Prohibición de mutilación: Los contratos de ejecución pública prohíben la deformación o mutilación de grabaciones (añadir efectos no consensuados, superponer letras con fines comerciales que violen los derechos morales del autor).',
        'Material propio: Si el DJ reproduce exclusivamente sus propias producciones registradas en la SGAE, puede reclamar las regalías generadas por esas actuaciones.'
      ]},
      { type: 'heading', content: 'Entidades de Gestión de Derechos en Latinoamérica' },
      { type: 'text', content: 'El marco legal del DJ varía por país, y cada mercado latinoamericano grande tiene su propia entidad de gestión colectiva de derechos de autor, equivalente funcional de la SGAE española. El principio es el mismo en todos los casos: el recinto que comunica públicamente música grabada debe negociar y pagar una licencia de explotación, y el DJ debe conocer cuál entidad rige en el país donde actúa.' },
      { type: 'list', content: 'Entidades de gestión de derechos equivalentes a la SGAE por país:', items: [
        'México: SACM (Sociedad de Autores y Compositores de México) gestiona los derechos de comunicación pública y regalías por ejecución.',
        'Argentina: SADAIC (Sociedad Argentina de Autores y Compositores de Música) cumple el mismo rol para venues, festivales y streaming de actuaciones.',
        'Colombia: SAYCO (Sociedad de Autores y Compositores de Colombia) es la entidad de gestión colectiva equivalente.',
        'España: SGAE, ya descrita arriba, para DJs y productores que trabajen o residan en territorio español.',
        'Cada país latinoamericano tiene su propia entidad (además de las mencionadas: ABRAMUS/UBC en Brasil, SCD en Chile, APDAYC en Perú, entre otras) — el DJ debe verificar cuál aplica en su país de residencia y en cada país donde actúe, ya que las obligaciones de licencia recaen típicamente sobre el recinto, pero el registro de obras propias para cobrar regalías es responsabilidad del artista ante la entidad correspondiente.'
      ]},
      { type: 'heading', content: 'La Jurisprudencia de la IA Musical en 2026' },
      { type: 'text', content: 'El mayor terremoto legal del espectro creativo radica en la intersección de la producción musical y los modelos de IA generativa. La Oficina de Derechos de Autor de los Estados Unidos ha consolidado su doctrina sobre un criterio rector fundamental: la Autoría Humana Significativa (Meaningful Human Authorship).' },
      { type: 'text', content: 'La jurisprudencia de casos pioneros (Zarya of the Dawn, 2023; Heart on My Sleeve, 2023) establece que el producto material generado directamente por IA sin intervención orgánica superior a un prompt de texto es insusceptible de protección legal bajo el copyright internacional. Los deepfakes vocales son ilegales y las plataformas tienen obligación de retiro inmediato.' },
      { type: 'comparison', content: 'Marco legal del audio generado por IA en 2026', tableData: {
        header: ['Escenario', 'Capa Gratuita (Free Tier)', 'Capa Suscripción (Paid Tier)', 'Integración Híbrida Sustancial'],
        rows: [
          ['Explotación comercial', 'Ilegal, solo uso personal', 'Permitida legalmente', 'Permitida'],
          ['Titularidad de autoría', 'Propiedad total de la plataforma', 'Zona gris jurídica', 'Propiedad exclusiva del humano'],
          ['Detección en Spotify', 'Filtrado como spam algorítmico', 'Aceptado pero etiquetado como IA', 'Aceptación plena como pista normal'],
          ['Exportación de stems', 'Baja calidad, comprimidos', 'Alta fidelidad para estudio', 'Stems para recomposición profunda'],
        ]
      }},
      { type: 'text', content: 'Para el DJ/productor que incorpora stems generados por IA en su flujo creativo, existen caminos para garantizar sus derechos: usar aplicaciones de suscripción pagada bajo el "Modelo de Licencia Autorizada", y aplicar transformación cognitiva evidente mediante arreglo estructural sustantivo (edición fuerte, mezcla con instrumentación analógica, adición de elementos humanos). El bloque musical resultante queda cobijado legalmente con estatus de copyright.' },
      { type: 'tip', content: 'La regla práctica para el DJ en 2026: Si usas IA para generar material musical, asegúrate de que tu contribución humana es tan dominante que alguien escuchando el resultado final no podría identificar "dónde está la IA". Si la IA generó el 80% del sonido y tú solo ajustaste el volumen, no tienes copyright. Si la IA generó materiales brutos y tú construiste encima de ellos con tu criterio artístico, sí tienes copyright.' },
      { type: 'exercise', content: 'EJERCICIO LEGAL: Revisa tus últimas 10 producciones o edits. Para cada una, documenta: (a) qué porcentaje del material es 100% humano, (b) qué porcentaje tiene contribución de IA, (c) qué transformación aplicaste al material de IA. Esto no es solo un ejercicio académico: si algún día hay una disputa de copyright, este registro será tu evidencia de autoría.' }
    ],
    resources: [
      { type: 'video', title: 'Contratos DJ: Lo que Debes Saber Antes de Firmar', url: 'https://www.youtube.com/watch?v=0m7rI_CQ0Hs', description: 'Guía de contratos de actuación para DJs: cláusulas esenciales y protección legal' },
      { type: 'tool', title: 'SGAE', url: 'https://www.sgae.es/', description: 'Gestión de derechos de autor en España para DJs y productores' },
      { type: 'document', title: 'US Copyright Office - AI and Copyright', url: 'https://www.copyright.gov/ai/', description: 'Guía oficial de la jurisprudencia de IA y copyright de la Oficina de Derechos de Autor de EE.UU.' }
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
      { type: 'video_embed', content: 'Historia del Turntablismo: De Jamaica al Bronx', videoId: 'jcOUYOg-dAM' },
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
      { type: 'video_embed', content: 'Biomecánica y Kinestesia del Scratch', videoId: 'ATKps4oVgcw' },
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
      { type: 'video_embed', content: 'Diseño de Sonido y EQ Creativo para DJs', videoId: 'Ig8DeYYWgwY' },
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
