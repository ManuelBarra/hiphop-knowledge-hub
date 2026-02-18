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
      { type: 'text', content: 'La mayoria opera bajo una respiracion toracica ineficiente que genera ruido, limita la potencia y fatiga las cuerdas vocales prematuramente. El rap exige una densidad silabica por minuto SUPERIOR al canto melodico.' },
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
      { type: 'text', content: 'El rap se asienta en un compas de 4/4 (compasillo). Cada compas tiene 4 pulsos: el bombo (kick) suele caer en el 1 y 3, la caja (snare) en el 2 y 4. Una BARRA equivale a UN compas.' },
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
      { type: 'tip', content: 'Usa estos terminos correctamente. Confundir "barra" con "rima" o "flow" con "estilo" delata al principiante.' }
    ],
    resources: [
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
      { type: 'text', content: 'El rap de elite supera la rima consonante basica (gato/pato) y emplea estructuras complejas que demuestran dominio linguistico.' },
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
      { type: 'text', content: 'Basado en revelaciones del documental "The Art of Rap": visualiza o escribe puntos en una cuadricula de 4/4 (16 puntos por compas) para encajar tus silabas con precision MATEMATICA entre los bombos y las cajas.' },
      { type: 'diagram', content: 'Cuadricula de Flow', imageUrl: '/diagrams/flow-grid.svg' },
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
      { type: 'documentary', title: 'The Art of Rap (Ice-T)', url: 'https://www.youtube.com/watch?v=pRsutqE3V_0', description: 'Documental sobre tecnica lirica' },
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
      { type: 'text', content: 'Mas alla de las punchlines y el braggadocio, el storytelling es la prueba maxima de habilidad lirica. Requiere coherencia, desarrollo de personajes y arc narrativo.' },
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
      { type: 'video', title: 'Storytelling in Hip Hop', url: 'https://www.youtube.com/watch?v=HjNTu8jdukA', description: 'Analisis de tecnicas narrativas' }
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
      { type: 'formula', content: 'Calculo de silabas', formula: 'A 90 BPM: 1 compas = 2.66 seg. Toy: 8-12 silabas/compas. King: 20-24 silabas = 9 silabas/segundo' },
      { type: 'text', content: 'El doble tempo no es solo rapear rapido: es mantener claridad articulatoria, ritmo preciso y contenido coherente a velocidades extremas.' },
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
      { type: 'video', title: 'Double Time Tutorial', url: 'https://www.youtube.com/watch?v=WsZ14mafQRU', description: 'Entrenamiento de velocidad' }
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
      { type: 'text', content: 'Un MC moderno debe ser capaz de grabarse y producir maquetas de calidad. BandLab es gratuita, multiplataforma y suficiente para nivel profesional.' },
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
      { type: 'text', content: 'El MC (Master of Ceremonies) era el animador de la fiesta, el que hablaba sobre los beats del DJ. De ahi evolucionaron las rimas.' },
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
      { type: 'documentary', title: 'The Art of Rap', url: 'https://www.youtube.com/watch?v=pRsutqE3V_0', description: 'Historia del MCing' },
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
      { type: 'text', content: 'En ligas como FMS, los jueces califican en escala del 0 al 10, partiendo de nota base 5. Los criterios son:' },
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
      { type: 'text', content: 'El talento no es suficiente. Un MC profesional debe entender distribucion, marketing, contratos y finanzas.' },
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
      { type: 'document', title: 'Guia de Industria Musical', url: 'https://eamescuelademusica.com/blog/industria-musical/', description: 'Como funciona el negocio' }
    ]
  }
]

export function getMcingLessons(): Lesson[] {
  return MCING_LESSONS
}

export function getMcingLessonById(id: string): Lesson | undefined {
  return MCING_LESSONS.find(l => l.id === id)
}
