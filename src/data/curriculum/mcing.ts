// Curriculum MCING - Hip Hop for Life
// Tu guia en el arte de la palabra ritmica
import type { Lesson } from '@/types'

export const MCING_LESSONS: Lesson[] = [
  // ==================== NIVEL TOY ====================
  {
    id: 'mcing-fisiologia',
    title: 'Fisiologia Vocal: El Diafragma',
    description: 'Dominio del instrumento biologico antes de escribir una sola linea.',
    duration: '25 min',
    xpReward: 55,
    level: 'Toy',
    category: 'fundamentos',
    estimatedPracticeTime: '2 semanas',
    practicalExercises: [
      {
        id: 'libro-abdomen',
        type: 'physical',
        title: 'Ejercicio del Libro',
        instructions: 'Tumbado en posicion supina, coloca un libro pesado sobre el abdomen. Al inhalar, el libro debe ELEVARSE. Al exhalar, desciende. Practica 10 minutos diarios durante 2 semanas.',
        duration: '10 min',
        frequency: 'diario',
        verificationMethod: 'timer'
      },
      {
        id: 'papel-pared',
        type: 'physical',
        title: 'Tecnica del Papel',
        instructions: 'Sostén una hoja A4 contra la pared utilizando UNICAMENTE el flujo de aire de tu exhalacion. Progresa de 30 a 60 segundos.',
        duration: '5 min',
        frequency: 'diario',
        verificationMethod: 'timer'
      }
    ],
    content: [
      { type: 'heading', content: 'El Error del 90% de los Aspirantes' },
      { type: 'diagram', content: 'Técnica de respiración diafragmática para MC: control del flujo de aire', imageUrl: 'https://img.youtube.com/vi/3QjzhsbfddI/maxresdefault.jpg' },
      { type: 'text', content: 'La mayoria opera bajo una respiracion toracica ineficiente que genera ruido, limita la potencia y fatiga las cuerdas vocales prematuramente. El rap exige una densidad silabica por minuto SUPERIOR al canto melodico.' },
      { type: 'video_embed', content: 'Respiración Diafragmática para Rap: Técnica completa de soporte vocal', videoId: '3QjzhsbfddI' },
      { type: 'heading', content: 'Respiracion Diafragmatica vs. Clavicular' },
      { type: 'text', content: 'Debes eliminar la respiracion superficial (de pecho/hombros). Al inhalar por la nariz, el abdomen debe expandirse sin que el torax se mueva. Al exhalar con labios fruncidos, el abdomen desciende controladamente.' },
      { type: 'comparison', content: 'Comparacion de tecnicas respiratorias', tableData: {
        header: ['Aspecto', 'Clavicular (Mala)', 'Diafragmatica (Correcta)'],
        rows: [
          ['Movimiento', 'Hombros suben', 'Abdomen se expande'],
          ['Capacidad', 'Limitada', 'Maxima'],
          ['Fatiga vocal', 'Alta', 'Baja'],
          ['Control', 'Pobre', 'Preciso']
        ]
      }},
      { type: 'warning', content: 'PROHIBIDO el grito. Destruye las cuerdas vocales y demuestra falta de tecnica. La potencia viene del diafragma, no de la garganta.' },
      { type: 'tip', content: 'Practica la respiracion ANTES de empezar a rapear. Es la base de todo lo demas.' }
    ],
    resources: [
      { type: 'video', title: 'Respiracion Diafragmatica para Rap', url: 'https://www.youtube.com/watch?v=3QjzhsbfddI', description: 'Tecnica de respiracion abdominal' },
      { type: 'video', title: 'Ejercicios de Resistencia Vocal', url: 'https://www.youtube.com/watch?v=gPg7WSTGwF0', description: 'Entrenamiento de resistencia' }
    ]
  },
  {
    id: 'mcing-metrica',
    title: 'Metrica y Compas 4/4',
    description: 'Entendimiento del tiempo musical como base del rap.',
    duration: '30 min',
    xpReward: 60,
    level: 'Toy',
    category: 'fundamentos',
    estimatedPracticeTime: '2 semanas',
    practicalExercises: [
      {
        id: 'contar-compas',
        type: 'physical',
        title: 'Contar el Compas',
        instructions: 'Escucha un beat a 90 BPM y cuenta: 1-2-3-4. Aplaude SOLO en el 4. Practica hasta que sea automatico.',
        duration: '10 min',
        frequency: 'diario',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'El Compas de 4/4' },
      { type: 'diagram', content: 'Estructura del compás 4/4 en rap: kick, snare y subdivisiones rítmicas', imageUrl: 'https://img.youtube.com/vi/ybTFo9w11Kc/maxresdefault.jpg' },
      { type: 'text', content: 'El rap se asienta en un compas de 4/4 (compasillo). Cada compas tiene 4 pulsos: el bombo (kick) suele caer en el 1 y 3, la caja (snare) en el 2 y 4. Una BARRA equivale a UN compas.' },
      { type: 'video_embed', content: 'Métrica y Compás 4/4: Tutorial de estructura rítmica en el rap', videoId: 'ybTFo9w11Kc' },
      { type: 'formula', content: 'BPM y duracion', formula: '1 compas a 90 BPM = 60/90 x 4 = 2.66 segundos' },
      { type: 'heading', content: 'La Estructura Estandar' },
      { type: 'list', content: 'Anatomia de una cancion de rap:', items: [
        'Intro: 4-8 barras',
        'Verso 1: 16 barras (estandar)',
        'Hook/Coro: 8 barras - LA SECCION MAS CRITICA',
        'Verso 2: 16 barras',
        'Hook: 8 barras',
        'Bridge/Verso 3: 8-16 barras',
        'Outro'
      ]},
      { type: 'heading', content: 'Entrar en la Caja' },
      { type: 'text', content: 'Tu rima debe "aterrizar" con la silaba tonica en el cuarto pulso del compas (donde cae la caja/snare). Esto se llama "entrar en la caja". Si tu rima cae fuera del tiempo, suena amateur.' },
      { type: 'tip', content: 'El HOOK debe contener la idea central y ser suficientemente pegadizo para actuar como el titulo de la cancion.' }
    ],
    resources: [
      { type: 'video', title: 'Metrica: Compas y Rima', url: 'https://www.youtube.com/watch?v=ybTFo9w11Kc', description: 'Tutorial de metrica basica' },
      { type: 'video', title: 'Freestyle Tutorial: Compas y Metaplasmo', url: 'https://www.youtube.com/watch?v=r4uZHh94iGk', description: 'Barra y estructura' }
    ]
  },
  {
    id: 'mcing-glosario',
    title: 'Glosario Esencial del MC',
    description: 'Vocabulario tecnico que todo MC debe dominar.',
    duration: '20 min',
    xpReward: 45,
    level: 'Toy',
    category: 'fundamentos',
    content: [
      { type: 'heading', content: 'Terminologia Basica' },
      { type: 'diagram', content: 'Técnicas vocales del MC - efectos y recursos de voz en el rap', imageUrl: 'https://img.youtube.com/vi/eOTbm-NvLII/maxresdefault.jpg' },
      { type: 'glossary', content: 'Glosario MC', glossaryTerms: [
        { term: 'Barra', definition: 'Una linea de rap que ocupa un compas (4 pulsos).' },
        { term: 'Flow', definition: 'La cadencia y ritmo con que entregas tus rimas.' },
        { term: 'Punchline', definition: 'Linea de remate que golpea fuerte, el climax de una seccion.' },
        { term: 'Ad-lib', definition: 'Exclamaciones de apoyo: yeah, what, uh.' },
        { term: 'Hook', definition: 'Estribillo, la parte mas memorable y repetida.' },
        { term: 'Verso', definition: 'Seccion principal de contenido, tipicamente 16 barras.' },
        { term: 'Delivery', definition: 'La forma en que entregas: entonacion, emocion, energia.' },
        { term: 'Doble tempo', definition: 'Rapear al doble de velocidad normal.' },
        { term: 'Freestyle', definition: 'Improvisacion sin letra preparada.' },
        { term: 'Battle', definition: 'Competencia entre MCs.' }
      ]},
      { type: 'tip', content: 'Usa estos terminos correctamente. Confundir "barra" con "rima" o "flow" con "estilo" delata al principiante.' },
      { type: 'video_embed', content: 'Técnicas vocales del MC - efectos y recursos de voz en el rap', videoId: 'eOTbm-NvLII' }
    ],
    resources: [
      { type: 'video', title: 'Hip Hop Terminology: MC Rap Glossary Explained', url: 'https://www.youtube.com/watch?v=eOTbm-NvLII', description: 'Glosario de términos del MCing: bars, punchlines, multisílabas y más' },
      { type: 'video', title: 'Rap Terminology Explained for Beginners', url: 'https://www.youtube.com/watch?v=LXecqhDCVXw', description: 'Vocabulario esencial del MC explicado con ejemplos' },
      { type: 'document', title: 'Glosario Hip Hop Completo', url: 'https://www.cultura.gob.ar/glosario-de-terminos-de-hip-hop_4515/', description: 'Diccionario de terminos' }
    ]
  },

  // ==================== NIVEL APPRENTICE ====================
  {
    id: 'mcing-anatomia-cancion',
    title: 'Anatomia de la Cancion',
    description: 'Estructura profunda de una cancion de rap profesional.',
    duration: '35 min',
    xpReward: 65,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['mcing-metrica'],
    content: [
      { type: 'heading', content: 'Estructura Clasica vs. Moderna' },
      { type: 'diagram', content: 'Estructura profesional de una canción de rap: verso, hook y puente', imageUrl: 'https://img.youtube.com/vi/90yPgOZq4iw/maxresdefault.jpg' },
      { type: 'comparison', content: 'Estructuras de cancion', tableData: {
        header: ['Seccion', 'Clasica (16 barras)', 'Moderna (Variable)'],
        rows: [
          ['Intro', '4-8 barras', '0-4 barras'],
          ['Verso', '16 barras fijas', '12-20 barras'],
          ['Hook', '8 barras', '4-8 barras'],
          ['Bridge', 'Opcional', 'Comun'],
          ['Outro', '4 barras', 'Fade out']
        ]
      }},
      { type: 'heading', content: 'El Arco Narrativo' },
      { type: 'text', content: 'Una cancion de rap no es solo rimas: es una historia o argumento que progresa. Verso 1 plantea, Verso 2 desarrolla, Verso 3 resuelve o intensifica.' },
      { type: 'video_embed', content: 'Estructura profesional de una canción de rap: verso, hook y puente', videoId: '90yPgOZq4iw' },
      { type: 'list', content: 'Elementos de cada seccion:', items: [
        'Intro: Establece atmosfera, puede ser hablado o instrumental',
        'Verso 1: Introduce tema, personaje o situacion',
        'Hook: Sintetiza el mensaje central, debe ser memorable',
        'Verso 2: Desarrolla, profundiza o presenta conflicto',
        'Bridge: Cambio de ritmo o perspectiva',
        'Verso 3: Climax o resolucion'
      ]},
      { type: 'exercise', content: 'EJERCICIO: Analiza 3 canciones clasicas y mapea su estructura exacta. Identifica intro, versos, hooks, bridges y outro.' }
    ],
    resources: [
      { type: 'video', title: 'Anatomía de una Canción de Rap Profesional', url: 'https://www.youtube.com/watch?v=90yPgOZq4iw', description: 'Estructura de versos, hooks y puentes' },
      { type: 'video', title: 'How to Structure a Rap Song', url: 'https://www.youtube.com/watch?v=4fHw4GeW3EU', description: 'Tutorial de estructura de canción' },
      { type: 'video', title: 'Song Structure Tutorial', url: 'https://colemizestudios.com/how-to-rap-song-structure/', description: 'Estructura de canciones' }
    ]
  },
  {
    id: 'mcing-retorica',
    title: 'Retorica: Figuras Literarias',
    description: 'Dominio de las tecnicas poeticas que elevan el nivel lirico.',
    duration: '35 min',
    xpReward: 70,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['mcing-glosario'],
    content: [
      { type: 'heading', content: 'Mas Alla de la Rima Simple' },
      { type: 'diagram', content: 'Figuras literarias en el rap: aliteración, anáfora, calambur y rimas multisílaba', imageUrl: 'https://img.youtube.com/vi/-2DTshAVvAs/maxresdefault.jpg' },
      { type: 'text', content: 'El rap de elite supera la rima consonante basica (gato/pato) y emplea estructuras complejas que demuestran dominio linguistico.' },
      { type: 'video_embed', content: 'Figuras Literarias en Batallas de Rap: recursos retóricos avanzados', videoId: '-2DTshAVvAs' },
      { type: 'heading', content: 'Figuras Esenciales' },
      { type: 'glossary', content: 'Figuras retoricas', glossaryTerms: [
        { term: 'Aliteracion', definition: 'Repeticion de sonidos consonantes para crear musicalidad interna ("Peter Piper picked a peck").' },
        { term: 'Anafora', definition: 'Repeticion al INICIO de varios versos ("Yo soy el que..., Yo soy el que...").' },
        { term: 'Calambur', definition: 'Fragmentacion silabica que cambia el sentido ("tu tumba y tu anima lista" vs "tu tumba y tu animalista").' },
        { term: 'Paranomasia', definition: 'Palabras con fonetica similar pero significados distantes.' },
        { term: 'Antanaclasis', definition: 'Repeticion de una palabra con diferentes significados en la misma frase.' },
        { term: 'Metafora', definition: 'Identificacion de un elemento con otro por similitud.' },
        { term: 'Simil', definition: 'Comparacion explicita usando "como" o "cual".' }
      ]},
      { type: 'heading', content: 'Rimas Multisilabicas' },
      { type: 'text', content: 'El nivel Writer requiere rimas donde coinciden 3, 4 o 5 silabas vocalicas. Ejemplo: "imposible/invisible" (coinciden las vocales i-i-e).' },
      { type: 'quote', content: '"It aint hard to tell, I excel then prevail" - Nas (rima interna + multisilabica)' },
      { type: 'exercise', content: 'EJERCICIO: Escribe 10 pares de rimas multisilabicas de al menos 4 silabas cada una. No uses palabras obvias.' }
    ],
    resources: [
      { type: 'video', title: 'Figuras Literarias en Batallas', url: 'https://www.youtube.com/watch?v=-2DTshAVvAs', description: 'Poesia en batallas de rap' },
      { type: 'document', title: 'Guia FundeuRAE de Freestyle', url: 'https://www.fundeu.es/documentos/GuiaFreestyleRedBullFundeuRAE.pdf', description: 'Guia oficial de redaccion' }
    ]
  },
  {
    id: 'mcing-flow',
    title: 'Flow como Matematica Ritmica',
    description: 'Visualizacion y dominio de la cadencia sobre el beat.',
    duration: '30 min',
    xpReward: 65,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['mcing-metrica'],
    content: [
      { type: 'heading', content: 'El Metodo de Notacion de Rakim' },
      { type: 'diagram', content: 'Cuadrícula de flow: método de notación rítmica de Rakim para colocar sílabas sobre el compás', imageUrl: 'https://img.youtube.com/vi/10C-Q3NIlzU/maxresdefault.jpg' },
      { type: 'text', content: 'Basado en revelaciones del documental "The Art of Rap": visualiza o escribe puntos en una cuadricula de 4/4 (16 puntos por compas) para encajar tus silabas con precision MATEMATICA entre los bombos y las cajas.' },
      { type: 'video_embed', content: 'The Art of Rap: Rakim explica su método de notación de flow sobre el compás', videoId: '10C-Q3NIlzU' },
      { type: 'heading', content: 'Variaciones Ritmicas' },
      { type: 'list', content: 'Estilos de flow que debes dominar:', items: [
        'Tresillo (Triplet Flow): Popular en el Trap, divide el compas en grupos de 3.',
        'Staccato: Percutivo y cortado, cada silaba es un golpe separado.',
        'Laid-back: Intencionalmente retrasado respecto al beat, da sensacion de calma.',
        'Doble Tempo: Duplicacion de silabas en el mismo espacio temporal.',
        'Syncopated: Acentos en tiempos debiles, crea tension.'
      ]},
      { type: 'exercise', content: 'EJERCICIO: Toma una letra de 4 barras y rapeala de 3 formas diferentes: staccato, laid-back y doble tempo. Grabate y compara.' },
      { type: 'warning', content: 'El doble tempo sin diccion clara es inutil. Velocidad sin claridad = ruido.' }
    ],
    resources: [
      { type: 'documentary', title: 'The Art of Rap (Ice-T)', url: 'https://www.youtube.com/watch?v=10C-Q3NIlzU', description: 'Documental sobre tecnica lirica' },
      { type: 'video', title: 'Ejercicios de Doble Tempo', url: 'https://www.youtube.com/watch?v=WsZ14mafQRU', description: 'Practica de velocidad' }
    ]
  },

  // ==================== NIVEL WRITER ====================
  {
    id: 'mcing-storytelling',
    title: 'Storytelling Narrativo',
    description: 'El arte de contar historias a traves del rap.',
    duration: '40 min',
    xpReward: 75,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['mcing-retorica'],
    content: [
      { type: 'heading', content: 'El MC como Narrador' },
      { type: 'diagram', content: 'Técnicas de storytelling en hip hop: punto de vista, arco narrativo y detalles sensoriales', imageUrl: 'https://img.youtube.com/vi/HjNTu8jdukA/maxresdefault.jpg' },
      { type: 'text', content: 'Mas alla de las punchlines y el braggadocio, el storytelling es la prueba maxima de habilidad lirica. Requiere coherencia, desarrollo de personajes y arc narrativo.' },
      { type: 'video_embed', content: 'Storytelling en Hip Hop: análisis de técnicas narrativas de los maestros del rap', videoId: 'HjNTu8jdukA' },
      { type: 'list', content: 'Elementos del storytelling:', items: [
        'Punto de vista: Primera, segunda o tercera persona',
        'Tiempo verbal: Presente para inmediatez, pasado para reflexion',
        'Detalles sensoriales: Describe lo que el personaje ve, huele, siente',
        'Dialogos: Voces diferentes para distintos personajes',
        'Climax: El momento de maxima tension'
      ]},
      { type: 'heading', content: 'Ejemplos Clasicos' },
      { type: 'list', content: 'Canciones de referencia:', items: [
        'Slick Rick - Childrens Story',
        'Nas - Rewind',
        'Immortal Technique - Dance With the Devil',
        'Eminem - Stan'
      ]},
      { type: 'exercise', content: 'EJERCICIO: Escribe un tema de 3 versos contando una historia completa con inicio, desarrollo y desenlace. No uses coro.' }
    ],
    resources: [
      { type: 'video', title: 'Storytelling in Hip Hop', url: 'https://www.youtube.com/watch?v=HjNTu8jdukA', description: 'Analisis de tecnicas narrativas' },
      { type: 'video', title: 'Slick Rick - Childrens Story: Storytelling Analysis', url: 'https://www.youtube.com/watch?v=iIJl_a4Wcrk', description: 'Análisis técnico del storytelling clásico del hip-hop' }
    ]
  },
  {
    id: 'mcing-doble-tempo',
    title: 'Doble Tempo (140+ BPM)',
    description: 'Tecnica avanzada de velocidad con claridad.',
    duration: '35 min',
    xpReward: 80,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['mcing-flow', 'mcing-fisiologia'],
    estimatedPracticeTime: '1 mes',
    practicalExercises: [
      {
        id: 'trabalenguas-diario',
        type: 'physical',
        title: 'Trabalenguas Diarios',
        instructions: 'Practica trabalenguas a velocidad creciente cada dia. Empieza lento, aumenta gradualmente.',
        duration: '10 min',
        frequency: 'diario',
        verificationMethod: 'timer'
      }
    ],
    content: [
      { type: 'heading', content: 'La Fisica del Doble Tempo' },
      { type: 'diagram', content: 'Doble tempo: cálculo de sílabas por compás y entrenamiento progresivo de velocidad', imageUrl: 'https://img.youtube.com/vi/WsZ14mafQRU/maxresdefault.jpg' },
      { type: 'formula', content: 'Calculo de silabas', formula: 'A 90 BPM: 1 compas = 2.66 seg. Toy: 8-12 silabas/compas. King: 20-24 silabas = 9 silabas/segundo' },
      { type: 'text', content: 'El doble tempo no es solo rapear rapido: es mantener claridad articulatoria, ritmo preciso y contenido coherente a velocidades extremas.' },
      { type: 'video_embed', content: 'Double Time Tutorial: entrenamiento de velocidad con claridad articulatoria', videoId: 'WsZ14mafQRU' },
      { type: 'heading', content: 'Entrenamiento Progresivo' },
      { type: 'practice_routine', content: 'Rutina de velocidad', routineItems: [
        { step: 'Trabalenguas a tempo lento', duration: '5 min', notes: 'Enfasis en articulacion' },
        { step: 'Aumentar BPM gradualmente', duration: '10 min', notes: '10 BPM cada 2 minutos' },
        { step: 'Verso propio a velocidad normal', duration: '5 min', notes: 'Memorizacion perfecta' },
        { step: 'Mismo verso a doble tempo', duration: '10 min', notes: 'Sin perder claridad' }
      ]},
      { type: 'warning', content: 'Si no se entiende lo que dices, no vale. La velocidad sin claridad es ruido.' },
      { type: 'tip', content: 'Trabaja la diccion separadamente de la velocidad. Primero claridad, luego rapidez.' }
    ],
    resources: [
      { type: 'video', title: 'Double Time Tutorial', url: 'https://www.youtube.com/watch?v=WsZ14mafQRU', description: 'Entrenamiento de velocidad' },
      { type: 'video', title: 'Tech N9ne Chopper Style - Técnica de Velocidad', url: 'https://www.youtube.com/watch?v=N9PIKqJi4Ws', description: 'Demostración de chopper rapping y técnica de doble tempo' }
    ]
  },
  {
    id: 'mcing-grabacion',
    title: 'El Estudio en Casa: BandLab',
    description: 'Grabacion y produccion de demos con herramientas gratuitas.',
    duration: '40 min',
    xpReward: 80,
    level: 'Writer',
    category: 'practica',
    content: [
      { type: 'heading', content: 'BandLab como Herramienta Pedagogica' },
      { type: 'diagram', content: 'Configuración de estudio en casa con BandLab: grabación vocal, layers y mezcla básica', imageUrl: 'https://img.youtube.com/vi/CpkEgFWFdiE/maxresdefault.jpg' },
      { type: 'text', content: 'Un MC moderno debe ser capaz de grabarse y producir maquetas de calidad. BandLab es gratuita, multiplataforma y suficiente para nivel profesional.' },
      { type: 'video_embed', content: 'Mixing Rap Vocals en BandLab: tutorial de grabación y mezcla vocal gratuita', videoId: 'CpkEgFWFdiE' },
      { type: 'heading', content: 'Tecnicas de Grabacion Vocal' },
      { type: 'list', content: 'Capas vocales esenciales:', items: [
        'Lead Vocal: La toma principal, grabada con maxima claridad.',
        'Ad-libs: Exclamaciones de apoyo ("yeah", "what") situadas en el fondo de la mezcla.',
        'Doubling: Segunda pista de frases clave para dar grosor y enfasis estereofonico.'
      ]},
      { type: 'heading', content: 'Mezcla Basica' },
      { type: 'list', content: 'Cadena vocal basica:', items: [
        'Ecualizacion sustractiva: Corta frecuencias graves innecesarias (bajo 80Hz).',
        'Compresion: Nivela la dinamica de la voz para que no haya partes demasiado fuertes o debiles.',
        'Reverb/Delay: Usa con moderacion para dar espacio sin enmascarar la diccion.'
      ]},
      { type: 'warning', content: 'Evita el "clipping" (distorsion digital). Si la senal entra en rojo, baja el volumen de entrada.' },
      { type: 'exercise', content: 'EJERCICIO: Graba un verso de 16 barras con lead vocal + doubling en las rimas finales + 4 ad-libs. Exporta y escucha en diferentes dispositivos.' }
    ],
    resources: [
      { type: 'tool', title: 'BandLab', url: 'https://www.bandlab.com/', description: 'DAW gratuito online' },
      { type: 'video', title: 'Mixing Rap Vocals en BandLab', url: 'https://www.youtube.com/watch?v=CpkEgFWFdiE', description: 'Tutorial de mezcla vocal' }
    ]
  },

  // ==================== NIVEL OLD SCHOOL ====================
  {
    id: 'mcing-historia',
    title: 'Historia: Sedgwick Ave a FMS',
    description: 'Evolucion del MCing desde los origenes hasta las competencias modernas.',
    duration: '35 min',
    xpReward: 75,
    level: 'King',
    category: 'historia',
    prerequisites: ['knowledge-genesis'],
    documentaryRequired: ['art-of-rap'],
    content: [
      { type: 'heading', content: 'El MC Antes del Rap' },
      { type: 'diagram', content: 'El nacimiento del Hip Hop: los orígenes del MCing', imageUrl: 'https://img.youtube.com/vi/10C-Q3NIlzU/maxresdefault.jpg' },
      { type: 'text', content: 'El MC (Master of Ceremonies) era el animador de la fiesta, el que hablaba sobre los beats del DJ. De ahi evolucionaron las rimas.' },
      { type: 'video_embed', content: 'El nacimiento del Hip Hop: los orígenes del MCing', videoId: '10C-Q3NIlzU' },
      { type: 'timeline', content: 'Evolucion del MCing', timelineEvents: [
        { year: 1973, event: 'DJ Kool Herc y los primeros MCs en el Bronx' },
        { year: 1979, event: 'Rappers Delight - primer hit comercial' },
        { year: 1982, event: 'The Message - rap consciente' },
        { year: 1988, event: 'Golden Age: Rakim eleva la lirica' },
        { year: 1996, event: 'Costa Este vs Costa Oeste' },
        { year: 2005, event: 'Nace la era del freestyle competitivo' },
        { year: 2017, event: 'Explosion de FMS y ligas profesionales' }
      ]},
      { type: 'heading', content: 'Eras del Rap' },
      { type: 'list', content: 'Periodos historicos:', items: [
        'Old School (1973-1983): Party rap, rimas simples, energia',
        'Golden Age (1986-1996): Complejidad lirica maxima',
        'Gangsta Era (1988-1998): Narrativa de calle, Costa Oeste',
        'Bling Era (1997-2006): Materialismo, mainstream',
        'Blog Era (2006-2012): Internet cambia distribucion',
        'Streaming Era (2012-presente): Nuevos modelos de negocio'
      ]},
      { type: 'exercise', content: 'EJERCICIO: Escucha un tema representativo de cada era y analiza como cambia el flow, el contenido y la produccion.' }
    ],
    resources: [
      { type: 'documentary', title: 'The Art of Rap', url: 'https://www.youtube.com/watch?v=10C-Q3NIlzU', description: 'Historia del MCing' },
      { type: 'video', title: 'Historia del Hip Hop', url: 'https://rapealo.com/blog/hiphoptimeline/', description: 'Timeline interactivo' }
    ]
  },

  // ==================== NIVEL KING ====================
  {
    id: 'mcing-freestyle',
    title: 'Freestyle Elite: Criterios FMS',
    description: 'Preparacion para competencias de nivel FMS y Red Bull.',
    duration: '45 min',
    xpReward: 100,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['mcing-doble-tempo'],
    estimatedPracticeTime: '3 meses',
    practicalExercises: [
      {
        id: 'rapscript-brutal',
        type: 'daily',
        title: 'RapScript Modo Brutal',
        instructions: 'RapScript en modo Hard, palabras cada 2 segundos, durante 3 minutos sin parar. Si fallas, reinicia. Practica hasta completarlo 5 veces seguidas.',
        duration: '15 min',
        frequency: 'diario',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'Criterios de Evaluacion Profesional' },
      { type: 'diagram', content: '¿Cómo hacer freestyle? Tutorial completo de rap improvisado', imageUrl: 'https://img.youtube.com/vi/-IjKKlqeuaE/maxresdefault.jpg' },
      { type: 'text', content: 'En ligas como FMS, los jueces califican en escala del 0 al 10, partiendo de nota base 5. Los criterios son:' },
      { type: 'video_embed', content: '¿Cómo hacer freestyle? Tutorial completo de rap improvisado', videoId: '-IjKKlqeuaE' },
      { type: 'list', content: 'Criterios FMS:', items: [
        'Contenido: Calidad de rimas, originalidad, coherencia y profundidad argumental.',
        'Flow: Capacidad para "surfear" la instrumental de manera armoniosa y precisa.',
        'Delivery: Entonacion, uso del espacio escenico y fuerza en la entrega.',
        'Respuesta: Inmediatez en el contraataque, priorizando sucesos del momento sobre argumentos prefabricados.'
      ]},
      { type: 'comparison', content: 'Puntuacion FMS', tableData: {
        header: ['Nota', 'Significado', 'Descripcion'],
        rows: [
          ['0-2', 'Desastre', 'Errores graves, fuera de tiempo'],
          ['3-4', 'Malo', 'Por debajo del nivel esperado'],
          ['5', 'Correcto', 'Cumple sin destacar'],
          ['6-7', 'Bueno', 'Destaca en algun aspecto'],
          ['8-9', 'Excelente', 'Destacado en todos los criterios'],
          ['10', 'Perfecto', 'Historico, memorable']
        ]
      }},
      { type: 'heading', content: 'Entrenamiento con RapScript' },
      { type: 'text', content: 'RapScript permite configurar idioma, dificultad e intervalo de cambio de palabras (2-12 segundos). Para nivel King: modo profesional con intervalo de 2 segundos.' },
      { type: 'warning', content: 'El freestyle de elite requiere ANOS de practica. No hay atajos.' }
    ],
    resources: [
      { type: 'video', title: 'How to Freestyle Rap: Techniques Used by the Pros', url: 'https://www.youtube.com/watch?v=-IjKKlqeuaE', description: 'Técnicas de freestyle: improvisación, conexión de palabras y criterios FMS' },
      { type: 'tool', title: 'RapScript', url: 'https://rapscript.net/es/', description: 'Generador de palabras para freestyle' },
      { type: 'tool', title: 'App Red Bull Batalla', url: 'https://www.redbull.com/co-es/Descarga-la-nueva-app-de-Red-Bull-Batalla-de-los-Gallos', description: 'Entrenador oficial de freestyle' },
      { type: 'document', title: 'Reglamento FMS', url: 'https://urbanroosters.news/reglamento-disciplinario-freestyle-master-series-2025-26/', description: 'Reglas oficiales de competencia' }
    ]
  },
  {
    id: 'mcing-carrera',
    title: 'Gestion de Carrera Profesional',
    description: 'Como construir una carrera sostenible como MC.',
    duration: '40 min',
    xpReward: 90,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['mcing-grabacion'],
    content: [
      { type: 'heading', content: 'El Negocio del Rap' },
      { type: 'diagram', content: 'Cómo iniciar tu carrera como artista musical independiente', imageUrl: 'https://img.youtube.com/vi/vgxLV40dy_I/maxresdefault.jpg' },
      { type: 'text', content: 'El talento no es suficiente. Un MC profesional debe entender distribucion, marketing, contratos y finanzas.' },
      { type: 'video_embed', content: 'Cómo iniciar tu carrera como artista musical independiente', videoId: 'vgxLV40dy_I' },
      { type: 'list', content: 'Pilares de la carrera:', items: [
        'Distribucion: Streaming, plataformas, sellos',
        'Marketing: Redes sociales, imagen, branding',
        'Directo: Conciertos, festivales, giras',
        'Merchandising: Ropa, productos',
        'Derechos: Copyright, royalties, contratos'
      ]},
      { type: 'heading', content: 'Construir Audiencia' },
      { type: 'text', content: 'Antes de pensar en dinero, construye una base de fans leales. La autenticidad y la consistencia son mas importantes que la viralidad.' },
      { type: 'warning', content: 'NUNCA firmes un contrato sin asesoramiento legal. Los contratos discograficos pueden ser trampas.' },
      { type: 'exercise', content: 'EJERCICIO: Crea un plan de lanzamiento para un EP de 5 canciones. Incluye timeline, presupuesto, estrategia de promocion y metas medibles.' }
    ],
    resources: [
      { type: 'video', title: 'How to Build a Rap Career - Music Industry Tips', url: 'https://www.youtube.com/watch?v=vgxLV40dy_I', description: 'Gestión de carrera musical para artistas independientes de rap' },
      { type: 'document', title: 'Guia de Industria Musical', url: 'https://eamescuelademusica.com/blog/industria-musical/', description: 'Como funciona el negocio' }
    ]
  },

  // ==================== NUEVAS LECCIONES PROFUNDAS (desde Manual Técnico) ====================
  {
    id: 'mcing-protocolo-aire',
    title: 'Protocolo de Control de Aire (5 Ejercicios)',
    description: 'Los cinco ejercicios clínicos que usan los MCs profesionales para desarrollar presión espiratoria sostenida.',
    duration: '30 min',
    xpReward: 65,
    level: 'Toy',
    category: 'fundamentos',
    prerequisites: ['mcing-fisiologia'],
    estimatedPracticeTime: '3 semanas',
    practicalExercises: [
      {
        id: 'bottle-pep',
        type: 'physical',
        title: 'Doctor Box / Bottle PEP',
        instructions: 'Llena una botella con 4-5 cm de agua. Introduce un tubo de plástico hasta el fondo. Toma una inhalación diafragmática (3-4 seg) y sopla a través del tubo manteniendo burbujas constantes. Objetivo inicial: 15-20 segundos. Objetivo avanzado: 30-45 segundos sin variación de intensidad.',
        duration: '10 min',
        frequency: 'diario',
        verificationMethod: 'timer'
      },
      {
        id: 'straw-phonation',
        type: 'physical',
        title: 'Straw Phonation (Fonación con Pajita)',
        instructions: 'Sumerge una pajita en un vaso con agua. Tararear o cantar escalas ascendentes y descendentes soplando suavemente a través de la pajita. La resistencia del agua reduce el impacto entre cuerdas vocales. Duración: 5-8 minutos de calentamiento antes de cada sesión.',
        duration: '8 min',
        frequency: 'diario',
        verificationMethod: 'timer'
      },
      {
        id: 'hissing-exercise',
        type: 'physical',
        title: 'Hissing Exercise (El Sibilante)',
        instructions: 'Inhalación diafragmática profunda (4 tiempos). Mantener 2 tiempos. Exhalar produciendo "sssss" continuo e invariable. Objetivo mínimo: 20 seg. Objetivo profesional: 35-45 seg. 5-8 repeticiones con 30 seg de descanso. Variante avanzada: contar mentalmente en semicorcheas al BPM de práctica.',
        duration: '10 min',
        frequency: 'diario',
        verificationMethod: 'timer'
      },
      {
        id: 'tecnica-papel',
        type: 'physical',
        title: 'Técnica del Papel',
        instructions: 'Sostén una hoja A4 contra una pared usando ÚNICAMENTE el flujo constante de tu exhalación. Objetivo: mantener el papel pegado 15 segundos mínimo. La pared actúa como retroalimentación visual: si cae, el flujo es insuficiente.',
        duration: '5 min',
        frequency: 'diario',
        verificationMethod: 'timer'
      }
    ],
    content: [
      { type: 'heading', content: 'Por Qué los MCs Necesitan Entrenamiento Clínico' },
      { type: 'diagram', content: '¿Cómo rapear sin fatiga vocal? Técnica y resistencia del MC', imageUrl: 'https://img.youtube.com/vi/f48KdSSQgCU/maxresdefault.jpg' },
      { type: 'text', content: 'Los ejercicios que siguen fueron desarrollados en fisioterapia respiratoria y logopedia de alto rendimiento. El MC profesional necesita mantener presión espiratoria constante durante 8-16 barras sin reposicionar el aire. Esto es imposible sin el entrenamiento correcto.' },
      { type: 'video_embed', content: '¿Cómo rapear sin fatiga vocal? Técnica y resistencia del MC', videoId: 'f48KdSSQgCU' },
      { type: 'heading', content: 'Ejercicio 1: Doctor Box / Bottle PEP' },
      { type: 'text', content: 'Técnica de fisioterapia respiratoria adaptada para entrenamiento vocal de alto rendimiento. Desarrolla la musculatura intercostal y enseña al diafragma a mantener presión constante.' },
      { type: 'list', content: 'Materiales necesarios:', items: [
        'Botella de 1.5 litros con 4-5 cm de agua',
        'Tubo de plástico flexible (diámetro 6-8 mm)',
        'Cronómetro'
      ]},
      { type: 'practice_routine', content: 'Progresión Bottle PEP', routineItems: [
        { step: 'Semana 1: Burbujeo constante', duration: '15-20 seg', notes: 'Foco en homogeneidad, no en duración' },
        { step: 'Semana 2: Aumentar duración', duration: '20-30 seg', notes: 'Sin variaciones de intensidad' },
        { step: 'Semana 3+: Objetivo profesional', duration: '30-45 seg', notes: 'Control absoluto del flujo' }
      ]},
      { type: 'warning', content: 'Evitar la hiperventilación. Si sientes mareo, detente y respira normalmente 60 segundos antes de continuar.' },
      { type: 'heading', content: 'Ejercicio 2: Straw Phonation (Fonación con Pajita)' },
      { type: 'text', content: 'Técnica avalada mundialmente en logopedia. La contrapresión del agua reduce el impacto entre cuerdas vocales, permitiendo calentamiento eficiente con mínimo desgaste. Ideal antes de sesiones largas o performances.' },
      { type: 'tip', content: 'La Straw Phonation es el único ejercicio de calentamiento vocal recomendado por el Bastian Voice Institute para cantantes y oradores de alto rendimiento. Úsalo SIEMPRE antes de grabar.' },
      { type: 'heading', content: 'Ejercicio 3: Hissing Exercise (El Sibilante)' },
      { type: 'text', content: 'Fortalece los músculos intercostales y entrena la consistencia del flujo espiratorio: condición esencial para el MCing técnico de alta velocidad. El sonido "sssss" debe sonar como un tono de señal constante, sin fluctuaciones.' },
      { type: 'formula', content: 'Métricas del Hissing Exercise', formula: 'Principiante: 20 seg | Intermedio: 30 seg | Profesional: 35-45 seg (sin variación de intensidad)' },
      { type: 'exercise', content: 'VARIANTE AVANZADA: Mientras haces el hissing, cuenta mentalmente en semicorcheas al BPM de tu pista de práctica. Esto entrena la disociación cognitiva necesaria para rimar y controlar la respiración simultáneamente.' },
      { type: 'heading', content: 'Ejercicio 4: Técnica del Papel' },
      { type: 'text', content: 'La pared actúa como biofeedback inmediato. Si el papel cae, el flujo espiratorio es insuficiente o inconsistente. Este ejercicio desarrolla la presión espiratoria sostenida y los músculos intercostales profundos.' },
      { type: 'heading', content: 'Ejercicio 5: Vocalizaciones SOVT' },
      { type: 'text', content: 'Los Semi-Occluded Vocal Tract Exercises son el estándar dorado del calentamiento vocal profesional. Se realizan al final de la rutina de control de aire.' },
      { type: 'list', content: 'Protocolo SOVT completo:', items: [
        'Humming (tarareo boca cerrada): 5 min en diferentes alturas tonales',
        'Lip trills (vibración de labios): Series de 30 seg en notas descendentes',
        'Tongue trills: Misma técnica con la lengua en posición de "r" alveolar',
        'Escalas A-E-I-O-U a distintas velocidades, enfocando resonancia frontal'
      ]},
      { type: 'heading', content: 'Higiene Vocal: Lo Que Destruye una Carrera' },
      { type: 'comparison', content: 'Factores de riesgo y prevención', tableData: {
        header: ['Factor de Riesgo', 'Consecuencia', 'Estrategia de Prevención'],
        rows: [
          ['Gritar sin soporte diafragmático', 'Nódulos vocales', 'Proyectar con diafragma, nunca forzar laringe'],
          ['Sesiones sin descanso', 'Edema de Reinke', 'Regla 45/15: 45 min práctica, 15 min silencio'],
          ['Deshidratación', 'Fatiga vocal prematura', '2.5-3 litros de agua diarios, evitar cafeína antes de actuar'],
          ['Rapear enfermo', 'Daño permanente', 'Nunca practicar con cuerdas inflamadas'],
          ['Hablar en entornos ruidosos', 'Tensión crónica', 'Usar amplificación en lugar de forzar la voz'],
          ['Aclararse la garganta', 'Irritación continua', 'Sustituir por tos seca suave o tragar saliva']
        ]
      }},
      { type: 'tip', content: 'Las dos patologías más comunes en raperos son los nódulos vocales y el edema de Reinke. Ambas son prevenibles con higiene vocal correcta. Ambas pueden terminar una carrera.' }
    ],
    resources: [
      { type: 'document', title: 'Bastian Voice Institute - SOVT Exercises', url: 'https://www.bastianvoice.com/', description: 'Instituto de logopedia de alto rendimiento' },
      { type: 'video', title: 'Straw Phonation Tutorial', url: 'https://www.youtube.com/watch?v=f48KdSSQgCU', description: 'Técnica de fonación con pajita' }
    ]
  },

  {
    id: 'mcing-faid',
    title: 'Marco FAID: Evaluación Técnica del Flow',
    description: 'El sistema de 4 ejes para analizar y mejorar cualquier aspecto del flow técnico como MC.',
    duration: '35 min',
    xpReward: 85,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['mcing-flow'],
    content: [
      { type: 'heading', content: 'El Sistema FAID de Evaluación' },
      { type: 'diagram', content: 'Entrenamiento de MC: práctica de freestyle y flow en competencia', imageUrl: 'https://img.youtube.com/vi/V4c6VASWhQw/maxresdefault.jpg' },
      { type: 'text', content: 'El marco FAID identifica los cuatro ejes críticos en la performance de un MC. Permite analizar con precisión dónde están las debilidades técnicas y diseñar un entrenamiento específico. Úsalo para autoevaluar grabaciones propias y estudiar referentes.' },
      { type: 'video_embed', content: 'Entrenamiento de MC: práctica de freestyle y flow en competencia', videoId: 'V4c6VASWhQw' },
      { type: 'comparison', content: 'Los 4 Parámetros del Marco FAID', tableData: {
        header: ['Parámetro', 'Qué Evalúa', 'Indicadores de Alto Nivel'],
        rows: [
          ['F — Flow (Ritmo)', 'Estabilidad y variación rítmica', 'Cambios de patrón sin perder el pulso, densidad variable'],
          ['A — Acento (Énfasis)', 'Colocación del peso silábico', 'Jerarquías semánticas deliberadas, punch lines bien colocadas'],
          ['I — Intonación', 'Variación de altura tonal', 'Comunicar emoción, ironía y estructura narrativa'],
          ['D — Dinámicas', 'Control de volumen y energía', 'Tensión y liberación, contraste entre secciones']
        ]
      }},
      { type: 'heading', content: 'Tipología de Flows — Los 7 Patrones' },
      { type: 'text', content: 'Cada tipo de flow tiene características técnicas distintas. El MC avanzado no tiene un solo flow: tiene acceso a todos y elige el apropiado para cada momento lírico.' },
      { type: 'glossary', content: 'Los 7 flujos fundamentales', glossaryTerms: [
        { term: 'Chop / Staccato', definition: 'Sílabas cortas y percutidas. Alto impacto rítmico, alta densidad. Ideal para: punch lines y barras de máxima presión.' },
        { term: 'Legato / Melódico', definition: 'Sílabas conectadas con suave transición. Influencia cantada. Ideal para: hooks, storytelling emocional.' },
        { term: 'Doble Tiempo', definition: 'El MC rapea al doble de la velocidad aparente del beat. Exige máximo control de dicción y diafragma.' },
        { term: 'Medio Tiempo', definition: 'Rapear a la mitad de la velocidad aparente. Crea sensación de amplitud y peso. Muy efectivo tras una sección de alta densidad.' },
        { term: 'Sincopado', definition: 'El énfasis cae sistemáticamente fuera del tiempo fuerte. Genera tensión rítmica que el oyente resuelve inconscientemente.' },
        { term: 'Triplet Flow', definition: 'Organización en grupos de 3 sílabas sobre compás de 4 tiempos. Popularizado por el Trap. Produce sensación de aceleración constante.' },
        { term: 'Ad-lib Flow', definition: 'Incorporación de exclamaciones propias en tiempo real. Comunica reactividad y presencia de ánimo en el escenario.' }
      ]},
      { type: 'heading', content: 'Cómo Construir Transiciones de Flow' },
      { type: 'text', content: 'La capacidad de cambiar de flow dentro de una misma barra o entre barras es uno de los indicadores más claros de un MC avanzado. Las transiciones deben ocurrir en puntos métricos lógicos — generalmente en tiempos fuertes o al inicio de un nuevo compás.' },
      { type: 'exercise', content: 'EJERCICIO DE TRANSICIONES: Prepara dos flows distintos para la misma letra (por ejemplo: staccato en barras 1-8, triplet en barras 9-16). Grábate y escucha críticamente: ¿suena deliberado o confuso? Si suena confuso, la transición no ocurrió en un tiempo fuerte.' },
      { type: 'heading', content: 'La Rejilla de 16 Casillas — Herramienta Cognitiva' },
      { type: 'text', content: 'Visualiza cada compás de 4/4 como una rejilla de 16 casillas (semicorcheas). Cada casilla puede estar ocupada (sílaba) o vacía (pausa/extensión de vocal). Esta herramienta fue descrita por Rakim en el documental "The Art of Rap" como su método de composición.' },
      { type: 'comparison', content: 'Densidad silábica por nivel técnico', tableData: {
        header: ['Nivel', 'Sílabas por compás', 'Subdivisión Dominante', 'Referentes'],
        rows: [
          ['Toy', '8-10', 'Corcheas', 'Old School básico'],
          ['Writer', '12-14', 'Semicorcheas simples', 'Jay-Z, Nas estrofas estándar'],
          ['King', '16-18', 'Semicorcheas complejas', 'Kendrick Lamar, J. Cole'],
          ['Legend', '20-24+', 'Fusas / Chopper', 'Twista, Tech N9ne, Eminem fast']
        ]
      }},
      { type: 'formula', content: 'Cálculo de densidad', formula: 'Sílabas por beat = total de sílabas en el compás ÷ 4 | A 140 BPM: 1 fusa = 41 ms ≈ límite humano' },
      { type: 'exercise', content: 'ANÁLISIS FAID: Graba una estrofa propia de 16 barras. Escúchala 4 veces, cada vez enfocándote exclusivamente en un parámetro: F (¿es rítmicamente estable?), A (¿los acentos están donde el contenido los necesita?), I (¿varía la entonación o es monótona?), D (¿hay contraste dinámico entre secciones?). Toma notas escritas.' },
      { type: 'tip', content: 'Referentes por parámetro FAID — F: Twista, Tech N9ne | A: Kendrick Lamar, Nas | I: DMX, Jay-Z | D: Eminem, André 3000. Estudiar referentes específicos por parámetro es más efectivo que escuchar sin criterio.' }
    ],
    resources: [
      { type: 'video', title: 'Rap Flow Analysis: Understanding Rhythm and Delivery', url: 'https://www.youtube.com/watch?v=V4c6VASWhQw', description: 'Análisis del flow: ritmo, entrega y técnicas de respiración en el rap' },
      { type: 'documentary', title: 'The Art of Rap (Ice-T) — La Rejilla de Rakim', url: 'https://www.youtube.com/watch?v=10C-Q3NIlzU', description: 'Rakim explica su método de composición en rejilla' },
      { type: 'document', title: 'Flow: The Rhythmic Voice in Rap — Kyle Adams (Music Theory Spectrum)', url: 'https://mtosmt.org/issues/mto.09.15.5/mto.09.15.5.adams.html', description: 'Análisis académico de estructuras rítmicas del rap' }
    ]
  },

  {
    id: 'mcing-proceso-escritura',
    title: 'El Proceso de Escritura en 4 Fases',
    description: 'El método sistemático que usan los MCs profesionales para componer desde la idea hasta la versión final grabable.',
    duration: '40 min',
    xpReward: 75,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['mcing-retorica', 'mcing-storytelling'],
    content: [
      { type: 'heading', content: 'Por Qué la Escritura Necesita un Proceso' },
      { type: 'diagram', content: 'Cómo escribir una letra de rap: proceso y técnica', imageUrl: 'https://img.youtube.com/vi/tKTIzG8_xaE/maxresdefault.jpg' },
      { type: 'text', content: 'La mayoría de los MCs principiantes escriben sin estructura: comienzan por la primera línea y terminan cuando "suena bien". Este método produce inconsistencia. Los MCs de alto nivel tratan la composición como ingeniería: planifican la arquitectura antes de construir.' },
      { type: 'video_embed', content: 'Cómo escribir una letra de rap: proceso y técnica', videoId: 'tKTIzG8_xaE' },
      { type: 'heading', content: 'Fase 1: Generación de Material (Word Dump)' },
      { type: 'text', content: 'Antes de escribir una sola barra, generas el material bruto. Esta fase tiene una regla absoluta: no editar durante la generación. Escribe sin juzgar.' },
      { type: 'practice_routine', content: 'Protocolo de Word Dump (10 minutos)', routineItems: [
        { step: 'Definir tema y emoción objetivo', duration: '2 min', notes: '¿Qué quieres que sienta el oyente al terminar?' },
        { step: 'Word Dump sin editar', duration: '5 min', notes: 'Todas las palabras, frases e imágenes relacionadas con el tema' },
        { step: 'Identificar campos semánticos', duration: '2 min', notes: 'Agrupa palabras por categoría de significado' },
        { step: 'Marcar rimas potenciales multisílabas', duration: '1 min', notes: 'Subráyalas, son tu material de construcción' }
      ]},
      { type: 'heading', content: 'Fase 2: Arquitectura (Barra a Barra)' },
      { type: 'text', content: 'Antes de escribir el texto final, establece el plano de la estrofa. Saber qué pasa en cada sección de 4 barras evita que la letra "se pierda" a mitad del camino.' },
      { type: 'comparison', content: 'Estructura narrativa de las 16 barras', tableData: {
        header: ['Barras', 'Función Narrativa', 'Pregunta a Responder'],
        rows: [
          ['1-4', 'Establecer tema y flow', '¿De qué trata y con qué energía abre?'],
          ['5-8', 'Desarrollar y elevar tensión', '¿Cómo se complica o profundiza el tema?'],
          ['9-12', 'Giro o complicación narrativa', '¿Qué cambia, qué se revela o contradice?'],
          ['13-16', 'Resolución o apertura al hook', '¿Cómo termina con máxima energía o pregunta abierta?']
        ]
      }},
      { type: 'heading', content: 'Fase 3: Escritura Técnica' },
      { type: 'list', content: 'Protocolo de escritura técnica:', items: [
        'Escribe la primera estrofa priorizando CONTENIDO y rima, sin pensar en el flow específico',
        'Revisa la estrofa: identifica puntos de tensión rítmica, rimas débiles y sílabas problemáticas',
        'Reescribe las barras problemáticas, esta vez con la melodía del flow en mente',
        'Verifica que cada barra tenga un "aterrizaje" rítmico coherente con el beat'
      ]},
      { type: 'heading', content: 'Fase 4: Refinamiento y Memorización' },
      { type: 'practice_routine', content: 'Protocolo de refinamiento', routineItems: [
        { step: 'Leer en voz alta al tempo (sin rapear)', duration: '5 min', notes: 'Verifica la naturalidad del fraseo' },
        { step: 'Rapear 5 veces grabando cada repetición', duration: '15 min', notes: 'No escuches entre repeticiones' },
        { step: 'Escuchar las 5 tomas críticamente', duration: '10 min', notes: 'Identifica los 3 puntos más débiles' },
        { step: 'Corregir exactamente esos 3 puntos', duration: '5 min', notes: 'No reescribas toda la barra, solo el problema' },
        { step: 'Repetir proceso hasta cero debilidades detectables', duration: 'Variable', notes: 'Estándar profesional: 10+ repeticiones' }
      ]},
      { type: 'tip', content: 'Herramientas web gratuitas para la Fase 1: RhymeZone (inglés) y Rimador.net (castellano) para expandir vocabulario de rimas. Genius.com para analizar la estructura de letras de referentes con anotaciones de la comunidad.' },
      { type: 'exercise', content: 'EJERCICIO COMPLETO: Aplica las 4 fases para escribir una estrofa de 16 barras sobre el tema "la diferencia entre el rap de ayer y el de hoy". Documenta cada fase por separado. Tiempo total: no más de 90 minutos en total. El límite de tiempo elimina la parálisis por perfeccionismo.' },
      { type: 'comparison', content: 'Herramientas web esenciales para el MC', tableData: {
        header: ['Herramienta', 'Función', 'URL', 'Costo'],
        rows: [
          ['RhymeZone', 'Banco de rimas en inglés con categorías por tipo', 'rhymezone.com', 'Gratis'],
          ['Rimador.net', 'Equivalente en castellano con rimas asonantes y consonantes', 'rimador.net', 'Gratis'],
          ['Genius.com', 'Análisis de letras con anotaciones de significado', 'genius.com', 'Gratis'],
          ['Audacity', 'Análisis de forma de onda para detectar problemas de dinámica', 'audacityteam.org', 'Gratis'],
          ['GarageBand / Reaper', 'Grabación y análisis crítico del propio delivery', 'apple.com / reaper.fm', 'Gratis/49€']
        ]
      }}
    ],
    resources: [
      { type: 'video', title: 'How to Write Rap Lyrics: Step by Step Songwriting Process', url: 'https://www.youtube.com/watch?v=tKTIzG8_xaE', description: 'Proceso de escritura de letras de rap en 4 fases: idea, esquema, redacción y refinamiento' },
      { type: 'document', title: 'RhymeZone — Banco de rimas', url: 'https://www.rhymezone.com/', description: 'Motor de rimas con categorías avanzadas' },
      { type: 'document', title: 'Rimador.net — Rimas en castellano', url: 'https://www.rimador.net/', description: 'Equivalente en español con rimas asonantes' },
      { type: 'document', title: 'Genius — Análisis de letras', url: 'https://genius.com/', description: 'Letras anotadas por la comunidad' },
      { type: 'document', title: "The Rapper's Handbook — Flocabulary", url: 'https://www.flocabulary.com/', description: 'Guía técnica de composición lírica con ejercicios progresivos' }
    ]
  },

  {
    id: 'mcing-metricas-entrenamiento',
    title: 'Rutina Semanal y Métricas de Progreso',
    description: 'El sistema de entrenamiento periódico, medible y progresivo que usan los MCs de alto nivel. Lo que no se mide, no mejora.',
    duration: '35 min',
    xpReward: 80,
    level: 'King',
    category: 'profesional',
    prerequisites: ['mcing-faid', 'mcing-protocolo-aire'],
    content: [
      { type: 'heading', content: 'Por Qué un Protocolo y No "Práctica Libre"' },
      { type: 'diagram', content: 'Calentamiento vocal para raperos: rutina de entrenamiento del MC', imageUrl: 'https://img.youtube.com/vi/rgP_zKTvlE8/maxresdefault.jpg' },
      { type: 'text', content: 'La práctica libre genera placer pero raramente genera progreso. El MC de alto nivel entrena como un atleta: con rutinas periódicas, fases diferenciadas y métricas cuantificables. Esta es la diferencia entre practicar y entrenar.' },
      { type: 'video_embed', content: 'Calentamiento vocal para raperos: rutina de entrenamiento del MC', videoId: 'rgP_zKTvlE8' },
      { type: 'heading', content: 'Rutina Diaria (45-60 minutos)' },
      { type: 'practice_routine', content: 'Sesión diaria estándar', routineItems: [
        { step: 'Calentamiento vocal', duration: '10 min', notes: 'Straw phonation + lip trills + escalas SOVT + humming' },
        { step: 'Control de aire', duration: '10 min', notes: 'Hissing (5 series) + Bottle PEP (3 series) + Técnica del Papel' },
        { step: 'Flow y métrica', duration: '15 min', notes: 'Freestyle sobre metrónomo a BPM variable + transiciones de flow' },
        { step: 'Trabajo de letra', duration: '15 min', notes: 'Escritura o refinamiento + práctica de estrofa nueva sobre pista' },
        { step: 'Enfriamiento', duration: '5 min', notes: 'Vocalizaciones suaves descendentes + respiración diafragmática lenta' }
      ]},
      { type: 'heading', content: 'Rutina Semanal por Foco' },
      { type: 'comparison', content: 'Plan semanal de entrenamiento', tableData: {
        header: ['Día', 'Foco Principal', 'Actividad Específica'],
        rows: [
          ['Lunes', 'Técnica vocal + respiración', 'Protocolo SOVT completo + Bottle PEP avanzado (series de 45 seg)'],
          ['Martes', 'Métrica y subdivisión', 'Rejilla de 16 casillas + análisis de flows grabados con evaluación FAID'],
          ['Miércoles', 'Composición', 'Escritura de 16 barras nuevas sobre una pista inédita (proceso 4 fases)'],
          ['Jueves', 'Flow y delivery', 'Freestyle de 30 min sobre diferentes géneros de beats (mínimo 3 BPM distintos)'],
          ['Viernes', 'Refinamiento técnico', 'Corrección de grabaciones de la semana + evaluación FAID de la mejor toma'],
          ['Sábado', 'Performance', 'Simulacro de performance completo de pie, en voz alta, sin parar'],
          ['Domingo', 'Escucha y estudio', 'Análisis de 2 tracks referentes + descanso vocal de 4 horas mínimo']
        ]
      }},
      { type: 'heading', content: 'Métricas de Progreso Cuantificables' },
      { type: 'text', content: 'Establece estas métricas el día 1 y vuelve a medirlas cada 4 semanas. El progreso visible en números mantiene la motivación y permite ajustar el entrenamiento.' },
      { type: 'comparison', content: 'Métricas y cómo medirlas', tableData: {
        header: ['Métrica', 'Cómo Medirla', 'Objetivo Progresivo'],
        rows: [
          ['Duración máxima de frase', 'Grabar y contar el máximo de barras sin reposicionar el aire', 'Toy: 4 barras → King: 12 barras'],
          ['BPM máximo con dicción clara', 'Subir BPM hasta que la dicción se degrade; registrar el umbral', 'Toy: 100 BPM → King: 160 BPM'],
          ['Velocidad de composición', 'Cronometrar una sesión y dividir barras producidas por hora', 'Toy: 4 barras/hora → King: 16 barras/hora'],
          ['Coherencia rítmica', 'Con metrónomo, estimar % de aterrizajes rítmicos correctos', 'Toy: 70% → King: 95%+'],
          ['Densidad rítmica promedio', 'Contar sílabas de una barra típica propia y dividir entre 4', 'Toy: 2-3 síl/beat → King: 4-5 síl/beat']
        ]
      }},
      { type: 'exercise', content: 'MEDICIÓN INICIAL: Hoy mismo, mide tus 5 métricas y anótalas con fecha. Pon una alarma para medirlas de nuevo en 4 semanas exactas. El progreso cuantificado es el mejor motivador que existe.' },
      { type: 'heading', content: 'Referentes por Categoría Técnica' },
      { type: 'comparison', content: 'MCs de referencia por habilidad específica', tableData: {
        header: ['Categoría Técnica', 'Referentes (Internacional)', 'Referentes (Castellano)'],
        rows: [
          ['Rimas multisílabas', 'Eminem, Big Pun, Tech N9ne', 'Kase-O, SFDK, Nach'],
          ['Flow sincopado y triplets', 'Kendrick Lamar, J. Cole', 'C. Tangana (período rap), Denom'],
          ['Slant rhymes y libertad creativa', 'MF DOOM, Aesop Rock', 'El Chojin, Blasfem'],
          ['Velocidad y articulación (chopper)', 'Twista, Busta Rhymes, Tonedeff', 'Adrenalin (Argentina), Canserbero'],
          ['Stage presence y conexión', 'Jay-Z, Nas, DMX', 'Nach, Toteking'],
          ['Storytelling y narrativa', 'Slick Rick, Rakim, Nas', 'Kase-O, El Chojin, Nach']
        ]
      }},
      { type: 'tip', content: 'Método de estudio de referentes: escucha 1 canción de 1 referente por categoría cada domingo. No escuches pasivamente — usa auriculares, transcrip al menos 4 barras y analiza qué hacen con el parámetro específico que estás estudiando esa semana.' }
    ],
    resources: [
      { type: 'video', title: 'Daily Rap Practice Routine - Train Like a Professional MC', url: 'https://www.youtube.com/watch?v=rgP_zKTvlE8', description: 'Rutina semanal de entrenamiento: métricas, ejercicios vocales y práctica' },
      { type: 'tool', title: 'Metronome Online — Práctica de BPM', url: 'https://www.metronomeonline.com/', description: 'Metrónomo online gratuito con BPM ajustable' },
      { type: 'tool', title: 'Audacity — Análisis de forma de onda', url: 'https://www.audacityteam.org/', description: 'Analiza visualmente la dinámica de tus grabaciones' },
      { type: 'document', title: 'Flow: The Rhythmic Voice in Rap — Kyle Adams', url: 'https://mtosmt.org/issues/mto.09.15.5/mto.09.15.5.adams.html', description: 'Paper académico sobre estructuras rítmicas del rap' }
    ]
  },

  // ==================== NIVEL WRITER — NUEVAS LECCIONES ====================
  {
    id: 'mcing-fisiologia-avanzada',
    title: 'Fisiología Vocal Avanzada: Anatomía Completa y Protocolos SOVT',
    description: 'Anatomía profunda del aparato fonador, protocolos SOVT de entrenamiento vocal y prevención de patologías profesionales.',
    duration: '35 min',
    xpReward: 75,
    level: 'Writer',
    category: 'tecnica',
    estimatedPracticeTime: '3 semanas',
    content: [
      { type: 'heading', content: 'Más Allá del Diafragma: El Aparato Fonador Completo' },
      { type: 'diagram', content: '¿Cómo el cuerpo humano produce la voz? Anatomía vocal explicada', imageUrl: 'https://img.youtube.com/vi/K7NMn5xforw/maxresdefault.jpg' },
      { type: 'text', content: 'El MC de nivel Toy aprende a respirar. El MC de nivel Writer aprende a entender cada pieza del instrumento que tiene dentro del cuerpo. El aparato fonador es un sistema de 6 subsistemas interconectados que deben funcionar en perfecta coordinación para producir un sonido de alta calidad sostenido durante performances de 30-60 minutos.' },
      { type: 'video_embed', content: '¿Cómo el cuerpo humano produce la voz? Anatomía vocal explicada', videoId: 'K7NMn5xforw' },
      { type: 'heading', content: 'Anatomía del Instrumento: Los 6 Subsistemas' },
      { type: 'comparison', content: 'Anatomía funcional del aparato fonador', tableData: {
        header: ['Estructura', 'Función Técnica', 'Impacto Directo en el MC'],
        rows: [
          ['Cuerdas Vocales (Pliegues Vocoideos)', 'Producen la frecuencia fundamental mediante vibración controlada', 'Determinan el tono, timbre y resistencia vocal a velocidades altas'],
          ['Tracto Vocal (faringe + laringe + cavidad oral)', 'Caja de resonancia ajustable en tiempo real', 'Moldea el timbre, proyección y carácter de la voz'],
          ['Cavidad Nasal y Senos Paranasales', 'Resonadores secundarios que amplifican frecuencias específicas', 'Aportan profundidad y calidez; clave para el timbre distintivo'],
          ['Labios, Lengua y Dientes', 'Articuladores: forman los fonemas con precisión milimétrica', 'Determinan la claridad de cada consonante a cualquier velocidad'],
          ['Músculos Intercostales', 'Regulan la presión espiratoria con control fino', 'Esenciales para el control de flujo en chopper y doble tempo'],
          ['Diafragma', 'Motor primario del flujo de aire', 'Base de toda la cadena: sin soporte diafragmático correcto, el resto falla']
        ]
      }},
      { type: 'heading', content: 'Las Cuerdas Vocales: Física de la Vibración' },
      { type: 'text', content: 'Las cuerdas vocales no son cuerdas sino pliegues membranosos elásticos. Su vibración no es un movimiento simple de apertura-cierre sino una onda mucosa compleja que recorre su superficie de abajo a arriba con cada ciclo. Esta mecánica es la razón por la que el uso incorrecto de la voz (apretar, forzar, gritar) genera fricción destructiva en lugar de vibración eficiente.' },
      { type: 'tip', content: 'Frecuencia de vibración: en un hombre con voz grave rapeando a intensidad conversacional, las cuerdas vocales vibran entre 85 y 180 veces por segundo. En una voz femenina, entre 165 y 255 Hz. El MC que grita fuerza las cuerdas a impactar con mayor violencia en cada ciclo: miles de micro-traumatismos por sesión.' },
      { type: 'heading', content: 'Protocolos SOVT: La Ciencia del Entrenamiento Vocal Moderno' },
      { type: 'text', content: 'SOVT (Semi-Occluded Vocal Tract Exercises) son ejercicios donde el tracto vocal se estrecha parcialmente en la boca o los labios, creando una contrapresión que reduce el impacto de las cuerdas vocales entre sí. Son el estándar de oro en logopedia de alto rendimiento y son utilizados por cantantes de ópera, presentadores de televisión y raperos técnicos de primera línea.' },
      { type: 'list', content: 'Los 3 protocolos SOVT fundamentales para el MC:', items: [
        'Straw Phonation (Fonación con Pajita): introduce una pajita estándar en un vaso con agua hasta 2 cm de profundidad. Tararear o cantar escalas soplando suavemente a través de la pajita. La resistencia del agua crea la contrapresión ideal. Duración: 5-8 minutos como calentamiento previo a cualquier sesión.',
        'Doctor Box / Bottle PEP: botella de 1.5 litros con 4-5 cm de agua, tubo de plástico de 6-8 mm de diámetro. Inhalar diafragmáticamente (3-4 segundos), exhalar a través del tubo manteniendo burbujas constantes y uniformes. Objetivo inicial: 20 segundos. Objetivo avanzado: 40-45 segundos sin variación de intensidad.',
        'Hissing Exercise (El Sibilante): inhalación diafragmática profunda en 4 tiempos, retención 2 tiempos, exhalación lenta produciendo "sssss" continuo e invariable. Objetivo mínimo: 20 segundos. Objetivo profesional: 35-45 segundos de sonido perfectamente homogéneo. Repetir 5-8 ciclos con 30 segundos de descanso entre cada uno.'
      ]},
      { type: 'exercise', content: 'PROTOCOLO DE CALENTAMIENTO COMPLETO (15 minutos antes de cada sesión): 1) 5 min de Straw Phonation en escalas ascendentes y descendentes. 2) 3 series de Bottle PEP con 30 segundos de descanso. 3) 5 series de Hissing Exercise (objetivo: mínimo 25 segundos cada una). 4) 2 minutos de humming (tarareo con boca cerrada) a distintas alturas. Registra en un cuaderno los tiempos alcanzados cada semana para medir el progreso.' },
      { type: 'heading', content: 'Higiene Vocal: Prevención de Nódulos Vocales y Edema de Reinke' },
      { type: 'text', content: 'Los nódulos vocales son callosidades que se forman en el punto de mayor impacto de las cuerdas vocales como respuesta a un trauma repetido. El edema de Reinke es una acumulación de líquido en la capa superficial de la mucosa que produce una voz ronca y grave de forma crónica. Ambas patologías son prevenibles casi al 100% con higiene vocal correcta. Son prácticamente irreversibles sin intervención médica o quirúrgica.' },
      { type: 'comparison', content: 'Tabla de higiene vocal profesional', tableData: {
        header: ['Factor de Riesgo', 'Consecuencia', 'Estrategia de Prevención'],
        rows: [
          ['Gritar sin soporte diafragmático', 'Nódulos vocales en 6-18 meses', 'Proyectar siempre desde el diafragma; nunca forzar la laringe'],
          ['Sesiones largas sin descanso', 'Inflamación aguda → edema crónico', 'Regla 45/15: 45 minutos de práctica, 15 minutos de silencio absoluto'],
          ['Deshidratación', 'Mucosa seca = mayor fricción en cada vibración', '2.5-3 litros de agua al día; nunca rapear con sed'],
          ['Practicar con cuerdas inflamadas', 'Daño permanente en tejido cicatricial', 'Nunca practicar con voz enferma; el tejido cicatricial no regenera'],
          ['Hablar en entornos ruidosos', 'Reflejo de Lombard: la voz compensa con tensión', 'Usar amplificación siempre que sea posible'],
          ['Aclararse la garganta frecuentemente', 'Micro-traumatismo repetitivo directo en mucosa', 'Sustituir por tos seca suave o tragar saliva'],
          ['Reflujo gastroesofágico', 'El ácido quema la mucosa laríngea desde abajo', 'Evitar comidas pesadas 2h antes de actuar; no picantes ni alcohol']
        ]
      }},
      { type: 'warning', content: 'SEÑALES DE ALARMA VOCAL: si notas ronquera persistente más de 2 semanas, dolor al fondar, pérdida del rango vocal superior o sensación de "nudo" en la garganta, para el entrenamiento y consulta a un otorrinolaringólogo o logopeda especializado. Continuar practicando con síntomas activos puede convertir un edema temporal en un daño permanente.' },
      { type: 'tip', content: 'El MC de nivel profesional trata su voz como un atleta trata sus músculos: calentamiento antes, enfriamiento después, hidratación constante y descanso programado. Ningún músculo mejora sin recuperación. La voz tampoco.' }
    ],
    resources: [
      { type: 'video', title: 'How Your Voice Works - Vocal Anatomy Explained', url: 'https://www.youtube.com/watch?v=K7NMn5xforw', description: 'Animación detallada de la mecánica de las cuerdas vocales y el tracto vocal' },
      { type: 'video', title: 'Straw Phonation Exercises for Singers and Speakers', url: 'https://www.youtube.com/watch?v=EBo0-wnmrFE', description: 'Tutorial completo de fonación con pajita: técnica, variantes y progresión' },
      { type: 'video', title: 'Vocal Nodules: Prevention and Care for Singers and Rappers', url: 'https://www.youtube.com/watch?v=3fFJVTv_xnU', description: 'Explicación médica de nódulos vocales y cómo prevenirlos activamente' },
      { type: 'document', title: 'Bastian Voice Institute — SOVT Resources', url: 'https://bastianvoice.com/', description: 'Recursos clínicos del Dr. Bastian sobre entrenamiento vocal de alto rendimiento' }
    ]
  },

  {
    id: 'mcing-ipa-fonetica',
    title: 'IPA y Fonética Aplicada al Rap: La Ingeniería del Sonido Lírico',
    description: 'El Alfabeto Fonético Internacional como herramienta para diseñar rimas con precisión científica, mejorar la dicción y potenciar el punch fonético.',
    duration: '40 min',
    xpReward: 80,
    level: 'Writer',
    category: 'tecnica',
    estimatedPracticeTime: '4 semanas',
    content: [
      { type: 'heading', content: 'Por Qué el MC Necesita Fonética' },
      { type: 'diagram', content: 'IPA aplicado al rap: clasificación de consonantes y vocales por efecto en el flow y la rima', imageUrl: 'https://img.youtube.com/vi/xMEFr7ghMTg/maxresdefault.jpg' },
      { type: 'text', content: 'La mayoría de los MCs trabajan con rimas por intuición: suenan parecido, por tanto riman. El MC técnico de nivel Writer da un paso más y trabaja con la arquitectura sonora real de las palabras. El IPA (Alfabeto Fonético Internacional) es el sistema que permite describir con exactitud absoluta cómo suena cualquier palabra en cualquier idioma, eliminando la ambigüedad de la ortografía.' },
      { type: 'video_embed', content: 'IPA Explained: el Alfabeto Fonético Internacional aplicado al diseño de rimas en rap', videoId: 'xMEFr7ghMTg' },
      { type: 'text', content: 'Esto tiene tres aplicaciones directas en el MCing: 1) Construir rimas por similitud fonética real, no ortográfica. 2) Identificar qué consonantes aportan impacto percusivo y cuáles fluidez. 3) Diagnosticar exactamente qué fonemas se pierden a alta velocidad para corregirlos en entrenamiento.' },
      { type: 'heading', content: 'Las Consonantes: Percusión Natural del Lenguaje' },
      { type: 'text', content: 'Cada tipo de consonante tiene un carácter sonoro propio que afecta directamente a la textura rítmica del flow. El MC que conoce esto puede elegir las palabras no solo por su significado sino por su impacto sónico.' },
      { type: 'comparison', content: 'Clasificación de consonantes por efecto en el flow', tableData: {
        header: ['Tipo de Consonante', 'Fonemas', 'Efecto en el Flow', 'Uso Técnico'],
        rows: [
          ['Oclusivas sordas', '/p/, /t/, /k/', 'Impacto percusivo máximo — "ataque" natural', 'Usar en puntos de acento métrico, punch lines, inicios de barras'],
          ['Oclusivas sonoras', '/b/, /d/, /g/', 'Impacto suavizado — percusión con cuerpo', 'Transiciones entre bloques rítmicos, densidad media'],
          ['Fricativas sibilantes', '/s/, /z/, /ʃ/', 'Fluidez sibilante — sensación de velocidad', 'Flows de alta densidad, chopper rapping, efecto de aceleración'],
          ['Fricativas labiodentales', '/f/, /v/', 'Textura suave — fluidez sin staccato', 'Flows melódicos, transiciones suaves entre ideas'],
          ['Nasales', '/m/, /n/, /ɲ/', 'Resonancia y calidez — timbres profundos', 'Hooks, frases emotivas, rimas de cierre con peso'],
          ['Lateral y vibrante', '/l/, /r/', 'Fluidez y roll — sensación de movimiento', 'Aliteraciones, efectos de velocidad, flows legato']
        ]
      }},
      { type: 'tip', content: 'Eminem es el maestro del uso percusivo de las oclusivas. Analiza "Rap God": "Pal-pa-ble-Pa-blo" — las /p/ actúan como hi-hats naturales. Tech N9ne usa fricativas sibilantes para crear la sensación de velocidad extrema en sus flows chopper. No es casualidad: es ingeniería fonética consciente.' },
      { type: 'heading', content: 'Las Vocales: Armonía Vocálica y Construcción de Rimas' },
      { type: 'text', content: 'En español, el sistema vocálico es relativamente simple comparado con el inglés: cinco vocales puras (/a/, /e/, /i/, /o/, /u/). Esta simplicidad es en realidad una ventaja para las rimas asonantes: dos palabras riman en asonante si sus vocales tónicas (y las siguientes) coinciden, independientemente de las consonantes.' },
      { type: 'list', content: 'Armonía vocálica aplicada al rap en español:', items: [
        'Vocales anteriores (/e/, /i/): producen resonancia frontal, más brillante y aguda. Las palabras que las contienen suenan más "agresivas" y nítidas. Ejemplo de campo asonante -i: "ciudad", "vivir", "actriz", "raíz", "sin fin".',
        'Vocales posteriores (/o/, /u/): producen resonancia posterior, más grave y oscura. Dan profundidad y peso emocional. Campo asonante -o: "control", "honor", "dolor", "amor", "canción".',
        'Vocal central (/a/): la más abierta y resonante. Proyecta con máxima potencia. Campo asonante -a: "verdad", "jamás", "caminar", "atrás", "hablar".',
        'Vocales combinadas (diptongos): "ie", "ue", "ia", "ua" crean bloques vocálicos que amplían las posibilidades de rima multisílaba. "tiem-po" / "vien-to" / "sien-to" son el mismo bloque fonético /-jento/.'
      ]},
      { type: 'heading', content: 'IPA Práctico: Análisis de Rimas Fonéticas' },
      { type: 'text', content: 'El IPA permite identificar rimas que la ortografía oculta y rechazar como rimas palabras que ortográficamente parecen similares pero suenan diferentes. El MC técnico aprende a escuchar fonemas, no letras.' },
      { type: 'comparison', content: 'Análisis fonético de rimas: ortografía vs. sonido real', tableData: {
        header: ['Par de palabras', 'Transcripción IPA', '¿Riman realmente?', 'Tipo de rima'],
        rows: [
          ['"tiempo" / "viento"', '/ˈtjempo/ / /ˈbjento/', 'Sí — bloque /-jento/', 'Consonante perfecta'],
          ['"libre" / "tigre"', '/ˈliβɾe/ / /ˈtiɣɾe/', 'Sí — asonante en /ie/', 'Slant rhyme (asonante)'],
          ['"hace" / "base"', '/ˈaθe/ / /ˈbase/', 'Parcialmente — /ase/ coincide', 'Rima asonante débil'],
          ['"oscuro" / "profundo"', '/osˈkuɾo/ / /pɾoˈfundo/', 'No — solo /u/ coincide', 'Asonante muy débil — evitar como rima principal'],
          ['"sistema" / "pistema"', '/sisˈtema/ / /pisˈtema/', 'Sí — bloque /-istema/', 'Multisílaba: 3 sílabas en rima']
        ]
      }},
      { type: 'exercise', content: 'EJERCICIO IPA BÁSICO: Toma tu último verso escrito. Para cada par de palabras que uses como rima, escribe fonéticamente qué parte está rimando. ¿Es una sola vocal? ¿Un bloque de dos sílabas? ¿Tres? Si el bloque fonético que rima es menor de dos sílabas, reescribe la barra buscando palabras con mayor coincidencia fonética. El objetivo es que cada par de rimas comparta al menos dos sílabas fonéticas.' },
      { type: 'heading', content: 'Fonética para Mejorar la Dicción a Alta Velocidad' },
      { type: 'text', content: 'A medida que aumenta el BPM o la densidad silábica, el primer elemento que se degrada es siempre la claridad consonántica. Los fonemas más vulnerables a alta velocidad son los grupos consonánticos complejos: /str/, /tsk/, /ndr/, /rpr/. Identificar los fonemas que se pierden en tus grabaciones es el primer paso para corregirlos.' },
      { type: 'list', content: 'Protocolo de diagnóstico y corrección de dicción:', items: [
        'Graba una barra tuya al 120% del tempo habitual (más rápido de lo cómodo).',
        'Transcribe lo que escuchas, no lo que escribiste — identifica qué consonantes desaparecen.',
        'Aísla los grupos consonánticos problemáticos y practica trabalenguas que los contengan.',
        'Hiperarticulación lenta: practica la barra al 50% del tempo exagerando cada consonante hasta el absurdo.',
        'Incrementa el tempo en bloques de 5 BPM hasta recuperar el tempo original con dicción clara.',
        'Regla de oro: si no puedes articularlo claramente a tempo lento, no podrás hacerlo rápido — baja la velocidad y reconstruye.'
      ]},
      { type: 'warning', content: 'Trampa común del MC técnico: confundir velocidad con habilidad. Una barra a 160 BPM con consonantes ininteligibles comunica menos que la misma barra a 120 BPM con dicción perfecta. La velocidad sin claridad es ruido, no rap.' }
    ],
    resources: [
      { type: 'video', title: 'IPA Explained: International Phonetic Alphabet for Beginners', url: 'https://www.youtube.com/watch?v=xMEFr7ghMTg', description: 'Introducción al Alfabeto Fonético Internacional con ejemplos de aplicación' },
      { type: 'video', title: 'How to Rap Faster Without Losing Clarity - Articulation Training', url: 'https://www.youtube.com/watch?v=I0KTax8EVJY', description: 'Técnicas de articulación para mantener la dicción a velocidades altas' },
      { type: 'video', title: 'Rap Linguistics: The Science of Rhyme and Flow', url: 'https://www.youtube.com/watch?v=zyOh2VNQk4I', description: 'Análisis académico de la estructura fonética del rap' },
      { type: 'tool', title: 'IPA Chart — The International Phonetic Association', url: 'https://www.internationalphoneticassociation.org/content/ipa-chart', description: 'Tabla oficial del IPA con audio de cada fonema' }
    ]
  },

  // ==================== NIVEL KING — NUEVAS LECCIONES ====================
  {
    id: 'mcing-dispositivos-retoricos',
    title: 'Dispositivos Retóricos Avanzados: El Arsenal Expresivo del MC',
    description: 'Dominio completo de los dispositivos retóricos literarios aplicados al rap: metáfora extendida, anáfora, antítesis, zeugma, enjambment, double entendre y punch lines con ejemplos reales.',
    duration: '45 min',
    xpReward: 90,
    level: 'King',
    category: 'teoria',
    estimatedPracticeTime: '4 semanas',
    content: [
      { type: 'heading', content: 'El MC como Orador Clásico' },
      { type: 'diagram', content: 'Figuras literarias en el rap: metáfora, anáfora y recursos retóricos', imageUrl: 'https://img.youtube.com/vi/Tf1Q1SRQJ2k/maxresdefault.jpg' },
      { type: 'text', content: 'La retórica —el arte de persuadir mediante el lenguaje— lleva 2.500 años siendo enseñada como disciplina formal. Aristóteles, Cicerón, Quintiliano: todos codificaron los mismos dispositivos que los mejores MCs de la historia usan instintivamente. El MC de nivel King no los usa por instinto: los usa con plena consciencia y los combina deliberadamente.' },
      { type: 'video_embed', content: 'Figuras literarias en el rap: metáfora, anáfora y recursos retóricos', videoId: 'Tf1Q1SRQJ2k' },
      { type: 'text', content: 'Un MC sin retórica es un cronómetro con rima. Un MC con retórica es un arquitecto del lenguaje que puede construir universos completos en 16 barras.' },
      { type: 'heading', content: 'Los 10 Dispositivos Retóricos Esenciales' },
      { type: 'comparison', content: 'Dispositivos retóricos: definición y aplicación', tableData: {
        header: ['Dispositivo', 'Definición Técnica', 'Ejemplo en Rap', 'Efecto en el Oyente'],
        rows: [
          ['Metáfora Extendida', 'Una metáfora que se desarrolla durante múltiples barras creando un universo conceptual coherente', 'Kase-O en "Jazz Magnetism": el jazz como territorio que coloniza con su flow durante todo el tema', 'Inmersión en un universo conceptual; sensación de profundidad narrativa'],
          ['Anáfora', 'Repetición de una palabra o frase al inicio de múltiples barras consecutivas', '"Yo soy..." / "Yo soy..." / "Yo soy..." — construcción de identidad acumulativa', 'Hipnosis rítmica; cada repetición amplifica el peso emocional de lo que sigue'],
          ['Antítesis', 'Contraposición de ideas opuestas en posición paralela para crear impacto semántico', '"Soy el hijo del rey y el padre del mendigo" — contraposición en una sola barra', 'Tensión semántica que el cerebro resuelve buscando el significado profundo'],
          ['Oxímoron', 'Unión de términos contradictorios que generan nueva significación emergente', '"Silencio ensordecedor", "oscuridad brillante", "libre prisionero"', 'Paradoja cognitiva: el cerebro debe reconciliar la contradicción'],
          ['Zeugma', 'Un verbo gobierna múltiples complementos de naturaleza dispar', '"Perdí el tiempo, la fe y el partido de vuelta" — un solo verbo, objetos incompatibles', 'Efecto cómico o dramático por la incongruencia de los complementos'],
          ['Paradoja', 'Afirmación aparentemente imposible que contiene una verdad profunda', '"Cuanto más libre, más preso" — Kendrick Lamar aplicado al éxito y sus cadenas', 'Provoca reflexión; el oyente debe trabajar para extraer el significado'],
          ['Enjambment', 'La frase continúa más allá del final de la barra, creando tensión métrica deliberada', 'La barra termina en una palabra que necesita la siguiente barra para completar el sentido', 'Suspense métrico; obliga al oyente a escuchar la siguiente barra'],
          ['Double Entendre', 'Doble sentido deliberado; la línea puede interpretarse de dos formas completamente distintas', 'MF DOOM es el maestro: cada línea funciona en al menos dos niveles semánticos simultáneos', 'El oyente descubre el segundo nivel con un "click" cognitivo satisfactorio'],
          ['Punch Line', 'Remate de una setup narrativa; la línea final que da sentido retroactivo a las anteriores', 'Setup de 3 barras + punch line en barra 4: el remate convierte las 3 barras anteriores en gancho', 'Liberación de tensión acumulada; risa, asombro o impacto emocional'],
          ['Aliteración Compuesta', 'Repetición de consonantes iniciales a través de múltiples palabras en posición métrica equivalente', '"Patria, padre, pueblo, pena" — 4 /p/ en 4 posiciones métricas', 'Efecto percusivo acumulativo; memorabilidad fonética alta']
        ]
      }},
      { type: 'heading', content: 'La Metáfora Extendida: El Dispositivo de los Maestros' },
      { type: 'text', content: 'La metáfora extendida es el dispositivo que separa a los MCs de nivel medio de los maestros. No es colocar una metáfora en una barra — es construir un sistema metafórico completo que se despliega a lo largo de toda una estrofa o incluso toda una canción, con coherencia interna absoluta.' },
      { type: 'list', content: 'Cómo construir una metáfora extendida de 16 barras:', items: [
        'Paso 1: Define el concepto abstracto que quieres comunicar (soledad, ambición, traición, crecimiento).',
        'Paso 2: Elige el dominio concreto que usarás como vehículo (guerra, arquitectura, naturaleza, cocina, astronomía).',
        'Paso 3: Lista todas las características del dominio concreto que tienen equivalente en el concepto abstracto.',
        'Paso 4: Escribe la estrofa usando exclusivamente el vocabulario del dominio concreto — nunca nombres el concepto abstracto directamente.',
        'Paso 5: El oyente debe descubrir el concepto abstracto por sí mismo. Ese descubrimiento es la recompensa que genera enganche.'
      ]},
      { type: 'exercise', content: 'EJERCICIO METÁFORA EXTENDIDA: Escribe 8 barras usando exclusivamente el dominio de "construcción" (ladrillos, cimientos, derrumbe, arquitecto, cemento, planos, andamio, cornisa) para hablar de una relación personal. Nunca uses palabras como "amor", "relación", "persona" o "sentimiento". El oyente debe entender de qué hablas sin que lo digas. Si alguien que lo lee entiende el tema sin que se lo expliques, has logrado el objetivo.' },
      { type: 'heading', content: 'Double Entendre y Punch Lines: El Arte del Doble Nivel' },
      { type: 'text', content: 'El double entendre es el dispositivo que más distingue al lirismo sofisticado de la rima básica. Requiere encontrar palabras o frases que funcionen simultáneamente en dos campos semánticos distintos sin que ninguna de las dos lecturas rompa la coherencia interna de la barra.' },
      { type: 'tip', content: 'MF DOOM era el gran maestro del double entendre. Sus letras funcionan como rompecabezas: la lectura superficial es coherente, pero la lectura profunda revela un segundo nivel de significado completamente distinto. Método de estudio: toma 4 barras de "MM..FOOD" y busca sistemáticamente el segundo nivel de lectura en cada frase.' },
      { type: 'list', content: 'Anatomía del punch line perfecto (estructura de 4 barras):', items: [
        'Barra 1 (Setup A): establece el primer elemento del escenario — debe funcionar como declaración coherente por sí sola.',
        'Barra 2 (Setup B): añade el segundo elemento — complica o desarrolla el escenario; el oyente todavía no sabe adónde va.',
        'Barra 3 (Tension): aumenta la complejidad; puede incluir un giro aparente que despiste al oyente.',
        'Barra 4 (Punch): el remate que conecta todos los elementos anteriores con una revelación inesperada que convierte lo anterior en setup de un chiste, una metáfora o un impacto emocional.'
      ]},
      { type: 'exercise', content: 'EJERCICIO PUNCH LINE: Escribe 10 setups de 3 barras sin remate. Deja reposar 24 horas. Vuelve y escribe el punch de cada uno sin releer los setups primero — deja que el subconsciente proponga el remate. Los mejores punches raramente se escriben de forma lineal: emergen cuando el cerebro ha procesado el setup sin la presión consciente de encontrar el remate.' },
      { type: 'warning', content: 'El dispositivo retórico al servicio del mensaje, no al revés. El MC que usa antítesis, anáfora y metáfora extendida en la misma barra sin razón produce ruido estilístico. Cada dispositivo debe estar al servicio de lo que quieres decir. Pregunta antes de cada recurso: ¿este dispositivo hace que lo que digo llegue con más fuerza? Si la respuesta no es un "sí" inmediato, elimínalo.' }
    ],
    resources: [
      { type: 'video', title: 'Rhetorical Devices in Hip Hop: Metaphor, Anaphora and More', url: 'https://www.youtube.com/watch?v=Tf1Q1SRQJ2k', description: 'Análisis de dispositivos retóricos clásicos en letras de rap contemporáneo' },
      { type: 'video', title: 'MF DOOM Double Entendre Analysis - Genius Breakdown', url: 'https://www.youtube.com/watch?v=nBtCHvhCMVE', description: 'Análisis profundo del uso del double entendre en la obra de MF DOOM' },
      { type: 'video', title: 'How to Write a Perfect Punchline - Rap Songwriting Tutorial', url: 'https://www.youtube.com/watch?v=3vZKbZXF8ZI', description: 'Tutorial de construcción de punch lines: setup, tensión y remate' },
      { type: 'document', title: 'Genius.com — Anotaciones de letras con análisis retórico', url: 'https://genius.com', description: 'Biblioteca de letras anotadas por la comunidad con análisis de dispositivos retóricos' }
    ]
  },

  {
    id: 'mcing-psicologia-performance',
    title: 'Psicología del Performance: La Mente del MC en el Escenario',
    description: 'Ley de Yerkes-Dodson, regulación del arousal, stage presence profesional y gestión de errores en directo. La preparación mental que separa al profesional del amateur.',
    duration: '40 min',
    xpReward: 85,
    level: 'King',
    category: 'practica',
    estimatedPracticeTime: '3 semanas',
    content: [
      { type: 'heading', content: 'El Escenario como Laboratorio de Psicología Aplicada' },
      { type: 'diagram', content: 'Miedo escénico y ansiedad en músicos: psicología del rendimiento', imageUrl: 'https://img.youtube.com/vi/NeM0jUg7T_g/maxresdefault.jpg' },
      { type: 'text', content: 'La preparación técnica es condición necesaria pero no suficiente para el performance de alto nivel. El MC que sube al escenario debe gestionar simultáneamente: la ejecución técnica (letra, flow, respiración), la interacción con el público, la respuesta emocional a lo que sucede en tiempo real, y la autogestión del arousal psicológico. Ninguna de estas capacidades se desarrolla practicando en solitario.' },
      { type: 'video_embed', content: 'Miedo escénico y ansiedad en músicos: psicología del rendimiento', videoId: 'NeM0jUg7T_g' },
      { type: 'heading', content: 'La Ley de Yerkes-Dodson: Tu Zona de Rendimiento Óptimo' },
      { type: 'text', content: 'La Ley de Yerkes-Dodson describe la relación entre activación psicológica (arousal) y rendimiento. La curva tiene forma de U invertida: tanto el arousal insuficiente (letargia, indiferencia) como el excesivo (pánico escénico, ansiedad de actuación) degradan el rendimiento. Existe una zona de arousal óptimo —diferente para cada persona— donde el rendimiento alcanza su máximo.' },
      { type: 'comparison', content: 'Niveles de arousal y su efecto en el performance del MC', tableData: {
        header: ['Nivel de Arousal', 'Síntomas Físicos y Cognitivos', 'Efecto Directo en el MC', 'Estrategia de Corrección'],
        rows: [
          ['Muy bajo (letargia)', 'Bostezo, falta de foco, pensamientos lentos', 'Flow monótono, falta de energía, desconexión del público', 'Warm-up físico intenso, música motivacional, movimiento corporal previo'],
          ['Bajo-óptimo', 'Calma activa, foco sin tensión, pensamiento claro', 'Flow dinámico, memoria perfecta, improvisación fluida', 'Mantener: box breathing suave, visualización positiva'],
          ['Óptimo', 'Activación controlada, presencia total, tiempo dilatado', 'Presencia total, conexión emocional máxima, decisiones rápidas y correctas', 'Es tu zona objetivo — identifícala y aprende a reproducirla deliberadamente'],
          ['Alto-óptimo', 'Corazón acelerado pero controlable, alta energía', 'Performance enérgico con mínimo riesgo de errores', 'Canalizar con movimiento escénico, contacto visual, interacción con público'],
          ['Muy alto (ansiedad)', 'Temblor, blanco mental, voz tensa, respiración superficial', 'Pérdida de letra, tempo errático, proyección vocal reducida', 'Box breathing 4-4-4-4, anclaje a un detalle físico concreto del escenario']
        ]
      }},
      { type: 'heading', content: 'Técnicas de Regulación del Arousal Pre-Performance' },
      { type: 'list', content: 'Protocolo completo de preparación pre-escenario (30 minutos antes):', items: [
        'Box Breathing 4-4-4-4 (10 minutos): inhala 4 segundos, mantén 4 segundos, exhala 4 segundos, pausa 4 segundos. Este patrón activa el sistema nervioso parasimpático, reduciendo la frecuencia cardíaca y la tensión muscular. Es la herramienta de regulación más eficiente documentada por la neurociencia del deporte.',
        'Priming cognitivo (5 minutos): visualización mental detallada del performance exitoso. No visualices el escenario vacío — visualiza cada detalle sensorial: el sonido del monitor, la temperatura del micrófono, el calor del público, cómo suena tu voz con esa acústica. El cerebro no distingue bien entre visualización vívida y experiencia real.',
        'Warm-up físico progresivo (10 minutos): movilidad de cuello, hombros y mandíbula, seguida de vocalizaciones en volumen creciente. El cuerpo y la mente son el mismo sistema: activar el cuerpo activa la mente al nivel correcto.',
        'Revisión de puntos críticos (5 minutos): no releas toda la letra — identifica los 3-4 puntos donde históricamente cometes errores (cambios de flow, barras difíciles, transiciones de sección) y visualiza solo esos puntos ejecutándose perfectamente.'
      ]},
      { type: 'exercise', content: 'EJERCICIO DE CALIBRACIÓN DE AROUSAL: Durante los próximos 4 simulacros de performance, mide tu arousal en una escala del 1 al 10 justo antes de empezar (1 = dormido, 10 = pánico total). Anota también la calidad del performance en esa sesión. Después de 4 sesiones, identifica cuál nivel de arousal inicial produjo el mejor resultado — esa es tu zona óptima. Aprende a reproducir ese estado deliberadamente.' },
      { type: 'heading', content: 'Stage Presence: Presencia Escénica como Habilidad Entrenable' },
      { type: 'text', content: 'La presencia escénica no es carisma innato — es un conjunto de comportamientos aprendibles que, cuando se ejecutan de forma consistente y congruente con el contenido, producen el efecto de "presencia" en el observador. Los estudios de psicología social confirman que la percepción de carisma está determinada en más del 70% por comportamientos no verbales.' },
      { type: 'list', content: 'Los 5 componentes de la presencia escénica profesional:', items: [
        'Postura y uso del cuerpo: la columna vertebral erguida comunica autoridad y confianza sin necesidad de decir una sola palabra. El movimiento intencional — parar, avanzar, retroceder — amplifica el mensaje lírico si ocurre sincronizado con el contenido semántico de las barras.',
        'Contacto visual con el público: no mires al fondo de la sala (error del amateur). Mira directamente a los ojos de personas individuales del público durante 3-5 segundos, luego cambia. Ese contacto directo crea la ilusión de conexión personal para toda la sala simultáneamente.',
        'Silencio y pausa deliberada: saber cuándo no rapear es tan poderoso como saber cuándo hacerlo. Una pausa de 2 barras en el momento correcto genera más impacto que 2 barras perfectamente ejecutadas en el momento equivocado.',
        'Gesticulación significativa: los gestos deben reforzar el contenido semántico, no contradecirlo. Graba un simulacro en vídeo y mira solo tus manos: ¿están apoyando lo que dices o moviéndose aleatoriamente?',
        'Desplazamiento sobre el escenario: el movimiento horizontal crea dinámica visual. El acercamiento al borde del escenario crea intimidad e intensidad. El retroceso al centro crea amplitud. Cada desplazamiento debe tener una razón musical o narrativa.'
      ]},
      { type: 'heading', content: 'Gestión de Errores en Vivo: El Protocolo de Recuperación' },
      { type: 'text', content: 'Todo MC cometerá errores en directo. La diferencia entre el amateur y el profesional no es que el profesional no cometa errores — es que el profesional ha desarrollado un protocolo de recuperación tan eficiente que el público no lo percibe como error.' },
      { type: 'list', content: 'Protocolo de recuperación de errores en vivo (en orden de ejecución):', items: [
        'En el microsegundo del error: nunca pares, nunca muestres cara de error. El flow continúa. El público solo sabe que hay error si tú se lo indicas con tu lenguaje corporal.',
        'Improvisación de cobertura: si pierdes la letra, repite la última barra que ejecutaste correctamente con variación de delivery (más energía, diferente dinámica). Un 80% del público no notará la repetición.',
        'Puente de escape: cada MC profesional tiene 4-8 barras de freestyle de alta calidad memorizadas que puede usar en cualquier momento para ganar 8 segundos de tiempo mientras el cerebro recupera la letra.',
        'Recuperación narrativa: si el error es visible e inevitable, conviértelo en un momento de conexión con el público ("esto lo estamos haciendo juntos esta noche") — la vulnerabilidad auténtica genera más conexión que la perfección.',
        'Post-error: nunca te disculpes. Las disculpas en escena destruyen la autoridad escénica más que el error original. Sigue con más energía y el público olvida el error en 10 segundos.'
      ]},
      { type: 'tip', content: 'Jay-Z ha dicho en múltiples entrevistas que sus mejores performances en directo incluyen "errores planificados": momentos donde introduce espontaneidad controlada que el público percibe como autenticidad. El performance perfecto puede sentirse mecánico. El performance con humanidad controlada conecta.' }
    ],
    resources: [
      { type: 'video', title: 'Performance Psychology for Musicians - Yerkes Dodson Explained', url: 'https://www.youtube.com/watch?v=NeM0jUg7T_g', description: 'Aplicación de la ley de Yerkes-Dodson al performance musical en vivo' },
      { type: 'video', title: 'Box Breathing Technique - Navy SEAL Method for Performance', url: 'https://www.youtube.com/watch?v=tEmt1Znux58', description: 'Técnica de box breathing para regulación del arousal pre-performance' },
      { type: 'video', title: 'Stage Presence: How Rappers Command the Stage', url: 'https://www.youtube.com/watch?v=XgRnWHvs5tg', description: 'Análisis de la presencia escénica de grandes MCs en performances históricos' },
      { type: 'document', title: 'The Performer\'s Voice — National Center for Voice and Speech', url: 'https://www.ncvs.org/', description: 'Recursos científicos sobre la psicología del performance vocal' }
    ]
  },

  {
    id: 'mcing-microfono-acustica',
    title: 'Ingeniería Acústica del MC: Micrófono, Sonido y Performance Profesional',
    description: 'Física del sonido aplicada al MC: tipos de micrófono, efecto de proximidad, acústica de sala, gestión del monitor y protocolo de sound check. El conocimiento técnico que elimina la dependencia total de terceros en el escenario.',
    duration: '40 min',
    xpReward: 85,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['mcing-grabacion'],
    estimatedPracticeTime: '3 semanas',
    content: [
      { type: 'heading', content: 'El MC como Ingeniero de Sonido Amateur' },
      { type: 'diagram', content: 'Técnica de micrófono profesional para vocalistas y MC en vivo y estudio', imageUrl: 'https://img.youtube.com/vi/K7NMn5xforw/maxresdefault.jpg' },
      { type: 'text', content: 'La mayoría de los MCs delegan el sonido completamente a técnicos externos. El MC de nivel King entiende los principios físicos del sonido lo suficiente para colaborar con el técnico, corregir problemas en el momento y conseguir el mejor resultado en cualquier contexto. Este conocimiento elimina la dependencia total de terceros y convierte cada actuación en una colaboración informada, no en un acto de fe.' },
      { type: 'video_embed', content: 'Anatomía de la voz y el sonido: física aplicada al MC', videoId: 'K7NMn5xforw' },
      { type: 'heading', content: 'Tipos de Micrófono: El Arsenal del MC en Vivo y Estudio' },
      { type: 'comparison', content: 'Micrófonos para el MC: comparativa técnica', tableData: {
        header: ['Tipo', 'Principio Físico', 'Contexto Ideal', 'Modelos de Referencia', 'Por Qué Importa'],
        rows: [
          ['Dinámico cardioide', 'Bobina electromagnética — convierte vibración mecánica en señal eléctrica', 'Actuaciones en vivo: robusto, sin alimentación externa', 'Shure SM58, Sennheiser e835', 'Estándar de conciertos en vivo — rechaza ruido de monitor y sonido lateral, aguanta presión sonora extrema sin distorsionar'],
          ['Dinámico supercardioide', 'Mayor rechazo lateral que el cardioide estándar (patrón más estrecho)', 'Escenarios con alta densidad de monitores', 'Shure Beta 58A, Sennheiser e945', 'Mejor aislamiento cuando hay mucho retorno de monitor — reduce el riesgo de feedback y permite más volumen en escena'],
          ['Condensador gran diafragma', 'Cápsula electrostática — sensibilidad muy superior, rango frecuencial amplio', 'Estudio de grabación: máxima fidelidad', 'Shure SM7B, Rode NT1, Neumann U87', 'El SM7B es el estándar de grabaciones profesionales de rap por su respuesta en frecuencias medias que favorece el timbre de la voz masculina'],
        ]
      }},
      { type: 'tip', content: 'Regla práctica: SM58 en directo, SM7B en estudio. No es una cuestión de precio sino de adecuación técnica. El SM7B registró "Thriller" de Michael Jackson y "Confessions of a Dangerous Mind" de Kanye West — no por ser el más caro, sino por ser el más adecuado para la voz del MC en contexto controlado. No compres condensadores caros para grabar en habitaciones sin tratamiento acústico: recogerán el ruido de la sala con igual fidelidad que tu voz.' },
      { type: 'heading', content: 'El Efecto de Proximidad: Herramienta Expresiva, No Solo Física' },
      { type: 'text', content: 'El efecto de proximidad (proximity effect) es un fenómeno físico propio de los micrófonos con patrón polar direccional: cuanto más cerca está la fuente sonora del diafragma, más se amplifican las frecuencias graves en la señal de salida. Para el MC, este fenómeno es una herramienta expresiva de primer orden — si se usa de forma deliberada y con contraste.' },
      { type: 'formula', content: 'Efecto de proximidad por distancia', formula: 'A 15 cm: respuesta plana (neutra) | A 8 cm: +3 dB en graves (80-200 Hz) | A 3 cm: +6 a +10 dB en graves | Resultado perceptivo: voz más gruesa, profunda y autoritaria' },
      { type: 'list', content: 'Aplicaciones expresivas del efecto de proximidad:', items: [
        'Apertura de alto impacto: acercarse al micrófono en las primeras 2-3 palabras del verso añade gravedad sónica y autoridad vocal en el arranque.',
        'Punch lines y remates: aproximarse deliberadamente justo antes del último beat crea "peso sónico" que amplifica el impacto percibido sin necesidad de gritar.',
        'Contraste dinámico tímbrico: alternar entre 3 cm (graves potenciados, voz densa) y 15 cm (sonido natural y abierto) crea variación de timbre sin cambiar el volumen subjetivo.',
        'Apertura emocional: alejarse ligeramente suaviza el timbre en pasajes reflexivos o narrativos, comunicando vulnerabilidad controlada sin perder presencia vocal.'
      ]},
      { type: 'warning', content: 'Trampa del efecto de proximidad: si siempre estás pegado al micrófono, el efecto pierde su valor expresivo. Solo funciona cuando hay contraste deliberado. Un MC que vive a 2 cm del micrófono simplemente suena con demasiados graves — el técnico tendrá que filtrarlos constantemente desde la consola, eliminando así tu recurso expresivo antes de que llegue al público.' },
      { type: 'heading', content: 'Técnica de Distancia y Ángulo: La Geometría del Sonido' },
      { type: 'comparison', content: 'Distancia óptima según contexto y objetivo expresivo', tableData: {
        header: ['Distancia al Micrófono', 'Efecto Sonoro', 'Uso Ideal'],
        rows: [
          ['1-3 cm', 'Máximo efecto de proximidad: voz grave, íntima, densa', 'Punch lines, apertura del verso, momentos de autoridad máxima'],
          ['5-8 cm (estándar de performance)', 'Balance óptimo: presencia vocal sin exceso de graves', 'Narración principal, barras de velocidad media, flow estándar'],
          ['10-15 cm', 'Sonido más abierto y natural, reducción de graves', 'Storytelling emocional, pasajes reflexivos, momentos de apertura'],
          ['20+ cm', 'Pérdida de presencia, sonido aéreo y ambiental', 'Evitar en vivo; en estudio puede aportar el "aire" de la voz en pasajes muy suaves'],
        ]
      }},
      { type: 'text', content: 'El ángulo es tan determinante como la distancia. La respuesta de frecuencias de un micrófono cardioide es más neutra en el eje frontal directo (0°). A 45° se pierden entre 2 y 6 dB en frecuencias superiores a 4 kHz — exactamente el rango donde vive la claridad de las consonantes. Un MC que inclina habitualmente el micrófono o que lo sostiene apuntando hacia el suelo pierde brillo y definición consonántica sin saberlo ni notar la diferencia hasta que escucha la grabación.' },
      { type: 'heading', content: 'Acústica de Sala: El Contexto que el MC No Controla, Pero Puede Entender' },
      { type: 'list', content: 'Cómo adaptar la técnica vocal según el tipo de recinto:', items: [
        'Sala sin tratamiento acústico (ensayo / garaje): reflexiones caóticas enmascaran la dicción. Coloca el setup lejos de las esquinas. Articula con claridad exagerada. Reduce al mínimo el efecto de reverberación en el FX del sistema de PA.',
        'Estudio de grabación tratado: reverberación mínima y controlada. El micrófono capta la voz directa con mínima coloración ambiental. Ajusta la distancia al micrófono según el nivel de "sequedad" o calidez que quieras conseguir en la toma.',
        'Local de concierto mediano (100-500 personas): reverberación de 0.8 a 1.5 segundos. Articula con más definición que en ensayo. Las sibilantes (/s/, /z/) y las oclusivas (/p/, /t/, /k/) deben ser nítidas para que no se pierdan en la reverberación de sala.',
        'Sala grande o estadio: reverberación de 2 a 5 segundos. Rapear más lento y con más pausa entre frases de lo habitual. En estas condiciones, la velocidad extrema convierte el flow en una masa ininteligible incluso con técnica vocal perfecta.',
        'Festival al aire libre: prácticamente sin reverberación pero con latencia del sistema de PA (0.1-0.5 segundos de delay entre el micrófono y las torres de sonido). El MC debe ignorar el sonido de la sala y orientarse exclusivamente por el monitor o por el IEM (auricular in-ear monitor).'
      ]},
      { type: 'heading', content: 'El Monitor: El Dispositivo que Decide el Performance' },
      { type: 'text', content: 'El monitor (cuña o wedge) es el altavoz del escenario apuntando al MC que le permite escucharse a sí mismo durante la actuación. Una mezcla de monitor incorrecta es una de las causas más frecuentes de performances por debajo del potencial técnico — y una causa directa de lesiones vocales: el MC que no se escucha bien en el monitor inconscientemente compensa forzando la laringe para "sentir" su propia voz en el pecho.' },
      { type: 'practice_routine', content: 'Protocolo de sound check profesional en 5 pasos', routineItems: [
        { step: 'Verificación de señal', duration: '2 min', notes: 'Habla al micrófono diciendo "uno dos, uno dos" — no "hola". La repetición del mismo patrón fonético ayuda al técnico a calibrar el nivel con precisión. El técnico no puede hacer su trabajo bien con una sola sílaba.' },
        { step: 'Calibración al nivel real de performance', duration: '2 min', notes: 'Rapea o habla al MISMO volumen y energía que usarás en la actuación. El error más común: hablar suave durante el sound check. Resultado: la voz satura en el concierto porque el técnico calibró para un nivel incorrecto.' },
        { step: 'Gestión del monitor: comunicación precisa', duration: '3 min', notes: 'Escucha el monitor y comunica ajustes específicos al técnico de manera precisa. No digas "más voz" — di "más de mi voz en el monitor derecho, sin reverb, por favor". La precisión elimina 10-15 minutos de prueba y error.' },
        { step: 'Balance voz / pista o beat', duration: '2 min', notes: 'Confirma que puedes escucharte sobre la música sin forzar la laringe. El monitor debe ser suficiente para orientarte rítmicamente, no debe ser un concierto privado — el exceso de monitor en escena es la causa más común de feedback.' },
        { step: 'Prueba de 30 segundos al 100% de energía', duration: '1 min', notes: 'Ejecuta los primeros 30 segundos del primer tema a plena potencia. Si el nivel estaba calibrado para energía de sound check, la voz saturará durante el concierto.' },
      ]},
      { type: 'exercise', content: 'EJERCICIO DE DISTANCIA Y ÁNGULO: Graba con el micrófono de tu móvil el mismo verso cuatro veces: a 15 cm frontal, a 5 cm frontal, a 5 cm a 45° y a 5 cm apuntando hacia abajo (ángulo habitual del MC principiante). Escucha las cuatro tomas comparativamente y documenta las diferencias en graves, presencia y claridad consonántica. Esta experiencia sensorial directa interioriza en 10 minutos lo que una explicación teórica tarda horas en transmitir.' },
      { type: 'tip', content: 'James Brown tenía una relación instintiva con el micrófono que pocos estudiaron conscientemente: lo usaba como un tercer brazo, un instrumento expresivo autónomo. Sus variaciones de distancia durante la actuación eran completamente deliberadas y servían a la narrativa musical de cada momento. Para Brown, el micrófono no era un amplificador — era un instrumento de expresión dinámica. El MC de nivel King empieza a pensar en él exactamente de esa manera.' }
    ],
    resources: [
      { type: 'video', title: 'How to Use a Microphone Like a Pro: Technique, Proximity and Angle', url: 'https://www.youtube.com/watch?v=rgP_zKTvlE8', description: 'Técnica profesional de micrófono: efecto de proximidad, ángulo y control vocal en vivo y estudio' },
      { type: 'video', title: 'Sound Check Guide for Live Performers - Step by Step', url: 'https://www.youtube.com/watch?v=V4c6VASWhQw', description: 'Protocolo completo de sound check para artistas vocales con técnico de sonido' },
      { type: 'document', title: 'Sweetwater — Proximity Effect Explained', url: 'https://www.sweetwater.com/insync/proximity-effect/', description: 'Explicación técnica del efecto de proximidad con gráficas de respuesta de frecuencias reales' },
      { type: 'document', title: 'Shure — Vocal Microphone Technique Guide', url: 'https://pubs.shure.com/', description: 'Guía técnica oficial de Shure sobre selección y técnica de micrófono para voz en directo y estudio' }
    ]
  },

  {
    id: 'mcing-rimas-avanzadas',
    title: 'Taxonomía Completa de Rimas: Construcción Sistemática del Arsenal Fonético',
    description: 'Clasificación técnica exhaustiva de todos los tipos de rima. De las consonantes perfectas a las ghost rhymes y los bloques multisílaba como unidades de construcción rítmica.',
    duration: '45 min',
    xpReward: 90,
    level: 'King',
    category: 'tecnica',
    estimatedPracticeTime: '6 semanas',
    content: [
      { type: 'heading', content: 'Más Allá de la Rima Final: La Arquitectura Fonética Completa' },
      { type: 'diagram', content: 'Rimas ingeniosas en batallas de rap: técnica avanzada', imageUrl: 'https://img.youtube.com/vi/CX8t6LT8sQU/maxresdefault.jpg' },
      { type: 'text', content: 'El MC de nivel básico rima la última sílaba de cada barra. El MC de nivel King ha interiorizado que la rima puede ocurrir en cualquier posición métrica del compás, que puede abarcar de una a cinco sílabas simultáneamente, y que los mejores sistemas de rima crean una red tridimensional de ecos fonéticos que el oído percibe como coherencia musical aunque no pueda identificar conscientemente por qué.' },
      { type: 'video_embed', content: 'Rimas ingeniosas en batallas de rap: técnica avanzada', videoId: 'CX8t6LT8sQU' },
      { type: 'heading', content: 'Taxonomía Completa de Tipos de Rima' },
      { type: 'comparison', content: 'Clasificación técnica de rimas por complejidad', tableData: {
        header: ['Tipo de Rima', 'Definición Técnica', 'Ejemplo en Castellano', 'Nivel de Dominio'],
        rows: [
          ['Consonante Perfecta (End Rhyme)', 'Coincidencia total de sonidos desde la última vocal tónica hasta el final de la palabra', '"vuelo" / "cielo" / "suelo" — coincidencia completa /-welo/', 'Toy — base fundamental'],
          ['Asonante (Slant Rhyme)', 'Solo coinciden las vocales tónicas; las consonantes difieren', '"libre" / "tigre" — coinciden /i-e/ pero no las consonantes', 'Writer — amplía la libertad temática'],
          ['Rima Interna (Internal Rhyme)', 'La rima ocurre dentro de la misma barra, no en posición final', '"mi MENTE tiene el FRENTE limpio" — MENTE / FRENTE dentro de la misma barra', 'Writer — añade densidad sonora'],
          ['Rima Multisílaba (Multi-syllable)', 'Bloques de 2 o más sílabas riman como unidad fonética completa', '"CÁmara LENta" / "MÁscara PUESta" — dos sílabas en rima', 'King — sello del MC técnico'],
          ['Rima Encadenada (Chain Rhyme)', 'La rima final de una barra es la rima interna de la siguiente barra', 'La última palabra de la barra 1 aparece como rima interna en barra 2', 'King — crea inercia rítmica'],
          ['Rima Triple / Cuádruple', 'Tres o cuatro palabras riman en posiciones métricas equivalentes dentro del mismo compás', '"rap, flow, cap, bro" — cuatro palabras en cuatro posiciones simétricas', 'King — alta densidad fonética'],
          ['Ghost Rhyme (Rima Fantasma)', 'Rima implícita entre palabras que no están en posición final; el oído la detecta subconscientemente', 'Una palabra en mitad de la barra 3 y otra en mitad de la barra 7 comparten fonética sin ser rimas estructurales', 'Legend — sofisticación máxima'],
          ['Rima Multisílaba como Bloque Sonoro', 'El MC construye bloques de 3-5 sílabas que riman como unidades completas', '"el SIS-TE-MA ES CIE-go" / "con PIS-TE-MAS TRIEgo" — 3-4 sílabas de coincidencia fonética', 'Legend — ingeniería fonética pura']
        ]
      }},
      { type: 'heading', content: 'Rimas Multisílaba: El Sello del MC Técnico' },
      { type: 'text', content: 'Las rimas multisílaba son el indicador más claro de sofisticación técnica en el MCing. En lugar de hacer rimar una sola sílaba (el nivel más básico), el MC construye bloques sonoros completos de 2, 3 o 4 sílabas que riman como unidades. El oído percibe esto como una densidad y riqueza sonora que no puede lograr la rima simple.' },
      { type: 'text', content: 'Para construirlas sistemáticamente, el MC debe abandonar el pensamiento por palabras individuales y adoptar el pensamiento por bloques vocálicos. La pregunta no es "¿qué rima con esta palabra?" sino "¿qué bloque fonético de 2-3 sílabas puedo repetir en esta posición métrica?"' },
      { type: 'list', content: 'Método de construcción de rimas multisílaba:', items: [
        'Paso 1: Identifica el bloque vocálico objetivo. Ejemplo: quieres rimar el bloque "-ó-ca-da" (como en "provocada").',
        'Paso 2: Lista todas las palabras del castellano que terminen en ese bloque: "provocada", "dedicada", "encontrada", "olvidada", "complicada", "deseada".',
        'Paso 3: Filtra por relevancia semántica — ¿cuáles encajan en el tema que estás escribiendo?',
        'Paso 4: Coloca las palabras seleccionadas en posiciones métricas equivalentes (final de barra, acento 3, etc.) para que el oído detecte la repetición del bloque.',
        'Paso 5: Rellena el resto de la barra con palabras que sean fonéticamente compatibles (mismas vocales tónicas) aunque no formen parte del bloque de rima principal.'
      ]},
      { type: 'exercise', content: 'EJERCICIO DE CONSTRUCCIÓN DE BLOQUES: Elige el bloque vocálico "-én-si-a" (como en "experiencia"). En 10 minutos, lista el máximo de palabras del castellano que terminen en ese bloque. Después, escribe 4 barras donde ese bloque aparezca en posición final de barra en las barras 2 y 4, y en posición interna en las barras 1 y 3. El objetivo es que el oído escuche el bloque 4 veces en distintas posiciones métricas.' },
      { type: 'heading', content: 'Slant Rhymes: La Libertad Creativa del MC Avanzado' },
      { type: 'text', content: 'Las rimas perfectas (consonantes) generan predictibilidad y pueden esclavizar el contenido semántico: el MC termina forzando una palabra menos precisa solo porque rima perfectamente. Las slant rhymes permiten mantener la musicalidad sin comprometer el mensaje.' },
      { type: 'list', content: 'Ventajas estratégicas de las slant rhymes:', items: [
        'Mayor libertad temática: el léxico disponible se multiplica cuando no necesitas coincidencia consonántica completa.',
        'Tensión creativa productiva: el cerebro del oyente resuelve inconscientemente la diferencia entre las vocales que coinciden y las consonantes que no, generando una satisfacción cognitiva sutil.',
        'Contraste estratégico: una slant rhyme seguida de una rima perfecta hace que la rima perfecta suene más poderosa por contraste.',
        'Ejemplos en castellano: "libre" / "tigre", "tiempo" / "viento" (slant), "oscuro" / "profundo" (muy libre — solo /u/).'
      ]},
      { type: 'heading', content: 'Ghost Rhymes: El Nivel de los Maestros' },
      { type: 'text', content: 'Las ghost rhymes o rimas fantasma son coincidencias fonéticas entre palabras que no están en posición de rima estructural — ni al final de barra, ni en posición de acento principal. Son ecos sonoros que el oído percibe subconscientemente como coherencia musical sin poder identificar conscientemente la fuente de esa coherencia. MF DOOM y Kendrick Lamar son los maestros contemporáneos de esta técnica.' },
      { type: 'tip', content: 'Ejercicio de detección de ghost rhymes: toma "ADHD" de Kendrick Lamar y escucha con auriculares buscando activamente palabras a mitad de barra que compartan vocales tónicas con palabras a mitad de otras barras. Anota todos los pares que detectes. En un track de Kendrick típico hay entre 8 y 15 ghost rhymes que el análisis superficial no detecta.' },
      { type: 'exercise', content: 'EJERCICIO DE SISTEMA DE RIMAS COMPLETO: Escribe una estrofa de 8 barras que contenga simultáneamente: 1 par de rimas consonantes perfectas en posición final de barra (barras 2 y 4), 1 rima interna visible en alguna de las 8 barras, 1 par de rimas multisílaba de 2 sílabas (pueden estar en cualquier posición), y al menos 2 ghost rhymes intencionales (marca dónde están). Al terminar, dibuja las líneas de conexión fonética entre todas las rimas. Si el diagrama parece una red, estás creando un sistema de rimas de nivel avanzado.' }
    ],
    resources: [
      { type: 'video', title: 'Advanced Rhyme Schemes in Hip Hop - Internal Rhymes and Multisyllabic', url: 'https://www.youtube.com/watch?v=CX8t6LT8sQU', description: 'Análisis técnico de esquemas de rima avanzados con ejemplos de grandes MCs' },
      { type: 'video', title: 'Big Pun Multisyllabic Rhyme Breakdown - Technical Analysis', url: 'https://www.youtube.com/watch?v=PJvDGs7WCBA', description: 'Disección técnica de las rimas multisílaba de Big Pun barra a barra' },
      { type: 'video', title: 'How Eminem Constructs His Rhyme Schemes - Engineering the Flow', url: 'https://www.youtube.com/watch?v=QzjY3Sl7-kY', description: 'Análisis de la arquitectura de rimas de Eminem: bloques, internos y fantasma' },
      { type: 'tool', title: 'RhymeZone — Generador de Rimas Avanzado', url: 'https://www.rhymezone.com/', description: 'Herramienta para encontrar rimas perfectas, asonantes y near rhymes por bloque fonético' }
    ]
  },

  // ==================== NIVEL LEGEND — NUEVAS LECCIONES ====================
  {
    id: 'mcing-referentes-tecnicos',
    title: 'Referentes Técnicos: Análisis Profundo de los Maestros del MCing',
    description: 'Estudio sistemático de los MCs que definieron el estándar técnico: Eminem, Big Pun, Tech N9ne, Kendrick Lamar, MF DOOM, Kase-O y Porta. Método de análisis por categoría técnica.',
    duration: '60 min',
    xpReward: 100,
    level: 'Legend',
    category: 'profesional',
    estimatedPracticeTime: '8 semanas',
    content: [
      { type: 'heading', content: 'Por Qué Estudiar Referentes es una Práctica de Alto Nivel' },
      { type: 'diagram', content: 'Análisis de esquemas de rima en rap: técnica avanzada', imageUrl: 'https://img.youtube.com/vi/PyW8h1XmkAk/maxresdefault.jpg' },
      { type: 'text', content: 'El estudio de referentes no es imitación — es análisis técnico con el objetivo de entender los principios detrás del resultado. El boxeador estudia a Muhammad Ali para entender el footwork, no para copiar su estilo. El guitarrista estudia a Jimi Hendrix para entender el uso del espacio, no para copiar sus solos. El MC de nivel Legend estudia a sus referentes para extraer los principios técnicos universales que luego aplica en su propia voz.' },
      { type: 'video_embed', content: 'Análisis de esquemas de rima en rap: técnica avanzada', videoId: 'PyW8h1XmkAk' },
      { type: 'text', content: 'El método de estudio por categoría técnica permite aislar una dimensión específica del MCing y aprender de quien la ha llevado más lejos. No estudias a Eminem para rapear como Eminem: estudias a Eminem para entender cómo funciona la rima multisílaba a su nivel máximo y luego aplicar ese principio a tu propia identidad lírica.' },
      { type: 'heading', content: 'Eminem: Velocidad, Rimas Multisílaba y Arquitectura de Complejidad' },
      { type: 'text', content: 'Eminem es el referente absoluto de la ingeniería de rimas multisílaba en inglés. Su contribución técnica principal no es la velocidad (hay MCs más rápidos) sino la capacidad de mantener bloques de 4-6 sílabas rimando simultáneamente mientras construye argumentos narrativos coherentes y emocionalmente poderosos.' },
      { type: 'list', content: 'Características técnicas definitorias de Eminem:', items: [
        'Rimas multisílaba de 4-6 bloques: en "Rap God" llega a mantener bloques de 6 sílabas rimando durante 8 barras consecutivas sin degradar la coherencia semántica.',
        'Velocidad con dicción perfecta: en el segmento chopper de "Rap God" (157 palabras en 16 segundos), cada consonante es perfectamente audible. Esto no es velocidad bruta sino articulación optimizada.',
        'Variación dinámica extrema: alterna entre flows susurrados y explosivos dentro de la misma barra, usando el contraste como dispositivo expresivo.',
        'Personajes vocales: puede mantener 3-4 voces/personajes distintos dentro de una misma canción, cada uno con su propio patrón de entonación y flow.',
        'Track de referencia obligatorio: "Rap God" (2013) para análisis técnico, "Stan" para análisis narrativo, "Lose Yourself" para estructura de performance.'
      ]},
      { type: 'heading', content: 'Big Pun: Densidad Rítmica y el Estándar de las Multisílabas en Rap' },
      { type: 'text', content: 'Christopher Rios "Big Pun" (1971-2000) es considerado por muchos el mayor técnico de rimas multisílaba de la historia del rap. Su estrofa de apertura en "Twinz (Deep Cover \'98)" es estudiada en clases de retórica y lingüística como ejemplo de densidad fonética máxima.' },
      { type: 'list', content: 'Aportaciones técnicas específicas de Big Pun:', items: [
        'Sistema de triple rima: rutinariamente colocaba 3 palabras rimando simultáneamente en posiciones métricas distintas dentro del mismo compás.',
        'Encabalgamiento métrico masivo: sus barras raramente terminaban donde la sintaxis sugería — continuaba la frase más allá del final de barra de forma sistemática.',
        'Densidad sin sacrificio de contenido: a diferencia de algunos choppers, Big Pun mantenía narrativas complejas y semánticamente ricas mientras operaba en máxima densidad técnica.',
        'Track de referencia: "Twinz (Deep Cover \'98)" — transcribir y marcar todos los puntos de rima es el ejercicio de análisis más instructivo disponible en el catálogo del rap anglosajón.'
      ]},
      { type: 'heading', content: 'Tech N9ne: Chopper Rapping y la Mecánica de la Velocidad Extrema' },
      { type: 'text', content: 'Tech N9ne es el maestro del chopper rapping: el estilo que lleva la densidad silábica al máximo físicamente posible sin degradar la intelligibilidad. Su técnica es fundamentalmente diferente a la de Eminem: donde Eminem construye desde la rima, Tech N9ne construye desde el ritmo, usando las sílabas como unidades percusivas.' },
      { type: 'list', content: 'Principios técnicos del chopper rapping (Tech N9ne):', items: [
        'Articulación optimizada: en lugar de abrir completamente la boca para cada sílaba, el chopper reduce el movimiento articulatorio al mínimo eficiente, permitiendo mayor velocidad sin pérdida de claridad.',
        'Respiración estratégica: toma de aire en puntos métricamente calculados, no cuando el cuerpo lo pide. Cada respiro está colocado en una posición métrica débil para minimizar el impacto en el flow.',
        'Sílabas como percusión: en el flow chopper, las consonantes oclusivas (/p/, /t/, /k/) funcionan como golpes de bombo y hi-hat naturales — la melodía es secundaria al ritmo.',
        'Track de referencia: "Fragile" y "Fear" de Tech N9ne para análisis de velocidad; "Fragile" también demuestra su capacidad de modular entre velocidades extremas y flows más melódicos.'
      ]},
      { type: 'heading', content: 'Kendrick Lamar: Narrativa, Registro Vocal y Flujo Conceptual' },
      { type: 'text', content: 'Kendrick Lamar representa un tipo de excelencia técnica diferente a los anteriores: no es el más rápido ni el de rimas más complejas, pero es el maestro de la integración total — narrativa, técnica vocal, registro emocional y estructura conceptual operando simultáneamente al máximo nivel.' },
      { type: 'list', content: 'Dimensiones técnicas únicas de Kendrick Lamar:', items: [
        'Registro vocal como personaje: usa distintas voces y registros dentro de una canción para encarnar distintos personajes o estados emocionales. En "m.A.A.d city" convive con al menos 3 registros distintos.',
        'Estructura narrativa de álbum: cada álbum de Kendrick funciona como una novela con arco narrativo completo — To Pimp a Butterfly es el ejemplo más estudiado académicamente.',
        'Ghost rhymes de alta complejidad: como se detalla en la sección de rimas avanzadas, sus sistemas de rima incluyen múltiples capas de coincidencia fonética que solo el análisis detallado revela.',
        'Control dinámico extremo: pasa del susurro al grito en una sola barra con control técnico absoluto, usando el contraste de dinámica como dispositivo narrativo.',
        'Tracks de referencia: "Sing About Me, I\'m Dying of Thirst" para narrativa, "Backseat Freestyle" para flow y energía, "The Heart Part 5" para análisis conceptual.'
      ]},
      { type: 'heading', content: 'MF DOOM: Rimas Internas Compuestas y la Poética del Double Entendre' },
      { type: 'text', content: 'Daniel Dumile "MF DOOM" (1971-2020) es el caso más extremo de sofisticación lírica en la historia del rap. Sus letras requieren múltiples escuchas y análisis detallados para revelar sus capas de significado — y cada nueva escucha descubre conexiones fonéticas y semánticas que las anteriores habían pasado por alto.' },
      { type: 'list', content: 'Principios técnicos únicos de MF DOOM:', items: [
        'Sistema de rimas interno omnipresente: pocas palabras en sus letras no tienen un eco fonético en otra posición de la misma estrofa. El sistema de rimas no es lineal sino reticular.',
        'Double entendre como norma, no como excepción: DOOM raramente escribe una línea que funcione en un solo nivel semántico. La mayoría de sus barras tienen al menos dos lecturas válidas simultáneas.',
        'Cultura pop como material bruto: sus referencias a series de televisión, comics y cultura popular de los años 70-90 funcionan como material para construir sus sistemas de doble sentido.',
        'Flujo anticlimático deliberado: su flow raramente sigue los patrones esperados — los acentos caen en posiciones inesperadas creando una tensión entre el flow y el beat que es el sello de su estilo.',
        'Track de referencia: "Rapp Snitch Knishes", "Accordion", "Hoe Cakes" de MM..FOOD para análisis de double entendre. Cualquier tema de Madvillainy para análisis de complejidad fonética máxima.'
      ]},
      { type: 'heading', content: 'Kase-O y Porta: Los Estándares del MCing en Castellano' },
      { type: 'text', content: 'El español impone restricciones y abre posibilidades distintas al inglés. Las rimas asonantes son culturalmente más aceptadas en castellano, el español tiene vocales más puras que permiten armonías vocálicas más claras, y la riqueza léxica del castellano iberoamericano ofrece un campo de rimas enorme.' },
      { type: 'comparison', content: 'Análisis técnico comparativo: referentes en castellano', tableData: {
        header: ['MC', 'Especialidad Técnica', 'Período de Referencia', 'Track Obligatorio'],
        rows: [
          ['Kase-O', 'Métrica perfecta, filosofía integrada en flow, rimas multisílaba en castellano', '2000-2015 (Jazz Magnetism, El Círculo)', '"Mala Vida" y "Autenticidad" — análisis de estructura métrica'],
          ['Porta (período técnico)', 'Ingeniería de rimas: densidad de rima interna y encadenada en castellano', '2007-2012 (Doble Cara, Ídolo)', '"El Rap Que Escucho" — transcribir y marcar cada posición de rima'],
          ['SFDK', 'Dualidad lírica (Zatu y Acción Sánchez), narrativa colectiva, flow callejero técnico', '2000-2010 (De Categoría, Siempre Fuertes)', '"Ni un paso atrás" — análisis de roles y transiciones de flow'],
          ['Nach', 'Storytelling de alta densidad semántica, vocabulario técnico extenso, estructura argumental', 'Toda su carrera (Poesia Difusa, Riot)', '"Introversión" y "Libre" — narrativa y construcción argumental en 16 barras'],
          ['El Chojin', 'Denuncia social con técnica alta, slant rhymes creativas, conexión emocional directa', '2000-2015', '"25 de Noviembre" — uso de retórica al servicio del mensaje social']
        ]
      }},
      { type: 'heading', content: 'Método de Estudio por Categoría Técnica' },
      { type: 'text', content: 'El error más común al estudiar referentes es escuchar pasivamente. El estudio técnico requiere una metodología activa que aísle cada dimensión del MCing y la analice en profundidad.' },
      { type: 'list', content: 'Protocolo de análisis técnico de un track (por sesión de 60 minutos):', items: [
        'Primera escucha (5 min): sin auriculares, sin análisis. Solo la experiencia completa del track como oyente.',
        'Segunda escucha (10 min): con auriculares, foco exclusivo en el flow. ¿Dónde caen los acentos? ¿Qué subdivisión usa? ¿Hay cambios de flow? ¿Cuándo y por qué?',
        'Transcripción (15 min): transcribir al menos 8 barras completas con marcación de acentos. Esto entrena el oído y revela patrones que la escucha no detecta.',
        'Análisis de rimas (15 min): sobre la transcripción, marcar con distintos colores cada sistema de rima. ¿Cuántos sistemas paralelos hay? ¿Dónde están las internas? ¿Hay multisílabas?',
        'Análisis de dispositivos retóricos (10 min): identificar metáforas, anáforas, punch lines, double entendres en las barras transcritas.',
        'Síntesis (5 min): escribe 3 frases que resuman qué principio técnico específico puedes extraer e integrar en tu propio trabajo.'
      ]},
      { type: 'exercise', content: 'PROYECTO DE 8 SEMANAS: Asigna un MC referente a cada semana según la categoría que necesites desarrollar más. Semana 1: Eminem (rimas multisílaba), Semana 2: Big Pun (densidad rítmica), Semana 3: Tech N9ne (articulación y velocidad), Semana 4: Kendrick (narrativa y registro), Semana 5: MF DOOM (double entendre), Semana 6: Kase-O (métrica en castellano), Semana 7: Porta (rimas internas en castellano), Semana 8: MC que tú elijas como modelo personal. En cada semana: aplica el protocolo de análisis técnico a 2 tracks del referente y escribe 16 barras propias intentando integrar el principio técnico estudiado.' },
      { type: 'tip', content: 'El objetivo no es sonar como ninguno de estos MCs. El objetivo es que tu propia voz tenga acceso a todos los principios técnicos que ellos llevan al extremo. Un MC de nivel Legend tiene un catálogo mental de soluciones técnicas extraídas del estudio riguroso de quienes los desarrollaron más lejos. Tu identidad lírica surge de la síntesis personal de esos principios — nunca de la imitación.' }
    ],
    resources: [
      { type: 'video', title: 'Eminem - Rap God: Bar by Bar Technical Analysis', url: 'https://www.youtube.com/watch?v=PyW8h1XmkAk', description: 'Análisis barra a barra de las técnicas de rima y velocidad en Rap God' },
      { type: 'video', title: 'Big Pun Twinz (Deep Cover 98) - Rhyme Scheme Breakdown', url: 'https://www.youtube.com/watch?v=eSqGO3XPZWE', description: 'Análisis técnico del sistema de rimas de la estrofa más estudiada del rap' },
      { type: 'video', title: 'Kendrick Lamar - ADHD Flow and Rhyme Pattern Analysis', url: 'https://www.youtube.com/watch?v=xV3rp8L8_us', description: 'Disección técnica del flow sincopado y las ghost rhymes de Kendrick Lamar' },
      { type: 'video', title: 'MF DOOM - Madvillainy Full Analysis: Internal Rhymes and Double Entendre', url: 'https://www.youtube.com/watch?v=zNi1PFRUZFI', description: 'Análisis exhaustivo de los sistemas de rima y doble sentido en Madvillainy' },
      { type: 'document', title: 'Genius.com — Kase-O Anotaciones y Análisis', url: 'https://genius.com/artists/Kase-o', description: 'Letras anotadas de Kase-O con análisis de la comunidad sobre su técnica métrica' }
    ]
  }
]

export function getMcingLessons(): Lesson[] {
  return MCING_LESSONS
}

export function getMcingLessonById(id: string): Lesson | undefined {
  return MCING_LESSONS.find(l => l.id === id)
}
