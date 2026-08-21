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
      { type: 'diagram', content: 'La historia del Breaking (Parte 1): El Vlog de BBOY CLASE', imageUrl: 'https://img.youtube.com/vi/GTMtoye9UCY/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'La historia del Breaking (Parte 1): El Vlog de BBOY CLASE',
        videoId: 'GTMtoye9UCY'
      },
      {
        type: 'text',
        content:
          'El Breaking emergio en el South Bronx neoyorquino entre 1971 y 1973, en un contexto de crisis economica severa, violencia de pandillas y abandono institucional. DJ Kool Herc fue el catalizador involuntario: al extender los "breaks" instrumentales de los discos de funk y soul usando dos copias del mismo vinilo con su tecnica Merry-Go-Round, creo el espacio ritmico perfecto para que los bailarines expresaran su energia. Los primeros b-boys no se llamaban asi a si mismos; eran simplemente los que bailaban durante el breakbeat, y el nombre surgio de ese momento espontaneo.'
      },
      {
        type: 'text',
        content:
          'Africa Bambaataa, lider de la Universal Zulu Nation, vio en el breaking una alternativa directa a la violencia de pandillas del Bronx. En lugar de peleas con armas, batallas de baile: la misma intensidad competitiva, el mismo territorio a defender, pero sin derramamiento de sangre. Este principio sigue siendo fundamental en la cultura breaking hasta hoy. Batallas como las que se daban en el club Hevalo, en la calle 180, o en las block parties de Sedgwick Avenue eran literalmente formas de negociacion de poder entre grupos rivales, con el cuerpo como unica arma y el ritmo como arena.'
      },
      {
        type: 'text',
        content:
          'Los primeros b-boys documentados — conocidos como los Nigga Twins y los Zulu Kings — desarrollaron un vocabulario de movimiento que mezclaba baile afroamericano (el Robotic de James Brown, el Good Foot), capoeira y acrobatica callejera. No habia academias ni YouTube; el conocimiento se transmitia de persona a persona en los parques y los soportales de los edificios del Bronx. La transmision oral y corporal del conocimiento es una caracteristica central de la cultura hip hop que el breaking hereda directamente de sus raices africanas.'
      },
      {
        type: 'quote',
        content:
          '"Cuando yo bailaba en las block parties, no era un espectaculo. Era una conversacion con el suelo, con la musica, con las personas a mi alrededor." - Crazy Legs, Rock Steady Crew'
      },
      {
        type: 'warning',
        content:
          'El termino correcto es BREAKING o B-boying/B-girling. "Breakdance" es un termino comercial acunado por la industria del entretenimiento en los 80s y es rechazado activamente por la comunidad. Usarlo revela desconocimiento de la cultura y puede generar rechazo en espacios autenticos.'
      },
      { type: 'heading', content: 'Rock Steady Crew: La Familia Mas Influyente' },
      {
        type: 'text',
        content:
          'Rock Steady Crew fue fundada en el Bronx en 1977 por Jimmy D y JoJo, dos jovenes que buscaban preservar el breaking en un momento en que estaba siendo eclipsado por la fiebre del disco. La crew no era solo un grupo de baile: era una familia extendida, un sistema de soporte social en un barrio devastado por el abandono. Cuando Crazy Legs — Richard Colon, criado en el Bronx — se unio en 1979, la RSC comenzo su transformacion en una fuerza cultural global. Con apenas 14 anos, Crazy Legs dominaba el backspin, el headstand y los primeros power moves que nadie habia codificado antes.'
      },
      {
        type: 'text',
        content:
          'El salto de la RSC de las calles a los escenarios mundiales ocurrio en 1981 cuando actuaron en el Lincoln Center de Nueva York, el templo de la alta cultura americana. Esa aparicion — b-boys del Bronx en el escenario donde se presenta la Filarmonica de Nueva York — fue un gesto politico y cultural de enorme potencia simbolica. Poco despues, la pelicula Flashdance (1983) incluia una actuacion de miembros de la RSC, llevando el breaking a audiencias que jamas habian pisado el South Bronx.'
      },
      {
        type: 'text',
        content:
          'Ken Swift — George Vazquez — es quiza el b-boy mas influyente en terminos de puro vocabulario de movimiento. Su footwork era tan complejo y fluido que otros breakers lo estudiaban como si fuera un texto sagrado. Ken Swift desarrollo variaciones del 6-step que incorporaban giros, transiciones y movimientos de suelo que nadie habia pensado antes. Su estilo geograficamente denso — grandes patrones dibujados en el suelo con los pies — influyo a toda una generacion de breakers de Nueva York y del mundo.'
      },
      {
        type: 'list',
        content: 'Crews legendarias que definieron el breaking:',
        items: [
          'Rock Steady Crew (1977, Bronx): La mas influyente y longeva. Crazy Legs, Ken Swift, Mr. Freeze, Frosty Freeze.',
          'New York City Breakers (1981): Llevaron el breaking a programas de television y la Casa Blanca. El Presidente Reagan los invito a actuar.',
          'Dynamic Rockers (1981): Rivales historicos de Rock Steady en la batalla del Lincoln Center. Su confrontacion con RSC es la mas documentada de la era clasica.',
          'Zulu Kings: Los b-boys originales de Africa Bambaataa, directamente ligados a la Universal Zulu Nation y la etica anti-violencia.',
          'Floor Lords: Innovadores del footwork denso y complejo, precursores de los estilos de suelo modernos.',
          'Ghetto Originals: Crew del Bronx que preservo las tecnicas originales de uprocking y breaking fusionado.',
          'Magnificent Force: Pioneros en el desarrollo de la acrobatica en el breaking, ampliaron el lenguaje aereo.'
        ]
      },
      {
        type: 'text',
        content:
          'La relacion entre breaking y musica es inseparable. Los DJs que tocaban en las block parties — Herc, Bambaataa, Grandmaster Flash — construian sus sets teniendo en mente a los bailarines. El "break" era el momento de maxima tension ritmica, donde el bajo, la bateria y la percusion quedaban sin melodia y el cuerpo podia tomar el protagonismo absoluto. Canciones como Apache de Incredible Bongo Band, Give It Up Or Turnit A Loose de James Brown, o Johnny The Fox de Thin Lizzy se convirtieron en himnos del breaking porque sus breaks eran perfectos para el movimiento.'
      },
      {
        type: 'quote',
        content:
          '"El breaking nos salvo la vida a muchos de nosotros. Habiamos perdido amigos en las guerras de pandillas. El baile nos dio algo por lo que vivir que no requeria hacerle dano a nadie." - Ken Swift, Rock Steady Crew'
      },
      { type: 'heading', content: 'La Expansion a Latinoamerica' },
      {
        type: 'text',
        content:
          'El breaking se globalizo rapidamente durante los anos 80, y America Latina no fue la excepcion. Peliculas como Beat Street y Breakin (ambas de 1984), sumadas a la circulacion de videos VHS y a los primeros programas de television que mostraban la cultura hip hop, funcionaron como los principales canales de difusion en una epoca sin internet. La conexion tambien fue humana y directa: Crazy Legs, una de las figuras fundacionales de Rock Steady Crew, es de origen puertorriqueno, lo que genero un vinculo cultural temprano entre el breaking neoyorquino y la diaspora puertorriquena.'
      },
      {
        type: 'list',
        content: 'Algunos puntos clave del breaking en paises latinoamericanos:',
        items: [
          'Puerto Rico: su cercania cultural y geografica con Nueva York, junto con el origen puertorriqueno de figuras fundacionales como Crazy Legs, facilito una conexion temprana con el breaking neoyorquino, incluso antes de que la disciplina se masificara en el resto del continente.',
          'Mexico: impulsado por el cine de los anos 80 y la circulacion de videos, el breaking arraigo con fuerza en Ciudad de Mexico y otras grandes urbes, donde hoy existe una de las escenas de b-boying/b-girling mas numerosas y activas de America Latina.',
          'Colombia: el pais, y en particular la ciudad de Cali, ha desarrollado una solida reputacion internacional en power moves, apoyada en la fuerte tradicion local de gimnasia artistica que muchos breakers colombianos usan como base fisica, lo que ha llevado a b-boys y b-girls colombianos a destacar en circuitos de competicion internacional.'
        ]
      },
      {
        type: 'tip',
        content:
          'Si vives en Latinoamerica, investiga la historia especifica del breaking en tu propio pais o ciudad: es tan valida y tan digna de estudio como la historia del Bronx. Muchas escenas locales tienen decadas de trayectoria pero poca documentacion escrita — la memoria oral de los b-boys y b-girls fundadores de tu region es una fuente historica invaluable.'
      },
      {
        type: 'exercise',
        content:
          'INVESTIGACION HISTORICA: Busca en YouTube "Rock Steady Crew vs Dynamic Rockers 1981 Lincoln Center". Observa los movimientos, el ambiente, la ropa, la musica. Escribe 5 observaciones sobre como era el breaking original comparado con lo que ves hoy en eventos como Red Bull BC One.'
      },
      {
        type: 'tip',
        content:
          'Para entender el breaking autentico, estudia el contexto social antes de estudiar los movimientos. Un b-boy que conoce la historia baila con mucho mas significado que uno que solo sabe ejecutar tecnicamente. La cultura es el 50% del baile.'
      }
    ],
    resources: [
      {
        type: 'video',
        title: 'La Historia del Breaking (Parte 1)',
        url: 'https://www.youtube.com/watch?v=GTMtoye9UCY',
        description: 'Repaso documental de los origenes y primera evolucion del breaking'
      },
      {
        type: 'video',
        title: 'Historia de Rock Steady Crew',
        url: 'https://hiphopelements.com/v2/Knowledge/RocksteadyHistory.htm',
        description: 'Archivo historico con documentacion primaria'
      }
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
      { type: 'heading', content: 'Los Cuatro Niveles: Arquitectura del Breaking' },
      { type: 'diagram', content: 'Lección 1: ¡Iniciación al Breakdance! - Etapa 1', imageUrl: 'https://img.youtube.com/vi/a4osmYEVYB8/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Lección 1: ¡Iniciación al Breakdance! - Etapa 1',
        videoId: 'a4osmYEVYB8'
      },
      {
        type: 'text',
        content:
          'El Breaking se divide en cuatro fundamentos que representan diferentes niveles espaciales y tipos de movimiento. Esta estructura no es arbitraria: refleja una logica corporal y narrativa. Un buen breaker construye su "set" — la secuencia de movimientos que ejecuta durante su turno — transitando entre estos cuatro niveles de manera fluida, creando dinamica, sorpresa y musicalidad. La comprension de esta arquitectura es lo que separa a un bailarin de un b-boy.'
      },
      {
        type: 'text',
        content:
          'El concepto de "set" es fundamental en el breaking. Un set es la historia completa que cuentas durante tu turno en el cypher o la batalla. Tipicamente comienza con toprock (presentacion de pie), desciende al footwork (dialogo en el suelo), incorpora freezes (puntuacion, como signos de exclamacion en una frase) y culmina con un power move o freeze final memorable. Los mejores b-boys — como Junior, Physicx o Lilou — hacen que esta transicion parezca completamente natural e inevitable.'
      },
      {
        type: 'comparison',
        content: 'Los 4 fundamentos',
        tableData: {
          header: ['Fundamento', 'Nivel espacial', 'Funcion narrativa', 'Ejemplos'],
          rows: [
            ['Toprock', 'De pie, nivel alto', 'Presentacion, carta de visita, evaluacion del rival', 'Indian Step, Cross Step, Salsa Step'],
            ['Footwork / Downrock', 'Suelo, nivel bajo', 'Dialogo tecnico, complejidad, dominio del espacio', '6-step, 3-step, CCs, Sweeps'],
            ['Power Moves', 'Dinamico, todos los niveles', 'Impacto, espectacularidad, atlestismo', 'Windmill, Flares, Headspins, Swipes'],
            ['Freezes', 'Estatico, cualquier nivel', 'Puntuacion, respuesta musical, firma', 'Baby freeze, Airfreeze, Chairfreeze']
          ]
        }
      },
      { type: 'heading', content: 'Toprock: La Primera Impresion' },
      {
        type: 'text',
        content:
          'El toprock es el baile de pie que ejecutas antes de descender al suelo. Muchos principiantes lo subestiman, pensando que es solo una transicion hacia los movimientos "reales". Error profundo. El toprock es tu carta de presentacion: los primeros 8-16 tiempos que ejecutas de pie le dicen a los jueces y al publico quienes y como te mueves. Un toprock debil sugiere un breaker debil, independientemente de lo que hagas despues. Grandes b-boys como Roxrite y Junior tienen toprock tan fuerte que podrian ganar batallas solo de pie.'
      },
      {
        type: 'text',
        content:
          'El toprock tiene sus raices en el uprocking neoyorquino, un estilo de baile previo al breaking que era esencialmente una batalla de pie entre dos personas. El uprocking incluia gestos de combate simbolico — los "jerks", los "burns" — que simulaban golpear al rival sin tocarlo. Muchos de estos elementos sobreviven en el toprock moderno: la actitud combativa, la mirada directa al rival, los movimientos que imitan el ataque. Entender el uprocking profundiza enormemente el significado del toprock.'
      },
      {
        type: 'list',
        content: 'Pasos de toprock que todo b-boy debe dominar:',
        items: [
          'Indian Step: El paso base. Paso lateral con cruce. La columna vertebral del toprock.',
          'Cross Step: Variacion del Indian Step con cruce frontal. Diferente estetica.',
          'Salsa Step: Ritmo sincopado, mas fluido. Muestra conexion con la musica latina del Bronx.',
          'Kick & Spin: Patada con giro. Elemento de transicion hacia el suelo.',
          'March Step: Paso marcial, potente. Asociado con actitud agresiva en batalla.',
          'Brooklyn Rock / Uprock: Movimientos de combate simbolico. Gestos de ataque sin contacto.',
          'Apache Step: Inspirado en el tema musical, ritmo caracteristico y reconocible.'
        ]
      },
      { type: 'heading', content: 'Footwork / Downrock: La Firma en el Suelo' },
      {
        type: 'text',
        content:
          'El footwork — tambien llamado downrock — es el trabajo de pies con las manos como soporte en el suelo. Si el toprock es el primer parrafo de tu historia, el footwork es el desarrollo. Es donde demuestras coordinacion, ritmo, inventiva y resistencia fisica. El 6-step es el patron base: seis movimientos de pie que forman un ciclo completo alrededor de tu eje central. Es absolutamente obligatorio y debe ser fluido antes de intentar cualquier otra cosa.'
      },
      {
        type: 'text',
        content:
          'La historia del footwork esta ligada a figuras como Ken Swift, cuyo downrock era extraordinariamente denso y musical, y el Mr. Wiggles, que incorporo elementos del popping y el waving al trabajo de suelo. En los anos 90, crews coreanas como Gamblerz y Rivers elevaron el footwork a niveles de complejidad sin precedentes, desarrollando patrones de 12, 16 y 24 pasos que requerian meses o anos de practica diaria para dominar. El footwork coreano moderno es quiza la forma mas tecnicamente compleja del breaking.'
      },
      {
        type: 'list',
        content: 'Pasos clave del footwork:',
        items: [
          '6-step: FUNDAMENTAL ABSOLUTO. Seis movimientos en ciclo. Base de todo lo demas.',
          '3-step: Version comprimida del 6-step. Mas agil, permite mas variaciones.',
          'CCs (Coffee Grinders): Giros con una pierna extendida mientras la otra barre el suelo.',
          'Sweeps: Barridos de pierna que crean movimiento circular amplio.',
          'Hooks: Enganches de pierna alrededor del brazo. Crea formas geometricas interesantes.',
          'Zulu Spins: Giros sobre una mano con las piernas en diferentes posiciones.',
          'Threads: Pasar piernas a traves del espacio entre brazo y cuerpo. Alta coordinacion.'
        ]
      },
      { type: 'heading', content: 'Freezes: El Arte de Detenerse' },
      {
        type: 'text',
        content:
          'Un freeze es una postura estatica — congelada — que se ejecuta en cualquier momento del set. Los freezes son la puntuacion del lenguaje breaking: la coma, el punto final, el signo de exclamacion. Un freeze bien colocado sobre un acento musical puede ganar una batalla. La musicalidad de un freeze — su sincronizacion perfecta con un golpe de caja o un drop de bajo — es lo que distingue a un b-boy artistico de uno meramente atletico.'
      },
      {
        type: 'list',
        content: 'Tipos fundamentales de freeze:',
        items: [
          'Baby freeze: El primer freeze que aprendes. Cabeza y brazo en el suelo, cuerpo en equilibrio.',
          'Chair freeze: Como sentarse en una silla imaginaria. Apoyo en codo, cadera elevada.',
          'Headstand: Equilibrio sobre la cabeza. Base para el headspin y muchas variaciones.',
          'Handstand: Equilibrio sobre las dos manos. Puede congelarse en posiciones extremas.',
          'Shoulder freeze: Apoyo sobre un hombro. Clave para la progresion hacia el windmill.',
          'Airfreeze: Equilibrio en una sola mano. Alta dificultad, alto impacto visual.'
        ]
      },
      { type: 'heading', content: 'Power Moves: El Atletismo Extremo' },
      {
        type: 'text',
        content:
          'Los power moves son movimientos acrobaticos que usan inercia, fuerza centrifuga y momentum para crear rotaciones continuas. Son el elemento que mas sorprende al publico no especializado, pero en la cultura breaking son solo uno de los cuatro fundamentos — no el mas importante. Un breaker que solo tiene power moves pero carece de toprock, footwork y freezes es considerado incompleto, un "power monger". Los mejores b-boys integran todos los elementos con igual destreza.'
      },
      {
        type: 'warning',
        content:
          'Empieza SIEMPRE por toprock y footwork. Los power moves requieren meses de preparacion fisica especifica. Saltarse etapas no acelera el progreso — lo garantiza fracasar: lesiones de hombro, cervical y muneca son casi inevitables si intentas windmills o headspins sin la base fisica adecuada.'
      },
      {
        type: 'tip',
        content:
          'La regla de oro para principiantes: 3 meses de toprock + footwork diario antes de intentar cualquier power move. Este tiempo no se pierde; se invierte. Tu cuerpo desarrolla los patrones neurologicos y la fuerza de estabilizacion que hacen los power moves seguros y ejecutables.'
      },
      {
        type: 'exercise',
        content:
          'PRACTICA ESTA SEMANA: Pon una cancion con un buen breakbeat (recomendada: "Apache" de Incredible Bongo Band). Durante 3 minutos, practica solo toprock. Los primeros 8 tiempos: Indian Step. Los siguientes 8: Cross Step. Alterna. Graba el resultado y obseva tu conexion con el ritmo, tu postura y tu expresion.'
      }
    ],
    resources: [
      { type: 'video', title: 'Lección 1: ¡Iniciación al Breakdance! - Etapa 1', url: 'https://www.youtube.com/watch?v=a4osmYEVYB8', description: 'Leccion introductoria en video para dar los primeros pasos en el breakdance' },
      {
        type: 'document',
        title: 'Encyclopedia of Breakdancing',
        url: 'https://breakdancingninja.com/Music/Encyclopedia_Of_Breakdancing.pdf',
        description: 'Enciclopedia completa de movimientos con descripcion tecnica'
      }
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
        instructions:
          'Realiza esta rutina 3 veces por semana durante un mes ANTES de intentar power moves.',
        duration: '45 min',
        frequency: '3x semana',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'Por Que el B-Boy Necesita Calistenia Especifica' },
      { type: 'diagram', content: 'Rutina de calistenia para B-Boys - Acondicionamiento físico del Breaking', imageUrl: 'https://img.youtube.com/vi/o0xTZislze8/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Breaking Calistenia y Acondicionamiento Físico para B-Boys',
        videoId: 'o0xTZislze8'
      },
      {
        type: 'text',
        content:
          'El breaking es uno de los deportes mas demandantes fisicamente que existen. Los estudios ergometricos muestran que los b-boys operan al 88-95% de su frecuencia cardiaca maxima durante las batallas, con niveles de lactato en sangre comparables a sprinters de alto rendimiento. Pero a diferencia del sprint, el breaking exige fuerza, flexibilidad, coordinacion y resistencia simultaneamente. Ningun otro deporte combina estas demandas de manera tan extrema en cuerpos tan jovenes.'
      },
      {
        type: 'text',
        content:
          'La calistenia especifica para breaking no es igual al entrenamiento de gimnasio convencional. El objetivo no es la hipertrofia estetica sino la fuerza funcional: la capacidad de estabilizar el cuerpo en posiciones invertidas, generar torque para los power moves, y mantener la coordinacion bajo fatiga extrema. Grandes b-boys como Neguin y Issei entrenan la fuerza de forma altamente especifica, adaptando ejercicios de la gimnasia artistica, la calistenia de calle y el entrenamiento de artes marciales a las necesidades del breaking.'
      },
      { type: 'heading', content: 'Entrenamiento Isometrico para Freezes' },
      {
        type: 'text',
        content:
          'Los ejercicios isometricos — donde el musculo genera tension sin cambiar de longitud — son absolutamente cruciales para los freezes. Cuando congelas en un airfreeze o un headstand, todos los musculos estabilizadores de tu tronco, hombros y caderas trabajan en isometrico para mantenerte en posicion. No puedes desarrollar esta capacidad con repeticiones dinamicas; necesitas sostener posiciones durante tiempo. El dolor y el temblor que sientes en el segundo 20 de un L-sit es exactamente la adaptacion que buscas.'
      },
      {
        type: 'practice_routine',
        content: 'Rutina isometrica semanal',
        routineItems: [
          {
            step: 'Planchas al fallo',
            duration: '3 series maximas',
            notes: 'Core absolutamente activado. Cadera ni arriba ni abajo. Respiracion continua.'
          },
          {
            step: 'L-sits en paralelas o sillas',
            duration: '3x15-30 segundos',
            notes:
              'Piernas paralelas al suelo. Brazos bloqueados. Si no puedes, practica con una pierna doblada.'
          },
          {
            step: 'Pino contra la pared',
            duration: '3x30-60 segundos',
            notes:
              'Brazos completamente bloqueados. Busca alineacion: muneca-codo-hombro en linea vertical.'
          },
          {
            step: 'Hollow body hold',
            duration: '3x30 segundos',
            notes:
              'Espalda baja pegada al suelo. Brazos y piernas extendidos. La base del core para todo.'
          },
          {
            step: 'Pike hold con pies elevados',
            duration: '3x20 segundos',
            notes: 'Preparacion para el L-sit con piernas rectas. Activa flexores de cadera.'
          }
        ]
      },
      { type: 'heading', content: 'Fuerza Explosiva para Power Moves' },
      {
        type: 'text',
        content:
          'Los power moves — windmills, flares, headspins — requieren dos tipos de fuerza distintos: la fuerza maxima para iniciar el movimiento (el "kick" o impulso inicial) y la fuerza resistente para mantener las rotaciones. El entrenamiento pliometrico desarrolla especificamente el ciclo de estiramiento-acortamiento muscular que necesitas para generar el impulso inicial del windmill o el swipe. Sin esta capacidad explosiva, el movimiento no genera suficiente inercia para continuar.'
      },
      {
        type: 'list',
        content: 'Ejercicios de potencia para power moves:',
        items: [
          'Sentadillas con salto: 3x15. Enfocate en la extension completa y el aterrizaje suave.',
          'Flexiones pliometricas: 3x10. Las manos salen del suelo en cada repeticion. Base para swipes.',
          'Burpees con salto: 3x10. Simula la demanda cardiovascular de un set completo.',
          'Mountain climbers rapidos: 3x30 segundos. Coordinacion y resistencia de tronco.',
          'Russian twists con peso: 3x20. El torque rotacional es esencial en windmills y flares.',
          'Pike push-ups: 3x12. Fuerza de hombros especifica para airfreezes y trabajo en pino.'
        ]
      },
      { type: 'heading', content: 'Flexibilidad Activa: Abriendo el Cuerpo' },
      {
        type: 'text',
        content:
          'La flexibilidad en el breaking no es opcional — es estructural. El flare requiere apertura de cadera mayor a 120 grados. El windmill exige movilidad de hombros y columna toracica. El headspin necesita flexibilidad cervical activa. Sin la amplitud de movimiento necesaria, no hay fuerza ni coordinacion que compensen: el movimiento simplemente no ocurre, o peor, ocurre con compensaciones que lesionan.'
      },
      {
        type: 'text',
        content:
          'La diferencia entre estiramiento dinamico y estatico es fundamental: el estiramiento dinamico — movimientos controlados a traves de todo el rango de movimiento — es lo que haces ANTES de entrenar para preparar el tejido. El estiramiento estatico — mantener posiciones sin movimiento — es para DESPUES del entrenamiento, cuando el tejido esta caliente y puedes aumentar realmente la amplitud. Invertir este orden es un error comun que puede causar desgarros musculares.'
      },
      {
        type: 'list',
        content: 'Areas criticas de flexibilidad para breaking:',
        items: [
          'Apertura de cadera externa: Fundamental para flares y windmills. Posicion del zapatero diariamente.',
          'Apertura de cadera interna: Para CC\'s y variaciones de footwork. Pigeon pose post-entreno.',
          'Movilidad de hombros: 360 grados necesarios para freezes en pino. Rotaciones con banda elastica.',
          'Flexibilidad de munecas: Las mas castigadas del breaking. Extensiones e inclinaciones diarias.',
          'Isquiotibiales y cadena posterior: Para el L-sit y headstand con piernas rectas.',
          'Movilidad toracica: La columna dorsal debe rotar para windmills. Foam roller diariamente.'
        ]
      },
      {
        type: 'warning',
        content:
          'Las munecas son la articulacion mas lesionada en el breaking, con prevalencia del 57% segun estudios clinicos. Dedica 10 minutos diarios a movilidad y fortalecimiento de munecas con ejercicios de soporte en punas de dedos, extensiones con banda y rotaciones con carga progresiva. No esperes a que duelan: para cuando duelen, ya hay dano.'
      },
      {
        type: 'tip',
        content:
          'El mejor indicador de tu preparacion para comenzar power moves: puedes mantener un L-sit durante 30 segundos, un pino contra la pared durante 45 segundos, y hacer 10 flexiones pliometricas limpias? Si la respuesta es si a los tres, tu cuerpo esta listo. Si no, vuelve a la calistenia.'
      },
      {
        type: 'exercise',
        content:
          'TEST DE PREPARACION: Realiza los tres marcadores de preparacion (L-sit 30 seg, pino 45 seg, 10 flexiones pliometricas) y registra tus tiempos y repeticiones actuales. Repeat el test cada 2 semanas. Cuando los tres esten en verde, estaras listo para la siguiente leccion de power moves.'
      }
    ],
    resources: [
      {
        type: 'video',
        title: 'Freeze Conditioning',
        url: 'https://www.youtube.com/watch?v=o0xTZislze8',
        description: 'Ejercicios de equilibrio especificos para freezes'
      },
      {
        type: 'video',
        title: 'Bboy Conditioning Workout',
        url: 'https://www.youtube.com/watch?v=j-EvSNXXOrA',
        description: 'Rutina completa de fuerza especifica para breaking'
      }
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
      { type: 'heading', content: 'El Toprock Como Lenguaje Propio' },
      { type: 'diagram', content: 'Toprock - El diálogo vertical con el ritmo en Breaking', imageUrl: 'https://img.youtube.com/vi/ISx-VKDrCuI/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Toprock Tutorial - Fundamentos del trabajo de pie en Breaking',
        videoId: 'ISx-VKDrCuI'
      },
      {
        type: 'text',
        content:
          'El toprock basico — Indian Step, Cross Step — te permite entrar al cypher sin avergonzarte. El toprock avanzado te hace DESTACAR antes de tocar el suelo. La diferencia no es solo tecnica: es conceptual. El toprock avanzado no es una coleccion de pasos mas dificiles. Es la capacidad de improvisar, de responder a la musica en tiempo real, de crear frases de movimiento que tengan inicio, desarrollo y cierre, todo mientras te mueves de pie en un espacio de un metro cuadrado.'
      },
      {
        type: 'text',
        content:
          'Grandes b-boys como Roxrite (de Rascalz, Canada) son conocidos en la comunidad precisamente por su toprock excepcional. Roxrite gana batallas con toprock que otros no hacen en todo el set. Su Indian Step tiene un bounce y una actitud que es inmediatamente reconocible, una firma corporal que desarrollo durante anos de practica y batallar. El toprock de Lilou (Francia), multiple campeon de Red Bull BC One, es fluido y musical. El de Junior (Alemania) es geometrico y controlado. Cada uno refleja una personalidad diferente.'
      },
      {
        type: 'list',
        content: 'Pasos avanzados de toprock:',
        items: [
          'Power Step: Indian Step con salto incorporado. Mas impacto, mas energia, mas riesgo de caer al ritmo equivocado.',
          'Shuffle lateral: Deslizamientos rapidos de lado a lado. Crea sensacion de velocidad sin moverse mucho.',
          'Kick combinations: Patadas frontales, laterales y giratorias en secuencia. Vocabulario combativo.',
          'Floor sweeps: Toques rapidos al suelo con la mano sin detener el toprock. Une el plano alto y bajo.',
          'Spins de pie: Giros en 360 sobre el eje vertical. Debe entrar y salir en tiempo con el beat.',
          'Uprocking attacks: Gestos de combate simbolico. El "jerk", el "burn". Historia viva del breaking.',
          'Combo patente: Secuencia propia de 8 tiempos que solo tu haces. Esto es lo que buscas desarrollar.'
        ]
      },
      { type: 'heading', content: 'Ritmo y Musicalidad en el Toprock' },
      {
        type: 'text',
        content:
          'El error mas comun en el toprock avanzado no es tecnico: es ritmico. Muchos breakers aprenden los pasos pero los ejecutan de forma mecanica, sin variacion de velocidad, acento ni dinamica. La musica no es uniforme — tiene acentos, cortes, drops, variaciones de intensidad — y tu toprock debe reflejar eso. Practica deliberadamente: pon musica y responde a los cambios del breakbeat con cambios en tu movimiento.'
      },
      {
        type: 'text',
        content:
          'El concepto de "frosting" en el toprock — anadirle detalles, acciones pequenas que enriquecen el movimiento principal — es algo que solo desarrollas con tiempo y exposicion a mucha musica y muchos b-boys. El frosting puede ser un giro de muneca al final de un Indian Step, una mirada al rival en el momento exacto del acento musical, o un micro-pause que crea tension antes de retomar el movimiento. Estos detalles son los que hacen que un juez o un espectador diga "este b-boy tiene algo especial".'
      },
      {
        type: 'quote',
        content:
          '"Tu toprock le dice al mundo quien eres. Antes de tocar el suelo, ya se sabe si eres de temer o de ignorar." - Ronnie, Mr. Wiggles'
      },
      {
        type: 'comparison',
        content: 'Estilos de toprock segun tradicion geografica',
        tableData: {
          header: ['Region', 'Caracteristicas', 'Referentes'],
          rows: [
            ['Nueva York (original)', 'Uprocking integrado, actitud combativa, pasos directos y potentes', 'Crazy Legs, Ken Swift, Mr. Freeze'],
            ['Los Angeles', 'Mas fluido, influencia del popping y locking, estetica suave', 'Trac 2, Boogaloo Shrimp'],
            ['Corea del Sur', 'Precision extrema, coordinacion grupal, tecnica impecable', 'Gamblerz, Rivers, Jinjo Crew'],
            ['Francia', 'Creatividad conceptual, mezcla de estilos, musicalidad alta', 'Lilou, Mounir, Brahim'],
            ['Japon', 'Disciplina y repeticion, ejecucion limpisima, vocabulario amplio', 'Issei, Taisuke, Menno']
          ]
        }
      },
      { type: 'heading', content: 'Desarrollar Estilo Propio' },
      {
        type: 'text',
        content:
          'Tu toprock debe reflejar tu personalidad. Algunos b-boys son agresivos y directos en su toprock — cada paso es una declaracion de guerra. Otros son fluidos y ondulantes — cada movimiento es una invitacion a la conversacion. Algunos son geometricos y precisos — cada angulo es calculado. Encontrar tu expresion autentica requiere tiempo, exposicion y honestidad: no copies el estilo de tu b-boy favorito; estudia por que funciona para el y extrae los principios que puedes aplicar a tu propio cuerpo y personalidad.'
      },
      {
        type: 'exercise',
        content:
          'EJERCICIO DE ESTILO: Graba tu toprock durante 30 segundos sin pensar en que pasos hacer — simplemente muevete al ritmo. Luego analiza: hay repeticiones de pasos? variedad de niveles (alto/bajo/medio)? cambios de velocidad? expresion facial? Identifica el elemento mas debil y dedica 15 minutos diarios a mejorar solo ese elemento durante una semana.'
      },
      {
        type: 'tip',
        content:
          'La regla del 3x3: Para desarrollar estilo propio en el toprock, necesitas dominar al menos 3 pasos base, 3 variaciones de cada paso, y 3 transiciones entre pasos distintos. Con eso tienes el vocabulario minimo para improvisar con confianza durante 16-32 tiempos sin repetirte.'
      },
      {
        type: 'warning',
        content:
          'El error de confundir toprock con calentamiento: muchos principiantes usan el toprock solo como una manera de "entrar al suelo" y lo ejecutan sin intencion ni conexion musical. En una batalla, esto se nota inmediatamente y genera una primera impresion debil que es muy dificil de revertir con footwork o power moves posteriores.'
      }
    ],
    resources: [
      {
        type: 'video',
        title: 'Advanced Toprock',
        url: 'https://www.youtube.com/watch?v=ISx-VKDrCuI',
        description: 'Tutorial de pasos avanzados con analisis tecnico'
      }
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
      { type: 'heading', content: 'Del 6-Step a Patrones Complejos: La Evolucion del Downrock' },
      { type: 'diagram', content: 'Footwork - Patrones de trabajo de suelo en Breaking', imageUrl: 'https://img.youtube.com/vi/7SRuyFEZfAI/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Breaking Footwork Fundamentals Tutorial',
        videoId: '7SRuyFEZfAI'
      },
      {
        type: 'text',
        content:
          'El 6-step es la base de todo el footwork en el breaking. Pero llamar al 6-step "el footwork" es como llamar al alfabeto "la literatura". El 6-step es la unidad minima de movimiento; el footwork de elite combina multiples patrones, variaciones, transiciones y acentos musicales en secuencias de alta complejidad que pueden durar 16, 32 o 64 tiempos sin repeticion. La evolucion del footwork en las ultimas cuatro decadas ha sido exponencial, impulsada principalmente por crews coreanas y japonesas que llevaron la complejidad tecnica a limites que los fundadores del breaking no podrian haber imaginado.'
      },
      {
        type: 'text',
        content:
          'El 6-step anatomico: partiendo de cuadrupedia (manos y pies en el suelo), el movimiento es — paso 1: llevar el pie derecho al frente izquierdo; paso 2: extender el pie izquierdo lateral derecho; paso 3: cruzar pie derecho atras del izquierdo; paso 4: llevar pie izquierdo atras lateral; paso 5: cruzar pie derecho adelante; paso 6: volver a posicion inicial con pie izquierdo. Este ciclo, repetido continuamente, dibuja un circulo en el suelo alrededor del eje del cuerpo. La fluidez, la velocidad y la musicalidad con que se ejecuta este ciclo es lo que separa los niveles de habilidad.'
      },
      {
        type: 'text',
        content:
          'El concepto de "density" o densidad en el footwork se refiere a cuanta informacion — cuantos pasos, variaciones y detalles — cabe en un mismo compas musical. Un breaker de densidad baja hace el 6-step clasico: seis movimientos por 8 tiempos. Un breaker de alta densidad puede intercalar hooks, threads, kicks y giros dentro del mismo ciclo sin perder el tiempo. Crews como Gamblerz (Corea del Sur) o Stamp Flavor Crew (Japon) son ejemplos de footwork de densidad maxima.'
      },
      {
        type: 'list',
        content: 'Patrones avanzados de footwork:',
        items: [
          'CCs (Coffee Grinders): Giros amplios con una pierna extendida que barre el suelo. El nombre viene del movimiento circular similar a moler cafe. Base para muchas transiciones a power moves.',
          'Shuffles: Cambios de peso rapidos y continuos entre pies. Crea sensacion de velocidad frentica. Caracteristico del estilo de footwork de Battle of the Year.',
          'Threads: Pasar la pierna a traves del espacio entre el brazo y el torso. Crea geometrias imposibles y conexiones inesperadas entre posiciones.',
          'Pretzel: Giro con piernas cruzadas sobre si mismas. Requiere flexibilidad de cadera considerable y coordinacion neuromotora muy alta.',
          'Kick outs: Extensiones explosivas de pierna desde posicion baja. Pueden apuntar al rival simbolicamente en batallas.',
          'Knee drops: Dejar caer una rodilla mientras las manos mantienen el peso. Transicion fluida entre niveles.',
          'Russian (2-step): Version de dos pasos del 6-step, mas agil. Permite transiciones mas rapidas hacia power moves o freezes.'
        ]
      },
      { type: 'heading', content: 'Transiciones: El Arte de Conectar' },
      {
        type: 'text',
        content:
          'Un breaker avanzado fluye entre patrones sin pausas obvias o momentos de "busqueda" donde claramente esta pensando en que viene despues. Las transiciones son tan importantes como los movimientos mismos — de hecho, algunos argumentan que son mas importantes, porque revelan el nivel real de internalizacion del vocabulario. Cuando las transiciones son fluidas, el set tiene una calidad organica y natural que atrae al publico y convence a los jueces.'
      },
      {
        type: 'text',
        content:
          'Las mejores transiciones en el footwork ocurren en momentos musicales especificos: en el cambio de compas, en el acento del snare, en el drop del bajo. Esto significa que no puedes planear mentalmente tus transiciones con anticipacion — debes haber internalizdo el vocabulario tan profundamente que tu cuerpo ejecuta las transiciones automaticamente en respuesta a la musica. Esto es lo que los b-boys llaman "estar en el flow": cuando la musica y el cuerpo son una sola cosa.'
      },
      {
        type: 'comparison',
        content: 'Evolucion del footwork por decada',
        tableData: {
          header: ['Decada', 'Caracteristicas', 'Crews/B-boys referentes'],
          rows: [
            ['1970s', 'Patrones simples, conexion directa con el uprock, 6-step basico', 'Zulu Kings, RSC originales'],
            ['1980s', 'Aumento de velocidad, primeras variaciones del 6-step, conexion con power moves', 'Ken Swift, Frosty Freeze, Trac 2'],
            ['1990s', 'Complejidad geometrica, influencia coreana emergente, density aumentada', 'Mr. Wiggles, Rivers, primeros Gamblerz'],
            ['2000s', 'Explosion coreana, footwork de 12+ pasos, musicalidad extrema', 'Gamblerz, Stance Nation, Jinjo Crew'],
            ['2010s-hoy', 'Fusion con styles, footwork conceptual, influencia de breaking olimpico', 'Menno, Shigekix, Ami Yuasa']
          ]
        }
      },
      { type: 'heading', content: 'Construir una Secuencia de Footwork' },
      {
        type: 'text',
        content:
          'Una secuencia de footwork bien construida tiene estructura narrativa: entrada, desarrollo y cierre. La entrada conecta el toprock con el plano bajo — puede ser un drop (caida rapida al suelo) o un descenso fluido. El desarrollo es donde demuestras tu vocabulario: 2-4 patrones distintos conectados por transiciones fluidas. El cierre es la transicion hacia un freeze, un power move, o de vuelta al toprock. La logica de esta estructura ayuda al publico y a los jueces a seguir y valorar tu set.'
      },
      {
        type: 'exercise',
        content:
          'EJERCICIO DE COMPOSICION: Crea una secuencia de 32 tiempos de footwork combinando al menos 4 patrones diferentes con transiciones. Criterios: sin pausa visible entre patrones, al menos un momento de acento musical marcado con un kick o un cambio de velocidad, entrada y salida claras. Graba y analiza. Repite hasta que suene y se vea organico.'
      },
      {
        type: 'tip',
        content:
          'Para aumentar la densidad de tu footwork: elige un patron que domines completamente (por ejemplo, el 6-step) y practica anadirle UN solo elemento extra (un hook al final del ciclo). Domina esa combinacion hasta que sea automatica. Luego anade otro elemento. Este proceso de capas es como se construye footwork complejo de manera sostenible.'
      }
    ],
    resources: [
      {
        type: 'video',
        title: 'Footwork Tutorials',
        url: 'https://www.youtube.com/watch?v=7SRuyFEZfAI',
        description: 'Patrones complejos con explicacion paso a paso'
      }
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
      { type: 'heading', content: 'Los Power Moves: Historia y Contexto' },
      { type: 'diagram', content: 'Power Moves básicos - Windmill, Headspin y Flares', imageUrl: 'https://img.youtube.com/vi/nOMUE6Pfw2I/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Power Moves de Breaking para Principiantes',
        videoId: 'nOMUE6Pfw2I'
      },
      {
        type: 'text',
        content:
          'Los power moves surgieron en el breaking a finales de los 70s y se desarrollaron rapidamente durante los 80s. Figuras como Frosty Freeze, Mr. Freeze y Crazy Legs desarrollaron los primeros backspins y headspins. El windmill — el power move mas iconico — fue popularizado por Frosty Freeze de la Rock Steady Crew alrededor de 1981. Los flares llegaron de la gimnasia artistica: era un elemento del caballo con aros (pommel horse) que algunos b-boys de Los Angeles adaptaron al suelo. Esta fusion de atletismo urbano con disciplinas formales fue una de las innovaciones mas importantes en la historia del breaking.'
      },
      {
        type: 'text',
        content:
          'Los power moves usan principios de fisica clasica: inercia, fuerza centrifuga y momentum. En un windmill, el peso del tronco y las piernas crea un momento angular que, si se mantiene con la tecnica correcta, perpetua la rotacion con un minimo de esfuerzo adicional. El error mas comun de los principiantes es intentar "pedalear" el windmill con las piernas cuando la rotacion empieza a decaer — esto interrumpe el ciclo de momento angular y hace el movimiento mas dificil, no mas facil. La clave es iniciar con suficiente impulso y mantener la posicion de piernas que maximice el radio de rotacion.'
      },
      {
        type: 'text',
        content:
          'La jerarquia de complejidad en los power moves no es absolutamente fija — diferentes cuerpos se adaptan mejor a diferentes movimientos — pero existe una progresion generalmente reconocida. El backspin es la entrada: girar sobre la espalda mientras se mantiene el momentum con los brazos. El windmill es el primer power move "completo" que la mayoria aprende. Los flares son mas dificiles porque requieren mayor apertura de cadera y coordinacion de brazos. El headspin requiere acondicionamiento especial del cuero cabelludo y cervical. Las 1990s (giros aereos de 360) son la cima del atletismo en breaking.'
      },
      {
        type: 'list',
        content: 'Orden de aprendizaje recomendado para power moves:',
        items: [
          '1. Backspin: Girar sobre la espalda en posicion de bola. La entrada a todo el mundo de los power moves. Aprende a generar y mantener momentum.',
          '2. Shoulder spin: Girar sobre un hombro. Variacion del backspin que prepara para el windmill.',
          '3. Shoulder freeze: La postura estatica clave. Si no puedes hacer shoulder freeze 30 segundos, no intentes windmill.',
          '4. Baby windmill (half windmill): Solo media rotacion. Entiende el peso y la transicion hombro-espalda.',
          '5. Windmill completo: La rotacion continua hombro-espalda con piernas en V. El milestone del breaking.',
          '6. Swipe: Movimiento de transicion potente. Conecta footwork con power. Muy util en batallas.',
          '7. Flare (cuando la cadera lo permita): Derivado de la gimnasia. Requiere apertura de cadera extrema.'
        ]
      },
      { type: 'heading', content: 'El Windmill: Anatomia Completa' },
      {
        type: 'text',
        content:
          'El windmill es el power move mas iconico y el que mas define culturalmente al breaking. Tecnicamente: partiendo de una posicion de suelo, generas impulso con las piernas (kick inicial), caes sobre un hombro, transitas por la espalda (la "planta"), llegas al otro hombro, y el impulso de las piernas — que mantienen una V abierta — te lleva de vuelta al primer hombro para repetir el ciclo. La clave tecnica fundamental es que las piernas deben estar completamente extendidas y el angulo entre ellas debe ser de al menos 90-120 grados para maximizar el momento angular.'
      },
      {
        type: 'text',
        content:
          'El error mas comun en el windmill de principiantes es colapsar las piernas — doblarlas o cerrarlas — cuando pierden momentum. Esto reduce drasticamente el radio de rotacion y hace que el movimiento se detenga. La solucion contraintuitiva es mantener las piernas abiertas y rectas incluso cuando sientes que "no tienes fuerza suficiente". El momento angular se conserva cuando el radio (distancia del peso al eje de rotacion) es maximo. Piernas abiertas = radio maximo = mayor momentum con menos esfuerzo.'
      },
      {
        type: 'practice_routine',
        content: 'Progresion de 9 semanas para el windmill',
        routineItems: [
          {
            step: 'Semanas 1-2: Backspin limpio',
            duration: '30 min diarios',
            notes:
              'Objetivo: 10 rotaciones continuas de backspin sin perder momentum. Cuenta las rotaciones. No avances hasta alcanzarlo.'
          },
          {
            step: 'Semana 3: Shoulder freeze solido',
            duration: '20 min diarios',
            notes:
              'Objetivo: mantener shoulder freeze 30 segundos sin que el cuerpo colapse. El codo debe estar completamente debajo del torso.'
          },
          {
            step: 'Semanas 4-5: Baby windmill con asistencia',
            duration: '30 min diarios',
            notes:
              'Con un companhero sosteniendo tus piernas arriba. Entiende el peso sobre el hombro y la transicion. Solo media rotacion.'
          },
          {
            step: 'Semanas 6-7: Windmill con momentum bajo',
            duration: '40 min diarios',
            notes:
              'Una rotacion completa. Luego dos. No busques velocidad — busca comprension. Cada intento ensenya algo.'
          },
          {
            step: 'Semanas 8-9: Continuidad',
            duration: '45 min diarios',
            notes:
              'Objetivo: 3 rotaciones continuas sin parar. Cuando llegues a 3, el resto viene solo con practica. Este es el hito del windmill.'
          }
        ]
      },
      {
        type: 'warning',
        content:
          'SIEMPRE entrena power moves sobre superficie acolchada (tatami, colchoneta de gimnasia minimo 5cm de grosor) hasta que tengas 3+ rotaciones continuas limpias. Las lesiones de cuello (cervical) y muneca pueden ser permanentes. Un B-boy herido no puede practicar. El tiempo que inviertes en seguridad siempre es menor que el tiempo de recuperacion de una lesion grave.'
      },
      {
        type: 'quote',
        content:
          '"El windmill no se aprende con fuerza. Se aprende entendiendo el peso. Cuando entiendes donde va tu peso en cada momento de la rotacion, el windmill fluye solo." - Frosty Freeze, Rock Steady Crew'
      },
      {
        type: 'tip',
        content:
          'Herramienta de analisis: graba cada sesion de practica de windmill desde una perspectiva cenital (desde arriba, si puedes). Ver el movimiento desde arriba revela inmediatamente si tus piernas estan en V abierta o si se cierran, y muestra claramente el radio de rotacion que estas generando.'
      }
    ],
    resources: [
      {
        type: 'video',
        title: 'Windmill Tutorial',
        url: 'https://www.youtube.com/watch?v=nOMUE6Pfw2I',
        description: 'Paso a paso con analisis de la mecanica del movimiento'
      }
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
      { type: 'heading', content: 'Musicalidad: El Elemento que Separa Niveles' },
      { type: 'diagram', content: 'Musicalidad en Breaking - Estructuras del breakbeat y timing', imageUrl: 'https://img.youtube.com/vi/YnL7qWeQFfk/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'B-Boy Musicality - Cómo interpretar la música en el Breaking',
        videoId: 'YnL7qWeQFfk'
      },
      {
        type: 'text',
        content:
          'La musicalidad en el breaking es la capacidad de interpretar la musica con el cuerpo en tiempo real — no seguir el ritmo mecanicamente, sino dialogar con la musica como si tu cuerpo fuera un instrumento mas en la banda. Un b-boy con musicalidad excepcional puede cambiar la percepcion de toda su actuacion simplemente sincronizando un freeze con el golpe exacto del snare o iniciando un power move justo en el drop del bajo. Los jueces y el publico lo sienten fisicamente aunque no puedan articular exactamente por que les parece tan poderoso.'
      },
      {
        type: 'text',
        content:
          'La musica del breaking tiene caracteristicas especificas que debes aprender a identificar conscientemente antes de que tu cuerpo pueda responder a ellas inconscientemente. El breakbeat — el patron de bateria que da nombre al estilo — tipicamente tiene el bombo en los tiempos 1 y 3, la caja en los tiempos 2 y 4, y los hi-hats subdividiendo en corcheas o semicorcheas. Pero los mejores breaks — Apache, Funky Drummer, Amen Break — tienen patrones sincopados, acentos fuera del tiempo, y variaciones que requieren escucha atenta para anticipar.'
      },
      {
        type: 'text',
        content:
          'Menno Hoogeveen (Paises Bajos), triple campeon de Red Bull BC One, es considerado por muchos el b-boy mas musical de su generacion. Su capacidad para interpretar elementos de la musica que otros ignoran — un acorde de piano que dura medio compas, una pequena variacion de hi-hat — y traducirlos en movimiento inmediato hace que su baile parezca completamente diferente en cada cancion. Estudiar sus batallas con atencion especifica a la musica es una de las mejores educaciones de musicalidad que puedes recibir.'
      },
      {
        type: 'list',
        content: 'Elementos musicales que debe interpretar un b-boy:',
        items: [
          'El bombo (kick drum): Tu base ritmica principal. El pulse del breakbeat. Tus pesos en el toprock aterrizan en el bombo.',
          'La caja (snare): Los acentos fuertes. Momentos ideales para freezes, kicks explosivos, cambios de direccion.',
          'Hi-hats y charles: Los detalles y la velocidad. La subdivision del ritmo. La density de tu footwork puede responder a esto.',
          'La melodia (samples): La dimension emocional de la musica. Tu expresion facial y la "calidad" de tus movimientos responde a esto.',
          'Los breaks instrumentales: Los momentos clave donde la bateria queda sola. Aqui debes BRILLAR — es el momento para el que existes.',
          'Los drops y cortes: Cambios bruscos de dinamica. Los mejores b-boys los anticipan y los usan para iniciar power moves o freezes impactantes.',
          'El silence: El silencio tambien es musica. Un freeze durante un silencio puede ser el momento mas poderoso de tu set.'
        ]
      },
      { type: 'heading', content: 'Tocar los Sonidos: Movimiento Como Instrumento' },
      {
        type: 'text',
        content:
          'El concepto de "tocar los sonidos" va mas alla de seguir el ritmo. Significa que cada sonido especifico de la musica puede tener un movimiento corporal correspondiente. Un hit del snare muy agudo puede ser un kick agresivo. Una nota de bajo larga y profunda puede ser un movimiento lento y fluido. Un "chh" de hi-hat puede ser un deslizamiento de pie en el footwork. Cuando esta correspondencia es precisa y consistente, el espectador experimenta la musica de forma diferente — siente que el b-boy la esta haciendo sonar con su cuerpo.'
      },
      {
        type: 'text',
        content:
          'El breaking y el jazz comparten una etica de improvisacion que es fundamental entender. En el jazz, el musico improvisador conoce profundamente las escalas, los acordes y los estandares — y justamente por ese conocimiento profundo puede desviarse de ellos creativamente. En el breaking, el b-boy que improvisa con musicalidad conoce profundamente los patrones ritmicos del breakbeat y los elementos de su vocabulario — y justamente por eso puede responder de forma espontanea y apropiada a lo que escucha. La improvisacion musical requiere estructura internalizada.'
      },
      {
        type: 'comparison',
        content: 'Tipos de musicalidad en el breaking',
        tableData: {
          header: ['Tipo', 'Descripcion', 'Como desarrollarla'],
          rows: [
            ['Musicalidad ritmica', 'Sincronizacion precisa con el beat y los acentos', 'Practica con metronomo. Cuenta tiempos en voz alta mientras bailas.'],
            ['Musicalidad melodica', 'Respuesta a la emocion y la atmosfera de la musica', 'Escucha musica activamente. Cierra los ojos e imagina movimientos.'],
            ['Musicalidad estructural', 'Organizar tu set siguiendo la estructura de la cancion', 'Mapea canciones: intro, verso, estribillo, break. Planea tu set.'],
            ['Musicalidad reactiva', 'Responder a elementos inesperados del DJ (drops, cortes)', 'Practica con DJs en vivo. La musica en vivo es impredecible — preparate.']
          ]
        }
      },
      {
        type: 'exercise',
        content:
          'EJERCICIO DE MAPEO MUSICAL: Escoge "Apache" de Incredible Bongo Band. Escuchala tres veces: primera vez, solo identifica el bombo. Segunda vez, identifica el snare. Tercera vez, identifica el break instrumental (el momento donde la bateria queda mas expuesta). Ahora mapea en papel: en que tiempos pondrias un freeze? En que momento iniciarias un power move? En que parte del toprock? Practica ejecutando este mapa hasta que la coreografia surja de la musica, no de la memoria.'
      },
      {
        type: 'tip',
        content:
          'Ejercicio de escucha activa: Pon breakbeats (playlist de "B-boy classics") y baila SOLO en un cuarto sin nadie mirando. Sin presion. Solo tu y la musica. Date permiso de hacer movimientos extranhos si responden honestamente a lo que escuchas. Esta practica sin audiencia es donde realmente desarrollas musicalidad autentica.'
      }
    ],
    resources: [
      {
        type: 'video',
        title: 'Musicality in Breaking',
        url: 'https://www.youtube.com/watch?v=YnL7qWeQFfk',
        description: 'Como interpretar la musica desde el cuerpo'
      }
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
      { type: 'heading', content: 'Las Batallas: Del Bronx al Estadio Olimpico' },
      { type: 'diagram', content: 'Battle Skills 101: cómo responder en una batalla de Breaking', imageUrl: 'https://img.youtube.com/vi/Y8IUMLIkPaI/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Battle Skills 101: cómo responder en una batalla de Breaking',
        videoId: 'Y8IUMLIkPaI'
      },
      {
        type: 'text',
        content:
          'Las batallas de breaking comenzaron en las calles y parques del Bronx como una forma de resolver conflictos territoriales y de ego sin recurrir a la violencia fisica. La logica era simple: si dos grupos tienen una disputa, que los mejores bailarines de cada grupo lo resuelvan en el cypher. El resultado de la batalla — decidido por la reaccion del publico presente — tenia el mismo peso social que una pelea real, pero sin consecuencias fisicas ni legales. Africa Bambaataa, lider de la Universal Zulu Nation, institucionalizó esta practica y la convirtio en un principio etico central de la cultura hip hop.'
      },
      {
        type: 'text',
        content:
          'La batalla del Lincoln Center en 1981 entre Rock Steady Crew y Dynamic Rockers es el evento seminal de la historia del breaking competitivo. No fue una batalla callejera — fue organizada como un espectaculo de danza, con audiencia de la elite cultural neoyorquina. La RSC gano, segun la mayoria de las cuentas, pero el significado real del evento era otro: el breaking habia cruzado la linea del Bronx y habia llegado a los espacios de legitimacion cultural de Manhattan. Ese cruce transformo para siempre la percepcion del breaking como arte.'
      },
      {
        type: 'text',
        content:
          'La explosion mediatica de 1983-1984 — Flashdance, Beat Street, Breakin\', la aparicion de la RSC en el programa de TV de Malcolm McLaren — llevo el breaking a audiencias globales. Pero tambien inicio su primer ciclo de muerte y resurreccion: sobreexpuesto comercialmente, el breaking fue declarado "muerto" por los medios en 1985. En las calles, sin embargo, continuaba con toda su intensidad. Este patron — la cultura declarada muerta por los medios mientras la comunidad la mantiene viva — se repetiria multiples veces en las decadas siguientes.'
      },
      {
        type: 'timeline',
        content: 'Historia de battles',
        timelineEvents: [
          { year: 1973, event: 'Primeras batallas informales en block parties del Bronx. DJ Kool Herc extiende el break para los b-boys.' },
          { year: 1977, event: 'Fundacion de Rock Steady Crew. Inicio de la sistematizacion de las batallas entre crews.' },
          { year: 1981, event: 'Batalla RSC vs Dynamic Rockers en Lincoln Center. El breaking llega a los medios legitimados.' },
          { year: 1983, event: 'Flashdance incluye b-boys. El breaking llega al cine y a audiencias masivas.' },
          { year: 1984, event: 'Los NY City Breakers actuan en la Casa Blanca para Ronald Reagan. Pico de popularidad mainstream.' },
          { year: 1990, event: 'Battle of the Year comienza en Braunschweig, Alemania. El breaking se globaliza y se institucionaliza competitivamente.' },
          { year: 1996, event: 'B-Boy Summit en San Diego. El breaking se articula como cultura global con valores eticos.' },
          { year: 2004, event: 'Red Bull BC One primera edicion en Biel, Suiza. El 1-vs-1 de elite se convierte en el formato de referencia global.' },
          { year: 2018, event: 'El COI anuncia el breaking como deporte olimpico para Paris 2024. Debates internos sobre estandarizacion vs autenticidad.' },
          { year: 2024, event: 'Breaking debuta en Juegos Olimpicos Paris. Ami Yuasa (Japon) y Phil Wizard (Canada) son los primeros campeones olimpicos.' }
        ]
      },
      { type: 'heading', content: 'Formatos de Competencia' },
      {
        type: 'text',
        content:
          'Los formatos de competencia en el breaking reflejan valores culturales especificos. El formato 1-vs-1 — el mas valorado en la cultura — pone en dialogo directo a dos individuos, eliminando el factor equipo y exponiendo al maximo la personalidad, el estilo y la musicalidad de cada b-boy. El formato crew-vs-crew, por otro lado, valora la cohesion grupal, la coreografia compartida y la capacidad de construir momentum colectivo. Ambos formatos coexisten porque responden a diferentes aspectos de la identidad del breaking.'
      },
      {
        type: 'list',
        content: 'Tipos de batallas y sus caracteristicas:',
        items: [
          '1 vs 1: El formato clasico y puro. Dos b-boys alternando sets. El mas valorado por la comunidad por revelar el estilo individual.',
          'Crew vs Crew: Trabajo en equipo y vocabulario compartido. Battle of the Year es el campeonato mundial de este formato.',
          '2 vs 2: Hibrido entre el uno a uno y el trabajo en equipo. Permite combinaciones y respuestas coordinadas.',
          '7 to Smoke: Un b-boy enfrenta retadores continuos hasta perder o ganar 7 batallas. Prueba extrema de resistencia y variedad.',
          'Cypher battles: Formato circular informal. Varios b-boys entran y salen del cypher sin estructura fija. El formato mas cercano al origen.',
          'All styles: Incluye breaking junto con otros estilos de danza urbana. Requiere versatilidad y conocimiento amplio.',
          'Judge\'s battle: El juez actual baja a batallar. Formato que ocurre en algunas competencias y revela la integridad del sistema.'
        ]
      },
      {
        type: 'text',
        content:
          'La etica de la batalla breaking incluye reglas no escritas que cualquier b-boy autentico debe conocer. El "biting" — copiar el movimiento signature de otro b-boy en una batalla — es considerado la mayor falta de respeto posible, equivalente al plagio en la escritura. La respuesta directa al movimiento del oponente — ver lo que hace y contestar con algo que lo supera o lo contradice — es por otro lado altamente valorada. Los mejores b-boys de batalla, como Lil G (Corea) o Thesis (USA), son maestros de la respuesta directa y el control del espacio en el cypher.'
      },
      {
        type: 'quote',
        content:
          '"Una batalla no la gana el que sabe mas movimientos. La gana el que lee mejor a su oponente, a la musica y al publico, y responde con lo preciso en el momento preciso." - Lil G, Jinjo Crew'
      },
      {
        type: 'tip',
        content:
          'Para desarrollar el "Battle IQ" — la inteligencia de batalla — estudia batallas famosas sin sonido primero. Observa solo el lenguaje corporal, los gestos hacia el rival, los momentos de respuesta directa. Luego ponle el sonido y analiza como la musica cambia tu percepcion de los mismos movimientos.'
      }
    ],
    resources: [
      { type: 'video', title: 'History of B-Boy Battles: From the Streets to the World', url: 'https://www.youtube.com/watch?v=Y8IUMLIkPaI', description: 'Historia de las batallas de breaking desde el Bronx hasta competencias mundiales' },
      {
        type: 'documentary',
        title: 'Planet B-Boy',
        url: 'https://www.dailymotion.com/video/x2b1q32',
        description: 'Documental sobre Battle of the Year y el breaking global'
      }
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
      { type: 'heading', content: 'El Signature Move: Tu Identidad Corporal' },
      { type: 'diagram', content: 'Movimientos de firma - Combinaciones personales del B-Boy', imageUrl: 'https://img.youtube.com/vi/bilUor0bv3g/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Developing Your Signature Style in Breaking',
        videoId: 'bilUor0bv3g'
      },
      {
        type: 'text',
        content:
          'Un signature move es un movimiento o secuencia tan unica que cuando la comunidad la ve, inmediatamente piensa en ti. Es el sello de autoria corporal que defines durante anos de practica, experimentacion y refinamiento. Los signature moves mas famosos en la historia del breaking incluyen el "Windmill" de Frosty Freeze (aunque luego se generalizó), las "Lotus Variations" de B-boy Thesis, las conexiones imposibles de footwork de Ken Swift, o el airflare de Hong 10 que define su identidad en la comunidad global.'
      },
      {
        type: 'text',
        content:
          'El proceso de creacion de un signature move raramente es deliberado al inicio. Generalmente surge de un accidente feliz — un movimiento que falla en una direccion inesperada y resulta visualmente interesante — o de la repeticion obsesiva de una idea que "casi funciona" hasta que de repente funciona perfectamente. El breaker entonces reconoce el potencial de ese movimiento, lo refina durante semanas o meses hasta hacerlo ejecutable de forma consistente, y lo integra en sus sets de manera estrategica para que tenga maximo impacto.'
      },
      {
        type: 'text',
        content:
          'El b-boy japones Issei es un ejemplo contemporaneo notable. Su vocabulario de footwork incluye secuencias que visualmente parecen imposibles — los angulos de las piernas, las transiciones entre posiciones — y que ningun otro b-boy replica con la misma estetica. No es que los movimientos sean "nuevos" en un sentido absoluto: son recombinaciones de elementos existentes ejecutados con tal precision y fluidez que crean una impresion completamente original. Este es el nivel al que aspirar: no inventar el movimiento desde cero, sino habitar los movimientos tan profundamente que se vuelven inimitables.'
      },
      {
        type: 'list',
        content: 'Como desarrollar movimientos propios:',
        items: [
          'Combina fundamentos de diferentes niveles: un freeze conectado directamente con un power move, sin footwork intermedio. Las conexiones inesperadas crean vocabulario nuevo.',
          'Experimenta con inversiones de movimientos conocidos: si normalmente giras a la derecha, que pasa si giras a la izquierda? Si el windmill va adelante, que pasa si va atras?',
          'Explora tus limitaciones fisicas unicas: si tienes hombros muy flexibles, que movimientos te permiten que a otros no? Si tienes piernas largas, como puedes aprovecharlas en el footwork?',
          'Incorpora referencias culturales propias: tu herencia, tu musica, tu lenguaje corporal cotidiano. Authenticity is your superpower.',
          'Documenta TODO: graba cada sesion de practica. Los accidentes felices solo se recuperan si los grabaste.',
          'Refina sin piedad: un signature move debe poder ejecutarse bajo presion, cansado, en una superficie desconocida, ante cualquier tipo de musica.',
          'Prueba en cyphers antes de batallas: el cypher informal es el laboratorio donde pruebas nuevos elementos sin el riesgo de una derrota oficial.'
        ]
      },
      { type: 'heading', content: 'Documentar y Perfeccionar el Proceso Creativo' },
      {
        type: 'text',
        content:
          'Los mejores b-boys creativos tienen un proceso sistematico, aunque parezca caotico desde fuera. El b-boy Physicx (Francia) habla de "sesiones de descubrimiento" donde practica sin plan fijo durante horas, simplemente explorando posibilidades corporales, seguidas de "sesiones de refinamiento" donde toma los mejores elementos de las sesiones anteriores y los trabaja especificamente hasta la ejecucion perfecta. Este ciclo de exploracion y refinamiento es aplicable a cualquier nivel.'
      },
      {
        type: 'text',
        content:
          'Un signature move debe superar tres pruebas antes de considerarse "listo": primero, poder ejecutarlo 10 veces seguidas sin error (consistencia mecanica). Segundo, poder ejecutarlo despues de un set completo de 2 minutos, cansado (consistencia bajo fatiga). Tercero, poder ejecutarlo en diferentes musicas y BPMs (consistencia musical). Si pasa las tres pruebas, el movimiento es parte de tu vocabulario permanente. Si falla cualquiera de las tres, vuelve al refinamiento.'
      },
      {
        type: 'comparison',
        content: 'Tipos de innovacion en el breaking',
        tableData: {
          header: ['Tipo', 'Descripcion', 'Ejemplo historico'],
          rows: [
            ['Nuevo movimiento', 'Elemento que no existia antes. Muy raro — casi todo ya existe.', 'Los primeros headspins de Crazy Legs en 1979'],
            ['Nueva combinacion', 'Secuencia de elementos existentes nunca vista antes. La innovacion mas comun.', 'Las transiciones freeze-a-footwork de Menno'],
            ['Nueva estetica', 'El mismo movimiento ejecutado con una calidad completamente diferente.', 'El windmill de Neguin comparado con el de los 80s'],
            ['Nueva musicalidad', 'Sincronizacion con la musica de forma completamente original.', 'Ronnie interpretando samples oscuros de forma literal']
          ]
        }
      },
      {
        type: 'exercise',
        content:
          'PROYECTO DE CREACION: Dedica 30 minutos diarios durante 4 semanas a sesiones de exploracion pura. Graba todo. Al final de cada semana, revisa el video y marca 3 momentos que te parezcan interesantes o inusuales. En la quinta semana, trabaja especificamente esos 3 momentos hasta hacerlos ejecutables. Al final del mes debes tener al menos 1-2 movimientos nuevos en tu vocabulario.'
      },
      {
        type: 'quote',
        content:
          '"No intentes inventar algo nuevo. Explora profundamente lo que ya existe y el movimiento nuevo aparecera solo. Lo original emerge del dominio absoluto, no de la busqueda desesperada de originalidad." - Mr. Wiggles, Rock Steady Crew'
      }
    ],
    resources: [
      {
        type: 'video',
        title: 'Developing Original Moves',
        url: 'https://www.youtube.com/watch?v=bilUor0bv3g',
        description: 'Como crear tu estilo personal con proceso sistematico'
      }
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
      { type: 'heading', content: 'La Evaluacion en el Breaking: Arte y Ciencia' },
      { type: 'diagram', content: 'WDSF crea nuevo sistema de judging para el Breakin', imageUrl: 'https://img.youtube.com/vi/Zvu0hNK7zwM/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'WDSF crea nuevo sistema de judging para el Breakin',
        videoId: 'Zvu0hNK7zwM'
      },
      {
        type: 'text',
        content:
          'El judging en el breaking es uno de los temas mas debatidos y controversiales de la cultura. A diferencia de la gimnasia artistica donde los errores son objetivamente medibles, el breaking tiene una dimension estetica y cultural que hace que la evaluacion siempre contenga un componente subjetivo significativo. Los mejores jueces del mundo — figuras como Roxrite, Lilou, Ken Swift o Junior — llevan decadas de practica en la cultura, y sus decisiones reflejan una comprension profunda de lo que el breaking es y puede ser, no solo de lo que tecnicamente se ejecuto correctamente.'
      },
      {
        type: 'text',
        content:
          'El gran debate en el judging contemporaneo es la tension entre autenticidad cultural y estandarizacion para el espectaculo. La llegada del breaking a los Juegos Olimpicos forzó a la WDSF a desarrollar un sistema de judging mas estructurado y explicable — el sistema Trivium — que pueda ser comprendido por audiencias sin formacion en breaking. Muchos miembros veteranos de la comunidad critican este proceso de codificacion, argumentando que la estandarizacion necesariamente reduce la riqueza y ambiguedad que hacen al breaking culturalmente significativo.'
      },
      {
        type: 'comparison',
        content: 'Criterios de evaluacion en competencias profesionales',
        tableData: {
          header: ['Criterio', 'Peso aproximado', 'Que se evalua', 'Errores comunes'],
          rows: [
            ['Fundamentos', '25%', 'Dominio de toprock, footwork, freezes y power moves con limpieza y control', 'Descuidar el toprock. Footwork demasiado simple. Freezes inestables.'],
            ['Originalidad', '25%', 'Movimientos unicos, creatividad en combinaciones, respuestas espontaneas al oponente', 'Copiar moves famosos. Hacer siempre la misma secuencia. Sin riesgo.'],
            ['Dinamica', '20%', 'Variedad de niveles espaciales, velocidades, energia y transiciones entre fundamentos', 'Solo power moves. Solo footwork. Sin cambios de ritmo.'],
            ['Musicalidad', '15%', 'Conexion con la musica, interpretacion de breaks, sincronizacion con acentos', 'Ignorar el break. Bailar igual sin importar la cancion.'],
            ['Ejecucion', '15%', 'Limpieza tecnica, control, precision, ausencia de errores involuntarios', 'Caidas. Freezes colapsados. Transiciones cortadas.']
          ]
        }
      },
      { type: 'heading', content: 'Battle IQ: La Estrategia de la Batalla' },
      {
        type: 'text',
        content:
          'Mas alla de la tecnica individual, un King entiende la dimension estrategica de la batalla. El battle IQ es la capacidad de leer la situacion en tiempo real — el oponente, el publico, la musica del DJ, la energia del espacio — y tomar decisiones tacticamente correctas en fracciones de segundo. Los grandes "batalledores" de la historia — Lilou, Hong 10, Lil G, Roxrite — son tan formidables no solo porque tienen vocabulario extraordinario sino porque saben exactamente cuando usarlo, como y por que.'
      },
      {
        type: 'text',
        content:
          'La respuesta directa — contestar literalmente a lo que acaba de hacer el oponente — es una de las herramientas mas poderosas en el battle IQ. Si tu oponente hace un windmill, y tu contestas con un headspin, eso no es respuesta directa — es simplemente hacer tu propio power move. Pero si tu oponente hace un windmill y tu contestas con un windmill igual pero con tres veces mas rotaciones, o con una variacion del windmill que hace parecer el suyo basico, eso es respuesta directa. La audiencia lo entiende instantaneamente y reacciona con intensidad.'
      },
      {
        type: 'list',
        content: 'Elementos del Battle IQ:',
        items: [
          'Respuesta directa: Tomar el movimiento del oponente y superarlo, contradecirlo o reinterpretarlo. El gesto de dialogo mas poderoso.',
          'Gestion de energia: No usar todo el vocabulario en la primera ronda. Guardar elementos sorpresa para los momentos de mayor tension.',
          'Lectura del publico: El publico da feedback sonoro en tiempo real. Aprende a leer su energia y alimentarla cuando esta alta.',
          'Control emocional: No dejarse provocar por gestos del oponente o decisiones de los jueces. La compostura bajo presion es en si misma un mensaje.',
          'Timing de la musica: Iniciar o terminar movimientos criticos en los momentos musicales de mayor impacto (drops, breaks, cortes).',
          'Uso del espacio: Moverse en el cypher con intencion. Acercarse al oponente para presionar, alejarse para dar perspectiva.',
          'Narrativa del set: Cada turno debe tener inicio, desarrollo y cierre. No es una coleccion de tricks — es una historia.'
        ]
      },
      {
        type: 'text',
        content:
          'El "sesgo de recencia" es un fenomeno psicologico que tiene implicaciones tacticas concretas en las batallas: el cerebro humano recuerda mejor la ultima informacion recibida. Esto significa que el ultimo turno de una batalla — especialmente si vas segundo — tiene un peso desproporcionado en la memoria del juez. El breaker que actua segundo en el turno final tiene una ventaja tactica documentada. Los mejores batalledores conocen este principio y estructuran sus sets para que el momento de mayor impacto este siempre al final.'
      },
      {
        type: 'quote',
        content:
          '"No estoy batallando contra el otro b-boy. Estoy contandole una historia al juez y al publico. El otro b-boy es el contexto que hace mi historia mas interesante." - Lilou, multiple campeon de Red Bull BC One'
      },
      {
        type: 'exercise',
        content:
          'ANALISIS DE BATALLA: Busca en YouTube la final de Red Bull BC One de cualquier anno entre 2010 y 2020. Mira la batalla tres veces: primera vez, solo observa sin analizar. Segunda vez, identifica todos los momentos de respuesta directa. Tercera vez, analiza la gestion de energia — como varia la intensidad a traves de los rounds. Escribe 10 observaciones sobre el battle IQ de cada finalista.'
      },
      {
        type: 'tip',
        content:
          'Para desarrollar tu Battle IQ rapidamente: exponte a cyphers en vivo con frecuencia maxima. Cada cypher es una micro-batalla informal donde puedes practicar la lectura del espacio, la respuesta a otros b-boys y la musicalidad en vivo. Las cyphers desarrollan el Battle IQ de forma que ninguna sesion de entrenamiento en solitario puede replicar.'
      }
    ],
    resources: [
      { type: 'video', title: 'How Breaking is Judged - Scoring Criteria Explained', url: 'https://www.youtube.com/watch?v=Zvu0hNK7zwM', description: 'Criterios de evaluación: técnica, musicalidad, creatividad y batalla' },
      {
        type: 'document',
        title: 'Red Bull BC One Judging',
        url: 'https://www.redbull.com/int-en/judges-criteria-breaking-competitions',
        description: 'Criterios oficiales de evaluacion en competencias de elite'
      }
    ]
  },

  // ==================== LECCIONES AVANZADAS (del Manual Clinico de Alto Rendimiento) ====================
  {
    id: 'breaking-biomec-lesiones',
    title: 'Epidemiologia y Prevencion de Lesiones',
    description:
      'Estudio clinico de las zonas de lesion mas comunes en breaking y protocolos de prevencion basados en evidencia cientifica.',
    duration: '45 min',
    xpReward: 75,
    level: 'Writer',
    category: 'practica',
    prerequisites: ['breaking-power-basicos'],
    estimatedPracticeTime: 'Aplicacion diaria permanente',
    content: [
      { type: 'heading', content: 'El Breaking: Perfil de Riesgo Atletico' },
      { type: 'diagram', content: 'Ejercicios de muñecas para bboys: prevención de lesiones', imageUrl: 'https://img.youtube.com/vi/IDrhj5EyueY/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Ejercicios de muñecas para bboys: prevención de lesiones',
        videoId: 'IDrhj5EyueY'
      },
      {
        type: 'text',
        content:
          'Los estudios epidemiologicos revelan que el 71% de las lesiones en Breaking ocurren durante el entrenamiento, no en competicion. Las medidas preventivas genericas (calentamiento aerobico, rodilleras) NO demuestran eficacia estadistica significativa. La prevencion requiere reingenieria biomecanica activa: modificar la manera en que se ejecutan los movimientos, no solo anadir protecciones pasivas sobre mecanicas defectuosas.'
      },
      {
        type: 'text',
        content:
          'El breaking somete al cuerpo a estresores biomecanicos que no tienen paralelo en otros deportes. El headspin genera fuerzas compresivas en la columna cervical que los estudios situan entre 2 y 5 veces el peso corporal. Los flares producen momentos de fuerza en el hombro similares a los del lanzamiento de jabalina. Los power freezes en una sola mano aplican cargas sobre la muneca comparables a las de un gimnasta en la barra. Ningun otro contexto deportivo combina estas demandas articulares en el mismo atleta durante la misma sesion de entrenamiento.'
      },
      {
        type: 'text',
        content:
          'La prevencion efectiva empieza con comprension anatomica: saber cuales son las estructuras que se lesionan, por que mecanismo, y en que momento del movimiento ocurre el dano. Un b-boy que entiende que la lesion de muneca en el airfreeze ocurre en la fase de carga excentrica — cuando el peso cae sobre la muneca extendida — puede modificar su tecnica para reducir ese momento de estres, previniendo la lesion sin sacrificar el movimiento.'
      },
      {
        type: 'comparison',
        content: 'Zonas de lesion mas frecuentes en B-Boys/B-Girls',
        tableData: {
          header: ['Zona corporal', 'Prevalencia', 'Mecanismo de lesion', 'Lesiones tipicas'],
          rows: [
            [
              'Rodilla',
              '68.3%',
              'Fuerzas de cizallamiento en giros, impacto en caidas desde Power Moves',
              'Lesion meniscal, tendinitis rotuliana, sindrome de banda IT'
            ],
            [
              'Hombro',
              '60.8%',
              'Inversion funcional de cadena cinematica, cargas axiales en Flares y Freezes',
              'Tendinitis manguito rotador, lesion SLAP, pinzamiento subacromial'
            ],
            [
              'Muneca y Mano',
              '57.7%',
              'Hiperextension forzada, soporte del peso corporal en posiciones invertidas',
              'Impactacion dorsal, tendinitis De Quervain, esguinces carpianos'
            ],
            [
              'Cuello y Cervical',
              '48.5%',
              'Carga axial compresiva en Headspins, posiciones invertidas asimetricas',
              'Espasmos paravertebrales, radiculopatias, riesgo subluxacion atlantoaxoidea'
            ]
          ]
        }
      },
      { type: 'heading', content: 'Prevencion: La Regla de la Bilateralidad' },
      {
        type: 'text',
        content:
          'El Breaking genera lateralizacion patologica: siempre giras en una direccion, siempre apoyas con el mismo brazo. Esto crea asimetrias musculoesqueleticas cronicas que predisponen a lesiones. El tensor de la fascia lata se acorta en el lado dominante de los flares. El manguito rotador del hombro de apoyo se sobrecargas en los windmills. Los extensores del cuello desarrollan mas fuerza en un lado que en el otro por los headspins siempre en la misma direccion.'
      },
      {
        type: 'formula',
        content: 'Regla clinica de bilateralidad',
        formula:
          'Si ejecutas 10 rotaciones de Flare en tu lado dominante pero fallas a las 3 en el no dominante → el volumen total de entrenamiento debe limitarse a 3 repeticiones hasta igualar. El lado debil SIEMPRE dicta el ritmo del entrenamiento. Esta regla es no negociable para prevencion de lesiones cronicas.'
      },
      {
        type: 'text',
        content:
          'La asimetria cervical por headspins es especialmente preocupante. El headspin siempre en la misma direccion genera un patron de contraccion asimetrica de los musculares esternocleidomastoideo y escalenos que puede derivar en desequilibrios posturales permanentes. La solucion no es eliminar el headspin — es entrenar complementariamente el lado no dominante, aunque sea con menor velocidad y menos rotaciones. Grandes especialistas en headspins como Niek (Paises Bajos) incorporan trabajo bilateral especifico en su protocolo de prevencion.'
      },
      { type: 'heading', content: 'Explosive Planks: El Ejercicio Mandatorio' },
      {
        type: 'text',
        content:
          'Las planchas explosivas fortalecen los estabilizadores del hombro (manguito rotador, serrato anterior, romboides) activando el ciclo de estiramiento-acortamiento. Son obligatorias para ganar la potencia necesaria en Swipes y rotaciones aereas. La diferencia entre una plancha explosiva y una flexion normal es la fase de vuelo: las manos salen del suelo completamente, lo que requiere generar suficiente fuerza explosiva para levantar el peso corporal desde los brazos — exactamente la demanda del swipe y el flare.'
      },
      {
        type: 'practice_routine',
        content: 'Protocolo de Explosive Planks y prevencion',
        routineItems: [
          {
            step: 'Diario (AM) - 3 x 10 Explosive Planks',
            duration: '15 min',
            notes:
              'Impulso desde el suelo con fase de vuelo. Prescripcion clinica mandatoria. Sin negociacion.'
          },
          {
            step: 'Diario (PM) - Correccion bilateral',
            duration: '20 min',
            notes:
              'Practica tu elemento tecnico mas fuerte en el lado NO dominante exclusivamente.'
          },
          {
            step: 'Miercoles - Movilidad PRI',
            duration: '30 min',
            notes:
              '90/90 Hip Shift, retraccion cervical resistida, estabilizacion de cintura escapular.'
          },
          {
            step: 'Post-entreno - Isometrico de muneca',
            duration: '10 min',
            notes:
              'Sostenimientos en agarre falso (false grip) de 10 segundos para adaptar fascias.'
          }
        ]
      },
      {
        type: 'warning',
        content:
          'Si practicas Headspins: PROHIBIDO el contacto cefalico con el suelo durante el entrenamiento de Windmill. Los casos de subluxacion atlantoaxoidea (C1/C2) documentados en literatura neurologica ocurrieron exactamente asi: b-boys practicando windmills con contacto de cabeza al suelo en lugar de usar correctamente los hombros como punto de apoyo primario.'
      },
      {
        type: 'exercise',
        content:
          'TAREA SEMANAL: Grabate ejecutando tu Power Move principal en AMBOS sentidos (horario y antihorario). Cuenta las repeticiones hasta el fallo tecnico. Si hay diferencia de mas del 30% entre lados, prioriza el lado debil esa semana. Lleva un registro semanal de esta metrica — es el indicador mas preciso de tu riesgo de lesion asimetrica.'
      }
    ],
    resources: [
      { type: 'video', title: 'B-Boy Injury Prevention - Biomechanics of Breaking', url: 'https://www.youtube.com/watch?v=IDrhj5EyueY', description: 'Prevención de lesiones y biomecánica aplicada al breaking' },
      {
        type: 'document',
        title: 'WDSF Breaking Education Programme',
        url: 'https://www.worlddancesport.org/breaking',
        description: 'Programa oficial de educacion atletica de la federacion mundial'
      }
    ]
  },

  {
    id: 'breaking-fisiologia',
    title: 'Fisiologia del Breaking: Lactato, VO2 y Metabolismo',
    description:
      'Comprende las demandas fisiologicas del Breaking de elite: por que alcanzas el 90% de FCmax y como entrenar el sistema de lactato.',
    duration: '50 min',
    xpReward: 100,
    level: 'King',
    category: 'practica',
    prerequisites: ['breaking-biomec-lesiones'],
    estimatedPracticeTime: 'Estructura continua de entrenamiento',
    content: [
      { type: 'heading', content: 'Breaking: Deporte de Intervalos de Intensidad Suprema' },
      { type: 'diagram', content: 'VO2 Max y umbral de lactato: fisiología del entrenamiento de alta intensidad', imageUrl: 'https://img.youtube.com/vi/5eDEDQv5glc/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'VO2 Max, Umbral de Lactato y Zonas de Entrenamiento',
        videoId: '5eDEDQv5glc'
      },
      {
        type: 'text',
        content:
          'Los datos ergometricos situan al Breaking competitivo de elite en una categoria propia. Los B-Boys operan entre el 88-95% de su frecuencia cardiaca maxima, promediando 179-188 ppm durante las batallas. El lactato en sangre post-competicion alcanza 12.9-13.3 mmol/L — un nivel de acidosis metabolica extrema comparable al de los sprinters de 400 metros, los boxeadores o los fondistas de medio fondo en maxima intensidad.'
      },
      {
        type: 'text',
        content:
          'Esta informacion tiene implicaciones directas para como debes entrenar. Si en competicion vas a operar al 90%+ de tu FCmax durante rounds de 30-40 segundos con descansos de 20-30 segundos, tu entrenamiento debe incluir sesiones que repliquen exactamente esas condiciones metabolicas. Un breaker que entrena solo tecnica — ejecutando movimientos a baja intensidad con descansos generosos — llegara a la batalla en condiciones fisiologicas completamente diferentes a las que ha entrenado. El resultado: colapso tecnico bajo fatiga real.'
      },
      {
        type: 'text',
        content:
          'Los primeros segundos del round (Drops, inicio de Power Moves) agotan ATP y fosfocreatina via alactica. Conforme el round avanza con Footwork y rotaciones, la glucolisis anaerobica toma el control, acumulando lactato. La acidosis inhibe enzimas y causa fatiga periferica aguda — por eso pierdes altura en los Windmills tardios de una batalla larga. El breaker que ha entrenado especificamente para la tolerancia al lactato puede mantener la calidad tecnica durante mas rounds que uno que solo ha entrenado fuerza y tecnica.'
      },
      {
        type: 'comparison',
        content: 'Perfil fisiologico: Breaking vs. otras disciplinas',
        tableData: {
          header: ['Variable', 'Breaking elite', 'Danza contemporanea', 'Futbol (sprints)'],
          rows: [
            ['FCmax promedio', '179-188 ppm', '~155-165 ppm', '170-180 ppm'],
            ['Lactato sangre post', '12.9-13.3 mmol/L', '~4-6 mmol/L', '~8-10 mmol/L'],
            ['Sistema energetico dominante', 'Anaerobico alactico + lactico', 'Aerobico', 'Mixto'],
            ['Duracion de round', '30-40 seg', '3-5 min', 'Variable']
          ]
        }
      },
      {
        type: 'glossary',
        content: 'Vocabulario fisiologico esencial',
        glossaryTerms: [
          {
            term: 'PCr (Fosfocreatina)',
            definition:
              'Molecula que dona fosfato para resintetizar ATP en contracciones explosivas. Se agota en 8-15 segundos. Por eso los Drops tienen que ser INMEDIATOS — al inicio del round, cuando PCr esta al maximo.'
          },
          {
            term: 'Lactato',
            definition:
              'Subproducto de la glucolisis anaerobica. A 13 mmol/L, inhibe las enzimas musculares y causa la sensacion de "piernas de plomo". El entrenamiento de tolerancia al lactato retrasa este umbral.'
          },
          {
            term: 'VO2peak',
            definition:
              'Capacidad maxima de absorcion de oxigeno. Los B-Boys de elite tienen VO2 superior a bailarines de ballet porque el sistema aerobico recupera PCr entre rounds, permitiendo mas explosividad en el siguiente turno.'
          },
          {
            term: 'HIIT',
            definition:
              'High Intensity Interval Training. El metodo que mejor replica las demandas metabolicas de una batalla: alta intensidad en intervalos cortos con descansos breves. Fundamental en la periodizacion del breaker de competicion.'
          }
        ]
      },
      {
        type: 'comparison',
        content: 'Suplementacion ergogenica basada en evidencia (ISSN)',
        tableData: {
          header: ['Suplemento', 'Mecanismo', 'Dosis clinica', 'Beneficio para Breaking'],
          rows: [
            [
              'Beta-Alanina',
              'Aumenta carnosina muscular (tampon H+)',
              '3.2-6.4g/dia, fraccionados, 4-8 semanas de carga',
              'Tolera acidosis de rounds consecutivos, retrasa falla en Windmills tardios'
            ],
            [
              'Creatina Monohidrato',
              'Expande reservas de PCr intracelular',
              '20g/dia x7 dias carga, luego 3-5g mantenimiento post-entreno',
              'Mejora potencia explosiva en Drops y Freezes, recuperacion entre rounds'
            ],
            [
              'Cafeina',
              'Antagonista adenosina, libera catecolaminas',
              '3-6 mg/kg, 60-90 min pre-entrenamiento',
              'Reduce percepcion del esfuerzo, mejora sincronizacion neuromotora bajo presion'
            ]
          ]
        }
      },
      {
        type: 'exercise',
        content:
          'EJERCICIO DE AUTOEVALUACION: Haz 5 rounds de 40 segundos con descanso de 20 segundos entre cada uno. Usa un pulsometro si tienes. Preguntas clave: llegas al 88%+ de FCmax? Pierdes altura en Power Moves en el round 4-5? Tu footwork pierde densidad en los ultimos rounds? Las respuestas revelan exactamente en que sistema energetico eres mas deficiente.'
      },
      {
        type: 'tip',
        content:
          'La suplementacion de creatina es especialmente relevante para breakers porque aumenta las reservas de fosfocreatina — la fuente de energia para los primeros 8-15 segundos de esfuerzo maximo. Esto se traduce directamente en drops mas explosivos, freezes mas potentes y mejora de la recuperacion entre rounds. Consulta con un medico deportivo antes de iniciar cualquier protocolo de suplementacion.'
      }
    ],
    resources: [
      { type: 'video', title: 'Reality Check: VO2 Max, Lactate Threshold and New Training Zones', url: 'https://www.youtube.com/watch?v=5eDEDQv5glc', description: 'Explicación de VO2 max y umbral de lactato aplicable al entrenamiento de alta intensidad del breaking' },
      {
        type: 'document',
        title: 'Investigacion: Common Affected Body Regions in Breakdancers',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12922136/',
        description: 'Estudio cientifico de referencia en PubMed con datos epidemiologicos'
      }
    ]
  },

  {
    id: 'breaking-trivium',
    title: 'Sistema Trivium: Juzgamiento Olimpico',
    description:
      'Comprende el sistema oficial de juzgamiento WDSF Trivium: Cuerpo, Mente y Alma — y como optimizar cada dominio para competir.',
    duration: '40 min',
    xpReward: 75,
    level: 'King',
    category: 'practica',
    prerequisites: ['breaking-fisiologia'],
    estimatedPracticeTime: 'Evalua tu actuacion despues de cada sesion',
    content: [
      { type: 'heading', content: 'El Trivium: Tres Dominios, Cinco Criterios' },
      { type: 'diagram', content: 'Lección 5: Preparación física bboy - Etapa 1', imageUrl: 'https://img.youtube.com/vi/Se-Q_beWWyQ/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Lección 5: Preparación física bboy - Etapa 1',
        videoId: 'Se-Q_beWWyQ'
      },
      {
        type: 'text',
        content:
          'El sistema Trivium de la WDSF (adoptado para los Juegos Olimpicos Paris 2024) divide la evaluacion en tres dominios: Cuerpo (calidad fisica), Mente (calidad artistica) y Alma (calidad interpretativa). Este sistema busca capturar la multidimensionalidad del breaking en un marco evaluativo que pueda ser aplicado consistentemente por jueces de diferentes culturas y formaciones. Es imperfecto — ningun sistema de puntuacion puede capturar completamente un arte vivo — pero comprender sus logicas te permite optimizar deliberadamente cada dimension de tu actuacion.'
      },
      {
        type: 'text',
        content:
          'La creacion del Trivium represento un proceso de negociacion complejo entre la comunidad breaking global y la WDSF. Los veteranos de la cultura insistieron en incluir criterios de autenticidad y musicalidad que no pueden reducirse a metricas tecnicas objetivas. El resultado es un sistema hibrido que intenta balancear la objetividad evaluable con la subjetividad cultural. Entender las tensiones que lo produjeron te ayuda a interpretar sus criterios con mayor profundidad.'
      },
      {
        type: 'comparison',
        content: 'Estructura del sistema Trivium WDSF',
        tableData: {
          header: ['Dominio', 'Criterio', 'Peso', 'Que evaluan'],
          rows: [
            [
              'CUERPO',
              'Tecnica',
              '20%',
              'Atletismo puro, control biomecanico, gestion de fuerzas inerciales. Penaliza caidas involuntarias.'
            ],
            [
              'CUERPO',
              'Variedad de Vocabulario',
              '20%',
              'Diversidad en los cuatro pilares (Toprock, Footwork, Power, Freeze). Penaliza repetitividad motriz.'
            ],
            [
              'MENTE',
              'Originalidad',
              '20%',
              'Evolucion vanguardista del fundamento. Respuestas cineticas espontaneas al oponente.'
            ],
            [
              'MENTE',
              'Personalidad',
              '20%',
              'Presencia escenica arrolladora. Caracter distintivo. Sello propio irrepetible.'
            ],
            [
              'ALMA',
              'Ejecucion (Flow)',
              '10%',
              'Construccion arquitectonica del round con narrativa coherente y autenticidad irrefutable.'
            ],
            [
              'ALMA',
              'Musicalidad',
              '10%',
              'Simbiosis entre movimiento somatico y texturas/ritmos/acentuaciones del DJ. Sin musicalidad, ninguna proeza tiene validez.'
            ]
          ]
        }
      },
      { type: 'heading', content: 'Psicologia de Batalla: IZOF y Reencuadre Cognitivo' },
      {
        type: 'text',
        content:
          'La Zona Individual de Funcionamiento Optimo (IZOF) postula que cada B-Boy necesita un nivel especifico de activacion biologica para rendir a su maximo. Demasiada activacion (ansiedad extrema) bloquea el rendimiento. Poca activacion (apatia) tampoco permite el maximo. Tu IZOF es personal — algunas personas necesitan estar muy activadas, otras prefieren un estado mas tranquilo. El trabajo psicologico consiste en identificar tu IZOF y aprender a alcanzarlo deliberadamente antes de competir.'
      },
      {
        type: 'text',
        content:
          'Las batallas inducen descargas masivas de catecolaminas (adrenalina y noradrenalina) que producen palpitaciones, temblores en las manos, vision de tunel y aceleracion del pensamiento. Estos sintomas son interpretados normalmente como "nervios" o "miedo", lo que genera un ciclo de ansiedad sobre la ansiedad. El reencuadre cognitivo interrumpe ese ciclo reinterpretando los mismos sintomas como senales de preparacion biologica optima. El cuerpo no distingue entre adrenalina de miedo y adrenalina de emocion positiva — la diferencia es la etiqueta cognitiva que le pones.'
      },
      {
        type: 'tip',
        content:
          'El "reencuadre cognitivo" transforma el miedo: reinterpreta los sintomas de ansiedad como indicadores de que tu organismo esta neurologicamente ACTIVADO y listo para batallar. No estas nervioso — estas activado. El corazon acelerado es mas sangre oxigenada a los musculos. Los temblores son activacion motriz. Las manos frias son vasoconstriccion periferica que concentra la sangre en el nucleo.'
      },
      {
        type: 'glossary',
        content: 'Estrategias psicologicas de batalla',
        glossaryTerms: [
          {
            term: 'Reencuadre cognitivo',
            definition:
              'Reinterpretar las senales somaticas de ansiedad como activacion positiva. Las palpitaciones son energia, no miedo. Tecnica respaldada por investigacion en psicologia del deporte.'
          },
          {
            term: 'Anclaje sensorial',
            definition:
              'Focalizar la atencion en el ritmo diafragmatico o la friccion tactil manos-suelo para interrumpir espirales de pensamientos rumiantes. Tecnica de mindfulness aplicada al battle.'
          },
          {
            term: 'Sobrecarga y recuperacion',
            definition:
              'Oscilar entre esfuerzo maximo (tu turno) y desconexion deliberada (turno del rival) para preservar resiliencia mental en torneos largos que pueden durar 6-8 horas.'
          },
          {
            term: 'Sesgo de recencia',
            definition:
              'El cerebro retiene mejor la ultima informacion percibida. El que actua segundo tiene ventaja tactica — su actuacion es lo ultimo que el juez recuerda al tomar la decision.'
          }
        ]
      },
      {
        type: 'comparison',
        content: 'Analisis tactico: que funciona en las fases finales de torneos',
        tableData: {
          header: ['Fase del torneo', 'Observacion cientifica', 'Ajuste tactico'],
          rows: [
            [
              'Rounds iniciales',
              'Reservas energeticas maximas',
              'Mostrar vocabulario mas tecnico y complejo. Establecer tu estilo desde el inicio.'
            ],
            [
              'Rounds intermedios',
              'Lactato se acumula. Potencia decae.',
              'Transicionar a Footwork denso. Alto impacto visual con menor gasto energetico.'
            ],
            [
              'Ronda final (segundo turno)',
              'Sesgo de recencia activo.',
              'Guardar un elemento sorpresa. Terminar con el momento mas potente de la actuacion.'
            ]
          ]
        }
      },
      {
        type: 'exercise',
        content:
          'TAREA: Graba un round completo de 40 segundos. Autoevalualo con la tabla del Trivium. Asigna una nota de 1-10 a cada criterio. Suma los puntos ponderados. Cual es tu punto mas debil? Disena 2 semanas de entrenamiento especifico orientado a mejorar ese criterio y solo ese criterio.'
      }
    ],
    resources: [
      { type: 'video', title: 'Breaking at the 2024 Olympics - Judging System Explained', url: 'https://www.youtube.com/watch?v=Se-Q_beWWyQ', description: 'El sistema de evaluación Trivium del breaking olímpico en París 2024' },
      {
        type: 'document',
        title: 'WDSF Breaking Rules Manual',
        url: 'https://circle-terrier-kpr6.squarespace.com/s/WDSF-Rules-and-regulations-Manual-for-Breaking-BRRM.pdf',
        description: 'Reglamento oficial olimpico completo con criterios del Trivium'
      }
    ]
  },

  {
    id: 'breaking-periodizacion',
    title: 'Periodizacion Cientifica para B-Boys',
    description:
      'Abandona el entrenamiento aleatorio. Estructura macrociclos, mesociclos y microciclos como atleta olimpico de elite.',
    duration: '45 min',
    xpReward: 100,
    level: 'Legend',
    category: 'practica',
    prerequisites: ['breaking-trivium'],
    estimatedPracticeTime: 'Plan anual completo',
    content: [
      { type: 'heading', content: 'Por Que la Periodizacion Cientifica' },
      { type: 'diagram', content: 'Periodización del entrenamiento deportivo: planificación para bboys', imageUrl: 'https://img.youtube.com/vi/8j3UAwvRGYs/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Periodización del entrenamiento deportivo: planificación para bboys',
        videoId: '8j3UAwvRGYs'
      },
      {
        type: 'text',
        content:
          'La periodizacion permite orquestar adaptaciones fisiologicas manipulando volumen, intensidad y frecuencia del estres fisico a traves del tiempo. Sin ella, el cuerpo se adapta al estimulo constante y el progreso se estanca — el fenomeno conocido como plateau. O peor: el sobreentrenamiento acumula fatiga cronica que deteriora la tecnica, eleva el riesgo de lesion y produce estancamiento psicologico. La mayoria de los breakers que entrenan durante anos sin periodizacion no mejoran despues de cierto punto — simplemente mantienen lo que tienen con alto costo fisico.'
      },
      {
        type: 'text',
        content:
          'El breaking olimpico ha importado los principios de periodizacion de la gimnasia artistica y las artes marciales — disciplinas con una tradicion de planificacion atletica mucho mas madura. El b-boy Phil Wizard, campeon olimpico de Paris 2024, trabaja con un equipo que incluye un preparador fisico, un fisioterapeuta y un psicologo deportivo, aplicando periodizacion ondulante con 4 macrociclos anuales ajustados al calendario de competiciones. Este nivel de profesionalizacion es el nuevo estandar en el breaking de elite.'
      },
      {
        type: 'comparison',
        content: 'Periodizacion lineal vs. ondulante para Breaking',
        tableData: {
          header: ['Aspecto', 'Periodizacion lineal', 'Periodizacion ondulante (recomendada)'],
          rows: [
            ['Estructura', 'Progresion constante mes a mes', 'Fluctuacion semanal de intensidades y volumenes'],
            ['Ventaja', 'Simple, facil de seguir', 'Desarrolla fuerza, potencia y resistencia simultaneamente'],
            ['Limitacion', 'Estancamiento neural con competiciones frecuentes', 'Requiere planificacion mas detallada'],
            ['Ideal para', 'Principiantes e intermedios', 'B-Boys que compiten regularmente a lo largo del anno']
          ]
        }
      },
      {
        type: 'glossary',
        content: 'Las tres etapas del anno atletico',
        glossaryTerms: [
          {
            term: 'Pretemporada (3-4 meses)',
            definition:
              'Enfasis en acondicionamiento fisico base: fuerza maxima, hipertrofia preventiva, correccion de asimetrias. Menos practica tecnica. Este periodo es donde se construye la base que sostiene todo el resto del anno.'
          },
          {
            term: 'Temporada competitiva (5-6 meses)',
            definition:
              'Tecnica + competicion. Reducir volumen de fuerza, aumentar trabajo especifico. Semanas de descarga antes de eventos clave. El volumen total baja pero la intensidad relativa aumenta.'
          },
          {
            term: 'Transicion (4-6 semanas)',
            definition:
              'Descanso activo. Reduccion del 50-70% del volumen. Actividades recreativas. Recuperacion neural y muscular profunda. Sin este periodo, el cuerpo no puede supracompensar y el progreso se estanca.'
          }
        ]
      },
      {
        type: 'practice_routine',
        content: 'Microciclo competitivo optimizado (7 dias)',
        routineItems: [
          {
            step: 'Lunes - Tecnica volumen alto + Core',
            duration: '2 horas',
            notes:
              'Consolidacion de Toprock y refinamiento de Footwork (6-Step). Fuerza estructural del core. Alta repeticion, baja intensidad fisica.'
          },
          {
            step: 'Martes - Potencia maxima neural',
            duration: '90 min',
            notes:
              'Pliometria avanzada de tren superior + Power Moves complejos a intensidad maxima, volumen reducido (calidad sobre cantidad).'
          },
          {
            step: 'Miercoles - Profilaxis PRI + Freezes',
            duration: '60 min',
            notes:
              'Movilidad asimetrica, correccion escapular, Freezes isometricos progresivos. 3x10 Explosive Planks. El dia de mantenimiento preventivo.'
          },
          {
            step: 'Jueves - Recuperacion activa',
            duration: '45 min',
            notes:
              'Circulacion de bajo impacto. Descanso articular. Revision mental de batallas grabadas. Visualizacion de elementos a mejorar.'
          },
          {
            step: 'Viernes - HIIT de batalla (simulacion)',
            duration: '90 min',
            notes:
              'Rounds repetidos con intervalos minimos. Inducir lactato. Acondicionar resiliencia metabolica. El dia mas dificil de la semana.'
          },
          {
            step: 'Sabado - Hipertrofia preventiva',
            duration: '60 min',
            notes:
              'Manguito rotador, flexo-extensores de muneca, flexores cervicales profundos. Trabajo de prevencion especifico para las zonas mas lesionadas.'
          },
          {
            step: 'Domingo - Descanso absoluto',
            duration: 'Todo el dia',
            notes:
              'OBLIGATORIO. Sin entrenamiento. Regeneracion sistemica de tejidos y recuperacion neural. La supracompensacion ocurre en el descanso, no en el entrenamiento.'
          }
        ]
      },
      {
        type: 'warning',
        content:
          'Los atletas de breaking mas lesionados son los que entrenan 7 dias a la semana sin periodizacion. El descanso NO es perder tiempo — es el estimulo que activa la supracompensacion y produce la mejora real. Un b-boy que descansa bien progresa mas rapido que uno que sobreentrenar sin estructura.'
      },
      {
        type: 'quote',
        content:
          '"El entrenamiento sin periodizacion es simplemente gasto de energia sin direccion. Para llegar a ser el mejor, tienes que entrenar como el mejor — y los mejores no entrenan aleatoriamente." - Menno, campeon de Red Bull BC One'
      },
      {
        type: 'exercise',
        content:
          'PROYECTO: Disena tu macrociclo anual completo. Identifica las 3 competiciones mas importantes del anno. Trabaja hacia atras disenando semanas de pico (alta intensidad), semanas de descarga (reduccion del 40% del volumen) y mesociclos de preparacion de 4-6 semanas cada uno. Comparte el plan con tu crew y busca un companhero de accountability que revise tu adherencia semanal.'
      },
      {
        type: 'tip',
        content:
          'Herramienta gratuita de planificacion: usa Google Sheets o Notion para crear tu macrociclo. Columnas: semana, fase (pretemporada/temporada/transicion), volumen relativo (%), intensidad relativa (%), competicion proxima, notas de recuperacion. Revisar este plan semanalmente toma 5 minutos y puede prevenir meses de lesion o estancamiento.'
      }
    ],
    resources: [
      { type: 'video', title: 'Athletic Training Periodization for Dancers and B-Boys', url: 'https://www.youtube.com/watch?v=8j3UAwvRGYs', description: 'Periodización del entrenamiento atlético aplicada al breaking' },
      {
        type: 'document',
        title: 'WDSF Breaking Rules Manual',
        url: 'https://www.worlddancesport.org/breaking',
        description: 'Reglamento oficial completo de juzgamiento olimpico y marco atletico'
      }
    ]
  },

  // ==================== NIVEL KING (AVANZADO) - NUEVAS LECCIONES ====================
  {
    id: 'breaking-biomec-deportiva',
    title: 'Biomecánica Deportiva de Alto Rendimiento',
    description: 'Análisis ergométrico del breaking: fisiología de élite, lactato, VO2max y la curva Yerkes-Dodson aplicada al battle.',
    duration: '40 min',
    xpReward: 90,
    level: 'King',
    category: 'teoria',
    estimatedPracticeTime: '2 semanas',
    content: [
      { type: 'heading', content: 'El Breaking como Deporte de Intensidad Suprema' },
      { type: 'diagram', content: 'Biomecánica deportiva del Breaking - Análisis del movimiento técnico', imageUrl: 'https://img.youtube.com/vi/NssnQ3RhLr4/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Biomecánica Deportiva aplicada al Breaking y B-Boying',
        videoId: 'NssnQ3RhLr4'
      },
      {
        type: 'text',
        content:
          'El Breaking competitivo de alto rendimiento se clasifica metabólicamente como un deporte intermitente de intensidad suprema. Las pruebas ergométricas realizadas durante simulaciones de campeonatos demuestran un perfil cardiorrespiratorio que diverge categóricamente de otras expresiones de danza escénica. Los datos son inequívocos: la frecuencia cardíaca promedio durante las actuaciones alcanza entre 179 y 188 pulsaciones por minuto, operando de forma sostenida en rangos cercanos al 88-95% de la frecuencia cardíaca máxima individual. Esto sitúa al breaking en el mismo territorio fisiológico que el boxeo, el fútbol de élite y el rugby de alta intensidad.'
      },
      {
        type: 'text',
        content:
          'El Consumo Máximo de Oxígeno (VO2peak) de los b-boys de élite es significativamente superior al documentado en bailarines de danza contemporánea o ballet. Esta superioridad aeróbica no contradice el carácter anaeróbico del breaking; al contrario, un VO2max elevado acelera la resíntesis de fosfocreatina y la eliminación de lactato entre rounds, determinando cuánto tiempo puede un b-boy mantener la intensidad máxima en rondas sucesivas de un torneo eliminatorio.'
      },
      { type: 'heading', content: 'Demandas Energéticas por Tipo de Movimiento' },
      {
        type: 'comparison',
        content: 'Sistema energético predominante por fundamento',
        tableData: {
          header: ['Fundamento', 'Duración promedio (elite)', 'Sistema energético', 'Subproductos principales'],
          rows: [
            ['Toprock', '6-9 seg por intervención', 'Aeróbico + ATP-PCr', 'Bajo lactato. Fase de recuperación activa entre secuencias.'],
            ['Drops y transiciones', '1-2 seg', 'ATP-PCr (anaeróbico aláctico)', 'Agotamiento rápido de fosfocreatina.'],
            ['Footwork continuo', '10-25 seg', 'Glucólisis anaeróbica láctica', 'Lactato 12.9-13.3 mmol/L post-competición.'],
            ['Power moves', '5-15 seg explosivos', 'ATP-PCr + glucólisis láctica', 'Activaciones de tríceps >150% CVIM. Máxima demanda neural.'],
            ['Freezes isométricos', '1-3 seg estáticos', 'ATP-PCr', 'Co-contracción masiva. Fatiga neural localizada.']
          ]
        }
      },
      {
        type: 'text',
        content:
          'Los estudios hematológicos muestran que las concentraciones de lactato en sangre capilar post-competición alcanzan entre 12.9 y 13.3 mmol/L, valores comparables a los de sprinters de 400 metros o jugadores de rugby en fases de alta intensidad. Esta severa acidosis metabólica induce inhibición de las enzimas glucolíticas y fatiga periférica aguda, dificultando la precisión propioceptiva necesaria para aterrizar un freeze o congelar el cuerpo en posiciones invertidas.'
      },
      { type: 'heading', content: 'La Curva de Yerkes-Dodson Aplicada al Breaking' },
      {
        type: 'text',
        content:
          'La curva de Yerkes-Dodson describe la relación en forma de U invertida entre el nivel de activación (arousal) fisiológico-emocional y el rendimiento cognitivo-motor. Para tareas de alta complejidad técnica como los power moves o el footwork denso, el rendimiento óptimo ocurre en un nivel de activación moderado-alto, no en el máximo. Niveles de arousal extremos — la ansiedad paralizante de una final olímpica — degrada la precisión técnica incluso en atletas con años de práctica. Por eso los mejores b-boys desarrollan rutinas psicológicas de regulación del arousal antes de cada round.'
      },
      {
        type: 'text',
        content:
          'La teoría de la Zona Individual de Funcionamiento Óptimo (IZOF) refina este modelo: cada b-boy tiene un umbral específico de activación donde materializa su máximo rendimiento. Algunos performers necesitan alta intensidad emocional (ira competitiva, adrenalina extrema) para activar su mejor técnica. Otros rinden mejor desde un estado de calma controlada. Identificar tu IZOF y aprender a alcanzarlo sistemáticamente antes de batallas es una habilidad entrenable, no un talento innato.'
      },
      { type: 'heading', content: 'VO2max y Acondicionamiento Aeróbico-Anaeróbico' },
      {
        type: 'text',
        content:
          'El acondicionamiento cardiovascular para breaking debe atacar simultáneamente dos frentes: expandir la capacidad aeróbica máxima (VO2max) y desarrollar tolerancia al lactato. El VO2max elevado no solo mejora el rendimiento directo en el round — también actúa como motor de recuperación entre rounds, determinando la calidad del b-boy en rondas 4, 5 y 6 de un torneo. Los b-boys de élite que colapsan en semifinales suelen tener el mismo nivel técnico que los finalistas, pero una base aeróbica significativamente inferior.'
      },
      {
        type: 'list',
        content: 'Protocolos de acondicionamiento cardiovascular específicos para breaking:',
        items: [
          'HIIT de simulación de batalla: Rounds de 40 seg de máxima intensidad técnica + 30 seg descanso. Series de 6-8 rounds. Objetivo: inducir lactato y acondicionar mecanismos de aclaramiento metabólico.',
          'Cardio aeróbico de base: 2-3 sesiones/semana de 30-45 min a 65-75% FCmax. Construye la base que acelera recuperación entre rounds. Correr, ciclismo o natación funcionan.',
          'Umbral láctico progresivo: Sesiones de trabajo continuo a 80-85% FCmax durante 20-30 min. Desplaza hacia arriba el umbral donde el lactato empieza a acumularse.',
          'Test de campo para monitorizar VO2max: Yo-Yo Intermittent Recovery Test o Test de Cooper (12 min). Realizar mensualmente para trackear progreso cardiovascular.'
        ]
      },
      {
        type: 'tip',
        content:
          'Los b-boys de Paris 2024 como Victor Montalvo y Nicka reportaron sesiones de HIIT específico de breaking de 45-60 min como parte central de su preparación olímpica. La diferencia entre un b-boy amateur y uno de élite no es solo la técnica — es la capacidad de ejecutar esa técnica al 95% de calidad en el round 6 del día.'
      },
      {
        type: 'warning',
        content:
          'Error frecuente: confundir fatiga técnica con fatiga cardiovascular. Si tu footwork se degrada en los últimos 10 segundos del round pero tu respiración está bien, el problema es muscular local o neural. Si colapsa todo junto, el problema es cardiovascular. Diagnosticar correctamente la fuente de fatiga determina qué tipo de acondicionamiento priorizar.'
      },
      {
        type: 'exercise',
        content:
          'PROTOCOLO DE EVALUACIÓN: Realiza 4 rounds consecutivos de 40 seg de footwork continuo con 30 seg de descanso activo entre cada uno. Graba cada round. Compara la calidad técnica del round 1 vs round 4. La diferencia porcentual en calidad es tu "índice de fatiga técnica". Repite mensualmente para trackear mejora de resistencia específica.'
      }
    ],
    resources: [
      {
        type: 'video',
        title: 'Artist to Athlete | Red Bull BC One All Stars Training',
        url: 'https://www.youtube.com/watch?v=NssnQ3RhLr4',
        description: 'Entrenamiento atlético de los All Stars de Red Bull BC One: fisiología y metodología de élite'
      },
      {
        type: 'document',
        title: 'Injury, Training, Biomechanical and Physiological Profiles of Professional Breakdancers (PMC)',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10547081/',
        description: 'Estudio científico completo sobre fisiología y perfiles de entrenamiento en b-boys profesionales'
      }
    ]
  },

  {
    id: 'breaking-progresion-power',
    title: 'Progresión Segura de Power Moves',
    description: 'Windmill, Headspin y Flares: fundamentos biomecánicos, progresiones paso a paso, prerrequisitos y errores críticos.',
    duration: '45 min',
    xpReward: 95,
    level: 'King',
    category: 'tecnica',
    estimatedPracticeTime: '6 meses',
    content: [
      { type: 'heading', content: 'Por Qué la Progresión Importa Más que la Velocidad' },
      { type: 'diagram', content: 'Tutorial de Windmill y Headspin: power moves para bboys', imageUrl: 'https://img.youtube.com/vi/7txqimZB4Jo/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Tutorial de Windmill y Headspin: power moves para bboys',
        videoId: '7txqimZB4Jo'
      },
      {
        type: 'text',
        content:
          'Los power moves son el fundamento más copiado y más mal enseñado del breaking. Cada año, cientos de aspirantes lesionan su cuello, hombros y muñecas intentando windmills o headspins sin haber construido la base física necesaria. El problema no es la dificultad del movimiento — es saltarse la progresión. Este capítulo describe la ruta exacta, con prerrequisitos específicos, para desarrollar los tres power moves más importantes del breaking de forma segura y duradera.'
      },
      { type: 'heading', content: 'Windmill: El Power Move Paradigmático' },
      {
        type: 'text',
        content:
          'El windmill exige que el b-boy gire continuamente sobre la parte superior de la espalda y los hombros, manteniendo las piernas en abducción máxima (posición V). La electromiografía de este movimiento revela activaciones explosivas del tríceps superiores al 150% de la contracción voluntaria isométrica máxima, con co-contracción masiva de estabilizadores escapulares. La mecánica es deceptivamente simple en concepto: transferir momentum de un hombro al otro usando la inercia de las piernas abiertas. En la práctica, requiere fuerza, coordinación y timing neuronal que solo se construyen con progresión estructurada.'
      },
      {
        type: 'list',
        content: 'Progresión del windmill (cada etapa requiere fluidez antes de avanzar):',
        items: [
          'Etapa 1 — Shoulder roll: Rodar de un hombro al otro manteniendo piernas recogidas. Domina la transferencia de peso entre hombros. 2-4 semanas.',
          'Etapa 2 — Shoulder roll con piernas en V: Misma mecánica, añadir apertura de piernas. La abducción máxima aumenta el radio y la inercia. 2-4 semanas.',
          'Etapa 3 — Windmill estático con apoyo: Mantener la posición de transición entre hombros con asistencia de partner o contra una pared. Desarrollar conciencia corporal de la posición correcta.',
          'Etapa 4 — Windmill de 1-2 rotaciones: Primera ejecución sin apoyo. Enfocarse en no tocar el suelo con la cabeza y en la transferencia limpia entre hombros.',
          'Etapa 5 — Series de 5-10 rotaciones continuas: El objetivo estándar. Piernas en V constante, sin pausas ni pérdida de inercia. Este es el windmill funcional.',
          'Etapa 6 — Variaciones: Windmill con una pierna extendida y una recogida (cricket), variaciones de entrada y salida, combinaciones con otros power moves.'
        ]
      },
      {
        type: 'warning',
        content:
          'IMPERATIVO CLÍNICO: Nunca tocar el suelo con la cabeza durante el windmill. El cizallamiento cervical en esa posición puede causar subluxaciones atlantoaxoideas (C1/C2) o fracturas de la apófisis odontoides. Si sientes la cabeza rozando el suelo en alguna rotación, detén inmediatamente y revisa la técnica de transferencia entre hombros.'
      },
      { type: 'heading', content: 'Headspin: Conditioning Cervical y Técnica de Seguridad' },
      {
        type: 'text',
        content:
          'El headspin somete la columna cervical a cargas axiales compresivas repetidas. La carga axial sobre los discos C3-C7 durante un headspin sostenido es significativa, y la práctica sin preparación adecuada acumula microtrauma que puede derivar en radiculopatías o espondilolistesis prematura. La preparación del cuello no es opcional — es el prerrequisito absoluto antes de tocar el suelo con la cabeza de forma intencional.'
      },
      {
        type: 'list',
        content: 'Protocolo de conditioning cervical obligatorio (8 semanas mínimo antes del primer headspin):',
        items: [
          'Semanas 1-2: Retracción cervical resistida (chin tucks contra resistencia manual). 3 series × 15 reps diarias. Fortalece flexores profundos del cuello.',
          'Semanas 3-4: Isométricos cervicales en todas las direcciones (flexión, extensión, laterales). 10 segundos × 5 reps por dirección.',
          'Semanas 5-6: Headstand estático sobre colchoneta. Progresar de 10 seg a 60 seg sostenidos. Desarrolla la musculatura estabilizadora bajo carga real.',
          'Semanas 7-8: Headstand con pequeñas rotaciones manuales asistidas. Simular el patrón motor sin momentum completo.',
          'Solo después de estas 8 semanas: primer headspin con momentum controlado, sobre superficie apropiada con gorro o protector.'
        ]
      },
      { type: 'heading', content: 'Flares: Mecánica de Cadera y Progresión' },
      {
        type: 'text',
        content:
          'El flare, históricamente adaptado del salto Thomas de la gimnasia artística (caballo con arzones), consiste en balancear las piernas en un patrón cónico continuo entre los brazos, soportando alternativamente el peso corporal sobre cada extremidad superior. La cinemática exige reclutamiento intenso del iliopsoas y recto femoral para mantener la flexión-abducción continua de cadera, mientras el glúteo mayor y el bíceps femoral se activan potentemente en la fase de extensión trasera.'
      },
      {
        type: 'list',
        content: 'Progresión de flares desde cero:',
        items: [
          'Etapa 1 — Thomas (swing): De rodillas, balancear ambas piernas de lado a lado pasando por la posición de plancha. Entender el patrón de circulación de las caderas.',
          'Etapa 2 — Half Thomas: Completar solo media rotación, de un lado al frente. Repetir hasta tener el timing del cambio de apoyo.',
          'Etapa 3 — Thomas completo con ambas piernas: Rotación circular completa. Las piernas no se separan aún. Objetivo: fluidez y timing de apoyo.',
          'Etapa 4 — Apertura progresiva de piernas: Mantener el Thomas y gradualmente abrir más la abducción de cadera en cada rotación.',
          'Etapa 5 — Flare con una pierna extendida: Una pierna extendida, la otra recogida. Versión de transición hacia el flare completo.',
          'Etapa 6 — Flare completo: Ambas piernas extendidas, patrón cónico continuo, sin pausas. El flare funcional de 3-5 rotaciones.'
        ]
      },
      { type: 'heading', content: 'Tabla de Prerrequisitos por Power Move' },
      {
        type: 'comparison',
        content: 'Prerrequisitos físicos antes de intentar cada power move',
        tableData: {
          header: ['Power Move', 'Fuerza mínima requerida', 'Flexibilidad mínima', 'Tiempo mínimo de base'],
          rows: [
            ['Windmill', 'Explosive planks 3×10. Shoulder roll fluido 10 reps.', 'Apertura de piernas a 120°+ (posición V en el suelo)', '3 meses de footwork + calistenia específica'],
            ['Headspin', 'Headstand estático 60 seg. Retracción cervical resistida completada.', 'Movilidad cervical completa en todas las direcciones', '2 meses de conditioning cervical estricto'],
            ['Flares', 'Pike push-ups 3×15. Soporte en L-sit 20 seg.', 'Flexión de cadera >120°. Abducción de cadera >80°', '4 meses de base, dominar Thomas previo'],
            ['Swipes', 'Explosive planks 3×15. Windmill de 5 rotaciones.', 'Rotación torácica amplia', '6 meses de base técnica. Power move avanzado.']
          ]
        }
      },
      {
        type: 'list',
        content: 'Errores comunes y correcciones:',
        items: [
          'Error windmill: Piernas recogidas durante la rotación. Corrección: practicar shoulder roll en posición V sostenida antes de añadir momentum.',
          'Error windmill: Perder la rotación a mitad de camino. Corrección: el problema es timing del impulso de piernas, no fuerza. Practicar la fase de transición entre hombros más lentamente.',
          'Error headspin: Girar con el cuello en lugar de con la corona de la cabeza. Corrección: marcar el punto exacto de apoyo en la cabeza con un gorro y practicar headstand estático primero.',
          'Error flares: Las caderas bajan durante la rotación. Corrección: fortalecer el iliopsoas con L-sits y comprimir el core durante todo el movimiento.',
          'Error flares: Pausa al cambiar el apoyo de un brazo al otro. Corrección: el cambio debe ser reactivo, no consciente. Practicar half Thomas a máxima velocidad para entrenar el reflejo.'
        ]
      },
      {
        type: 'exercise',
        content:
          'PROGRESIÓN SEMANAL: Semana 1-2: Solo shoulder rolls sobre colchoneta, 5×10 al día. Semana 3-4: Shoulder rolls en V, 5×10. Semana 5-6: Primer intento de windmill de 1 rotación, máximo 20 intentos por sesión. No fuercas si no hay momentum. Semana 7-8: Windmill de 3 rotaciones como objetivo. Graba cada sesión para analizar la posición de cabeza y la apertura de piernas.'
      }
    ],
    resources: [
      {
        type: 'video',
        title: 'How to Windmill - Step by Step Tutorial (BBoy Dojo)',
        url: 'https://www.youtube.com/watch?v=7txqimZB4Jo',
        description: 'Tutorial detallado de windmill con progresión desde el shoulder roll hasta rotaciones continuas'
      },
      {
        type: 'video',
        title: 'FLARE (THOMAS) TUTORIAL | Master the Flare | Learn to Breakdance',
        url: 'https://www.youtube.com/watch?v=BA8R4ddUvX4',
        description: 'Progresión completa del flare desde el Thomas básico hasta el flare con piernas extendidas'
      }
    ]
  },

  {
    id: 'breaking-footwork-coreano',
    title: 'Footwork Coreano Moderno',
    description: 'Patrones de 12, 16 y 24 pasos, el estilo denso de Ken Swift, y cómo Corea modernizó el footwork global.',
    duration: '38 min',
    xpReward: 85,
    level: 'King',
    category: 'tecnica',
    estimatedPracticeTime: '4 meses',
    content: [
      { type: 'heading', content: 'El Footwork Coreano: Una Revolución Técnica' },
      { type: 'diagram', content: 'Red Bull BC One World Final 2024: Breaking de élite mundial', imageUrl: 'https://img.youtube.com/vi/PjAFwiq9YvU/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Red Bull BC One World Final 2024: Breaking de élite mundial',
        videoId: 'PjAFwiq9YvU'
      },
      {
        type: 'text',
        content:
          'A mediados de los años 90 y principios de los 2000, un fenómeno inesperado sacudió el mundo del breaking: los b-boys coreanos comenzaron a ganar competiciones internacionales con un footwork de una densidad técnica sin precedentes. Crews como Gamblerz, Drifterz y Rivers desarrollaron patrones de 12, 16 y 24 pasos que requerían meses de práctica diaria obsesiva para dominar. Su aparición no fue una coincidencia cultural — fue el resultado de un sistema de entrenamiento colectivo extremadamente riguroso, propio de la ética de trabajo del movimiento de b-boys coreano.'
      },
      {
        type: 'text',
        content:
          'El impacto fue global e irreversible. Antes del footwork coreano, el estándar internacional se basaba en el 6-step fluido neoyorquino con variaciones creativas. Después, la expectativa en competiciones de alto nivel exigía transiciones complejas, pasos que cruzaban el eje central, threads y hooks encadenados en secuencias largas y sin pausas. Incluso b-boys de Nueva York, la cuna del breaking, tuvieron que adaptar y ampliar su repertorio de footwork en respuesta a esta presión coreana.'
      },
      { type: 'heading', content: 'Ken Swift y el Estilo Denso Neoyorquino' },
      {
        type: 'text',
        content:
          'Para entender la revolución coreana, primero hay que entender qué había antes. Ken Swift — George Vazquez de la Rock Steady Crew — desarrolló en los años 80 lo que los historiadores del breaking llaman el "footwork geográficamente denso". Sus patrones dibujaban grandes círculos y formas complejas en el suelo, con transiciones que cruzaban el espacio de un lado al otro. Ken Swift no creaba secuencias largas por cantidad de pasos, sino por la riqueza espacial y musical de cada paso individual. Cada movimiento tenía peso, intención y timing.'
      },
      {
        type: 'text',
        content:
          'El estilo coreano tomó esta densidad y la amplificó en otra dimensión: la secuencia. Donde Ken Swift construía una frase de 8-10 pasos que se repetía con variaciones, los b-boys coreanos desarrollaron frases de 16-24 pasos que solo podían ejecutarse a velocidad máxima sin pausas ni hesitaciones. La cantidad de información técnica por segundo en el footwork coreano moderno es objetivamente mayor. No es necesariamente más musical o más auténtico culturalmente, pero en términos de complejidad motriz, representa la cima técnica del footwork hasta hoy.'
      },
      { type: 'heading', content: 'Anatomía de los Patrones Coreanos' },
      {
        type: 'comparison',
        content: 'Diferencias estructurales entre estilos de footwork',
        tableData: {
          header: ['Característica', 'NYC Original (80s-90s)', 'Coreano Moderno (2000s-presente)'],
          rows: [
            ['Longitud de frase', '4-8 pasos base con variaciones improvisadas', '12-24 pasos estructurados y memorizados'],
            ['Énfasis técnico', 'Musicalidad, timing, carácter individual', 'Velocidad, complejidad, densidad de información'],
            ['Ocupación del espacio', 'Geográficamente amplio, grandes círculos', 'Más localizado pero más denso en variaciones'],
            ['Uso de threads y hooks', 'Esporádico, como accente o variación', 'Integrado sistemáticamente en la secuencia base'],
            ['Transmisión', 'Oral y corporal, cypher-based', 'Entrenamiento estructurado y repetición masiva'],
            ['Referentes', 'Ken Swift, Mr. Wiggles, Spy, Crazy Legs', 'Wing, Morris, G.I. Joe, Physicx (Drifterz/Gamblerz)']
          ]
        }
      },
      { type: 'heading', content: 'Threads, Zulu Spins y Hooks Avanzados' },
      {
        type: 'text',
        content:
          'Los threads (enhebrados) son movimientos donde una pierna pasa a través del espacio creado entre el brazo y el torso, o entre las dos piernas. Requieren coordinación visoespacial muy desarrollada y control total de la posición de cada extremidad en el espacio tridimensional. Un thread mal ejecutado crea una pausa visible que rompe el flujo del footwork. Un thread bien ejecutado, a velocidad, es casi invisible — el espectador solo ve que algo imposible acaba de pasar.'
      },
      {
        type: 'list',
        content: 'Elementos técnicos del footwork coreano que debes dominar:',
        items: [
          'Threads frontales: La pierna pasa por delante del brazo de apoyo. El más básico. Dominar antes de cualquier otro thread.',
          'Threads traseros: La pierna pasa por detrás del brazo. Más difícil por el rango de movimiento requerido en la cadera.',
          'Double threads: Dos threads consecutivos sin paso de transición. El marcador de nivel avanzado en footwork.',
          'Zulu spins: Giro sobre una sola mano con las piernas en diferentes configuraciones (extendidas, recogidas, en tijera). Conecta footwork con power moves.',
          'Hooks largos: La pierna se engancha alrededor del brazo de apoyo y crea una forma geométrica sostenida antes de continuar. Requiere fuerza de core.',
          'Patrón de 12 pasos base: 6-step expandido con threads y crossovers añadidos. El punto de entrada al footwork coreano denso.',
          'Patrón de 16 pasos: Incorpora entradas y salidas de threads dobles. Requiere meses de práctica específica.',
          'Patrón de 24 pasos: Nivel de competición internacional. Solo intentar después de dominar el de 16.'
        ]
      },
      {
        type: 'tip',
        content:
          'La trampa del footwork coreano es intentar aprender los patrones largos desde el principio. El método correcto es dominar cada elemento aislado — threads, hooks, zulu spins — y luego ensamblarlos. Un thread perfecto ejecutado 5 veces en un set es más valioso que 24 pasos borrosos e imprecisos.'
      },
      {
        type: 'text',
        content:
          'La influencia coreana también transformó cómo se entrena el footwork a nivel global. Antes del auge coreano, el footwork se desarrollaba principalmente en el cypher — improvisando, experimentando, jugando. El enfoque coreano introdujo el concepto de "drill": practicar patrones específicos de forma repetitiva hasta automatizarlos, como un pianista practica escalas. Este enfoque no es más auténtico ni más creativo, pero produce un nivel técnico de base superior que luego puede expresarse creativamente en competición.'
      },
      {
        type: 'exercise',
        content:
          'EJERCICIO DE CONSTRUCCIÓN: Toma tu 6-step dominante. En la posición 4 del ciclo (cuando la pierna derecha está extendida adelante), añade un thread frontal antes de continuar al paso 5. Practica SOLO esta adición durante 15 minutos al día, toda una semana, hasta que sea automática. Luego añade un segundo thread en una posición diferente. Así se construye footwork complejo: un elemento a la vez, no todo el patrón de golpe.'
      }
    ],
    resources: [
      {
        type: 'video',
        title: 'Red Bull BC One World Final 2024 - Hiro10 vs Samuka',
        url: 'https://www.youtube.com/watch?v=PjAFwiq9YvU',
        description: 'Batalla de elite mundial donde se puede analizar footwork de altisimo nivel en competicion actual'
      },
      {
        type: 'video',
        title: 'Korean Style Footwork Tutorial - Threads and Hooks',
        url: 'https://www.youtube.com/watch?v=YVSy7c8GIKU',
        description: 'Tutorial de footwork coreano: threads, hooks y construcción de patrones largos'
      }
    ]
  },

  {
    id: 'breaking-batalla-estrategia',
    title: 'Batalla Estratégica: Psicología y Táctica de Combate',
    description: 'Lectura del rival, gestión de energía en rounds múltiples, construcción del go-to set y la diferencia entre battle mode y performance mode.',
    duration: '35 min',
    xpReward: 80,
    level: 'King',
    category: 'practica',
    estimatedPracticeTime: '3 meses de batallas activas',
    content: [
      { type: 'heading', content: 'La Batalla como Sistema Táctico' },
      { type: 'diagram', content: 'Inside the Mind of Bboy Crumbs: estrategia en batalla', imageUrl: 'https://img.youtube.com/vi/_71a9MBgzwM/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Inside the Mind of Bboy Crumbs: estrategia en batalla',
        videoId: '_71a9MBgzwM'
      },
      {
        type: 'text',
        content:
          'Una batalla de breaking no es simplemente dos personas mostrando lo que saben. Es un sistema de comunicación hostil donde cada movimiento es una afirmación, una pregunta o una respuesta dirigida a un interlocutor específico. Los mejores b-boys del mundo — Lilou, Menno, Victor Montalvo — no improvisan aleatoriamente en la batalla. Tienen un arsenal técnico enorme, sí, pero sobre todo tienen una estrategia: saben leer a su rival, saben cuándo atacar y cuándo conservar energía, y saben construir una narrativa que los jueces y el público recordarán al final del round.'
      },
      { type: 'heading', content: 'Lectura del Rival: El Scouting en el Cypher' },
      {
        type: 'text',
        content:
          'Antes de que empiece tu batalla, el trabajo de inteligencia ya debería estar hecho. Si estás en un evento serio, has pasado tiempo en el cypher o viendo warmups observando a tus posibles rivales. Las preguntas clave son: ¿Es un power monkey (solo power moves, débil en footwork y toprock)? ¿Es un footwork specialist (denso técnicamente pero sin impacto visual)? ¿Tiene freezes creativos o siempre los mismos dos? ¿Cómo reacciona cuando alguien lo desafía directamente — se acelera, se bloquea o responde creativamente?'
      },
      {
        type: 'list',
        content: 'Señales clave a observar en el rival antes y durante la batalla:',
        items: [
          'Patrón de estructura: ¿Siempre hace toprock largo → footwork → power move? Un b-boy con estructura predecible es vulnerable a rupturas del ritmo esperado.',
          'Puntos de fatiga: ¿En qué parte del round baja la calidad? Si el footwork se degrada después de 20 seg, atacar con footwork denso en la segunda mitad del tu round.',
          'Vocabulario de confort vs. vocabulario de presión: Observar qué mueve en calentamiento (confort) versus qué hace cuando siente que va perdiendo (presión). El vocabulario de presión revela las limitaciones reales.',
          'Respuesta al contacto visual directo: Mirar directamente a los ojos del rival durante tu round. Los que desvían la mirada o bajan la intensidad ante esto tienen debilidad psicológica explotable.',
          'Transiciones: Las transiciones entre fundamentos revelan más que los movimientos en sí. Transiciones torpes o pausadas indican falta de integración técnica — que no es un b-boy completo.',
          'Nivel de musicalidad: ¿Responde a la música o ejecuta un set memorizado independientemente de lo que toque el DJ? Un b-boy con bajo nivel de musicalidad es vulnerable ante un DJ que cambie drásticamente el tempo o el género.'
        ]
      },
      { type: 'heading', content: 'Gestión de Energía en Rounds Múltiples' },
      {
        type: 'text',
        content:
          'Los análisis de tiempo-movimiento de campeonatos mundiales revelan un patrón consistente: la duración del toprock y los power moves decrecen en rounds avanzados del torneo, mientras el footwork aumenta su prevalencia como recurso de alta densidad técnica que consume menos energía explosiva. Los b-boys que no planifican esta gestión colapsan técnicamente en semifinales aunque hayan llegado allí con mucha energía — porque gastaron sus reservas de fosfocreatina demasiado rápido en rondas tempranas.'
      },
      {
        type: 'comparison',
        content: 'Estrategia de distribución de energía en un torneo de múltiples rondas',
        tableData: {
          header: ['Fase del torneo', 'Energía disponible', 'Estrategia recomendada', 'Elementos a priorizar'],
          rows: [
            ['Clasificación (Round 1-2)', 'Máxima (100%)', 'Establecer presencia e intimidar. Imprimir una imagen memorable.', 'Power moves de alto impacto + toprock fuerte'],
            ['Octavos/Cuartos', 'Alta (80-90%)', 'Adaptarse al rival específico. Usar inteligencia táctica.', 'Respuesta directa a debilidades del rival observadas'],
            ['Semifinales', 'Moderada (65-75%)', 'Conservar para la final. Footwork técnico como base.', 'Footwork denso + freezes musicales. Pocos power moves pero de alta calidad.'],
            ['Final', 'Variable (depende de recuperación)', 'Todo o nada. Deja todo en la pista.', 'El set más completo posible. Sin inhibición.']
          ]
        }
      },
      { type: 'heading', content: 'El Go-To Set: Tu Arsenal de Batalla' },
      {
        type: 'text',
        content:
          'El "go-to set" es la secuencia de movimientos que defines previamente como tu respuesta de referencia cuando estás bajo presión extrema. No es un set completo ni rígido — es un conjunto de elementos que sabes que puedes ejecutar al 95% de calidad incluso cuando estás al límite fisiológico, con 2000 personas mirando y perdiendo en los puntos. Los mejores b-boys tienen un go-to set muy bien definido. Cuando la situación se pone crítica, no improvisan desde cero — ejecutan lo que saben que funciona.'
      },
      {
        type: 'list',
        content: 'Cómo construir tu go-to set:',
        items: [
          '1. Identifica los 3 movimientos que puedes ejecutar perfectamente bajo cualquier condición — fatigado, nervioso, en superficie desconocida.',
          '2. Identifica tu freeze más impactante y más seguro. El que siempre te sale bien.',
          '3. Identifica tu entrada de toprock más fuerte — la que define tu carácter visual desde el primer segundo.',
          '4. Ensambla: toprock de 16 tiempos → transición → footwork de 15-20 seg → tus 3 power moves en secuencia → freeze final de tu mejor freeze.',
          '5. Practica este set completo bajo condiciones de estrés: fatigado después de una sesión intensa, en espacio pequeño, con gente mirando y comentando.',
          '6. Revisa cada 2 meses: tu go-to set debe evolucionar con tu nivel. Lo que era difícil hace 6 meses ahora es tu zona de confort — añade nuevos elementos.'
        ]
      },
      { type: 'heading', content: 'Battle Mode vs. Performance Mode' },
      {
        type: 'text',
        content:
          'Existe una diferencia fundamental entre bailar para una audiencia (performance mode) y bailar contra un rival en un cypher (battle mode). En performance mode, el objetivo es comunicar algo bello, técnico o emocionante a quienes miran. En battle mode, el objetivo es dominar al rival, hacer que los jueces lo recuerden a él menos que a ti, e imprimir en la memoria del público que fuiste superior en ese intercambio. Los dos modos requieren habilidades diferentes y generan energías diferentes.'
      },
      {
        type: 'text',
        content:
          'Muchos b-boys técnicamente excelentes pierden batallas porque solo tienen performance mode. Cuando el rival los desafía directamente — hace un movimiento que imita el tuyo pero mejor, o apunta directamente hacia ti mientras baila — no saben responder con la agresividad táctica que la batalla exige. El battle mode requiere entrenarse específicamente: sesiones de sparring de batalla donde el objetivo explícito es dominar al compañero, no simplemente bailar bien.'
      },
      {
        type: 'tip',
        content:
          'Los estudios de análisis de batalla muestran un sesgo de recencia: el b-boy que baila segundo en cada intercambio tiene ventaja estadística porque los jueces recuerdan más el último movimiento que vieron. Cuando te toca el segundo turno, úsalo: responde directamente a lo que acaba de hacer tu rival y cierra con tu movimiento más impactante.'
      },
      {
        type: 'exercise',
        content:
          'SPARRING DE BATALLA: Organiza sesiones de batalla 1v1 con un compañero donde el objetivo explícito sea ganar, no simplemente bailar bien. Establece reglas: 2 rounds de 40 seg cada uno, con 30 seg de descanso. Después de cada batalla, ambos participantes verbalizan 3 momentos donde el rival tuvo ventaja táctica y por qué. Este análisis post-batalla es donde realmente se aprende estrategia competitiva.'
      }
    ],
    resources: [
      {
        type: 'video',
        title: 'Red Bull BC One 2023 Final - Menno vs. Phil Wizard',
        url: 'https://www.youtube.com/watch?v=_71a9MBgzwM',
        description: 'Final de alto nivel donde se puede analizar la estrategia táctica y gestión de energía en rounds múltiples'
      }
    ]
  },

  // ==================== NIVEL LEGEND ====================
  {
    id: 'breaking-musicalidad-avanzada',
    title: 'Musicalidad Avanzada: El Diálogo con la Música',
    description: 'Sincronización de freezes con acentos musicales, manejo del silencio, respuesta al rival, y adaptación a diferentes géneros en battles.',
    duration: '40 min',
    xpReward: 100,
    level: 'Legend',
    category: 'teoria',
    estimatedPracticeTime: '6 meses de práctica intencional',
    content: [
      { type: 'heading', content: 'Musicalidad: El Discriminador Final en Alta Competición' },
      { type: 'diagram', content: '¿Por qué contar la música al bailar? Musicalidad para bailarines', imageUrl: 'https://img.youtube.com/vi/-BhNyRPnp1M/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: '¿Por qué contar la música al bailar? Musicalidad para bailarines',
        videoId: '-BhNyRPnp1M'
      },
      {
        type: 'text',
        content:
          'En las finales de Red Bull BC One, WDSF World Championship o Battle of the Year, todos los finalistas tienen power moves, todos tienen footwork sólido, todos tienen freezes impactantes. El discriminador final — la cualidad que separa al campeón del subcampeón — es casi siempre la musicalidad. El sistema de juzgamiento Trivium del WDSF pondera la musicalidad en el Dominio del Alma, evaluando la simbiosis entre el movimiento y las texturas, ritmos y acentuaciones acústicas dictadas por el DJ. Un freeze perfecto en el silencio correcto puede ganar un round. El mismo freeze en el momento equivocado no vale nada.'
      },
      { type: 'heading', content: 'Sincronización de Freezes con Acentos Musicales' },
      {
        type: 'text',
        content:
          'El freeze más poderoso del breaking no es el más difícil técnicamente — es el que llega exactamente en el acento musical más fuerte. Un baby freeze sincronizado con el snare drum de una buena canción de breaking comunica más que un airfreeze en cualquier tiempo débil del compás. Esta es la verdad que los mejores b-boys conocen y que los principiantes tardan años en internalizar: la relación entre movimiento y música es el corazón del breaking, no la acrobacia.'
      },
      {
        type: 'list',
        content: 'Tipos de acentos musicales donde un freeze tiene máximo impacto:',
        items: [
          'El "one" del compás: El tiempo 1, el downbeat. El más fuerte y el más esperado. Un freeze en el "one" confirma musicalidad sólida.',
          'El "e" y el "ah": Los subdivisiones entre tiempos (síncopa). Un freeze en síncopa demuestra nivel avanzado — el bailarín va contra el beat esperado.',
          'El snare drum hit (tiempo 2 y 4 en el funk): El pulso del backbeat. Freeze en el snare tiene impacto máximo en música de breaking tradicional.',
          'El "break" instrumental: El momento donde la melodía desaparece y quedan solo bajo y batería. El momento sagrado para el cual nació el breaking.',
          'El drop o hit de samples: En la música electrónica usada en competiciones modernas, el drop de bajo o el impacto de un sample procesado. Requiere conocer bien la canción.'
        ]
      },
      { type: 'heading', content: 'El Silencio como Movimiento' },
      {
        type: 'text',
        content:
          'Los b-boys que dominan la musicalidad avanzada entienden que el silencio no es la ausencia de música — es un elemento musical más. Una pausa dramática, un freeze que se mantiene durante un hueco musical, o una transición que deliberadamente "se come" 4 tiempos sin ningún movimiento tienen un peso narrativo enorme. El silencio dice: "Sé exactamente lo que está pasando musicalmente, y elijo no moverme aquí." Eso es control. Eso es confianza. Y los jueces con oído musical lo reconocen inmediatamente.'
      },
      {
        type: 'text',
        content:
          'El manejo de la pausa dramática es una de las herramientas más infrautilizadas en el breaking moderno. En la era del "power monkey" — el b-boy que llena cada segundo del round con movimiento — una detención deliberada y elegante puede ser el momento más impactante del round precisamente por el contraste. Los grandes b-boys clásicos como Crazy Legs, Ken Swift o Doze Green construían silencios intencionados en sus sets que creaban tensión antes del siguiente movimiento, igual que un músico de jazz usa el espacio entre las notas.'
      },
      { type: 'heading', content: 'Respuesta Musical al Rival' },
      {
        type: 'text',
        content:
          'La dimensión más alta de la musicalidad en una batalla no es simplemente moverse bien con la música — es usar la música para responder al rival. Si tu oponente hace un freeze en el snare y tú, en tu turno, también haces un freeze en el snare pero en una posición más difícil, estás diciendo: "Hago lo que tú haces, pero mejor." Si tu rival está en un set de power moves continuos y tú respondes con un footwork denso que termina en un freeze exactamente en el downbeat, estás diciendo: "Tu energía no me altera. Yo controlo el tiempo."'
      },
      { type: 'heading', content: 'Tipos de Música en Battles y Cómo Adaptarse' },
      {
        type: 'comparison',
        content: 'Características de los géneros musicales usados en competiciones de breaking',
        tableData: {
          header: ['Género', 'Características rítmicas', 'Estrategia de breaking', 'Ejemplos de canciones icónicas'],
          rows: [
            ['Funk clásico / Soul breaks', 'BPM 100-130. Snare muy marcado. Breaks instrumentales largos.', 'Conectar con el groove. Los freezes en snare son obligatorios. El break es el momento estelar.', 'Apache (IBO), Give It Up (James Brown), Johnny The Fox'],
            ['Hip Hop clásico (80s-90s)', 'BPM 85-105. Samples de funk. Drum machine. Bajo sincopado.', 'Responder a los samples reconocibles. El break de sample crea momentos predecibles aprovechables.', 'Eric B. & Rakim, Pete Rock beats, large samples'],
            ['Electro / Hip Hop contemporáneo', 'BPM variable 120-145. Drops programados. Texturas sintéticas.', 'Identificar los drops y anticiparlos. Mayor uso de power moves en los picos de energía.', 'Daft Punk influenced, trap-influenced breaking tracks'],
            ['Música de competición WDSF', 'Mezclas del DJ en vivo. Cambios de tempo sin aviso. Géneros mezclados.', 'Escuchar activamente en lugar de ejecutar set memorizado. La adaptación instantánea es el objetivo.', 'Sets de DJ en live battles mundiales']
          ]
        }
      },
      {
        type: 'tip',
        content:
          'Práctica de musicalidad avanzada: Entrena con los ojos cerrados. Sin poder ver el espacio ni anticipar visualmente el ritmo, tu oído debe guiar todo el movimiento. Después de 30 minutos de práctica con ojos cerrados, abre los ojos — notarás que tu conexión con la música cuando bailas con los ojos abiertos habrá mejorado significativamente.'
      },
      {
        type: 'warning',
        content:
          'La trampa del set memorizado: En los niveles más altos de competición, los b-boys con sets completamente memorizados son predecibles. Si el DJ cambia el tempo o introduce una textura inesperada, no pueden adaptarse en tiempo real. La musicalidad avanzada requiere escucha activa en todo momento, incluso cuando estás ejecutando un power move que requiere máxima concentración técnica.'
      },
      {
        type: 'exercise',
        content:
          'EJERCICIO DE ANÁLISIS MUSICAL: Pon "Apache" de Incredible Bongo Band. Escúchala 3 veces sin bailar, identificando: 1) Dónde cae exactamente el snare en cada compás. 2) Dónde están los hits de conga más fuertes. 3) Dónde está el "break" (sección sin melodía). Ahora baila con la intención de hacer un freeze únicamente en los momentos que identificaste. Graba y compara: ¿cuántos de tus freezes coinciden con los momentos que planificaste?'
      }
    ],
    resources: [
      {
        type: 'video',
        title: 'Musicality in Breaking - Understanding the Break Beat',
        url: 'https://www.youtube.com/watch?v=-BhNyRPnp1M',
        description: 'Análisis profundo de musicalidad en breaking: cómo leer el breakbeat y sincronizar movimiento con música'
      },
      {
        type: 'audio',
        title: 'Classic Breaking Music Playlist - Essential B-Boy Tracks',
        url: 'https://www.youtube.com/watch?v=cSyGO_kPDR0',
        description: 'Selección de tracks fundamentales del breaking: funk clásico, soul breaks y hip hop de raíz para practicar musicalidad'
      }
    ]
  },

  {
    id: 'breaking-crews-legendarias',
    title: 'Crews Legendarias: Los Fundadores del Lenguaje',
    description: 'Rock Steady Crew, Dynamic Rockers, crews coreanas y el uprocking: análisis de las familias que definieron el breaking moderno.',
    duration: '42 min',
    xpReward: 100,
    level: 'Legend',
    category: 'historia',
    estimatedPracticeTime: '1 mes de estudio',
    content: [
      { type: 'heading', content: 'Por Qué Estudiar las Crews' },
      { type: 'diagram', content: 'Historia del Breaking: Rock Steady Crew - Los orígenes', imageUrl: 'https://img.youtube.com/vi/5SjMhxjwexI/maxresdefault.jpg' },
      {
        type: 'video_embed',
        content: 'Historia del Breaking: Rock Steady Crew - Los orígenes',
        videoId: '5SjMhxjwexI'
      },
      {
        type: 'text',
        content:
          'El breaking no es un sistema de movimientos desconectados de sus creadores. Cada variación del 6-step, cada tipo de windmill, cada estilo de toprock tiene un linaje — una crew, un b-boy, un barrio específico de Nueva York o Seúl donde esa forma nació y fue transmitida. Estudiar las crews legendarias no es un ejercicio de nostalgia académica: es comprender el vocabulario de movimiento desde sus raíces, lo que le da significado, profundidad y autenticidad a tu propio estilo. Los jueces del Trivium que evalúan "personalidad y autenticidad" pueden detectar inmediatamente si un b-boy baila desde este conocimiento o desde el vacío.'
      },
      { type: 'heading', content: 'Rock Steady Crew: La Familia Más Influyente del Mundo' },
      {
        type: 'text',
        content:
          'Rock Steady Crew fue fundada en el Bronx en 1977 por Jimmy D y JoJo. No era solo un grupo de baile — era un sistema de valores, una familia alternativa para jóvenes del South Bronx en un momento de crisis social extrema. La RSC definió estándares: para entrar, había que poder hacer ciertos moves; para permanecer, había que representar la crew con integridad cultural. Este modelo de membresía basada en habilidad y valores —no solo en donde vivías— fue innovador y se convirtió en el estándar para crews de breaking en todo el mundo.'
      },
      {
        type: 'list',
        content: 'Miembros fundacionales de RSC y sus contribuciones específicas:',
        items: [
          'Crazy Legs (Richard Colon): Presidente de RSC y su cara pública más conocida. Dominaba el backspin, el headstand y los primeros power moves codificados. Su carisma y habilidad diplomática llevaron la RSC de las calles al Lincoln Center y al mundo.',
          'Ken Swift (George Vazquez): El más influyente en términos de vocabulario de movimiento puro. Su footwork geográficamente denso — grandes patrones dibujados en el suelo — definió lo que el downrock avanzado podía ser. Los b-boys coreanos estudiaron su estilo como si fuera un texto sagrado.',
          'Mr. Freeze (Kevin Legendre): Especialista en freezes de alta dificultad. Desarrolló y codificó gran parte del vocabulario de freezes estáticos que hoy son estándar en competición, incluyendo variaciones del airfreeze y el handstand freeze.',
          'Doze Green: Artista y b-boy que integró el pensamiento visual del graffiti en su estilo de movimiento. Su breaking tenía una dimensión estética y filosófica que influyó en la comprensión del breaking como arte además de atletismo.',
          'Frosty Freeze: Conocido por su dominio excepcional de los headspins y backspins. Contribuyó a elevar el estándar técnico de los spinning moves en los años 80.'
        ]
      },
      { type: 'heading', content: 'Dynamic Rockers y la Rivalidad que Definió una Era' },
      {
        type: 'text',
        content:
          'La batalla del Lincoln Center de 1981 entre Rock Steady Crew y Dynamic Rockers es el evento más documentado y analizado de la historia temprana del breaking. No fue solo una competición — fue una demostración pública de que el breaking era lo suficientemente sofisticado y legítimo para estar en el escenario del templo de la alta cultura americana. Los Dynamic Rockers, también del Bronx, eran el rival perfecto: igual de hábiles, diferente estilo, motivación idéntica de demostrar supremacía técnica y cultural.'
      },
      {
        type: 'text',
        content:
          'Lo que muchos no saben es que esta rivalidad era, en parte, una sublimación de la violencia de pandillas. Antes de las batallas de breaking, algunos de estos b-boys o sus hermanos estaban en los mismos conflictos callejeros que asolaban el Bronx. La cultura hip hop — y el breaking específicamente — ofreció una alternativa: el mismo territorio, la misma intensidad, la misma necesidad de dominar al rival, pero sin armas ni sangre. Africa Bambaataa y la Universal Zulu Nation construyeron explícitamente esta sustitución. La rivalidad RSC vs. Dynamic Rockers es el ejemplo histórico más poderoso de que este principio funcionó.'
      },
      { type: 'heading', content: 'Crews Coreanas: Gamblerz, Drifterz y la Nueva Era' },
      {
        type: 'text',
        content:
          'La irrupción de las crews coreanas en el escenario internacional de breaking a finales de los 90 y principios de los 2000 fue uno de los desarrollos más significativos en la historia de la disciplina. Gamblerz, fundada en Busan, y Drifterz, de Seúl, llevaron el footwork a niveles de complejidad técnica que la comunidad neoyorquina no había alcanzado — y que tardó años en comprender completamente. No fue una casualidad cultural: fue el resultado de un sistema de entrenamiento colectivo extremadamente riguroso, influenciado por la ética de trabajo que también produjo a los mejores boxeadores, taekwondistas y atletas de esports de Corea del Sur.'
      },
      {
        type: 'text',
        content:
          'B-boys coreanos como Wing (Gamblerz) y G.I. Joe (Drifterz) desarrollaron variaciones de footwork con threads, hooks y patrones de 16-24 pasos que se convirtieron en el nuevo estándar internacional. Su impacto fue tanto técnico como cultural: demostraron que el breaking, nacido en el Bronx de Nueva York, podía ser adoptado, profundizado y reinventado por una cultura radicalmente diferente sin perder su esencia competitiva. Esta globalización auténtica — no comercial — del breaking es uno de sus logros culturales más importantes.'
      },
      { type: 'heading', content: 'Uprocking: El Ancestro Directo del Toprock' },
      {
        type: 'text',
        content:
          'El uprocking es un estilo de baile de batalla de pie que precedió al breaking tal como lo conocemos. Desarrollado en Brooklyn en los años 60 y principios de los 70 — antes de que DJ Kool Herc creara el breakbeat en el Bronx — el uprocking era esencialmente un sistema de combate simbólico donde dos bailarines se desafiaban mediante gestos que simulaban ataques físicos. Los "jerks" eran movimientos rápidos hacia el rival que simulaban un puñetazo o patada. Los "burns" eran gestos que literalmente "quemaban" al oponente — señalarle, apuntarle, crear un movimiento que dijera "te destruí." Todo sin contacto físico real.'
      },
      {
        type: 'list',
        content: 'Elementos del uprocking y su supervivencia en el toprock moderno:',
        items: [
          'Jerks: Movimientos de torso o brazos hacia el rival que simulan un impacto. Sobreviven en toprock como gestos de desafío directo.',
          'Burns: Señalar al rival, apuntar hacia él, o hacer un movimiento que literalmente le "apunta". La mirada directa al rival en toprock moderno es el burn más básico.',
          'Apache dancing: El Indian Step del toprock clásico tiene raíces directas en los pasos laterales del uprocking. El ritmo de "Apache" de Incredible Bongo Band era el soundtrack original del uprocking.',
          'Actitud combativa: La postura de desafío — pecho hacia afuera, mirada directa, movimiento que invade el espacio del rival — es un legado directo del uprocking.',
          'Narrativa de combate: La idea de que el toprock "cuenta una historia" al rival sobre quién eres y qué puedes hacer deriva directamente de la naturaleza narrativa del uprocking como teatro de batalla.'
        ]
      },
      {
        type: 'text',
        content:
          'Entender el uprocking transforma la forma en que bailas el toprock. Cuando sabes que cada paso de toprock es originalmente un gesto de combate simbólico, cada movimiento adquiere intención diferente. El Indian Step no es solo un paso lateral bonito — es la afirmación de que estás en tu territorio y controlas el espacio. El burn hacia el rival no es un gesto gratuito — es la herencia de décadas de battles de calle donde esa señal significaba "ya te gané." Esta profundidad histórica es lo que separa a un b-boy cultural de un b-boy meramente técnico.'
      },
      {
        type: 'comparison',
        content: 'Comparativa de crews fundacionales y su legado específico',
        tableData: {
          header: ['Crew', 'Origen', 'Contribución técnica principal', 'Legado cultural'],
          rows: [
            ['Rock Steady Crew', 'Bronx, NY. 1977', 'Codificación de power moves, freezes avanzados, integración de los 4 fundamentos', 'Llevaron el breaking del Bronx al mundo. Modelo de crew con valores y membresía por méritos.'],
            ['Dynamic Rockers', 'Bronx, NY. 1981', 'Competencia que elevó el estándar técnico de toda la escena neoyorquina', 'La rivalidad con RSC definió el estándar de lo que una batalla debía ser.'],
            ['Zulu Kings / Universal Zulu Nation', 'Bronx, NY. 1970s', 'Los b-boys originales. Toprock y downrock primigenio.', 'Vincularon el breaking a la filosofía anti-violencia del hip hop. El significado cultural del baile como paz.'],
            ['Gamblerz', 'Busan, Corea del Sur. 1990s', 'Footwork de alta densidad: patrones de 16-24 pasos, threads sistemáticos', 'Demostraron que el breaking podía ser adoptado y profundizado globalmente.'],
            ['Drifterz', 'Seúl, Corea del Sur. 1990s', 'Velocidad máxima en footwork, integración de hooks y zulu spins en secuencias largas', 'Con Gamblerz, establecieron el estándar técnico de footwork que domina la competición mundial hasta hoy.']
          ]
        }
      },
      {
        type: 'exercise',
        content:
          'INVESTIGACIÓN ACTIVA: Busca en YouTube "Rock Steady Crew vs Dynamic Rockers Lincoln Center 1981". Observa los movimientos con la perspectiva de alguien que ya conoce los 4 fundamentos, el footwork y los power moves. Identifica: 1) Qué elementos de toprock llevan gestos de uprocking visibles. 2) Qué momentos son claramente respuestas directas al rival (battle mode). 3) Qué diferencia técnica puedes observar entre el footwork de 1981 y el footwork coreano moderno que conoces. Escribe 5 observaciones específicas.'
      },
      {
        type: 'tip',
        content:
          'Para entender a los Gamblerz y Drifterz: busca videos de sus showcases de 2002-2008, el período donde desarrollaron su estilo más influyente. Compáralos con videos de Ken Swift del mismo período. La diferencia en filosofía de footwork —densidad de secuencia vs. densidad geográfica— es el debate técnico más interesante de la historia del breaking y te ayudará a definir tu propio enfoque.'
      }
    ],
    resources: [
      {
        type: 'documentary',
        title: 'A History of Breaking - EP01: Rock Steady Crew, The Origins',
        url: 'https://www.youtube.com/watch?v=5SjMhxjwexI',
        description: 'Documental sobre los origenes de Rock Steady Crew, la crew fundacional del breaking'
      },
      {
        type: 'video',
        title: 'Crazy Legs - Rock Steady Crew History',
        url: 'https://www.youtube.com/watch?v=5kRiWgpFknE',
        description: 'Crazy Legs narra la historia de Rock Steady Crew en primera persona: fundación, valores y legado'
      }
    ]
  },

  // ==================== LECCIONES DEL TRATADO PROFESIONAL ====================
  {
    id: 'breaking-godowns',
    title: 'Go-Downs: El Arte de la Transición al Suelo',
    description: 'Los go-downs o drops son los movimientos que definen la calidad de un breaker. Domina Kneedrop, Spindown y Propeller Kick para transiciones fluidas e impactantes.',
    duration: '40 min',
    xpReward: 80,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['breaking-toprock', 'breaking-footwork'],
    estimatedPracticeTime: '3-4 semanas',
    practicalExercises: [
      {
        id: 'godown-kneedrop',
        type: 'physical',
        title: 'Kneedrop diario',
        instructions: 'Practica el kneedrop desde Indian Step durante 10 minutos diarios. El objetivo es que la rodilla aterrice en silencio — sin golpe — y que el movimiento continúe sin pausa hacia el footwork.',
        duration: '10 min',
        frequency: 'diario',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'Por Qué los Go-Downs Definen al Breaker' },
      { type: 'diagram', content: 'Go-Downs y transiciones al suelo en Breaking: Kneedrop, Spindown y Propeller Kick', imageUrl: 'https://img.youtube.com/vi/LvSrDroGxQo/maxresdefault.jpg' },
      { type: 'text', content: 'Los go-downs o drops son los movimientos que permiten la transición fluida del nivel de pie (toprock) al nivel de suelo (footwork). Una formación profesional debe enfatizar que la calidad de un breaker se mide especialmente por la audacia y limpieza de estas transiciones. El objetivo técnico es descender sin interrumpir el flujo rítmico ni comprometer la integridad articular.' },
      { type: 'video_embed', content: 'Go-Downs en Breaking: técnica de transición del toprock al footwork sin perder el ritmo', videoId: 'LvSrDroGxQo' },
      { type: 'text', content: 'El error más común de los principiantes es tratar el go-down como una "parada" entre toprock y footwork. En breaking de nivel avanzado, el go-down es en sí mismo una declaración artística: es el momento en que tu cuerpo decide "entrar en el suelo" y esa decisión debe ser musical, audaz y técnicamente limpia. Los jueces del sistema Trivium evalúan las transiciones como indicadores directos del dominio de los 4 fundamentos.' },
      { type: 'heading', content: 'El Kneedrop: El Go-Down Fundamental' },
      { type: 'text', content: 'El Kneedrop es el go-down base que todo breaker debe dominar antes de aprender cualquier otro. La mecánica es aparentemente simple: desde el toprock, desciendes deslizando una rodilla al suelo mientras el otro pie permanece plantado como pivote. La dificultad real reside en que el movimiento debe ser completamente musical — la rodilla debe aterrizar exactamente en un acento del beat — y que el flujo hacia el footwork debe comenzar inmediatamente sin pausa.' },
      { type: 'list', content: 'Mecánica detallada del Kneedrop:', items: [
        'Posición inicial: Indian Step o cualquier paso de toprock en su fase lateral.',
        'El descenso: Doblar la rodilla activa hacia adelante mientras el cuerpo desciende diagonalmente.',
        'Aterrizaje: La rodilla toca el suelo de forma controlada — sin golpe, sin ruido. La espinilla se convierte en el nuevo apoyo.',
        'Pivot de mano: La mano del mismo lado de la rodilla aterriza simultáneamente para distribuir el peso.',
        'Transición inmediata: Sin pausa, el pie libre comienza el primer movimiento del 6-step. La rodilla y la mano forman el nuevo sistema de apoyo del downrock.',
        'Musicalidad: El aterrizaje debe coincidir con el snare o el kick del beat. Un kneedrop fuera de tiempo delata falta de musicalidad.'
      ]},
      { type: 'heading', content: 'El Spindown: Entrada Girada con Impacto Visual' },
      { type: 'text', content: 'El Spindown introduce un elemento de rotación al go-down, creando mayor espectacularidad y complejidad visual. El cuerpo realiza media o una rotación completa mientras desciende al suelo, aterrizando directamente en una posición de downrock o freeze.' },
      { type: 'glossary', content: 'Variantes de go-down de mayor a menor complejidad', glossaryTerms: [
        { term: 'Kneedrop básico', definition: 'Descenso directo de pie a rodilla. El go-down más accesible y musical. Base obligatoria antes de cualquier otra transición.' },
        { term: 'Spindown (media vuelta)', definition: 'Desde el toprock, el cuerpo gira 180° mientras desciende al suelo. Aterriza en posición de downrock mirando en dirección opuesta a la de inicio.' },
        { term: 'Propeller Kick (patada hélice)', definition: 'Un go-down de alto impacto donde una pierna ejecuta una trayectoria circular amplia (barrido) mientras el cuerpo desciende. Crea un gran arco visual antes de tocar el suelo. Requiere flexibilidad de cadera.' },
        { term: 'Suicide Drop', definition: 'El go-down más dramático: el cuerpo cae de pie directamente hacia el suelo sin amortiguación aparente, aterrizando en espalda o costado. Extremo impacto visual. Requiere técnica avanzada de absorción de impacto.' },
        { term: 'Corkscrew Down', definition: 'Rotación en espiral completa mientras se desciende. El cuerpo realiza más de 360° de rotación antes de llegar al suelo. Nivel avanzado.' },
      ]},
      { type: 'heading', content: 'El Propeller Kick: Barrido con Narrativa' },
      { type: 'text', content: 'El Propeller Kick es el go-down con mayor presencia espacial de los tres fundamentales. La pierna activa describe una trayectoria circular amplia — como una hélice — que ocupa el espacio alrededor del cuerpo mientras este desciende al suelo. Este movimiento "limpia el espacio" visualmente antes de entrar al downrock, comunicando al rival y a los jueces que el breaker no solo controla su cuerpo sino que domina el espacio alrededor de él.' },
      { type: 'comparison', content: 'Comparativa de los tres go-downs fundamentales', tableData: {
        header: ['Go-Down', 'Dificultad técnica', 'Impacto visual', 'Musicalidad ideal', 'Requisito físico'],
        rows: [
          ['Kneedrop', 'Baja', 'Media', 'Snare o kick de beat', 'Flexibilidad básica de rodilla'],
          ['Spindown', 'Media', 'Alta', 'Drop o cambio de sección', 'Core estable, sentido de rotación'],
          ['Propeller Kick', 'Media-Alta', 'Muy alta', 'Acento fuerte, cambio de frase', 'Flexibilidad de cadera, amplitud de movimiento'],
        ]
      }},
      { type: 'heading', content: 'La Secuencia Completa: Toprock → Go-Down → Footwork' },
      { type: 'text', content: 'El go-down no es un movimiento aislado: es el conector entre dos mundos. Un breaker técnicamente completo puede ejecutar esta secuencia sin que haya ninguna interrupción perceptible en el flujo rítmico. La música no se detiene, el breaker no se detiene — solo cambia de nivel.' },
      { type: 'practice_routine', content: 'Plan de práctica de go-downs por semana', routineItems: [
        { step: 'Días 1-7 — Kneedrop aislado', duration: '15 min diarios', notes: 'Kneedrop desde Indian Step. Aterrizaje silencioso. Conectar con el snare. Sin continuar al footwork todavía.' },
        { step: 'Días 8-14 — Kneedrop → 6-step completo', duration: '20 min diarios', notes: 'La rodilla aterriza y el 6-step empieza inmediatamente. Sin pausa de un frame. Grábate.' },
        { step: 'Días 15-21 — Spindown básico', duration: '20 min diarios', notes: 'Media rotación lenta primero. Identificar dónde aterrizan las manos. Progresión de velocidad.' },
        { step: 'Días 22-28 — Propeller Kick', duration: '20 min diarios', notes: 'Amplitud de la pierna activa. La trayectoria circular debe ser visible y limpia antes del descenso.' },
      ]},
      { type: 'warning', content: 'Los go-downs incorrectos generan un impacto acumulativo en rodillas, muñecas y escafoides. Practica siempre sobre superficie de madera o tatami con buena amortiguación. El linóleo duro causa lesiones de menisco a largo plazo. Nunca practiques go-downs sobre concreto sin protecciones.' },
      { type: 'tip', content: 'La señal de que tu go-down es musical: cuando otra persona puede adivinar qué go-down vas a hacer escuchando solo la música. Si tus go-downs siempre ocurren en los mismos acentos del beat, el público puede "predecirlos" en el buen sentido — esa anticipación es lo que crea el impacto emocional del momento.' },
      { type: 'exercise', content: 'EJERCICIO DE MUSICALIDAD: Toma "Think (About It)" de Lyn Collins. Esta es una de las canciones con el breakbeat más claro de la historia del breaking. Practica go-downs durante 3 minutos completos de la canción: cada vez que cae el snare, ejecuta un go-down diferente. El objetivo es hacer el go-down ANTES del snare — anticipar el beat — no después de escucharlo. Grábate y analiza si aterrizas en el acento o tarde.' }
    ],
    resources: [
      { type: 'video', title: 'Breaking Go-Downs Tutorial: Kneedrop, Spindown y Propeller', url: 'https://www.youtube.com/watch?v=LvSrDroGxQo', description: 'Tutorial de go-downs y transiciones del toprock al downrock en breaking' }
    ]
  },

  {
    id: 'breaking-nutricion',
    title: 'Nutrición y Bioenergética del B-Boy Profesional',
    description: 'Plan nutricional completo para el rendimiento en breaking: distribución de macronutrientes, micronutrientes críticos, hidratación y el timing de la nutrición antes y después del entrenamiento.',
    duration: '35 min',
    xpReward: 70,
    level: 'King',
    category: 'practica',
    prerequisites: ['breaking-fisiologia'],
    content: [
      { type: 'heading', content: 'El Breaking Exige una Nutrición de Atleta de Alto Rendimiento' },
      { type: 'diagram', content: 'Nutrición para B-Boys: plan de macronutrientes y timing para rendimiento óptimo', imageUrl: 'https://img.youtube.com/vi/-DO8_nCkE3M/maxresdefault.jpg' },
      { type: 'text', content: 'La dieta de un breaker profesional no difiere de la de un atleta de alto rendimiento. El bajo aporte energético (LEA — Low Energy Availability) es una preocupación común en la comunidad del breaking que puede derivar en fatiga crónica, mayor riesgo de fracturas por estrés y deterioro técnico gradual. Un b-boy que entrena 2-3 horas diarias sin cubrir sus requerimientos calóricos pierde músculo, reduce la densidad ósea y aumenta exponencialmente el riesgo de lesiones de muñeca y escafoides.' },
      { type: 'video_embed', content: 'Qué Deben Comer los Bailarines: Nutrición para Rendimiento', videoId: '-DO8_nCkE3M' },
      { type: 'heading', content: 'Distribución de Macronutrientes: La Base del Rendimiento' },
      { type: 'comparison', content: 'Requerimientos de macronutrientes para el B-Boy de entrenamiento intensivo', tableData: {
        header: ['Macronutriente', 'Requerimiento diario', 'Función en el breaking', 'Fuentes recomendadas'],
        rows: [
          ['Carbohidratos', '3-5 g por kg de peso corporal', 'Combustible primario del glucógeno muscular — el que alimenta los rounds de alta intensidad y los power moves explosivos', 'Arroz integral, quinoa, avena, boniato, frutas, pan de centeno'],
          ['Proteínas', '1.2-1.7 g por kg de peso corporal', 'Síntesis y reparación muscular después de sesiones de freezes, headspins y entrenamiento isométrico intenso', 'Pollo, pavo, pescado azul, huevos, legumbres, yogur griego, tofu'],
          ['Grasas saludables', '20-35% de las calorías totales', 'Producción hormonal (testosterona), absorción de vitaminas liposolubles, anti-inflamatorio para articulaciones', 'Aguacate, aceite de oliva virgen extra, frutos secos, semillas de chía, salmón'],
        ]
      }},
      { type: 'heading', content: 'Micronutrientes Críticos: Los que Más se Olvidan' },
      { type: 'text', content: 'Los micronutrientes son los nutrientes que más se descuidan en la dieta del bailarín/atleta urbano. Sin embargo, son directamente responsables de la salud ósea (crítica en un deporte con tanto impacto articular), de la recuperación muscular y de la función neurológica necesaria para la coordinación de movimientos complejos.' },
      { type: 'list', content: 'Micronutrientes críticos para el B-Boy y sus fuentes:', items: [
        'Hierro: Transporte de oxígeno a los músculos durante los rounds de alta intensidad. Deficiencia = fatiga crónica inexplicable. Fuentes: carne magra de res, espinacas, lentejas, semillas de calabaza. Consumir con vitamina C para aumentar absorción.',
        'Calcio: Densidad ósea — directamente relacionada con el riesgo de fracturas de escafoides y muñeca. Fuentes: yogur griego, leche, sardinas con espinas, brócoli, almendras.',
        'Vitamina D: Absorción del calcio y función muscular. Los breakers que entrenan en interiores constantemente son propensos a deficiencia. Fuentes: exposición solar 15-20 min diarios, salmón, huevos, suplementación si es necesario.',
        'Vitamina C: Síntesis de colágeno — directamente relacionada con la salud de tendones y ligamentos. Crítica para la recuperación de muñecas y tobillos. Fuentes: kiwi, naranja, pimiento rojo, fresas.',
        'Vitamina E: Antioxidante muscular que reduce el daño por radicales libres del ejercicio intenso. Fuentes: aceite de girasol, almendras, avellanas, espinacas.',
        'Magnesio: Relajación muscular y prevención de calambres durante sesiones largas. Fuentes: plátano, chocolate negro (+70%), legumbres, semillas de girasol.'
      ]},
      { type: 'heading', content: 'Hidratación: La Variable Más Subestimada' },
      { type: 'text', content: 'Una deshidratación de apenas el 2% del peso corporal reduce el rendimiento cognitivo y físico en un 10-20%. Para un breaker, esto se traduce en pérdida de coordinación en movimientos complejos, aumento del tiempo de reacción en batallas y mayor riesgo de calambres durante windmills o headspins prolongados.' },
      { type: 'formula', content: 'Protocolo de hidratación para sesiones de entrenamiento', formula: 'Base diaria: 3-4 litros de agua. Añadir 0.5L por cada hora de entrenamiento intenso. Bebida de rehidratación casera para sesiones >90 min: 1 litro de agua + 6 cucharaditas de azúcar + ½ cucharadita de sal. Esta fórmula previene calambres y mantiene el equilibrio electrolítico sin necesidad de bebidas deportivas industriales costosas.' },
      { type: 'heading', content: 'Timing de la Nutrición: Cuándo Comer es Tan Importante Como Qué Comer' },
      { type: 'comparison', content: 'Plan de nutrición pericompetición', tableData: {
        header: ['Momento', 'Objetivo', 'Qué comer', 'Qué evitar'],
        rows: [
          ['3-4 horas antes de entrenar', 'Carga de glucógeno muscular completa', 'Comida principal: arroz + proteína + verduras. Porción moderada de grasas saludables.', 'Alimentos muy ricos en grasa o fibra — enlentecen el vaciado gástrico y pueden causar malestar durante power moves.'],
          ['30-60 min antes de entrenar', 'Energía rápida sin saturar el estómago', 'Plátano, tostada con mantequilla de cacahuete, barrita de granola sin azúcar añadido, dátiles', 'Comidas copiosas. El estómago lleno durante headspins o windmills causa náuseas garantizadas.'],
          ['Durante la sesión (>90 min)', 'Mantener glucemia estable', 'Agua + pequeños aportes de carbohidratos rápidos: plátano, gel energético, fruta seca', 'Bebidas muy azucaradas o procesadas que causan pico/bajada de glucosa.'],
          ['Ventana post-entrenamiento (0-60 min)', 'Síntesis de proteína muscular + reposición de glucógeno', 'Batido de proteínas con leche + plátano, yogur griego con granola y frutas, leche con chocolate', 'Saltarse la comida post-entrenamiento — es el error que más retrasa la recuperación.'],
          ['Noche (2-3h antes de dormir)', 'Recuperación nocturna y síntesis proteica durante el sueño', 'Proteína de absorción lenta: caseína, requesón, yogur griego, leche templada', 'Carbohidratos simples o azúcar — interfieren con las hormonas de recuperación nocturna.'],
        ]
      }},
      { type: 'heading', content: 'Casos Específicos: Competición y Torneos Multi-Ronda' },
      { type: 'text', content: 'El día de un torneo es nutricional y logísticamente diferente al día de entrenamiento normal. Los breakers tienen que gestionar múltiples rondas con intervalos de descanso variables, frecuentemente en entornos donde el acceso a comida de calidad es limitado.' },
      { type: 'list', content: 'Protocolo nutricional para el día de competición:', items: [
        'Desayuno 3-4h antes: Carbohidratos complejos (avena, pan integral) + proteína moderada (huevos, yogur). Nada experimental — solo lo que tu cuerpo conoce.',
        'Snack entre rondas: Plátano + agua. Simple, rápido de digerir, no satura el estómago.',
        'Hidratación constante: Beber pequeños sorbos entre rondas incluso si no tienes sed. La sed ya indica deshidratación iniciada.',
        'Evitar azúcar procesada: Las bebidas energéticas o refrescos generan un pico de glucosa seguido de bajada que puede coincidir exactamente con tu ronda de semifinales.',
        'Post-competición: Independientemente del resultado, comer dentro de los 60 minutos posteriores al último round. El cuerpo necesita recuperación aunque la mente esté en otro lugar.'
      ]},
      { type: 'tip', content: 'El "peso de combate" en breaking: muchos b-boys jóvenes intentan adelgazar para mejorar su relación peso/potencia. Esto es correcto en teoría, pero el método importa. Perder peso mediante restricción calórica severa deteriora la masa muscular y aumenta el riesgo de lesión. La composición corporal óptima se logra con entrenamiento progresivo + nutrición adecuada, no con dietas restrictivas.' },
      { type: 'exercise', content: 'EJERCICIO PRÁCTICO: Durante una semana, lleva un diario nutricional simple. Escribe qué comes 1-2 horas antes de cada sesión de breaking y cómo te sientes durante la sesión (energía, calambres, concentración). Al final de la semana, identifica si hay correlaciones claras. Esta es la única manera de personalizar el protocolo nutricional a tu metabolismo específico.' }
    ],
    resources: [
      { type: 'video', title: 'What Should Dancers Eat? | Dance Nutrition Explained', url: 'https://www.youtube.com/watch?v=-DO8_nCkE3M', description: 'Nutrición para bailarines de alto rendimiento, aplicable al breaking' },
      { type: 'document', title: 'ISSN - Nutrición Deportiva para Artes Marciales y Deportes de Combate', url: 'https://jissn.biomedcentral.com/', description: 'Journal of the International Society of Sports Nutrition — estudios sobre suplementación y nutrición de rendimiento' }
    ]
  },

  {
    id: 'breaking-etica-cypher',
    title: 'Ética y Protocolo del Cypher: Las Reglas No Escritas',
    description: 'El código de conducta que rige el cypher y la batalla de breaking. No tocar al oponente, el biting, el call-out y el respeto como valor supremo de la cultura.',
    duration: '30 min',
    xpReward: 65,
    level: 'Writer',
    category: 'historia',
    prerequisites: ['breaking-historia'],
    content: [
      { type: 'heading', content: 'El Respeto Como Arquitectura Cultural' },
      { type: 'diagram', content: 'Cultura del cypher: etiqueta, respeto y reglas no escritas del breaking', imageUrl: 'https://img.youtube.com/vi/Y8IUMLIkPaI/maxresdefault.jpg' },
      { type: 'text', content: 'El breaking nació como alternativa a la violencia. El cypher — el círculo de baile donde ocurre la batalla — es un espacio sagrado gobernado por un código de conducta que ningún reglamento oficial escribe completamente pero que todo b-boy auténtico internaliza. Estas reglas no son arbitrarias: son el resultado de décadas de negociación cultural entre comunidades que usaban el baile como sustituto del conflicto físico. Violarlas no solo es una falta de respeto — es no entender la esencia de lo que estás haciendo.' },
      { type: 'video_embed', content: 'Battle Skills 101: cómo comportarse y responder en una batalla de Breaking', videoId: 'Y8IUMLIkPaI' },
      { type: 'heading', content: 'Las Cuatro Reglas Fundamentales del Cypher' },
      { type: 'list', content: 'Reglas no escritas que todo b-boy debe conocer e internalizar:', items: [
        '1. NO TOCAR AL OPONENTE: Cualquier contacto físico violento o agresivo está prohibido y resulta en descalificación inmediata. Más importante aún: el contacto involuntario o accidental debe ser reconocido inmediatamente con un gesto de respeto. El cypher es un espacio de combate simbólico — la fuerza física real lo destruye.',
        '2. NO ACAPARAR EL ESPACIO: El cypher es un lugar de intercambio colectivo. Entrar, ejecutar tu ronda con intensidad total, y salir para que el flujo continúe. Un b-boy que monopoliza el centro impidiendo que otros entren no entiende el cypher — y se gana el rechazo de toda la comunidad.',
        '3. PROHIBICIÓN DEL BITING: Copiar el estilo, los movimientos firma o las secuencias específicas de otro breaker en una batalla es considerado la falta más grave contra la integridad de la danza. El biting en una batalla equivale al plagio en la escritura — se penaliza con la pérdida inmediata de respeto de la comunidad, independientemente de quién lo haya visto o no.',
        '4. RESPUESTA AL CALL-OUT: En una batalla de desafío espontáneo (call-out), se debe respetar el turno y no interrumpir a los que están en el centro hasta que el reto concluya. Responder a un call-out es obligatorio; ignorarlo es señal de cobardía o de que el b-boy no está preparado para el nivel que afirma tener.'
      ]},
      { type: 'heading', content: 'El Biting: La Falta Imperdonable' },
      { type: 'text', content: 'El biting merece una explicación extendida porque es el concepto más malentendido por los principiantes. Existe una diferencia fundamental entre estudiar el estilo de otro b-boy (completamente aceptable y necesario) y replicar sus movimientos firma en una batalla (inaceptable). La primera es educación; la segunda es robo.' },
      { type: 'comparison', content: 'Estudio del estilo vs. biting: la línea que separa ambos', tableData: {
        header: ['Acción', '¿Es biting?', 'Por qué', 'Ejemplo'],
        rows: [
          ['Practicar el windmill de un b-boy admirado para desarrollar el tuyo propio', 'No', 'Aprendizaje técnico legítimo. El windmill no pertenece a nadie.', 'Estudiar los windmills de Ronnie para mejorar la técnica propia.'],
          ['Usar el mismo acento musical característico de otro b-boy en un cypher casual', 'Zona gris', 'Depende de la intención y el contexto. En cypher casual: aprendizaje. En batalla: cuestionable.', 'Copiar el "freeze con mirada fija al rival" de Menno.'],
          ['Ejecutar la secuencia de movimientos firma de otro b-boy en una batalla directa contra él', 'Biting flagrante', 'Es apropiarte del lenguaje propio de otra persona para derrotarla. La peor forma de deshonestidad.', 'Usar la combinación característica de footwork de Ken Swift en una batalla contra Ken Swift.'],
          ['Referenciar conscientemente un movimiento para "responder" al rival que lo acaba de hacer', 'No — es battle mode', 'Responder al vocabulario del rival con el mismo vocabulario pero superándolo es táctica de batalla honorable.', 'El rival hace un airchair → tú haces un airchair más limpio inmediatamente después.'],
        ]
      }},
      { type: 'heading', content: 'El Call-Out: El Desafío Directo' },
      { type: 'text', content: 'El call-out es el momento en que un b-boy señala directamente a otro en el cypher, iniciando una batalla improvisada sin formato oficial. Es uno de los gestos culturales más cargados de significado en el breaking: estás diciendo públicamente "creo que puedo superarte". Esta afirmación tiene consecuencias: si el que recibe el call-out acepta y gana, su estatus sube. Si el que lo hace pierde, debe hacerlo con gracia.' },
      { type: 'list', content: 'Protocolo del call-out:', items: [
        'El desafiante entra al cypher y señala claramente al retado — contacto visual directo, gesto explícito.',
        'El retado tiene la opción de aceptar (entrando al cypher a responder) o declinar (asintiendo con la cabeza y apartándose).',
        'Declinar un call-out es culturalmente aceptable si hay una razón legítima (lesión, incompatibilidad de niveles obvios) pero reduce el estatus social del que declina.',
        'El desafiante ejecuta su ronda primero. El retado responde. El público del cypher decide informalmente quién ganó.',
        'Al final de la batalla, ambos deben saludarse — choque de puños, abrazo — independientemente del resultado. El respeto post-batalla es obligatorio.'
      ]},
      { type: 'heading', content: 'La Actitud en el Cypher: Confianza vs. Arrogancia' },
      { type: 'text', content: 'Existe una diferencia capital entre la confianza — que es una fortaleza en la batalla — y la arrogancia, que es una falta de respeto hacia la comunidad. La confianza significa que entras al cypher sabiendo lo que vales, que ejecutas con plena convicción, que no te disculpas por ocupar el espacio. La arrogancia significa despreciar a otros b-boys, reírse de los errores del rival, o actuar como si las reglas del cypher no aplicasen a ti.' },
      { type: 'quote', content: '"El breaking nos enseñó que puedes ser el más duro de la sala sin tener que demostrar que eres el más duro de la sala. Tu baile lo demuestra. Las palabras sobran." — Crazy Legs, Rock Steady Crew' },
      { type: 'tip', content: 'La mejor manera de aprender el protocolo del cypher no es leerlo sino vivirlo. Ve a cyphers locales sin competir las primeras veces: solo observa. Observa quién es respetado y por qué. Observa cómo entran los breakers más experimentados, cómo se saludan, cómo responden a los call-outs. El protocolo se absorbe por osmosis cultural antes de que sea necesario aplicarlo.' },
      { type: 'exercise', content: 'EJERCICIO CULTURAL: La próxima vez que asistas a un cypher o jam de breaking, proponte documentar 5 momentos donde se aplica el protocolo cultural: un saludo post-batalla, una respuesta a un call-out, un momento donde alguien da espacio para que otro entre, un elogio a un rival después de un movimiento bien ejecutado. Escribe qué gestos específicos se usaron para comunicar respeto. Esto es etnografía de la cultura — la base del conocimiento auténtico.' }
    ],
    resources: [
      { type: 'video', title: 'Battle Skills 101: Cypher Etiquette y Cómo Responder en Batalla', url: 'https://www.youtube.com/watch?v=Y8IUMLIkPaI', description: 'Fundamentos del comportamiento correcto en el cypher y la batalla' },
      { type: 'video', title: 'Historia del Breaking: La Cultura del Cypher Explicada', url: 'https://www.youtube.com/watch?v=GTMtoye9UCY', description: 'Contexto cultural del cypher desde sus orígenes en el Bronx' }
    ]
  },

  {
    id: 'breaking-espana',
    title: 'El Breaking en España: De las Bases Americanas a París 2024',
    description: 'Historia del breaking ibérico: la llegada del hip hop a través de las bases militares estadounidenses, la construcción de la escena local y los referentes españoles en la élite mundial.',
    duration: '35 min',
    xpReward: 70,
    level: 'Writer',
    category: 'historia',
    prerequisites: ['breaking-historia'],
    content: [
      { type: 'heading', content: 'El Camino del Bronx a la Península Ibérica' },
      { type: 'diagram', content: 'Contexto general: La Historia del Breaking (Parte 1), antes de profundizar en el caso español', imageUrl: 'https://img.youtube.com/vi/GTMtoye9UCY/maxresdefault.jpg' },
      { type: 'text', content: 'La historia del breaking en España no puede entenderse sin su contexto geopolítico específico. A diferencia de la mayoría de países europeos donde la cultura hip hop llegó a través de los medios de comunicación, en España tuvo un vector único: las bases militares estadounidenses. Las bases de Torrejón de Ardoz (Madrid), Morón de la Frontera (Sevilla) y Rota (Cádiz) albergaban miles de militares y sus familias, muchos de ellos afroamericanos y latinos que habían crecido rodeados de la cultura hip hop neoyorquina.' },
      { type: 'video_embed', content: 'Contexto general: La Historia del Breaking (Parte 1), antes de profundizar en el caso español', videoId: 'GTMtoye9UCY' },
      { type: 'heading', content: 'Las Bases Militares: El Primer Epicentro (1983-1988)' },
      { type: 'text', content: 'A principios de los años 80, los soldados jóvenes de las bases de Torrejón y Rota comenzaron a organizar block parties en los alrededores de las instalaciones que replicaban lo que conocían del Bronx y del sur de los Ángeles. Los jóvenes españoles de los barrios adyacentes — muchos de ellos de comunidades marginales en los extrarradios de Madrid y Cádiz — observaban y aprendían. Esta transmisión directa, de persona a persona, sin intermediarios mediáticos, garantizó que el breaking llegara a España con su dimensión cultural intacta, no como un producto de entretenimiento sino como una forma de vida.' },
      { type: 'text', content: 'El programa de televisión "La edad de Oro" (1983-1985), emitido por TVE y dirigido por Paloma Chamorro, fue el primer escaparate televisivo del hip hop en España. Su impacto fue extraordinario: jóvenes de Madrid, Barcelona, Bilbao y Valencia vieron por primera vez a b-boys actuando, a DJs scratching y a MCs rimando. Para muchos, fue el momento fundacional. La generación que creció viendo "La edad de Oro" construyó la primera escena hip hop española.' },
      { type: 'timeline', content: 'Cronología del breaking en España', timelineEvents: [
        { year: 1983, event: '"La edad de Oro" en TVE retransmite actuaciones de b-boys y DJs. Primera exposición masiva del hip hop en España.' },
        { year: 1984, event: 'Formación de las primeras crews en Madrid y Barcelona. Los barrios de Vallecas, Carabanchel y el área metropolitana de Madrid son los primeros epicentros.' },
        { year: 1986, event: 'Creación de las primeras asociaciones culturales de hip hop en España. El breaking se organiza institucionalmente por primera vez.' },
        { year: 1990, event: 'Participación de breakers españoles en las primeras ediciones de Battle of the Year (Alemania). La escena española entra en contacto con el circuito europeo.' },
        { year: 1995, event: 'Explosión de las academias de breaking en las grandes ciudades. El hip hop se enseña por primera vez en formato de escuela.' },
        { year: 2000, event: 'Los b-boys españoles comienzan a aparecer en campeonatos europeos. Surge la primera generación que compite a nivel internacional con regularidad.' },
        { year: 2018, event: 'El breaking entra en los Juegos Olímpicos de la Juventud (Buenos Aires). Los federados españoles inician el proceso de integración en el sistema WDSF.' },
        { year: 2024, event: 'Breaking en los Juegos Olímpicos de París. España tiene representación oficial en el proceso clasificatorio olímpico.' }
      ]},
      { type: 'heading', content: 'La Geografía del Breaking Español' },
      { type: 'text', content: 'El breaking en España no se desarrolló de forma homogénea. Cada región desarrolló una identidad propia influenciada por su contexto social y cultural específico.' },
      { type: 'list', content: 'Los epicentros regionales del breaking en España:', items: [
        'Madrid: El epicentro histórico. Comunidades de Vallecas, Carabanchel y Villaverde fueron los primeros territorios donde el breaking arraigó. La influencia de las bases militares cercanas (Torrejón) fue directa. La escena madrileña mezcló desde el principio influencias americanas directas con la cultura obrera del extrarradio.',
        'Cataluña: Barcelona desarrolló una escena que integró rápidamente las influencias europeas (especialmente alemanas y francesas) con la cultura latinoamericana presente en la ciudad. El festival Sonar y la escena electronic también influyeron en cómo el breaking se desarrolló allí — más orientado al performance artístico.',
        'País Vasco: La escena vasca, influenciada por el movimiento punk/rock que ya existía en la región, desarrolló un breaking especialmente comprometido políticamente. La cultura hip hop vasca siempre tuvo una dimensión de identidad cultural propia que se expresó también en el breaking.',
        'Valencia y la Comunitat Valenciana: Con acceso al puerto y más conexión con el Mediterráneo, la escena valenciana absorbió influencias de la escena italiana y francesa, desarrollando un estilo con fuerte componente visual y artístico.'
      ]},
      { type: 'heading', content: 'El Breaking Iberoamericano y la Conexión Latinoamericana' },
      { type: 'text', content: 'La relación entre el breaking español y el latinoamericano es de influencia bidireccional. En los años 90, la comunidad latinoamericana que emigraba a España — especialmente de Ecuador, Colombia, República Dominicana y Perú — trajo sus propias tradiciones de danza urbana y enriqueció la escena local. Barrios como Lavapiés en Madrid se convirtieron en puntos de fusión donde el breaking interactuaba con el reggaetón, la salsa y la cumbia, produciendo un estilo distintivamente iberoamericano que mezcla el vocabulario técnico del breaking con la musicalidad latina.' },
      { type: 'heading', content: 'La Profesionalización: De la Calle a la Academia y al Olimpismo' },
      { type: 'text', content: 'La entrada del breaking en los Juegos Olímpicos generó en España un proceso de institucionalización acelerado. La Federación Española de Danzas y Bailes Deportivos (FEDBD) asumió la tutela del breaking como disciplina deportiva, creando un sistema de competición nacional que alimenta el proceso clasificatorio olímpico. Este proceso es polémico dentro de la comunidad breaking española: muchos breakers de la generación fundacional ven la federación deportiva como una amenaza a la autenticidad cultural, mientras que los más jóvenes ven en el olimpismo una oportunidad de profesionalización y reconocimiento.' },
      { type: 'quote', content: '"El breaking llegó a España de la mano de soldados americanos y de películas de VHS. Pero lo que se construyó aquí, con nuestros barrios y nuestra música, ya es nuestro. El breaking español tiene su propio ADN." — Testimonio de un b-boy de la primera generación, Madrid, 1997.' },
      { type: 'tip', content: 'Para comprender el breaking iberoamericano en profundidad, busca las jams y cyphers locales de tu ciudad. La historia oral del breaking — los relatos de los b-boys de la primera generación sobre cómo llegó la cultura a su barrio — es insustituible y complementa cualquier información escrita o audiovisual.' },
      { type: 'exercise', content: 'INVESTIGACIÓN LOCAL: Investiga la historia del breaking en tu ciudad o región. Preguntas guía: ¿Cuándo llegó el breaking? ¿Quiénes fueron los primeros b-boys? ¿Qué espacios (parques, centros cívicos, calles) fueron los primeros cyphers? Si puedes, entrevista a un b-boy de la primera generación local — su testimonio oral es historia viva que no aparece en ningún libro.' }
    ],
    resources: [
      { type: 'video', title: 'La Historia del Breaking (Parte 1)', url: 'https://www.youtube.com/watch?v=GTMtoye9UCY', description: 'Repaso general de los orígenes del breaking, contexto previo recomendado antes de profundizar en el caso español' },
      { type: 'video', title: 'El breakdance se convierte en deporte olímpico oficial', url: 'https://www.youtube.com/watch?v=atRgAuBLM5Q', description: 'Reportaje sobre el debut del breaking como disciplina olímpica en París 2024, el hito que menciona esta lección' }
    ]
  },

  {
    id: 'breaking-menno-psicologia',
    title: 'La Psicología de Élite: El Battle Breakthrough de Menno',
    description: 'Las herramientas mentales del b-boy más laureado del mundo: Memory Castle, Targeting, gestión de la energía en torneos largos y el arte de pescar movimientos desde el error.',
    duration: '40 min',
    xpReward: 100,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['breaking-batalla-estrategia', 'breaking-trivium'],
    content: [
      { type: 'heading', content: 'El Campeón No es Solo el Más Técnico' },
      { type: 'diagram', content: 'Bboy Menno: preparación mental y estrategia de élite para campeonatos mundiales de breaking', imageUrl: 'https://img.youtube.com/vi/-ZzM4tCwghM/maxresdefault.jpg' },
      { type: 'text', content: 'Menno van Gorp es el b-boy más galardonado en la historia competitiva del breaking: tres veces campeón del Red Bull BC One (2014, 2017, 2019), múltiples veces ganador del Battle of the Year y uno de los favoritos en el circuito olímpico. Su dominio técnico es extraordinario, pero los propios competidores que han bailado contra él señalan algo diferente: su preparación mental. Menno no improvisa bajo presión — opera desde un sistema de herramientas psicológicas que le permiten rendir al máximo cuando el resto colapsa.' },
      { type: 'video_embed', content: 'Bboy Menno: preparación mental, estrategia de batalla y filosofía de élite', videoId: '-ZzM4tCwghM' },
      { type: 'heading', content: 'Memory Castle: Recordar Bajo Presión Extrema' },
      { type: 'text', content: 'El "Memory Castle" (Palacio de la Memoria) es una técnica de memoria cognitiva adaptada por Menno al contexto de la batalla. En un torneo de alto nivel, un b-boy puede enfrentarse a 6-8 batallas en un día, con intervalos de descanso variables. Bajo la presión extrema de una final, el estrés hormonal (cortisol, adrenalina) interfiere directamente con la memoria de trabajo, haciendo que los sets más complejos "se borren" del acceso consciente exactamente cuando más se necesitan.' },
      { type: 'text', content: 'La solución de Menno: no memorizar sets completos como secuencias rígidas, sino construir un "palacio de la memoria" donde cada "habitación" contiene una combinación, un freeze o un momento musical específico. Bajo presión, en lugar de intentar recordar una secuencia lineal (que puede romperse si olvidas el paso 4), recorre el palacio mental y selecciona qué habitación visitar según lo que está haciendo el rival y lo que está tocando el DJ.' },
      { type: 'list', content: 'Cómo construir tu Memory Castle para breaking:', items: [
        '1. Identifica tus 5 freezes de mayor impacto y mayor consistencia. Estos son 5 "habitaciones" fijas del palacio.',
        '2. Identifica tus 3 combinaciones de footwork más características. Tres habitaciones más.',
        '3. Identifica tus power moves más fiables — los que salen al 90%+ bajo fatiga. Más habitaciones.',
        '4. Asigna a cada elemento un "disparador" musical específico: cierto tipo de beat, cierto acento, cierto cambio de sección. El disparador es la llave de la habitación.',
        '5. Practica el acceso aleatorio: en sesión libre, pide a alguien que cambie la música inesperadamente. Tú debes acceder instantáneamente a la habitación correcta del palacio sin pensar.',
        '6. El palacio se expande con el tiempo: cada nuevo elemento que dominas al 90% merece su habitación. Nunca añadas algo al palacio que no puedas ejecutar bajo fatiga real.'
      ]},
      { type: 'heading', content: 'Targeting: Los Freezes Como Declaraciones Directas' },
      { type: 'text', content: 'El "Targeting" es la técnica de ejecutar los movimientos más impactantes — especialmente los freezes de mayor dificultad — mirando fijamente al oponente. Esta técnica tiene un doble efecto: psicológico y semiótico. Psicológicamente, interrumpe la concentración del rival y le envía una señal de dominio. Semióticamete, le dice al juez y al público "hice esto con plena conciencia de que él estaba mirando — y no me importa".' },
      { type: 'text', content: 'El targeting mal ejecutado, sin embargo, se convierte en arrogancia vacía. Si el freeze que ejecutas mirando al rival tiene un error técnico o no está limpio, el efecto se invierte: en lugar de intimidar, das información al rival sobre dónde están tus limitaciones. Menno insiste en que el targeting solo debe usarse con movimientos que puedas ejecutar perfectamente al 95%+ incluso bajo la máxima presión nerviosa.' },
      { type: 'comparison', content: 'Targeting efectivo vs. targeting contraproducente', tableData: {
        header: ['Tipo', 'Característica', 'Efecto en batalla', 'Cuándo usarlo'],
        rows: [
          ['Targeting efectivo', 'Freeze limpio, sin oscilación, mirada sostenida al rival, acento musical perfecto', 'Intimidación real. El rival debe responder a algo que percibe como superior.', 'Solo cuando el movimiento está al 95%+ de consistencia bajo presión.'],
          ['Targeting con gesto cultural (burn)', 'Movimiento de toprock o footwork seguido de señalar al rival', 'Declaración de combate, muy valorada en cyphers auténticos', 'Cuando sientes que tienes control total de la batalla — es una declaración de victoria.'],
          ['Targeting en el momento incorrecto', 'Freeze con oscilación o error técnico + mirada al rival', 'El rival y los jueces ven el error amplificado por la intención de targeting', 'Nunca. Si hay duda sobre la calidad de la ejecución, no targets.'],
          ['Targeting constante sin variación', 'Mirar al rival en cada freeze de forma mecánica y sin musicalidad', 'Se vuelve predecible y pierde su efecto intimidatorio rápidamente', 'El targeting debe ser selectivo para ser poderoso — un freeze targeting vale más que diez.'],
        ]
      }},
      { type: 'heading', content: 'Gestión de la Energía en Torneos de Múltiples Días' },
      { type: 'text', content: 'Los torneos internacionales de breaking frecuentemente se extienden a lo largo de dos o tres días, con clasificaciones el día 1, cuartos y semifinales el día 2, y la final el día 3. La gestión de la energía — física, cognitiva y emocional — a lo largo de este arco temporal es una habilidad que Menno ha convertido en parte central de su preparación.' },
      { type: 'list', content: 'Principios de gestión de energía en torneos largos (metodología Menno):', items: [
        'Ser "más fuerte" a medida que avanza la competición: el objetivo no es llegar a la final con mucha energía — es llegar a la final siendo más fuerte que en las rondas anteriores. Esto requiere reserva deliberada en las primeras rondas.',
        'El entrenamiento bajo fatiga acumulada es la única preparación real: en los meses previos a un torneo importante, entrenar específicamente en estado de fatiga — después de una sesión ya realizada, o en el día 3 de un bloque intensivo — para que el cuerpo aprenda a rendir en ese estado.',
        'Recuperación entre batallas: 20 minutos de reposo completo (tumbado, no de pie), hidratación activa y reposición de carbohidratos simples entre batallas de un mismo día.',
        'Separación cognitiva: después de una batalla ganada, "cerrar" esa batalla mentalmente y no pensar en ella. Toda la energía cognitiva disponible se orienta hacia el siguiente rival, no hacia analizar el pasado.',
        'Sueño como herramienta de rendimiento: en torneos de múltiples días, dormir lo suficiente la noche entre jornadas es tan importante como el entrenamiento. La consolidación de memoria motora ocurre durante el sueño — lo que practicaste se asienta mientras duermes.'
      ]},
      { type: 'heading', content: 'Aceptación del Error: Pescar Nuevos Movimientos desde el Fallo' },
      { type: 'text', content: 'Uno de los conceptos más contraculturales del battle breakthrough de Menno es la "aceptación del error". En la mentalidad convencional de competición, el error es una catástrofe que interrumpe el set y da ventaja al rival. En la visión de Menno, el error es una oportunidad de demostrar algo que ningún set perfecto puede demostrar: que tienes suficiente control técnico y creatividad para integrar el fallo en una nueva transición y continuar sin perder el hilo musical.' },
      { type: 'text', content: 'Esta habilidad — "pescar" nuevos movimientos desde la posición accidental en que el error te dejó — es lo que los jueces llaman "control total del cuerpo". Un b-boy que cae de un windmill puede intentar recuperarse nerviosamente o puede desde esa posición inesperada en el suelo iniciar una secuencia de footwork completamente nueva que nadie esperaba. La segunda opción transforma el error en creatividad visible.' },
      { type: 'quote', content: '"Cuando cometes un error en una batalla, tienes una fracción de segundo para decidir si ese error define tu round o si tú defines ese error. Los campeones siempre eligen lo segundo." — Menno van Gorp' },
      { type: 'practice_routine', content: 'Plan de entrenamiento para desarrollar las 4 herramientas mentales', routineItems: [
        { step: 'Memory Castle — Semanas 1-4', duration: '15 min semanales de mapeo mental', notes: 'Cataloga tus movimientos en "habitaciones". Practica acceso aleatorio con cambios de música inesperados.' },
        { step: 'Targeting — Práctica diaria integrada', duration: 'Cada sesión: 10 min de freezes con targeting', notes: 'Selecciona UN freeze. Practícalo con targeting hasta que sea al 95% de consistencia. No uses targeting en movimientos que no estén a ese nivel.' },
        { step: 'Aceptación del error — Ejercicio semanal', duration: '20 min por sesión, 1 vez/semana', notes: 'Practica "crash and continue": ejecuta un windmill deliberadamente mal parado y continúa con footwork sin pausa. El objetivo es que el error sea invisible para el observador.' },
        { step: 'Gestión de energía — Simulacro mensual', duration: 'Sesión completa de 4 horas', notes: 'Simula un torneo de un día: calentamiento + 4 batallas con descansos de 20 min entre ellas. Mantén intensidad máxima en cada "batalla" incluso en la cuarta.' },
      ]},
      { type: 'warning', content: 'Las herramientas mentales de Menno solo funcionan si la base técnica es sólida. El Memory Castle es inútil si no tienes movimientos al 90%+. El targeting es contraproducente si los freezes no son consistentes. La aceptación del error solo es posible si dominas suficientes transiciones alternativas. Trabaja la técnica primero, las herramientas mentales sobre esa base.' },
      { type: 'exercise', content: 'EJERCICIO DE BATTLE BREAKTHROUGH: Grábate durante una sesión de práctica libre de 20 minutos. Sin interrupciones, sin paradas para corregirte. Al terminar, cuenta: (a) cuántos errores técnicos tuviste, (b) en cuántos de esos errores lograste continuar sin pausa visible, (c) en cuántos el error te "detuvo" completamente. El objetivo a largo plazo es que el ratio (b)/(a) sea superior al 80%. Esto es lo que Menno llama "control total del cuerpo".' }
    ],
    resources: [
      { type: 'video', title: 'Bboy Menno - Filosofía de Entrenamiento y Preparación Mental', url: 'https://www.youtube.com/watch?v=-ZzM4tCwghM', description: 'Menno van Gorp explica su sistema de preparación mental para campeonatos mundiales' },
      { type: 'video', title: 'Red Bull BC One Final - Menno vs. El Mundo', url: 'https://www.youtube.com/watch?v=8uLXqNcXn3k', description: 'Análisis de las técnicas de batalla y targeting de Menno en competición real' }
    ]
  },

  {
    id: 'breaking-pedagogia',
    title: 'Metodología Pedagógica: Enseñar Breaking a la Nueva Generación',
    description: 'Diseño curricular y técnicas de enseñanza para instructores de breaking: separar creación de evaluación, la Transmutación, Decoraciones y el análisis de video como herramienta pedagógica.',
    duration: '45 min',
    xpReward: 110,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['breaking-batalla-estrategia', 'breaking-trivium'],
    estimatedPracticeTime: '6 meses de práctica pedagógica supervisada',
    content: [
      { type: 'heading', content: 'El Instructor como Arquitecto del Potencial Humano' },
      { type: 'diagram', content: 'Metodología de enseñanza del Breaking: pedagogía innovadora para instructores profesionales', imageUrl: 'https://img.youtube.com/vi/fHiajoz9T2A/maxresdefault.jpg' },
      { type: 'text', content: 'La enseñanza del breaking requiere una estructura pedagógica que combine la técnica rigurosa con la libertad creativa. El error más frecuente de los instructores sin formación pedagógica es aplicar al breaking la misma metodología que funcionaría para enseñar matemáticas o natación: corrección constante, evaluación permanente, estándarización de los movimientos. Esta metodología mata la creatividad — el recurso más valioso del breaking — antes de que pueda desarrollarse.' },
      { type: 'video_embed', content: 'Cómo enseñar breaking a principiantes: metodología de iniciación al b-boying', videoId: 'fHiajoz9T2A' },
      { type: 'heading', content: 'El Principio Fundamental: Separar Creación de Evaluación' },
      { type: 'text', content: 'El principio pedagógico más importante en la enseñanza del breaking es la separación temporal y contextual del acto de creación del acto de evaluación. Durante las fases de improvisación, exploración y práctica libre, el instructor debe suprimir completamente la evaluación externa y permitir que las ideas fluyan sin juicios internos ni externos. La corrección técnica se realiza en un momento separado, usando análisis de video, no interrupciones en tiempo real.' },
      { type: 'comparison', content: 'Pedagogía convencional vs. pedagogía de breaking', tableData: {
        header: ['Aspecto', 'Pedagogía convencional', 'Pedagogía de breaking efectiva'],
        rows: [
          ['Corrección del error', 'Interrupción inmediata del movimiento para corregir', 'Observar → dejar terminar la secuencia → análisis en video posterior'],
          ['Evaluación de progreso', 'Comparación con un estándar fijo externo', 'Comparación del alumno consigo mismo en el tiempo'],
          ['Creatividad', 'Dentro de los límites técnicos definidos por el instructor', 'Libertad total durante fases de improvisación; técnica en fases separadas'],
          ['Error técnico', 'Fracaso que se debe corregir inmediatamente', 'Información sobre dónde está el límite actual del alumno — no un fracaso'],
          ['Rol del instructor durante la práctica libre', 'Supervisión activa con feedback constante', 'Observación silenciosa; el feedback se entrega en la sesión de análisis'],
        ]
      }},
      { type: 'heading', content: 'La Transmutación: Crear Infinito desde Uno' },
      { type: 'text', content: 'La "Transmutación" es el concepto pedagógico más poderoso para desarrollar la originalidad del alumno. La premisa es simple: cambiar UN solo detalle de un movimiento existente genera una variación completamente nueva. Aplicado consistentemente, este principio permite a un alumno con un vocabulario técnico limitado crear un estilo personal rico y diverso.' },
      { type: 'list', content: 'Dimensiones de la Transmutación aplicadas al breaking:', items: [
        'Velocidad: El mismo 6-step ejecutado al doble de velocidad es un movimiento diferente con un significado diferente en el contexto de la batalla.',
        'Dirección: Un windmill que comienza hacia la izquierda en lugar de la derecha crea un efecto visual completamente diferente.',
        'Nivel: Una transición de footwork que normalmente ocurre a nivel de suelo ejecutada parcialmente elevando las caderas se convierte en un nuevo elemento.',
        'Tempo: Ejecutar un freeze exactamente 1 tiempo antes o después del snare cambia completamente su musicalidad e impacto.',
        'Combinación: Fusionar el final de un movimiento con el inicio de otro que normalmente no van juntos crea un combo único. Esta es la fuente de la mayoría de los "moves firma" de los grandes b-boys.',
        'Contexto: El mismo backspin ejecutado como inicio de un set vs. como respuesta directa a un rival tiene significados completamente diferentes — esto es transmutación contextual.'
      ]},
      { type: 'heading', content: 'Las Decoraciones: Amplificando el Movimiento con Miembros Libres' },
      { type: 'text', content: 'Las "Decoraciones" son gestos añadidos con los miembros que no están cargando peso — los brazos durante un footwork, el brazo libre durante un freeze, los pies durante un power move. Estos gestos no son movimientos técnicos en sí mismos — son capas adicionales de expresión artística que añaden personalidad e intención al vocabulario base.' },
      { type: 'list', content: 'Tipos de decoraciones y su función expresiva:', items: [
        'Decoraciones de brazos en footwork: Mientras los pies dibujan el patrón del 6-step, los brazos pueden realizar gestos de combate (herencia del uprocking), movimientos de popping o simplemente ampliar el espacio visual del bailarín.',
        'Head nods y gestos faciales: La cara es el instrumento más expresivo del cuerpo y el más ignorado en la pedagogía técnica del breaking. Enseñar a los alumnos a "activar" la expresión facial durante los freezes transforma completamente la presencia escénica.',
        'Mirada: A dónde miras durante un freeze define su significado. Mirada al suelo = introspección. Mirada al rival = targeting. Mirada al público = comunión. Los alumnos deben practicar las tres intenciones conscientemente.',
        'Postura del torso en toprock: El mismo Indian Step con el pecho abierto hacia afuera vs. contraído hacia adentro comunica cosas completamente diferentes sobre el estado mental del b-boy.',
        'Énfasis rítmico adicional: Un golpe sutil de hombro en el snare añadido a cualquier movimiento base lo conecta más claramente a la música y amplifica su musicalidad percibida.'
      ]},
      { type: 'heading', content: 'El Análisis de Video: La Herramienta Pedagógica Insustituible' },
      { type: 'text', content: 'El análisis de video es la herramienta pedagógica más poderosa disponible para el instructor de breaking moderno. El cerebro del alumno tiene un "mapa interno" de cómo se mueve que frecuentemente no corresponde a la realidad observable. Ver en video lo que realmente está haciendo — comparado con lo que cree estar haciendo — es a menudo la experiencia pedagógica más transformadora posible.' },
      { type: 'list', content: 'Protocolo de análisis de video para sesiones de instrucción:', items: [
        'Grabación sin interferencia: Grabar siempre sin que el alumno sepa exactamente cuándo se está filmando. La consciencia de la cámara altera el comportamiento.',
        'Primera visión sin pausa: Ver el video completo una vez sin interrupciones. Primera impresión.',
        'Segunda visión frame by frame en los momentos críticos: Identificar el frame exacto donde ocurre el error técnico (no antes, no después).',
        'Comparación con referencia: Mostrar al alumno el mismo movimiento ejecutado por un b-boy de nivel superior — no para que lo copie, sino para que tenga un marco visual de referencia.',
        'Autoevaluación antes del feedback del instructor: Pedir al alumno que identifique él mismo qué salió mal antes de dar el feedback. Desarrolla el "ojo crítico interno".',
        'Documentar el progreso: Guardar videos de diferentes momentos del proceso de aprendizaje. Ver la evolución en el tiempo es el motivador más poderoso disponible.'
      ]},
      { type: 'heading', content: 'Propuesta Curricular por Niveles: Del Principiante al Profesional' },
      { type: 'comparison', content: 'Estructura pedagógica del programa de breaking por niveles', tableData: {
        header: ['Nivel', 'Duración estimada', 'Contenidos principales', 'Criterio de avance'],
        rows: [
          ['Inicial (Cimentación)', '3-6 meses', 'Historia y cultura Hip Hop. Toprock básico (Indian Step, Cross Step). Footwork básico (6-step, 3-step). Freezes fundamentales (baby freeze, headstand). Introducción al ritmo y compás.', 'Ejecución fluida del 6-step completo + Indian Step musical + baby freeze sin oscilación.'],
          ['Intermedio (Desarrollo)', '6-12 meses', 'Go-downs dinámicos. Power moves básicos (windmills, backspins). Hilos (threading) y variaciones de footwork. Fuerza de core y flexibilidad. Cyphers amistosos.', 'Windmill de 3+ rotaciones + go-down musical + 2 variaciones propias del 6-step.'],
          ['Avanzado (Especialización)', '12-24 meses', 'Power moves de alta complejidad (flares, airflares, 1990s). Desarrollo de movimientos firma. Estrategia de batalla y psicología de competición. Análisis de video propio.', 'Flare de 2+ rotaciones + freeze de alto impacto + participación regular en batallas locales.'],
          ['Profesional (Maestría)', '24+ meses', 'Metodología de enseñanza y anatomía aplicada. Gestión de carrera y marketing digital. Preparación para el sistema de juzgamiento WDSF. Prácticas en compañías o producciones audiovisuales.', 'Capacidad de enseñar nivel inicial/intermedio de forma autónoma + actuación en evento de nivel nacional.'],
        ]
      }},
      { type: 'tip', content: 'El error pedagógico más costoso en la enseñanza del breaking es avanzar a un alumno de nivel antes de que haya consolidado el nivel actual. Un breaker que pasa al intermedio sin dominar el 6-step fluido ni el go-down musical construye sobre arena. Los cimientos débiles colapsan bajo el peso de la complejidad técnica de los levels avanzados, y la corrección posterior es mucho más costosa que la consolidación original.' },
      { type: 'exercise', content: 'PRÁCTICA PEDAGÓGICA: Diseña una clase de 60 minutos para un alumno de nivel inicial (primer mes). Especifica: (a) estructura de tiempos (calentamiento, técnica, práctica libre, análisis), (b) qué movimientos enseñas y en qué orden, (c) cómo aplicas el principio de separación creación/evaluación, (d) qué criterio usas para determinar si el alumno está listo para avanzar al siguiente elemento. Si tienes acceso a un alumno real, implementa la clase y documenta los resultados.' }
    ],
    resources: []
  },
]

export function getBreakingLessons(): Lesson[] {
  return BREAKING_LESSONS
}

export function getBreakingLessonById(id: string): Lesson | undefined {
  return BREAKING_LESSONS.find(l => l.id === id)
}
