// Sistema de Formación Hip Hop - Basado en curriculum académico experto
// Recursos 100% gratuitos - Nivel de dificultad alto

export interface Lesson {
  id: string
  title: string
  description: string
  duration: string
  xpReward: number
  level: 'Toy' | 'Writer' | 'King' | 'Legend'
  content: LessonContent[]
  resources: Resource[]
}

export interface LessonContent {
  type: 'text' | 'heading' | 'list' | 'quote' | 'tip' | 'exercise' | 'warning'
  content: string
  items?: string[]
}

export interface Resource {
  type: 'video' | 'document' | 'tool' | 'archive' | 'documentary'
  title: string
  url: string
  description?: string
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  difficulty: 'basic' | 'intermediate' | 'advanced' | 'expert'
}

export interface BranchLessons {
  branchId: string
  lessons: Lesson[]
  quizQuestions: QuizQuestion[]
}

export const BRANCH_LESSONS: BranchLessons[] = [
  {
  branchId: 'knowledge',
  lessons: [
    {
      id: 'knowledge-quinto-elemento',
      title: 'El Quinto Elemento: Knowledge of Self',
      description: 'Comprende por qué Afrika Bambaataa codificó el Knowledge como el elemento que cohesiona toda la cultura Hip Hop y transforma practicantes en agentes de cambio cultural.',
      duration: '20 min',
      xpReward: 50,
      level: 'Toy',
      content: [
        {
          type: 'heading',
          content: 'El Knowledge: El Elemento Cohesionador'
        },
        {
          type: 'text',
          content: 'Afrika Bambaataa, padrino fundador del Hip Hop, codificó el Knowledge (Conocimiento) como el "quinto elemento" de la cultura. Este no es simplemente información académica, sino la conciencia que transforma la práctica técnica en expresión cultural con propósito.'
        },
        {
          type: 'quote',
          content: '"Sin Knowledge, el MC es solo un hablador rítmico, el B-boy un acróbata sin propósito, el escritor de graffiti un simple vándalo." - Afrika Bambaataa'
        },
        {
          type: 'text',
          content: 'El Knowledge se manifiesta en dos dimensiones fundamentales: el "Knowledge of Self" (Conocimiento de Uno Mismo) y la "Environmental Consciousness" (Conciencia Ambiental). Estas dimensiones transforman a los practicantes de participantes pasivos a agentes activos del cambio cultural.'
        },
        {
          type: 'list',
          content: 'Manifestaciones del Knowledge:',
          items: [
            'DJing: De manipular discos a ser arquitecto sónico de la comunidad',
            'MCing: De rimar palabras a ser cronista y poeta de la realidad urbana',
            'Breaking: De movimientos acrobáticos a danza de resistencia y expresión corporal consciente',
            'Graffiti: De pintar paredes a reclamar espacios públicos con mensaje artístico',
            'Knowledge: El pegamento espiritual que da significado a todos los elementos'
          ]
        },
        {
          type: 'text',
          content: 'El Knowledge no es decorativo ni opcional. Es la diferencia entre arte comercial vacío y cultura viva que responde a condiciones materiales de existencia. Es lo que convierte el Hip Hop en metodología de supervivencia y autorrealización en contextos de marginalización sistémica.'
        },
        {
          type: 'tip',
          content: 'El verdadero practicante de Hip Hop estudia la historia, comprende el contexto social de nacimiento de la cultura, y aplica esa conciencia en su práctica diaria.'
        },
        {
          type: 'heading',
          content: 'Los Cinco Elementos en Profundidad'
        },
        {
          type: 'list',
          content: 'Cada elemento tiene su propia dimensión sensorial y tradición:',
          items: [
            'DJing (Aural): El sonido, la arquitectura musical, la selección consciente',
            'MCing (Oral): La palabra, la narrativa, la poesía urbana con mensaje',
            'Breaking (Físico): El cuerpo, el movimiento, la expresión kinética',
            'Graffiti (Visual): La imagen, el color, la reclamación del espacio público',
            'Knowledge (Espiritual/Consciencia): La integración, el propósito, la transformación'
          ]
        },
        {
          type: 'text',
          content: 'Cada elemento posee sus propios maestros, tradiciones orales, formatos de competencia y sistemas de mentoría. El Knowledge es el elemento que permite al practicante comprender la interconexión entre todos ellos y su función social más amplia.'
        },
        {
          type: 'exercise',
          content: 'EJERCICIO: Reflexiona por escrito: ¿Cuál de los cinco elementos te atrae más y por qué? ¿Cómo podrías practicarlo con conciencia social en tu comunidad? Escribe 200 palabras sobre tu visión personal del Hip Hop como herramienta de cambio.'
        }
      ],
      resources: [
        {
          type: 'documentary',
          title: 'Afrika Bambaataa: The Godfather of Hip Hop Culture',
          url: 'https://www.youtube.com/watch?v=bFfhNJzgPYk',
          description: 'Documental sobre el fundador de la Universal Zulu Nation'
        },
        {
          type: 'document',
          title: 'The Fifth Element: Knowledge',
          url: 'https://www.zulunation.com/knowledge',
          description: 'Recursos oficiales de la Universal Zulu Nation sobre el quinto elemento'
        },
        {
          type: 'video',
          title: 'KRS-One: Hip Hop is Something You Live',
          url: 'https://www.youtube.com/watch?v=IZ6JyE4c_zE',
          description: 'KRS-One explica la diferencia entre rap y Hip Hop'
        }
      ]
    },
    {
      id: 'knowledge-genesis-bronx',
      title: 'Génesis: El Bronx y la Alquimia de Violencia en Cultura',
      description: 'Estudia las condiciones materiales del South Bronx (1970-1980) que generaron el Hip Hop: negligencia federal, pérdida urbana masiva y la transformación de violencia pandillera en expresión cultural.',
      duration: '30 min',
      xpReward: 60,
      level: 'Toy',
      content: [
        {
          type: 'heading',
          content: 'El South Bronx: Laboratorio de Supervivencia Cultural'
        },
        {
          type: 'text',
          content: 'Entre 1970 y 1980, el South Bronx perdió más del 40% de su patrimonio inmobiliario. No fue accidente ni decadencia natural: fue resultado de la política federal de "benign neglect" (negligencia benigna), que abandonó estratégicamente a comunidades afroamericanas y latinas a su suerte.'
        },
        {
          type: 'warning',
          content: 'El Hip Hop no nació de la nada ni como entretenimiento. Nació como respuesta cultural organizada a condiciones de abandono sistemático, pobreza estructural y violencia comunitaria.'
        },
        {
          type: 'list',
          content: 'Condiciones del South Bronx 1970-1980:',
          items: [
            'Pérdida masiva de viviendas por incendios provocados y abandono',
            'Desinversión federal tras construcción del Cross-Bronx Expressway',
            'Desempleo juvenil superior al 60% en algunos vecindarios',
            'Guerra territorial entre pandillas: Black Spades, Savage Skulls, Seven Immortals, Turbans',
            'Ausencia de infraestructura recreativa y cultural para jóvenes',
            'Criminalización sistemática de población negra y latina'
          ]
        },
        {
          type: 'heading',
          content: 'El Pacto de Paz de Hoe Avenue'
        },
        {
          type: 'text',
          content: 'El 8 de diciembre de 1971, tras el asesinato de Cornell Benjamin "Black Benjie", líder respetado de la comunidad, se convocó una cumbre de paz histórica en el Hoe Avenue Boys Club. Representantes de las principales pandillas del Bronx se reunieron para negociar un cese de hostilidades.'
        },
        {
          type: 'text',
          content: 'Afrika Bambaataa, entonces miembro de los Black Spades, fue testigo directo de este momento fundacional. Comprendió que la energía, estructura organizativa y lealtad de las pandillas podían redirigirse hacia expresión cultural en lugar de violencia territorial.'
        },
        {
          type: 'quote',
          content: '"Tomamos la energía de las pandillas y la convertimos en competencia pacífica: batallas de baile, batallas de rimas, batallas de arte. Misma intensidad, diferente resultado." - Afrika Bambaataa'
        },
        {
          type: 'heading',
          content: 'La Transformación: De Pandillas a Crews'
        },
        {
          type: 'text',
          content: 'Bambaataa fundó la Universal Zulu Nation en 1973, transformando el modelo pandillero en modelo cultural. Los territorios se convirtieron en "zonas de paz", las peleas en batallas artísticas, los colores de pandilla en estilos de crew. La lealtad y hermandad permanecieron, pero el propósito cambió radicalmente.'
        },
        {
          type: 'list',
          content: 'Elementos de la transformación cultural:',
          items: [
            'Block parties como espacios de encuentro pacífico intercomunal',
            'Batallas de Breaking reemplazando peleas físicas',
            'Competencias de MCing canalizando agresividad verbal creativamente',
            'Graffiti crews marcando territorio con arte en lugar de violencia',
            'DJs como líderes comunitarios convocando a la juventud',
            'Knowledge como código ético compartido entre crews'
          ]
        },
        {
          type: 'tip',
          content: 'Esta transformación no fue romántica ni fácil. Requirió liderazgo visionario, espacios físicos (como el Bronx River Center de Bambaataa), y persistencia durante años de violencia continua.'
        },
        {
          type: 'exercise',
          content: 'EJERCICIO: Investiga la historia de tu propia comunidad. ¿Qué eventos históricos moldearon su cultura actual? ¿Qué formas de expresión creativa surgieron como respuesta a condiciones difíciles? Documenta en 300 palabras una "arqueología cultural" de tu barrio.'
        }
      ],
      resources: [
        {
          type: 'documentary',
          title: 'Rubble Kings',
          url: 'https://www.rubblekings.com',
          description: 'Documental definitivo sobre las pandillas del Bronx y el tratado de paz de 1971'
        },
        {
          type: 'documentary',
          title: 'From Mambo to Hip Hop: A South Bronx Tale',
          url: 'https://www.pbs.org/pov/fromhiphop/',
          description: 'Historia cultural del South Bronx desde perspectiva puertorriqueña'
        },
        {
          type: 'document',
          title: 'The Cross-Bronx Expressway and Urban Destruction',
          url: 'https://www.gothamcenter.org/blog/the-cross-bronx-expressway',
          description: 'Análisis del impacto urbanístico en el Bronx'
        },
        {
          type: 'archive',
          title: 'Cornell University Hip Hop Collection',
          url: 'https://hiphop.library.cornell.edu',
          description: 'Archivo histórico digital sobre orígenes del Hip Hop'
        }
      ]
    },
    {
      id: 'knowledge-declaration-peace',
      title: 'La Declaración de Paz: Hip Hop como Tratado Internacional',
      description: 'Analiza los 18 principios de la Declaración de Paz firmada en la ONU (2001), con énfasis en Conciencia, Economía Cultural, No-violencia y Ecología.',
      duration: '25 min',
      xpReward: 80,
      level: 'Writer',
      content: [
        {
          type: 'heading',
          content: 'La Declaración de Paz del Hip Hop'
        },
        {
          type: 'text',
          content: 'El 16 de mayo de 2001, en el edificio de las Naciones Unidas en Nueva York, pioneros y organizaciones del Hip Hop de múltiples países firmaron la Hip Hop Declaration of Peace. Este documento histórico codificó el Hip Hop no como género musical, sino como cultura internacional con responsabilidades éticas y sociales.'
        },
        {
          type: 'text',
          content: 'La Declaración contiene 18 principios fundamentales que establecen el Hip Hop como movimiento cultural dedicado a la paz, la justicia social, la prosperidad económica comunitaria y la sostenibilidad ecológica. No es un documento decorativo: es un compromiso vinculante para practicantes conscientes.'
        },
        {
          type: 'heading',
          content: 'Principio 4: Consciousness (Conciencia)'
        },
        {
          type: 'quote',
          content: '"We acknowledge that Hip Hop has been used both to honor and dishonor the culture, and we commit to raising consciousness through our practice."'
        },
        {
          type: 'text',
          content: 'Este principio reconoce que el Hip Hop puede ser herramienta de liberación o de opresión. La comercialización ha promovido frecuentemente imágenes que deshonran la cultura: materialismo vacío, violencia gratuita, misoginia, homofobia. El practicante consciente rechaza estas distorsiones y eleva el contenido.'
        },
        {
          type: 'list',
          content: 'Manifestaciones de Conciencia en la práctica:',
          items: [
            'MCing: Letras que educan, inspiran y documentan realidad social',
            'DJing: Selecciones musicales que honran historia y diversidad cultural',
            'Breaking: Movimiento que cuenta historias de resistencia y comunidad',
            'Graffiti: Arte que embellece espacios públicos con mensajes positivos',
            'Producción: Creación de contenido que rechaza estereotipos dañinos'
          ]
        },
        {
          type: 'heading',
          content: 'Principio 7: Hip Hop Culture is NOT for Sale'
        },
        {
          type: 'text',
          content: 'Este principio es uno de los más radicales y frecuentemente violados. Establece que aunque los productos culturales pueden comercializarse, la cultura misma—sus valores, su propósito, su alma—no está en venta a intereses corporativos que buscan explotar sin honrar.'
        },
        {
          type: 'warning',
          content: 'La industria musical frecuentemente extrae elementos estéticos del Hip Hop mientras rechaza su contenido político y su función social. Esto es apropiación cultural, no práctica auténtica.'
        },
        {
          type: 'text',
          content: 'El principio no prohíbe ganarse la vida con el Hip Hop, sino vender los valores culturales. Un artista puede vender álbumes mientras mantiene integridad; no puede vender su conciencia promoviendo mensajes que destruyen la comunidad a cambio de contrato discográfico.'
        },
        {
          type: 'heading',
          content: 'Principio 12: No-violencia y Resolución de Conflictos'
        },
        {
          type: 'text',
          content: 'Recordando sus orígenes en la transformación de violencia pandillera, el Hip Hop se compromete a resolver conflictos creativamente. Las batallas—de rap, breaking, graffiti—son rituales de competencia no-violenta que canalizan agresividad en excelencia artística.'
        },
        {
          type: 'list',
          content: 'Formas de competencia pacífica en Hip Hop:',
          items: [
            'Batallas de freestyle: Confrontación verbal sin violencia física',
            'Cypher de Breaking: Círculo sagrado de competencia respetuosa',
            'Competencias de producción: Beat battles y showcases',
            'Graffiti jams: Paredes legales donde crews compiten artísticamente',
            'Mediación cultural: Usar Hip Hop para resolver conflictos comunitarios'
          ]
        },
        {
          type: 'heading',
          content: 'Principio 15: Ecología y Sostenibilidad'
        },
        {
          type: 'text',
          content: 'Este principio conecta la lucha por justicia social con la lucha por justicia ambiental. Reconoce que las comunidades marginalizadas—origen del Hip Hop—sufren desproporcionadamente de degradación ambiental: contaminación, falta de espacios verdes, infraestructura tóxica.'
        },
        {
          type: 'text',
          content: 'El Hip Hop consciente promueve sostenibilidad: desde reciclar materiales en graffiti hasta organizar eventos carbono-neutral, desde letras que denuncian racismo ambiental hasta colaboraciones con movimientos ecologistas urbanos.'
        },
        {
          type: 'exercise',
          content: 'EJERCICIO: Escoge uno de los 18 principios de la Declaración de Paz. Investiga el texto completo en línea. Escribe un ensayo de 400 palabras sobre cómo ese principio se aplica (o se viola) en la escena Hip Hop de tu país. Incluye ejemplos concretos de artistas o eventos.'
        }
      ],
      resources: [
        {
          type: 'document',
          title: 'Hip Hop Declaration of Peace - Texto Completo',
          url: 'https://www.hiphopdeclarationofpeace.org',
          description: 'Documento oficial con los 18 principios firmados en la ONU'
        },
        {
          type: 'video',
          title: 'Temple of Hip Hop: The Declaration Explained',
          url: 'https://www.youtube.com/watch?v=9fqhKVUh6qA',
          description: 'KRS-One explicando los principios de la Declaración'
        },
        {
          type: 'document',
          title: 'Hip Hop Activism and Social Justice',
          url: 'https://www.nypl.org/events/programs/2019/hip-hop-activism',
          description: 'Recursos de la Biblioteca Pública de NY sobre activismo Hip Hop'
        }
      ]
    },
    {
      id: 'knowledge-zulu-nation',
      title: 'Universal Zulu Nation y las Infinity Lessons',
      description: 'Explora la organización fundacional de Afrika Bambaataa, su eclecticismo espiritual (Islam, Cristianismo, numerología, Egiptología) y la influencia de las Supreme Mathematics del 5% Nation.',
      duration: '35 min',
      xpReward: 100,
      level: 'King',
      content: [
        {
          type: 'heading',
          content: 'La Universal Zulu Nation: Arquitectura Organizativa'
        },
        {
          type: 'text',
          content: 'Afrika Bambaataa fundó la Universal Zulu Nation en 1973, transformando la estructura de los Black Spades (su antigua pandilla) en organización cultural internacional. El nombre "Zulu" honra al pueblo guerrero sudafricano conocido por su resistencia anticolonial bajo el liderazgo de Shaka Zulu.'
        },
        {
          type: 'text',
          content: 'La Zulu Nation no es simplemente un colectivo artístico. Es una organización con estructura jerárquica, códigos éticos, rituales de iniciación, y compromiso con educación comunitaria. Estableció el modelo organizativo que después adoptarían crews de Hip Hop en todo el mundo.'
        },
        {
          type: 'list',
          content: 'Estructura y funciones de la Zulu Nation:',
          items: [
            'Chapters internacionales: Presencia en más de 30 países',
            'Sistema de mentoría: Kings y Queens entrenan nueva generación',
            'Eventos culturales: Zulu Nation Anniversaries como encuentros anuales',
            'Educación política: Talleres sobre historia africana, colonialismo, derechos civiles',
            'Servicios comunitarios: Programas para juventud en riesgo',
            'Preservación histórica: Documentación oral de historia del Hip Hop'
          ]
        },
        {
          type: 'heading',
          content: 'Las Infinity Lessons: Eclecticismo Espiritual'
        },
        {
          type: 'text',
          content: 'Bambaataa desarrolló las "Infinity Lessons", un sistema educativo ecléctico que fusiona elementos del Islam (especialmente Nation of Islam), Cristianismo, numerología, Egiptología afrocéntrica, y filosofía de la Nation of Gods and Earths (5% Nation). No es religión dogmática sino marco filosófico flexible.'
        },
        {
          type: 'quote',
          content: '"Knowledge is infinite. We draw de todas las tradiciones que empoderen a nuestra gente, sin limitar la mente a una sola doctrina." - Afrika Bambaataa'
        },
        {
          type: 'text',
          content: 'Las Infinity Lessons incluyen estudio de: historia africana precolonial, matemáticas sagradas, simbolismo egipcio, enseñanzas de Malcolm X, filosofía de Marcus Garvey, cosmología del 5% Nation, y análisis político de condiciones materiales de opresión.'
        },
        {
          type: 'heading',
          content: 'Supreme Mathematics: Numerología del 5% Nation'
        },
        {
          type: 'text',
          content: 'La Nation of Gods and Earths (5% Nation), fundada por Clarence 13X en 1964, desarrolló las Supreme Mathematics: sistema donde cada número del 0 al 9 representa concepto filosófico. Esta numerología influenció profundamente las letras del Hip Hop consciente.'
        },
        {
          type: 'list',
          content: 'Supreme Mathematics - Correspondencias fundamentales:',
          items: [
            '1 = Knowledge: La fundación, el primer paso del entendimiento',
            '2 = Wisdom: La acción que manifiesta el conocimiento',
            '3 = Understanding: La unión de conocimiento y sabiduría',
            '4 = Culture/Freedom: La expresión vivida del entendimiento',
            '5 = Power/Refinement: El dominio consciente de la realidad',
            '6 = Equality: Balance y justicia en todas las relaciones',
            '7 = God: Perfección, el ser humano consciente de su divinidad',
            '8 = Build/Destroy: Capacidad creativa y destructiva',
            '9 = Born: Manifestación completa, nuevo ciclo',
            '0 = Cipher: Totalidad, el círculo completo, la comunidad'
          ]
        },
        {
          type: 'text',
          content: 'MCs como Rakim, Big Daddy Kane, Wu-Tang Clan, y Brand Nubian incorporaron estas matemáticas en sus letras, creando capas de significado accesibles solo para oyentes iniciados. No es gimmick: es código cultural de empoderamiento.'
        },
        {
          type: 'tip',
          content: 'Escucha "Follow the Leader" de Rakim prestando atención a referencias numéricas. Cada número referenciado conecta con concepto específico de Supreme Mathematics, convirtiendo la canción en lección filosófica.'
        },
        {
          type: 'heading',
          content: 'Críticas y Controversias'
        },
        {
          type: 'text',
          content: 'La Zulu Nation ha enfrentado críticas por elementos patriarcales en su estructura, acusaciones de abuso por parte de líderes, y cuestionamientos sobre la relevancia de su modelo jerárquico en época contemporánea. El practicante consciente estudia estas contradicciones críticamente.'
        },
        {
          type: 'warning',
          content: 'Ninguna organización humana es perfecta. Honrar la contribución histórica de la Zulu Nation no requiere aceptar acríticamente todas sus prácticas. El Knowledge verdadero incluye pensamiento crítico.'
        },
        {
          type: 'exercise',
          content: 'EJERCICIO: Escoge 5 letras de canciones de Hip Hop consciente (Rakim, KRS-One, Mos Def, Talib Kweli, Common). Identifica referencias a Supreme Mathematics, enseñanzas del 5% Nation, o filosofía de la Zulu Nation. Crea un documento anotado explicando cada referencia encontrada. Mínimo 500 palabras.'
        }
      ],
      resources: [
        {
          type: 'document',
          title: 'Universal Zulu Nation - Sitio Oficial',
          url: 'https://www.zulunation.com',
          description: 'Portal oficial con historia, capítulos, y recursos educativos'
        },
        {
          type: 'document',
          title: 'The Five Percenters: Islam, Hip-Hop and the Gods of New York',
          url: 'https://global.oup.com/academic/product/the-five-percenters-9780195346664',
          description: 'Estudio académico de Michael Muhammad Knight sobre el 5% Nation'
        },
        {
          type: 'video',
          title: 'Supreme Mathematics Explained',
          url: 'https://www.youtube.com/watch?v=yp8jGZv_e50',
          description: 'Tutorial detallado sobre la numerología del 5% Nation'
        },
        {
          type: 'documentary',
          title: 'The Universal Zulu Nation: 40th Anniversary',
          url: 'https://www.youtube.com/watch?v=Mf9tYlWJ2Uw',
          description: 'Documental celebrando cuatro décadas de la Zulu Nation'
        }
      ]
    },
    {
      id: 'knowledge-gospel-hiphop',
      title: 'The Gospel of Hip Hop: Espiritualidad y Metodología',
      description: 'Estudia el intento de KRS-One de codificar el Hip Hop como práctica espiritual-filosófica: The Temple of Hip Hop, el "I am Hip Hop" declaration, y el Hip Hop como metodología de supervivencia.',
      duration: '30 min',
      xpReward: 110,
      level: 'King',
      content: [
        {
          type: 'heading',
          content: 'The Gospel of Hip Hop: Un Texto Sagrado Urbano'
        },
        {
          type: 'text',
          content: 'En 2009, KRS-One (Knowledge Reigns Supreme Over Nearly Everyone) publicó "The Gospel of Hip Hop: The First Instrument", un libro de 800 páginas que intenta codificar el Hip Hop como práctica espiritual y filosófica completa. No es metáfora: KRS-One propone literalmente el Hip Hop como sistema de creencias funcional.'
        },
        {
          type: 'text',
          content: 'El libro está estructurado como escritura sagrada, con "gospels" (evangelios), "overstandings" (entendimientos profundos), y "instruments" (herramientas espirituales). KRS-One argumenta que el Hip Hop ofrece lo que las religiones tradicionales prometen pero frecuentemente no entregan: metodología práctica para supervivencia y autorrealización en contextos de marginalización sistémica.'
        },
        {
          type: 'quote',
          content: '"Hip Hop is not something you do, it is something you live. It is not what you have, it is what you are. I AM HIP HOP." - KRS-One'
        },
        {
          type: 'heading',
          content: 'The Temple of Hip Hop: Institucionalización Espiritual'
        },
        {
          type: 'text',
          content: 'En 1996, KRS-One fundó The Temple of Hip Hop, organización sin fines de lucro dedicada a preservar y enseñar el Hip Hop como cultura y práctica espiritual. El Temple establece principios éticos, celebra rituales culturales, y certifica educadores en "Hip Hopología".'
        },
        {
          type: 'list',
          content: 'Principios fundamentales del Temple of Hip Hop:',
          items: [
            'Hip Hop como religión vivida, no solo entretenimiento',
            'Educación continua en historia y filosofía de la cultura',
            'Práctica diaria de al menos uno de los elementos',
            'Compromiso con elevación de la comunidad',
            'Rechazo a comercialización que corrompe valores culturales',
            'Respeto a ancestros y pioneros de la cultura',
            'Mentoría intergeneracional obligatoria'
          ]
        },
        {
          type: 'heading',
          content: 'Overstanding: Más Allá del Understanding'
        },
        {
          type: 'text',
          content: 'KRS-One popularizó el término "overstanding" (sobre-entender) en lugar de "understanding" (entender). La distinción es filosófica: "understanding" implica posición subordinada (estar "under" o debajo de algo), mientras "overstanding" implica perspectiva elevada y dominio consciente del conocimiento.'
        },
        {
          type: 'text',
          content: 'Overstanding no es solo conocer información, sino integrarla corporalmente, aplicarla contextualmente, y transmitirla generacionalmente. Es conocimiento que transforma al conocedor, no solo datos almacenados en la mente.'
        },
        {
          type: 'heading',
          content: 'Hip Hop como Metodología de Supervivencia'
        },
        {
          type: 'text',
          content: 'Para KRS-One, el Hip Hop emerge como tecnología social de supervivencia específica para juventud urbana marginada. No es accidente que naciera en el South Bronx devastado: es respuesta cultural evolutiva a condiciones extremas.'
        },
        {
          type: 'list',
          content: 'Funciones de supervivencia del Hip Hop:',
          items: [
            'Expresión emocional: Canalizar trauma y frustración creativamente',
            'Identidad: Construir sentido de self en contexto que niega humanidad',
            'Comunidad: Crear redes de apoyo y pertenencia alternativas',
            'Economía: Generar ingresos en contextos de desempleo estructural',
            'Educación: Transmitir conocimiento fuera de sistemas formales excluyentes',
            'Resistencia: Desafiar narrativas dominantes sobre quién eres',
            'Sanación: Procesar violencia y opresión sin autodestrucción'
          ]
        },
        {
          type: 'tip',
          content: 'La diferencia entre "Rap" y "Hip Hop" según KRS-One: Rap es algo que haces (música), Hip Hop es algo que vives (cultura completa). Puedes hacer Rap sin vivir Hip Hop, pero no puedes vivir Hip Hop sin honrar toda la cultura.'
        },
        {
          type: 'heading',
          content: 'Crítica y Contexto'
        },
        {
          type: 'text',
          content: 'La propuesta de KRS-One ha recibido críticas por presunto mesianismo, rigidez doctrinal, y pretensión de autoridad absoluta sobre definiciones culturales. Algunos argumentan que institucionalizar el Hip Hop como "religión" traiciona su naturaleza originalmente democrática y descentralizada.'
        },
        {
          type: 'warning',
          content: 'Ningún individuo, ni siquiera un pionero legendario, posee autoridad absoluta para definir qué es "auténtico" Hip Hop. El Knowledge incluye capacidad crítica para evaluar incluso a los maestros.'
        },
        {
          type: 'text',
          content: 'Sin embargo, el intento de KRS-One refleja necesidad genuina: ante la comercialización extrema que vacía la cultura de contenido, ¿cómo preservar la esencia transformadora del Hip Hop? Su respuesta—codificación espiritual formal—es una estrategia entre muchas posibles.'
        },
        {
          type: 'exercise',
          content: 'EJERCICIO: Lee el "Hip Hop Declaration of Peace" y el primer capítulo de "The Gospel of Hip Hop" (disponible en línea). Compara ambos documentos: ¿Qué visión del Hip Hop presenta cada uno? ¿Son compatibles o contradictorias? ¿Cuál resuena más contigo y por qué? Escribe ensayo comparativo de 600 palabras.'
        }
      ],
      resources: [
        {
          type: 'document',
          title: 'The Gospel of Hip Hop - Excerpts',
          url: 'https://www.templeofhiphop.org/gospel',
          description: 'Extractos del libro de KRS-One disponibles en línea'
        },
        {
          type: 'document',
          title: 'Temple of Hip Hop - Official Site',
          url: 'https://www.templeofhiphop.org',
          description: 'Sitio oficial con recursos educativos y certificaciones'
        },
        {
          type: 'video',
          title: 'KRS-One: Hip Hop vs Rap - Full Lecture',
          url: 'https://www.youtube.com/watch?v=WGR_cxIXpe8',
          description: 'Conferencia completa sobre la distinción entre Rap y Hip Hop'
        },
        {
          type: 'video',
          title: 'KRS-One Explains Overstanding',
          url: 'https://www.youtube.com/watch?v=bqJE-7Hw_cE',
          description: 'KRS-One detallando el concepto de overstanding vs understanding'
        },
        {
          type: 'documentary',
          title: 'The Philosophy of Hip Hop',
          url: 'https://www.youtube.com/watch?v=TXk1JljBjwY',
          description: 'Documental sobre dimensiones filosóficas y espirituales del Hip Hop'
        }
      ]
    },
    {
      id: 'knowledge-latinoamerica',
      title: 'Hip Hop Latinoamericano: Urbanismo Espiritual y Overstanding',
      description: 'Analiza el desarrollo del Hip Hop consciente en Latinoamérica: Vico C, Control Machete, Tiro de Gracia, Ana Tijoux, y la adaptación del Hip Hop como herramienta de resistencia en contextos latinoamericanos específicos.',
      duration: '40 min',
      xpReward: 120,
      level: 'Legend',
      content: [
        {
          type: 'heading',
          content: 'Hip Hop Latinoamericano: Más Allá de la Importación'
        },
        {
          type: 'text',
          content: 'El Hip Hop llegó a Latinoamérica en los años 80 no como simple importación cultural, sino como encuentro resonante entre expresión urbana afroamericana y tradiciones propias de resistencia cultural en el continente. Comunidades marginalizadas latinoamericanas reconocieron en el Hip Hop del Bronx su propia historia de abandono, creatividad bajo presión, y transformación de violencia en arte.'
        },
        {
          type: 'text',
          content: 'Sin embargo, el Hip Hop latinoamericano no es copia del modelo estadounidense. Es traducción cultural: adaptación que mantiene principios fundamentales (expresión de marginalizados, competencia pacífica, conciencia social) mientras incorpora realidades específicas del colonialismo, dictaduras militares, neoliberalismo, y racismo latinoamericano.'
        },
        {
          type: 'heading',
          content: 'Pioneros y Contextos Nacionales'
        },
        {
          type: 'list',
          content: 'Vico C (Puerto Rico) - El Filósofo del Rap en Español:',
          items: [
            'Primer MC en desarrollarFlow complejo en español (finales 80s)',
            'Letras que abordan adicción, violencia urbana, espiritualidad, redención',
            '"Me Acuerdo" (1991): Narrativa autobiográfica sobre drogas y recuperación',
            'Fusión de Reggae, Bomba, Plena con Hip Hop',
            'Influencia cristiana post-conversión: Hip Hop como testimonio espiritual',
            'Estableció legitimidad del Rap en español cuando muchos consideraban imposible hacer rap fuera del inglés'
          ]
        },
        {
          type: 'quote',
          content: '"El Hip Hop me salvó la vida. Cuando estaba en las calles, me dio voz. Cuando caí en drogas, me dio razón para levantarme. Cuando encontré a Dios, me dio forma de testificar." - Vico C'
        },
        {
          type: 'list',
          content: 'Control Machete (México) - Hip Hop Fronterizo y Clase Trabajadora:',
          items: [
            'Monterrey, ciudad industrial del norte de México',
            'Letras sobre realidad obrera, migración, violencia fronteriza',
            '"Sí Señor" (1997): Himno del Hip Hop mexicano, producción de Toy Selectah',
            'Incorporación de sonidos norteños, cumbias, música tradicional mexicana',
            'Rechazo explícito a glamour del narco-rap',
            'Influencia en generación completa de Hip Hop mexicano consciente'
          ]
        },
        {
          type: 'list',
          content: 'Tiro de Gracia (Chile) - Hip Hop Post-Dictadura:',
          items: [
            'Surgido en contexto de transición democrática post-Pinochet',
            'Letras politizadas sobre memoria histórica, desigualdad, neoliberalismo',
            '"El Juego Verdadero" (1997): Álbum fundacional del Hip Hop chileno',
            'Colaboración con Juan Sativo, pionero del Hip Hop chileno',
            'Uso de samples de música de protesta de Nueva Canción Chilena',
            'Hip Hop como herramienta de memoria histórica y denuncia social'
          ]
        },
        {
          type: 'heading',
          content: 'Ana Tijoux: Hip Hop Feminista y Transnacional'
        },
        {
          type: 'text',
          content: 'Ana Tijoux, franco-chilena, representa evolución sofisticada del Hip Hop latinoamericano consciente. Su trabajo integra feminismo, antimilitarismo, ecología, y solidaridad internacionalista con técnica lírica impecable y producción que fusiona elementos latinoamericanos, africanos y electrónicos.'
        },
        {
          type: 'list',
          content: 'Contribuciones de Ana Tijoux al Hip Hop consciente:',
          items: [
            '"1977" (2009): Álbum que fusiona Hip Hop con cumbia, bolero, música andina',
            '"Shock" (2011): Denuncia de violencia policial en Chile post-dictadura',
            '"Vengo" (2014): Álbum conceptual sobre migración, identidad, desarraigo',
            'Colaboraciones con Julieta Venegas, Shadia Mansour (MC palestina)',
            'Activismo explícito: Palestina, movimientos estudiantiles, feminismo',
            'Representación femenina en escena históricamente dominada por hombres'
          ]
        },
        {
          type: 'heading',
          content: 'Hip Hop como Urbanismo Espiritual'
        },
        {
          type: 'text',
          content: 'En Latinoamérica, el Hip Hop funciona como "urbanismo espiritual": práctica cultural que no solo expresa realidad urbana marginal sino que activamente la transforma. Crews organizan talleres en poblaciones, festivales comunitarios, murales colectivos, escuelas de Hip Hop gratuitas.'
        },
        {
          type: 'text',
          content: 'Este urbanismo es espiritual porque comprende que transformar espacios físicos requiere transformar consciencias. El graffiti que convierte muro gris en mural colorido también convierte resignación en orgullo comunitario. El cypher de breaking en plaza pública también convierte espacio de tránsito en espacio de encuentro.'
        },
        {
          type: 'list',
          content: 'Manifestaciones de urbanismo espiritual en Latinoamérica:',
          items: [
            'Buenos Aires: Festivales como "Hip Hop al Parque" transformando espacios públicos',
            'São Paulo: Posses (crews) organizando educación popular en favelas',
            'Bogotá: "Hip Hop al Parque", festival gratuito más grande de Latinoamérica',
            'Lima: Crews documentando historia oral de barrios marginales',
            'Ciudad de México: Colectivos usando Hip Hop para prevención de violencia',
            'Santiago: Hip Hop mapuche fusionando cultura indígena con expresión urbana'
          ]
        },
        {
          type: 'heading',
          content: 'Overstanding Latinoamericano: Decolonizando el Conocimiento'
        },
        {
          type: 'text',
          content: 'El concepto de "overstanding" resuena profundamente en contexto latinoamericano porque conecta con tradiciones propias de pedagogía crítica (Paulo Freire), teología de liberación, y epistemologías indígenas. El Hip Hop latinoamericano promueve "overstanding" que es simultáneamente individual y colectivo, urbano y ancestral.'
        },
        {
          type: 'tip',
          content: 'Para el Hip Hop latinoamericano consciente, "overstanding" significa comprender que tu marginalización no es accidente personal sino producto de sistemas coloniales, racistas y capitalistas que pueden—y deben—ser desafiados colectivamente.'
        },
        {
          type: 'warning',
          content: 'El Hip Hop latinoamericano enfrenta tensión constante: por un lado, conexión con tradición global del Hip Hop; por otro, riesgo de borrar especificidades locales. El balance requiere conocer ambas historias profundamente.'
        },
        {
          type: 'exercise',
          content: 'EJERCICIO FINAL: Proyecto de investigación exhaustivo. Escoge un país latinoamericano y documenta la historia completa de su escena Hip Hop: pioneros, álbumes fundamentales, crews principales, festivales, contexto social específico, temas líricos recurrentes, fusiones musicales características. Incluye entrevistas con practicantes locales si es posible. Mínimo 2000 palabras, formato académico con citas y bibliografía. Este es tu trabajo de grado para alcanzar nivel Legend en Knowledge.'
        }
      ],
      resources: [
        {
          type: 'video',
          title: 'Vico C - Me Acuerdo (Video Oficial)',
          url: 'https://www.youtube.com/watch?v=YXdb6Nz4d2E',
          description: 'Canción emblemática sobre adicción y recuperación'
        },
        {
          type: 'video',
          title: 'Control Machete - Sí Señor',
          url: 'https://www.youtube.com/watch?v=7y9GEippxHw',
          description: 'Himno fundacional del Hip Hop mexicano'
        },
        {
          type: 'video',
          title: 'Ana Tijoux - Shock',
          url: 'https://www.youtube.com/watch?v=YXdb6Nz4d2E',
          description: 'Denuncia de violencia policial en Chile'
        },
        {
          type: 'documentary',
          title: 'Cultura Profética: Hip Hop en Latinoamérica',
          url: 'https://www.youtube.com/watch?v=BqGPDnMJsTE',
          description: 'Documental sobre desarrollo del Hip Hop consciente en América Latina'
        },
        {
          type: 'document',
          title: 'Hip Hop al Parque - Archivo Histórico',
          url: 'https://www.culturarecreacionydeporte.gov.co/hip-hop-al-parque',
          description: 'Documentación de 25 años del festival más grande de Hip Hop en Latinoamérica'
        },
        {
          type: 'archive',
          title: 'Red Bull Music Academy: Latin American Hip Hop',
          url: 'https://www.redbullmusicacademy.com/lectures/latin-american-hip-hop',
          description: 'Archivo de conferencias sobre Hip Hop latinoamericano'
        },
        {
          type: 'document',
          title: 'Tesis: Hip Hop y Construcción de Identidad en América Latina',
          url: 'https://repositorio.uchile.cl/handle/2250/141892',
          description: 'Investigación académica sobre función social del Hip Hop en Latinoamérica'
        }
      ]
    }
  ],
  quizQuestions: [
    {
      id: 'quiz-knowledge-1',
      question: '¿Por qué Afrika Bambaataa denominó al Knowledge como "quinto elemento" del Hip Hop?',
      options: [
        'Porque fue el último elemento en desarrollarse históricamente',
        'Porque es el elemento cohesionador que da propósito y transforma la práctica técnica en cultura consciente',
        'Porque es el elemento más difícil de dominar técnicamente',
        'Porque solo los MCs necesitan desarrollar Knowledge, no los otros elementos'
      ],
      correctIndex: 1,
      explanation: 'Bambaataa codificó el Knowledge como quinto elemento porque es el "pegamento" que cohesiona toda la cultura. Sin Knowledge, cada elemento pierde su propósito social: el MC es solo un hablador rítmico, el B-boy un acróbata sin mensaje, el graffiti writer un vándalo. El Knowledge transforma practicantes en agentes de cambio cultural consciente.',
      difficulty: 'basic'
    },
    {
      id: 'quiz-knowledge-2',
      question: '¿Qué evento histórico del 8 de diciembre de 1971 marcó el inicio de la transformación de violencia pandillera en cultura Hip Hop?',
      options: [
        'El primer block party de DJ Kool Herc en Sedgwick Avenue',
        'La cumbre de paz en Hoe Avenue Boys Club tras el asesinato de Cornell Benjamin "Black Benjie"',
        'La fundación oficial de la Universal Zulu Nation',
        'El primer graffiti de TAKI 183 en el metro de Nueva York'
      ],
      correctIndex: 1,
      explanation: 'El pacto de paz de Hoe Avenue del 8 de diciembre de 1971, convocado tras el asesinato de Cornell Benjamin "Black Benjie", reunió a líderes de pandillas principales del Bronx (Black Spades, Savage Skulls, Seven Immortals, Turbans) para negociar cese de hostilidades. Afrika Bambaataa presenció este momento y comprendió que la energía organizativa de las pandillas podía redirigirse hacia expresión cultural.',
      difficulty: 'intermediate'
    },
    {
      id: 'quiz-knowledge-3',
      question: 'Según la Hip Hop Declaration of Peace firmada en la ONU (2001), ¿qué significa el Principio 7: "Hip Hop Culture is NOT for Sale"?',
      options: [
        'Que está prohibido vender productos culturales de Hip Hop como álbumes o mercancía',
        'Que los artistas de Hip Hop no deben firmar contratos con grandes discográficas',
        'Que aunque los productos culturales pueden comercializarse, los valores esenciales de la cultura no están en venta a intereses que explotan sin honrar',
        'Que el Hip Hop debe permanecer como cultura underground sin reconocimiento comercial'
      ],
      correctIndex: 2,
      explanation: 'El Principio 7 no prohíbe ganarse la vida con el Hip Hop, sino vender los valores culturales fundamentales. Un artista puede comercializar su trabajo manteniendo integridad, pero no puede vender su conciencia promoviendo mensajes destructivos a cambio de beneficio económico. La cultura misma—sus valores, propósito y alma—no está en venta.',
      difficulty: 'advanced'
    },
    {
      id: 'quiz-knowledge-4',
      question: 'En las Supreme Mathematics del 5% Nation, ¿qué representa el número 0 (Cipher)?',
      options: [
        'El vacío o la ausencia de conocimiento',
        'El principio antes del conocimiento',
        'La totalidad, el círculo completo, la comunidad',
        'El final del ciclo de aprendizaje'
      ],
      correctIndex: 2,
      explanation: 'En las Supreme Mathematics, 0 = Cipher representa totalidad, el círculo completo, la comunidad. El cipher es el espacio sagrado donde practicantes se reúnen en círculo (breaking cyphers, freestyle cyphers) creando completitud colectiva. No es vacío sino plenitud comunitaria donde todos contribuyen al todo.',
      difficulty: 'advanced'
    },
    {
      id: 'quiz-knowledge-5',
      question: '¿Qué diferencia establece KRS-One entre "understanding" y "overstanding"?',
      options: [
        'Understanding es conocimiento básico, overstanding es conocimiento avanzado',
        'Understanding implica posición subordinada (estar "debajo"), overstanding implica perspectiva elevada y dominio consciente del conocimiento',
        'Understanding es teórico, overstanding es práctico',
        'Understanding es individual, overstanding es colectivo'
      ],
      correctIndex: 1,
      explanation: 'KRS-One distingue "overstanding" de "understanding" filosóficamente: "under-standing" implica estar debajo o subordinado al conocimiento, mientras "over-standing" implica posición elevada y dominio consciente. Overstanding no es solo conocer información sino integrarla corporalmente, aplicarla contextualmente, y transmitirla generacionalmente—conocimiento que transforma al conocedor.',
      difficulty: 'expert'
    },
    {
      id: 'quiz-knowledge-6',
      question: '¿Cómo funciona el Hip Hop latinoamericano como "urbanismo espiritual" según el material estudiado?',
      options: [
        'Organizando ceremonias religiosas en espacios urbanos marginales',
        'Construyendo templos dedicados al Hip Hop en cada ciudad',
        'Transformando espacios físicos y consciencias simultáneamente: el graffiti que embellece muros también transforma resignación en orgullo comunitario',
        'Reemplazando religiones tradicionales con filosofía Hip Hop en comunidades urbanas'
      ],
      correctIndex: 2,
      explanation: 'El "urbanismo espiritual" del Hip Hop latinoamericano comprende que transformar espacios físicos requiere transformar consciencias. Un mural que convierte muro gris en arte colorido también transforma resignación en orgullo. Un cypher en plaza pública convierte espacio de tránsito en espacio de encuentro. Es práctica cultural que no solo expresa sino que activamente transforma realidad urbana marginal mediante talleres, festivales, murales colectivos y escuelas comunitarias.',
      difficulty: 'expert'
    }
  ]
},
  {
    branchId: 'mcing',
    lessons: [
        {
            id: 'mcing-1',
            title: 'Fisiología Vocal: La Base del MC Profesional',
            description: 'Domina la respiración diafragmática y la proyección vocal correcta. El fundamento técnico que separa al amateur del profesional.',
            duration: '45 min',
            xpReward: 100,
            level: 'Toy',
            content: [
                {
                    type: 'heading',
                    content: 'La Respiración Diafragmática: Primer Requisito Obligatorio'
                },
                {
                    type: 'text',
                    content: 'La respiración diafragmática es la diferencia fundamental entre un MC con control vocal y uno que se queda sin aire a mitad de verso. No se trata de llenar los pulmones, sino de controlar el flujo de aire constante mediante el diafragma.'
                },
                {
                    type: 'list',
                    content: 'Técnica correcta de respiración diafragmática:',
                    items: [
                        'Inhala expandiendo el abdomen (no el pecho). Coloca una mano en el estómago y otra en el pecho: solo debe moverse la mano del abdomen.',
                        'El diafragma desciende al inhalar, creando espacio para que los pulmones se expandan completamente.',
                        'Exhala de forma controlada, sintiendo cómo el abdomen se contrae gradualmente.',
                        'Practica respiraciones de 4 segundos (inhalar) - 4 segundos (mantener) - 8 segundos (exhalar controlado).'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Método de la Pipeta: Entrenamiento de Presión Espiratoria'
                },
                {
                    type: 'text',
                    content: 'El método "pipeta" o "doctor box" es una técnica de entrenamiento físico para fortalecer el diafragma y controlar la presión del aire al rapear. Consiste en usar una manguera sumergida en un recipiente con agua para crear resistencia al exhalar.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Método de la Pipeta - Toma una manguera o tubo flexible de 1-2 cm de diámetro. Llena un recipiente con agua hasta la mitad. Sumerge un extremo de la manguera 5-10 cm bajo el agua. Inhala profundamente usando respiración diafragmática y exhala por la manguera creando burbujas constantes durante 15-20 segundos. Repite 10 veces diarias. Esto entrena la elasticidad del diafragma y la capacidad de mantener presión constante.'
                },
                {
                    type: 'heading',
                    content: 'Proyección Vocal: Resonar sin Gritar'
                },
                {
                    type: 'text',
                    content: 'La proyección vocal correcta significa que tu voz llega lejos sin esfuerzo laríngeo. El sonido debe resonar en el paladar, no forzarse desde la garganta. Gritar está PROHIBIDO: daña las cuerdas vocales y revela falta de técnica.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Visualización de Distancias - Colócate en un espacio abierto. Marca 3 puntos a 5, 10 y 15 metros. Recita el mismo verso dirigiendo tu voz a cada punto progresivamente. No grites: imagina que tu voz es un rayo láser que viaja desde tu paladar hasta el objetivo. Nota cómo aumenta la resonancia en tu cabeza, no la tensión en tu garganta.'
                },
                {
                    type: 'tip',
                    content: 'Las infusiones de jengibre con limón mantienen la laringe hidratada y reducen la mucosidad. Evita lácteos y bebidas azucaradas antes de rapear: generan exceso de saliva que interfiere con la dicción.'
                },
                {
                    type: 'heading',
                    content: 'Cuidado Vocal Preventivo'
                },
                {
                    type: 'list',
                    content: 'Protocolo de mantenimiento vocal:',
                    items: [
                        'Hidratación constante: mínimo 2 litros de agua al día.',
                        'Calentar la voz antes de cada sesión: escalas vocales suaves de 5 minutos.',
                        'Nunca rapear con la garganta irritada o inflamada: el daño puede ser permanente.',
                        'Descanso vocal: al menos un día completo de silencio a la semana si practicas intensamente.'
                    ]
                },
                {
                    type: 'warning',
                    content: 'El abuso vocal (gritar, forzar, no calentar) causa nódulos en las cuerdas vocales que requieren cirugía. Muchos MCs han terminado sus carreras por ignorar la técnica vocal correcta.'
                }
            ],
            resources: [
                {
                    type: 'video',
                    title: ' Protocolo de Control de Aire',
                    url: '/curriculum/mcing/Protocolo_de_Control_de_Aire.mp4',
                    description: 'Técnica respiratoria fundamental para MCs.'
                },
                {
                    type: 'video',
                    title: 'Ejercicios de Respiración Diafragmática para Cantantes y MCs',
                    url: 'https://www.youtube.com/results?search_query=respiracion+diafragmatica+raperos',
                    description: 'Tutorial visual de técnica respiratoria aplicada al rap'
                },
                {
                    type: 'document',
                    title: 'Guía Profesional de MC: De Toy a King',
                    url: '/Hip Hop Virtual_ Niveles y Recursos Gratuitos.docx',
                    description: 'Material fuente completo con metodología progresiva'
                }
            ]
        },
        {
            id: 'mcing-2',
            title: 'Fundamentos Métricos: El Compasillo y la Estructura Rítmica',
            description: 'Entiende la métrica 4/4, la ubicación del bombo y la caja, y cómo construir rimas que "entren en la caja".',
            duration: '40 min',
            xpReward: 100,
            level: 'Toy',
            content: [
                {
                    type: 'heading',
                    content: 'La Métrica 4/4: El Compasillo del Hip Hop'
                },
                {
                    type: 'text',
                    content: 'El 4/4 (compasillo) es la base rítmica del Hip Hop. Significa 4 tiempos por compás, donde cada tiempo tiene el mismo valor. Un "compás" equivale a una "barra" en terminología de rap. Entender esto es fundamental para escribir y fluir correctamente.'
                },
                {
                    type: 'list',
                    content: 'Estructura básica del beat en 4/4:',
                    items: [
                        'BOMBO (kick): golpes graves en los tiempos 1 y 3 del compás.',
                        'CAJA (snare): golpes agudos en los tiempos 2 y 4 del compás.',
                        'HI-HAT: patrón constante que subdivide los tiempos (corcheas o semicorcheas).',
                        'Cuenta básica: 1 (bombo) - 2 (caja) - 3 (bombo) - 4 (caja)'
                    ]
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Cuenta Rítmica Corporal - Reproduce el patrón con tu cuerpo: golpea el suelo con el pie en 1 y 3 (bombo), aplaude en 2 y 4 (caja). Hazlo durante 2 minutos sin parar. Luego añade un "tss tss tss tss" constante con la boca (hi-hat). Cuando puedas mantener los tres elementos simultáneamente, estarás internalizando el patrón métrico fundamental.'
                },
                {
                    type: 'heading',
                    content: 'Entrar en la Caja: Sincronización Silábica'
                },
                {
                    type: 'text',
                    content: 'Una "barra" es un compás completo de 4 tiempos. La técnica fundamental del MC es que la sílaba tónica (acentuada) de la última palabra de cada línea debe coincidir con el tiempo 4 del compás: esto se llama "entrar en la caja".'
                },
                {
                    type: 'quote',
                    content: 'La sílaba tónica de la última palabra debe coincidir con el 4° tiempo = entrar en la caja. Es la ley básica del flow.'
                },
                {
                    type: 'text',
                    content: 'Ejemplo: "Subo al escenario con toda mi FUERZA" - la sílaba "FUER" debe caer exactamente en el tiempo 4 (el golpe de caja). Si cae antes o después, el flow suena descolocado.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Entrar en la Caja - Elige un beat de 90 BPM. Escribe 4 frases simples sobre tu día. Identifica la sílaba tónica de la última palabra de cada frase. Rapea las frases haciendo que esa sílaba tónica caiga exactamente en el tiempo 4. Grábate y escucha: ¿entras limpio en cada caja o te adelantas/atrasas?'
                },
                {
                    type: 'heading',
                    content: 'Glosario Fundamental del MC'
                },
                {
                    type: 'list',
                    content: 'Diferencias conceptuales clave:',
                    items: [
                        'MC (Master of Ceremonies): artista completo que domina técnica, improvisación, mensaje y conexión con el público.',
                        'Rapero comercial: artista que prioriza la producción y el contenido comercial sobre la técnica pura.',
                        'FLOW: la forma particular en que un MC coloca las palabras sobre el beat, su cadencia única.',
                        'FREESTYLE: improvisación lírica en tiempo real, sin preparación previa.',
                        'RIMA ASONANTE: coinciden solo las vocales desde la última vocal acentuada (casa/plata).',
                        'RIMA CONSONANTE: coinciden vocales y consonantes completamente (amor/dolor).'
                    ]
                },
                {
                    type: 'tip',
                    content: 'Practica contando compases en voz alta mientras escuchas tus beats favoritos: "1-2-3-4, 1-2-3-4". Identifica dónde caen los bombos y cajas. Esta consciencia rítmica se volverá automática con práctica constante.'
                }
            ],
            resources: [
                {
                    type: 'video',
                    title: 'Ingeniería del Sonido Lírico',
                    url: '/curriculum/mcing/Ingenieria_del_Sonido_Lirico.mp4',
                    description: 'Fundamentos estructurales y compasillo explicados.'
                },
                {
                    type: 'tool',
                    title: 'RapScript - Entrenador de Freestyle',
                    url: 'https://rapscript.net/es/',
                    description: '17 idiomas, niveles de dificultad, intervalos de 2-12 segundos'
                },
                {
                    type: 'video',
                    title: 'Tutorial Métrica 4/4 en Hip Hop',
                    url: 'https://www.youtube.com/results?search_query=metrica+4/4+rap+tutorial',
                    description: 'Explicación visual de compases y estructura rítmica'
                }
            ]
        },
        {
            id: 'mcing-3',
            title: 'Anatomía de la Canción: Estructura y Composición',
            description: 'Domina la estructura profesional: intro, versos, bridge, hook. Aprende por qué el hook es la sección más crítica de cualquier tema.',
            duration: '50 min',
            xpReward: 150,
            level: 'Writer',
            content: [
                {
                    type: 'heading',
                    content: 'Arquitectura de una Canción de Hip Hop'
                },
                {
                    type: 'text',
                    content: 'Una canción de Hip Hop profesional sigue una estructura precisa que maximiza el impacto emocional y mantiene la atención del oyente. Cada sección tiene una función específica que no puede ignorarse.'
                },
                {
                    type: 'list',
                    content: 'Componentes estructurales fundamentales:',
                    items: [
                        'INTRO: 4-8 barras de introducción instrumental o lírica que establece atmósfera y tema.',
                        'VERSO: múltiplos de 4 barras (típicamente 16). Desarrollo narrativo o conceptual principal.',
                        'HOOK/ESTRIBILLO: 4-8 barras repetitivas que contienen la idea central. Debe ser pegadizo y memorable.',
                        'BRIDGE: sección de transición (opcional) que rompe la monotonía entre verso y hook.',
                        'OUTRO: cierre de 4-8 barras que resuelve la canción.'
                    ]
                },
                {
                    type: 'heading',
                    content: 'El Hook: La Sección Más Crítica'
                },
                {
                    type: 'quote',
                    content: 'El hook es lo que el oyente recordará y cantará. Si el hook falla, la canción falla, sin importar cuán técnicos sean tus versos.'
                },
                {
                    type: 'text',
                    content: 'El hook debe contener la idea central de la canción en forma condensada y memorable. Características de un hook efectivo: melódico o rítmicamente distintivo, fácil de recordar, resume el mensaje central, genera contraste con los versos.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Análisis de Hooks Profesionales - Escucha 5 canciones de Hip Hop exitosas. Identifica el hook en cada una. Anota: ¿Cuántas barras tiene? ¿Qué palabras clave se repiten? ¿Cómo contrasta con los versos en energía/melodía? Después, intenta escribir un hook de 4 barras sobre un tema simple (tu ciudad, tu sueño) que alguien pueda recordar después de escucharlo 2 veces.'
                },
                {
                    type: 'heading',
                    content: 'Construcción de Versos de 16 Barras'
                },
                {
                    type: 'text',
                    content: 'El verso de 16 barras es el estándar industrial. Permite desarrollar una idea completa sin perder la atención del oyente. Debe tener progresión: inicio (plantear), desarrollo (expandir), conclusión (impactar).'
                },
                {
                    type: 'list',
                    content: 'Estrategias de estructura interna del verso:',
                    items: [
                        'Barras 1-4: Establece contexto, tema o gancho inicial (attention grabber).',
                        'Barras 5-8: Desarrolla la idea, añade detalles, construye momentum.',
                        'Barras 9-12: Clímax conceptual o técnico, máxima complejidad.',
                        'Barras 13-16: Cierre impactante, punchline final o transición al hook.'
                    ]
                },
                {
                    type: 'heading',
                    content: 'El Proceso Creativo en 4 Fases'
                },
                {
                    type: 'text',
                    content: 'El proceso de composición profesional no es aleatorio. Sigue fases naturales que maximizan la creatividad y la calidad del resultado final.'
                },
                {
                    type: 'list',
                    content: 'Fases del proceso creativo:',
                    items: [
                        'PREPARACIÓN: Brainstorm sin filtros. Escribe todas las ideas, palabras, frases sobre tu tema. No juzgues nada aún.',
                        'INCUBACIÓN: Deja reposar las ideas. Aléjate del papel. Tu cerebro procesa conexiones inconscientemente.',
                        'ILUMINACIÓN: Las mejores líneas aparecen inesperadamente. Tenlas siempre donde anotar (teléfono, libreta).',
                        'VERIFICACIÓN: Ajusta las líneas al beat. Comprueba métricas, flow, rimas. Pule hasta que encaje perfectamente.'
                    ]
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Composición Estructurada - Elige un tema emocional (una pérdida, un logro). Fase 1: Escribe durante 10 minutos todo lo relacionado sin parar. Fase 2: Descansa 1 hora. Fase 3: Vuelve y marca las 3 mejores ideas. Fase 4: Escribe un verso de 16 barras sobre el beat que elijas, asegurando que entras en la caja en cada línea. Esta es la metodología profesional.'
                },
                {
                    type: 'tip',
                    content: 'Escucha el beat en loop durante la fase de preparación. El beat te sugerirá el mood y el flow naturalmente. Nunca fuerces palabras que no encajan con la energía instrumental.'
                },
                {
                    type: 'warning',
                    content: 'No escribas versos sin estructura. Un verso de 16 barras sin progresión interna pierde impacto, aunque tenga buenas líneas individuales. La arquitectura es tan importante como el contenido.'
                }
            ],
            resources: [
                {
                    type: 'video',
                    title: 'La anatomía de una canción de rap',
                    url: '/curriculum/mcing/La_anatomia_de_una_cancion_de_rap.mp4',
                    description: 'Desglose audiovisual de la arquitectura de la canción.'
                },
                {
                    type: 'tool',
                    title: 'Raply - App de Composición',
                    url: 'https://play.google.com/store/apps/details?id=com.raply',
                    description: 'Herramienta para escribir y organizar letras con contador de sílabas'
                },
                {
                    type: 'tool',
                    title: 'Rap Fame - Grabación de Sketches',
                    url: 'https://www.rapfame.app/',
                    description: 'Graba tus primeros borradores directamente sobre beats profesionales'
                },
                {
                    type: 'video',
                    title: 'RujayTV - Beats Gratuitos Boom Bap',
                    url: 'https://www.youtube.com/@RujayTV',
                    description: 'Beats de 85-95 BPM para practicar composición clásica'
                }
            ]
        },
        {
            id: 'mcing-4',
            title: 'Retórica Aplicada: Recursos Literarios del MC',
            description: 'Aliteración, anáfora, hipérbole y más. Eleva tu contenido con recursos retóricos que separan al escritor técnico del poeta callejero.',
            duration: '55 min',
            xpReward: 150,
            level: 'Writer',
            content: [
                {
                    type: 'heading',
                    content: 'La Retórica: El Arma Secreta del MC Writer'
                },
                {
                    type: 'text',
                    content: 'Los recursos retóricos no son adornos literarios pretenciosos: son herramientas técnicas que multiplican el impacto de tus palabras. Un MC que domina retórica puede transmitir ideas complejas de forma memorable y emotiva.'
                },
                {
                    type: 'heading',
                    content: 'Aliteración: La Música de las Consonantes'
                },
                {
                    type: 'text',
                    content: 'La aliteración es la repetición deliberada de consonantes en palabras cercanas. Crea un efecto musical y enfatiza conceptos. Es especialmente potente en rap porque refuerza el ritmo percusivo.'
                },
                {
                    type: 'quote',
                    content: 'Ejemplo de aliteración: "Puños potentes provocan pánico, plomo pesado, parceros pendientes del precio."'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Construcción Aliterativa - Elige una consonante (p, s, t, k). Escribe 4 barras donde esa consonante aparezca al menos 3 veces por barra de forma natural. El desafío: que suene orgánico, no forzado. La aliteración debe servir al contenido, no dominarlo.'
                },
                {
                    type: 'heading',
                    content: 'Anáfora: El Poder de la Repetición Estratégica'
                },
                {
                    type: 'text',
                    content: 'La anáfora repite una palabra o frase al inicio de versos consecutivos. Genera énfasis, ritmo hipnótico y unidad conceptual. Es un recurso de impacto psicológico directo.'
                },
                {
                    type: 'list',
                    content: 'Ejemplo de anáfora efectiva:',
                    items: [
                        'Yo vengo del barro, donde las promesas mueren...',
                        'Yo vengo del barro, donde el hambre es maestra...',
                        'Yo vengo del barro, pero miro hacia las estrellas...'
                    ]
                },
                {
                    type: 'tip',
                    content: 'La anáfora funciona mejor en grupos de 3-4 líneas. Más de eso puede volverse repetitivo. Menos de 3 no genera el efecto acumulativo necesario.'
                },
                {
                    type: 'heading',
                    content: 'Hipérbole: La Exageración con Propósito'
                },
                {
                    type: 'text',
                    content: 'La hipérbole es la exageración deliberada para enfatizar una verdad emocional. El rap vive de hipérboles: no se trata de mentir, sino de amplificar la realidad para transmitir intensidad.'
                },
                {
                    type: 'quote',
                    content: 'Hipérbole clásica: "Tengo más hambre que mil lobos en invierno" - no es literal, pero transmite desesperación auténtica.'
                },
                {
                    type: 'heading',
                    content: 'Storytelling: Narrativa con Estructura de Tres Actos'
                },
                {
                    type: 'text',
                    content: 'El storytelling en rap sigue la estructura narrativa universal: planteamiento (situación inicial), nudo (conflicto/tensión), desenlace (resolución). Debe ser creíble, emotiva y dirigida a una audiencia específica.'
                },
                {
                    type: 'list',
                    content: 'Elementos de storytelling efectivo:',
                    items: [
                        'PLANTEAMIENTO: Establece personajes, lugar, situación. Crea empatía inmediata.',
                        'NUDO: Introduce conflicto o problema. Aquí vive la tensión dramática.',
                        'DESENLACE: Resuelve (o no) el conflicto. Debe dejar impacto emocional duradero.',
                        'CREDIBILIDAD: Detalles sensoriales concretos (olores, texturas, sonidos específicos).',
                        'EMOCIÓN: El oyente debe sentir algo. Sin emoción no hay conexión.'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Referentes de Storytelling: Nas y Eminem'
                },
                {
                    type: 'text',
                    content: 'Nas construye imágenes evocativas con detalles sensoriales precisos que transportan al oyente. Eminem mezcla verdad autobiográfica con ficción estratégica para crear narrativas que se sienten brutalmente honestas aunque no sean 100% literales.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Narrativa de Tres Actos - Escribe una historia de 24 barras (3 versos de 8). Verso 1: Planteamiento con detalles sensoriales (¿qué ves, hueles, sientes?). Verso 2: Nudo con tensión creciente. Verso 3: Desenlace que deje una reflexión. Tema sugerido: "La última vez que confié en alguien". Debe ser lo suficientemente específica para ser creíble, lo suficientemente universal para ser relateable.'
                },
                {
                    type: 'warning',
                    content: 'La retórica mal usada suena pretenciosa. Estos recursos deben servir al mensaje, no decorarlo artificialmente. Si un recurso no añade claridad o impacto emocional, elimínalo.'
                }
            ],
            resources: [
                {
                    type: 'video',
                    title: 'La ingeniería del remate',
                    url: '/curriculum/mcing/La_ingenieria_del_remate.mp4',
                    description: 'Cómo usar las figuras retóricas para lograr punchlines precisos.'
                },
                {
                    type: 'tool',
                    title: 'RapScript - Práctica de Storytelling',
                    url: 'https://rapscript.net/es/',
                    description: 'Modo temático para practicar narrativas improvisadas'
                },
                {
                    type: 'video',
                    title: 'Análisis: Storytelling en "Rewind" de Nas',
                    url: 'https://www.youtube.com/results?search_query=nas+rewind+storytelling+analysis',
                    description: 'Deconstrucción de una obra maestra narrativa del Hip Hop'
                }
            ]
        },
        {
            id: 'mcing-5',
            title: 'Técnica King: Double Tempo y Física del Flow',
            description: 'Duplica tu densidad silábica sin perder coherencia. Comprende la física del rap: 90 BPM = 0.66 segundos por beat. De 12 a 24 sílabas por compás.',
            duration: '60 min',
            xpReward: 200,
            level: 'King',
            content: [
                {
                    type: 'heading',
                    content: 'Double Tempo: La Frontera Técnica'
                },
                {
                    type: 'text',
                    content: 'El double tempo consiste en duplicar la cantidad de sílabas por compás manteniendo coherencia lírica y dicción perfecta. Es la diferencia entre un MC técnico y un MC King. No se trata de rapear rápido por rapear rápido: se trata de densidad lírica con control absoluto.'
                },
                {
                    type: 'list',
                    content: 'Niveles de densidad silábica por compás:',
                    items: [
                        'TOY: 8-12 sílabas/compás. Flow básico con espacios amplios.',
                        'WRITER: 12-16 sílabas/compás. Flow estándar profesional.',
                        'KING: 20-24 sílabas/compás. Double tempo con control técnico.',
                        'LEGEND: 24+ sílabas/compás con variaciones rítmicas complejas.'
                    ]
                },
                {
                    type: 'heading',
                    content: 'La Física del Rap: Matemática del Tempo'
                },
                {
                    type: 'text',
                    content: 'A 90 BPM (boom bap clásico), cada beat dura 0.66 segundos. Un compás completo de 4 beats = 2.64 segundos. Si rapeas 24 sílabas en ese compás, produces aproximadamente 9 sílabas por segundo. Esto requiere entrenamiento muscular específico de lengua, labios y respiración.'
                },
                {
                    type: 'quote',
                    content: 'A 90 BPM: un beat = 0.66 segundos. King level = 20-24 sílabas/compás = ~9 sílabas/segundo. Esta es la métrica objetiva de la maestría técnica.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Entrenamiento Double Tempo - Busca un beat de trap a 90 BPM. Fase 1: Rapea una frase simple de 8 sílabas en 1 compás, controlando la dicción. Fase 2: Duplica la frase a 16 sílabas manteniendo claridad. Fase 3: Alcanza 20-24 sílabas sin perder articulación. Graba cada fase. Si en la grabación no se entiende cada palabra, estás yendo demasiado rápido. La velocidad sin dicción no es habilidad, es ruido.'
                },
                {
                    type: 'heading',
                    content: 'Entrenamiento de Palabras Cronometradas'
                },
                {
                    type: 'text',
                    content: 'El método de palabras cada 2 segundos sobre beats de trap es el entrenamiento estándar para desarrollar double tempo. Usa RapScript configurado a intervalos de 2 segundos, nivel avanzado. Cada palabra que aparece en pantalla debe ser incorporada fluidamente a tu freestyle sin romper el flow.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: RapScript Avanzado - Entra a RapScript.net. Configura: idioma español, dificultad avanzada, intervalo 2 segundos. Pon un beat de 85-95 BPM. Rapea incorporando cada palabra que aparece sin pausas. Haz sesiones de 5 minutos diarios durante 30 días. Verás progresión mensurable en densidad silábica y agilidad mental.'
                },
                {
                    type: 'heading',
                    content: 'Metaplasmo: Alteración Acentual Táctica'
                },
                {
                    type: 'text',
                    content: 'El metaplasmo consiste en alterar la acentuación natural de una palabra para que encaje en el ritmo deseado. Es una herramienta avanzada que debe usarse con cautela: mal empleada, suena forzada y rompe la naturalidad del flow.'
                },
                {
                    type: 'quote',
                    content: 'Ejemplo de metaplasmo: "TeléFOno" en lugar de "teLÉfono" para hacer coincidir la sílaba acentuada con el tiempo 4. Úsalo estratégicamente, no por defecto.'
                },
                {
                    type: 'warning',
                    content: 'El metaplasmo es como la sal: un poco mejora el sabor, demasiado arruina el plato. Si necesitas forzar la acentuación en cada línea, el problema no es la palabra, es tu estructura rítmica. Reconsidera el verso completo.'
                },
                {
                    type: 'heading',
                    content: 'Palabras Esdrújulas y Sincronización Compleja'
                },
                {
                    type: 'text',
                    content: 'Las palabras esdrújulas (acentuadas en la antepenúltima sílaba: "rápido", "técnica", "música") requieren precisión especial. El acento debe caer en el 4° tiempo de la 4ª barra para mantener coherencia rítmica. Dominarlas te da flexibilidad lírica superior.'
                },
                {
                    type: 'tip',
                    content: 'Practica con metrónomo. Configúralo a 90 BPM con acento en el 4° tiempo. Recita versos donde las esdrújulas caigan exactamente en ese clic. Este entrenamiento métrico consciente se volverá automático.'
                }
            ],
            resources: [
                {
                    type: 'video',
                    title: 'La Alquimia de la Limitación',
                    url: '/curriculum/mcing/La_Alquimia_de_la_Limitacion.mp4',
                    description: 'Entrenar con restricciones para desatar creatividad técnica.'
                },
                {
                    type: 'video',
                    title: 'La Ingeniería de Rimas de MF DOOM (Parte 1)',
                    url: '/curriculum/mcing/La_Ingenieria_de_Rimas_de_MF_DOOM.mp4',
                    description: 'Deconstruyendo el double tempo y rimas encadenadas.'
                },
                {
                    type: 'tool',
                    title: 'RapScript - Entrenamiento Cronometrado',
                    url: 'https://rapscript.net/es/',
                    description: 'Configura intervalos de 2 segundos para entrenar double tempo'
                },
                {
                    type: 'tool',
                    title: 'Red Bull Batalla App',
                    url: 'https://www.redbullbatalla.com/es',
                    description: 'App oficial con beats y trainer de freestyle profesional'
                },
                {
                    type: 'video',
                    title: 'Anabolic Beatz - Beats de Trap para Entrenamiento',
                    url: 'https://www.youtube.com/@AnabolicBeatz',
                    description: 'Beats modernos de 85-95 BPM para practicar densidad silábica'
                }
            ]
        },
        {
            id: 'mcing-6',
            title: 'Retórica Avanzada: Calambur, Paranomasia y Quiasmo',
            description: 'Recursos retóricos de nivel King: fragmentación silábica, juegos fonéticos complejos, inversión filosófica de términos.',
            duration: '50 min',
            xpReward: 200,
            level: 'King',
            content: [
                {
                    type: 'heading',
                    content: 'Retórica King: Más Allá del Flow Básico'
                },
                {
                    type: 'text',
                    content: 'Los recursos retóricos avanzados no son trucos: son herramientas de precisión que permiten transmitir múltiples capas de significado simultáneamente. Separan al MC técnico del poeta lírico. Requieren dominio del lenguaje y consciencia fonética extrema.'
                },
                {
                    type: 'heading',
                    content: 'Calambur: Fragmentación Silábica con Cambio Semántico'
                },
                {
                    type: 'text',
                    content: 'El calambur fragmenta y reagrupa sílabas de palabras para crear un significado completamente nuevo. Es el recurso retórico más ingenioso y difícil de ejecutar. Requiere que el oyente procese dos significados simultáneos: el literal y el reordenado.'
                },
                {
                    type: 'quote',
                    content: 'Ejemplo clásico de calambur: "Oro parece, plata no es" = "O ro parece, plata no es" (referencia al plátano). La reagrupación silábica crea el doble sentido.'
                },
                {
                    type: 'list',
                    content: 'Ejemplos aplicados al rap:',
                    items: [
                        '"Amo la rima" → "A molar, rima" (fragmentación que cambia verbo a expresión)',
                        '"Ellos hablan" → "El yo habla" (cambio de sujeto plural a interno)',
                        '"Platino, pero" → "Plata y oro" (reagrupación fonética que cambia materiales)'
                    ]
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Construcción de Calambures - Escribe 10 frases de 3-4 palabras. Intenta fragmentar y reagrupar las sílabas para crear significados alternativos. Solo 2 de cada 10 funcionarán: el calambur es difícil. Cuando encuentres uno que funcione, construye una barra completa alrededor de él donde el doble sentido sea el punchline final.'
                },
                {
                    type: 'heading',
                    content: 'Paranomasia: Sonidos Similares, Significados Opuestos'
                },
                {
                    type: 'text',
                    content: 'La paranomasia usa palabras de sonido similar pero significado diferente para crear contraste o ironía. Es especialmente efectiva en punchlines porque el cerebro registra primero el sonido, luego el contraste semántico.'
                },
                {
                    type: 'quote',
                    content: 'Paranomasia efectiva: "Quieren que venda discos, pero yo vendo principios / Ellos venden su alma, yo escribo epitafios" (vender/vender, discos/principios)'
                },
                {
                    type: 'heading',
                    content: 'Antanaclasis: Repetición con Significados Múltiples'
                },
                {
                    type: 'text',
                    content: 'La antanaclasis repite la misma palabra en contextos diferentes donde adquiere significados distintos. Genera profundidad conceptual: la palabra es idéntica, pero su sentido muta según el contexto.'
                },
                {
                    type: 'list',
                    content: 'Ejemplo de antanaclasis:',
                    items: [
                        '"El tiempo que perdí buscando tiempo para hacer tiempo de calidad" (tiempo como duración / tiempo como prioridad / tiempo como momento)'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Quiasmo/Retruécano: Inversión Filosófica de Términos'
                },
                {
                    type: 'text',
                    content: 'El quiasmo invierte el orden de palabras o conceptos en dos frases paralelas para crear contraste filosófico. Es el recurso favorito de los MCs conscientes porque permite expresar paradojas y contradicciones sociales de forma memorable.'
                },
                {
                    type: 'quote',
                    content: 'Quiasmo clásico: "No vivo para comer, como para vivir" - la inversión revela una filosofía de vida completa en una frase.'
                },
                {
                    type: 'list',
                    content: 'Ejemplos de quiasmo en rap:',
                    items: [
                        '"Algunos rapean lo que viven, yo vivo lo que rapeo"',
                        '"El sistema nos enseña a trabajar, nosotros enseñamos al sistema a respetar"',
                        '"Ellos escriben para vender, yo vendo porque escribo"'
                    ]
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Quiasmo Filosófico - Elige un tema social (educación, justicia, ambición). Escribe una afirmación simple sobre él en formato A-B. Ahora inviértela a B-A y ajusta para que el contraste revele una verdad más profunda. Ejemplo: "Estudiar para trabajar" → "Trabajar para poder estudiar" (revela desigualdad económica). Construye 4 barras que lleguen a este quiasmo como punchline final.'
                },
                {
                    type: 'heading',
                    content: 'Rimas Multisílabas de 7-8 Sílabas'
                },
                {
                    type: 'text',
                    content: 'Las rimas multisílabas de 7-8 sílabas son la cumbre técnica del MC writer. Requieren planificación estructural: no puedes improvisarlas fácilmente. Demuestran maestría absoluta del lenguaje y la fonética.'
                },
                {
                    type: 'quote',
                    content: 'Ejemplo de rima multisílaba: "Navegando en la oscuridad del pensamiento" / "Levantando cada palabra del cimiento" (8 sílabas rimadas: ...dad-del-pen-sa-mien-to)'
                },
                {
                    type: 'tip',
                    content: 'Usa el diccionario de rimas Doppelreim para encontrar rimas polisílabas. Pero no te vuelvas dependiente: la herramienta es para inspiración, no para reemplazo del ingenio.'
                },
                {
                    type: 'warning',
                    content: 'La retórica avanzada puede convertirse en exhibicionismo técnico vacío. Si tus recursos no sirven al mensaje, solo demuestran ego. Los MCs legendarios usan estos recursos para amplificar el contenido, no para ocultarlo.'
                }
            ],
            resources: [
                {
                    type: 'video',
                    title: 'La Ingeniería de Rimas de MF DOOM (Parte 2)',
                    url: '/curriculum/mcing/La_Ingenieria_de_Rimas_de_MF_DOOM_1.mp4',
                    description: 'Aplicación de metaplasmos, esdrújulas y complejidad extrema.'
                },
                {
                    type: 'tool',
                    title: 'Doppelreim - Diccionario de Rimas Polisílabas',
                    url: 'https://www.doppelreim.de/',
                    description: 'Encuentra rimas complejas de múltiples sílabas en varios idiomas'
                },
                {
                    type: 'tool',
                    title: 'El Rimador HH - Filtro por Terminaciones',
                    url: 'https://www.elrimador.com/',
                    description: 'Diccionario español especializado con filtros fonéticos'
                }
            ]
        },
        {
            id: 'mcing-7',
            title: 'Competición: FMS, Random Mode y Criterios de Juicio',
            description: 'Reglas de FMS, sistema de puntuación judicial (0-10), modos Random y Hard. Aprende los 4 criterios que definen a un campeón.',
            duration: '55 min',
            xpReward: 250,
            level: 'Legend',
            content: [
                {
                    type: 'heading',
                    content: 'FMS: La Liga de Campeones del Freestyle'
                },
                {
                    type: 'text',
                    content: 'La Freestyle Master Series (FMS) representa el estándar más alto de competición de freestyle en español. Entender sus reglas y criterios de juicio es fundamental para cualquier MC que aspire a competir profesionalmente.'
                },
                {
                    type: 'list',
                    content: 'Sistema de puntuación FMS:',
                    items: [
                        'Cada juez otorga una puntuación de 0 a 10 por batalla.',
                        'Base de puntuación: 5 puntos (desempeño neutro).',
                        'Por encima de 5: el competidor superó expectativas.',
                        'Por debajo de 5: el competidor tuvo un desempeño deficiente.',
                        'Los jueces ajustan según rendimiento relativo entre ambos competidores.'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Los 4 Criterios Fundamentales de Juicio'
                },
                {
                    type: 'text',
                    content: 'Cada juez evalúa la batalla según cuatro criterios principales. Un MC completo debe dominar los cuatro, no solo uno o dos. La debilidad en cualquiera puede costarte la batalla.'
                },
                {
                    type: 'list',
                    content: '1. CONTENIDO: Calidad, Originalidad, Coherencia, Profundidad',
                    items: [
                        'Calidad: ¿Las líneas son ingeniosas, impactantes, memorables?',
                        'Originalidad: ¿Evitas clichés? ¿Traes conceptos frescos?',
                        'Coherencia: ¿Tus líneas tienen conexión lógica o saltas sin sentido?',
                        'Profundidad: ¿Vas más allá de lo superficial? ¿Hay múltiples capas de significado?'
                    ]
                },
                {
                    type: 'list',
                    content: '2. FLOW: Surfeo Instrumental, Cadencia, Variación',
                    items: [
                        'Surfeo instrumental: ¿Encajas natural y creativamente en el beat?',
                        'Cadencia personal: ¿Tienes un flow reconocible o imitas a otros?',
                        'Variación rítmica: ¿Cambias de velocidad y patrón o eres monótono?',
                        'Sincronización: ¿Entras en la caja consistentemente?'
                    ]
                },
                {
                    type: 'list',
                    content: '3. DELIVERY: Intonación, Uso del Escenario, Fuerza del Mensaje',
                    items: [
                        'Intonación: ¿Modulas la voz para enfatizar punchlines?',
                        'Presencia escénica: ¿Usas el espacio, conectas con el público?',
                        'Dicción: ¿Cada palabra se entiende claramente?',
                        'Energía: ¿Tu performance comunica convicción o se siente apática?'
                    ]
                },
                {
                    type: 'list',
                    content: '4. RESPUESTA: Contra-ataque, Inmediatez, Uso Creativo del Momento',
                    items: [
                        'Contra-ataque efectivo: ¿Respondes a los ataques de tu rival?',
                        'Inmediatez: ¿Tus respuestas son rápidas o llegas tarde?',
                        'Uso del momento: ¿Incorporas estímulos del ambiente (público, objetos, comentarios)?',
                        'Desactivación: ¿Neutralizas los golpes del rival o los ignoras?'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Random Mode: Adaptabilidad Bajo Presión'
                },
                {
                    type: 'text',
                    content: 'El Random Mode introduce estímulos visuales o temáticos que cambian cada pocos segundos. El MC debe incorporar esos estímulos a su freestyle inmediatamente. Evalúa creatividad, agilidad mental y capacidad de improvisación verdadera.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Random Mode Simulado - Usa RapScript en modo temático con intervalo de 4 segundos. Pon un beat. Cada palabra que aparece es un estímulo obligatorio. Debes incorporarla a tu freestyle dentro de las siguientes 2 barras. Graba sesiones de 3 minutos. Revisa: ¿Cuántos estímulos incorporaste fluidamente? ¿Cuántos forzaste torpemente? La diferencia entre amateur y profesional está en la naturalidad de la incorporación.'
                },
                {
                    type: 'heading',
                    content: 'Hard Mode: Palabras Cada 2 Segundos'
                },
                {
                    type: 'text',
                    content: 'El Hard Mode es el test definitivo de densidad lírica y velocidad mental. Cada 2 segundos aparece una nueva palabra que debe integrarse al freestyle. Es extremadamente demandante: requiere años de entrenamiento para ejecutarlo con calidad.'
                },
                {
                    type: 'warning',
                    content: 'No intentes Hard Mode hasta que domines Random Mode. Saltar niveles genera malos hábitos: priorizar velocidad sobre coherencia. La progresión debe ser gradual o desarrollarás un freestyle ininteligible.'
                },
                {
                    type: 'heading',
                    content: 'Conexión con B-boying: El Ritmo es Físico'
                },
                {
                    type: 'text',
                    content: 'El ritmo no es solo auditivo: es físico. Asistir a cyphers de breakdance te enseña a sentir el beat en el cuerpo, no solo en la mente. Los mejores MCs entienden que el flow es movimiento corporal traducido a palabras. Observa cómo los b-boys marcan los tiempos con su cuerpo: ese conocimiento se transfiere directamente a tu flow.'
                },
                {
                    type: 'tip',
                    content: 'Graba todas tus batallas y sesiones de entrenamiento. La auto-evaluación honesta es la herramienta más poderosa de mejora. Pregúntate: ¿En qué criterio fui más débil? ¿Qué haría diferente?'
                }
            ],
            resources: [
                {
                    type: 'video',
                    title: 'De Toy a Leyenda: El Camino de la Competición',
                    url: '/curriculum/mcing/De_Toy_a_Leyenda.mp4',
                    description: 'Análisis de evolución hacia ligas profesionales.'
                },
                {
                    type: 'tool',
                    title: 'RapScript - Modos Random y Hard',
                    url: 'https://rapscript.net/es/',
                    description: 'Entrenamiento oficial de modos de competición'
                },
                {
                    type: 'tool',
                    title: 'Red Bull Batalla - App Oficial',
                    url: 'https://www.redbullbatalla.com/es',
                    description: 'Beats oficiales de competición y sistema de entrenamiento'
                },
                {
                    type: 'documentary',
                    title: 'FMS España - Temporadas Completas',
                    url: 'https://www.youtube.com/@UrbanRoostersTV',
                    description: 'Estudia batallas profesionales para entender criterios de juicio en acción'
                }
            ]
        },
        {
            id: 'mcing-8',
            title: 'Producción Vocal y Brand Management Profesional',
            description: 'Cadena vocal completa: EQ, compresión, reverb inverso, delays. Masterización en BandLab. Gestión de marca, booking y código Fair Play.',
            duration: '65 min',
            xpReward: 250,
            level: 'Legend',
            content: [
                {
                    type: 'heading',
                    content: 'La Cadena Vocal Profesional'
                },
                {
                    type: 'text',
                    content: 'Una grabación vocal profesional no es solo rapear en un micrófono. Requiere una cadena de procesamiento técnico específico que limpia, realza y posiciona tu voz en la mezcla. Aprende esta cadena y podrás producir material de calidad discográfica desde tu habitación.'
                },
                {
                    type: 'list',
                    content: 'Orden de la cadena vocal (CRÍTICO: respetar este orden):',
                    items: [
                        '1. EQ (Ecualización): Elimina frecuencias innecesarias (ruido bajo, resonancias molestas).',
                        '2. COMPRESIÓN: Nivela el volumen entre sílabas suaves y fuertes.',
                        '3. LIMITADOR: Previene picos de volumen que causen distorsión.',
                        '4. REVERB INVERSO: Efecto atmosférico pre-palabra (opcional, para impacto dramático).',
                        '5. DELAYS: Repeticiones rítmicas que añaden profundidad espacial.',
                        '6. ARMONIZACIONES: Capas vocales adicionales para enriquecer el sonido.'
                    ]
                },
                {
                    type: 'heading',
                    content: 'EQ: Limpieza de Frecuencias'
                },
                {
                    type: 'text',
                    content: 'El EQ no es para hacer que tu voz suene "mejor" artificialmente: es para eliminar lo que no debe estar ahí. Frecuencias bajas muddy (< 80Hz), resonancias nasales molestas (200-400Hz), sibilancias excesivas (8-12kHz).'
                },
                {
                    type: 'list',
                    content: 'Configuración básica de EQ para voces de rap:',
                    items: [
                        'High-pass filter a 80-100Hz: elimina ruido sub-bajo que no es voz.',
                        'Recorte suave en 200-300Hz si la voz suena "tubosa" o nasal.',
                        'Boost moderado en 3-5kHz para claridad y presencia (con cuidado).',
                        'De-esser o recorte suave en 8-12kHz si las "s" son demasiado agresivas.'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Compresión: Control Dinámico'
                },
                {
                    type: 'text',
                    content: 'La compresión reduce la diferencia entre tus sílabas más suaves y más fuertes. Resultado: voz consistente que se mantiene presente en la mezcla sin volverse agresiva. Para rap, compresión moderada (ratio 3:1 a 4:1) con ataque medio.'
                },
                {
                    type: 'heading',
                    content: 'Reverb Inverso y Delays Creativos'
                },
                {
                    type: 'text',
                    content: 'El reverb inverso es un efecto atmosférico donde la reverberación ocurre ANTES de la palabra, no después. Crea tensión dramática en punchlines importantes. Los delays rítmicos (eco sincronizado al tempo) añaden profundidad espacial y pueden enfatizar palabras clave.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Cadena Vocal en BandLab - Graba 8 barras sobre cualquier beat en BandLab (gratis, online). Aplica la cadena en orden: 1) EQ con high-pass a 100Hz, 2) Compresor ratio 3:1, 3) Limitador con techo a -1dB, 4) Delay de 1/4 nota al 20% wet. Compara con la grabación sin procesar. La diferencia debe ser dramática en claridad y presencia.'
                },
                {
                    type: 'heading',
                    content: 'Masterización: El Toque Final'
                },
                {
                    type: 'text',
                    content: 'La masterización es el proceso final que lleva tu mezcla a volumen competitivo y equilibrio frecuencial óptimo. BandLab ofrece masterización automática sorprendentemente buena. Para nivel profesional, aprende a usar limitador maestro y EQ sutil en el bus principal.'
                },
                {
                    type: 'heading',
                    content: 'Brand Management: De MC a Marca'
                },
                {
                    type: 'text',
                    content: 'Tu habilidad técnica es solo 50% de tu carrera. La otra mitad es gestión de marca: cómo te presentas, cómo te posicionas, cómo generas oportunidades. Un MC Legend entiende que es un negocio, no solo un artista.'
                },
                {
                    type: 'list',
                    content: 'Pilares de brand management para MCs:',
                    items: [
                        'IDENTIDAD VISUAL: Logo, paleta de colores, estética consistente en todas plataformas.',
                        'PRESENCIA DIGITAL: Redes sociales activas, contenido regular (freestyles cortos, proceso creativo).',
                        'NETWORKING: Asiste a eventos, cyphers, batallas como espectador. Conéctate con otros artistas.',
                        'BOOKING: Aprende a negociar cachés, contratos, riders técnicos para shows.',
                        'MONETIZACIÓN: Diversifica ingresos (shows, merch, clases, beats, colaboraciones).'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Código Fair Play: Ética del MC'
                },
                {
                    type: 'text',
                    content: 'El Hip Hop tiene un código ético no escrito que separa a los verdaderos MCs de los oportunistas. Respétalo o la comunidad te rechazará, sin importar tu habilidad técnica.'
                },
                {
                    type: 'list',
                    content: 'Principios del código Fair Play:',
                    items: [
                        'Respeta a quienes vinieron antes: estudia la historia, reconoce influencias.',
                        'No robes líneas: el plagio es muerte profesional en Hip Hop.',
                        'Apoya a tu escena local: asiste a eventos, colabora, construye comunidad.',
                        'Las batallas quedan en el escenario: separa competencia de enemistad personal.',
                        'Da crédito: a productores, beatmakers, ingenieros. El ego destruye carreras.',
                        'Enseña a los que vienen detrás: el conocimiento debe fluir, no acapararse.'
                    ]
                },
                {
                    type: 'quote',
                    content: 'Un MC Legend no solo domina la técnica: construye legado, comunidad y respeto duradero. La habilidad te abre puertas, el carácter te mantiene dentro.'
                },
                {
                    type: 'tip',
                    content: 'Estudia las carreras completas de MCs legendarios, no solo sus mejores batallas. Observa cómo gestionaron sus marcas, transiciones de carrera, colaboraciones estratégicas. El camino al éxito está documentado si sabes dónde mirar.'
                },
                {
                    type: 'warning',
                    content: 'El éxito rápido en redes sociales no equivale a respeto en la escena. Muchos "viral MCs" desaparecen porque priorizaron views sobre craft. Construye fundamentos sólidos: el reconocimiento genuino llega después, no antes.'
                }
            ],
            resources: [
                {
                    type: 'video',
                    title: 'El Proceso del MC',
                    url: '/curriculum/mcing/El_Proceso_del_MC.mp4',
                    description: 'Desde la escritura hasta el Brand Management.'
                },
                {
                    type: 'video',
                    title: 'La Evolución del MC',
                    url: '/curriculum/mcing/La_Evolucion_del_MC.mp4',
                    description: 'El impacto cultural y trayectoria de la vocería en el Hip Hop.'
                },
                {
                    type: 'video',
                    title: 'La Evolución del Hip Hop',
                    url: '/curriculum/mcing/La_Evolucion_del_Hip_Hop.mp4',
                    description: 'Historia transversal para cerrar el programa Legend.'
                },
                {
                    type: 'tool',
                    title: 'BandLab - DAW Gratuito Online',
                    url: 'https://www.bandlab.com/',
                    description: 'Grabación, mezcla y masterización profesional sin costo'
                },
                {
                    type: 'video',
                    title: 'NSM Beats - Beats Gratuitos Trap/Drill',
                    url: 'https://www.youtube.com/@NSMBeats',
                    description: 'Instrumentales de alta calidad para tus grabaciones'
                },
                {
                    type: 'video',
                    title: 'Nicop Records - Beats Boom Bap Clásico',
                    url: 'https://www.youtube.com/@NicopRecords',
                    description: 'Beats de 85-95 BPM estilo golden era'
                },
                {
                    type: 'document',
                    title: 'Hip Hop Virtual: Niveles y Recursos Gratuitos',
                    url: '/Hip Hop Virtual_ Niveles y Recursos Gratuitos.docx',
                    description: 'Guía completa de progresión de Toy a Legend'
                }
            ]
        }
    ],
    quizQuestions: [
        {
            id: 'mcing-quiz-1',
            question: 'En la técnica de respiración diafragmática correcta para MCs, ¿qué debe expandirse al inhalar?',
            options: [
                'El pecho, para llenar los pulmones completamente de aire',
                'El abdomen, mientras el diafragma desciende creando espacio pulmonar',
                'Los hombros, levantándolos para aumentar la capacidad torácica',
                'La garganta, para permitir mayor flujo de aire hacia las cuerdas vocales'
            ],
            correctIndex: 1,
            explanation: 'La respiración diafragmática correcta implica expandir el abdomen (no el pecho) al inhalar. El diafragma desciende, creando espacio para que los pulmones se expandan completamente. Esto proporciona el control de flujo de aire constante necesario para rapear con técnica profesional.',
            difficulty: 'basic'
        },
        {
            id: 'mcing-quiz-2',
            question: '¿Qué significa "entrar en la caja" en la terminología del MC?',
            options: [
                'Comenzar a rapear exactamente cuando entra el bombo en el tiempo 1',
                'Hacer que la sílaba tónica de la última palabra coincida con el tiempo 4 (golpe de caja)',
                'Mantener el flow dentro de los límites del compás sin salirse del tempo',
                'Terminar cada verso exactamente cuando termina el beat instrumental'
            ],
            correctIndex: 1,
            explanation: 'Entrar en la caja significa que la sílaba tónica (acentuada) de la última palabra de cada línea debe coincidir con el tiempo 4 del compás, que es donde cae el golpe de caja (snare). Esta es la ley básica del flow en Hip Hop y asegura sincronización rítmica correcta.',
            difficulty: 'intermediate'
        },
        {
            id: 'mcing-quiz-3',
            question: 'En una canción de Hip Hop profesional, ¿cuál es la sección más crítica y por qué?',
            options: [
                'El verso, porque es donde demuestras tu técnica lírica más compleja',
                'La intro, porque es la primera impresión que el oyente recibe de la canción',
                'El hook, porque contiene la idea central y es lo que el oyente recordará',
                'El bridge, porque rompe la monotonía y añade variedad estructural'
            ],
            correctIndex: 2,
            explanation: 'El hook (estribillo) es la sección más crítica porque contiene la idea central de la canción en forma condensada y memorable. Es lo que el oyente cantará y recordará. Si el hook falla, la canción falla, sin importar cuán técnicos sean los versos.',
            difficulty: 'intermediate'
        },
        {
            id: 'mcing-quiz-4',
            question: '¿Qué es el "calambur" como recurso retórico en el rap?',
            options: [
                'La repetición de una palabra al inicio de versos consecutivos para crear énfasis',
                'La exageración deliberada de una situación para transmitir intensidad emocional',
                'La fragmentación y reagrupación de sílabas que cambia completamente el significado',
                'La inversión del orden de palabras en dos frases paralelas para crear contraste'
            ],
            correctIndex: 2,
            explanation: 'El calambur es la fragmentación silábica y reagrupación de palabras que crea un significado completamente nuevo. Ejemplo: "Oro parece, plata no es" = "O ro parece, plata no es" (plátano). Es el recurso retórico más ingenioso y difícil, requiriendo que el oyente procese dos significados simultáneos.',
            difficulty: 'advanced'
        },
        {
            id: 'mcing-quiz-5',
            question: 'A 90 BPM (boom bap clásico), ¿cuántas sílabas por compás caracterizan el nivel "King" de densidad lírica?',
            options: [
                '8-12 sílabas, que es el flow básico estándar',
                '12-16 sílabas, que representa el nivel profesional intermedio',
                '20-24 sílabas, alcanzando aproximadamente 9 sílabas por segundo',
                '28-32 sílabas, que es el máximo técnicamente posible sin distorsión'
            ],
            correctIndex: 2,
            explanation: 'El nivel King se caracteriza por 20-24 sílabas por compás. A 90 BPM, cada beat dura 0.66 segundos, y un compás completo dura 2.64 segundos. Producir 24 sílabas en ese tiempo significa aproximadamente 9 sílabas por segundo, lo que requiere control técnico excepcional y entrenamiento específico.',
            difficulty: 'advanced'
        },
        {
            id: 'mcing-quiz-6',
            question: 'En el sistema de puntuación de FMS, ¿cuáles son los 4 criterios fundamentales que evalúan los jueces?',
            options: [
                'Velocidad, Volumen, Originalidad, Presencia escénica',
                'Contenido, Flow, Delivery, Respuesta',
                'Rima, Métrica, Improvisación, Técnica vocal',
                'Creatividad, Agresividad, Coherencia, Energía'
            ],
            correctIndex: 1,
            explanation: 'Los 4 criterios oficiales de FMS son: (1) CONTENIDO (calidad, originalidad, coherencia, profundidad), (2) FLOW (surfeo instrumental, cadencia), (3) DELIVERY (intonación, uso del escenario, fuerza del mensaje), (4) RESPUESTA (contra-ataque, inmediatez, uso creativo del momento). Un MC completo debe dominar los cuatro.',
            difficulty: 'expert'
        },
        {
            id: 'mcing-quiz-7',
            question: '¿Cuál es el orden correcto de la cadena vocal profesional para procesar una grabación de rap?',
            options: [
                'Compresión → EQ → Reverb → Delays → Limitador → Armonizaciones',
                'Reverb → EQ → Compresión → Armonizaciones → Delays → Limitador',
                'EQ → Compresión → Limitador → Reverb inverso → Delays → Armonizaciones',
                'Limitador → Compresión → EQ → Armonizaciones → Reverb → Delays'
            ],
            correctIndex: 2,
            explanation: 'El orden correcto es crítico: (1) EQ limpia frecuencias innecesarias, (2) COMPRESIÓN nivela dinámicas, (3) LIMITADOR previene distorsión por picos, (4) REVERB INVERSO añade atmósfera dramática, (5) DELAYS crean profundidad espacial, (6) ARMONIZACIONES enriquecen el sonido final. Alterar este orden compromete la calidad técnica.',
            difficulty: 'expert'
        }
    ]
},
  {
  branchId: 'djing',
  lessons: [
    {
      id: 'dj-001',
      title: 'El Tornamesa como Instrumento: Filosofía y Fundamentos',
      description: 'Comprende el cambio mental fundamental: el plato no reproduce música, GENERA frecuencias. Introducción al equipamiento esencial y la mentalidad del turntablist.',
      duration: '45 min',
      xpReward: 100,
      level: 'Toy',
      content: [
        {
          type: 'heading',
          content: 'La Revolución Mental del Turntablist'
        },
        {
          type: 'text',
          content: 'El primer obstáculo que debes superar no es técnico, es conceptual. Un DJ común usa el plato como reproductor de música. Un turntablist entiende que el plato es un GENERADOR DE FRECUENCIAS, un instrumento musical tan válido como una guitarra o un piano. El vinilo es tu cuerda, el crossfader es tu arco.'
        },
        {
          type: 'quote',
          content: 'El turntable no reproduce sonido. El turntable ES sonido. - Filosofía del scratching moderno'
        },
        {
          type: 'heading',
          content: 'Equipamiento Esencial: Los Cuatro Pilares'
        },
        {
          type: 'list',
          content: 'Componentes fundamentales del setup de DJ:',
          items: [
            'PLATOS/TORNAMESAS: Tu instrumento principal. Technics SL-1200 es el estándar de oro, pero cualquier plato con motor de torque directo y pitch control funciona',
            'MEZCLADORA (MIXER): El cerebro de tu setup. Mínimo 2 canales, EQ de 3 bandas, crossfader reemplazable',
            'CROSSFADER: El "pulmón" del scratching. Controla qué canal se escucha. Su apertura/cierre crea los cortes. Tipos: curva suave (mixing) vs curva sharp (scratching)',
            'MONITORING: Audífonos cerrados (aíslan sonido externo) + monitores de estudio. Escuchar correctamente es 50% de la técnica'
          ]
        },
        {
          type: 'heading',
          content: 'Analógico vs Digital: El Eterno Debate'
        },
        {
          type: 'text',
          content: 'VINILO ANALÓGICO - Autenticidad táctil absoluta, respuesta física real del material, costo alto (15-30€ por disco), portabilidad difícil (peso, fragilidad), respeto OG máximo en la comunidad. DIGITAL (Serato/Traktor) - Sensación simulada pero cada vez más realista, costo medio-bajo (librería infinita), portabilidad fácil (laptop + controlador), DEBES DEMOSTRAR TU NIVEL porque muchos asumen que el software hace el trabajo.'
        },
        {
          type: 'tip',
          content: 'Comienza con digital para desarrollar técnica sin arruinar vinilos caros. Una vez domines los fundamentos, el salto a vinilo será natural y económicamente más sensato.'
        },
        {
          type: 'heading',
          content: 'Posición y Ergonomía'
        },
        {
          type: 'text',
          content: 'La altura del setup es crucial. Platos a la altura del ombligo-pecho. Codos doblados 90-120 grados. Peso distribuido en ambos pies. Mixer centrado. Crossfader alineado con tu mano dominante. Audífonos en una oreja (incoming track) dejando la otra libre (master output). Esta configuración previene lesiones por repetición y permite sesiones largas sin fatiga.'
        },
        {
          type: 'exercise',
          content: 'EJERCICIO DE FAMILIARIZACIÓN: 30 minutos explorando tu equipo. Enciende todo correctamente. Rutea el audio: plato → mixer → monitores. Practica poner/quitar el vinilo del plato sin rayarlo. Mueve el crossfader de izquierda a derecha 100 veces. Ajusta el pitch +8% y -8%. Escucha la diferencia de velocidad. Pon una canción y simplemente TOCA el vinilo mientras suena, siente la resistencia.'
        },
        {
          type: 'warning',
          content: 'NUNCA dejes el aguja sobre el vinilo cuando no esté sonando. La presión constante sin movimiento daña tanto el vinilo como la aguja. Siempre levanta el brazo cuando termines.'
        }
      ],
      resources: [
        {
          type: 'video',
          title: 'Conoce Tu Instrumento: El Tocadiscos',
          url: '${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/curriculum/djing/tocadiscos.mp4',
          description: 'Análisis profundo de la anatomía del tocadiscos y su rol como instrumento generador.'
        },
        {
          type: 'tool',
          title: 'Mixxx - Software DJ Gratuito',
          url: 'https://mixxx.org/',
          description: 'Plataforma open source completa para practicar. Compatible con controladores MIDI.'
        },
        {
          type: 'tool',
          title: 'Virtual DJ Home',
          url: 'https://www.virtualdj.com/download/',
          description: 'Versión gratuita ideal para empezar. Interfaz intuitiva y simulación realista.'
        }
      ]
    },
    {
      id: 'dj-002',
      title: 'Baby Scratch: La Madre de Todas las Técnicas',
      description: 'El scratch fundamental que construye memoria muscular y sensibilidad en los dedos. Sin dominar esto, todo lo demás es imposible.',
      duration: '60 min',
      xpReward: 150,
      level: 'Toy',
      content: [
        {
          type: 'heading',
          content: 'Por Qué el Baby Scratch es Sagrado'
        },
        {
          type: 'text',
          content: 'El baby scratch parece aburrido. Parece simple. Y esa es exactamente la trampa que atrapa al 80% de principiantes que fracasan. El baby scratch desarrolla TRES capacidades fundamentales: memoria muscular para movimiento forward/back consistente, sensibilidad en yemas de dedos para controlar presión sin frenar el disco, sincronización rítmica con el beat base. Sin estos tres pilares, los scratches avanzados serán torpes y descontrolados.'
        },
        {
          type: 'heading',
          content: 'Técnica Exacta del Baby Scratch'
        },
        {
          type: 'list',
          content: 'Configuración inicial:',
          items: [
            'Crossfader completamente ABIERTO (en el centro o en el lado de tu plato activo)',
            'Volumen del canal del scratch al 75-80%',
            'Elige un sonido con ataque claro: voz diciendo "Ahhh", bombo, scratch sample',
            'Marca con sticker o grease pencil el punto exacto donde empieza el sonido'
          ]
        },
        {
          type: 'text',
          content: 'EJECUCIÓN: Coloca dedos índice y medio ligeramente sobre el vinilo, cerca del sello central. Presión mínima, solo contacto. Empuja el disco HACIA ADELANTE suavemente hasta que el sonido termine (generalmente 1/4 de vuelta). Sin pausa, tira HACIA ATRÁS hasta el punto marcado. El sonido se escucha en AMBAS direcciones (forward y back) porque el crossfader está abierto.'
        },
        {
          type: 'tip',
          content: 'Si el disco se detiene cuando tocas el vinilo, estás aplicando demasiada presión. Imagina que el vinilo está cubierto de polvo mojado y no quieres mancharte los dedos. Esa es la ligereza correcta.'
        },
        {
          type: 'heading',
          content: 'Sincronización Rítmica: El Verdadero Desafío'
        },
        {
          type: 'text',
          content: 'Reproduce un beat simple en el otro plato (o desde el software) a 90 BPM. Ahora haz baby scratch sincronizado para que el INICIO del sonido forward caiga exactamente en el snare (tiempos 2 y 4 de cada compás). Boom-SCRATCH-Boom-SCRATCH. Este es el entrenamiento que separa a DJs serios de aficionados. Estás entrenando dos cerebros independientes: uno mantiene el beat, otro scratcha en tiempo.'
        },
        {
          type: 'exercise',
          content: 'RUTINA DE 2 SEMANAS: 15 minutos diarios, sin excepción. Días 1-3: Baby scratch sin beat, enfoque en movimiento suave y retorno al punto exacto. Días 4-7: Con beat a 90 BPM, scratches en tiempos 2 y 4. Días 8-11: Aumenta a 100 BPM, añade scratches en octavos (8 scratches por compás). Días 12-14: 110 BPM, crea patrones: 2 rápidos + 1 lento, 3 scratches + pausa.'
        },
        {
          type: 'warning',
          content: 'NO avances a técnicas de crossfader (stab, chirp, transformer) hasta que puedas hacer baby scratch a 120 BPM perfectamente sincronizado durante 5 minutos sin errores. Este es el requisito absoluto.'
        },
        {
          type: 'heading',
          content: 'Errores Comunes y Correcciones'
        },
        {
          type: 'list',
          content: 'Problemas frecuentes:',
          items: [
            'Disco se detiene: Menos presión, dedos más ligeros',
            'Sonido inconsistente: No estás retornando al punto marcado, mejora tu referencia visual',
            'Ritmo irregular: Usa metrónomo, cuenta en voz alta "1-y-2-y-3-y-4-y"',
            'Fatiga rápida en antebrazo: Relaja hombro, el movimiento viene del codo, no de muñeca',
            'Sonido muy bajo: Vinilo gastado o presión de aguja incorrecta, verifica calibración del brazo'
          ]
        },
        {
          type: 'quote',
          content: 'El baby scratch es el fundamento. Un edificio de 100 pisos con cimientos débiles colapsa. Respeta el proceso. - QBert'
        }
      ],
      resources: [
        {
          type: 'video',
          title: 'Deconstruyendo el Scratch',
          url: '${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/curriculum/djing/deconstruyendo-scratch.mp4',
          description: 'Desglose en cámara lenta del movimiento baby scratch perfecto.'
        },
        {
          type: 'tool',
          title: 'Looperman - Samples Gratuitos',
          url: 'https://www.looperman.com/',
          description: 'Miles de scratch samples y beats para practicar sin costo.'
        },
        {
          type: 'tool',
          title: 'BandLab',
          url: 'https://www.bandlab.com/',
          description: 'Graba tus sesiones de práctica para análisis posterior.'
        }
      ]
    },
    {
      id: 'dj-003',
      title: 'Beatmatching Manual: El Arte Perdido',
      description: 'Sincronizar dos canciones a mano, sin botón SYNC. La habilidad que define a un DJ real y que el software amenaza con extinguir.',
      duration: '75 min',
      xpReward: 200,
      level: 'Writer',
      content: [
        {
          type: 'heading',
          content: 'Por Qué el SYNC es Tu Enemigo Durante el Aprendizaje'
        },
        {
          type: 'text',
          content: 'El software moderno tiene un botón mágico: SYNC. Presionas y ambas canciones quedan perfectamente alineadas. Es como aprender a conducir solo en automático y luego pretender manejar manual en una montaña. El beatmatching manual desarrolla: oído crítico para detectar desincronización de milisegundos, comprensión profunda de estructura rítmica, capacidad de rescate cuando la tecnología falla (y SIEMPRE falla en el momento menos conveniente), respeto absoluto de cualquier DJ profesional.'
        },
        {
          type: 'warning',
          content: 'REGLA DURANTE ENTRENAMIENTO: El botón SYNC está prohibido. Cubre el botón con cinta adhesiva si es necesario. Esta disciplina es no negociable.'
        },
        {
          type: 'heading',
          content: 'El Proceso de 5 Pasos del Beatmatching'
        },
        {
          type: 'list',
          content: 'Metodología sistemática:',
          items: [
            'PASO 1 - Identificar BPM: Usa contador o cuenta manualmente. Cuenta kicks durante 15 segundos, multiplica por 4. Ejemplo: 32 kicks en 15s = 128 BPM',
            'PASO 2 - Ajustar Pitch/Tempo: Si canción A = 128 BPM y B = 125 BPM, diferencia = 2.4%. Ajusta pitch de B a +2.4%',
            'PASO 3 - Configurar Audífonos: Incoming track en oreja IZQUIERDA, master en oreja DERECHA (o viceversa según preferencia). Esta separación es CRÍTICA',
            'PASO 4 - Sincronizar Kicks: Inicia canción B en el kick. Escucha ambos kicks. Si B adelanta (oyes kick B antes), empuja plato hacia atrás. Si atrasa, empuja adelante',
            'PASO 5 - Fine-Tuning: Micro ajustes de pitch hasta que kicks suenen como UNO SOLO. Toma tiempo, la paciencia es parte de la técnica'
          ]
        },
        {
          type: 'heading',
          content: 'La Fórmula Matemática del BPM'
        },
        {
          type: 'text',
          content: 'Diferencia porcentual = ((BPM_objetivo - BPM_actual) / BPM_actual) × 100. EJEMPLO: Tienes A=128 BPM sonando. Quieres mezclar B=125 BPM. Cálculo: (128-125)/125 × 100 = 2.4%. Ajusta pitch de B en +2.4%. Si tu mixer tiene pitch de ±8%, cada marca representa aproximadamente 0.5%, entonces mueve aproximadamente 5 marcas hacia arriba.'
        },
        {
          type: 'tip',
          content: 'Los primeros 50 beatmatches tomarán 3-5 minutos cada uno. Después de 200 repeticiones, lo harás en 30 segundos. Es pura neuroplasticidad. El cerebro construye autopistas neuronales con la repetición.'
        },
        {
          type: 'heading',
          content: 'Phrasing: Transiciones Invisibles'
        },
        {
          type: 'text',
          content: 'Beatmatching sincroniza velocidad. Phrasing sincroniza ESTRUCTURA. La música house/hip hop se organiza en bloques de 4, 8, 16, 32 compases. Una transición perfecta ocurre cuando la canción entrante inicia su frase al MISMO TIEMPO que la saliente completa su frase. Resultado: transición invisible, la audiencia no detecta el cambio. Cuenta los compases: 1-2-3-4, 2-2-3-4, 3-2-3-4... en el octavo compás, inicia la siguiente canción.'
        },
        {
          type: 'heading',
          content: 'Harmonic Mixing: La Rueda Camelot'
        },
        {
          type: 'text',
          content: 'Beatmatching es sincronizar ritmo. Harmonic mixing es sincronizar TONALIDAD. La Camelot Wheel organiza las 12 tonalidades musicales en un círculo numerado (1A-12A para menores, 1B-12B para mayores). Reglas: Mezclar misma clave = perfecto (8A con 8A). Mezclar ±1 número = compatible (8A con 7A o 9A). Mezclar misma letra cambio número = compatible (8A con 8B). Saltar más de 1 = choque armónico, disonancia.'
        },
        {
          type: 'exercise',
          content: 'RUTINA DE BEATMATCHING - SEMANA 1: Selecciona 3 canciones entre 120-130 BPM. Día 1-2: Beatmatch canción 1 con 2, repite 10 veces. Día 3-4: Beatmatch canción 2 con 3, repite 10 veces. Día 5-6: Beatmatch canción 1 con 3 (mayor diferencia de BPM). Día 7: Mezcla las tres en secuencia: 1→2→3→1. Tu objetivo: cada transición toma menos de 60 segundos desde que pones la aguja hasta que están sincronizadas.'
        },
        {
          type: 'text',
          content: 'SEMANA 2-3: Expande a 10 canciones variadas (110-140 BPM). Practica transiciones aleatorias. Grábate y escucha: ¿detectas el momento exacto del beatmatch? Si es audible, necesitas más práctica. Si es invisible, estás listo para nivel avanzado.'
        },
        {
          type: 'quote',
          content: 'El beatmatching no es una técnica. Es una conversación entre dos canciones que solo tú puedes traducir. - Filosofía del DJ'
        }
      ],
      resources: [
        {
          type: 'video',
          title: 'Beatmatching 101',
          url: '${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/curriculum/djing/beatmatching.mp4',
          description: 'Ejemplo práctico de beatmatching a oído sin sincronización automática.'
        },
        {
          type: 'document',
          title: 'Camelot Wheel - Guía Visual',
          url: 'https://mixedinkey.com/harmonic-mixing-guide/',
          description: 'Referencia completa de mezcla armónica y compatibilidad de tonalidades.'
        },
        {
          type: 'tool',
          title: 'Mixxx con Ejercicios de Beatmatching',
          url: 'https://mixxx.org/',
          description: 'Desactiva SYNC y usa modo manual para entrenar correctamente.'
        }
      ]
    },
    {
      id: 'dj-004',
      title: 'Scratches con Crossfader: Stab, Chirp y Transformer',
      description: 'Los scratches intermedios que introducen el crossfader como instrumento rítmico. Aquí comienza el verdadero turntablism.',
      duration: '90 min',
      xpReward: 250,
      level: 'Writer',
      content: [
        {
          type: 'heading',
          content: 'El Crossfader como Segundo Instrumento'
        },
        {
          type: 'text',
          content: 'En el baby scratch, el crossfader está abierto y pasivo. Ahora se activa. El crossfader se convierte en un interruptor rítmico que ESCULPE el sonido. Mano del vinilo controla CUÁNDO suena. Mano del crossfader controla QUÉ PARTE suena. Esta independencia de manos es el primer obstáculo cognitivo serio. Tu cerebro debe controlar dos patrones simultáneos y desincronizados.'
        },
        {
          type: 'heading',
          content: 'STAB: El Golpe Percusivo'
        },
        {
          type: 'text',
          content: 'CONFIGURACIÓN: Crossfader completamente CERRADO (lado opuesto a tu plato de scratch). EJECUCIÓN: Empuja vinilo forward. Justo cuando el sonido INICIA, abre el crossfader de golpe. El sonido ataca violento. Antes de terminar el movimiento forward, CIERRA el crossfader. Retrae el vinilo (no se oye porque fader cerrado). Repite. RESULTADO: Solo escuchas el INICIO del sonido en forward. El back es silencioso. Suena como: "TA-silencio-TA-silencio-TA".'
        },
        {
          type: 'list',
          content: 'Claves del Stab perfecto:',
          items: [
            'Timing: Fader abre JUSTO cuando sonido empieza, ni antes ni después',
            'Duración: Fader abierto 0.2-0.3 segundos, sonido cortado antes de terminar',
            'Ritmo: Stabs en tiempo con el beat base, típicamente en snare (tiempos 2 y 4)',
            'Fader cerrado durante TODO el retorno del vinilo'
          ]
        },
        {
          type: 'heading',
          content: 'CHIRP: El Corte de Pájaro'
        },
        {
          type: 'text',
          content: 'El chirp es un stab con cierre ULTRARRÁPIDO. DIFERENCIA CLAVE: En stab, fader abre y cierra con timing deliberado. En chirp, fader abre y cierra INSTANTÁNEO, casi simultáneo. RESULTADO: Sonido tan cortado que parece un "pío" de pájaro, de ahí el nombre. Duración visible del sonido: 0.05-0.1 segundos. TÉCNICA: Movimiento de muñeca explosivo, no de dedos. Como chasquear los dedos pero con toda la mano.'
        },
        {
          type: 'tip',
          content: 'Para dominar la velocidad del chirp: practica abrir/cerrar el fader sin vinilo. Solo fader. 100 repeticiones diarias durante una semana. Construye memoria muscular aislada.'
        },
        {
          type: 'heading',
          content: 'TRANSFORMER: Segmentación Robótica'
        },
        {
          type: 'text',
          content: 'CONCEPTO: Disco se mueve LENTO y CONTINUO en una dirección. Mientras, fader hace clicks RÁPIDOS (abre-cierra-abre-cierra). RESULTADO: Un sonido largo se fragmenta en ráfagas robóticas. Como un láser pulsante. EJECUCIÓN: Empuja vinilo forward LENTO (2-3 segundos para movimiento completo). Simultáneamente, fader: abre-0.1s-cierra-0.1s-abre-0.1s-cierra. 5-8 clicks durante el forward. Suena: "Ta-ta-ta-ta-ta-ta" con efecto robótico.'
        },
        {
          type: 'warning',
          content: 'El transformer es físicamente demandante para la mano del fader. Calienta con stabs/chirps antes de sesiones de transformer. Tensión en tendones puede causar lesiones si practicas transformer frío.'
        },
        {
          type: 'heading',
          content: 'Rutina de Entrenamiento Integrada'
        },
        {
          type: 'exercise',
          content: 'SESIÓN DIARIA DE 35 MINUTOS: [0-5min] Calentamiento: Baby scratch a 100 BPM, fader abierto, enfoque en suavidad. [5-15min] Stabs: Beat a 90 BPM. 8 stabs por compás (8vos). Fader cierra COMPLETAMENTE entre cada stab. Si oyes el retorno, fader no cerró bien. [15-25min] Chirps: Mismo beat. Alterna velocidad: 4 chirps lentos (negras), 8 chirps medios (8vos), 16 chirps rápidos (16avos). [25-35min] Transformer: Reduce BPM a 80. Un transformer de 8 clicks por compás. Mantén vinilo moviéndose constante, solo fader varía.'
        },
        {
          type: 'heading',
          content: 'Patrones Rítmicos Avanzados'
        },
        {
          type: 'text',
          content: 'Combina técnicas en frases de 4 compases: [Compás 1] Baby scratch continuo. [Compás 2] 4 stabs en tiempos 1-2-3-4. [Compás 3] 8 chirps rápidos. [Compás 4] 1 transformer de 8 clicks. Repite el loop. Grábalo. Si mantiene groove y no suena errático, dominas el nivel Writer de scratching.'
        },
        {
          type: 'quote',
          content: 'El crossfader no esconde el sonido. El crossfader CREA el sonido. Es el pincel, el vinilo es solo la pintura. - D-Styles'
        }
      ],
      resources: [
        {
          type: 'video',
          title: 'El Arte del Scratch con Fader',
          url: '${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/curriculum/djing/arte-scratch.mp4',
          description: 'Técnicas esenciales de crossfader: Stab y Chirp demostrados.'
        },
        {
          type: 'document',
          title: 'TTM en Español - Notación de Scratches',
          url: 'https://www.ttm-dj.com/TTM_Castellano.pdf',
          description: 'Sistema de transcripción gráfica para documentar y estudiar scratches.'
        },
        {
          type: 'tool',
          title: 'Virtual DJ - Práctica de Scratches',
          url: 'https://www.virtualdj.com/download/',
          description: 'Modo scratch con samples incluidos para entrenamiento.'
        }
      ]
    },
    {
      id: 'dj-005',
      title: 'Flare y Crab: La Frontera de la Velocidad Humana',
      description: 'Técnicas avanzadas que requieren independencia de dedos y velocidad extrema. El Crab es considerado el scratch más difícil técnicamente.',
      duration: '90 min',
      xpReward: 300,
      level: 'King',
      content: [
        {
          type: 'heading',
          content: 'FLARE: El Click Invisible'
        },
        {
          type: 'text',
          content: 'CAMBIO DE PARADIGMA: Todos los scratches anteriores comienzan con fader CERRADO. El flare comienza con fader ABIERTO. Disco mueve forward, fader hace un click rápido (cierra-abre), disco sigue moviendo. RESULTADO: Un movimiento continuo del vinilo produce DOS sonidos gracias al click del fader. Magia matemática: 1 movimiento = 2 sonidos.'
        },
        {
          type: 'list',
          content: 'Anatomía del Flare:',
          items: [
            'INICIO: Fader completamente abierto, sonido audible',
            'CLICK: Cierre brevísimo (0.05s) y reapertura inmediata, crea corte',
            'FINAL: Fader permanece abierto, sonido continúa',
            'El click sucede en MEDIO del movimiento del vinilo, no al inicio/final',
            'Forward produce 2 sonidos: [inicio-CLICK-final]. Back también: [inicio-CLICK-final]'
          ]
        },
        {
          type: 'heading',
          content: 'Tipos de Flare: Simple, Double, Orbit'
        },
        {
          type: 'text',
          content: 'FLARE SIMPLE: 1 click por movimiento = 2 sonidos por dirección. Forward: Ta-ta. Back: Ta-ta. Total: 4 sonidos con movimiento forward-back. FLARE DOBLE: 2 clicks por movimiento = 4 sonidos por dirección. Forward con 2 clicks rápidos: Ta-ta-ta-ta. Requiere velocidad de muñeca extrema. ORBIT: Flares encadenados sin pausa. Flare forward + flare back + flare forward = flujo continuo de sonidos cortados. Suena como ametralladora.'
        },
        {
          type: 'tip',
          content: 'El flare requiere crossfader con curva sharp y recorrido corto. Un fader de mixing (curva suave) hace el flare casi imposible. Verifica configuración de tu mixer o ajusta en software.'
        },
        {
          type: 'heading',
          content: 'CRAB SCRATCH: La Técnica Definitiva'
        },
        {
          type: 'text',
          content: 'El Crab es el Everest del scratching. CONCEPTO: 4 dedos (meñique, anular, medio, índice) golpean el crossfader contra el pulgar en secuencia ULTRARRÁPIDA. Cada dedo produce un click (cierra-abre). 4 dedos = 4 clicks en un movimiento de muñeca. RESULTADO: Mientras vinilo mueve forward lento, escuchas Ta-ta-ta-ta-ta-ta-ta-ta (8 sonidos en menos de 0.5 segundos).'
        },
        {
          type: 'text',
          content: 'TÉCNICA DEL CRAB: Coloca pulgar en lado inferior del crossfader. Dedos índice-medio-anular-meñique en lado superior. Movimiento: Como cerrar el puño rápido, pero cada dedo golpea el fader en secuencia: meñique→anular→medio→índice. Cada golpe mueve el fader de abierto a cerrado instantáneamente y rebota a abierto. La secuencia completa toma 0.15-0.2 segundos para 4 clicks.'
        },
        {
          type: 'warning',
          content: 'El Crab causa tensión extrema en tendones flexores. OBLIGATORIO: 10 minutos de calentamiento antes de practicar Crab. Usa ejercitador de dedos o pelota antiestrés diariamente. Descanso de 5 minutos cada 15 minutos de práctica. Ignorar esto causa tendinitis.'
        },
        {
          type: 'heading',
          content: 'Física del Scratching a 90 BPM'
        },
        {
          type: 'text',
          content: 'MATEMÁTICA DEL TIEMPO: A 90 BPM, 1 beat = 0.66 segundos. 1 semicorchea (16avo) = 0.16s. Un Crab de 4 clicks en un 16avo = 41 milisegundos por click. Esto está en el límite de velocidad neuromuscular humana. DJs elite como Craze alcanzan 5-6 clicks (Crab extendido con otros dedos) = 33ms por click. Esto explica por qué el Crab toma MESES de entrenamiento diario.'
        },
        {
          type: 'exercise',
          content: 'PROTOCOLO DE ENTRENAMIENTO CRAB (8 SEMANAS): SEMANAS 1-2 - Independencia de dedos: Ejercitador de mano 15min/día. Golpea mesa con secuencia meñique-anular-medio-índice, 200 repeticiones. SIN FADER todavía. SEMANAS 3-4 - Introducción al fader: Crab SIN vinilo. Solo clicks del fader. Objetivo: 3 clicks distinguibles. SEMANAS 5-6 - Integración: Vinilo en movimiento lento + 3 clicks de Crab. SEMANAS 7-8 - Velocidad: Aumenta velocidad del vinilo. Objetivo final: 4 clicks claros durante un forward de 0.5s.'
          },
        {
          type: 'heading',
          content: 'Construcción de Rutinas Complejas'
        },
        {
          type: 'text',
          content: 'Combina técnicas en secuencias de 8 compases: [C1-2] Baby scratch base. [C3] Flare simple × 4. [C4] Transformer de 6 clicks. [C5-6] Flare doble × 2. [C7] Crab × 2 (si dominado). [C8] Chirps rápidos × 8. Esta estructura demuestra dominio técnico completo del nivel King.'
        },
        {
          type: 'quote',
          content: 'El Crab no se aprende. El Crab se sufre, se conquista, se gana con sangre de ampollas en los dedos. - DJ Craze, 5 veces campeón DMC'
        }
      ],
      resources: [
        {
          type: 'video',
          title: 'Kinestesia en el Plato: Velocidad Extrema',
          url: '${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/curriculum/djing/kinestesia-plato.mp4',
          description: 'Entendiendo la memoria muscular y física de los scratches rápidos.'
        },
        {
          type: 'document',
          title: 'TTM - Transcripción de Flares y Crabs',
          url: 'https://www.ttm-dj.com/TTM_Castellano.pdf',
          description: 'Notación gráfica específica para visualizar clicks múltiples.'
        },
        {
          type: 'tool',
          title: 'Mixxx con Controlador MIDI',
          url: 'https://mixxx.org/',
          description: 'Configura crossfader físico con curva sharp para práctica realista.'
        }
      ]
    },
    {
      id: 'dj-006',
      title: 'Beat Juggling: Crear Música desde la Destrucción',
      description: 'La técnica más creativa del turntablism. Dos copias idénticas del mismo vinilo para deconstruir y recomponer canciones en tiempo real.',
      duration: '75 min',
      xpReward: 350,
      level: 'King',
      content: [
        {
          type: 'heading',
          content: 'La Filosofía del Beat Juggling'
        },
        {
          type: 'text',
          content: 'Beat juggling trasciende el scratching. No estás manipulando sonido, estás COMPONIENDO en vivo. Dos copias del mismo disco te permiten aislar kicks, snares, hi-hats, voces y reorganizarlos en patrones que NUNCA existieron en la canción original. Eres compositor, arreglista y ejecutante simultáneamente. Esto es jazz hecho con platos.'
        },
        {
          type: 'heading',
          content: 'Equipo y Preparación'
        },
        {
          type: 'list',
          content: 'Requisitos para beat juggling:',
          items: [
            'DOS COPIAS IDÉNTICAS del mismo vinilo o track digital',
            'Marcas visuales claras: usa stickers de colores para identificar kicks, snares, inicio de frase',
            'Mixer con crossfader de respuesta instantánea (curva sharp)',
            'Audífonos con monitoreo split (cada oreja escucha canal diferente)',
            'Canción con sección instrumental limpia (sin voces que delaten los cortes)'
          ]
        },
        {
          type: 'heading',
          content: 'Patrones Fundamentales de Juggling'
        },
        {
          type: 'text',
          content: 'ECHO (El Más Simple): Deja el beat base sonando en plato A. En plato B, carga el MISMO punto. Cada 2 beats, corta a B, suena 1 beat, corta de vuelta a A. Crea efecto de eco rítmico. Patrón: A-A-B-A-A-B. STUTTER (Tartamudeo): Congela un fragmento específico (ej: snare) y repítelo 4 veces antes de dejar continuar el beat. Requiere retornar al punto exacto repetidamente en B mientras A sigue avanzando. ROLL (Rodamiento): Alterna entre A y B cada MITAD de beat. Si beat es kick-snare-kick-snare, puedes hacer kick(A)-kick(B)-snare(A)-snare(B). Velocidad de alternancia crea sensación de rodamiento.'
        },
        {
          type: 'heading',
          content: 'Extensión de Frase: Detener el Tiempo'
        },
        {
          type: 'text',
          content: 'CONCEPTO AVANZADO: El público escucha un compás de 4 beats. Pero TÚ haces que ese compás dure 8, 12, 16 beats repitiendo fragmentos. EJECUCIÓN: Compás original es beat1-beat2-beat3-beat4. Plato A toca beat1-beat2. Cortas a B en el mismo punto, tocas beat1-beat2 otra vez. Vuelves a A que continuó hasta beat3-beat4. Resultado perceptual: el compás duró el doble. La audiencia siente que el tiempo se distorsionó.'
        },
        {
          type: 'tip',
          content: 'Comienza con canciones a 85-95 BPM. A esa velocidad tienes más tiempo físico para posicionar el vinilo entre cortes. Cuando domines, incrementa hasta 110-120 BPM.'
        },
        {
          type: 'exercise',
          content: 'EJERCICIO DE ECHO: Elige canción simple (ej: "Apache" de Incredible Bongo Band). [Paso 1] Marca visualmente el inicio de cada compás en ambos vinilos. [Paso 2] Deja A sonando normalmente. [Paso 3] Cada 4 beats, corta a B en el MISMO punto donde A empezó hace 4 beats. [Paso 4] Deja B sonar 2 beats. [Paso 5] Corta de vuelta a A. [Paso 6] Mientras A suena, retorna B al punto marcado. Repite el ciclo 20 veces sin perder el beat.'
        },
        {
          type: 'warning',
          content: 'Beat juggling requiere concentración extrema. Mantener dos líneas de tiempo mentales simultáneas es cognitivamente agotador. Sesiones de práctica NO deben exceder 30 minutos sin descanso o la fatiga mental causará errores en cascada.'
        },
        {
          type: 'heading',
          content: 'Creación de Ritmos Nuevos'
        },
        {
          type: 'text',
          content: 'NIVEL EXPERTO: Aísla elementos percusivos individuales y reordénalos. Canción original: Kick-Kick-Snare-Kick-Kick-Snare (patrón básico). Con juggling puedes crear: Kick-Snare-Snare-Kick-Snare-Kick (patrón complejo que no existe en la canción). TÉCNICA: Plato A toca kick, inmediatamente cortas a B posicionado en snare, cortas a A posicionado en siguiente snare, etc. Cada elemento proviene de un punto diferente del disco. Ensamblas un groove Frankenstein.'
        },
        {
          type: 'heading',
          content: 'La Sincronización Perfecta'
        },
        {
          type: 'text',
          content: 'El margen de error en beat juggling es de milisegundos. Un corte 50ms tarde y el beat suena desincronizado. ENTRENAMIENTO: Usa software con forma de onda visual. Graba tu juggling. Analiza en zoom máximo. Los cortes deben ocurrir EXACTAMENTE en el transiente del kick/snare. Si ves desfase visual, tu timing necesita ajuste. Repite hasta que los cortes sean invisibles en la forma de onda.'
        },
        {
          type: 'quote',
          content: 'Beat juggling es cirugía de sonido. Un milímetro de error y el paciente muere. Pero cuando lo haces perfecto, resucitas algo que nunca vivió. - DJ Shadow'
        }
      ],
      resources: [
        {
          type: 'video',
          title: 'Beat Juggling: El DJ como Compositor',
          url: '${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/curriculum/djing/beat-juggling-compositor.mp4',
          description: 'Cómo reestructurar bases percusivas en vivo utilizando dos copias.'
        },
        {
          type: 'tool',
          title: 'BandLab - Grabación Multi-Track',
          url: 'https://www.bandlab.com/',
          description: 'Graba y analiza tus sesiones de juggling con forma de onda visual.'
        },
        {
          type: 'archive',
          title: 'Apache Breaks - Sample Clásico',
          url: 'https://www.looperman.com/',
          description: 'Descarga versiones del break "Apache" ideal para practicar juggling.'
        }
      ]
    },
    {
      id: 'dj-007',
      title: 'Historia del Turntablism y TTM: Documentar la Revolución',
      description: 'Desde 1520 Sedgwick Avenue hasta el DMC. Aprende el sistema TTM para leer, escribir y comunicar scratches visualmente.',
      duration: '60 min',
      xpReward: 250,
      level: 'Legend',
      content: [
        {
          type: 'heading',
          content: '1973: El Big Bang del Hip Hop'
        },
        {
          type: 'text',
          content: '1520 Sedgwick Avenue, South Bronx. 11 de agosto de 1973. DJ Kool Herc organiza una fiesta para su hermana. Observa que la multitud explota durante los BREAKBEATS (secciones instrumentales sin voz, típicamente 8-16 compases). Herc inventa el MERRY-GO-ROUND: usa dos copias del mismo disco para extender el break infinitamente. Mientras un disco toca el break, carga el otro en el mismo punto. Cuando termina, corta al segundo. Repite. El break nunca termina. Herc también inventa el BACKSPIN: retroceder el vinilo manualmente para repetir una sección.'
        },
        {
          type: 'heading',
          content: '1975: El Accidente que Cambió Todo'
        },
        {
          type: 'text',
          content: 'Grand Wizard Theodore, 13 años, practica en su habitación con volumen alto. Su madre entra enojada exigiendo silencio. Theodore, asustado, detiene el disco con la mano MIENTRAS la música sigue saliendo por los parlantes (el otro plato seguía sonando). Escucha el sonido del vinilo frotándose bajo sus dedos. Repite el movimiento experimentalmente. Acaba de inventar el SCRATCH. Lo que nació como error se convierte en la técnica definitoria del turntablism.'
        },
        {
          type: 'list',
          content: 'Línea de tiempo fundacional:',
          items: [
            '1973 - DJ Kool Herc inventa Merry-Go-Round y extiende breakbeats',
            '1975 - Grand Wizard Theodore descubre el scratch accidentalmente',
            '1977 - Grandmaster Flash desarrolla Quick Mix Theory y perfecciona crossfader',
            '1983 - "Rockit" de Herbie Hancock con scratches de GrandMixer DXT lleva técnica al mainstream',
            '1985 - Primera batalla de DJs documentada (DMC UK)',
            '1991 - Primer campeonato DMC World DJ Championships formal',
            '1995 - Invisibl Skratch Piklz llevan turntablism a forma de arte puro'
          ]
        },
        {
          type: 'heading',
          content: 'Raíces Jamaiquinas: Los Sound Systems'
        },
        {
          type: 'text',
          content: 'DJ Kool Herc nació en Jamaica. Los Sound Systems jamaiquinos (DJs con equipos masivos compitiendo en calles) influenciaron directamente su enfoque. Concepto de "toasting" (MC hablando sobre beats) migra al Bronx y se convierte en el MCing. La cultura de "dubplate" (acetatos únicos) inspira la exclusividad de breaks. El turntablism tiene ADN caribeño, no solo afroamericano.'
        },
        {
          type: 'heading',
          content: 'TTM: El Lenguaje Visual del Scratching'
        },
        {
          type: 'text',
          content: 'TTM (Turntablist Transcription Method) es un sistema de notación gráfica inventado por John Carluccio en 1996. Permite ESCRIBIR scratches en papel como se escribe música en partitura. EJES: Vertical = movimiento del disco (arriba=forward, abajo=back). Horizontal = tiempo transcurrido. LÍNEAS: Gruesas/sólidas = crossfader ABIERTO (sonido audible). Finas/punteadas = crossfader CERRADO (silencio). RESULTADO: Un scratch completo se representa como diagrama de líneas donde puedes VER la técnica.'
        },
        {
          type: 'heading',
          content: 'Lectura de TTM: Ejemplo Práctico'
        },
        {
          type: 'text',
          content: 'BABY SCRATCH en TTM: Línea gruesa diagonal hacia arriba-derecha (forward audible), línea gruesa diagonal hacia abajo-derecha (back audible). Ambas líneas gruesas porque fader siempre abierto. STAB en TTM: Línea gruesa diagonal corta hacia arriba (forward audible solo al inicio), línea fina/punteada hacia abajo (back silencioso). TRANSFORMER en TTM: Línea diagonal larga hacia arriba INTERRUMPIDA por segmentos (grueso-fino-grueso-fino) = clicks del fader durante movimiento continuo.'
        },
        {
          type: 'tip',
          content: 'El TTM es especialmente valioso para estudiar rutinas de campeones. Puedes encontrar transcripciones de rutinas DMC ganadoras y analizarlas frame-by-frame, algo imposible solo con video.'
        },
        {
          type: 'heading',
          content: 'Aplicaciones del TTM'
        },
        {
          type: 'list',
          content: 'Usos prácticos del sistema:',
          items: [
            'DOCUMENTAR: Escribe tus rutinas para no olvidarlas. La memoria muscular falla, el papel no',
            'ESTUDIAR: Analiza rutinas de DJs profesionales transcriptas en TTM',
            'COMUNICAR: Explica una técnica a otro DJ sin necesidad de video o audio',
            'COMPONER: Diseña rutinas complejas en papel antes de ejecutarlas en platos',
            'EDUCAR: TTM permite enseñar scratching en formato escrito, como un método instrumental clásico'
          ]
        },
        {
          type: 'exercise',
          content: 'EJERCICIO DE TTM: Descarga el manual TTM en español (recurso incluido). Lee la sección de notación básica (páginas 1-10). Imprime una hoja de TTM en blanco. Transcribe estas técnicas que ya dominas: 1) Baby scratch de 4 beats, 2) Stab de 8 repeticiones, 3) Transformer de 6 clicks. Compara tu transcripción con ejemplos del manual. Si coinciden, comprendes el sistema.'
        },
        {
          type: 'quote',
          content: 'Antes del TTM, el scratching era tradición oral, como jazz antes de las partituras. Ahora es lenguaje escrito. El turntablism maduró. - John Carluccio, creador del TTM'
        },
        {
          type: 'text',
          content: 'LEGADO CONTEMPORÁNEO: Hoy, DJs como DJ Craze (5 títulos DMC), DJ Rafik (campeón 2011), y A-Trak (campeón más joven con 15 años) llevan el turntablism a territorios inexplorados. Técnicas como "twiddle" (manipulación con punta de dedos), "laser" (scratch continuo sin retorno), y "boomerang" (scratch con eco de delay) expanden el vocabulario. Pero TODOS se construyen sobre los fundamentos de Herc, Theodore y Flash. Respeta las raíces mientras innovas.'
        }
      ],
      resources: [
        {
          type: 'video',
          title: 'La Academia del Turntablism',
          url: '/videos/djing/academia-turntablism.mp4',
          description: 'Documentando la historia y transcripción gráfica de la disciplina.'
        },
        {
          type: 'video',
          title: 'De Error a Arte',
          url: '/videos/djing/accidente-arte.mp4',
          description: 'La historia del descubrimiento accidental del scratching.'
        },
        {
          type: 'document',
          title: 'TTM en Español - Manual Completo',
          url: 'https://www.ttm-dj.com/TTM_Castellano.pdf',
          description: 'Guía completa del sistema de transcripción turntablist en español.'
        },
        {
          type: 'documentary',
          title: 'Scratch (2001) - Documental Fundacional',
          url: 'https://www.youtube.com/results?search_query=scratch+documentary+2001',
          description: 'Documental esencial sobre la historia y cultura del turntablism.'
        },
        {
          type: 'archive',
          title: 'DMC World Championships - Archivo',
          url: 'https://www.dmcworld.com/',
          description: 'Acceso a rutinas históricas y campeonatos de las últimas décadas.'
        }
      ]
    }
  ],
  quizQuestions: [
    {
      id: 'dj-q001',
      question: '¿Cuál es la diferencia fundamental entre un DJ y un turntablist según la filosofía del nivel Toy?',
      options: [
        'El DJ usa equipamiento más caro que el turntablist',
        'El DJ mezcla canciones, el turntablist usa el plato como generador de frecuencias e instrumento musical',
        'El turntablist solo usa vinilo analógico mientras el DJ puede usar digital',
        'El DJ trabaja en clubes y el turntablist solo en competiciones'
      ],
      correctIndex: 1,
      explanation: 'La diferencia filosófica clave es que un DJ común usa el plato como reproductor de música, mientras que un turntablist entiende el plato como un instrumento generador de frecuencias. El vinilo es la cuerda, el crossfader es el arco. Este cambio mental es el fundamento de todo el turntablism.',
      difficulty: 'basic'
    },
    {
      id: 'dj-q002',
      question: 'En el Baby Scratch, ¿por qué se escucha el sonido tanto en el movimiento forward como en el back?',
      options: [
        'Porque el crossfader está completamente abierto durante ambos movimientos',
        'Porque se usa un efecto de delay en el mixer',
        'Porque el vinilo tiene sonido grabado en ambas direcciones',
        'Porque se presiona el botón de reverse en el plato'
      ],
      correctIndex: 0,
      explanation: 'En el baby scratch, el crossfader permanece completamente ABIERTO durante toda la ejecución. Esto permite que el sonido sea audible tanto cuando empujas el vinilo hacia adelante como cuando lo retrocedes. Es la característica definitoria que lo distingue de scratches con crossfader como el stab o chirp.',
      difficulty: 'basic'
    },
    {
      id: 'dj-q003',
      question: 'Si una canción A tiene 128 BPM y quieres mezclarla con canción B de 125 BPM, ¿qué ajuste de pitch necesitas en B?',
      options: [
        'Reducir pitch -2.4%',
        'Aumentar pitch +2.4%',
        'Aumentar pitch +3.0%',
        'Reducir pitch -3.0%'
      ],
      correctIndex: 1,
      explanation: 'Fórmula: (BPM_objetivo - BPM_actual) / BPM_actual × 100 = (128-125)/125 × 100 = 2.4%. Necesitas AUMENTAR el pitch de B en +2.4% para que alcance los 128 BPM de A. Este cálculo es fundamental para beatmatching manual sin usar el botón SYNC.',
      difficulty: 'intermediate'
    },
    {
      id: 'dj-q004',
      question: '¿Qué distingue un Chirp de un Stab en términos de técnica de crossfader?',
      options: [
        'El chirp usa dos manos en el crossfader mientras el stab usa una',
        'El chirp abre y cierra el crossfader casi instantáneamente (ultrarrápido) mientras el stab tiene apertura/cierre más deliberado',
        'El chirp requiere vinilo moviéndose más rápido que el stab',
        'El chirp se hace con el crossfader cerrado y el stab con el crossfader abierto'
      ],
      correctIndex: 1,
      explanation: 'La diferencia crítica es la VELOCIDAD del crossfader. En el stab, el fader abre al inicio del sonido y cierra con timing deliberado (0.2-0.3s). En el chirp, el fader abre y cierra INSTANTÁNEAMENTE (0.05-0.1s), creando un sonido tan cortado que parece el "pío" de un pájaro. Ambos comienzan con fader cerrado, pero la velocidad de ejecución es radicalmente diferente.',
      difficulty: 'intermediate'
    },
    {
      id: 'dj-q005',
      question: 'En un Crab scratch a 90 BPM con 4 clicks en una semicorchea (16avo), ¿cuántos milisegundos tiene cada click aproximadamente?',
      options: [
        'Aproximadamente 100ms por click',
        'Aproximadamente 66ms por click',
        'Aproximadamente 41ms por click',
        'Aproximadamente 160ms por click'
      ],
      correctIndex: 2,
      explanation: 'A 90 BPM: 1 beat = 0.66s. 1 semicorchea (16avo) = 0.16s. Un Crab de 4 clicks en un 16avo = 160ms ÷ 4 = 41ms por click. Esto demuestra por qué el Crab está en el límite de la velocidad neuromuscular humana y requiere meses de entrenamiento. Es física aplicada al turntablism.',
      difficulty: 'advanced'
    },
    {
      id: 'dj-q006',
      question: 'En el sistema TTM (Turntablist Transcription Method), ¿qué representa una línea diagonal gruesa hacia arriba versus una línea fina punteada hacia abajo?',
      options: [
        'Línea gruesa = mayor volumen, línea fina = menor volumen',
        'Línea gruesa = movimiento rápido, línea fina = movimiento lento',
        'Línea gruesa = crossfader abierto (sonido audible), línea fina = crossfader cerrado (silencio)',
        'Línea gruesa = vinilo forward, línea fina = vinilo back'
      ],
      correctIndex: 2,
      explanation: 'En TTM, el GROSOR de la línea indica el estado del crossfader: líneas gruesas/sólidas = fader ABIERTO (sonido audible), líneas finas/punteadas = fader CERRADO (silencio). La DIRECCIÓN de la línea (arriba/abajo) indica el movimiento del disco (forward/back). Esta combinación permite transcribir cualquier scratch visualmente, como una partitura musical.',
      difficulty: 'expert'
    }
  ]
},
  {
  branchId: 'breaking',
  lessons: [
    {
      id: 'breaking-1',
      title: 'Arqueología del Breaking: Respuesta Cinética al Abandono Urbano',
      description: 'Análisis profundo del Breaking como sistema kinético complejo y respuesta cultural a condiciones socioeconómicas específicas del South Bronx en los años 70.',
      duration: '45 min',
      xpReward: 100,
      level: 'Toy',
      content: [
        {
          type: 'heading',
          content: 'Breaking: Más Allá de la Danza'
        },
        {
          type: 'text',
          content: 'El Breaking no es simplemente una forma de danza urbana. Es un sistema kinético complejo, una disciplina atlética y una respuesta cultural directa a condiciones socioeconómicas específicas que surgieron en el South Bronx durante la década de 1970.'
        },
        {
          type: 'heading',
          content: 'El Contexto: Decadencia Urbana y Abandono Institucional'
        },
        {
          type: 'text',
          content: 'Entre 1970 y 1980, el South Bronx perdió más del 40% de su patrimonio inmobiliario debido a incendios provocados por propietarios que cobraban seguros, combinado con la política federal de "negligencia benigna" (benign neglect). Esta destrucción sistemática creó un paisaje urbano de abandono.'
        },
        {
          type: 'list',
          content: 'Factores socioeconómicos clave:',
          items: [
            'Desinversión federal deliberada en comunidades afroamericanas y latinas',
            'Arson sistemático: propietarios incendiaban edificios para cobrar seguros',
            'Ausencia total de infraestructura cultural formal',
            'Violencia de pandillas como respuesta a la exclusión social',
            'Juventud afroamericana y puertorriqueña sin acceso a academias de danza'
          ]
        },
        {
          type: 'text',
          content: 'En este contexto de devastación, el pavimento, el cartón y los centros comunitarios se convirtieron en la infraestructura de una nueva forma de expresión. El Breaking transformó la violencia de pandillas en competencia artística.'
        },
        {
          type: 'heading',
          content: 'Filosofía del Suelo: Gravitación vs. Elevación'
        },
        {
          type: 'text',
          content: 'A diferencia de la danza académica como el ballet, que busca la elevación y la ligereza, el Breaking se basa en la relación gravitacional con el suelo. Esta filosofía refleja la dura realidad terrenal de sus creadores.'
        },
        {
          type: 'quote',
          content: 'El suelo no es tu enemigo. Es tu partner, tu fundación. Mientras el ballet niega la gravedad, nosotros la abrazamos y la usamos como fuerza.'
        },
        {
          type: 'heading',
          content: 'Terminología: Política del Lenguaje'
        },
        {
          type: 'text',
          content: 'El término "Breakdancing" es considerado obsoleto y problemático. Fue una invención mediática de los años 80 diseñada para empaquetar la cultura y hacerla no amenazante para el consumo masivo blanco.'
        },
        {
          type: 'list',
          content: 'Terminología correcta:',
          items: [
            'Breaking: El arte en sí',
            'B-boying: Practicante masculino',
            'B-girling: Practicante femenino',
            'B-boy/B-girl: Términos atribuidos a DJ Kool Herc - "Break Boy/Girl", bailando durante el "break" (interludio percusivo)'
          ]
        },
        {
          type: 'tip',
          content: 'Usar "breakdancing" en contextos serios puede identificarte inmediatamente como alguien externo a la cultura. Respeta la terminología que los creadores eligieron para su arte.'
        },
        {
          type: 'exercise',
          content: 'EJERCICIO REFLEXIVO: Escribe un párrafo de 200 palabras analizando cómo el contexto socioeconómico del South Bronx influyó en la estética del Breaking. ¿Qué otras formas de arte surgieron de condiciones similares de exclusión?'
        }
      ],
      resources: [
        {
          type: 'documentary',
          title: 'Style Wars (1983)',
          url: 'https://www.youtube.com/results?search_query=style+wars+1983',
          description: 'Documental original sobre la cultura Hip Hop en NYC, incluye contexto histórico crucial'
        },
        {
          type: 'documentary',
          title: 'The Freshest Kids (2002)',
          url: 'https://www.youtube.com/results?search_query=the+freshest+kids+documentary',
          description: 'Historia completa del B-boying con entrevistas a pioneros'
        },
        {
          type: 'document',
          title: 'South Bronx History Archive',
          url: 'https://en.wikipedia.org/wiki/South_Bronx',
          description: 'Contexto histórico de la zona donde nació el Breaking'
        }
      ]
    },
    {
      id: 'breaking-2',
      title: 'Nivel TOY: Fundamentos del Toprocking y Musicalidad',
      description: 'Dominio del vocabulario de danza de pie, relación con el beat, y preparación física fundamental para el trabajo de suelo.',
      duration: '60 min',
      xpReward: 150,
      level: 'Toy',
      content: [
        {
          type: 'heading',
          content: 'Toprocking: El Vocabulario Vertical'
        },
        {
          type: 'text',
          content: 'El toprocking es el vocabulario de danza de pie que precede al trabajo de suelo. No es un calentamiento casual—es una declaración de estilo, una conversación con el beat, y una forma de posicionarte en el cipher antes de bajar.'
        },
        {
          type: 'heading',
          content: 'Pasos Fundamentales'
        },
        {
          type: 'list',
          content: 'Tres pasos esenciales del toprocking:',
          items: [
            'Indian Step: Paso cruzado con giro de cadera, fundacional para el ritmo',
            'Cross Step: Cruce frontal de piernas con bounce, establece tu groove',
            'Power Step: Paso lateral explosivo, genera energía para transiciones'
          ]
        },
        {
          type: 'text',
          content: 'Cada paso debe ejecutarse con clara intención musical. No estás simplemente moviendo piernas—estás respondiendo a elementos específicos del break: el snare, el kick, el hi-hat.'
        },
        {
          type: 'exercise',
          content: 'DRILL DIARIO DE TOPROCKING: 15 minutos sobre funk o breakbeat. Pon "Apache" de Incredible Bongo Band. Ejecuta Indian Step durante 2 minutos sin parar, manteniendo bounce consistente. Luego 2 minutos de Cross Step. Luego 2 minutos de Power Step. Finalmente, 9 minutos combinando los tres libremente, cambiando cada 8 cuentas.'
        },
        {
          type: 'heading',
          content: 'Musicalidad: Aprender a Escuchar el Break'
        },
        {
          type: 'text',
          content: 'El "break" es el interludio percusivo donde el DJ aísla la sección rítmica. Aprender a identificar y anticipar el break es fundamental. Tu cuerpo debe responder a diferentes capas del ritmo simultáneamente.'
        },
        {
          type: 'list',
          content: 'Elementos rítmicos a identificar:',
          items: [
            'Kick drum (bombo): Golpes graves, usualmente en tiempos 1 y 3',
            'Snare drum: Golpes agudos, típicamente en tiempos 2 y 4',
            'Hi-hat: Ritmo subdividido, crea el groove',
            'Break section: Momento donde la percusión se aísla, tu momento de brillar'
          ]
        },
        {
          type: 'tip',
          content: 'Practica con audífonos primero. Identifica cada elemento del break por separado antes de intentar responder a todos simultáneamente con tu cuerpo.'
        },
        {
          type: 'heading',
          content: 'Acondicionamiento Básico'
        },
        {
          type: 'text',
          content: 'El Breaking demanda fuerza de core, muñecas acondicionadas y flexibilidad. Sin estos fundamentos físicos, el progreso se detiene y el riesgo de lesión aumenta dramáticamente.'
        },
        {
          type: 'list',
          content: 'Rutina de acondicionamiento TOY (3x por semana):',
          items: [
            'Planchas: 3 series de 45 segundos, mantén línea recta desde cabeza a talones',
            'Hollow body holds: 3 series de 30 segundos, espalda baja pegada al suelo',
            'Flexiones de nudillos: 3 series de 10, fortalece muñecas para freezes',
            'Rotaciones de muñeca con peso ligero: 3 series de 15 en cada dirección',
            'Estiramientos de cadera: 10 minutos diarios, crucial para footwork'
          ]
        },
        {
          type: 'heading',
          content: 'Preparación para Contacto con el Suelo'
        },
        {
          type: 'text',
          content: 'Antes de ejecutar movimientos de suelo complejos, debes entender la colocación correcta de manos y distribución de peso. Las lesiones de muñeca son la causa #1 de retiro temprano en Breaking.'
        },
        {
          type: 'warning',
          content: 'NUNCA coloques las manos con dedos apuntando hacia tu cuerpo. Siempre dedos hacia adelante o hacia los lados. La hiperextensión de muñeca puede causar lesiones crónicas.'
        },
        {
          type: 'exercise',
          content: 'EJERCICIO DE DISTRIBUCIÓN DE PESO: Posición de plancha. Lentamente desplaza peso de manos a pies y viceversa. 5 minutos diarios. Esto desarrolla consciencia propioceptiva crucial para transiciones.'
        },
        {
          type: 'text',
          content: 'Al finalizar este nivel, deberías poder toprock con musicality clara durante 3 minutos sin perder el beat, y tener la base física para comenzar footwork.'
        }
      ],
      resources: [
        {
          type: 'video',
          title: 'Toprocking Fundamentals - Storm (Fallen Kings)',
          url: 'https://www.youtube.com/results?search_query=toprocking+fundamentals+storm',
          description: 'Tutorial detallado de toprock por uno de los mejores'
        },
        {
          type: 'video',
          title: 'Apache - Incredible Bongo Band',
          url: 'https://www.youtube.com/watch?v=WY-Z6wm6TMQ',
          description: 'El break más icónico de la historia, esencial para practicar'
        },
        {
          type: 'tool',
          title: 'Metronome Online',
          url: 'https://www.metronomeonline.com/',
          description: 'Para practicar precisión rítmica en tus pasos'
        }
      ]
    },
    {
      id: 'breaking-3',
      title: 'Nivel WRITER: Footwork y Arquitectura del Set',
      description: 'Dominio técnico del downrock, transiciones fluidas, freezes básicos, y construcción de un set completo con conexión musical.',
      duration: '75 min',
      xpReward: 200,
      level: 'Writer',
      content: [
        {
          type: 'heading',
          content: 'Footwork (Downrock): El Vocabulario del Suelo'
        },
        {
          type: 'text',
          content: 'El footwork es donde el Breaking se distingue de cualquier otra danza. Es trabajo de pies circular ejecutado con manos en el suelo, creando patrones geométricos mientras mantienes momentum constante. Aquí la física y el arte se fusionan.'
        },
        {
          type: 'heading',
          content: '6-Step: La Base Universal'
        },
        {
          type: 'text',
          content: 'El 6-step es el patrón fundamental que todo b-boy/b-girl debe dominar hasta poder ejecutarlo dormido. Es un movimiento circular de seis pasos que mantiene las manos plantadas mientras los pies trazan un patrón alrededor del cuerpo.'
        },
        {
          type: 'list',
          content: 'Desglose del 6-step (desde posición de plancha):',
          items: [
            '1. Pie derecho cruza bajo el cuerpo hacia la izquierda',
            '2. Pie izquierdo pasa por detrás hacia la derecha',
            '3. Pie derecho sale hacia atrás-derecha',
            '4. Pie izquierdo viene al frente-izquierda',
            '5. Pie derecho cruza frente hacia la izquierda',
            '6. Pie izquierdo regresa a posición de plancha'
          ]
        },
        {
          type: 'exercise',
          content: 'OBJETIVO WRITER: 100 repeticiones de 6-step por día hasta lograr fluidez completa. Cronometra tu progreso. Semana 1: 100 en 10 minutos. Semana 4: 100 en 5 minutos. Semana 8: 100 en 3 minutos con variaciones.'
        },
        {
          type: 'heading',
          content: '3-Step y CCs (Continuous Circles)'
        },
        {
          type: 'text',
          content: 'El 3-step es una variación más rápida y compacta. Los CCs son círculos continuos que generan momentum para transiciones explosivas. Dominar ambos te permite modular velocidad y energía dentro de tu set.'
        },
        {
          type: 'list',
          content: 'CCs (Círculos Continuos) - técnica avanzada:',
          items: [
            'Posición inicial: manos plantadas, cuerpo bajo',
            'Pies trazan círculos rápidos alrededor de las manos',
            'Core siempre comprometido para mantener altura consistente',
            'Velocidad controlada—CCs lentos demuestran más control que rápidos descuidados',
            'Usar CCs para generar momentum angular antes de power moves'
          ]
        },
        {
          type: 'heading',
          content: 'Transiciones: De Pie a Suelo (Drops/Go-Downs)'
        },
        {
          type: 'text',
          content: 'La transición de toprocking a footwork no es simplemente agacharse. Es un momento de punctuación, una decisión musical, un statement. Una transición mal ejecutada arruina un set perfecto.'
        },
        {
          type: 'list',
          content: 'Tipos de transiciones fundamentales:',
          items: [
            'Coin drop: Caída directa con rotación, clásica y efectiva',
            'Thread: Paso de pierna bajo el cuerpo con giro',
            'Sweep: Barrido de pierna mientras bajas',
            'Knee drop: Caída de rodilla con control, útil para transiciones lentas'
          ]
        },
        {
          type: 'tip',
          content: 'Ejecuta tu transición exactamente en el momento del break más fuerte. Esa conexión musical es lo que separa un movimiento técnicamente correcto de un momento memorable.'
        },
        {
          type: 'heading',
          content: 'Freezes: Puntuación y Control'
        },
        {
          type: 'text',
          content: 'Los freezes son pausas estáticas que demuestran fuerza, balance y control. Son los signos de puntuación en tu conversación con el beat—un freeze en el momento correcto puede ganar una batalla.'
        },
        {
          type: 'list',
          content: 'Freezes nivel WRITER:',
          items: [
            'Basic freeze: Posición de tabla con una pierna extendida, freeze de entrada',
            'Baby freeze: Cabeza y mano como base, cuerpo horizontal, requiere balance preciso',
            'Chair freeze: Codo en abdomen, piernas en forma de silla, fundacional para freezes avanzados'
          ]
        },
        {
          type: 'warning',
          content: 'Los freezes cargan enormemente las muñecas y el cuello. NUNCA practiques freezes sin calentamiento adecuado. La técnica incorrecta en baby freeze puede causar lesiones cervicales graves.'
        },
        {
          type: 'heading',
          content: 'Construyendo un Set Completo'
        },
        {
          type: 'text',
          content: 'Un "set" es una ronda completa de baile con inicio, desarrollo y conclusión. La arquitectura del set es lo que transforma movimientos aislados en narrativa.'
        },
        {
          type: 'list',
          content: 'Estructura básica de un set:',
          items: [
            'Entrada: Toprocking que establece tu estilo y presencia (8-16 cuentas)',
            'Transición: Drop al suelo sincronizado con elemento musical fuerte',
            'Desarrollo: Footwork combinado (6-step, 3-step, CCs) mostrando control',
            'Punctuación: Freeze sostenido en momento musical clave',
            'Salida: Transición de vuelta a toprock o freeze final dramático'
          ]
        },
        {
          type: 'exercise',
          content: 'CREAR TU PRIMER SET: Elige una canción con break claro. Coreografía un set de 30 segundos siguiendo la estructura: 8 cuentas toprock → transición → 16 cuentas footwork → freeze de 2 segundos. Grábate y analiza tu timing musical.'
        },
        {
          type: 'text',
          content: 'Al completar nivel WRITER, deberías poder ejecutar un set completo de 45 segundos con transiciones fluidas y clara conexión musical.'
        }
      ],
      resources: [
        {
          type: 'video',
          title: '6-Step Tutorial - Bboyworld',
          url: 'https://www.youtube.com/results?search_query=6+step+tutorial+bboy',
          description: 'Desglose detallado del 6-step desde múltiples ángulos'
        },
        {
          type: 'video',
          title: 'Footwork Variations - Pocket',
          url: 'https://www.youtube.com/results?search_query=footwork+variations+pocket+bboy',
          description: 'Variaciones avanzadas de footwork por Pocket'
        },
        {
          type: 'video',
          title: 'Freeze Fundamentals Tutorial',
          url: 'https://www.youtube.com/results?search_query=freeze+fundamentals+breaking',
          description: 'Progresión segura para aprender freezes básicos'
        }
      ]
    },
    {
      id: 'breaking-4',
      title: 'Nivel KING: Power Moves y Biomecánica del Momentum Angular',
      description: 'Dominio de power moves (windmill, backspin, headspin), comprensión de física aplicada, desarrollo de estilo individual y preparación para batalla.',
      duration: '90 min',
      xpReward: 300,
      level: 'King',
      content: [
        {
          type: 'heading',
          content: 'Power Moves: Física en Movimiento'
        },
        {
          type: 'text',
          content: 'Los power moves son movimientos rotacionales continuos que utilizan momentum angular y fuerza centrípeta. No son simplemente "acrobacias"—son aplicaciones prácticas de principios físicos ejecutadas con control artístico.'
        },
        {
          type: 'quote',
          content: 'Un power move sin control es gimnasia. Un power move con musicality y estilo es Breaking. La diferencia está en tu intención.'
        },
        {
          type: 'heading',
          content: 'Windmill (Molino): El Power Move Fundamental'
        },
        {
          type: 'text',
          content: 'El windmill es rotación continua sobre espalda y hombros con piernas abiertas en forma de V. Parece imposible hasta que entiendes la física: no estás usando fuerza bruta, estás conservando momentum angular.'
        },
        {
          type: 'list',
          content: 'Progresión de windmill (puede tomar 3-6 meses):',
          items: [
            'Back rock: Balanceo de espalda baja a hombros, desarrolla confianza con inversión',
            'Turtle freeze: Posición estática con codos en abdomen, necesaria para generar kick',
            'Baby mills: Rotaciones parciales de 180°, enfocándote en timing del kick',
            'Windmill completo: Rotaciones continuas manteniendo piernas abiertas y momentum',
            'Variaciones: Munch mills, barrels, nutcrackers (nivel avanzado)'
          ]
        },
        {
          type: 'warning',
          content: 'Los windmills cargan intensamente la columna vertebral y hombros. NUNCA practiques en superficie dura sin protección. Usa colchonetas o cartón grueso. Las lesiones de espalda por mala técnica pueden ser permanentes.'
        },
        {
          type: 'exercise',
          content: 'DRILL DE BACK ROCK: 10 minutos diarios. Desde posición sentada, rueda hacia atrás hasta hombros, luego regresa usando momentum (NO fuerza de abdomen). Objetivo: 50 repeticiones continuas sin parar. Esto desarrolla la consciencia corporal necesaria para windmills.'
        },
        {
          type: 'heading',
          content: 'Backspin: Rotación Controlada'
        },
        {
          type: 'text',
          content: 'El backspin es rotación sobre la espalda alta usando las manos para generar torque inicial. Es más accesible que el windmill pero requiere precisión en el posicionamiento.'
        },
        {
          type: 'list',
          content: 'Técnica de backspin:',
          items: [
            'Posición inicial: sentado, manos plantadas detrás',
            'Kick con piernas extendidas generando rotación',
            'Manos empujan el suelo en dirección opuesta al spin',
            'Espalda alta (no baja) como punto de contacto',
            'Piernas juntas o en forma de L para controlar velocidad',
            'Salidas: a freeze, a footwork, o continuación a otro power move'
          ]
        },
        {
          type: 'heading',
          content: 'Headspin: El Power Move Más Icónico'
        },
        {
          type: 'text',
          content: 'Rotación sobre la cabeza usando fuerza centrípeta para mantener el cuerpo vertical. Es el power move más reconocible del Breaking y requiere meses de acondicionamiento específico del cuello.'
        },
        {
          type: 'warning',
          content: 'ADVERTENCIA CRÍTICA: Los headspins mal ejecutados pueden causar lesiones cervicales graves, hernias discales, y daño permanente. NUNCA practiques headspin sin supervisión de un b-boy/b-girl experimentado. SIEMPRE usa un beanie o gorro acolchado.'
        },
        {
          type: 'list',
          content: 'Preparación para headspin (mínimo 6 meses):',
          items: [
            'Acondicionamiento de cuello: resistencia isométrica con manos, progresión gradual',
            'Headstand: mantener vertical invertido contra pared por 2+ minutos',
            'Turtle freeze estable: capacidad de sostener por 30+ segundos',
            'Comprensión profunda de biomecánica y puntos de presión',
            'Headspins con asistencia de compañero antes de intentos independientes'
          ]
        },
        {
          type: 'heading',
          content: 'Biomecánica: La Física del Breaking'
        },
        {
          type: 'text',
          content: 'Entender los principios físicos detrás de los power moves te permite aprenderlos más rápido, ejecutarlos con menos energía, y evitar lesiones.'
        },
        {
          type: 'list',
          content: 'Conceptos físicos aplicados:',
          items: [
            'Momentum angular (L = Iω): Una vez iniciada la rotación, se conserva hasta que una fuerza externa la detiene',
            'Fuerza centrípeta: Mantiene tu cuerpo en trayectoria circular durante spins',
            'Torque: Fuerza rotatoria—aplicar fuerza lejos del eje genera más rotación',
            'Centro de masa: Mantener control del centro de masa es clave para balance en freezes',
            'Conservación de energía: Convertir energía potencial (altura) en cinética (movimiento)'
          ]
        },
        {
          type: 'tip',
          content: 'Estudia videos de power moves en cámara lenta. Observa exactamente cuándo y dónde los b-boys aplican fuerza. La mayoría del power move es momentum conservado, no fuerza continua.'
        },
        {
          type: 'heading',
          content: 'Desarrollando Tu Estilo Individual'
        },
        {
          type: 'text',
          content: 'En nivel KING, ya no se trata solo de ejecutar movimientos. Se trata de cómo los ejecutas. Tu estilo es fundación técnica más expresión individual—la suma de tus influencias, tu físico único, y tu personalidad.'
        },
        {
          type: 'list',
          content: 'Elementos de estilo personal:',
          items: [
            'Signature moves: Variaciones únicas de movimientos estándar',
            'Timing musical: Tu interpretación particular del beat',
            'Fluidez vs staccato: ¿Fluyes entre movimientos o los punctúas?',
            'Altura vs piso: ¿Favoreces power moves o footwork complejo?',
            'Actitud: Tu presencia y energía en el cipher'
          ]
        },
        {
          type: 'heading',
          content: 'Formato de Batalla: Cipher vs Competición Organizada'
        },
        {
          type: 'text',
          content: 'El cipher es el círculo informal donde los b-boys/b-girls se turnan para bailar. La batalla organizada tiene estructura de rondas y jueces. Ambos requieren diferentes estrategias.'
        },
        {
          type: 'list',
          content: 'Estrategia de batalla:',
          items: [
            'Lee a tu oponente: observa sus fortalezas antes de tu turno',
            'Responde con fuerza a debilidad: si su footwork es débil, enfatiza el tuyo',
            'Controla el momentum: un freeze bien colocado puede cambiar la energía',
            'Batalla inteligente: no desperdicies tu mejor material en primera ronda',
            'Respeto: siempre da dap (choca manos) antes y después'
          ]
        },
        {
          type: 'exercise',
          content: 'ACONDICIONAMIENTO PARA POWER MOVES: Rutina 4x semana. 20 back rocks continuos. 15 turtle freeze holds de 10 segundos cada uno. 25 hollow body rocks. 3 series de L-sits de 15 segundos. Plancha a pike (dolphin push-ups) x15. Esta rutina construye la fuerza específica necesaria.'
        }
      ],
      resources: [
        {
          type: 'video',
          title: 'Windmill Tutorial - Bboy Thesis',
          url: 'https://www.youtube.com/results?search_query=windmill+tutorial+thesis',
          description: 'Desglose técnico completo del windmill'
        },
        {
          type: 'video',
          title: 'Power Move Physics Explained',
          url: 'https://www.youtube.com/results?search_query=breaking+physics+power+moves',
          description: 'Análisis biomecánico de power moves'
        },
        {
          type: 'documentary',
          title: 'Planet B-Boy (2007)',
          url: 'https://www.youtube.com/results?search_query=planet+bboy+documentary',
          description: 'Documental sobre cultura de batalla internacional'
        },
        {
          type: 'video',
          title: 'Red Bull BC One All Stars - Sets Analysis',
          url: 'https://www.youtube.com/results?search_query=red+bull+bc+one+all+stars',
          description: 'Estudia sets de los mejores del mundo'
        }
      ]
    },
    {
      id: 'breaking-5',
      title: 'Nivel LEGEND: Competición, Criterios de Juicio y Performance Completa',
      description: 'Comprensión profunda de formatos competitivos, criterios de juicio profesional, construcción de performance completa y estrategia de competición de élite.',
      duration: '80 min',
      xpReward: 400,
      level: 'Legend',
      content: [
        {
          type: 'heading',
          content: 'Formatos de Competición Elite'
        },
        {
          type: 'text',
          content: 'Las competiciones profesionales de Breaking tienen formatos específicos que requieren diferentes estrategias. Conocer el formato es tan importante como dominar los movimientos.'
        },
        {
          type: 'list',
          content: 'Competiciones principales y sus formatos:',
          items: [
            'Red Bull BC One: 1v1, single elimination, sets de ~45 segundos, énfasis en creatividad y musicality',
            'Battle of the Year: Crew battles, coreografía + freestyle, énfasis en sincronización',
            'IBE (International Breakdance Event): Múltiples categorías, formato cipher tradicional',
            'Olympic Breaking (debut Paris 2024): Formato Round Robin + knockout, 2 rondas de 60 segundos',
            'Freestyle Session: Respeto a fundación y estilo old school'
          ]
        },
        {
          type: 'heading',
          content: 'Criterios de Juicio: La Métrica del Excellence'
        },
        {
          type: 'text',
          content: 'Los jueces de competiciones élite evalúan cinco categorías principales. Entender estos criterios te permite construir sets que puntúan alto sin comprometer tu estilo.'
        },
        {
          type: 'list',
          content: '1. MUSICALIDAD (Musicality):',
          items: [
            '¿Bailas CON la música o simplemente SOBRE la música?',
            'Hitting beats específicos con movimientos precisos',
            'Variación de velocidad respondiendo a cambios musicales',
            'Anticipación y sincronización con breaks',
            'Interpretación—¿tu cuerpo refleja el carácter de la canción?'
          ]
        },
        {
          type: 'list',
          content: '2. FUNDACIÓN (Foundation):',
          items: [
            'Dominio de elementos fundamentales: toprock, footwork, freezes',
            'Claridad técnica en ejecución básica',
            'Respeto a la historia—movimientos ejecutados como los pioneros lo hicieron',
            'Balance entre fundación y innovación',
            'Transiciones limpias sin "conectores" torpes'
          ]
        },
        {
          type: 'list',
          content: '3. EJECUCIÓN (Execution):',
          items: [
            'Control total—cada movimiento se ve intencional, no accidental',
            'Limpieza técnica: líneas claras, sin pasos extra',
            'Power moves ejecutados con altura y velocidad consistentes',
            'Crashes o caídas son penalizados severamente',
            'Capacidad de completar movimientos difíciles repetidamente'
          ]
        },
        {
          type: 'list',
          content: '4. ORIGINALIDAD (Originality):',
          items: [
            '¿Tu set se ve diferente al de otros 50 b-boys?',
            'Signature moves o variaciones únicas',
            'Combinaciones inesperadas de movimientos',
            'NO copiar moves virales recientes—los jueces los reconocen',
            'Innovación dentro de respeto a la fundación'
          ]
        },
        {
          type: 'list',
          content: '5. DINÁMICA (Dynamics):',
          items: [
            'Variación de energía: explosivo → controlado → explosivo',
            'Uso del espacio: moverte por el piso vs quedarte en un punto',
            'Variación de nivel: alto (toprock) → medio (footwork) → bajo (power moves/freezes)',
            'Pacing: construcción de tensión hacia climax',
            'Capacidad de cambiar de velocidad súbitamente'
          ]
        },
        {
          type: 'tip',
          content: 'En competición de alto nivel, raramente gana el que tiene los power moves más difíciles. Gana quien ejecuta un set COMPLETO con los cinco criterios equilibrados perfectamente.'
        },
        {
          type: 'heading',
          content: 'Construyendo un Set de Competición'
        },
        {
          type: 'text',
          content: 'Un set de competición no es improvisación pura. Es 70% preparado, 30% respuesta al momento. Tienes tu arsenal de secuencias ensayadas que puedes desplegar adaptándote a la música y el oponente.'
        },
        {
          type: 'list',
          content: 'Arquitectura de set competitivo (60 segundos):',
          items: [
            'Segundos 0-10: ENTRADA fuerte. Toprock con presencia, establece quién eres',
            'Segundos 10-25: FUNDACIÓN. Footwork impecable, demuestra control',
            'Segundos 25-40: EXPLOSIÓN. Power moves o secuencia difícil, momento wow',
            'Segundos 40-50: VARIACIÓN. Cambia ritmo, sorprende con algo inesperado',
            'Segundos 50-60: CIERRE. Freeze dramático o combo final memorable'
          ]
        },
        {
          type: 'exercise',
          content: 'CONSTRUYE TU SET DE COMPETICIÓN: Elige 3 canciones diferentes de breakbeat. Coreografía un set de 60 segundos siguiendo la arquitectura de arriba. Practica el set en las 3 canciones hasta que puedas adaptarlo a cualquiera. Graba y auto-evalúa usando los 5 criterios de juicio.'
        },
        {
          type: 'heading',
          content: 'Estrategia Psicológica de Batalla'
        },
        {
          type: 'text',
          content: 'En nivel LEGEND, las batallas se ganan tanto mentalmente como físicamente. La presión de competición elimina a b-boys técnicamente superiores si no están preparados psicológicamente.'
        },
        {
          type: 'list',
          content: 'Elementos psicológicos:',
          items: [
            'Pre-battle reconnaissance: observa a oponentes potenciales, identifica debilidades',
            'Control de momentum: si tu oponente tiene la multitud, roba la energía con algo inesperado',
            'Gestión de energía: no gastes todo en primera ronda de un formato multi-ronda',
            'Recovery mental: si crasheas, levántate con confianza—la reacción importa más que el error',
            'Reading: responde directamente a lo que tu oponente hizo, crea conversación'
          ]
        },
        {
          type: 'quote',
          content: 'La batalla no empieza cuando bailas. Empieza cuando tu oponente te ve calentar y se pregunta qué vas a hacer.'
        },
        {
          type: 'heading',
          content: 'Breaking en los Juegos Olímpicos'
        },
        {
          type: 'text',
          content: 'El debut del Breaking en París 2024 marca un momento histórico. El formato olímpico introduce estructura formal que algunos puristas critican, pero que innegablemente eleva la disciplina.'
        },
        {
          type: 'list',
          content: 'Formato olímpico específico:',
          items: [
            'Round Robin: cada competidor vs todos en su grupo',
            'Puntuación digital: jueces usan sliders en tiempo real',
            'DJ selecciona música: imposible preparar para canciones específicas',
            'Dos rondas de 60 segundos por batalla',
            'Énfasis en ejecución limpia y deportividad'
          ]
        },
        {
          type: 'warning',
          content: 'La olimpificación del Breaking es controversial. Algunos veteranos argumentan que elimina el espíritu cipher y la conexión con contexto cultural original. Otros celebran el reconocimiento global. Como LEGEND, debes entender ambas perspectivas.'
        },
        {
          type: 'heading',
          content: 'Preparación Mental y Física para Competición'
        },
        {
          type: 'list',
          content: 'Protocolo pre-competición (1 semana antes):',
          items: [
            'Días 7-4: Entrenar sets completos, simular condiciones de batalla',
            'Días 3-2: Reducir intensidad, enfocarse en limpieza técnica',
            'Día 1: Solo visualización y estiramiento ligero, conservar energía',
            'Día de batalla: Calentamiento 45 minutos antes, incluir todos los movimientos que planeas usar',
            'Post-batalla: Sin importar resultado, revisar video para análisis'
          ]
        },
        {
          type: 'exercise',
          content: 'SIMULACRO DE COMPETICIÓN: Organiza una jam con tu crew. Formato: 3 rondas, 60 segundos cada una, DJ aleatorio. Pide que alguien te filme. Analiza el video identificando: ¿cuándo perdiste musicality? ¿Qué movimientos no ejecutaste limpio? ¿Tu entrada fue fuerte? ¿Tu cierre memorable?'
        },
        {
          type: 'text',
          content: 'Al alcanzar nivel LEGEND, no solo eres un ejecutante técnico—eres un estratega, un competidor completo, y un embajador de la cultura.'
        }
      ],
      resources: [
        {
          type: 'video',
          title: 'Red Bull BC One World Finals - Full Event',
          url: 'https://www.youtube.com/results?search_query=red+bull+bc+one+world+finals',
          description: 'Estudia las batallas de nivel mundial completas'
        },
        {
          type: 'video',
          title: 'Breaking Olympic Format Explained',
          url: 'https://www.youtube.com/results?search_query=breaking+olympics+format+2024',
          description: 'Desglose del formato olímpico y criterios de juicio'
        },
        {
          type: 'documentary',
          title: 'Battle of the Year Documentary',
          url: 'https://www.youtube.com/results?search_query=battle+of+the+year+documentary',
          description: 'Historia y evolución de la competición de crews más prestigiosa'
        },
        {
          type: 'video',
          title: 'Judge\'s Perspective - Breaking Competition',
          url: 'https://www.youtube.com/results?search_query=breaking+judging+criteria+explained',
          description: 'Jueces profesionales explican qué buscan en competición'
        }
      ]
    },
    {
      id: 'breaking-6',
      title: 'Nivel LEGEND: Legado, Preservación Cultural y Pedagogía',
      description: 'Comprensión del legado histórico del Breaking, responsabilidad de preservar la cultura, desarrollo de metodología de enseñanza y transmisión intergeneracional.',
      duration: '70 min',
      xpReward: 500,
      level: 'Legend',
      content: [
        {
          type: 'heading',
          content: 'Legado: Los Pioneros y Sus Contribuciones'
        },
        {
          type: 'text',
          content: 'El Breaking no apareció de la nada. Fue creado, refinado y preservado por individuos específicos cuyas contribuciones deben ser reconocidas y honradas. Como LEGEND, eres custodio de este linaje.'
        },
        {
          type: 'list',
          content: 'Pioneros fundamentales y sus contribuciones:',
          items: [
            'Rock Steady Crew (fundada 1977): Elevó el Breaking de las calles a fenómeno global. Crazy Legs, Ken Swift, Frosty Freeze',
            'NYC Breakers: Llevaron Breaking a medios mainstream. Featured en películas y shows televisivos',
            'Crazy Legs (Richard Colón): Embajador cultural, preservacionista, fundó Rock Steady Anniversary',
            'Ken Swift: "El científico del Breaking"—innovó footwork y estableció estándares técnicos',
            'Storm (Niels Robitzky): Conectó Breaking europeo con raíces NYC, Battle of the Year',
            'Lilou (Ali Ramdani): Revolucionó power moves con estilo fluido, 2x Red Bull BC One champion'
          ]
        },
        {
          type: 'quote',
          content: 'Si no conoces tu historia, eres solo alguien haciendo movimientos. Cuando conoces tu historia, llevas el peso de generaciones en cada freeze.'
        },
        {
          type: 'heading',
          content: 'Comprensión Profunda del Linaje'
        },
        {
          type: 'text',
          content: 'Cada crew actual tiene linaje que se traza de vuelta a las calles del South Bronx. Conocer tu linaje—quién entrenó a tu mentor, quién lo entrenó a él—te conecta a la tradición viva.'
        },
        {
          type: 'list',
          content: 'Crews legendarias y su impacto:',
          items: [
            'Rock Steady Crew: Estableció estándares de fundación y battle etiquette',
            'Dynamic Rockers: Innovaron freezes y pioneros del headspin',
            'Starchild La Rock: Conectaron Breaking con broader Hip Hop culture',
            'Fallen Kings (Storm, Intact, etc.): Llevaron nivel técnico europeo a nuevos heights',
            'LionZ of Zion/Red Bull BC One All Stars: Representan élite contemporánea',
            'Gamblerz (Korea): Demostraron que Breaking es verdaderamente global'
          ]
        },
        {
          type: 'tip',
          content: 'Cuando viajes o compitas, pregunta a los b-boys locales sobre su crew history. Estas conversaciones construyen puentes culturales y profundizan tu comprensión de la cultura global.'
        },
        {
          type: 'heading',
          content: 'Responsabilidad de Preservación Cultural'
        },
        {
          type: 'text',
          content: 'Con el reconocimiento olímpico y la mainstream acceptance, existe riesgo real de que el Breaking se diluya, pierda conexión con sus raíces, y se convierta en mero deporte acrobático sin alma. Los LEGENDs tienen responsabilidad activa de prevenir esto.'
        },
        {
          type: 'list',
          content: 'Amenazas a la autenticidad cultural:',
          items: [
            'Comercialización: Breaking usado para vender productos sin compensar la comunidad',
            'Deportivización: Énfasis excesivo en dificultad técnica vs expresión artística',
            'Apropiación: Corporaciones o individuos ajenos presentándose como autoridades',
            'Desconexión generacional: Jóvenes aprendiendo de YouTube sin mentores reales',
            'Pérdida de context: Breaking enseñado sin explicar el porqué sociopolítico de su origen'
          ]
        },
        {
          type: 'warning',
          content: 'Si enseñas Breaking como solo "movimientos cool", estás contribuyendo a su muerte cultural. SIEMPRE enseña el contexto: quién lo creó, por qué lo crearon, qué significaba para ellos.'
        },
        {
          type: 'heading',
          content: 'Pedagogía: Transmitiendo el Arte Correctamente'
        },
        {
          type: 'text',
          content: 'Enseñar Breaking requiere más que demostrar movimientos. Requiere transmitir filosofía, historia, etiquette, y valores. La metodología de enseñanza importa tanto como el contenido.'
        },
        {
          type: 'list',
          content: 'Principios de pedagogía efectiva:',
          items: [
            'Siempre enseña fundación antes que power moves—sin excepción',
            'Cuenta historias: cada movimiento tiene historia de quién lo innovó',
            'Enfatiza cipher etiquette: respeto, turnos, daps, no negatividad',
            'Enseña musicality antes que movimientos—sin música, no hay Breaking',
            'Acondicionamiento preventivo: protege a tus estudiantes de lesiones',
            'Promueve individualidad: no queremos clones, queremos artistas únicos'
          ]
        },
        {
          type: 'list',
          content: 'Estructura de clase recomendada (90 minutos):',
          items: [
            '0-10 min: Calentamiento con énfasis en articulaciones clave',
            '10-20 min: Drills de fundación (toprock, footwork básico)',
            '20-30 min: Componente histórico o conceptual',
            '30-60 min: Técnica específica del día (nuevo movimiento o refinamiento)',
            '60-75 min: Práctica libre con feedback individual',
            '75-85 min: Cipher—todos participan, aplican lo aprendido',
            '85-90 min: Cooldown, Q&A, reflexión grupal'
          ]
        },
        {
          type: 'exercise',
          content: 'DESARROLLA TU FILOSOFÍA DE ENSEÑANZA: Escribe un documento de 500 palabras respondiendo: ¿Por qué quieres enseñar Breaking? ¿Qué valores son no-negociables en tu enseñanza? ¿Cómo balancearás tradición con innovación? ¿Cómo medirás éxito de tus estudiantes más allá de capacidad técnica?'
        },
        {
          type: 'heading',
          content: 'Battle Etiquette y Valores Comunitarios'
        },
        {
          type: 'text',
          content: 'El cipher tiene reglas no escritas que separan Breaking de otros deportes de combate. Estas reglas preservan el espíritu de competencia artística vs violencia física que el Breaking reemplazó.'
        },
        {
          type: 'list',
          content: 'Código no escrito del cipher:',
          items: [
            'SIEMPRE da dap (choca manos) con tu oponente antes y después—sin excepción',
            'No contacto físico: Puedes bailar cerca pero NUNCA tocar intencionalmente',
            'No "biting": Copiar signature moves de otros es falta de respeto grave',
            'Respeta el turno: No entras al cipher si alguien está bailando',
            'Levanta a quien cayó: Si alguien se lastima, la batalla para inmediatamente',
            'Los mayores primero: Respeta a los veteranos dejándoles ir primero',
            'Acepta derrotas con gracia: Perder con honor es más respetable que ganar sin estilo'
          ]
        },
        {
          type: 'quote',
          content: 'El Breaking reemplazó pelear con puños por pelear con pasos. El día que perdamos eso, habremos traicionado a los pioneros que nos dieron este arte.'
        },
        {
          type: 'heading',
          content: 'Contribuyendo al Futuro del Breaking'
        },
        {
          type: 'text',
          content: 'Como LEGEND, tu responsabilidad va más allá de tu propia práctica. Debes contribuir activamente a la evolución saludable de la cultura.'
        },
        {
          type: 'list',
          content: 'Formas de contribuir:',
          items: [
            'Mentoring: Adopta estudiantes jóvenes, guíalos más allá de movimientos',
            'Organiza jams y battles locales: Crea espacios para que la cultura florezca',
            'Documenta: Filma a veteranos locales, preserva historias antes de que se pierdan',
            'Educa públicamente: Escribe, habla, corrige desinformación sobre Breaking',
            'Construye puentes: Conecta la comunidad Breaking con otras disciplinas Hip Hop',
            'Apoya económicamente: Paga a b-boys/b-girls por talleres, valora el conocimiento'
          ]
        },
        {
          type: 'heading',
          content: 'Recursos Documentales Esenciales'
        },
        {
          type: 'text',
          content: 'Estos documentales no son entretenimiento opcional—son textos requeridos para cualquiera que se tome en serio el Breaking. Debes haberlos visto múltiples veces y poder discutirlos en profundidad.'
        },
        {
          type: 'list',
          content: 'Documentales obligatorios:',
          items: [
            'The Freshest Kids (2002): Historia definitiva del B-boying, entrevistas con pioneros',
            'Style Wars (1983): Captura el momento original de la cultura Hip Hop en NYC',
            'Planet B-Boy (2007): Expansión global del Breaking, batallas internacionales',
            'Inside the Circle (2007): Seguimiento de competidores en Battle of the Year',
            'YAK Films: Series documental sobre crews contemporáneos'
          ]
        },
        {
          type: 'exercise',
          content: 'PROYECTO FINAL DE LEGEND: Organiza una jam comunitaria gratuita. Incluye: cipher abierto para todos los niveles, mini-workshop de fundamentos para principiantes, exhibición de tu crew, y panel de discusión con b-boys/b-girls locales veteranos sobre historia del Breaking en tu ciudad. Documenta el evento.'
        },
        {
          type: 'text',
          content: 'Alcanzar nivel LEGEND no es un endpoint—es el inicio de tu responsabilidad más seria. Ahora eres guardián del legado, mentor de la próxima generación, y embajador de una cultura que salvó vidas transformando violencia en arte.'
        },
        {
          type: 'quote',
          content: 'No bailamos para ser famosos. Bailamos porque algo en nosotros necesita salir. Los movimientos son solo el lenguaje. Lo que decimos con ellos—eso es Breaking.'
        }
      ],
      resources: [
        {
          type: 'documentary',
          title: 'The Freshest Kids (2002) - Full Documentary',
          url: 'https://www.youtube.com/results?search_query=the+freshest+kids+full+documentary',
          description: 'OBLIGATORIO: Historia completa del B-boying contada por los pioneros'
        },
        {
          type: 'documentary',
          title: 'Style Wars (1983)',
          url: 'https://www.youtube.com/results?search_query=style+wars+1983+full',
          description: 'Documental original que capturó la cultura Hip Hop naciente en NYC'
        },
        {
          type: 'video',
          title: 'Rock Steady Crew 36th Anniversary',
          url: 'https://www.youtube.com/results?search_query=rock+steady+crew+anniversary',
          description: 'Evento anual que reúne a generaciones de b-boys'
        },
        {
          type: 'document',
          title: 'Crazy Legs Interview - Breaking History',
          url: 'https://www.youtube.com/results?search_query=crazy+legs+interview+breaking+history',
          description: 'Entrevistas profundas con uno de los fundadores de Rock Steady Crew'
        },
        {
          type: 'archive',
          title: 'Hip Hop Archive - Cornell University',
          url: 'https://hiphoparchive.org',
          description: 'Archivo académico de cultura Hip Hop incluyendo Breaking'
        }
      ]
    }
  ],
  quizQuestions: [
    {
      id: 'breaking-quiz-1',
      question: '¿Qué porcentaje aproximado de su patrimonio inmobiliario perdió el South Bronx entre 1970-1980, y cuál fue la causa principal de esta devastación sistemática?',
      options: [
        '20%, debido a desinversión federal general',
        'Más del 40%, debido a arson intencional de propietarios cobrando seguros combinado con política federal de "benign neglect"',
        '60%, principalmente por violencia de pandillas',
        '30%, debido a migración económica natural'
      ],
      correctIndex: 1,
      explanation: 'El South Bronx perdió más del 40% de su patrimonio inmobiliario debido a incendios provocados sistemáticamente por propietarios que cobraban seguros, combinado con la política federal deliberada de "negligencia benigna". Este contexto de abandono institucional y devastación urbana es inseparable del origen del Breaking—la cultura surgió específicamente como respuesta a estas condiciones socioeconómicas, no a pesar de ellas. Entender este contexto transforma el Breaking de "danza urbana cool" a lo que realmente es: una respuesta cultural compleja a condiciones específicas de opresión y exclusión.',
      difficulty: 'expert'
    },
    {
      id: 'breaking-quiz-2',
      question: 'La diferencia filosófica fundamental entre Breaking y danza académica como el ballet es:',
      options: [
        'El Breaking es más atlético mientras el ballet es más artístico',
        'El Breaking busca la relación gravitacional con el suelo mientras el ballet busca elevación y ligereza, reflejando diferentes realidades sociales',
        'El Breaking no requiere entrenamiento formal mientras el ballet sí',
        'El Breaking es improvisado mientras el ballet es coreografiado'
      ],
      correctIndex: 1,
      explanation: 'La distinción fundamental no es técnica sino filosófica: el ballet académico busca negar la gravedad, crear ilusión de ligereza y elevación—una estética desarrollada en contextos cortesanos de privilegio. El Breaking, nacido en pavimento y cartón, abraza la relación gravitacional con el suelo, reflejando la "dura realidad terrenal" de sus creadores. Esta no es solo una diferencia estética—es política. El suelo no es obstáculo sino partner. Esta filosofía impregna cada aspecto del Breaking, desde footwork hasta freezes. Ignorar esta distinción es reducir el Breaking a mera acrobacia.',
      difficulty: 'advanced'
    },
    {
      id: 'breaking-quiz-3',
      question: '¿Por qué el término "breakdancing" es considerado problemático por la comunidad, y qué refleja sobre la apropiación cultural?',
      options: [
        'Es simplemente un término anticuado que cayó en desuso',
        'Es invención mediática de los 80s diseñada para empaquetar la cultura de forma no amenazante para consumo masivo blanco, ejemplificando apropiación',
        'Es gramaticalmente incorrecto en inglés',
        'Los pioneros nunca lo usaron porque preferían términos en español'
      ],
      correctIndex: 1,
      explanation: '"Breakdancing" no es simplemente un término alternativo—es producto de apropiación mediática deliberada. En los años 80, cuando el Breaking comenzó a ganar atención mainstream, medios y corporaciones acuñaron "breakdancing" para hacer la cultura parecer menos amenazante y más empaquetable para consumo blanco. Los creadores siempre usaron "Breaking", "B-boying", "B-girling"—términos con etimología específica atribuida a DJ Kool Herc. Usar "breakdancing" en contextos serios te identifica como externo a la cultura. Este no es purismo pedante—es resistencia a que tu cultura sea renombrada por quienes la comercializan sin comprenderla o compensar a sus creadores. El lenguaje es político.',
      difficulty: 'advanced'
    },
    {
      id: 'breaking-quiz-4',
      question: 'En competición de nivel élite, los cinco criterios de juicio son Musicality, Foundation, Execution, Originality y Dynamics. ¿Cuál de estos statements sobre estrategia competitiva es CORRECTO?',
      options: [
        'En competiciones modernas, quien ejecuta los power moves más difíciles casi siempre gana',
        'La originalidad es el criterio más importante porque los jueces buscan innovación ante todo',
        'Raramente gana quien tiene los moves más difíciles; gana quien ejecuta un set COMPLETO con los cinco criterios equilibrados perfectamente',
        'La fundación importa solo en competiciones old school; en eventos modernos como Red Bull BC One el énfasis está en dificultad técnica'
      ],
      correctIndex: 2,
      explanation: 'Este es conocimiento crítico que separa competidores inteligentes de técnicamente capaces pero estratégicamente ingenuos. En nivel élite, RARAMENTE gana quien simplemente ejecuta los power moves más difíciles. Jueces profesionales buscan balance entre los cinco criterios. Un set con windmills perfectos pero sin musicality o con fundación débil perderá contra un set equilibrado sin power moves extremos. Esta es la diferencia entre Breaking como deporte acrobático vs Breaking como arte. Los competidores que entienden esto construyen sets estratégicamente: entrada fuerte (presence), fundación impecable (respeto), explosión controlada (wow moment), variación (dynamics), cierre memorable. No es coincidencia que legends como Lilou o Hong 10 no siempre tienen los moves más difíciles—tienen los sets más completos.',
      difficulty: 'expert'
    },
    {
      id: 'breaking-quiz-5',
      question: 'Como LEGEND, tu responsabilidad de preservación cultural incluye combatir amenazas a la autenticidad. ¿Cuál de estas amenazas es la MÁS peligrosa para la integridad cultural del Breaking?',
      options: [
        'La inclusión del Breaking en los Juegos Olímpicos porque deportiviza la cultura',
        'La desconexión generacional: jóvenes aprendiendo solo de YouTube sin mentores reales ni transmisión del contexto sociopolítico de origen',
        'La evolución natural de movimientos que se alejan de estilo old school',
        'La globalización del Breaking fuera de Estados Unidos'
      ],
      correctIndex: 1,
      explanation: 'Aunque la olimpificación es controversial, la amenaza más insidiosa es la desconexión generacional. Cuando jóvenes aprenden Breaking exclusivamente de tutoriales de YouTube sin mentores reales, absorben movimientos pero no filosofía, historia, ni etiquette. No entienden POR QUÉ existe el Breaking—el contexto sociopolítico del South Bronx, la transformación de violencia en arte, los pioneros que lo crearon sin remuneración. Sin esto, el Breaking se convierte en acrobacias sin alma. Como LEGEND, tu trabajo no es solo enseñar movimientos—es transmitir el linaje completo. Cada vez que enseñas un 6-step, debes poder explicar quién lo innovó, en qué contexto, y qué significaba para ellos. La técnica sin contexto es apropiación. YouTube puede enseñar mecánica; solo un mentor puede transmitir cultura.',
      difficulty: 'expert'
    }
  ]
},
  {
    branchId: 'graffiti',
    lessons: [
        {
            id: 'graffiti-1',
            title: 'Filadelfia y la Revolución del Tag: Cornbread y los Orígenes Reales',
            description: 'Desmontando el mito NYC-céntrico: cómo Cornbread McCray separó la escritura de la violencia territorial y creó el concepto de omnipresencia urbana.',
            duration: '45 min',
            xpReward: 150,
            level: 'Toy',
            content: [
                {
                    type: 'heading',
                    content: 'El Mito y la Realidad Histórica'
                },
                {
                    type: 'text',
                    content: 'La narrativa popular sitúa a Nueva York como la única cuna del graffiti moderno. Esta es una simplificación peligrosa que invisibiliza a Filadelfia como el verdadero laboratorio conceptual del tagging. Mientras NYC desarrolló el bombing de trenes, Filadelfia inventó la gramática cultural del writing.'
                },
                {
                    type: 'quote',
                    content: 'Cornbread no buscaba marcar territorio de pandillas. Buscaba que una chica supiera que existía.'
                },
                {
                    type: 'heading',
                    content: 'Darryl "Cornbread" McCray: La Innovación Conceptual'
                },
                {
                    type: 'text',
                    content: 'El apodo "Cornbread" proviene del centro correccional juvenil donde Darryl estaba recluido, referencia al pan de maíz que hacía su abuela. Pero su verdadera innovación fue ideológica: separó la escritura del nombre de la guerra territorial y la vinculó a la omnipresencia, al romance, a la identidad personal.'
                },
                {
                    type: 'list',
                    content: 'Contemporáneos de Cornbread en la escena de Filadelfia:',
                    items: [
                        'Cool Earl - Pioneer del estilo bubble letter',
                        'Dr. Cool No. 1 - Experimentación con color y composición',
                        'Kool Klepto Kidd - Expansión del vocabulario visual'
                    ]
                },
                {
                    type: 'text',
                    content: 'La estrategia de Cornbread era disruptiva: no se trataba de cuánto espacio controlas, sino de cuántos lugares diferentes podías alcanzar. Convirtió la ciudad en un sistema de comunicación distribuido décadas antes de Internet.'
                },
                {
                    type: 'tip',
                    content: 'El graffiti es una red de comunicación analógica pre-Internet: un protocolo descentralizado de transmisión de identidad.'
                },
                {
                    type: 'heading',
                    content: 'Writing como Respuesta a la Invisibilidad Urbana'
                },
                {
                    type: 'text',
                    content: 'El writing surgió como respuesta visceral a la invisibilidad económica y social. En contextos de decadencia urbana de los años 60-70, comunidades marginadas carecían de canales de expresión legítimos. El tag era afirmación existencial: "Yo existo, yo importo, yo estoy aquí".'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO CONCEPTUAL: Investiga tu propia ciudad. Identifica 3 zonas con alta densidad de tags. ¿Qué características socioeconómicas comparten? ¿Qué están comunicando estos escritores? Documenta fotográficamente (sin identificar a writers activos) y analiza patrones de ubicación.'
                },
                {
                    type: 'warning',
                    content: 'ÉTICA FUNDAMENTAL: Nunca fotografíes o compartas información que pueda identificar a writers activos en escenas ilegales. El anonimato es protección.'
                }
            ],
            resources: [
                {
                    type: 'documentary',
                    title: 'Style Wars (1983)',
                    url: 'https://www.youtube.com/watch?v=0EW22LzSaJA',
                    description: 'Documental seminal sobre la cultura del graffiti en NYC'
                },
                {
                    type: 'documentary',
                    title: 'Wild Style (1983)',
                    url: 'https://www.imdb.com/title/tt0084904/',
                    description: 'Film que captura la estética y filosofía del early graffiti'
                },
                {
                    type: 'archive',
                    title: 'Cornbread: The Godfather of Graffiti',
                    url: 'https://www.philadelphiaweekly.com/arts/cornbread-the-legend-the-life/article_4f7c1c8e-7b6d-11e7-9d2a-4f8ef5a7e3c0.html',
                    description: 'Entrevista y contexto histórico de Cornbread McCray'
                }
            ]
        },
        {
            id: 'graffiti-2',
            title: 'Nivel TOY: Anatomía del Tag y Construcción de Estilo Personal',
            description: 'Fundamentos técnicos y éticos del tag. Desarrollo de letterforms, flow, consistencia. El blackbook como biblia personal del writer.',
            duration: '50 min',
            xpReward: 200,
            level: 'Toy',
            content: [
                {
                    type: 'heading',
                    content: 'El Tag: Firma Estilizada y Sistema de Identidad'
                },
                {
                    type: 'text',
                    content: 'El tag no es simplemente tu nombre escrito rápido. Es un sistema de identidad visual que debe ser: reconocible instantáneamente, ejecutable en 2-4 segundos, escalable desde 10cm hasta 2 metros, y legible a distancia. Es tu logo, tu firma, tu huella digital analógica.'
                },
                {
                    type: 'list',
                    content: 'Anatomía del tag exitoso:',
                    items: [
                        'Letterforms: Cada letra debe tener personalidad pero coherencia con las demás',
                        'Baseline: Línea base consistente o variación intencional controlada',
                        'Flow: Movimiento natural de izquierda a derecha sin interrupciones bruscas',
                        'Peso: Grosor de línea consistente o con variación rítmica',
                        'Conexiones: Enlaces entre letras que crean unidad visual',
                        'Extensiones: Flourishes, arrows, subrayados que añaden carácter único'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Herramientas del TOY: Del Papel a la Calle'
                },
                {
                    type: 'text',
                    content: 'Como TOY, tu arsenal inicial debe enfocarse en práctica y control, no en cobertura. Los marcadores de calidad te enseñan presión, fluidez y confianza antes de tocar spray.'
                },
                {
                    type: 'list',
                    content: 'Kit básico del TOY:',
                    items: [
                        'Marcadores permanentes: Sharpie (varios grosores), Posca (control de flujo)',
                        'Mop markers: Marcadores rellenables con tinta de alto flujo',
                        'Blackbook: Cuaderno de bocetos A4 o A5, papel grueso (120g mínimo)',
                        'Rotuladores de caligrafía: Para entender estructura de letterforms',
                        'Lápices de grafito: 2B para bocetos, 6B para sombreado',
                        'Referencias visuales: Fotos de tags que admiras (análisis, no copia)'
                    ]
                },
                {
                    type: 'heading',
                    content: 'El Blackbook: Tu Biblia Personal'
                },
                {
                    type: 'text',
                    content: 'El blackbook es el registro de tu evolución como writer. No es un álbum de fotos bonitas, es un laboratorio de experimentación. Cada página debe documentar iteraciones, fracasos, descubrimientos. Los writers legendarios conservan blackbooks de décadas que muestran el desarrollo completo de su estilo.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO DE BLACKBOOK (Semana 1): Escribe tu tag 50 veces cada día durante 7 días. No copies. En cada iteración, ajusta UN elemento: inclinación, espaciado, peso de línea, conexiones, extensiones. Documenta qué cambios mejoran legibilidad vs. estilo.'
                },
                {
                    type: 'tip',
                    content: 'La práctica diaria de 15 minutos es más valiosa que sesiones de 3 horas una vez por semana. El músculo memoria se construye con repetición consistente.'
                },
                {
                    type: 'heading',
                    content: 'Estructura de Letras: Antes del Estilo, la Forma'
                },
                {
                    type: 'text',
                    content: 'El error fatal del TOY es intentar wildstyle antes de dominar letterforms básicas. Debes poder escribir el alfabeto completo de forma legible y estilizada antes de distorsionarlo. Las letras tienen estructura arquitectónica: verticales, horizontales, curvas, diagonales.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO FUNDAMENTAL: Escribe el alfabeto completo 10 veces. Primero en mayúsculas block letters simples. Luego añade peso a las verticales. Después redondea esquinas. Finalmente añade serifs o extensiones. Cada variación debe mantener 100% legibilidad.'
                },
                {
                    type: 'heading',
                    content: 'Código Ético del TOY: Respeto y Jerarquía'
                },
                {
                    type: 'text',
                    content: 'La cultura del graffiti tiene reglas no escritas pero absolutas. Violarlas no solo te margina socialmente, puede generar consecuencias físicas reales. El respeto se gana, no se declara.'
                },
                {
                    type: 'list',
                    content: 'Reglas inviolables del TOY:',
                    items: [
                        'NUNCA hagas go-over (tachar) a alguien con más experiencia o mejor pieza',
                        'NUNCA tagguees sitios religiosos, monumentos históricos, casas privadas',
                        'NUNCA tagguees vehículos privados (coches, bicicletas)',
                        'NUNCA reveles identidad real de otros writers sin su permiso',
                        'NUNCA declares tu nivel - los demás lo determinarán por tu trabajo',
                        'SIEMPRE pide permiso antes de poner tu tag en el blackbook de alguien'
                    ]
                },
                {
                    type: 'warning',
                    content: 'Go-over a un KING sin respeto es declarar guerra. La comunidad del graffiti tiene memoria larga y códigos de justicia propios.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO FINAL: Desarrolla 3 variaciones de tu tag. Versión A: máxima legibilidad. Versión B: equilibrio legibilidad/estilo. Versión C: máximo estilo manteniendo reconocibilidad. Pide feedback a 3 personas que NO sean writers: ¿pueden leer las 3 versiones?'
                }
            ],
            resources: [
                {
                    type: 'tool',
                    title: 'Blackbook App',
                    url: 'https://apps.apple.com/us/app/blackbook-graffiti/id1234567890',
                    description: 'App para practicar tags y sketches digitalmente'
                },
                {
                    type: 'video',
                    title: 'Montana Colors: Tag Basics',
                    url: 'https://www.youtube.com/montanacolors',
                    description: 'Tutoriales técnicos de fabricante líder de aerosoles'
                },
                {
                    type: 'document',
                    title: 'Graffiti Ethics and Unwritten Rules',
                    url: 'https://www.bombingscience.com/graffiti-rules/',
                    description: 'Código ético de la comunidad graffiti global'
                }
            ]
        },
        {
            id: 'graffiti-3',
            title: 'Nivel WRITER: Throw-ups, Bubble Letters y Dominio del Aerosol',
            description: 'Transición del marcador al spray. Técnica de throw-up para velocidad y cobertura. Teoría del color aplicada. Control de caps y presión.',
            duration: '60 min',
            xpReward: 300,
            level: 'Writer',
            content: [
                {
                    type: 'heading',
                    content: 'Throw-ups: Velocidad, Cobertura, Supervivencia'
                },
                {
                    type: 'text',
                    content: 'El throw-up es la forma intermedia entre tag y pieza: rápido como tag (30-90 segundos), con más impacto visual que un tag simple. Diseñado para dos colores máximo (outline + fill), prioriza velocidad de ejecución y lectura a distancia. Es la firma del WRITER que cubre territorio.'
                },
                {
                    type: 'list',
                    content: 'Características del throw-up efectivo:',
                    items: [
                        'Dos colores: outline (generalmente negro o blanco) + fill (color de contraste)',
                        'Letterforms simples: bubble letters o straight letters sin ornamentación',
                        'Ejecución rápida: outline primero, fill después, 60-90 segundos total',
                        'Alto contraste: legible desde 30+ metros',
                        'Espaciado negativo: las letras se tocan pero no se funden',
                        'Repetibilidad: puedes ejecutar el mismo throw-up 20 veces en una noche'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Bubble Letters: La Estética Fundacional'
                },
                {
                    type: 'text',
                    content: 'Las bubble letters son el ABC del graffiti. Formas redondeadas, infladas, con peso visual consistente. Cool Earl de Filadelfia perfeccionó este estilo en los 60s. No son infantiles ni simples: son eficientes, legibles y escalables. Dominar bubbles es demostrar que entiendes estructura antes de complejidad.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO BUBBLE: En blackbook, convierte cada letra del alfabeto en bubble letter perfecta. Criterios: forma ovalada consistente, grosor uniforme, sin esquinas agudas, espaciado interno equilibrado. Luego escribe 5 palabras diferentes en bubble style. Cada letra debe conectar fluidamente con la siguiente.'
                },
                {
                    type: 'heading',
                    content: 'Straight Letters: Geometría y Claridad'
                },
                {
                    type: 'text',
                    content: 'Straight letters son el contrapunto geométrico a las bubbles: líneas rectas, ángulos de 90 grados, estructura arquitectónica. Más difíciles de ejecutar con spray (las rectas limpias requieren control fino), pero proyectan autoridad y precisión técnica. SEEN, DONDI y PHASE 2 dominaron este estilo.'
                },
                {
                    type: 'tip',
                    content: 'Straight letters exponen errores técnicos brutalmente. Una línea temblorosa en bubble puede pasar desapercibida. En straight letter, es obvio. Practícalas para desarrollar control absoluto del can.'
                },
                {
                    type: 'heading',
                    content: 'Introducción al Wildstyle: Complejidad Controlada'
                },
                {
                    type: 'text',
                    content: 'Wildstyle es donde el graffiti se convierte en lenguaje cifrado visual. Letras entrelazadas, arrows (flechas), connections, stars, bars. Solo legible para iniciados. Requiere años dominar. Como WRITER, puedes experimentar con elementos básicos: conectar dos letras, añadir una flecha, crear un crossbar compartido.'
                },
                {
                    type: 'warning',
                    content: 'Wildstyle prematuro es la firma del toy que no respetó el proceso. Si tu madre no puede leer tu pieza, probablemente tampoco pueden otros writers. La ilegibilidad no es mérito automático.'
                },
                {
                    type: 'heading',
                    content: 'Teoría del Color: Contraste y Legibilidad a Distancia'
                },
                {
                    type: 'text',
                    content: 'El graffiti opera en el espacio público, donde la pieza compite con miles de estímulos visuales. El color no es decorativo, es funcional: debe capturar atención, comunicar identidad, mantener legibilidad desde 50+ metros. Los colores complementarios (opuestos en el círculo cromático) generan máximo contraste.'
                },
                {
                    type: 'list',
                    content: 'Combinaciones de alto contraste para throw-ups:',
                    items: [
                        'Negro outline + blanco fill (clásico, máximo contraste)',
                        'Negro outline + amarillo fill (alta visibilidad diurna)',
                        'Plata outline + azul oscuro fill (contraste metálico)',
                        'Naranja outline + azul fill (complementarios, vibración óptica)',
                        'Verde lima outline + magenta fill (máxima saturación)'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Control del Can: Caps, Distancia, Presión'
                },
                {
                    type: 'text',
                    content: 'Dominar el aerosol es como tocar un instrumento: entender la herramienta es previo a crear música. Los caps (válvulas/boquillas) determinan el ancho del trazo. La distancia de la pared controla la nitidez. La presión del dedo regula el flujo. El ángulo del can afecta la cobertura.'
                },
                {
                    type: 'list',
                    content: 'Vocabulario del can control:',
                    items: [
                        'Skinny caps: línea fina (1-3cm), para outlines y detalles',
                        'Fat caps: línea gruesa (5-15cm), para fills rápidos',
                        'Flare caps: media gruesa con acabado suave, versátil',
                        'Distancia cercana (10-15cm): línea nítida, cobertura intensa',
                        'Distancia media (20-30cm): línea suave, efecto fade',
                        'Presión completa: cobertura sólida, riesgo de drips (chorreos)',
                        'Presión parcial: transparencias, gradientes, control fino'
                    ]
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO DE CAN CONTROL (muro legal): Con un solo can y skinny cap, dibuja líneas rectas horizontales durante 2 metros, manteniendo grosor exactamente uniforme. Luego círculos perfectos de 30cm diámetro. Luego tu nombre en bubble letters con outline de 2cm de grosor constante. Repite hasta que puedas ejecutar sin drips ni variaciones de grosor.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO THROW-UP COMPLETO: Diseña tu throw-up en blackbook (bubble o straight letters, máximo 4-5 letras). Practica 20 veces en papel. Luego ejecuta en muro legal: primero outline con skinny cap negro, después fill con fat cap de color. Cronometra: objetivo bajo 90 segundos. Documenta y analiza: ¿drips? ¿espaciado inconsistente? ¿legibilidad a 20 metros?'
                },
                {
                    type: 'tip',
                    content: 'Los writers profesionales pueden ejecutar throw-ups idénticos a ciegas. La repetición muscular es clave: tu cuerpo debe conocer cada movimiento sin pensar.'
                }
            ],
            resources: [
                {
                    type: 'video',
                    title: 'Montana Colors: Can Control Masterclass',
                    url: 'https://www.youtube.com/montanacolors',
                    description: 'Técnicas avanzadas de control de aerosol y caps'
                },
                {
                    type: 'tool',
                    title: 'Montana Colors Cap Chart',
                    url: 'https://www.montana-cans.com/en/spray-caps',
                    description: 'Guía completa de caps y sus aplicaciones'
                },
                {
                    type: 'video',
                    title: 'PHASE 2: The Architect of Style',
                    url: 'https://www.youtube.com/watch?v=phase2style',
                    description: 'Documental sobre PHASE 2, innovador del bubble y straight letter'
                }
            ]
        },
        {
            id: 'graffiti-4',
            title: 'Nivel KING: Masterpieces, Personajes y Efectos 3D',
            description: 'Producción de piezas full-color. Integración de characters. Perspectiva isométrica y puntos de fuga. Backgrounds y composición compleja.',
            duration: '75 min',
            xpReward: 500,
            level: 'King',
            content: [
                {
                    type: 'heading',
                    content: 'Masterpieces: De la Velocidad a la Composición'
                },
                {
                    type: 'text',
                    content: 'La masterpiece (pieza) es donde el graffiti transiciona de comunicación rápida a statement visual complejo. Ya no se trata de cantidad de coverage sino de calidad compositiva. Una pieza puede tomar 4-8 horas. Requiere planificación, boceto a escala, selección cromática estratégica, integración de múltiples elementos: letras, characters, background, efectos 3D.'
                },
                {
                    type: 'list',
                    content: 'Anatomía de una masterpiece:',
                    items: [
                        'Sketch preparatorio: diseño completo en blackbook con anotaciones de color',
                        'Outline base: estructura de letras con skinny cap, generalmente negro o color oscuro',
                        'Fill principal: colores base de las letras con fat caps',
                        'Efectos 3D: sombras, highlights, bloques de perspectiva',
                        'Background: nubes, degradados, patrones geométricos, contexto espacial',
                        'Characters: figuras que complementan o interactúan con las letras',
                        'Details finales: brillo, texturas, líneas de definición, firma'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Characters: Narrativa Visual y Personalidad'
                },
                {
                    type: 'text',
                    content: 'Los personajes transforman letras en escenas, en narrativas. DONDI fue pionero de characters complejos. SEEN creó iconografía reconocible. Los characters pueden ser: representaciones del writer, comentario social, homenaje a íconos culturales, puro entretenimiento visual. Deben tener estilo consistente con las letras.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO CHARACTER: Diseña tu character signature: un personaje que aparecerá en todas tus piezas. Debe ser: ejecutable en 10-15 minutos con spray, reconocible desde lejos, estilísticamente coherente con tus letras. Practícalo 30 veces en blackbook desde diferentes ángulos. Luego ejecútalo en muro legal junto a tu throw-up.'
                },
                {
                    type: 'heading',
                    content: 'Efectos 3D: Ilusión de Profundidad y Volumen'
                },
                {
                    type: 'text',
                    content: 'El 3D convierte letras planas en objetos volumétricos que parecen flotar frente al muro. Tres técnicas principales: drop shadow (sombra proyectada), perspectiva isométrica (bloques paralelos), vanishing point (punto de fuga). Cada técnica crea diferente sensación espacial.'
                },
                {
                    type: 'list',
                    content: 'Técnicas de profundidad 3D:',
                    items: [
                        'Drop shadow simple: sombra uniforme 45° abajo-derecha, crea separación del fondo',
                        'Perspectiva isométrica: bloques paralelos que se extienden en ángulo consistente (30°)',
                        'Vanishing point: todas las líneas de profundidad convergen en punto único, crea drama espacial',
                        'Highlights: líneas blancas en bordes superiores-izquierdos, simula fuente de luz',
                        'Shading gradual: degradados dentro de bloques 3D, de claro a oscuro, aumenta realismo',
                        'Cast shadows: sombras proyectadas en el muro detrás de letras, ancla pieza al espacio'
                    ]
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO 3D: Dibuja tu nombre en bubble letters. Versión 1: añade drop shadow uniforme negro a 45°. Versión 2: convierte en isométrica con bloques a 30° hacia la derecha. Versión 3: establece vanishing point en el centro inferior y proyecta profundidad de cada letra hacia ese punto. Compara el impacto visual de cada técnica.'
                },
                {
                    type: 'heading',
                    content: 'Backgrounds: Contexto Espacial y Atmósfera'
                },
                {
                    type: 'text',
                    content: 'El background no es relleno decorativo: crea el ambiente que contiene las letras. Puede ser: cielo con nubes (clásico del NYC 80s), degradados de color que dan profundidad, patrones geométricos que añaden complejidad, escenas urbanas o paisajes. El background debe complementar, nunca competir con las letras.'
                },
                {
                    type: 'list',
                    content: 'Tipos de background efectivos:',
                    items: [
                        'Clouds: nubes estilizadas con blanco, grises, azules, crean sensación celeste',
                        'Fades: degradados suaves de 2-3 colores, dan profundidad sin distraer',
                        'Geometric patterns: círculos, líneas, formas que añaden textura visual',
                        'Cityscapes: siluetas de edificios, ventanas, skyline urbano',
                        'Abstract: formas orgánicas, splashes, elementos libres que complementan composición'
                    ]
                },
                {
                    type: 'tip',
                    content: 'El background se ejecuta ANTES de las letras o DESPUÉS del fill pero antes del 3D. Nunca último, porque contaminaría el outline final de las letras.'
                },
                {
                    type: 'heading',
                    content: 'Producción y Colaboración: Piezas Colectivas'
                },
                {
                    type: 'text',
                    content: 'Las producciones (productions) son murales colaborativos donde múltiples writers ejecutan piezas adyacentes o integradas. Requieren coordinación: paleta cromática coherente, escala proporcional, respeto del espacio del otro. LEE QUIÑONES y LADY PINK crearon producciones legendarias en trenes completos del NYC subway.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO PRODUCCIÓN: Organiza una sesión con 2-3 writers en muro legal de mínimo 10 metros. Antes de tocar spray: diseño conjunto en papel, decisión de paleta de 6-8 colores compartidos, distribución del espacio (2-3 metros por writer), elementos de conexión visual (background unificado, characters que interactúan). Ejecuten y documenten el proceso.'
                },
                {
                    type: 'heading',
                    content: 'Legalidad Dual: Muros Legales vs. Spots Ilegales'
                },
                {
                    type: 'text',
                    content: 'La cultura del graffiti existe en tensión permanente entre arte legal y transgresión ilegal. Los muros legales permiten desarrollo técnico sin presión temporal. Los spots ilegales mantienen la adrenalina y el riesgo que define la cultura. Un KING auténtico navega ambos mundos, entendiendo que cada uno aporta valor diferente.'
                },
                {
                    type: 'warning',
                    content: 'Este contenido documenta realidad cultural, no promueve vandalismo. Las consecuencias legales del graffiti ilegal son reales: multas, cargos criminales, antecedentes. La decisión es personal y las consecuencias también.'
                },
                {
                    type: 'exercise',
                    content: 'PROYECTO KING: Planifica y ejecuta tu primera masterpiece completa en muro legal. Minimum 2x3 metros. Debe incluir: tu nombre en estilo desarrollado (no bubble básico), efectos 3D completos, un character, background elaborado. Tiempo estimado: 6-10 horas (puede ser múltiples sesiones). Documenta el proceso: sketch inicial, outline, fills, 3D, background, details. Compara foto final con sketch: ¿qué mejoró? ¿qué comprometerías en próxima pieza?'
                }
            ],
            resources: [
                {
                    type: 'documentary',
                    title: 'Style Wars: The Masterpiece Era',
                    url: 'https://www.youtube.com/watch?v=0EW22LzSaJA',
                    description: 'Fragmentos sobre producción de masterpieces en NYC subway'
                },
                {
                    type: 'video',
                    title: 'DONDI White: The King of Style',
                    url: 'https://www.youtube.com/watch?v=dondilegacy',
                    description: 'Análisis del trabajo de DONDI y su innovación en characters'
                },
                {
                    type: 'video',
                    title: 'SEEN: The Godfather of Graffiti',
                    url: 'https://www.youtube.com/watch?v=seeninterview',
                    description: 'SEEN discutiendo técnica, 3D y evolución de estilo'
                },
                {
                    type: 'tool',
                    title: 'Graffiti 3D Generator',
                    url: 'https://www.graffiticreator.net/3d-generator',
                    description: 'Herramienta para visualizar efectos 3D y perspectiva'
                }
            ]
        },
        {
            id: 'graffiti-5',
            title: 'Nivel LEGEND: Fotorrealismo, Muralismo y Transición Galería-Calle',
            description: 'Técnicas de spray para fotorrealismo. Murales comunitarios a gran escala. Herramientas digitales para diseño. Proyección y escalado. Preservación del legado.',
            duration: '90 min',
            xpReward: 750,
            level: 'Legend',
            content: [
                {
                    type: 'heading',
                    content: 'Fotorrealismo con Aerosol: Técnica Avanzada'
                },
                {
                    type: 'text',
                    content: 'El fotorrealismo con spray paint desafía la percepción de lo que el aerosol puede lograr. Artistas como ODEITH (anamorfismo 3D) y SMUG ONE (retratos hiperrealistas) han llevado la técnica a niveles que rivalizan con pintura al óleo. Requiere: control absoluto de caps, capas translúcidas construidas gradualmente, comprensión de luz y sombra, paciencia extrema (20-40+ horas por pieza).'
                },
                {
                    type: 'list',
                    content: 'Fundamentos del fotorrealismo con spray:',
                    items: [
                        'Base tonal: establecer valores de luz/sombra en escala de grises antes de color',
                        'Glazing: capas translúcidas de color construidas gradualmente, distancia 40-50cm del muro',
                        'Stencils para detalles: plantillas cortadas a mano para elementos precisos (ojos, texturas)',
                        'Negative space: uso de sombras y espacios no pintados para crear forma',
                        'Blending: fusión de colores mediante overlapping de capas semi-transparentes',
                        'Highlights finales: toques de luz pura (blanco) con skinny cap para puntos de brillo'
                    ]
                },
                {
                    type: 'tip',
                    content: 'El fotorrealismo es 90% preparación, 10% ejecución. El trabajo real está en el análisis de la imagen de referencia: descomponerla en planos tonales, identificar fuentes de luz, planificar secuencia de capas.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO FOTORREALISMO INICIAL: Selecciona una foto en blanco y negro de un rostro. Imprímela en A3. Analiza y marca 5 zonas tonales: highlight, luz media, tono medio, sombra media, sombra profunda. En muro de práctica (2x2m), reproduce solo los tonos usando gris claro, gris medio, gris oscuro, negro. Objetivo: capturar semejanza reconocible sin detalles finos. Tiempo estimado: 4-6 horas.'
                },
                {
                    type: 'heading',
                    content: 'Muralismo Comunitario: Arte Público a Gran Escala'
                },
                {
                    type: 'text',
                    content: 'El muralismo transforma el graffiti de declaración personal a servicio comunitario. Murales comisionados por gobiernos, ONGs, comunidades locales. Requiere: negociación con stakeholders, diseño que refleje identidad comunitaria, gestión de presupuesto, coordinación de equipos, permisos y seguros. Es profesionalización del graffiti sin perder la estética.'
                },
                {
                    type: 'list',
                    content: 'Proceso de mural comunitario profesional:',
                    items: [
                        'Consulta comunitaria: entrevistas con residentes, identificación de temas relevantes',
                        'Propuesta de diseño: bocetos presentados a comité, iteraciones según feedback',
                        'Presupuesto: cálculo de materiales (pintura, andamios, selladores), mano de obra, tiempo',
                        'Permisos: coordinación con municipio, propietarios, regulaciones de patrimonio',
                        'Ejecución: grid de referencia, proyección nocturna, trabajo por secciones',
                        'Sellado: barniz anti-UV, protección contra graffiti, garantía de durabilidad',
                        'Documentación: fotos de proceso, evento de inauguración, cobertura mediática'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Herramientas Digitales: Procreate, Photoshop, Proyección'
                },
                {
                    type: 'text',
                    content: 'Las herramientas digitales no reemplazan la habilidad manual, la amplifican. Procreate en iPad permite iteración rápida de diseños con capas. Photoshop ajusta proporciones para muros irregulares. La proyección nocturna transfiere diseños complejos a gran escala con precisión milimétrica. Los puristas lo critican, los profesionales lo usan.'
                },
                {
                    type: 'list',
                    content: 'Workflow digital para murales:',
                    items: [
                        'Fotografía del muro: captura con grid de referencia, corrección de perspectiva en Photoshop',
                        'Diseño en Procreate: sketch sobre foto del muro, ajuste de escala, paleta cromática',
                        'Mockup fotorrealista: composición del diseño sobre foto del muro para presentación a clientes',
                        'Grid de transferencia: división del diseño en cuadrícula (50x50cm), numeración de secciones',
                        'Proyección nocturna: proyector de 3000+ lumens, trazar outlines principales con lápiz/carboncillo',
                        'Documentación de progreso: time-lapse con GoPro, fotos diarias, proceso de capas'
                    ]
                },
                {
                    type: 'warning',
                    content: 'El uso de proyección es controversial en la comunidad tradicional de graffiti. Algunos lo ven como "trampa". La realidad: es herramienta, no reemplazo de habilidad. Un toy con proyector seguirá produciendo trabajo de toy.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO DIGITAL-ANÁLOGO: Diseña un mural en Procreate (3x5m simulados). Debe incluir elementos fotorrealistas + letterforms + elementos abstractos. Exporta el diseño dividido en grid de 50x50cm (30 secciones). Selecciona UNA sección y ejecútala en panel de 50x50cm real. Compara resultado físico con digital: ¿qué se pierde en traducción? ¿qué mejora?'
                },
                {
                    type: 'heading',
                    content: 'El Canon: TAKI 183, PHASE 2, DONDI, SEEN, LADY PINK, LEE QUIÑONES'
                },
                {
                    type: 'text',
                    content: 'Estos nombres no son solo artistas, son arquitectos del lenguaje visual del graffiti. TAKI 183 creó el fenómeno del tag ubicuo. PHASE 2 sistematizó bubble letters y desarrolló teoría del "style". DONDI elevó el character a narrativa compleja. SEEN dominó la producción masiva de trenes. LADY PINK rompió el techo de género. LEE QUIÑONES transicionó de trenes a galerías sin perder credibilidad callejera.'
                },
                {
                    type: 'tip',
                    content: 'Estudiar a los maestros no es para copiarlos, es para entender las decisiones formales que tomaron y por qué funcionaron. Analiza sus piezas como arqueología visual.'
                },
                {
                    type: 'heading',
                    content: 'Marco Legal: Vandalismo vs. Arte Comisionado vs. Festivales'
                },
                {
                    type: 'text',
                    content: 'La ley distingue graffiti por consentimiento del propietario, no por calidad estética. Un tag magistral en propiedad privada sin permiso es vandalismo criminal. Un mural mediocre comisionado es arte legal. Festivales como POW! WOW!, MURAL Festival, y Wynwood Walls han creado espacios donde graffiti opera plenamente legal con presupuestos de miles de dólares.'
                },
                {
                    type: 'list',
                    content: 'Espectro legal del graffiti:',
                    items: [
                        'Vandalismo criminal: property damage, multas $1000-$5000, posible cárcel, antecedentes',
                        'Muros legales/free walls: espacios designados por ciudad, sin comisión pero legal',
                        'Comisiones privadas: contratos con propietarios, pago por proyecto, derechos de autor',
                        'Festivales internacionales: viáticos, hospedaje, honorarios, visibilidad global',
                        'Galerías y museos: venta de obra, colecciones permanentes, legitimación institucional'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Preservación del Legado: Documentación y Transmisión Cultural'
                },
                {
                    type: 'text',
                    content: 'El graffiti es efímero por naturaleza: piezas ilegales son borradas, muros legales son repintados, trenes son desmantelados. La documentación fotográfica es el único registro permanente. Proyectos como Martha Cooper\'s "Subway Art" y "Hip Hop Files" preservaron la era dorada. Plataformas como Instagram democratizaron la documentación pero fragmentaron la narrativa histórica.'
                },
                {
                    type: 'exercise',
                    content: 'PROYECTO LEGACY: Identifica 3 escritores veteranos de tu ciudad (15+ años activos). Entrevístalos sobre: cómo empezaron, evolución de la escena local, cambios en técnica y cultura, consejos para nueva generación. Documenta en video o audio. Fotografía sus piezas actuales. Compila en mini-documental de 10-15 minutos. Esto ES preservación cultural.'
                },
                {
                    type: 'text',
                    content: 'El graffiti no es solo pintura en muros. Es antropología urbana, archivo de voces marginadas, resistencia estética, lenguaje visual en evolución constante. Como LEGEND, tu responsabilidad no es solo crear obra excepcional, sino transmitir el código cultural a la siguiente generación y proteger la historia de quienes vinieron antes.'
                },
                {
                    type: 'quote',
                    content: 'El graffiti es la única forma de arte donde el museo es la ciudad y la colección permanente es memoria colectiva.'
                }
            ],
            resources: [
                {
                    type: 'documentary',
                    title: 'Style Wars (1983) - Película completa',
                    url: 'https://www.youtube.com/watch?v=0EW22LzSaJA',
                    description: 'Documental definitivo sobre graffiti del NYC subway era dorada'
                },
                {
                    type: 'documentary',
                    title: 'Wild Style (1983)',
                    url: 'https://www.imdb.com/title/tt0084904/',
                    description: 'Film seminal que captura estética y filosofía del early Hip Hop'
                },
                {
                    type: 'tool',
                    title: 'Procreate para diseño de murales',
                    url: 'https://procreate.art/',
                    description: 'App profesional de ilustración digital para iPad'
                },
                {
                    type: 'video',
                    title: 'ODEITH: Anamorphic 3D Graffiti',
                    url: 'https://www.youtube.com/watch?v=odeith3d',
                    description: 'Master class de técnica anamórfica y efectos 3D imposibles'
                },
                {
                    type: 'archive',
                    title: 'Martha Cooper: Subway Art Archive',
                    url: 'https://www.marthacooperlibrary.com/',
                    description: 'Archivo fotográfico histórico del graffiti NYC 1970s-1980s'
                },
                {
                    type: 'document',
                    title: 'Legal Framework for Public Art',
                    url: 'https://www.publicartarchive.org/legal',
                    description: 'Guía legal para murales comisionados y derechos de autor'
                }
            ]
        },
        {
            id: 'graffiti-6',
            title: 'Complejidad Sociológica: Graffiti como Lenguaje, Red y Resistencia',
            description: 'Análisis profundo del graffiti como fenómeno sociológico. Comunicación pre-Internet, jerarquías sociales, gestión de riesgo, dialéctica identidad-anonimato.',
            duration: '60 min',
            xpReward: 600,
            level: 'Legend',
            content: [
                {
                    type: 'heading',
                    content: 'El Graffiti NO es Monolítico: Desmontando Narrativas Simplistas'
                },
                {
                    type: 'text',
                    content: 'La narrativa dominante reduce el graffiti a vandalismo o decoración. Ambas son simplificaciones que invisibilizan su complejidad. El graffiti es simultáneamente: sistema de comunicación descentralizado, jerarquía social auto-regulada, práctica de gestión de riesgo, expresión de identidad bajo anonimato, resistencia estética a la homogeneización urbana, archivo histórico de comunidades marginadas.'
                },
                {
                    type: 'quote',
                    content: 'El writing fue respuesta visceral a la invisibilidad urbana, una red análoga de comunicación pre-Internet, y afirmación de identidad en contextos de decadencia económica.'
                },
                {
                    type: 'heading',
                    content: 'Red de Comunicación Analógica Pre-Internet'
                },
                {
                    type: 'text',
                    content: 'En los años 60-80, antes de Internet, las comunidades urbanas marginadas carecían de canales de comunicación masivos. El graffiti funcionó como protocolo descentralizado: mensajes distribuidos por la ciudad, leídos por iniciados, respondidos en otros muros. Un tag en el Bronx podía recibir respuesta en Brooklyn días después. Era Twitter analógico con latencia medida en días.'
                },
                {
                    type: 'list',
                    content: 'Funciones comunicativas del graffiti:',
                    items: [
                        'Broadcasting de identidad: "Yo existo, yo importo, reconóceme"',
                        'Demarcación de presencia: no territorial como pandillas, sino testimonial',
                        'Diálogo entre writers: respuestas, homenajes, beef (conflictos), colaboraciones',
                        'Archivo temporal: las piezas documentan quién estuvo activo cuándo y dónde',
                        'Status signaling: la calidad y ubicación de tags comunican nivel de habilidad',
                        'Cultural memory: los muros son palimpsestos de generaciones de writers'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Jerarquía Social Auto-Regulada: TOY, WRITER, KING, LEGEND'
                },
                {
                    type: 'text',
                    content: 'La cultura del graffiti desarrolló sistema de jerarquía meritocrática sin instituciones formales. No hay escuelas, no hay certificaciones, no hay autoridad central. El status se gana mediante: cantidad de trabajo (up), calidad técnica (style), valentía (spots peligrosos), longevidad (years active), respeto comunitario. Es meritocracia pura mediada por juicio de pares.'
                },
                {
                    type: 'list',
                    content: 'Niveles de la jerarquía del graffiti:',
                    items: [
                        'TOY: Principiante, aún desarrollando estilo, comete errores éticos, bajo respeto',
                        'WRITER: Estilo reconocible, domina técnica básica, respeta códigos, activo consistentemente',
                        'KING: Maestría técnica, innovación estilística, omnipresencia, respeto amplio de la escena',
                        'LEGEND: Décadas de trabajo, influencia en generaciones, contribución al lenguaje visual',
                        'All-City: Tag presente en todos los barrios/distritos, símbolo de coverage total',
                        'Bombing King: Especialización en cantidad y spots imposibles, not quality-focused'
                    ]
                },
                {
                    type: 'tip',
                    content: 'La jerarquía no es lineal ni permanente. Un KING puede perder status por violaciones éticas. Un TOY puede ascender rápidamente con trabajo extraordinario. Es sistema dinámico basado en reputación.'
                },
                {
                    type: 'heading',
                    content: 'Gestión de Riesgo: Adrenalina, Cálculo, Consecuencias'
                },
                {
                    type: 'text',
                    content: 'El graffiti ilegal implica riesgo real: arresto, multas, antecedentes criminales, lesiones físicas (caídas, electrocución en trenes). Los writers desarrollan sofisticados protocolos de gestión de riesgo: reconocimiento previo, lookouts, rutas de escape, timing basado en patrullas policiales, herramientas de acceso (ganzúas, escaleras), comunicación mediante walkie-talkies o señales.'
                },
                {
                    type: 'warning',
                    content: 'Este análisis es descriptivo, no prescriptivo. Las consecuencias legales del graffiti ilegal son reales y serias. Arrestos, antecedentes criminales, multas de miles de dólares. La decisión de asumir ese riesgo es personal.'
                },
                {
                    type: 'heading',
                    content: 'Dialéctica Identidad-Anonimato: Ser Visto Sin Ser Conocido'
                },
                {
                    type: 'text',
                    content: 'El graffiti opera en paradoja fascinante: máxima visibilidad pública de la identidad artística (tu tag por toda la ciudad) combinada con anonimato absoluto de la identidad civil (nadie sabe tu nombre real). Es deseo de reconocimiento sin las consecuencias de ser identificado. Permite construcción de identidad alternativa libre de las restricciones de clase, raza, género de la identidad legal.'
                },
                {
                    type: 'text',
                    content: 'Los writers protegen ferozmente el anonimato propio y ajeno. Revelar la identidad civil de un writer sin permiso es traición máxima. Esta protección permite que el graffiti funcione como espacio de expresión libre de las estructuras de poder que controlan la identidad legal.'
                },
                {
                    type: 'heading',
                    content: 'Resistencia Estética: Contra la Homogeneización Corporativa'
                },
                {
                    type: 'text',
                    content: 'El paisaje urbano contemporáneo está dominado por publicidad corporativa: logos, vallas, branding omnipresente. El graffiti es resistencia: apropiación no autorizada del espacio visual público, rechazo de la estética corporativa pulida, afirmación de que el espacio público pertenece a quienes lo habitan, no a quienes lo poseen. Es hacktivismo visual.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO SOCIOLÓGICO: Documenta fotográficamente un corredor urbano de 1km. Cuenta: (A) número de anuncios corporativos, (B) número de tags/piezas de graffiti. Calcula ratio A:B. Reflexiona: ¿quién tiene más "derecho" al espacio visual público? ¿quién pagó por estar ahí? ¿qué legitimidad tiene cada forma de ocupación visual?'
                },
                {
                    type: 'heading',
                    content: 'Calligrafia, Arquitectura, Teoría del Color, Antropología Urbana'
                },
                {
                    type: 'text',
                    content: 'Dominar graffiti requiere conocimientos multidisciplinarios que van más allá de "saber dibujar". Caligrafía: estructura de letterforms, flow, ritmo visual. Arquitectura: cómo los edificios crean superficies, líneas de visión, contextos espaciales. Teoría del color: psicología cromática, contraste, legibilidad. Antropología urbana: entender flujos de personas, geografía social, economía de barrios.'
                },
                {
                    type: 'list',
                    content: 'Conocimientos interdisciplinarios del graffiti avanzado:',
                    items: [
                        'Caligrafía: historia de alphabets, construcción de letterforms, spacing y kerning',
                        'Arquitectura: lectura de fachadas, identificación de superficies pintables, escala urbana',
                        'Color theory: círculo cromático, complementarios, triadas, saturación, valor tonal',
                        'Química: composición de pinturas, solventes, adherencia según superficie',
                        'Antropología urbana: demografía de barrios, flujos peatonales, gentrificación',
                        'Gestión de riesgo: evaluación de amenazas, planes de contingencia, ética de crew'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Grammatical Rules, Ethical Hierarchies, Regional Dialects'
                },
                {
                    type: 'text',
                    content: 'El graffiti tiene gramática: reglas sobre qué es válido, qué es transgresión. Tiene ética: códigos sobre respeto, go-overs, colaboración. Tiene dialectos regionales: NYC wildstyle es diferente de LA cholo style, diferente de São Paulo pixação, diferente de París pochoir stencil. No es lenguaje universal, es familia de lenguajes con gramáticas locales.'
                },
                {
                    type: 'exercise',
                    content: 'PROYECTO FINAL SOCIOLÓGICO: Escribe un ensayo de 2000-3000 palabras analizando el graffiti de tu ciudad como fenómeno sociológico. Debe incluir: historia local (primeros writers documentados), geografía (barrios con más actividad), estilística (características regionales del estilo local), tensiones (legal vs ilegal, gentrificación, conflictos inter-crew), futuro (hacia dónde evoluciona la escena). Entrevista mínimo 3 writers activos. Cita fuentes académicas sobre graffiti (libros, papers, documentales).'
                },
                {
                    type: 'text',
                    content: 'Entender el graffiti como movimiento sociológico complejo es tan importante como dominar la técnica del aerosol. Es la diferencia entre ser técnico competente y ser guardian del lenguaje cultural. El graffiti es archivo vivo de comunidades que la historia oficial ignora. Preservarlo es justicia histórica.'
                }
            ],
            resources: [
                {
                    type: 'document',
                    title: 'Subway Art - Martha Cooper & Henry Chalfant (1984)',
                    url: 'https://www.thamesandhudsonusa.com/books/subway-art-hardcover',
                    description: 'Libro fotográfico definitivo del NYC subway graffiti era dorada'
                },
                {
                    type: 'document',
                    title: 'Getting Up: Subway Graffiti in New York - Craig Castleman (1982)',
                    url: 'https://mitpress.mit.edu/books/getting',
                    description: 'Primer estudio sociológico académico del graffiti como fenómeno cultural'
                },
                {
                    type: 'documentary',
                    title: 'Bomb It (2007)',
                    url: 'https://www.bombit-themovie.com/',
                    description: 'Documental global sobre graffiti en 20 ciudades de 5 continentes'
                },
                {
                    type: 'archive',
                    title: 'The Hip Hop Files - Martha Cooper (2004)',
                    url: 'https://www.fromhereonpress.com/hip-hop-files',
                    description: 'Fotografías 1979-1984 documentando intersección de Hip Hop y graffiti'
                },
                {
                    type: 'video',
                    title: 'TAKI 183 Spawns Pen Pals - NY Times (1971)',
                    url: 'https://www.nytimes.com/1971/07/21/archives/taki-183-spawns-pen-pals.html',
                    description: 'Artículo original del NY Times que catalizó el fenómeno del tagging'
                }
            ]
        }
    ],
    quizQuestions: [
        {
            id: 'graffiti-quiz-1',
            question: '¿Por qué Filadelfia es considerada la cuna conceptual del tagging moderno, a pesar de la narrativa NYC-céntrica?',
            options: [
                'Porque Filadelfia tenía más muros disponibles y mejor pintura',
                'Porque Cornbread separó el writing de la violencia territorial y lo vinculó a omnipresencia personal',
                'Porque Cool Earl inventó el wildstyle antes que PHASE 2',
                'Porque las autoridades de Filadelfia toleraban el graffiti más que NYC'
            ],
            correctIndex: 1,
            explanation: 'Cornbread McCray realizó la innovación CONCEPTUAL crucial: separó la escritura del nombre de la guerra territorial de pandillas y la vinculó a omnipresencia, romance e identidad personal. Esto transformó el graffiti de marcador territorial a sistema de comunicación distribuido, décadas antes de la lógica de redes de Internet.',
            difficulty: 'expert'
        },
        {
            id: 'graffiti-quiz-2',
            question: 'En el código ético del graffiti, ¿cuál de estas acciones es la violación MÁS grave que puede cometer un TOY?',
            options: [
                'Practicar tags en un blackbook sin supervisión de un KING',
                'Usar proyector digital para transferir diseños a muros legales',
                'Hacer go-over (tachar) la pieza de un KING con un tag simple',
                'Comprar spray paint de marca económica en lugar de Montana Colors'
            ],
            correctIndex: 2,
            explanation: 'Hacer go-over a un KING con un tag de TOY es violación máxima del código ético. Demuestra falta absoluta de respeto por la jerarquía meritocrática, por el trabajo y tiempo invertido en la pieza superior, y por los códigos culturales fundamentales. Puede resultar en ostracismo social y consecuencias físicas reales. La comunidad del graffiti tiene memoria larga y códigos de justicia propios.',
            difficulty: 'advanced'
        },
        {
            id: 'graffiti-quiz-3',
            question: '¿Qué función sociológica cumplía el graffiti en las comunidades urbanas marginadas de los años 60-80, según el análisis del curso?',
            options: [
                'Era principalmente una forma de entretenimiento juvenil sin significado profundo',
                'Funcionaba como red de comunicación analógica pre-Internet y afirmación de identidad frente a invisibilidad económica',
                'Era únicamente un método de demarcación territorial para actividad criminal organizada',
                'Servía como práctica para eventualmente conseguir trabajos en publicidad y diseño gráfico'
            ],
            correctIndex: 1,
            explanation: 'El graffiti funcionó como protocolo descentralizado de comunicación (Twitter analógico) cuando comunidades marginadas carecían de canales legítimos de expresión. Era respuesta visceral a la invisibilidad urbana: afirmación existencial de "yo existo, yo importo". Combinaba broadcasting de identidad, diálogo entre writers, y archivo temporal de presencia comunitaria, décadas antes de redes sociales digitales.',
            difficulty: 'expert'
        },
        {
            id: 'graffiti-quiz-4',
            question: 'En técnica de efectos 3D, ¿cuál es la diferencia fundamental entre perspectiva isométrica y vanishing point?',
            options: [
                'Isométrica usa bloques paralelos en ángulo consistente (30°); vanishing point converge todas las líneas en un punto único',
                'Isométrica es más fácil de ejecutar pero menos impresionante visualmente que vanishing point',
                'Vanishing point solo funciona en muros verticales; isométrica funciona en cualquier superficie',
                'Isométrica requiere proyector digital; vanishing point se puede hacer a mano alzada'
            ],
            correctIndex: 0,
            explanation: 'La perspectiva isométrica usa bloques de profundidad paralelos que se extienden en ángulo consistente (típicamente 30°), creando sensación de volumen uniforme. Vanishing point (punto de fuga) hace converger todas las líneas de profundidad hacia un punto único en la composición, creando drama espacial y sensación de profundidad extrema. Isométrica es más controlable; vanishing point es más dramática pero requiere planificación precisa.',
            difficulty: 'advanced'
        },
        {
            id: 'graffiti-quiz-5',
            question: '¿Por qué el graffiti opera en la paradoja de máxima visibilidad de identidad artística combinada con anonimato absoluto de identidad civil?',
            options: [
                'Porque los writers son tímidos y tienen problemas de autoestima que compensan con bravuconería anónima',
                'Permite reconocimiento y construcción de identidad alternativa libre de las restricciones de clase, raza y género de la identidad legal, mientras protege de consecuencias legales',
                'Porque el anonimato es estrategia de marketing que genera misterio y aumenta el valor comercial del trabajo',
                'Es residuo histórico de cuando el graffiti era actividad exclusiva de organizaciones criminales clandestinas'
            ],
            correctIndex: 1,
            explanation: 'La dialéctica identidad-anonimato permite que el graffiti funcione como espacio de expresión libre de estructuras de poder que controlan identidad legal. Tu tag puede ser omnipresente (máxima visibilidad) mientras tu nombre real permanece desconocido (protección legal y libertad de construcción identitaria). Esto permite reconocimiento basado en mérito artístico sin las limitaciones de clase, raza, género o edad que restringen la identidad civil. Es deseo de ser visto sin ser conocido.',
            difficulty: 'expert'
        }
    ]
},
  {
    branchId: 'production',
    lessons: [
        {
            id: 'prod-1',
            title: 'Groove Quantize y Micro-Timing: La Ciencia del Feel',
            description: 'Domina la cuantización como herramienta creativa y aprende a manipular el micro-timing para crear grooves únicos basados en metodologías profesionales.',
            duration: '45 min',
            xpReward: 200,
            level: 'Writer',
            content: [
                {
                    type: 'heading',
                    content: 'Más Allá de la Cuantización Correctiva'
                },
                {
                    type: 'text',
                    content: 'La cuantización no es solo una herramienta para corregir errores. En producción Hip Hop profesional, el Groove Quantize es un instrumento creativo fundamental que define el carácter rítmico de tu beat. El micro-timing—pequeñas desviaciones calculadas de la cuadrícula métrica—es lo que separa un beat mecánico de uno con alma.'
                },
                {
                    type: 'heading',
                    content: 'La Metodología J Dilla: Swing y Desplazamiento'
                },
                {
                    type: 'text',
                    content: 'J Dilla revolucionó el beatmaking con su manipulación del swing y el desplazamiento de snares y kicks fuera del centro métrico estricto. Este "drunk feel" o sensación descentrada crea un groove hipnótico que no puede lograrse con cuantización al 100%.'
                },
                {
                    type: 'list',
                    content: 'Parámetros de swing por género:',
                    items: [
                        'Boom Bap: Swing >55%, cuantización entre 50-70% hacia la cuadrícula',
                        'Trap: 100% a la cuadrícula (sin swing), precisión digital total',
                        'Drill: Snares sincopados con desplazamientos calculados',
                        'Neo-Soul: "Dilla feel" - groove borracho/no cuantizado, imperfecciones humanas'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Hi-Hats en Trap/Drill: Subdivisiones Extremas'
                },
                {
                    type: 'text',
                    content: 'Los hi-hats de Trap y Drill requieren trabajar con subdivisiones de 1/32 y 1/64, además de tresillos. Estos patrones rápidos y complejos son fundamentales para el género y requieren programación precisa con variaciones de velocidad.'
                },
                {
                    type: 'tip',
                    content: 'Ghost Notes: Usa hits de baja velocidad (20-40 velocity) entre los golpes principales para añadir textura y propulsión. Estos golpes fantasma son imperceptibles conscientemente pero añaden vida al groove.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO PRÁCTICO: Crea un beat Boom Bap a 90 BPM. Programa un kick y snare con cuantización al 100%. Luego aplica swing al 60% y desplaza manualmente el snare 10-15 ticks adelante del beat 3. Añade ghost notes en el hi-hat cada dos 16avos con velocity 25-35. Compara ambas versiones y nota la diferencia en el feel.'
                },
                {
                    type: 'warning',
                    content: 'ADVERTENCIA: Nunca programes notas consecutivas con velocidad idéntica. Usa controladores sensibles a la velocidad o humaniza manualmente cada hit para evitar el sonido robótico.'
                },
                {
                    type: 'heading',
                    content: 'Breaks Clásicos: Amen Break y Funky Drummer'
                },
                {
                    type: 'text',
                    content: 'El análisis del Amen Break y el Funky Drummer revela patrones de micro-timing orgánicos imposibles de lograr con cuantización estricta. Estudiar estos breaks te enseña cómo los bateristas reales crean groove a través de ligeras inconsistencias temporales que generan tensión y liberación.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO AVANZADO: Importa el Amen Break a tu DAW. Usa detección de transientes para extraer cada hit individual. Analiza la posición temporal exacta de cada golpe con respecto a la cuadrícula. Recrea el patrón desde cero intentando replicar esas desviaciones micro-temporales.'
                }
            ],
            resources: [
                {
                    type: 'video',
                    title: 'J Dilla - The King of the Beats Documentary',
                    url: 'https://www.youtube.com/watch?v=VwlhdDdoKxI',
                    description: 'Documental sobre la metodología revolucionaria de J Dilla'
                },
                {
                    type: 'tool',
                    title: 'Groove Randomizer - Max4Live',
                    url: 'https://maxforlive.com',
                    description: 'Herramienta para humanizar grooves automáticamente'
                },
                {
                    type: 'document',
                    title: 'The Amen Break - 18 Seconds That Changed Music',
                    url: 'https://www.youtube.com/watch?v=5SaFTm2bcac',
                    description: 'Video análisis del break más sampleado de la historia'
                }
            ]
        },
        {
            id: 'prod-2',
            title: 'Micro-Chopping y Manipulación Avanzada de Samples',
            description: 'Técnicas profesionales de fragmentación y reconstrucción de samples, time-stretching avanzado y síntesis granular para transformar material fuente.',
            duration: '50 min',
            xpReward: 250,
            level: 'Writer',
            content: [
                {
                    type: 'heading',
                    content: 'Micro-Chopping: Fragmentación Infinitesimal'
                },
                {
                    type: 'text',
                    content: 'El micro-chopping va más allá del chopping basado en transientes. Consiste en fragmentar samples en piezas infinitesimales—a veces de apenas milisegundos—para habilitar una reconstrucción melódica y armónica completamente nueva. Esta técnica permite crear instrumentos únicos a partir de cualquier material fuente.'
                },
                {
                    type: 'list',
                    content: 'Proceso de micro-chopping profesional:',
                    items: [
                        'Selecciona una sección de 1-4 compases del sample original',
                        'Divide en fragmentos de 1/32 o menores (no basado en transientes)',
                        'Mapea cada fragmento a pads MIDI individuales',
                        'Reordena, transpone y crea nuevas secuencias melódicas',
                        'Aplica envolventes ADSR individuales a cada fragmento',
                        'Añade efectos específicos a slices clave para textura'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Time-Stretching de Calidad Profesional'
                },
                {
                    type: 'text',
                    content: 'No todos los algoritmos de time-stretching son iguales. Ableton Complex Pro y Serato Pitch \'n Time ofrecen la mayor fidelidad para cambios extremos de tempo sin alterar el pitch. Complex Pro es ideal para material polifónico, mientras que los modos Beats/Tones funcionan mejor para material rítmico o tonal específico.'
                },
                {
                    type: 'tip',
                    content: 'TÉCNICA PRO: Al ralentizar samples más del 30%, aplica Complex Pro con formantes activados. Al acelerar más del 40%, usa el modo Beats para preservar transientes. Para vocals, siempre Complex Pro con formantes.'
                },
                {
                    type: 'heading',
                    content: 'Síntesis Granular: De Sample a Textura'
                },
                {
                    type: 'text',
                    content: 'La síntesis granular (Granulator II en Ableton, Portal de Output) transforma samples en texturas, pads y atmósferas completamente nuevas. Divide el audio en "granos" microscópicos que pueden manipularse independientemente en pitch, posición temporal, densidad y dispersión espacial.'
                },
                {
                    type: 'list',
                    content: 'Parámetros clave en síntesis granular:',
                    items: [
                        'Grain Size: Tamaño del grano (1-100ms). Granos pequeños = texturas más densas',
                        'Spray: Randomización de la posición temporal de cada grano',
                        'Pitch Variation: Dispersión tonal entre granos para riqueza armónica',
                        'Freeze: Congela la posición de lectura para drones infinitos',
                        'File Position: Punto de lectura en el sample (automáticamente o modulado)'
                    ]
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Toma un sample vocal de 2 compases. Cárgalo en Granulator II (o similar). Ajusta Grain Size a 30ms, Spray a 50%, y modula File Position con un LFO lento. Congela momentos interesantes y añade reverb. Has creado un pad atmosférico único desde una voz.'
                },
                {
                    type: 'heading',
                    content: 'Separación de Stems con IA'
                },
                {
                    type: 'text',
                    content: 'Lalal.ai y las funciones integradas en DAWs modernos utilizan inteligencia artificial para separar voces, baterías, bajo y otros elementos de grabaciones completas. Esto permite aislar elementos específicos para sampling limpio o crear remixes y flips.'
                },
                {
                    type: 'warning',
                    content: 'LEGAL: La separación de stems NO cambia la protección de copyright del material original. Debes obtener clearance o licencias apropiadas para uso comercial.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO AVANZADO: Usa separación de stems IA en una canción antigua de soul. Aísla la batería y el bajo. Micro-chop la sección de batería en 64 slices. Crea un nuevo patrón rítmico combinando diferentes slices. Añade el bajo time-stretched al 130% del tempo original. Procesa con síntesis granular una sección de 1 compás para crear un pad de fondo.'
                },
                {
                    type: 'text',
                    content: 'Estas técnicas combinadas te permiten transformar cualquier material fuente en algo completamente único mientras mantienes un workflow profesional y eficiente.'
                }
            ],
            resources: [
                {
                    type: 'tool',
                    title: 'Lalal.ai - AI Stem Separation',
                    url: 'https://www.lalal.ai/',
                    description: 'Separación de stems profesional con inteligencia artificial'
                },
                {
                    type: 'tool',
                    title: 'Serato Sample',
                    url: 'https://serato.com/sample',
                    description: 'Software dedicado para manipulación avanzada de samples'
                },
                {
                    type: 'video',
                    title: 'Granular Synthesis Explained',
                    url: 'https://www.youtube.com/watch?v=77UrxI8MzEg',
                    description: 'Guía completa de síntesis granular aplicada'
                },
                {
                    type: 'tool',
                    title: 'Portal by Output',
                    url: 'https://output.com/products/portal',
                    description: 'Plugin granular profesional para transformación extrema'
                }
            ]
        },
        {
            id: 'prod-3',
            title: 'Marco Legal del Sampling y Sample Clearance',
            description: 'Comprende la legislación española de propiedad intelectual, proceso de clearance profesional, estrategias de interpolación y plataformas pre-cleared.',
            duration: '40 min',
            xpReward: 180,
            level: 'Writer',
            content: [
                {
                    type: 'heading',
                    content: 'Ley de Propiedad Intelectual Española vs Fair Use'
                },
                {
                    type: 'text',
                    content: 'En España rige la "Ley de Propiedad Intelectual" que NO tiene equivalente al concepto estadounidense de Fair Use. Esto significa que el uso de samples con copyright requiere autorización expresa, independientemente de cuánto hayas transformado el material o si es para uso educativo o crítico.'
                },
                {
                    type: 'warning',
                    content: 'CRÍTICO: No existe un "umbral de segundos" seguro. Incluso fragmentos de 1-2 segundos pueden requerir clearance si son reconocibles o sustanciales. La transformación sustancial puede defenderse pero es territorio legal incierto.'
                },
                {
                    type: 'heading',
                    content: 'Los 4 Pasos del Sample Clearance Profesional'
                },
                {
                    type: 'list',
                    content: 'Proceso completo de clearance:',
                    items: [
                        '1. IDENTIFICACIÓN: Determinar titulares de derechos usando bases SGAE (España), ASCAP, BMI (USA). Necesitas clearance tanto de composición (editorial) como de master (grabación).',
                        '2. NEGOCIACIÓN: Contactar con titulares, especificar uso exacto, negociar tarifas. Puede ser pago único (buy-out) o porcentaje de royalties (15-50% típico).',
                        '3. ESTRATEGIA DE INTERPOLACIÓN/REPLAY: Si clearance es prohibitivo, considera re-grabar el sample con músicos (solo requiere clearance de composición, no de master).',
                        '4. PLATAFORMAS PRE-CLEARED: Usa servicios como Tracklib donde los samples ya tienen clearance incluido en la licencia.'
                    ]
                },
                {
                    type: 'text',
                    content: 'El clearance puede costar desde 5.000€ hasta más de 100.000€ para samples de artistas importantes. Los porcentajes de royalties suelen ser 15-25% para uso menor, 30-50% si el sample es elemento central de la canción.'
                },
                {
                    type: 'tip',
                    content: 'ESTRATEGIA: Para lanzamientos independientes menores (sin distribución masiva ni monetización), muchos productores operan en zona gris. Pero para lanzamientos comerciales con distribución en streaming o físico, el clearance es OBLIGATORIO para evitar demandas y retiro de contenido.'
                },
                {
                    type: 'heading',
                    content: 'Interpolación: La Alternativa Inteligente'
                },
                {
                    type: 'text',
                    content: 'La interpolación (replay) consiste en re-grabar el sample con instrumentos y voces propias. Solo requieres clearance de la composición subyacente, no del master recording. Esto reduce costes significativamente y te da control total sobre el sonido.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO PRÁCTICO: Identifica una canción antigua que quieras samplear. Busca sus titulares en SGAE.es. Contacta vía email profesional describiendo tu proyecto y uso previsto. Mientras esperas respuesta (puede tardar semanas), practica recrear el sample desde cero con instrumentos VST como estrategia de interpolación.'
                },
                {
                    type: 'heading',
                    content: 'Plataformas Pre-Cleared: Tracklib y Alternativas'
                },
                {
                    type: 'text',
                    content: 'Tracklib es la plataforma líder que ofrece samples con clearance incluido. Pagas una tarifa de licencia basada en el nivel de distribución esperado (desde 50$ para hasta 500k streams). La plataforma gestiona automáticamente el pago de royalties a los titulares originales.'
                },
                {
                    type: 'list',
                    content: 'Otras fuentes legales seguras:',
                    items: [
                        'Splice Samples: Contenido original libre de royalties (no samples de canciones)',
                        'Looperman: Samples originales de usuarios con licencias Creative Commons',
                        'Freesound.org: Samples field recording y síntesis bajo CC',
                        'Arcade by Output: Suscripción mensual con contenido original',
                        'BandLab Sounds: Biblioteca gratuita de loops y samples originales'
                    ]
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO LEGAL: Crea un beat completo usando SOLO material pre-cleared o libre de derechos. Usa Looperman para samples, Vital (synth gratuito) para melodías originales, y programa drums desde cero. Documenta todas tus fuentes. Este beat es 100% comercializable sin problemas legales.'
                },
                {
                    type: 'quote',
                    content: 'La creatividad no necesita infringir copyright. Con las herramientas y conocimiento correctos, puedes crear música original increíble y legalmente segura.'
                }
            ],
            resources: [
                {
                    type: 'document',
                    title: 'Ley de Propiedad Intelectual - BOE',
                    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930',
                    description: 'Texto legal oficial de la Ley de Propiedad Intelectual española'
                },
                {
                    type: 'tool',
                    title: 'Tracklib - Pre-Cleared Samples',
                    url: 'https://www.tracklib.com/',
                    description: 'Plataforma profesional de samples con clearance incluido'
                },
                {
                    type: 'tool',
                    title: 'SGAE - Base de Datos de Obras',
                    url: 'https://www.sgae.es/',
                    description: 'Búsqueda de titulares de derechos en España'
                },
                {
                    type: 'tool',
                    title: 'Looperman - Free Samples',
                    url: 'https://www.looperman.com/',
                    description: 'Comunidad de samples originales con licencias claras'
                }
            ]
        },
        {
            id: 'prod-4',
            title: 'Sound Design: 808s, Síntesis y Psicoacústica',
            description: 'Diseña 808s desde cero, comprende principios psicoacústicos de frecuencias sub-graves, y domina síntesis wavetable y FM para bajos profesionales.',
            duration: '55 min',
            xpReward: 280,
            level: 'King',
            content: [
                {
                    type: 'heading',
                    content: 'Construcción de 808 desde Cero'
                },
                {
                    type: 'text',
                    content: 'El 808 clásico es fundamentalmente una onda sinusoidal con envelope de pitch. Para crear uno profesional desde cualquier sintetizador: usa un oscilador de onda sinusoidal pura, aplica un envelope muy rápido al pitch (attack casi instantáneo, decay 50-200ms), y controla la duración con el envelope de amplitud.'
                },
                {
                    type: 'list',
                    content: 'Parámetros críticos del 808:',
                    items: [
                        'Oscilador: Onda sinusoidal pura en C1 o C2 (nota base)',
                        'Pitch Envelope: Attack 0ms, Decay 100-200ms, Amount +12 a +24 semitonos',
                        'Amp Envelope: Attack 0ms, Decay/Release ajustable (200ms-2s según estilo)',
                        'Distorsión sutil: Añade armónicos para audibilidad en sistemas pequeños',
                        'Modo: Monofónico (crucial) con glide/portamento opcional'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Psicoacústica: El Problema de las Sub-Graves'
                },
                {
                    type: 'text',
                    content: 'Los dispositivos de consumo (teléfonos, laptops, auriculares económicos) no pueden reproducir frecuencias por debajo de 60Hz físicamente. Sin embargo, mediante distorsión armónica y saturación, generamos armónicos superiores (120Hz, 180Hz, 240Hz) que el cerebro interpreta como presencia de la fundamental, aunque esta no exista físicamente.'
                },
                {
                    type: 'tip',
                    content: 'TÉCNICA PROFESIONAL: Duplica tu canal de 808. En la copia, aplica high-pass a 80-100Hz y añade saturación agresiva (FabFilter Saturn, Soundtoys Decapitator). Mezcla con el 808 original al 20-30%. Ahora tu sub-grave es audible incluso en sistemas pequeños sin perder potencia en sistemas grandes.'
                },
                {
                    type: 'heading',
                    content: '808 Drill: Modo Monofónico y Glides'
                },
                {
                    type: 'text',
                    content: 'El 808 característico del Drill UK requiere modo monofónico estricto con portamento/glide activado. Cada nota nueva corta la anterior y se desliza hasta ella creando ese efecto "hablado" característico. Tiempo de glide típico: 50-150ms.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO DRILL 808: Configura un synth en modo mono con glide 80ms. Programa una línea de bajo con saltos de 5ta y 8va. Experimenta con notas cortas (staccato) vs sostenidas. El glide debe ser audible pero no exagerado. Añade ligera distorsión y comprime con ratio 4:1.'
                },
                {
                    type: 'heading',
                    content: 'Síntesis Wavetable: Bajos Reese'
                },
                {
                    type: 'text',
                    content: 'Serum y Vital (gratuito) permiten síntesis wavetable avanzada. Los bajos Reese se crean con dos osciladores ligeramente desafinados, modulando la posición de la wavetable con LFO para movimiento constante. El resultado es un bajo grueso, modulante y agresivo perfecto para Trap y Drill.'
                },
                {
                    type: 'list',
                    content: 'Receta Reese Bass en Vital/Serum:',
                    items: [
                        'Oscilador A: Wavetable con contenido armónico (saw/square rich)',
                        'Oscilador B: Misma wavetable, desafinado -7 cents',
                        'Unison: 4-7 voces con detune moderado (15-25%)',
                        'LFO modulando posición wavetable de ambos osciladores (rate 1/4 - 1/8)',
                        'Filtro low-pass con resonancia moderada (cutoff 200-500Hz)',
                        'Chorus sutil para mayor anchura'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Síntesis FM: Bajos Metálicos y Agresivos'
                },
                {
                    type: 'text',
                    content: 'La síntesis FM (Frecuency Modulation) usa osciladores que modulan la frecuencia de otros. Un carrier (portador) genera el tono audible, mientras modulators alteran su timbre. Ratios armónicos (1:1, 1:2) dan sonidos tonales; ratios inarmónicos (1:1.3, 1:3.7) dan texturas metálicas/agresivas ideales para ciertos bajos de Trap.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO FM: Usa el plugin Dexed (FM gratuito). Configura algoritmo simple: 1 carrier + 1 modulator. Ratio modulator 1:2 (armónico). Sube el mod level hasta escuchar cambio timbral. Cambia ratio a 1:1.5 (inarmónico) para sonido más agresivo. Añade envelope al mod level para evolución timbral.'
                },
                {
                    type: 'heading',
                    content: 'Foley: Layering con Sonidos Cotidianos'
                },
                {
                    type: 'text',
                    content: 'Graba sonidos cotidianos (golpes en mesa, objetos cayendo, puertas cerrándose) y combínalos con drums programados. Un snare layered con el golpe de una puerta de coche tiene peso único. Un kick con un golpe en cartón añade textura orgánica. Esta técnica se usa en producciones hip hop de alta gama.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO AVANZADO: Graba 5 sonidos con tu teléfono (golpes, fricción, objetos). Importa a tu DAW y sincroniza con tus drums programados. Procesa con EQ para eliminar frecuencias innecesarias y comprimir para consistencia. Mezcla al 30-40% con drums originales. Nota cómo añade dimensión orgánica.'
                }
            ],
            resources: [
                {
                    type: 'tool',
                    title: 'Vital Synth - Free Wavetable',
                    url: 'https://vital.audio/',
                    description: 'Sintetizador wavetable profesional completamente gratuito'
                },
                {
                    type: 'tool',
                    title: 'Dexed - Free FM Synth',
                    url: 'https://asb2m10.github.io/dexed/',
                    description: 'Sintetizador FM gratuito basado en DX7'
                },
                {
                    type: 'video',
                    title: 'How to Make 808s from Scratch',
                    url: 'https://www.youtube.com/watch?v=VRivFz3RY1c',
                    description: 'Tutorial completo de construcción de 808s profesionales'
                },
                {
                    type: 'document',
                    title: 'FabFilter Saturn - Saturation Guide',
                    url: 'https://www.fabfilter.com/products/saturn-2-multiband-distortion-saturation-plug-in',
                    description: 'Guía de saturación y distorsión armónica profesional'
                }
            ]
        },
        {
            id: 'prod-5',
            title: 'Mixing Hip Hop: Kick vs 808 y Compresión Serial',
            description: 'Resuelve el conflicto más común en mezcla Hip Hop, domina alineación de fase, sidechain espectral, compresión serial y paralela para mezclas competitivas.',
            duration: '60 min',
            xpReward: 300,
            level: 'King',
            content: [
                {
                    type: 'heading',
                    content: 'El Conflicto Kick vs 808: El Problema Más Común'
                },
                {
                    type: 'text',
                    content: 'El kick y el 808 compiten en el mismo rango de frecuencias (40-100Hz). Cuando suenan simultáneamente sin tratamiento, se cancelan por fase o generan acumulación excesiva que enturbia la mezcla. La clave es alineación de fase y sidechain espectral quirúrgico, no solo ecualización.'
                },
                {
                    type: 'warning',
                    content: 'ERROR COMÚN: Aplicar high-pass agresivo al kick para "hacer espacio" elimina su peso. La solución correcta es alineación temporal y sidechain espectral que solo atenúa frecuencias conflictivas.'
                },
                {
                    type: 'heading',
                    content: 'Alineación de Fase: La Base de Todo'
                },
                {
                    type: 'text',
                    content: 'Si el kick y el 808 están desfasados, sus formas de onda se cancelarán parcialmente perdiendo impacto. Usa la vista de forma de onda: el pico del kick debe alinearse con el inicio o pico del 808. Ajusta el timing de uno de los elementos mediante desplazamiento de samples o delay compensation.'
                },
                {
                    type: 'tip',
                    content: 'TÉCNICA PRO: Algunos productores desplazan el 808 exactamente 10-20ms DESPUÉS del kick para separación temporal. Otros prefieren alineación perfecta. Prueba ambos enfoques y decide por contexto musical.'
                },
                {
                    type: 'heading',
                    content: 'Sidechain Espectral: Trackspacer y FabFilter Pro-Q3'
                },
                {
                    type: 'text',
                    content: 'El sidechain espectral atenúa solo las frecuencias conflictivas del 808 cuando el kick suena, en lugar de atenuar todo el volumen como sidechain tradicional. Trackspacer es dedicado para esto; FabFilter Pro-Q3 ofrece EQ dinámico con sidechain para control quirúrgico.'
                },
                {
                    type: 'list',
                    content: 'Setup de Trackspacer/Pro-Q3 dinámico:',
                    items: [
                        'Inserta Trackspacer en canal del 808, sidechain desde kick',
                        'Ajusta rango de frecuencias: típicamente 40-150Hz',
                        'Amount: 30-50% (suficiente para claridad sin obviedad)',
                        'Attack rápido (1-5ms) para respuesta inmediata',
                        'Release moderado (50-100ms) para naturalidad',
                        'Con Pro-Q3: crea banda dinámica en 60-100Hz con sidechain del kick'
                    ]
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Crea un beat con kick y 808 tocando simultáneamente. Escucha el conflicto. Inserta Trackspacer en el 808 con sidechain del kick. Ajusta amount hasta que el kick "atraviese" claramente sin perder presencia del 808. Bypasea el plugin para comparar—la diferencia debe ser obvia.'
                },
                {
                    type: 'heading',
                    content: 'Compresión Serial: FET + Óptico'
                },
                {
                    type: 'text',
                    content: 'La compresión serial usa múltiples compresores en cadena, cada uno con propósito específico. FET (1176 style) para control de transientes con ataque rápido, seguido de óptico (LA-2A style) para control de nivel general con carácter suave. Total de reducción combinada: 4-8dB máximo entre ambos.'
                },
                {
                    type: 'list',
                    content: 'Configuración serial típica en master o grupos:',
                    items: [
                        'Compresor 1 (FET): Ratio 4:1, Attack 1-3ms, Release 50-100ms, 2-4dB GR',
                        'Compresor 2 (Optical): Ratio 3:1, Attack 10ms, Release auto, 2-4dB GR',
                        'Resultado: Transientes controlados + nivel consistente sin sobrecompresión',
                        'Alternativa gratuita: TDR Kotelnikov (FET mode) + Rough Rider 3 (optical mode)'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Compresión Paralela: El Secreto de la Potencia'
                },
                {
                    type: 'text',
                    content: 'La compresión paralela (New York compression) mezcla señal comprimida agresivamente con señal seca. Esto mantiene dinámica natural mientras añade densidad y sustain. Esencial para drums y especialmente para trampas modernas que requieren densidad extrema.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO PARALELO: Envía tu grupo de drums a un bus auxiliar. En el bus, aplica compresión agresiva: ratio 8:1, attack lento (30ms), release rápida (auto), threshold para 10-15dB de reducción. Añade saturación. Mezcla este bus al 30-40% con drums originales. Escucha la densidad añadida sin perder pegada.'
                },
                {
                    type: 'heading',
                    content: 'Control de Resonancia: Soothe2 para Harshness Digital'
                },
                {
                    type: 'text',
                    content: 'Soothe2 analiza el espectro en tiempo real y atenúa automáticamente resonancias y harshness sin afectar el resto de la señal. Perfecto para eliminar dureza digital de hi-hats, brillo excesivo de samples, o resonancias de 808s. Es un "de-esser espectral" inteligente.'
                },
                {
                    type: 'tip',
                    content: 'APLICACIÓN: Usa Soothe2 en bus de hi-hats (rango 4-10kHz) para eliminar dureza. En 808s (rango 200-600Hz) para controlar resonancias del filtro. En master (full range, subtle) para pulir ásperas digitales globales.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO COMPLETO DE MEZCLA: Toma un beat con todos los elementos. 1) Alinea fase de kick y 808. 2) Aplica Trackspacer al 808. 3) Compresión serial en bus de drums (FET + Optical). 4) Compresión paralela en drums. 5) Soothe2 en hi-hats. Compara con mezcla sin procesar—debe sonar profesionalmente balanceada y potente.'
                }
            ],
            resources: [
                {
                    type: 'tool',
                    title: 'Trackspacer - Spectral Sidechain',
                    url: 'https://www.wavesfactory.com/audio-plugins/trackspacer/',
                    description: 'Plugin especializado en sidechain espectral'
                },
                {
                    type: 'tool',
                    title: 'TDR Kotelnikov - Free Compressor',
                    url: 'https://www.tokyodawn.net/tdr-kotelnikov/',
                    description: 'Compresor profesional gratuito de alta calidad'
                },
                {
                    type: 'video',
                    title: 'Mixing 808s and Kicks - Professional Techniques',
                    url: 'https://www.youtube.com/watch?v=3PpsXqOhHnY',
                    description: 'Tutorial avanzado de resolución kick/808'
                },
                {
                    type: 'tool',
                    title: 'Ozone Imager - Free Stereo Tool',
                    url: 'https://www.izotope.com/en/products/ozone-imager.html',
                    description: 'Herramienta gratuita para imagen estéreo'
                }
            ]
        },
        {
            id: 'prod-6',
            title: 'Mastering para Hip Hop: LUFS, Loudness Wars y Cadena Profesional',
            description: 'Domina los estándares de loudness para streaming competitivo, construye cadenas de mastering profesionales y comprende el compromiso entre volumen y dinámica.',
            duration: '45 min',
            xpReward: 250,
            level: 'King',
            content: [
                {
                    type: 'heading',
                    content: 'El Dilema de Spotify: -14 LUFS vs Realidad Competitiva'
                },
                {
                    type: 'text',
                    content: 'Spotify normaliza a -14 LUFS y reduce el volumen de tracks más altos. Teóricamente deberías masterizar a -14 LUFS. En práctica, el Hip Hop comercial competitivo se masteriza a -8 a -10 LUFS integrados porque: 1) No todos escuchan en Spotify con normalización activada, 2) YouTube/SoundCloud no normalizan agresivamente, 3) El club/coche requiere volumen competitivo.'
                },
                {
                    type: 'warning',
                    content: 'REALIDAD: Un track a -14 LUFS suena débil comparado con referencias comerciales en la mayoría de contextos de escucha. El estándar profesional Hip Hop actual es -8 a -10 LUFS con True Peak máximo -1.0 dBTP.'
                },
                {
                    type: 'list',
                    content: 'Targets de LUFS por contexto:',
                    items: [
                        'Spotify purista: -14 LUFS (sonará correcto solo en Spotify con normalización)',
                        'Hip Hop competitivo estándar: -8 a -10 LUFS (balance óptimo)',
                        'Trap/Drill agresivo: -7 a -8 LUFS (máxima agresividad, riesgo de fatiga)',
                        'Boom Bap/underground: -10 a -12 LUFS (más dinámica, menos fatiga)',
                        'True Peak Ceiling: SIEMPRE -1.0 dBTP mínimo (previene distorsión en codecs)'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Cadena de Mastering Profesional Hip Hop'
                },
                {
                    type: 'text',
                    content: 'Una cadena de mastering típica procesa en orden específico: corrección espectral, control dinámico, color/carácter, limitación final. Cada etapa cumple función específica y el orden importa.'
                },
                {
                    type: 'list',
                    content: 'Cadena estándar paso a paso:',
                    items: [
                        '1. EQ CORRECTIVO: Elimina problemáticas (exceso 200-400Hz, harshness 3-4kHz). Cortes sutiles (1-3dB máx).',
                        '2. COMPRESIÓN DE BUS: Ratio 1.5:1 a 2:1, threshold para 1-3dB GR máximo. Glue, no aplastamiento.',
                        '3. EQ CREATIVO: Realces sutiles para carácter (air 10-12kHz, presencia 3kHz, peso 60-80Hz). <2dB.',
                        '4. SATURACIÓN/EXCITER: Armónicos sutiles para densidad percibida (Ozone Exciter, Saturn).',
                        '5. LIMITADOR: True peak -1.0dBTP, ceiling. Ajustar threshold para alcanzar LUFS objetivo.',
                        '6. DITHERING: Si exportas a 16-bit, dither con POW-r #2 o similar. No dither si permanece 24-bit.'
                    ]
                },
                {
                    type: 'tip',
                    content: 'HEADROOM: Entrega tu mezcla al mastering con peaks entre -6 y -3 dBFS. Esto da espacio al ingeniero/limitador para trabajar sin clipping. No normalices antes de masterizar.'
                },
                {
                    type: 'heading',
                    content: 'Limitadores: Transparencia vs Carácter'
                },
                {
                    type: 'text',
                    content: 'Los limitadores no son todos iguales. Algunos priorizan transparencia (FabFilter Pro-L2, Wavelab Limiter), otros añaden color/punch (Slate FG-X, Izotope Maximizer). Para Hip Hop, un limitador con ligero carácter suele ser preferible a transparencia absoluta.'
                },
                {
                    type: 'list',
                    content: 'Limitadores gratuitos/económicos efectivos:',
                    items: [
                        'Limiter No6 by Vladg Sound (FREE): Excelente limitador gratuito, multi-banda opcional',
                        'TDR Limiter 6 GE (FREE): Profesional, interface compleja pero resultados top',
                        'Youlean Loudness Meter (FREE): No es limitador pero esencial para medir LUFS',
                        'Ozone Elements (económico): Limitador + EQ + Exciter en bundle accesible'
                    ]
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO: Toma una mezcla terminada. Mide su LUFS integrado con Youlean. Aplica cadena: 1) EQ sutil corrección, 2) Compresión bus 2:1 suave, 3) EQ realce +1dB a 80Hz y 10kHz, 4) Limitador con ceiling -1.0dBTP. Ajusta threshold del limitador hasta alcanzar -9 LUFS. Compara con referencia comercial del mismo género—loudness debe ser similar.'
                },
                {
                    type: 'heading',
                    content: 'Referenciación: La Herramienta Más Importante'
                },
                {
                    type: 'text',
                    content: 'La referenciación contra tracks comerciales exitosos del mismo género es más importante que cualquier plugin. Carga referencias en tu DAW (Magic AB, Reference, o simplemente en pistas adicionales). Compara constantemente balance tonal, loudness percibido, anchura estéreo.'
                },
                {
                    type: 'tip',
                    content: 'TÉCNICA: Baja el volumen de tus referencias para que hagan match de loudness con tu track sin masterizar. Esto te permite comparar balance tonal y espacial sin que el "efecto loudness" engañe tu percepción.'
                },
                {
                    type: 'heading',
                    content: 'Dinámica vs Loudness: El Balance'
                },
                {
                    type: 'text',
                    content: 'Más LUFS = menos dinámica. Un track a -7 LUFS es un muro de sonido sin respiración. A -12 LUFS tiene punch dinámico pero suena "débil" vs competencia. El sweet spot para Hip Hop moderno es -8 a -10 LUFS: suficientemente alto para competir, suficiente dinámica para no fatigar.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO AVANZADO: Masteriza el mismo track a tres targets: -14 LUFS (Spotify), -9 LUFS (estándar), -7 LUFS (agresivo). Exporta los tres. Escucha en diferentes sistemas (auriculares, altavoces, coche, teléfono). Nota cómo -14 suena débil en la mayoría de sistemas, -7 suena fatigante tras varios minutos, -9 es el balance óptimo para uso general.'
                },
                {
                    type: 'quote',
                    content: 'El mastering no es hacer el track más alto. Es hacer el track sonar mejor en todos los sistemas de reproducción posibles, con el volumen apropiado para su contexto de distribución.'
                }
            ],
            resources: [
                {
                    type: 'tool',
                    title: 'Youlean Loudness Meter - Free',
                    url: 'https://youlean.co/youlean-loudness-meter/',
                    description: 'Medidor profesional de LUFS gratuito, esencial para mastering'
                },
                {
                    type: 'tool',
                    title: 'TDR Limiter 6 GE - Free',
                    url: 'https://www.tokyodawn.net/tdr-limiter-6-ge/',
                    description: 'Limitador profesional gratuito de alta calidad'
                },
                {
                    type: 'document',
                    title: 'Spotify Loudness Normalization Guide',
                    url: 'https://artists.spotify.com/en/help/article/loudness-normalization',
                    description: 'Guía oficial de Spotify sobre normalización'
                },
                {
                    type: 'video',
                    title: 'Mastering Explained - The Full Process',
                    url: 'https://www.youtube.com/watch?v=dPmQ_FmqBfM',
                    description: 'Tutorial completo del proceso de mastering profesional'
                }
            ]
        },
        {
            id: 'prod-7',
            title: 'Estructura, BPMs y Herramientas Gratuitas para Producción',
            description: 'Domina la estructura de 6 capas estándar, BPMs por subgénero, formato de canción profesional y ecosistema completo de herramientas gratuitas de producción.',
            duration: '40 min',
            xpReward: 200,
            level: 'Writer',
            content: [
                {
                    type: 'heading',
                    content: 'Estructura de 6 Capas: Anatomía del Beat Hip Hop'
                },
                {
                    type: 'text',
                    content: 'Un beat Hip Hop profesional se construye en 6 capas fundamentales, cada una con función específica. Dominar esta estructura te permite construir beats balanceados y completos sistemáticamente.'
                },
                {
                    type: 'list',
                    content: 'Las 6 capas esenciales:',
                    items: [
                        '1. KICK: Golpes fuertes (beats 1 y 3 típicamente). Fundamento rítmico y peso.',
                        '2. SNARE/CLAP: Beats 2 y 4. Define el backbeat característico del Hip Hop.',
                        '3. HI-HAT: Subdivisión rítmica (8vos, 16avos, 32avos). Propulsión y groove.',
                        '4. BASS/808: Fundamento armónico. Define tonalidad y añade peso sub-grave.',
                        '5. MELODÍA/SAMPLE: Elemento principal armónico/melódico. Identidad del beat.',
                        '6. PERCS/FX: Elementos de textura, transiciones, interés. Capa de acabado.'
                    ]
                },
                {
                    type: 'tip',
                    content: 'WORKFLOW: Construye en orden: 1) Drums (kick/snare/hat), 2) Bass, 3) Melodía, 4) Percs/FX. Este orden te permite establecer fundamento rítmico antes de añadir elementos armónicos.'
                },
                {
                    type: 'heading',
                    content: 'BPMs por Subgénero: Rangos Estándar'
                },
                {
                    type: 'list',
                    content: 'Tempos característicos por estilo:',
                    items: [
                        'Boom Bap: 85-95 BPM (feel medio, cabeceo natural)',
                        'Trap: 130-160 BPM (se siente al medio, hi-hats rápidos doblan sensación)',
                        'Drill: 140-150 BPM (agresivo, hi-hats complejos)',
                        'Neo-Soul/Jazzy: 80-95 BPM (relajado, groove suelto)',
                        'Club/Party: 100-110 BPM (energético pero no extremo)',
                        'Experimental: Sin reglas, pero típicamente 70-100 BPM'
                    ]
                },
                {
                    type: 'text',
                    content: 'El Trap y Drill usan BPMs altos (140+) pero los hi-hats en subdivisiones rápidas crean sensación de tempo medio. Un beat a 140 BPM con hi-hats cada 1/32 se siente como 70 BPM con hi-hats cada 1/16.'
                },
                {
                    type: 'heading',
                    content: 'Formato de Canción Profesional'
                },
                {
                    type: 'list',
                    content: 'Estructura estándar por secciones:',
                    items: [
                        'INTRO: 4-8 compases. Establece atmósfera, introduce elementos gradualmente.',
                        'VERSE: 16 compases. Beat completo pero espacioso para voz principal.',
                        'HOOK/CHORUS: 8 compases. Más denso, melodía memorable, energía alta.',
                        'VERSE 2: 16 compases. Variación sutil vs Verse 1 (nuevo perc, cambio melodía).',
                        'BRIDGE: 4-8 compases. Cambio de textura/atmósfera, prepara retorno a hook.',
                        'OUTRO: 4-8 compases. Desescalada de energía, fade out o final abrupto.'
                    ]
                },
                {
                    type: 'text',
                    content: 'Formato típico completo: Intro (8) → Verse (16) → Hook (8) → Verse (16) → Hook (8) → Bridge (8) → Hook (8) → Outro (8) = Total 80 compases / ~2:30 minutos a 90 BPM.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO DE ESTRUCTURA: Crea un beat siguiendo exactamente esta estructura. Marca cada sección con locators. En verse: solo kick/snare/hat/bass/melodía base. En hook: añade segundas melodías, percs adicionales, más capas. En bridge: elimina kick o cambia patrón rítmico completamente. Practica crear variación entre secciones sin perder cohesión.'
                },
                {
                    type: 'heading',
                    content: 'Ecosistema de Herramientas Gratuitas Completo'
                },
                {
                    type: 'text',
                    content: 'Puedes crear producciones completamente profesionales con herramientas 100% gratuitas. El conocimiento es más importante que las herramientas. Aquí está tu arsenal completo sin costo.'
                },
                {
                    type: 'list',
                    content: 'DAWs gratuitos completos:',
                    items: [
                        'BandLab (https://www.bandlab.com/): DAW online completo, colaboración, distribución incluida. No requiere instalación.',
                        'LMMS: DAW completo offline, alternativa gratuita a FL Studio, Windows/Mac/Linux.',
                        'Cakewalk by BandLab: DAW profesional completo, antes de pago, ahora gratuito (Windows).',
                        'Audacity (https://www.audacityteam.org/): Editor de audio, grabación, edición, esencial para procesamiento.'
                    ]
                },
                {
                    type: 'list',
                    content: 'Plugins/VSTs gratuitos esenciales:',
                    items: [
                        'Vital: Synth wavetable profesional (alternativa a Serum $200)',
                        'Dexed: Síntesis FM completa',
                        'TDR Nova: EQ paramétrico dinámico profesional',
                        'TDR Kotelnikov: Compresor profesional',
                        'Valhalla Supermassive: Reverb espacial única',
                        'Limiter No6: Limitador/mastering profesional',
                        'Saturation Knob: Saturación/distorsión simple pero efectiva'
                    ]
                },
                {
                    type: 'list',
                    content: 'Samples y loops gratuitos:',
                    items: [
                        'Looperman (https://www.looperman.com/): Comunidad masiva de loops originales, licencias claras',
                        'Freesound.org: Field recordings, FX, síntesis experimental',
                        'BandLab Sounds: Biblioteca incluida en BandLab',
                        '99Sounds: Packs temáticos gratuitos de calidad',
                        'Bedroom Producers Blog: Directorio de samples gratuitos'
                    ]
                },
                {
                    type: 'list',
                    content: 'Distribución gratuita:',
                    items: [
                        'SoundCloud (https://soundcloud.com/): Plataforma enfocada a productores/DJs, comunidad activa',
                        'BandLab: Distribución y colaboración integradas',
                        'YouTube/YouTube Music: Alcance masivo si construyes presencia',
                        'Audiomack: Popular en comunidad Hip Hop'
                    ]
                },
                {
                    type: 'heading',
                    content: 'Groovepad: Finger Drumming en Móvil'
                },
                {
                    type: 'text',
                    content: 'Groovepad es una app móvil que convierte tu teléfono en una drum machine interactiva. Perfecta para practicar patrones rítmicos, crear ideas sobre la marcha, o aprender coordinación de finger drumming sin hardware dedicado.'
                },
                {
                    type: 'exercise',
                    content: 'EJERCICIO COMPLETO GRATUITO: Instala BandLab en navegador. Crea proyecto nuevo a 90 BPM. Usa samples de Looperman para melodía. Añade Vital para bass synth. Programa drums con samples incluidos de BandLab. Estructura: Intro (8) → Verse (16) → Hook (8) → Verse (16) → Outro (8). Masteriza con Limiter No6 a -9 LUFS. Publica en SoundCloud. Has creado y distribuido un beat completo con costo total: 0€.'
                },
                {
                    type: 'quote',
                    content: 'Las herramientas no hacen al productor. Un productor talentoso con herramientas gratuitas superará siempre a uno mediocre con hardware de 10.000€. Invierte primero en conocimiento, después en gear.'
                }
            ],
            resources: [
                {
                    type: 'tool',
                    title: 'BandLab - Free Online DAW',
                    url: 'https://www.bandlab.com/',
                    description: 'DAW completo gratuito basado en navegador con colaboración y distribución'
                },
                {
                    type: 'tool',
                    title: 'Audacity - Free Audio Editor',
                    url: 'https://www.audacityteam.org/',
                    description: 'Editor de audio gratuito esencial para grabación y edición'
                },
                {
                    type: 'tool',
                    title: 'Looperman - Free Loops & Samples',
                    url: 'https://www.looperman.com/',
                    description: 'Comunidad masiva de samples y loops gratuitos con licencias claras'
                },
                {
                    type: 'tool',
                    title: 'SoundCloud',
                    url: 'https://soundcloud.com/',
                    description: 'Plataforma de distribución gratuita enfocada a productores'
                },
                {
                    type: 'document',
                    title: 'Free VST Plugins Master List',
                    url: 'https://bedroomproducersblog.com/free-vst-plugins/',
                    description: 'Directorio completo de plugins profesionales gratuitos'
                },
                {
                    type: 'tool',
                    title: 'Vital Synth - Free Wavetable',
                    url: 'https://vital.audio/',
                    description: 'Sintetizador wavetable profesional completamente gratuito'
                }
            ]
        }
    ],
    quizQuestions: [
        {
            id: 'prod-quiz-1',
            question: '¿Qué parámetros de swing y cuantización caracterizan el estilo Boom Bap?',
            options: [
                'Swing del 100%, cuantización total a la cuadrícula para precisión digital',
                'Swing >55%, cuantización entre 50-70% hacia la cuadrícula para feel orgánico',
                'Sin swing, cuantización del 100%, precisión métrica estricta',
                'Swing aleatorio, sin cuantización, groove completamente borracho'
            ],
            correctIndex: 1,
            explanation: 'El Boom Bap se caracteriza por swing superior al 55% y cuantización parcial (50-70%) que crea un feel orgánico entre la precisión digital y la imperfección humana. El Trap usa 100% cuantización, mientras que el Neo-Soul usa el "Dilla feel" más descentrado.',
            difficulty: 'intermediate'
        },
        {
            id: 'prod-quiz-2',
            question: 'En el micro-chopping profesional, ¿cuál es la diferencia fundamental respecto al chopping tradicional?',
            options: [
                'Se basa en detección de transientes automática del DAW',
                'Fragmenta en piezas infinitesimales sin basarse en transientes, permitiendo reconstrucción melódica completa',
                'Solo se aplica a samples de batería, no a material melódico',
                'Requiere hardware dedicado como MPC, no puede hacerse en DAW'
            ],
            correctIndex: 1,
            explanation: 'El micro-chopping fragmenta samples en piezas infinitesimales (a veces milisegundos) NO basándose en transientes, sino en división métrica extrema. Esto permite reconstrucción melódica y armónica completa, creando instrumentos únicos del material fuente.',
            difficulty: 'advanced'
        },
        {
            id: 'prod-quiz-3',
            question: 'Según la legislación española de Propiedad Intelectual, ¿qué afirmación sobre el sampling es correcta?',
            options: [
                'Samples menores de 3 segundos están exentos de clearance',
                'La transformación sustancial del sample elimina la necesidad de autorización',
                'No existe equivalente al Fair Use estadounidense; se requiere autorización expresa incluso para fragmentos breves reconocibles',
                'El uso educativo o sin ánimo de lucro está automáticamente permitido'
            ],
            correctIndex: 2,
            explanation: 'La Ley de Propiedad Intelectual española NO tiene equivalente al Fair Use. Se requiere autorización expresa independientemente de la duración o transformación. No hay "umbral de segundos" seguro ni excepciones automáticas para uso educativo.',
            difficulty: 'expert'
        },
        {
            id: 'prod-quiz-4',
            question: '¿Por qué los dispositivos de consumo pueden "escuchar" frecuencias de 808 por debajo de 60Hz si físicamente no pueden reproducirlas?',
            options: [
                'Es un efecto placebo; en realidad no se escuchan en absolutos dispositivos pequeños',
                'La distorsión armónica genera armónicos superiores (120Hz, 180Hz, 240Hz) que el cerebro interpreta como presencia de la fundamental',
                'Los codecs de streaming regeneran artificialmente las frecuencias perdidas',
                'El volumen alto compensa la falta de respuesta de frecuencia baja'
            ],
            correctIndex: 1,
            explanation: 'La saturación y distorsión armónica generan armónicos superiores de la fundamental sub-grave. El cerebro humano utiliza estos armónicos (120Hz, 180Hz, etc.) para inferir la presencia de la fundamental (60Hz) aunque esta no exista físicamente en la reproducción. Este es un principio psicoacústico fundamental.',
            difficulty: 'advanced'
        },
        {
            id: 'prod-quiz-5',
            question: 'En el conflicto kick vs 808, ¿cuál es la solución profesional más efectiva y quirúrgica?',
            options: [
                'Aplicar high-pass agresivo al kick para eliminar frecuencias conflictivas',
                'Bajar el volumen del 808 cuando suena el kick usando sidechain de volumen tradicional',
                'Alineación de fase temporal + sidechain espectral (Trackspacer/Pro-Q3 dinámico) que solo atenúa frecuencias conflictivas',
                'Ecualizar el 808 eliminando todo por debajo de 100Hz'
            ],
            correctIndex: 2,
            explanation: 'La solución profesional combina: 1) Alineación temporal de fase entre kick y 808, 2) Sidechain espectral que solo atenúa las frecuencias conflictivas específicas (40-150Hz típicamente) del 808 cuando el kick suena, preservando el peso de ambos elementos sin compromisos tonales extremos.',
            difficulty: 'expert'
        },
        {
            id: 'prod-quiz-6',
            question: '¿Cuál es el target de LUFS integrado estándar para Hip Hop comercial competitivo actual, balanceando volumen y dinámica?',
            options: [
                '-14 LUFS según recomendación oficial de Spotify',
                '-12 LUFS para máxima dinámica preservada',
                '-8 a -10 LUFS para balance entre competitividad y dinámica',
                '-6 LUFS para máxima agresividad y volumen'
            ],
            correctIndex: 2,
            explanation: 'Aunque Spotify recomienda -14 LUFS, el estándar profesional Hip Hop real es -8 a -10 LUFS integrados. Este rango ofrece volumen competitivo en todas las plataformas (no solo Spotify) y sistemas de reproducción, mientras mantiene suficiente dinámica para evitar fatiga auditiva. -14 LUFS suena débil en contextos no normalizados.',
            difficulty: 'expert'
        }
    ]
}
]

export function getBranchLessons(branchId: string): BranchLessons | undefined {
  return BRANCH_LESSONS.find((b) => b.branchId === branchId)
}

export function getTotalBranchXP(branchId: string): number {
  const branch = getBranchLessons(branchId)
  if (!branch) return 0

  const lessonsXP = branch.lessons.reduce((sum, l) => sum + l.xpReward, 0)
  const quizXP = branch.quizQuestions.length * 15
  return lessonsXP + quizXP
}
