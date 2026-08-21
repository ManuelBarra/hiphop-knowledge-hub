// Curriculum GRAFFITI - Hip Hop for Life
// Tu guia en arte visual urbano: del tag al wildstyle
import type { Lesson } from '@/types'

export const GRAFFITI_LESSONS: Lesson[] = [
  // ==================== NIVEL TOY ====================
  {
    id: 'graffiti-historia',
    title: 'De TAKI 183 a Muelle',
    description: 'Historia del graffiti desde sus origenes hasta la escena espanola.',
    duration: '30 min',
    xpReward: 55,
    level: 'Toy',
    category: 'historia',
    documentaryRequired: ['style-wars'],
    content: [
      { type: 'heading', content: 'Los Pioneros: Dos Ciudades, Una Revolucion' },
      { type: 'diagram', content: 'Historia del Graffiti: documental completo en español', imageUrl: 'https://img.youtube.com/vi/5S0ZZ4lK7eU/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'El graffiti moderno tiene dos puntos de origen casi simultaneos: Philadelphia con CORNBREAD (Darryl McCray) hacia 1967, y Nueva York con TAKI 183 (Demetrius) hacia 1969. CORNBREAD era un adolescente en el Youth Development Center que comenzo a firmar su nombre por toda la ciudad para llamar la atencion de una chica llamada Cynthia. Su historia muestra desde el principio que el graffiti nacio como expresion personal y comunicacion, no como vandalismo por si mismo. Cuando el Philadelphia Tribune publico un articulo sobre el en 1971, se convirtio en el primer writer en ser reconocido por los medios de comunicacion masivos.'
      },
      { type: 'video_embed', content: 'Historia del Graffiti: documental completo en español', videoId: '5S0ZZ4lK7eU' },
      {
        type: 'text',
        content: 'En Nueva York, TAKI 183 elevo el concepto al nivel de fenomeno urbano masivo. Trabajando como mensajero, recorria toda la ciudad y dejaba su firma en cada esquina, cada metro, cada superficie disponible. El numero 183 era su calle, 183rd Street en Washington Heights. En 1971, el New York Times publico "Taki 183 Spawns Pen Pals", describiendo a docenas de imitadores que habian surgido en toda la ciudad. Lo que TAKI hizo fue demostrar que un individuo sin recursos economicos podia hacerse conocido en toda una metropolis usando solo un marcador y sus piernas.'
      },
      {
        type: 'quote',
        content: '"Yo solo hacia lo que hacia. No sabia que estaba empezando un movimiento." - TAKI 183, entrevista al New York Times, 1971'
      },
      {
        type: 'text',
        content: 'Lo que siguio fue una explosion caotica y organica al mismo tiempo. Writers como JULIO 204, STAY HIGH 149 (Wayne Roberts) y BARBARA 62 comenzaron a competir por ver quien tenia mas tags y en lugares mas visibles. STAY HIGH 149 fue el primero en anadir un elemento artistico mas alla de la firma pura: dibujo una figura de palo fumando junto a su tag, tomada del logo de la serie de TV "The Saint". Este pequeno icono fue el primer "character" en la historia del writing, y en 1971 ya habia cientos de writers compitiendo en las calles de Nueva York.'
      },
      {
        type: 'text',
        content: 'La transicion del marcador al aerosol fue gradual pero decisiva. La pintura en spray permitia mayor visibilidad, mayor tamano y mayor velocidad. Los primeros writers en dominar el aerosol comenzaron a experimentar con letras mas grandes y elaboradas en los vagones del metro de Nueva York, que se convirtieron en los lienzos mas codiciados de la escena. Un vagone pintado viajaba por toda la ciudad, mostrando el trabajo del writer a millones de personas cada dia.'
      },
      { type: 'timeline', content: 'Historia del graffiti', timelineEvents: [
        { year: 1967, event: 'CORNBREAD comienza en Philadelphia' },
        { year: 1969, event: 'TAKI 183 populariza el tag en NYC' },
        { year: 1971, event: 'Articulo del NY Times sobre TAKI 183' },
        { year: 1972, event: 'Super Kool 223 pinta el primer whole car en el subway de NYC' },
        { year: 1973, event: 'Primeros whole cars (vagones completos) y masterpieces' },
        { year: 1974, event: 'PHASE 2 inventa el bubble style, DONDI comienza a pintar' },
        { year: 1975, event: 'Lee Quinones y Fab 5 Freddy llevan el graffiti a galerías' },
        { year: 1983, event: 'Style Wars documenta la escena definitivamente' },
        { year: 1984, event: 'La MTA intensifica la guerra contra el graffiti en NYC' },
        { year: 1985, event: 'Muelle activo en Madrid, primeros escritores espanoles' },
        { year: 1989, event: 'La MTA destruye el ultimo tren pintado: fin de la era dorada' }
      ]},
      { type: 'heading', content: 'La Era Dorada: El Subway de Nueva York 1972-1989' },
      {
        type: 'text',
        content: 'El periodo entre 1972 y 1989 es la era dorada del graffiti en trenes. Super Kool 223 pinto el primer whole car (vagon completo) en 1972, cambiando las reglas del juego para siempre. Un whole car significaba que toda la superficie de un vagon, de extremo a extremo, estaba cubierta con una obra. Esto requeria horas de trabajo, galones de pintura y un nivel de organizacion que iba mucho mas alla del tag rapido. Las yards (cocheras del metro) se convirtieron en los campos de batalla del arte urbano, donde los writers arriesgaban su libertad para crear obras que viajarian por toda la ciudad al amanecer.'
      },
      {
        type: 'text',
        content: 'Writers como DONDI WHITE, SEEN, LADY PINK, LEE QUINONES y FUTURA 2000 elevaron el graffiti de muros a arte reconocido internacionalmente. DONDI fue quizas el mejor estilista de toda la epoca: su manejo del color, la composicion y la tipografia era tan sofisticado que sus piezas en trenes parecian imposibles de ejecutar con aerosol. SEEN, llamado el padrino del graffiti, domino el arte del bombing sistemico: no habia un rincon del subway sin su firma. LADY PINK (Sandra Fabara) rompio las barreras de genero en una escena dominada por hombres, llegando a pintar whole cars a los 15 anos y convirtiendose en una de las figuras mas influyentes de toda la historia del writing.'
      },
      {
        type: 'quote',
        content: '"Yo no hago graffiti. Yo hago arte. El aerosol es solo mi pincel." - DONDI WHITE'
      },
      { type: 'list', content: 'Leyendas del aerosol y su contribucion:', items: [
        'TAKI 183: Popularizo el tag en NYC (1969-1971), pionero absoluto',
        'CORNBREAD: Primer writer documentado, Philadelphia 1967',
        'STAY HIGH 149: Primer character de la historia, estilo fluido unico',
        'SUPER KOOL 223: Pinto el primer whole car en 1972',
        'PHASE 2: Creador del bubble style, teorico e innovador',
        'DONDI WHITE: El mejor estilista, maestro del color y composicion',
        'SEEN: El padrino del graffiti, rey del bombing sistematico',
        'LADY PINK: Pionera femenina, whole cars a los 15 anos',
        'FUTURA 2000: Innovador abstracto, puente hacia el arte contemporaneo',
        'LEE QUINONES: Llevo el graffiti de trenes a galerias de arte'
      ]},
      { type: 'heading', content: 'Muelle: El Pionero Espanol' },
      {
        type: 'text',
        content: 'Juan Carlos Arguello, conocido como "Muelle", fue el pionero absoluto del graffiti autoctono en Espana. Comenzando en Madrid a mediados de los 80s, Muelle desarrollo un estilo completamente original e independiente de la escena neoyorquina: una firma con doble flecha y un acabado tridimensional con sombras que se convirtio en un logotipo reconocible para toda una generacion. Su obra no era una importacion de lo americano, sino una expresion genuinamente espanola nacida de la misma necesidad de visibilidad e identidad que habia motivado a TAKI 183 en Nueva York.'
      },
      {
        type: 'text',
        content: 'La firma de Muelle cubrio literalmente cientos de superficies en Madrid durante los anos 80: paredes, papeleras, bancos, estaciones de metro. La evolucion de su firma desde una simple inscripcion hasta el logoipo tridimensional con flecha caracteristica es un estudio fascinante en el desarrollo organico de un estilo personal. Muelle nunca se proclamo artista ni busco la fama: simplemente firmo, repetidamente, obsesivamente, como todos los writers del mundo. Murio en 1995 a los 34 anos, pero su firma sigue siendo el icono mas reconocible del graffiti espanol.'
      },
      {
        type: 'text',
        content: 'La escena espanola que siguio a Muelle fue rica y diversa. Ciudades como Barcelona, Valencia, Bilbao y Sevilla desarrollaron escenas locales fuertes con writers propios. Barcelona, en particular, se convirtio en una de las ciudades con mayor concentracion de arte urbano de calidad en Europa, con writers como KENOR, SIXE PAREDES y SHA desarrollando estilos que combinaban la tradicion del writing americano con influencias del arte contemporaneo europeo.'
      },
      { type: 'heading', content: 'El Graffiti en America Latina: Escenas Propias' },
      {
        type: 'text',
        content: 'El graffiti y el arte urbano tienen tambien una historia propia y rica en America Latina, con escenas que se desarrollaron a su propio ritmo y respondiendo a sus propias urgencias sociales, no como una simple copia de lo que ocurria en Nueva York o Europa. En Mexico, el graffiti llego durante la decada de 1980 y se consolido pocos anos despues como forma de expresion en barrios populares de la zona conurbada de la Ciudad de Mexico, especialmente en Ciudad Nezahualcoyotl. La relacion entre graffiti e hip hop fue alli distinta a la de Estados Unidos: en Mexico el graffiti ayudo a introducir el rap antes de que la cultura hip hop tuviera el arraigo que alcanzaria despues, y espacios como el Tianguis del Chopo, en la Ciudad de Mexico, funcionaron como puntos de encuentro tempranos para esta y otras expresiones juveniles alternativas.'
      },
      {
        type: 'text',
        content: 'En Argentina, las paredes de Buenos Aires tuvieron un uso politico desde la dictadura militar de los anos 70 y 80, cuando el espacio publico se convirtio en uno de los pocos lugares donde podian aparecer mensajes de memoria y disidencia. La escena de arte urbano contemporanea crecio con fuerza tras la crisis economica y social de 2001, y hoy Buenos Aires es reconocida, junto a Sao Paulo y Santiago de Chile, como una de las grandes capitales del arte urbano latinoamericano: es habitual ver murales de gran escala pintados con tolerancia o incluso apoyo de vecinos y gobiernos locales, un contraste notable con la persecucion sistematica que el graffiti sufrio historicamente en el subway de Nueva York.'
      },
      {
        type: 'text',
        content: 'En Colombia, Bogota desarrollo una de las escenas de graffiti y arte urbano mas reconocidas internacionalmente de la region. Un momento decisivo en la relacion entre la ciudad y el graffiti fue la muerte de Diego Felipe Becerra, un joven grafitero conocido como "Tripido", asesinado por un policia en 2011 mientras pintaba en un muro de Bogota. El caso, que incluyo un encubrimiento policial esclarecido anos despues por la justicia colombiana, genero un fuerte debate publico y contribuyo a que la ciudad ampliara su politica de muros legales y su tolerancia institucional hacia el arte urbano en los anos siguientes.'
      },
      { type: 'list', content: 'Algunas referencias de las escenas latinoamericanas:', items: [
        'Mexico: graffiti consolidado desde los anos 80 en la periferia de la Ciudad de Mexico, con el Tianguis del Chopo como punto de encuentro cultural temprano',
        'Argentina: tradicion de mensajes politicos en muros desde la dictadura militar, y una escena de arte urbano a gran escala consolidada tras la crisis de 2001',
        'Colombia: Bogota como una de las capitales del arte urbano de la region, con una politica de muros legales fortalecida tras la muerte de Diego Felipe Becerra en 2011',
        'Escenas activas tambien en Chile (Santiago, Valparaiso), Brasil (Sao Paulo, con un movimiento de pichacao y arte urbano entre los mas grandes del mundo) y Peru, cada una con identidad y trayectoria propias'
      ]},
      {
        type: 'quote',
        content: '"El graffiti es la voz de los que no tienen voz." - Futura 2000'
      },
      {
        type: 'tip',
        content: 'Para entender el graffiti en profundidad, ver Style Wars (1983) es obligatorio. Este documental captura la escena del subway de Nueva York en su momento mas intenso, con entrevistas a DONDI, SEEN, LADY PINK, PHASE 2 y docenas de writers mas. Es el documento historico mas importante de toda la cultura.'
      },
      {
        type: 'warning',
        content: 'El graffiti no autorizado es ilegal en casi todos los paises. Las multas pueden ser muy elevadas y en algunos lugares conlleva penas de prision. La historia del graffiti incluye esta dimension ilegal como parte inseparable de su narrativa, pero hoy existen alternativas legales: muros autorizados, jam sessions, comisiones de murales. El conocimiento de la historia no implica ni recomienda el writing ilegal.'
      }
    ],
    resources: [
      { type: 'documentary', title: 'Style Wars (1983)', url: 'https://www.youtube.com/watch?v=5S0ZZ4lK7eU', description: 'Documental seminal del graffiti' },
      { type: 'video', title: 'Quien fue Muelle?', url: 'https://www.youtube.com/watch?v=O3V62Ms_xj8', description: 'Historia del primer writer espanol' }
    ]
  },

  {
    id: 'graffiti-estilos',
    title: 'Progresion: Tag a Wildstyle',
    description: 'Evolucion tecnica estricta desde la firma hasta la complejidad maxima.',
    duration: '35 min',
    xpReward: 60,
    level: 'Toy',
    category: 'fundamentos',
    estimatedPracticeTime: '2 meses',
    practicalExercises: [
      {
        id: 'blackbook-100',
        type: 'writing',
        title: '100 Tags',
        instructions: 'Llena un blackbook (cuaderno) con 100 versiones de tu tag antes de tocar una lata. Varia estilos, inclinaciones y velocidades.',
        duration: '1 mes',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'El Tag (La Firma): El Alfa y el Omega' },
      { type: 'diagram', content: 'Progresión del graffiti - Del tag al wildstyle: evolución técnica', imageUrl: 'https://img.youtube.com/vi/e7t79-uAFxA/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'El tag es la unidad atomica del graffiti. Es la firma del writer: su nombre, su identidad, su presencia en el espacio urbano. Un buen tag debe cumplir tres condiciones simultaneas: ser legible (al menos para otros writers), ser rapido de ejecutar (en segundos, no minutos) y tener estilo propio e irrepetible. El dominio del handstyle es el prerequisito absoluto para cualquier otra forma de graffiti. No existe un buen writer que tenga un mal tag, porque el tag es la destilacion de todo su control y personalidad en un unico gesto fluido.'
      },
      { type: 'video_embed', content: 'How to Draw Wildstyle Graffiti - Tutorial avanzado de letras', videoId: 'e7t79-uAFxA' },
      {
        type: 'text',
        content: 'Los masters del tag son estudiados con la misma reverencia que los caligratas estudian a los grandes maestros de la escritura. COPE 2 tiene uno de los tags mas reconocibles de toda la historia de Nueva York: agresivo, angular, con una energia cinetica que parece explotar del muro. SEEN tiene una fluidez caligrafica que hace que su nombre fluya como agua. TWIST (Barry McGee) desarrollo un tag casi abstracto que se convirtio en una marca personal inconfundible. Cada uno de estos writers se paso anos perfeccionando ese gesto hasta que se volvio instintivo.'
      },
      {
        type: 'text',
        content: 'La herramienta para el tag define su caracter. Un marcador Pilot de punta gruesa da trazos anchos y saturados, ideales para un estilo bold. Un Uni Posca de punta fina permite detalles caligrAficos. El rotulador Molotow Aqua de 4mm es el favorito de muchos writers europeos para el tag de calle. Cuando el aerosol entra en juego, la tecnica cambia radicalmente: la presion, la distancia y la velocidad del movimiento determinan el grosor del trazo. Los masters del spray tag pueden escribir con tanta precision como con un marcador.'
      },
      { type: 'comparison', content: 'Progresion estilistica del graffiti', tableData: {
        header: ['Nivel', 'Estilo', 'Caracteristicas', 'Tiempo estimado de dominio'],
        rows: [
          ['1', 'Tag / Handstyle', 'Firma simple, una linea, rapida, identidad personal', '3-6 meses de practica diaria'],
          ['2', 'Throw-up', '2 colores, bubble letters o block, ejecutable en minutos', '6-12 meses tras dominar el tag'],
          ['3', 'Block Letters', 'Letras geometricas, solidas, legibles, base estructural', 'Paralelo al throw-up'],
          ['4', 'Pieza / Masterpiece', 'Multicolor, detallado, planificado, calidad sobre velocidad', '1-2 anos de practica continua'],
          ['5', 'Wildstyle', 'Letras entrelazadas, flechas, conexiones, maxima complejidad', '3-5 anos de estudio serio']
        ]
      }},
      { type: 'heading', content: 'El Throw-up: Velocidad con Caracter' },
      {
        type: 'text',
        content: 'El throw-up (o throwie) es el puente evolutivo entre el tag y la pieza completa. Letras con volumen, generalmente en dos colores (fill + outline), ejecutables en 5 a 15 minutos. El maestro absoluto del throw-up fue SEEN, que podia completar un throwie impecable en menos de tres minutos. El throw-up requiere un equilibrio delicado: suficiente planificacion para que las letras tengan proporcion y estructura, pero suficiente velocidad para minimizar el tiempo de exposicion. Es el formato favorito del bombing porque maximiza el impacto visual por minuto de ejecucion.'
      },
      {
        type: 'text',
        content: 'El bubble style, inventado por PHASE 2 a principios de los 70s, es el formato de throw-up mas clasico e influyente. PHASE 2 (Lonny Wood) fue tambien uno de los teoricos mas importantes del writing: escribio extensamente sobre la estetica y filosofia del graffiti, y su influencia intelectual fue tan importante como su influencia estilistica. El bubble style caracteriza letras redondeadas y turgentes, como globos inflados, que permiten un fill rapido y un outline limpio. Es el ABC del graffiti de letras volumetricas.'
      },
      { type: 'heading', content: 'Block Letters: La Geometria del Graffiti' },
      {
        type: 'text',
        content: 'Las block letters son el equivalente al dibujo anatomico en la pintura clasica: la base tecnica sin la cual todo lo demas se derrumba. Son letras geometricas, solidas, con peso visual claro y proporciones definidas. No tienen la fluidez organica del bubble style ni la complejidad del wildstyle, pero son la forma mas directa de comprender la estructura de las letras del alfabeto como formas geometricas tridimensionales. El proceso es simple pero exigente: trazar cada letra como si fuera un solido geometrico con frente, lateral y profundidad, con sombras coherentes y un punto de luz definido.'
      },
      { type: 'heading', content: 'La Pieza: Arte con Planificacion' },
      {
        type: 'text',
        content: 'La pieza (o masterpiece) es donde el writer tiene la oportunidad de demostrar su rango artistico completo. Multicolor, con degradados, highlights, backgrounds elaborados y frecuentemente personajes que acompanan las letras, la pieza puede llevar de una hora a un dia completo de trabajo. El proceso empieza siempre en el blackbook: bocetos en papel que planifican la composicion, la paleta de colores, la estructura de las letras y los elementos secundarios. Nunca se va al muro sin un plan.'
      },
      { type: 'heading', content: 'El Wildstyle: El Maximo de la Complejidad' },
      {
        type: 'text',
        content: 'El wildstyle es el doctorado del lettering del graffiti. Las letras se fusionan, se entrecruzan, se distorsionan y se amplian con flechas y extensiones hasta el limite de lo reconocible. Es un lenguaje visual que en su forma mas avanzada solo puede ser leido por otros writers: una forma de comunicacion codificada dentro de la comunidad. Este caracter críptico es intencional y tiene raices sociologicas claras: el wildstyle fue desarrollado por comunidades marginadas que crearon un sistema simbolico propio inaccesible para el establishment.'
      },
      {
        type: 'quote',
        content: '"El wildstyle es un lenguaje. Si no lo conoces, no puedes leerlo. Eso es exactamente el punto." - TRACY 168, considerado el inventor del wildstyle'
      },
      { type: 'warning', content: 'Domina el tag antes de intentar piezas. La base de TODO es el control de la mano y el spray. Sin fundamentos solidos, el wildstyle es caos visual sin estructura. Los mejores writers del mundo siguen practicando tags a diario.' },
      {
        type: 'exercise',
        content: 'EJERCICIO FUNDAMENTAL: Crea tu primer blackbook. Llena las primeras 20 paginas exclusivamente con tags de tu nombre en estilos diferentes: cursivo, recto, angular, redondeado. No uses aerosol hasta haber llenado al menos 5 paginas. El papel es barato. El muro es permanente.'
      },
      {
        type: 'tip',
        content: 'El nombre que eliges como writer es una decision importante. Debe ser corto (3-5 letras es ideal para tags rapidos), con una combinacion de letras interesante graficamente, y que permita variaciones estilisticas. Letras con ascendentes y descendentes (como K, B, G) dan mas posibilidades que letras completamente planas (como O, C). Pero el mejor nombre es el que sientes como tuyo.'
      }
    ],
    resources: [
      { type: 'video', title: 'How to Draw Wildstyle', url: 'https://www.youtube.com/watch?v=e7t79-uAFxA', description: 'Tutorial avanzado de letras' }
    ]
  },

  // ==================== NIVEL WRITER ====================
  {
    id: 'graffiti-herramientas',
    title: 'Herramientas Digitales (Krita/GIMP)',
    description: 'Software gratuito para bocetos y diseno.',
    duration: '40 min',
    xpReward: 65,
    level: 'Writer',
    category: 'practica',
    content: [
      { type: 'heading', content: 'Por Que Digital? El Boceto Como Laboratorio' },
      { type: 'diagram', content: 'Krita: la mejor app de dibujo digital gratuita para graffiti', imageUrl: 'https://img.youtube.com/vi/T8i94iQxyNw/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'El boceto digital no reemplaza al blackbook: lo complementa. La ventaja principal del entorno digital es la posibilidad de experimentar con colores, proporciones y composiciones de manera instantanea, sin gastar ni una sola lata de spray. Un writer puede probar veinte paletas de color diferentes para una pieza en menos tiempo del que tardaria en comprar las latas. Ademas, las capas digitales permiten separar y editar cada elemento de la composicion independientemente, algo imposible en papel.'
      },
      { type: 'video_embed', content: 'Krita: la mejor app de dibujo digital gratuita para graffiti', videoId: 'T8i94iQxyNw' },
      {
        type: 'text',
        content: 'Los grandes writers profesionales de hoy usan el boceto digital como parte integral de su proceso de trabajo, especialmente para comisiones y murales grandes. Cuando un cliente contrata un mural de 20 metros cuadrados, necesita ver una visualizacion previa antes de aprobar el trabajo. Krita o Procreate (en iPad) permiten crear esa visualizacion con una calidad suficiente para convencer a cualquier cliente. El tiempo invertido en dominar el boceto digital se recupera rapidamente en eficiencia y profesionalismo.'
      },
      { type: 'heading', content: 'Krita: El Estandar Gratuito' },
      {
        type: 'text',
        content: 'Krita es software de pintura digital profesional, completamente gratuito y open source, desarrollado especialmente para artistas digitales. A diferencia de Photoshop (que es fundamentalmente un editor de fotografias con capacidades de pintura), Krita fue disenado desde el principio como herramienta de ilustracion y pintura. Sus pinceles que simulan aerosol son notablemente buenos: capturan la textura del overspray, el borde difuminado del spray y el comportamiento de la pintura sobre diferentes superficies. La curva de aprendizaje es moderada, pero en una semana de uso diario ya se puede trabajar con fluidez.'
      },
      { type: 'list', content: 'Herramientas esenciales en Krita para graffiti:', items: [
        'Pincel de spray (Airbrush): Simula aerosol con bordes suaves y control de opacidad',
        'Pincel de tinta (Ink): Para outlines limpios y precisos, equivale al cap skinny',
        'Sistema de capas: Separa fondo, fill, outline, highlights en capas independientes',
        'Degradados (Gradients): Para planificar fades de color antes de ejecutarlos con spray',
        'Transformar (Transform): Ajustar proporciones y verificar equilibrio de la composicion',
        'Seleccion de color (Color Picker): Probar paletas completas antes de comprar latas',
        'Capas de ajuste (Adjustment Layers): Ver el resultado en blanco y negro para evaluar contraste'
      ]},
      {
        type: 'text',
        content: 'La configuracion mas util en Krita para simular el comportamiento del aerosol es combinar el pincel de spray con una tableta grafica. Wacom ofrece tabletas de entrada desde precios accesibles que cambian completamente la experiencia del boceto digital: la presion del lapiz controla la opacidad, igual que la presion del dedo en la valvula del spray controla el caudal. Para writers que no quieren invertir en una tableta, el raton funciona, pero la sensibilidad es menor.'
      },
      { type: 'heading', content: 'GIMP para Edicion y Portfolio' },
      {
        type: 'text',
        content: 'GIMP (GNU Image Manipulation Program) es el editor de imagenes gratuito mas completo disponible. Para writers, su uso principal no es el boceto (para eso Krita es mejor) sino la edicion de fotografias de piezas terminadas. Tomar una buena foto de tu trabajo en un muro y luego editarla en GIMP para corregir la perspectiva, ajustar la iluminacion y eliminar elementos distractores del fondo convierte una foto de movil en una imagen de portfolio profesional. Esta habilidad es tan importante como pintar bien: nadie puede ver tu trabajo si no sabes documentarlo correctamente.'
      },
      { type: 'list', content: 'Usos de GIMP para writers:', items: [
        'Corregir perspectiva de fotos de piezas en muro (Distort > Perspective)',
        'Ajustar brillo y contraste para mostrar los colores reales de la pieza',
        'Crear mockups: colocar digitalmente una pieza sobre un muro real antes de pintar',
        'Preparar imagenes para portfolio web con el tamano y formato correctos',
        'Crear backgrounds para presentaciones de propuestas a clientes',
        'Editar piezas en proceso para ver como quedaria si se cambia un color'
      ]},
      {
        type: 'tip',
        content: 'Para el boceto en tablet o movil, Procreate (iOS, de pago) y Adobe Fresco (gratis con limite) son alternativas excelentes a Krita. Muchos writers profesionales hacen sus bocetos finales en Procreate porque la interfaz tactil es mas intuitiva y natural. Sin embargo, para computadora con Windows o Linux, Krita sigue siendo el estandar gratuito sin competencia.'
      },
      {
        type: 'exercise',
        content: 'EJERCICIO: Descarga Krita y crea un boceto digital de tu nombre en estilo bubble letters. Usa capas separadas para el fondo (un color solido), el fill de las letras (otro color) y el outline (negro). Experimenta con al menos 3 combinaciones de colores diferentes usando la misma estructura de letras. Exporta las tres versiones y evalua cual tiene mejor contraste y legibilidad a distancia.'
      },
      {
        type: 'warning',
        content: 'El boceto digital es una herramienta, no un fin en si mismo. Hay writers excelentes que nunca usan boceto digital y writers mediocres que hacen bocetos digitales perfectos. La habilidad central del graffiti es el control del spray en el muro, no el dominio del software. Usa las herramientas digitales para potenciar tu practica fisica, no para sustituirla.'
      }
    ],
    resources: [
      { type: 'video', title: 'Graffiti Design in Krita - Digital Tools Tutorial', url: 'https://www.youtube.com/watch?v=T8i94iQxyNw', description: 'Tutorial de herramientas digitales para diseñar graffiti con Krita y GIMP' },
      { type: 'tool', title: 'Krita', url: 'https://krita.org/', description: 'Software de pintura digital gratuito' },
      { type: 'tool', title: 'GIMP', url: 'https://www.gimp.org/', description: 'Editor de imagenes gratuito' }
    ]
  },

  {
    id: 'graffiti-tag-avanzado',
    title: 'Handstyle Avanzado',
    description: 'Desarrollar una firma distintiva y reconocible.',
    duration: '35 min',
    xpReward: 70,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['graffiti-estilos'],
    content: [
      { type: 'heading', content: 'El Handstyle Personal: Tu ADN Visual' },
      { type: 'diagram', content: 'Handstyle avanzado - Anatomía de un tag: flow, peso y terminaciones', imageUrl: 'https://img.youtube.com/vi/zTD2RZz6mlo/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'El handstyle es el ADN visual del writer. Cuando COPE 2 firma en un muro, nadie necesita leer el nombre para saber que es de COPE 2: la energia agresiva, los angulos afilados y el grosor variable del trazo son inconfundibles. Cuando SEEN deja su tag, la fluidez caligrafica y las terminaciones particulares lo identifican de inmediato. Desarrollar ese nivel de identidad visual requiere miles de horas de practica, pero el camino empieza desde la primera firma. Cada tag es una oportunidad de refinar, experimentar y profundizar en el lenguaje visual personal.'
      },
      { type: 'video_embed', content: 'Graffiti Handstyle Tutorial - Desarrolla tu firma personal', videoId: 'zTD2RZz6mlo' },
      {
        type: 'text',
        content: 'La anatomia de un buen handstyle incluye varios elementos tecnicos que vale la pena estudiar separadamente antes de integrarlos. El flow es la fluidez del trazo: la capacidad de ejecutar la firma completa con el minimo numero de levantamientos de la herramienta, creando una linea continua y ritmica. El peso es la variacion entre trazos gruesos y finos que da dinamismo y jerarquia visual. Las terminaciones (los finales de cada letra o del trazo general) son frecuentemente el elemento mas distintivo: una corona, una flecha, un loop especifico, son los "sellos" que distinguen un handstyle de otro.'
      },
      {
        type: 'text',
        content: 'El proceso de desarrollo de un handstyle propio es largo y requiere paciencia. La mayoria de los writers pasan por una fase inicial de "jacking" (copiar el estilo de writers que admiran) antes de desarrollar su propio lenguaje. Esto no es trampa: es el equivalente a como un musico aprende tocando covers antes de componer canciones propias, o como un pintor clasico aprende copiando a los maestros. Lo importante es que en algun momento la copia cede paso a la sintesis y la innovacion personal.'
      },
      { type: 'list', content: 'Elementos tecnicos de un buen handstyle:', items: [
        'Flow continuo: Minimos levantamientos de la herramienta, trazo fluido',
        'Ritmo: Variacion organica entre trazos gruesos y finos',
        'Proporciones equilibradas: Letras con altura y anchura consistentes',
        'Elementos distintivos: Coronas, estrellas, flechas, loops propios',
        'Velocidad de ejecucion: Ejecutable en menos de 5 segundos',
        'Consistencia: Reproducible de manera similar cada vez',
        'Legibilidad selectiva: Claro para writers, con el nivel de codigo deseado para otros'
      ]},
      { type: 'heading', content: 'Estilos de Handstyle: Un Mapa del Territorio' },
      {
        type: 'text',
        content: 'El universo del handstyle es mas amplio de lo que parece. El script style, influenciado por la caligrafia y la escritura cursiva, produce tags fluidos y elegantes con una calidad casi tipografica. QUIK (lin Felton) es el maestro absoluto del script style: su combinacion de la estetica de la caligrafia clasica con el dinamismo del writing urbano es unica en toda la historia del graffiti. El style punk o aggressive es el opuesto: angular, agresivo, con trazos que parecen cortes, ideal para una estetica mas confrontacional.'
      },
      { type: 'list', content: 'Variaciones de handstyle:', items: [
        'Script / Cursivo: Influencia caligrafica, fluido, letras unidas, elegante',
        'Print / Separado: Letras independientes, muy legible, solido',
        'Calligraphy: Maxima influencia caligrafica, variacion extrema de grosor',
        'Punk / Aggressive: Angular, agresivo, trazos como cortes',
        'Sleek / Minimal: Minimalista, limpio, cada trazo tiene proposito especifico',
        'Old English / Blackletter: Influencia gotica medieval, very formal',
        'Bubble / Fat: Letras gordas, redondeadas, muy legibles, version handstyle del bubble style'
      ]},
      {
        type: 'quote',
        content: '"Tu tag es tu carnet de identidad en el writing. Si tu tag es bueno, la gente sabe que eres real antes de ver tu primera pieza." - QUIK (Lin Felton)'
      },
      {
        type: 'tip',
        content: 'Estudia la caligrafia occidental clasica: copperplate, spencerian, italic. Los mejores handstyles del mundo tienen raices en tradiciones caligraficas formales. No necesitas dominar la caligrafia, pero entender sus principios (variacion de grosor, ritmo, proporcion) mejora cualquier handstyle radicalmente.'
      },
      {
        type: 'exercise',
        content: 'EJERCICIO: Desarrolla 5 versiones completamente diferentes de tu tag, cada una representando un estilo distinto (script, print, aggressive, minimal, bubble). Practica cada una 50 veces hasta que puedas ejecutarla fluidamente. Luego elige la que sientes mas autentica como punto de partida para tu identidad visual permanente.'
      },
      {
        type: 'exercise',
        content: 'EJERCICIO CRONOMETRADO: Cronometrate ejecutando tu tag. El objetivo es poder reproducirlo consistentemente en menos de 3 segundos con marcador, y en menos de 5 segundos con aerosol. Si tardas mas, necesitas mas practica de fluidez: repite el movimiento en el aire sin tocar papel hasta que sea completamente automatico.'
      }
    ],
    resources: [
      { type: 'video', title: 'Handstyle Tutorial', url: 'https://www.graffiti-empire.com/graffiti-tags-and-handstyles/', description: 'Como desarrollar tu firma' },
      { type: 'video', title: 'Graffiti Handstyle Tutorial - Develop Your Personal Tag', url: 'https://www.youtube.com/watch?v=zTD2RZz6mlo', description: 'Cómo desarrollar un handstyle personal: flow, peso de trazo y elementos distintivos' }
    ]
  },

  // ==================== NIVEL WRITER (continuacion) ====================
  {
    id: 'graffiti-throwups',
    title: 'Throw-ups y Block Letters',
    description: 'Letras con volumen, rapidas y efectivas.',
    duration: '40 min',
    xpReward: 75,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['graffiti-tag-avanzado'],
    content: [
      { type: 'heading', content: 'El Throw-up: La Eficiencia del Bombing' },
      { type: 'diagram', content: 'Domina las letras Throw Up de Graffiti: guía paso a paso', imageUrl: 'https://img.youtube.com/vi/eQRjxl7qhog/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'El throw-up es el formato mas eficiente del graffiti desde la perspectiva del bombing: maximiza el impacto visual por unidad de tiempo. Un throw-up bien ejecutado con bubble letters o block letters toma entre 5 y 15 minutos, pero ocupa mucho mas espacio visual que un tag y demuestra un nivel de habilidad superior. La velocidad no es un defecto sino una virtud en este formato: los masters del throw-up como IN, KAWS (antes de su carrera en arte fine), y COPE 2 desarrollaron sistemas casi industriales para cubrir la mayor cantidad de superficie en el menor tiempo posible.'
      },
      { type: 'video_embed', content: 'Domina las letras Throw Up de Graffiti: guía paso a paso', videoId: 'eQRjxl7qhog' },
      {
        type: 'text',
        content: 'La estructura clasica del throw-up es simple pero exige precision. Primero se traza un outline rapido de las letras, generalmente con un cap fat de movimientos rapidos y seguros. Luego se llena el interior con el color principal (el fill), moviendo la lata de manera uniforme para cubrir sin goteos. El outline final, mas definido y limpio, se aplica encima para definir los bordes. Este proceso de tres pasos (outline rapido, fill, outline final) puede parecer simple pero requiere meses de practica para ejecutarlo con fluidez real: cualquier titubeo o trazo extra se nota inmediatamente en el resultado final.'
      },
      {
        type: 'text',
        content: 'El throw-up tiene una historia gloriosa en el graffiti de trenes de Nueva York. Durante la era dorada de los 70s y 80s, los masters del bombing llenaban vagones enteros con throws en una sola noche. IN, un writer que opero en Nueva York durante los 80s, se convirtio en leyenda por la cantidad absolutamente descomunal de throws que dejo en el sistema del subway: se estimaba que habia mas de 10.000 de sus throws en los trenes. Esta cantidad solo era posible con un nivel de automatizacion del gesto que va mas alla de la habilidad: es casi un estado meditativo de ejecucion.'
      },
      { type: 'list', content: 'Protocolo de ejecucion de un throw-up clasico:', items: [
        '1. Outline rapido: Cap fat, trazos seguros y fluidos, sin correccion',
        '2. Fill interno: Cap fat, movimiento uniforme, cubrir toda la superficie evitando goteos',
        '3. Outline final: Cap mas fino, definir y limpiar los bordes',
        '4. Opcional: Sombra simple (un tercer color oscuro al lado derecho e inferior)',
        '5. Opcional: Highlight (blanco en la parte superior izquierda para dar volumen)'
      ]},
      { type: 'heading', content: 'Block Letters: La Geometria como Fundamento' },
      {
        type: 'text',
        content: 'Las block letters son la forma mas directa de entender la construccion geometrica de las letras. A diferencia del bubble style (organico, redondeado) o el wildstyle (complejo, entrelazado), las block letters son geometria pura: prismas rectangulares con frente, lateral y techo. Esta geometria aparente simplicidad las hace el mejor terreno de entrenamiento para la perspectiva y el volumen tridimensional. MODE 2, el legendario writer britanico-mauriciano afincado en Paris y considerado uno de los mejores artistas del mundo, comenzo construyendo block letters perfectas antes de desarrollar su estilo figurativo y de letras unico.'
      },
      {
        type: 'text',
        content: 'La diferencia entre unas block letters mediocres y unas excelentes esta en los detalles: el grosor consistente de las barras, la uniformidad de las esquinas, la coherencia del punto de luz (todas las sombras deben venir del mismo lado), y la precision de las terminaciones. Muchos writers subestiman las block letters porque parecen simples, pero ejecutarlas con la calidad de los masters revela la profundidad tecnica que encierran. Antes de intentar cualquier wildstyle, practica block letters hasta que cada letra sea geometricamente perfecta.'
      },
      { type: 'comparison', content: 'Throw-up vs Pieza: Cuando usar cada formato', tableData: {
        header: ['Aspecto', 'Throw-up', 'Pieza (Masterpiece)'],
        rows: [
          ['Tiempo de ejecucion', '5-15 minutos', '1-8 horas'],
          ['Numero de colores', '2-3 colores', '5 o mas colores'],
          ['Nivel de detalle', 'Minimo, impacto directo', 'Alto, multiples capas y efectos'],
          ['Proposito principal', 'Bombing, visibilidad, cantidad', 'Calidad artistica, reputacion'],
          ['Planificacion previa', 'Minima o nula', 'Boceto detallado obligatorio'],
          ['Latas necesarias', '2-4 latas', '10-30+ latas segun tamano'],
          ['Precision requerida', 'Media, se permite cierta imperfeccion', 'Alta, cada error es visible']
        ]
      }},
      {
        type: 'tip',
        content: 'La regla de oro del throw-up: nunca levantes la lata a mitad de una curva. El trazo de un bubble throw debe ser continuo desde el inicio hasta el final de cada letra. Si necesitas parar, para en un punto de inflexion (donde la curva cambia de direccion) y nunca en mitad de una curva. Los "parches" son inmediatamente visibles y destrozan la limpieza del resultado.'
      },
      {
        type: 'exercise',
        content: 'EJERCICIO CRONOMETRADO: Practica throw-ups en papel con rotuladores de punta gruesa. Objetivo: completar tu nombre en bubble letters (outline + fill + outline final) en menos de 10 minutos. Registra tus tiempos y evalua la calidad: rapidez y limpieza deben mejorar juntas, no a expensas la una de la otra. Cuando alcances 10 minutos con calidad, reduce el objetivo a 7 minutos.'
      },
      {
        type: 'warning',
        content: 'El throw-up en superficies sin permiso es un delito. Esta leccion describe la tecnica por su valor artistico y cultural dentro de la historia del graffiti. La practica debe hacerse siempre en superficies propias, con permiso del propietario, o en muros legales habilitados para ello.'
      }
    ],
    resources: [
      { type: 'video', title: 'Throw-up Tutorial', url: 'https://graffitibible.com/how-to-do-throw-ups/', description: 'Tecnica rapida' },
      { type: 'video', title: 'Graffiti Throw-up Tutorial - Bubble Letters and Block Letters', url: 'https://www.youtube.com/watch?v=eQRjxl7qhog', description: 'Técnica de throw-up: protocolo de 3 pasos para ejecutar bubble letters y block letters eficientemente' }
    ]
  },

  {
    id: 'graffiti-characters',
    title: 'Creacion de Characters',
    description: 'Personajes que complementan las letras.',
    duration: '45 min',
    xpReward: 80,
    level: 'Writer',
    category: 'tecnica',
    content: [
      { type: 'heading', content: 'El Character: La Figura Que Da Vida a la Pieza' },
      { type: 'diagram', content: 'Crea tu propio personaje tipo graffiti con formas geométricas', imageUrl: 'https://img.youtube.com/vi/zq5yRrVRXjY/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'Los characters (personajes) son el elemento figurativo del graffiti: rostros, cuerpos, criaturas y figuras de todo tipo que acompanan o interactuan con las letras. La tradicion del character en el graffiti es tan antigua como el arte mismo: STAY HIGH 149 anadio su famosa figura de palo en 1971, y desde entonces los characters han evolucionado hasta alcanzar niveles de complejidad y expresividad equiparables a la mejor ilustracion comercial. Mode 2 es quizas el mejor ejemplo contemporaneo: sus figures femeninas tienen una gracia y una expresividad que trasciende completamente el contexto urbano.'
      },
      { type: 'video_embed', content: 'Crea tu propio personaje tipo graffiti con formas geométricas', videoId: 'zq5yRrVRXjY' },
      {
        type: 'text',
        content: 'La historia del character en el graffiti neoyorquino tiene una raiz directa en los comics: writers como DONDI, LEE QUINONES y FUTURA 2000 crecieron leyendo Marvel y DC, y sus primeros characters son directamente derivados de los superheroes y villanos de los comics americanos. Esta influencia del comic da al character de graffiti varias caracteristicas distintivas: lineas de contorno claras y gruesas, expresiones exageradas, anatomia estilizada y una palette de colores vibrante y contrastada. Con el tiempo, cada writer ha filtrado estas influencias a traves de su propia personalidad para crear vocabularios visuales unicos.'
      },
      {
        type: 'text',
        content: 'KAWS (Brian Donnelly), hoy uno de los artistas visuales mas cotizados del mundo, comenzo como writer en el subway de Nueva York en los 90s. Su character iconic, la calavera con X en los ojos, fue primero un elemento de sus piezas de graffiti antes de convertirse en una marca global. La historia de KAWS ilustra perfectamente como el character puede ser el elemento mas memorable y duradero de la obra de un writer: mucha gente que no conoce el graffiti reconoce el personaje de KAWS inmediatamente. Crear un character propio, consistente y reconocible es uno de los objetivos mas importantes de cualquier writer serio.'
      },
      { type: 'list', content: 'Estilos y tipos de character:', items: [
        'Cartoon clasico: Influencia de Disney, Looney Tunes, Mad Magazine. Exagerado, expresivo',
        'Comic book / Superheroico: Anatomia musculosa, poses dinamicas, perspectivas dramaticas',
        'Anime / Manga: Ojos grandes, expresiones amplias, influencia japonesa',
        'Realista: Retratos, figuras humanas con proporciones reales, tecnica de ilustracion',
        'Abstracto / Surrealista: Formas organicas, referencia a Dali o Miro, logica propia',
        'Mascota / Logo: Personaje recurrente que se convierte en la firma visual del writer',
        'Iconico / Minimalista: Pocos trazos, maxima expresividad, alta memorabilidad'
      ]},
      { type: 'heading', content: 'Integracion del Character con las Letras' },
      {
        type: 'text',
        content: 'La integracion del character con las letras es uno de los desafios compositivos mas dificiles del graffiti. Un character mal integrado compite con las letras por la atencion del espectador en lugar de complementarlas. La regla general es que en una pieza de graffiti las LETRAS son siempre el elemento principal: el character es el elemento secundario que da contexto, personalidad y narrativa. La composicion debe dirigir primero la mirada a las letras y luego al character, no al reves.'
      },
      {
        type: 'text',
        content: 'Los grandes writers que son tambien grandes characteristas han desarrollado estrategias especificas para esta integracion. MODE 2 posiciona sus figuras de manera que sus gestos y miradas siempre apuntan hacia las letras, creando un flujo visual que conecta ambos elementos. SEEN usa el character para "enmarcar" las letras, situandolo en un lado y proyectando el cuerpo o los brazos alrededor de la pieza como si la abrazara. DELTA (americano) integra los personajes directamente DENTRO de las letras, haciendo que los cuerpos formen parte de la estructura tipografica misma.'
      },
      {
        type: 'quote',
        content: '"El character tiene que hablar con las letras. Si pones un personaje mirando para otro lado, la pieza entera pierde coherencia." - MODE 2'
      },
      { type: 'list', content: 'Principios de composicion para integrar characters:', items: [
        'El character siempre mira hacia o apunta a las letras',
        'El tamano del character no debe superar el de las letras salvo en piezas especificas',
        'Los colores del character deben complementar, no competir con la paleta de las letras',
        'El estilo del character debe ser coherente con el estilo de las letras (no cartoon + wildstyle serio)',
        'El character puede interactuar fisicamente con las letras: apoyarse, salir de ellas, agarrarlas',
        'El espacio negativo entre character y letras debe ser intencional y equilibrado'
      ]},
      {
        type: 'tip',
        content: 'Empieza con una sola expresion facial que domines perfectamente antes de intentar poses completas del cuerpo. La cara es lo mas expresivo de cualquier character y lo que la gente recuerda. KAWS construyo su marca global sobre una expresion facial muy simple pero completamente distintiva. Una cara fuerte es mejor que un cuerpo complicado y torpe.'
      },
      {
        type: 'exercise',
        content: 'EJERCICIO: Disena un character que sea tu "mascota" personal como writer. Debe tener: una expresion facial reconocible, una pose que sea tu "firma" visual, y poder dibujarse en menos de 2 minutos de manera consistente. Dibujalo 50 veces en tu blackbook desde diferentes angulos y en diferentes tamanos hasta que puedas reproducirlo de memoria.'
      },
      {
        type: 'exercise',
        content: 'EJERCICIO DE INTEGRACION: Dibuja una pieza completa en papel (letras + character). La regla: el character debe interactuar fisicamente con al menos una letra. Puede estar apoyado en ella, saliendo de ella, sosteniendola, o siendo sostenido por ella. Evalua si la composicion tiene un flujo visual coherente o si los dos elementos se anulan entre si.'
      }
    ],
    resources: [
      { type: 'video', title: 'Character Design', url: 'https://www.bombingscience.com/graffiti-tutorial-video-graff-characters/', description: 'Como crear personajes' },
      { type: 'video', title: 'Graffiti Character Design Tutorial - Create Your Visual Mascot', url: 'https://www.youtube.com/watch?v=zq5yRrVRXjY', description: 'Cómo diseñar characters de graffiti: estilos, integración con letras y consistencia visual' }
    ]
  },

  {
    id: 'graffiti-perspectiva',
    title: 'Perspectiva y Trampantojo',
    description: 'Geometria descriptiva aplicada al arte urbano.',
    duration: '50 min',
    xpReward: 85,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['graffiti-throwups'],
    content: [
      { type: 'heading', content: 'Perspectiva Conica: La Matematica de la Ilusion' },
      { type: 'diagram', content: 'Perspectiva cónica en graffiti - Puntos de fuga y volumen tridimensional', imageUrl: 'https://img.youtube.com/vi/NcVEvKbh0rU/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'El graffiti tridimensional no es un truco visual: es geometria proyectiva aplicada a la tipografia. La perspectiva conica, desarrollada por los arquitectos del Renacimiento italiano (Brunelleschi, Alberti) y codificada por Durero en el siglo XVI, sigue siendo el sistema exacto que usan los writers para dar volumen a sus letras. La idea central es simple: todas las lineas paralelas en el espacio tridimensional convergen hacia un punto de fuga en el horizonte. Entender esto en teoria toma minutos; aplicarlo con precision en el graffiti toma meses de practica.'
      },
      { type: 'video_embed', content: 'Advanced Graffiti 3D - Tutorial de perspectiva y trampantojo', videoId: 'NcVEvKbh0rU' },
      {
        type: 'text',
        content: 'Para el graffiti, la perspectiva de dos puntos de fuga es el sistema mas util y versatil. Con dos puntos de fuga en la linea del horizonte, las letras adquieren un caracter monumental y arquitectonico que las block letters planas no pueden alcanzar. Los shadows o sombras en perspectiva, que se proyectan desde cada letra hacia el mismo punto del suelo, completan la ilusion de volumen y peso real. Este efecto, cuando esta bien ejecutado, hace que las letras parezcan bloques de cemento gigantes flotando sobre el muro.'
      },
      {
        type: 'text',
        content: 'LOOMIT, el writer aleman considerado uno de los tecnicamente mas perfectos del mundo, basa gran parte de su trabajo en una perspectiva absolutamente rigurosa. Sus piezas tienen una precision geometrica que recuerda al dibujo tecnico arquitectonico: cada plano de cada letra esta en el angulo exacto que le corresponde segun el punto de fuga establecido. Esto no es casualidad: LOOMIT paso anos estudiando dibujo tecnico antes de aplicarlo sistematicamente a su graffiti, y el resultado es inmediatamente reconocible por su coherencia volumetrica.'
      },
      { type: 'list', content: 'Tipos de perspectiva aplicada al graffiti:', items: [
        '1 punto de fuga: Profundidad lineal simple, letras con frente plano y profundidad lateral. Ideal para principiantes.',
        '2 puntos de fuga: Letras con dos planos visibles en angulo, aspecto de cubo arquitectonico. El estandar del graffiti 3D.',
        '3 puntos de fuga: Vista extrema desde arriba o abajo, dramatica y dinamica. Para efectos especiales.',
        'Perspectiva forzada: Los puntos de fuga estan artificialmente cerca, creando distorsion extrema.',
        'Pseudo-perspectiva: Sugerir profundidad sin convergencia estricta para preservar legibilidad.'
      ]},
      { type: 'heading', content: 'Trampantojo y Perspectiva Forzada' },
      {
        type: 'text',
        content: 'El trampantojo (trompe l\'oeil) lleva la ilusion optica mas alla de la perspectiva convencional. En murales de graffiti avanzados, el trampantojo puede hacer que la pared parezca tener un agujero por donde emerge el texto, que las letras se doblen en esquinas inexistentes, o que el muro entero sea una ventana hacia un espacio imaginario. Esta tecnica requiere un profundo entendimiento del comportamiento de la luz, la sombra y el color en el espacio tridimensional real del muro donde se pinta.'
      },
      {
        type: 'text',
        content: 'La perspectiva forzada es diferente del trampantojo: en lugar de crear una ilusion perfecta, juega deliberadamente con la distorsion para generar un efecto dramatico o energetico. Muchas piezas de wildstyle avanzado usan perspectiva forzada para dar la sensacion de que las letras se acercan a gran velocidad hacia el espectador, como si estuvieran en movimiento. DELTA y MEAR ONE son maestros de este efecto: sus piezas tienen una energia cinetica que proviene directamente de la manipulacion consciente de la perspectiva.'
      },
      { type: 'heading', content: 'Teoria del Color Aplicada al Graffiti' },
      {
        type: 'text',
        content: 'La teoria del color en el graffiti tiene reglas especificas derivadas de la fisica optica y la psicologia visual. Los colores complementarios (opuestos en el circulo cromatico) crean el maximo contraste visual: azul y naranja, rojo y verde, violeta y amarillo. Este contraste es lo que hace que una pieza "salte" del muro aunque este a cien metros de distancia. Las sombras de un color no deben ser simplemente ese color mezclado con negro (lo que da un resultado sucio y muerto), sino el color mezclado con su complementario oscuro: la sombra del azul es azul + naranja oscuro, creando un gris azulado vibrante.'
      },
      { type: 'list', content: 'Principios esenciales de color en graffiti:', items: [
        'Colores complementarios para sombras: Nunca negro puro, siempre complementario oscuro',
        'Temperatura de color para profundidad: Colores calidos adelantan, frios retroceden',
        'Contraste de valor para legibilidad: El fill y el outline deben ser muy diferentes en valor',
        'Degradados o fades: Transicion suave entre dos tonos del mismo color (fade) o colores adyacentes',
        'Highlights blancos o muy claros: Siempre en el mismo lado (fuente de luz consistente)',
        'Forcefield de color: Borde de color muy saturado alrededor de toda la pieza para separarla del fondo'
      ]},
      {
        type: 'tip',
        content: 'Para practicar perspectiva sin gastar latas, usa papel cuadriculado. La cuadricula hace visible cualquier inconsistencia en los angulos de perspectiva. Dibuja la linea del horizonte, marca los puntos de fuga, y traza las letras siguiendo rigidamente las guias. Cuando puedas hacerlo consistentemente en papel cuadriculado, hazlo en papel liso, y luego en el muro.'
      },
      {
        type: 'exercise',
        content: 'EJERCICIO: Dibuja tu nombre en perspectiva de 2 puntos de fuga. Las lineas de construccion deben ser visibles con lapiz antes de trazar el definitivo con rotulador. Asegurate de que los puntos de fuga estan fuera de los limites del papel (en hojas extras pegadas) para que la convergencia sea suave y no exagerada.'
      },
      {
        type: 'exercise',
        content: 'EJERCICIO DE COLOR: Elige una pieza que hayas hecho en blanco y negro. Fotocópiala 4 veces. En cada copia, aplica una paleta diferente usando lapices de colores. Paleta 1: solo colores calidos (rojo, naranja, amarillo). Paleta 2: solo frios (azul, violeta, verde). Paleta 3: complementarios puros. Paleta 4: analogos (colores adyacentes). Compara el impacto visual de cada paleta.'
      }
    ],
    resources: [
      { type: 'video', title: 'Advanced Graffiti 3D', url: 'https://www.youtube.com/watch?v=NcVEvKbh0rU', description: 'Tutorial de perspectiva' },
      { type: 'video', title: 'Pseudo Perspective', url: 'https://www.youtube.com/watch?v=91AQQ_qzNLQ', description: 'Tecnica avanzada' }
    ]
  },

  // ==================== NIVEL KING ====================
  {
    id: 'graffiti-legal',
    title: 'Muros Legales y Etiqueta',
    description: 'Gestion de espacios legales y normas de la comunidad.',
    duration: '30 min',
    xpReward: 65,
    level: 'King',
    category: 'practica',
    content: [
      { type: 'heading', content: 'El Espacio Legal: De la Represion a la Oportunidad' },
      { type: 'diagram', content: 'Graffiti y educación: el arte urbano como herramienta social', imageUrl: 'https://img.youtube.com/vi/mLlefAkLezo/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'La historia de los muros legales es la historia de la negociacion entre el graffiti y las instituciones. En los anos 80, cuando el graffiti comenzo a expandirse mas alla de Nueva York hacia ciudades europeas, algunas instituciones tuvieron la vision de ofrecer espacios autorizados como valvula de presion. En Alemania, que rapidamente se convirtio en uno de los paises con escenas de graffiti mas activas del mundo, ayuntamientos como el de Hamburgo comenzaron a designar muros legales ya en los anos 90. Esta politica tuvo un efecto inesperado pero logico: los muros legales no redujeron el writing ilegal, pero si crearon un ecosistema paralelo de practica legal que elevo el nivel tecnico de toda la escena.'
      },
      { type: 'video_embed', content: 'Graffiti y educación: el arte urbano como herramienta social', videoId: 'mLlefAkLezo' },
      {
        type: 'text',
        content: 'En Espana, ciudades como Vitoria-Gasteiz y Zaragoza han sido pioneras en la integracion del arte urbano en la gestion cultural publica, con programas que ofrecen muros y presupuestos para writers y muralistas. El festival de arte urbano Vitoria-Gasteiz se ha convertido en uno de los mas importantes de Europa. Madrid, Barcelona y Valencia tienen zonas con muros legales establecidos por acuerdo tacito de la comunidad o por acuerdos formales con propietarios. Encontrar y conocer estos espacios en tu ciudad es el primer paso para construir una reputacion solida en la escena local.'
      },
      {
        type: 'text',
        content: 'La diferencia entre un muro ilegal, un muro semi-legal y un muro legal es importante de entender. El muro ilegal es cualquier superficie sin permiso del propietario. El muro semi-legal (o grey area) es una superficie donde el propietario tolera el graffiti sin haberlo autorizado formalmente. El muro legal es una superficie donde el propietario ha dado permiso expreso o donde las autoridades han designado el espacio para graffiti. En los muros legales, la comunidad writer gestiona el espacio segun sus propias normas no escritas, que son tan complejas y rigidas como cualquier normativa formal.'
      },
      { type: 'heading', content: 'Etiqueta: Las Normas No Escritas' },
      {
        type: 'text',
        content: 'La etiqueta del graffiti es un sistema de normas no escrito pero universalmente conocido dentro de la comunidad. Violar estas normas tiene consecuencias sociales graves: exclusion de la escena, "going over" de tu trabajo (que otros lo tapen), o en casos extremos, conflictos directos. Las normas existen porque los writers han aprendido, tras decadas de experiencia, que son necesarias para que la practica colectiva del arte urbano sea posible. Un espacio sin normas se convierte rapidamente en caos: todos tapan a todos, el nivel baja, y la comunidad se desintegra.'
      },
      { type: 'list', content: 'Reglas no escritas en muros de rotacion:', items: [
        'Respeta las piezas recientes de mayor calidad: Si una pieza es mejor que la tuya, NO la tapes',
        'No pises trabajo de menos de 2 semanas salvo que tengas permiso del autor o sea un muro de rotacion declarado',
        'Si tapas una pieza, la tuya debe ser NOTABLEMENTE mejor. Esta es la norma de oro',
        'Comunica con la escena local antes de pintar en un muro con trabajo reciente',
        'Limpia tu basura al terminar: latas vacias, caps usados, plasticos de proteccion',
        'No invades el espacio de otros writers sin acuerdo previo en colaboraciones',
        'Si un writer mayor te pide que no pintes en un espacio, escucha y pregunta la razon',
        'Las colaboraciones requieren consenso previo en estilo, colores y composicion'
      ]},
      {
        type: 'text',
        content: 'Encontrar muros legales en tu ciudad requiere investigacion y contacto con la escena local. Las aplicaciones como Legal Walls (disponible en web y movil) tienen una base de datos global de muros legales georreferenciados que crecen continuamente con las aportaciones de la comunidad. Los grupos locales de writers en redes sociales y plataformas como Instagram son otro recurso invaluable: la escena graffiti es sorprendentemente abierta con los recien llegados que muestran respeto y ganas de aprender.'
      },
      { type: 'list', content: 'Como encontrar muros legales:', items: [
        'Legal Walls (legal-walls.net): Base de datos global de muros con geolocalizacion',
        'Grupos de Instagram y Facebook de la escena local de tu ciudad',
        'Asociaciones culturales de arte urbano en tu municipio',
        'Programas de arte urbano de gobiernos municipales, estatales/departamentales o regionales (la division administrativa cambia segun el pais)',
        'Negocios que quieren un mural: muchos propietarios de locales buscan writers',
        'Polideportivos, centros culturales, colegios: frecuentemente tienen proyectos de arte'
      ]},
      {
        type: 'quote',
        content: '"Pintar legal no es venderse. Es sobrevivir. Y los que sobreviven son los que pueden seguir pintando a los 50 anos." - SEEN, en una entrevista de 2018'
      },
      {
        type: 'tip',
        content: 'El paso de ilegal a legal no es una traicion: es una evolucion. Los pioneros del graffiti que siguen activos hoy (SEEN, LADY PINK, FUTURA 2000) lo hacen principalmente en el espacio legal y comisionado. LEE QUINONES, que pinto algunos de los whole cars mas celebrados de la historia, lleva decadas trabajando como muralista reconocido. La habilidad no desaparece cuando se aplica en contextos legales: al contrario, al tener mas tiempo y tranquilidad, el nivel artistico tipicamente sube.'
      },
      {
        type: 'warning',
        content: 'Las consecuencias legales del graffiti no autorizado son serias, aunque varian mucho segun el pais. Como ejemplo, en Espana el articulo 263 del Codigo Penal tipifica los danos al patrimonio, con multas que pueden alcanzar decenas de miles de euros y en casos graves penas de prision, ademas de la obligacion de pagar la limpieza o restauracion de la superficie danada. Pero esto es solo un ejemplo del marco espanol: cada pais de America Latina (y a veces cada ciudad) tiene su propia legislacion, que puede ir desde sanciones administrativas o multas leves hasta procesos penales. El riesgo no es hipotetico en ningun lugar: antes de pintar sin permiso, infórmate sobre la legislacion especifica de tu pais y tu ciudad, no asumas que las reglas de otro lugar aplican donde vives.'
      }
    ],
    resources: [
      { type: 'video', title: 'Legal Graffiti: How to Find Legal Walls and Etiquette', url: 'https://www.youtube.com/watch?v=mLlefAkLezo', description: 'Cómo encontrar paredes legales y respetar la etiqueta del graffiti' },
      { type: 'tool', title: 'Legal Walls', url: 'https://www.legal-walls.net/', description: 'Base de datos de muros legales' }
    ]
  },

  {
    id: 'graffiti-wildstyle',
    title: 'Wildstyle Maestro',
    description: 'Dominio del estilo mas complejo y codificado.',
    duration: '55 min',
    xpReward: 100,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['graffiti-perspectiva'],
    content: [
      { type: 'heading', content: 'El Wildstyle: Arquitectura de Letras, No Caos' },
      { type: 'diagram', content: 'Wildstyle - Alfabeto complejo con flechas, conexiones y entrelazados', imageUrl: 'https://img.youtube.com/vi/82VSf8xcHwo/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'El wildstyle es el doctorado del lettering en el graffiti. No es simplemente letras complicadas: es un sistema tipografico complejo con reglas propias, donde cada elemento (flecha, conexion, extension, bit) tiene una funcion estructural especifica dentro de la composicion. La leyenda dice que TRACY 168 fue el primer writer en desarrollar deliberadamente letras complejas e interconectadas a principios de los 70s, y que el nombre "wildstyle" fue acunado por los writers de Nueva York para describir este nuevo nivel de complejidad. Lo que siguio fue un proceso colectivo de desarrollo estilístico donde cada writer construia sobre el trabajo de los anteriores.'
      },
      { type: 'video_embed', content: 'Wildstyle Step by Step - Alfabeto y técnicas de wildstyle', videoId: '82VSf8xcHwo' },
      {
        type: 'text',
        content: 'Los grandes maestros del wildstyle son estudiados como se estudian los grandes maestros de la pintura: con respeto, atención al detalle y conciencia de que cada eleccion formal tiene una razon. DONDI WHITE creó piezas donde la legibilidad y la complejidad coexistian de manera perfectamente equilibrada: sus letras eran intrincadas pero identificables, ornamentadas pero no sobrecargadas. ZEPHYR (Andrew Witten) llevo la abstraccion del wildstyle mas lejos que nadie en los 80s, creando piezas donde las letras originales casi desaparecian en una trama de flechas y conexiones. CAN2, el master aleman, ha desarrollado un wildstyle con una precision tecnica y una riqueza de detalle que es referencia mundial.'
      },
      {
        type: 'text',
        content: 'El proceso de aprendizaje del wildstyle tiene una logica que no puede saltarse. Primero deben dominarse las block letters: entender la estructura geometrica basica de cada letra del alfabeto. Luego vienen las letras con serifa y peso variable. Despues, los primeros experimentos con entrelazado de letras: hacer que el final de una letra se conecte con el inicio de la siguiente de manera fluida. Solo despues de dominar estas fases puede empezarse a trabajar con flechas estructurales y extensiones, los elementos que dan al wildstyle su caracter de complejidad maxima.'
      },
      { type: 'list', content: 'Elementos estructurales del wildstyle y sus funciones:', items: [
        'Flechas (Arrows): Vectores direccionales que guian el recorrido visual del espectador. No son decoracion.',
        'Conexiones (Connections): Puentes tipograficos entre letras que crean continuidad visual y fluidez.',
        'Extensiones (Extensions): Prolongaciones de las barras de las letras que llenan el espacio y añaden dinamismo.',
        'Bits / Fragmentos: Elementos secundarios que equilibran la composicion y llenan espacios negativos.',
        'Entrelazado (Interlocking): Letras que se superponen y pasan unas sobre otras con logica de profundidad.',
        'Serifas estructurales: Terminaciones de barras que forman parte del caracter tipografico, no decoracion.'
      ]},
      { type: 'heading', content: 'Legibilidad vs Complejidad: El Equilibrio Maestro' },
      {
        type: 'text',
        content: 'El wildstyle mas avanzado puede ser completamente ilegible para el ojo no entrenado, y esto es una decision estetica intencional. Hay escritores como ZEPHYR o FUTURA 2000 que llevaron la abstraccion tan lejos que sus piezas son esencialmente pinturas abstractas donde el origen tipografico es casi invisible. Esto no es un fallo: es una eleccion artistica que coloca la estetica visual por encima de la funcion comunicativa. El equilibrio entre legibilidad y complejidad es una de las grandes conversaciones esteticas dentro del mundo del writing, y cada writer debe encontrar su posicion personal en ese espectro.'
      },
      {
        type: 'text',
        content: 'En el extremo opuesto, hay writers que mantienen una legibilidad perfecta incluso en sus piezas mas complejas. MODE 2 es el ejemplo mas citado: su wildstyle, cuando lo ejecuta, siempre puede leerse aunque este cargado de detalles. Esto requiere un nivel de planificación compositiva aun mayor que el wildstyle puro: hay que lograr la complejidad visual sin sacrificar la identidad de cada letra. La clave esta en el grosor y la integridad de las barras estructurales, que deben mantenerse reconocibles por encima de todas las ornamentaciones anadidas.'
      },
      {
        type: 'quote',
        content: '"Un buen wildstyle es como un buen poema: no todo el mundo lo entiende, pero los que lo entienden ven la perfeccion." - CAN2'
      },
      {
        type: 'warning',
        content: 'El wildstyle sin fundamentos solidos es solo caos. Un principiante que intenta el wildstyle sin dominar primero las block letters, el throw-up y la pieza simple comete el mismo error que un musico que intenta tocar jazz avant-garde sin saber las escalas. El resultado no es arte abstracto: es descontrol tecnico. Domina cada nivel anterior antes de intentar el siguiente.'
      },
      {
        type: 'exercise',
        content: 'EJERCICIO DE ANALISIS: Imprime 10 piezas de wildstyle de diferentes maestros (DONDI, CAN2, ZEPHYR, SEEN, DELTA). Para cada una, analiza por escrito: (1) Cuantas letras reconoces? (2) Donde van las flechas y hacia donde apuntan? (3) Que elementos son estructurales (barras de letras) y cuales son ornamentales (bits, extensiones)? (4) Desde donde viene la luz (posicion de los highlights y sombras)?'
      },
      {
        type: 'exercise',
        content: 'EJERCICIO DE CONSTRUCCION: Toma una sola letra (empieza con la K, que tiene muchas posibilidades). Dibujala en block letter simple. Luego anadele peso. Luego perspectiva. Luego una conexion que emerja de una de sus barras. Luego una flecha al final. Luego un bit para equilibrar. Documenta cada paso. Este proceso de construccion capa por capa es exactamente como los masters desarrollaron sus estilos.'
      },
      {
        type: 'tip',
        content: 'El mejor ejercicio para el wildstyle es analizar el alfabeto completo de un writer que admires. Encuentra o dibuja cada letra de su estilo (A hasta Z) y estudia como trata cada caracter. Que hace con la A? Como resuelve la dificil S? Como conecta la N con la siguiente letra? Este analisis sistematico te da un vocabulario tipografico completo que puedes luego sintetizar en tu propio estilo.'
      }
    ],
    resources: [
      { type: 'video', title: 'Wildstyle Step by Step', url: 'https://www.youtube.com/watch?v=82VSf8xcHwo', description: 'Alfabeto wildstyle' }
    ]
  },

  // ==================== NIVEL LEGEND ====================
  {
    id: 'graffiti-profesional',
    title: 'Portfolio y Contratos',
    description: 'Transicion a carrera profesional como muralista.',
    duration: '45 min',
    xpReward: 95,
    level: 'Legend',
    category: 'profesional',
    prerequisites: ['graffiti-legal'],
    content: [
      { type: 'heading', content: 'El Portfolio Profesional: Tu Obra como Argumento' },
      { type: 'diagram', content: '5 herramientas más usadas por un muralista profesional', imageUrl: 'https://img.youtube.com/vi/rJ8b7-T5kX4/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'La transicion del writer al muralista profesional es una de las narrativas mas comunes y fascinantes del arte urbano contemporaneo. FUTURA 2000, que pinto trenes en Nueva York en los 70s, trabaja hoy con Nike, Louis Vuitton y las galerías mas importantes del mundo. LADY PINK paso de los trenes a los encargos corporativos manteniendo su estetica intacta. SHEPARD FAIREY (Obey Giant) construyo un empire mediatico y de diseño partiendo de una imagen de graffiti. En todos estos casos, el punto de partida fue el mismo: un portfolio que demostraba calidad, consistencia y rango artistico.'
      },
      { type: 'video_embed', content: '5 herramientas más usadas por un muralista profesional', videoId: 'rJ8b7-T5kX4' },
      {
        type: 'text',
        content: 'Un portfolio profesional de muralista no es simplemente una coleccion de fotos de piezas. Es un documento curado que cuenta una historia: quien eres como artista, que tipo de trabajo puedes hacer, que proyectos has completado con exito, y por que un cliente deberia contratarte a ti en lugar de a otro. La curation es tan importante como el contenido: un portfolio de 10 piezas excelentes es mucho mas poderoso que uno de 50 piezas mediocres. La calidad de la documentacion fotografica es crucial: una pieza excelente mal fotografiada vale menos que una pieza buena con documentacion impecable.'
      },
      {
        type: 'text',
        content: 'Los clientes que encargan murales van desde propietarios de pequenos negocios hasta multinacionales, desde instituciones publicas hasta galerías de arte. Cada tipo de cliente tiene expectativas y necesidades diferentes. Un restaurante quiere algo que atraiga clientes y refleje su identidad de marca. Una empresa de tecnologia quiere algo que comunique innovacion y modernidad. Una institucion publica quiere algo que dialogue con la comunidad local. Entender estas diferencias y adaptar tu presentacion a cada tipo de cliente es parte fundamental del trabajo profesional.'
      },
      { type: 'list', content: 'Elementos de un portfolio profesional efectivo:', items: [
        'Fotos de alta calidad de tus mejores 10-15 piezas (minimo 2000px de ancho, luz natural ideal)',
        'Documentacion del proceso: bocetos iniciales, progresion de la ejecucion, resultado final',
        'Variedad de formatos: lettering puro, characters, murales figurativos, abstracto, colaboraciones',
        'Contexto descriptivo: ubicacion, dimensiones, materiales, cliente (si es publico), tiempo de ejecucion',
        'Testimonios de clientes anteriores: una cita positiva de un cliente real vale mucho',
        'Informacion de contacto clara y profesional: email, Instagram, telefono si se quiere compartir',
        'Presencia en redes sociales: Instagram es el portfolio secundario mas importante para muralistas'
      ]},
      { type: 'heading', content: 'Presupuestos y Contratos: La Profesionalidad que Protege' },
      {
        type: 'text',
        content: 'El precio de un mural depende de multiples variables y es uno de los temas mas complicados para los writers que empiezan a trabajar profesionalmente. La tendencia a subestimar el propio trabajo es universal: se tiende a cobrar menos de lo que el trabajo vale por miedo a perder el encargo. Pero cobrar demasiado poco tiene consecuencias negativas no solo para ti sino para toda la escena: deprecia el valor del trabajo de todos los muralistas. La formula basica para calcular un presupuesto incluye: metros cuadrados de la superficie, complejidad del diseno, materiales necesarios, tiempo de ejecucion, y tarifa por hora o jornada.'
      },
      { type: 'list', content: 'Variables para calcular el presupuesto de un mural:', items: [
        'Superficie total en m2: Es la base del calculo (precio por m2 segun complejidad)',
        'Complejidad del diseno: Simple (1-2 colores, formas basicas) vs complejo (fotorrealismo, multiples personajes)',
        'Materiales: Quien los provee? Si los pone el artista, calcular latas, brochas, imprimacion, etc.',
        'Preparacion de la superficie: La pared necesita lijado, imprimacion, reparacion de grietas?',
        'Tiempo de desplazamiento: Si el mural es fuera de la ciudad, incluir horas de viaje y alojamiento',
        'Derechos de imagen: El cliente puede usar fotos del mural en publicidad? Esto tiene valor extra',
        'Mantenimiento: Incluir barniz protector? Garantia de reparacion si hay danos en X tiempo?'
      ]},
      {
        type: 'text',
        content: 'El contrato de mural debe incluir, como minimo: descripcion detallada del trabajo (con boceto final adjunto como anexo), fecha de inicio y fin, precio total y forma de pago (generalmente 50% antes y 50% al terminar), quien provee los materiales, que pasa si el cliente quiere cambios en el diseno una vez empezada la ejecucion (esto debe tener un costo adicional), y los derechos de imagen de la obra terminada. Un contrato no es desconfianza: es respeto mutuo y claridad profesional.'
      },
      { type: 'heading', content: 'Derechos de Autor y Propiedad Intelectual' },
      {
        type: 'text',
        content: 'Como artista creador de un mural, tienes derechos de autor sobre tu obra desde el momento en que la creas, sin necesidad de registro formal. Esto significa que el cliente que paga por el mural tiene el derecho de tenerlo en su pared, pero no automaticamente el derecho de reproducirlo en publicidad, merchandising o medios digitales sin tu permiso. Si el cliente quiere esos derechos adicionales, debe contratarlos especificamente y a un precio diferente. Esta distincion (derecho de exhibicion vs derechos de reproduccion comercial) es fundamental y frecuentemente ignorada por los clientes que asumen que "pagaron el mural y ya es suyo".'
      },
      {
        type: 'warning',
        content: 'NUNCA trabajes sin contrato por escrito, por mas pequeno que sea el proyecto o por mas conocida que sea la persona que te contrata. Los problemas de pago, los cambios de diseno no acordados y los conflictos de derechos son la norma, no la excepcion, cuando no hay contrato. Un contrato simple de una pagina es suficiente para protegerte. Hay modelos gratuitos disponibles en las asociaciones de artistas visuales de tu region o pais.'
      },
      {
        type: 'tip',
        content: 'Las redes sociales, especialmente Instagram, son el canal de captacion de clientes mas efectivo para muralistas. Un perfil bien gestionado, con fotos de calidad, videos del proceso y stories que muestren la personalidad del artista, puede generar encargos de manera constante sin necesidad de ninguna otra estrategia de marketing. La clave es la consistencia: publicar regularmente (minimo 3 veces por semana) y usar los hashtags correctos para la escena de arte urbano en tu pais.'
      },
      {
        type: 'exercise',
        content: 'EJERCICIO PRACTICO: Crea un presupuesto ficticio pero realista para un mural hipotetico. Especificaciones: 15m2 de superficie exterior, diseno de lettering con un personaje, en una ciudad a 50km de la tuya, materiales por cuenta del artista, derechos de imagen para el cliente incluidos. Investiga los precios de materiales en tu zona y calcula un precio final que sea justo para ti y competitivo en el mercado. Compara tu resultado con las tarifas publicadas por asociaciones de artistas visuales.'
      }
    ],
    resources: [
      { type: 'video', title: 'How to Make Money as a Graffiti Artist - Portfolio and Commissions', url: 'https://www.youtube.com/watch?v=rJ8b7-T5kX4', description: 'Profesionalización: portfolio, comisiones y contratos como artista de graffiti' },
      { type: 'document', title: 'Guia de Contratos para Artistas', url: 'https://guitarrec.com/contratos-musicales-guia-completa/', description: 'Aspectos legales' }
    ]
  },

  // ==================== LECCIONES AVANZADAS (del Manual de Ingenieria del Graffiti) ====================
  {
    id: 'graffiti-wildstyle-arq',
    title: 'Arquitectura Tipografica del Wildstyle',
    description: 'La anatomia completa del Wildstyle: barras, flechas, extensiones y el equilibrio de masas que separa al amateur del maestro.',
    duration: '55 min',
    xpReward: 100,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['graffiti-estilos'],
    estimatedPracticeTime: '6-12 meses de bocetaje diario',
    content: [
      { type: 'heading', content: 'El Wildstyle: No es Caos, es Arquitectura' },
      { type: 'diagram', content: 'Cómo dibujar Graffiti Wildstyle nivel Experto en papel', imageUrl: 'https://img.youtube.com/vi/vx3cpczysWY/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'El Wildstyle es el cenith absoluto de la complejidad tipografica. Las letras se fusionan y camuflan, pero su integridad no se basa en el caos aleatorio: es una arquitectura meticulosamente planificada de barras estructurales y equilibrio de masas. Lo que diferencia a un wildstyle maestro de un garabato complicado es exactamente esto: la presencia de una logica compositiva subyacente que el ojo entrenado puede detectar y que el ojo inexperto siente aunque no pueda articular. CAN2, considerado por muchos el mejor wildstyle writer del mundo, ha dicho en entrevistas que planifica sus piezas con la misma precision que un arquitecto planifica un edificio: cada elemento tiene una funcion y una posicion precisa.'
      },
      { type: 'video_embed', content: 'Cómo dibujar Graffiti Wildstyle nivel Experto en papel', videoId: 'vx3cpczysWY' },
      {
        type: 'text',
        content: 'La base de cualquier wildstyle es la integridad de las barras (bars). Las barras son las unidades constructivas fundamentales de cada letra: la linea vertical de la I, las dos diagonales y la horizontal de la A, las dos curvas de la S. Antes de anadir cualquier complejidad estilistica (flechas, conexiones, extensiones), el writer debe poder dibujar las barras de cada letra de su nombre con grosor completamente consistente y angulos precisos. Si las barras son inconsistentes, todo lo que se construya encima amplificara la inconsistencia en lugar de ocultarla. Esta es la trampa en la que caen casi todos los principiantes: intentar ocultar barras debiles con ornamentacion.'
      },
      {
        type: 'text',
        content: 'La transicion de las block letters al wildstyle no es un salto sino una evolucion gradual con pasos bien definidos. El primer paso es alargar y angular las terminaciones de las barras: en lugar de terminar en un corte limpio, las barras terminan en puntas agudas o en serifas afiladas. El segundo paso es la conexion de letras: en lugar de tener espacios entre caracteres, las barras de una letra se prolongan hasta tocar o mezclarse con las de la siguiente. El tercer paso es el entrelazado: hacer que partes de una letra pasen por encima o por debajo de partes de letras adyacentes, creando la ilusion de profundidad y cruce. Solo en el cuarto paso se anaden flechas, bits y extensiones decorativas/estructurales.'
      },
      { type: 'formula', content: 'Anatomia fundamental de una barra', formula: 'Cada letra = 1 a 4 BARRAS estructurales de grosor y fluidez consistentes. ANTES de anadir cualquier deformacion estilistica, las barras deben "cruzarse visualmente" de manera transparente para entender la forma negativa y positiva del caracter.' },
      { type: 'heading', content: 'Equilibrio de Masas: Flechas y Bits' },
      {
        type: 'text',
        content: 'Si una letra ancla el flanco izquierdo con volumen denso, debe haber compensacion geometrica equivalente en el flanco derecho. Las flechas no son adornos: son vectores direccionales que guian el ojo del espectador a traves de la composicion. Un wildstyle bien compuesto tiene un recorrido visual definido, un camino que el ojo sigue desde el punto de entrada hasta el final de la pieza. Las flechas son las senales de ese camino. Los "bits" son contrapesos satelitales que estabilizan asimetrias: cuando una extension larga emerge hacia la derecha, un bit de tamano adecuado a la izquierda equilibra el peso visual sin necesidad de simetria perfecta.'
      },
      {
        type: 'text',
        content: 'El peso visual de una composicion de wildstyle puede evaluarse de manera muy practica: cierra los ojos a medias y mira la pieza como una mancha de color. Si la mancha esta cargada hacia un lado (demasiado peso visual en una zona), la composicion esta desequilibrada. Las flechas y bits deben redistribuir ese peso hasta que la mancha, vista en abstracto, este equilibrada. Este ejercicio (evaluar el peso visual con los ojos entornados) es una tecnica que usan escritores y pintores desde el Renacimiento y es igualmente valida en el graffiti.'
      },
      { type: 'comparison', content: 'Elementos compositivos del Wildstyle y sus funciones', tableData: {
        header: ['Elemento', 'Funcion tecnica', 'Error comun del principiante'],
        rows: [
          ['Barras (Bars)', 'Esqueleto estructural de cada letra. Grosor consistente.', 'Barras inconsistentes en grosor o angulo. Revela falta de fundamento.'],
          ['Flechas', 'Vectores direccionales que guian el recorrido ocular del espectador.', 'Flechas decorativas sin relacion con el balance de la composicion.'],
          ['Bits / Fragmentos', 'Contrapesos satelitales que rellenan espacio negativo y estabilizan asimetrias.', 'Bits aleatoriamente colocados que generan ruido visual en vez de equilibrio.'],
          ['Extensiones', 'Florituras con funcion biomecanica: rellenar huecos, anadir anclaje, dirigir flujo.', 'Anadirlas sobre base tipografica debil amplifica defectos en vez de ocultarlos.'],
          ['Serifas estructurales', 'Alteran la morfologia base de la barra. Forman parte del caracter.', 'Confundir serifas de extension (decorativas) con serifas estructurales.'],
        ]
      }},
      { type: 'glossary', content: 'Anatomia tripartita de las extensiones', glossaryTerms: [
        { term: 'Origen', definition: 'El punto de friccion donde la extension se bifurca de la estructura principal. Debe emerger organicamente siguiendo la trayectoria e inercia de la barra subyacente.' },
        { term: 'Distancia de Viaje', definition: 'Longitud proyectada. Extensiones comprimidas anaden densidad cerca del nucleo. Extensiones normales cruzan el lienzo entrelazandose con otras letras.' },
        { term: 'Destino', definition: 'Punto terminal que debe integrarse en el flujo general sin colisiones abruptas que rompan la inercia visual.' },
      ]},
      {
        type: 'warning',
        content: 'AXIOMA FUNDAMENTAL: Las extensiones jamas deben aplicarse sobre una base tipografica debil. Intentar ocultar deficiencias con flechas y extensiones AMPLIFICA los defectos geometricos, no los oculta. Un wildstyle con barras inconsistentes y muchas flechas es mas dificil de ver que las barras inconsistentes solas.'
      },
      { type: 'practice_routine', content: 'Rutina diaria de bocetaje (30 dias)', routineItems: [
        { step: 'Dias 1-7 - Analisis de barras puras', duration: '45 min diarios', notes: 'Deconstruye tu nombre en barras puras. Sin extensiones, sin flechas. Solo la estructura esqueletica.' },
        { step: 'Dias 8-14 - Equilibrio de masas', duration: '45 min diarios', notes: 'Anade flechas y bits para balancear. Dibuja la linea de peso visual horizontal y verifica simetria.' },
        { step: 'Dias 15-21 - Extensiones conscientes', duration: '60 min diarios', notes: 'Anade extensiones con origen, viaje y destino definidos. Cada extension tiene proposito.' },
        { step: 'Dias 22-30 - Pieza completa', duration: '90 min diarios', notes: 'Ejecuta piezas completas de Wildstyle. Fotografa y analiza el equilibrio visual.' },
      ]},
      {
        type: 'exercise',
        content: 'EJERCICIO FUNDAMENTAL: Coge tu firma (tag) y dibuja sus barras estructurales en rojo. Luego dibuja las extensiones en azul. Las extensiones siguen el momento inercial de las barras rojas? Si no, redisena las extensiones hasta que emerjan organicamente de la estructura subyacente.'
      },
      {
        type: 'tip',
        content: 'Estudia el wildstyle con la misma metodologia con que los arquitectos estudian edificios historicos: dibuja a mano lo que ves en los trabajos de los masters. No calques: copia a mano, letra por letra, intentando entender las decisiones del writer original. Este proceso de copia activa activa una comprension que el mero estudio pasivo no puede alcanzar.'
      }
    ],
    resources: [
      { type: 'video', title: 'Wildstyle Architecture Tutorial - Advanced Letter Construction', url: 'https://www.youtube.com/watch?v=vx3cpczysWY', description: 'Arquitectura del wildstyle: construcción de letras complejas, flechas y entrelazados avanzados' },
    ]
  },

  {
    id: 'graffiti-perspectiva-3d',
    title: 'Geometria Proyectiva y Perspectiva 3D',
    description: 'Domina la perspectiva de puntos de fuga para dar volumen masivo a tus letras. Incluye la tecnica de pseudo-perspectiva profesional.',
    duration: '45 min',
    xpReward: 75,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['graffiti-wildstyle-arq'],
    estimatedPracticeTime: '3-4 semanas de practica tecnica',
    content: [
      { type: 'heading', content: 'La Perspectiva: Matematica que Crea Ilusion' },
      { type: 'diagram', content: 'Dibujos 3D: cómo dibujar escaleras y efectos tridimensionales', imageUrl: 'https://img.youtube.com/vi/eZoeedpR_SU/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'La volumetria tridimensional en graffiti se rige por leyes matematicas inflexibles del dibujo tecnico arquitectonico. No es magia: es geometria proyectiva aplicada a tipografia. Los mismos principios que Brunelleschi formulo en el siglo XV para representar el espacio arquitectonico en la pintura son exactamente los que gobiernan los bloques de sombra en una pieza de graffiti. La diferencia es que el writer los aplica rapidamente, de memoria, sobre una superficie vertical y con aerosol, lo que requiere que la comprension de la perspectiva sea tan profunda que se vuelva instintiva.'
      },
      { type: 'video_embed', content: 'Dibujos 3D: cómo dibujar escaleras y efectos tridimensionales', videoId: 'eZoeedpR_SU' },
      {
        type: 'text',
        content: 'LOOMIT, el writer aleman afincado en Munich, es la referencia mundial en perspectiva aplicada al graffiti. Sus piezas tienen una precision geometrica que parece imposible de ejecutar con aerosol: cada plano esta en el angulo exacto que le corresponde, cada sombra converge en el punto correcto, cada highlight esta posicionado en el lugar preciso segun la fuente de luz definida. Lo que hace la obra de LOOMIT extraordinaria es que esta precision geometrica extrema coexiste con una libertad caligrafica en las letras que las hace dinamicas y vivas. Es el equilibrio perfecto entre la ingenieria y el arte.'
      },
      {
        type: 'text',
        content: 'La eleccion de la altura de la linea del horizonte en una pieza de graffiti es una decision estetica de primer orden. Una linea de horizonte alta (es decir, el punto de fuga esta en la parte superior de la pieza) da la sensacion de ver las letras desde abajo: las letras parecen monumentales y aplastantes, como el frontal de un rascacielos visto desde la calle. Una linea de horizonte baja (punto de fuga en la parte inferior) da la sensacion de verlas desde arriba: las letras parecen mas pequenas pero con mas profundidad. La mayoria de las piezas clasicas de graffiti 3D usan linea de horizonte alta, que maximiza el efecto de monumentalidad.'
      },
      { type: 'glossary', content: 'Sistema de perspectiva para graffiti', glossaryTerms: [
        { term: 'Linea del horizonte', definition: 'La linea horizontal base del sistema. Su altimetria determina el angulo de ataque visual: alta = vista desde abajo (letras monoliticas), baja = vista desde arriba.' },
        { term: 'Punto de fuga', definition: 'El punto donde todas las lineas paralelas convergen. Cuanto mas alejados entre si los dos puntos, menor distorsion. SIEMPRE situarlos fuera de los limites de la pieza si es posible.' },
        { term: 'Cubo delimitador', definition: 'Imagina cada letra contenida en un prisma. Las diagonales de sus caras determinan la inclinacion exacta de todos los planos de profundidad.' },
        { term: 'Pseudo-perspectiva', definition: 'Tecnica avanzada: sugerir un punto de fuga para dar profundidad, pero relajar la convergencia en el cuerpo de la letra para preservar legibilidad. La perspectiva estricta se traslada a extensiones y flechas.' },
      ]},
      { type: 'formula', content: 'Jerarquia tipografica inviolable', formula: 'LEGIBILIDAD + INTEGRIDAD ESTRUCTURAL > PERSPECTIVA MATEMATICA ESTRICTA. Si la proyeccion al punto de fuga deforma la letra hasta hacerla irreconocible, usa pseudo-perspectiva: mantien las letras casi paralelas, lleva la perspectiva a las extensiones.' },
      { type: 'comparison', content: 'Perspectiva de 1 vs. 2 puntos de fuga', tableData: {
        header: ['Aspecto', 'Perspectiva de 1 punto', 'Perspectiva de 2 puntos'],
        rows: [
          ['Numero de PF', 'Un punto central en la linea de horizonte', 'Dos puntos en los extremos de la linea de horizonte'],
          ['Efecto visual', 'Letras que "huyen" directamente hacia el fondo', 'Esquinas en angulo, aspecto de cubo tridimensional solido'],
          ['Uso tipico', 'Piezas frontales con profundidad lineal', 'Piezas de esquina, letras con volumen masivo'],
          ['Dificultad', 'Basico-intermedio', 'Intermedio-avanzado'],
          ['Norma de calidad', 'PF lo mas lejos posible del centro', 'Ambos PF fuera del lienzo si es posible'],
        ]
      }},
      {
        type: 'tip',
        content: 'Los bloques de sombra 3D de letras conectadas deben moverse en UNISONO direccional. Solo los "bits" o fragmentos desprendidos tienen licencia de proyectarse hacia puntos de fuga secundarios. La coherencia direccional de las sombras es lo que mas facilmente delata la falta de dominio de la perspectiva en una pieza.'
      },
      { type: 'practice_routine', content: 'Protocolo de aprendizaje de perspectiva', routineItems: [
        { step: 'Semana 1 - Cubos en perspectiva', duration: '30 min diarios', notes: 'Solo cubos y prismas. Domina perspectiva de 1 y 2 puntos antes de aplicarla a letras.' },
        { step: 'Semana 2 - Letras-cubo simples', duration: '40 min diarios', notes: 'Aplica las letras mas simples (I, L, T) dentro de cubos proyectados.' },
        { step: 'Semana 3 - Nombre completo en 3D', duration: '60 min diarios', notes: 'Tu nombre completo en perspectiva de 2 puntos con bloques de sombra unidireccionales.' },
        { step: 'Semana 4 - Pseudo-perspectiva', duration: '60 min diarios', notes: 'Practica la tecnica avanzada: relaja la perspectiva en las letras, llevala a las extensiones.' },
      ]},
      {
        type: 'exercise',
        content: 'EJERCICIO: Dibuja la letra "A" 20 veces en perspectiva de 2 puntos. Cada vez, mueve los puntos de fuga a posiciones distintas. Observa como el mismo caracter cambia dramaticamente de peso y caracter visual segun la posicion de los puntos de fuga. Esto te ensenara de manera intuitiva como la perspectiva construye o destruye el caracter de una pieza.'
      },
      {
        type: 'warning',
        content: 'El error mas comun en la perspectiva de graffiti es tener los puntos de fuga demasiado cerca de las letras. Esto produce una distorsion extrema que hace las letras irreconocibles. Coloca siempre los puntos de fuga lo mas lejos posible de la composicion: si la pieza esta en el centro del papel, los puntos de fuga deben estar en los bordes o incluso en hojas adicionales pegadas.'
      }
    ],
    resources: [
      { type: 'video', title: 'How to Draw 3D Graffiti Letters - Two-Point Perspective', url: 'https://www.youtube.com/watch?v=eZoeedpR_SU', description: 'Letras 3D con perspectiva de dos puntos: sombras, reflejos y trampantojo aplicado' },
    ]
  },

  {
    id: 'graffiti-quimica-aerosol',
    title: 'Quimica del Aerosol: MTN 94 vs. Hardcore',
    description: 'Comprende la fisica y quimica del aerosol profesional. Elige el instrumento correcto para cada tarea.',
    duration: '40 min',
    xpReward: 75,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['graffiti-perspectiva-3d'],
    estimatedPracticeTime: 'Conocimiento permanente aplicable en cada sesion',
    content: [
      { type: 'heading', content: 'El Aerosol No es Solo Pintura' },
      { type: 'diagram', content: 'Química del aerosol - Propelentes, pigmentos y tipos de caps', imageUrl: 'https://img.youtube.com/vi/26MYHE8wPMM/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'La pintura en aerosol profesional es una mezcla compleja presurizada disenada para atomizarse, viajar por el aire y curar en fracciones de segundo. Las marcas profesionales como Montana Colors (MTN), Belton Molotow y Ironlak invierten decenas de millones en I+D para optimizar cada variable de ese proceso. Entender la fisica del aerosol te da control total sobre el resultado: sabes por que a 2cm de la pared el trazo es solido y saturado, por que a 20cm es difuminado y por que a 40cm apenas toca la superficie. Sabes por que el viento en contra arruina los degradados y por que el frio del invierno cambia la viscosidad del bote. Este conocimiento es la diferencia entre un writer que reacciona a los problemas y uno que los anticipa.'
      },
      { type: 'video_embed', content: 'Spray Paint Chemistry Explained - How Aerosols Work', videoId: '26MYHE8wPMM' },
      {
        type: 'text',
        content: 'La historia de las marcas de aerosol para graffiti es inseparable de la historia del arte urbano europeo. MTN (Montana Colors) fue fundada en Barcelona en 1994 por Jordi Rubio Rocabert junto a su socio Miquel Galea, tras anos de experiencia de Rubio en la industria de la pintura y de observar de cerca el auge del graffiti en la ciudad. Su primer producto, el Montana Colors 94, fue un aerosol de baja presion pensado especificamente para las necesidades del writing: colores exactos y reproducibles, baja presion para mayor control, amplia paleta cromatica. Esto fue revolucionario: antes de MTN, los writers usaban aerosoles industriales disenados para pintar coches o estructuras metalicas, con colores limitados y comportamientos impredecibles. MTN cambio la ecuacion y convirtio Barcelona en el epicentro del graffiti europeo profesional.'
      },
      {
        type: 'text',
        content: 'Belton Molotow, la marca alemana, tiene una historia paralela y igualmente influente. Desarrollada en Alemania en los anos 90 para responder a las necesidades de la floreciente escena de graffiti alemana (que es probablemente la mas activa de Europa), Molotow se especializo en rotuladores de alta calidad con tintas a base de alcohol que son las preferidas para tags de alta precision. Su linea de aerosoles, el Molotow Premium, es hoy una de las referencias mundiales para writers que priorizan la intensidad cromatica y la cobertura sobre la facilidad de degradado.'
      },
      { type: 'glossary', content: 'Los 4 componentes del aerosol', glossaryTerms: [
        { term: 'Disolventes (Solvents)', definition: 'Hidrocarburos (tolueno, xileno) o cetonas (acetona) que mantienen pigmentos en suspension. Al salir del bote, evaporacion casi instantanea (flash off) incrementa la viscosidad, previniendo goteos.' },
        { term: 'Pigmentos solidos', definition: 'Microparticulas inorganicas u organicas que dan intensidad cromatica y opacidad. Deben ser esfericas y microscopicas para no obstruir la valvula. TiO2 = blancos opacos; oxidos de hierro = tierras estables.' },
        { term: 'Aglutinantes y Resinas', definition: 'Resinas acrilicas que actuan como pegamento macromolecular. Tras la evaporacion del disolvente, inician reticulacion (cross-linking): crean matriz polimerica resistente a UV, abrasion y lluvia.' },
        { term: 'Gases Propulsores', definition: 'Hidrocarburos licuados a presion (propano, butano, isobutano). Se expanden violentamente al abrirse la valvula, forzando el fluido hacia arriba y atomizandolo al chocar con el difusor.' },
      ]},
      { type: 'comparison', content: 'MTN 94 vs. MTN Hardcore: seleccion profesional', tableData: {
        header: ['Variable', 'MTN 94 (Baja Presion)', 'MTN Hardcore (Alta Presion)'],
        rows: [
          ['Presion', 'Expulsion lenta y controlada, menor esfuerzo biomecanico', 'Alta velocidad y caudal, expulsion torrencial'],
          ['Acabado superficial', 'Mate apagado y profundo, minimiza reflejos indeseados', 'Gloss brillante, refleja luz ambiental'],
          ['Paleta cromatica', 'Expansiva: pastel, desaturados, tonos atipicos (400+ colores)', 'Concentrada: ~109 colores de maxima pureza e intensidad'],
          ['Velocidad de secado', 'Curado moderado: permite mezclas fisicas en pared humeda', 'Flash dry: superposicion inmediata de capas sin sangrado'],
          ['Uso estrategico', 'Hiperrealismo, degradados, detalles microscopicos', 'Bombing, fill-ins expansivos en concreto poroso, outlines gruesos'],
          ['Clima frio', 'Ligera ralentizacion del flujo', 'La alta presion compensa el aumento de densidad'],
        ]
      }},
      {
        type: 'tip',
        content: 'TACTICA PRO: Rellena interiores con MTN 94 (opacidad, transiciones suaves). Outline final y recortes con MTN Hardcore negro brillante. El contraste mate/brillante incrementa la percepcion de volumen 3D sin necesidad de ningun otro efecto adicional. Este truco simple pero efectivo es uno de los mas usados por los maestros europeos del graffiti.'
      },
      {
        type: 'text',
        content: 'Los caps (boquillas) son tan importantes como el aerosol mismo, y frecuentemente mas importantes. El mismo bote de pintura produce resultados completamente diferentes segun el cap que se use: desde un chorro fino de medio centimetro hasta una nube de veinte centimetros de diametro. Los caps se clasifican por el diametro del trazo que producen y por la forma de la atomizacion (conica, en abanico, concentrada). Cada etapa de la ejecucion de una pieza requiere el cap apropiado: no usar el cap correcto es como intentar hacer caligrafia con una brocha de pared.'
      },
      { type: 'comparison', content: 'Guia de seleccion de boquillas por aplicacion', tableData: {
        header: ['Tipo de cap', 'Trazo', 'Uso especifico', 'Advertencia tecnica'],
        rows: [
          ['Skinny Cap', '0.5-1 cm', 'Outline maestro, texturas fotorrealistas, recortes finos', 'Proximidad maxima al muro + velocidad rapida o generara goteos'],
          ['Needle Cap', 'Chorro concentrado', 'Efectos de corrosion, goteos controlados, splatters creativos', 'No atomiza: escupe pintura. No para lineas limpias.'],
          ['Fat Cap (Astro Fat, Fat Pink)', '+12 cm diametro', 'Rellenos masivos, fill-ins rapidos, flares de luz radial', 'Consume un bote en segundos si se sostiene. Solo para areas grandes.'],
          ['Specialty (Transversal, Vice)', 'Abanico plano', 'Barnices, caligrafias goticas, modulacion de grosor con muneca', 'Para movimientos de brocha ancha, no para detalle'],
        ]
      }},
      {
        type: 'warning',
        content: 'Nunca uses aerosol en espacios sin ventilacion. Los disolventes en suspension son toxicos para el sistema nervioso y el aparato respiratorio. Siempre usa mascarilla con filtro para disolventes organicos (no una mascarilla de polvo quirurgica, que no filtra vapores quimicos). El deterioro neurologico por exposicion cronica a disolventes es un riesgo real y documentado entre writers que han ignorado esta precaucion durante anos.'
      },
      {
        type: 'exercise',
        content: 'PRUEBA DE MATERIALES: Consigue MTN 94 y Hardcore en el mismo color. Pinta 4 franjas en carton con cada bote: cerca (2cm), distancia media (15cm), lejos (30cm), con movimiento lento y rapido. Documenta los resultados fotograficamente. Este experimento de 30 minutos te ensenara mas sobre el comportamiento del aerosol que horas de lectura.'
      }
    ],
    resources: [
      { type: 'video', title: 'Spray Paint Chemistry Explained - How Aerosols Work (MTN Colors)', url: 'https://www.youtube.com/watch?v=26MYHE8wPMM', description: 'Química del aerosol: propelentes, pigmentos y cómo elegir caps correctamente' },
      { type: 'document', title: 'Montana Colors - Guia tecnica', url: 'https://www.montana-cans.com/en/', description: 'Catalogo tecnico oficial MTN' },
    ]
  },

  {
    id: 'graffiti-tecnicas-avanzadas',
    title: 'Tecnicas Avanzadas: Fade, Highlights y Cut-Backs',
    description: 'Las tecnicas que separan al escritor del maestro: degradados perfectos, brillos escultoricos y recortes quirurgicos.',
    duration: '50 min',
    xpReward: 100,
    level: 'King',
    category: 'tecnica',
    prerequisites: ['graffiti-quimica-aerosol'],
    estimatedPracticeTime: 'Practica continua en cada pieza',
    content: [
      { type: 'heading', content: 'The Classic Fade: Degradados sin Mezclar' },
      { type: 'diagram', content: 'Técnicas avanzadas de aerosol - Fades, degradados y efectos profesionales', imageUrl: 'https://img.youtube.com/vi/elFKLXVQNzQ/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'Un degradado profesional no mezcla colores fisicamente en estado liquido sobre la pared: los solapa opticamente mediante dispersion de particulas secas en suspension. Mezclar en humedo da resultados sucios porque los pigmentos de diferentes colores se contaminan entre si produciendo tonos grises y apagados. El fade clasico funciona sobre el principio de la superposicion optica: el ojo del espectador mezcla los colores perceptualmente, al igual que los puntos de color del impresionismo o los pixeles de una pantalla de ordenador. El resultado es una transicion que parece perfectamente continua aunque tecnicamente no lo sea.'
      },
      { type: 'video_embed', content: 'Graffiti Fade Tutorial Profesional - Degradados avanzados con aerosol', videoId: 'elFKLXVQNzQ' },
      {
        type: 'text',
        content: 'La maestria del fade es una de las habilidades que mas claramente separan a los writers de nivel intermedio de los avanzados. Un fade malo tiene una linea de transicion visible donde un color "cae" abruptamente sobre el otro. Un fade bueno es invisible: el ojo no puede determinar exactamente donde termina un color y empieza el siguiente. Los mejores writers europeos en esta tecnica, como SOTEN (Suecia) o DAIM (Alemania), producen degradados que tienen la suavidad de una impresion digital pero con la textura organica y vibratoria del aerosol que ningun proceso de impresion puede replicar.'
      },
      {
        type: 'text',
        content: 'La tecnica del fade requiere una comprension precisa del comportamiento del aerosol a diferentes distancias. A 2-3 cm, el aerosol produce un trazo solido y saturado. A 15 cm, produce un trazo con bordes difuminados. A 25-30 cm, produce apenas un velo de pigmento. El fade clasico usa esta propiedad: el segundo color se aplica desde lejos, con la lata inclinada 45 grados, de manera que solo el "overspray" periférico del chorro (la parte mas difuminada y menos densa del atomizado) aterriza sobre el color base. El resultado es una transicion natural porque el pigmento se deposita en densidades decrecientes.'
      },
      { type: 'formula', content: 'Protocolo del Classic Fade (3 tonos)', formula: '1. Fondo completo con el color mas claro (azul cielo). 2. Retrocede 20-30 cm del muro. 3. Inclina la lata a 45 grados respecto al eje del muro. 4. "Sopla" el tono medio y el oscuro desde ese angulo. El 90% del aerosol pasa paralelo al muro; solo el overspray periferico aterriza suavemente sobre el color base, creando el gradiente perfecto.' },
      { type: 'heading', content: 'Forcefields: Hacer que la Pieza se Separe del Muro' },
      {
        type: 'text',
        content: 'Un Forcefield (o aura) es uno de los efectos mas espectaculares del graffiti de alto nivel y uno de los menos comprendidos por los writers principiantes. Es un borde exterior continuo y grueso en colores de maxima tension visual (rosa neon, cian electrico, amarillo cadmio, verde lima) que envuelve toda la silueta de la obra. El principio fisico que lo hace funcionar es el contraste simultaneo de color: cuando dos colores muy diferentes en tono y saturacion se colocan adyacentes, cada uno intensifica la percepcion del otro. El forcefield neon sobre un muro de color frio u oscuro hace que la pieza parezca proyectarse fisicamente hacia el espectador, separandose literalmente del plano del muro.'
      },
      {
        type: 'text',
        content: 'El Forcefield tiene una historia especifica en el graffiti de trenes de Nueva York: era usado por los masters para hacer que sus whole cars destacaran entre todos los otros vagones. Cuando un tren de metro llegaba a la estacion, el Forcefield hacia que una pieza se distinguiera visualmente de las otras en fracciones de segundo, incluso desde el fondo del anden. Es un efecto de supervivencia visual en un entorno de sobreestimulacion: hace que tu obra gane la competicion por la atencion del ojo humano en un muro lleno de otras obras.'
      },
      { type: 'formula', content: 'Tecnica del brillo perfecto (Highlight)', formula: 'Cap skinny. Acerca la boquilla rapidamente al muro → nucleo blanco duro en el vertice. En el MISMO movimiento inercial, alejala a lo largo del borde → el trazo se ensancha, difumina y desaparece. Emula la dispersion del foton sobre superficie pulida.' },
      { type: 'heading', content: 'Cut-Backs: Escultura Quirurgica del Outline' },
      {
        type: 'text',
        content: 'El Cut-Back es quizas la tecnica mas contraintuitiva del graffiti avanzado porque va contra el instinto natural del principiante. Cuando un outline queda irregular, ancho en algunos puntos o con vertices romos donde deberia ser afilado, el instinto del principiante es ANADIR mas negro encima para corregir. El resultado es peor: el outline se hace mas pesado, las imperfecciones se amplifican y la pieza pierde ligereza. El Cut-Back invierte esta logica: en lugar de anadir, SUSTRAE. Usa el color del relleno interno o del fondo externo para cortar sustractivamente el outline sobrante, esculpiendolo hasta dejarlo en el grosor y la precision correctos.'
      },
      {
        type: 'text',
        content: 'La tecnica del Cut-Back requiere un cap skinny de maxima precision y una mano firme. El movimiento es exactamente el opuesto al del outline original: en lugar de trazar el borde de la letra hacia afuera, se traza el borde del fondo hacia adentro, cortando el outline sobrante. Este proceso puede repetirse varias veces, alternando entre el color del relleno y el del fondo, hasta que el outline sea exactamente como se quiere. Es una tecnica de escultura en el sentido literal: eliminar lo que sobra para revelar la forma correcta que estaba dentro.'
      },
      { type: 'comparison', content: 'Cuando usar cada tecnica avanzada', tableData: {
        header: ['Tecnica', 'Problema que resuelve', 'Herramienta principal', 'Error comun'],
        rows: [
          ['Classic Fade', 'Transicion entre tonos de la misma familia', 'Cap fat a 45 grados, distancia 20-30 cm', 'Acercarse demasiado: goteos que destruyen el gradiente'],
          ['Forcefield', 'Pieza sin presencia, se funde con el entorno', 'Cap fat, colores neon sobre paleta fria/oscura', 'Color del forcefield compatible con el relleno (no contrasta suficiente)'],
          ['Highlights', 'Falta de dimensionalidad, letras planas', 'Cap skinny, blanco opaco', 'Posicion aleatoria en vez de responder a la fuente de luz definida'],
          ['Cut-Back', 'Outline irregular, vertices romos o demasiado gruesos', 'Cap skinny, color de relleno o fondo', 'Intentar "arreglar" con mas negro encima'],
        ]
      }},
      { type: 'practice_routine', content: 'Sesion de entrenamiento tecnico avanzado', routineItems: [
        { step: 'Parte 1 - Fade training en carton', duration: '30 min', notes: 'Practica el fade en 3 tonos sobre carton. Experimenta con el angulo y la distancia hasta lograr transicion perfecta.' },
        { step: 'Parte 2 - Highlight training', duration: '20 min', notes: 'Practica el trazo de brillo en 20 letras "I" grandes. El movimiento entrada-apice-salida debe ser fluido y continuo.' },
        { step: 'Parte 3 - Cut-Back training', duration: '20 min', notes: 'Dibuja un outline intencionalmente irregular. Luego cortalo con cut-backs hasta que los bordes queden precisos.' },
      ]},
      {
        type: 'tip',
        content: 'Los highlights deben responder a una fuente de luz imaginaria pero consistente. Antes de empezar cualquier pieza, decide de donde viene la luz: arriba a la izquierda es el estandar. Todos los highlights van en la parte superior izquierda de las formas convexas. Todas las sombras van en la parte inferior derecha. Esta consistencia es lo que crea la ilusion de volumen real: si los highlights y sombras son aleatorios, la pieza parece plana aunque este llena de detalles.'
      },
      {
        type: 'exercise',
        content: 'PROYECTO INTEGRADOR: Pinta una pieza completa incorporando las 4 tecnicas: fade de 3 tonos en el relleno (color 1 al 2 al 3 de arriba a abajo), forcefield neon perimetral (color de maximo contraste con el relleno), highlights en todas las aristas convexas (blanco desde una fuente de luz consistente arriba-izquierda), y cut-back para definir el outline final. Fotografa el resultado y analiza cuales de las 4 tecnicas quedaron bien y cuales necesitan mas practica.'
      },
      {
        type: 'warning',
        content: 'El orden de ejecucion importa enormemente en las tecnicas avanzadas. El fade siempre antes del outline (el outline define los bordes finales despues del fade, no antes). Los highlights despues del outline (el outline les da el borde). El cut-back al final, como ultima correccion. Invertir este orden hace imposible obtener resultados limpios.'
      }
    ],
    resources: [
      { type: 'video', title: 'Professional Graffiti Fade Tutorial - Advanced Aerosol Techniques', url: 'https://www.youtube.com/watch?v=elFKLXVQNzQ', description: 'Técnicas avanzadas de degradado: fades suaves, blends de color y efectos profesionales con aerosol' },
    ]
  }
]

// ==================== LECCIONES NUEVAS (del Tratado Integral de Graffiti) ====================
const GRAFFITI_LESSONS_ADVANCED: Lesson[] = [
  {
    id: 'graffiti-control-can',
    title: 'Control del Can: Las 4 Variables',
    description: 'El dominio tecnico del aerosol como instrumento: presion, distancia, angulo y velocidad. Protocolo de calentamiento y los 3 errores del principiante.',
    duration: '45 min',
    xpReward: 80,
    level: 'Writer',
    category: 'tecnica',
    prerequisites: ['graffiti-throwups'],
    estimatedPracticeTime: '3-4 semanas de entrenamiento diario en carton',
    practicalExercises: [
      {
        id: 'control-can-warmup',
        type: 'writing',
        title: 'Protocolo de calentamiento diario',
        instructions: 'Antes de cualquier sesion de spray, realiza los 3 ejercicios de calentamiento en carton: (1) puntos de precision 5mm, (2) rectas infinitas perfectamente paralelas, (3) circulos y cuadrados a diferentes velocidades. Minimo 15 minutos antes de pintar la pieza real.',
        duration: '15 minutos antes de cada sesion',
        frequency: 'Cada sesion de pintura',
        verificationMethod: 'self'
      },
      {
        id: 'control-can-tabla-distancias',
        type: 'physical',
        title: 'Tabla personal de distancias',
        instructions: 'Con tu bote de MTN 94 y cap Skinny, pinta franjas verticales a 2cm, 5cm, 10cm, 15cm, 20cm, 30cm y 40cm de un carton. Fotografialas y anota el grosor real del trazo en cada caso. Esta tabla personal es tu referencia permanente para ese bote + cap concreto.',
        duration: '30 minutos',
        verificationMethod: 'self'
      }
    ],
    content: [
      { type: 'heading', content: 'El Aerosol es un Instrumento: Hay que Aprender a Tocarlo' },
      { type: 'diagram', content: 'Can Control Master Tutorial - Las 4 variables del aerosol profesional', imageUrl: 'https://img.youtube.com/vi/aFmHkQVi9yA/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'El aerosol no se maneja: se toca. La diferencia entre un writer que "usa spray" y uno que "domina el aerosol" es exactamente la misma que entre alguien que pulsa teclas en un piano y alguien que toca musica. Un instrumento de alto rendimiento solo da sus mejores resultados cuando el ejecutante comprende sus mecanismos internos y ha desarrollado la musculatura especifica para controlarlo. En el caso del aerosol, ese control se articula en torno a cuatro variables interdependientes que determinan absolutamente el resultado de cada trazo: presion, distancia, angulo y velocidad.'
      },
      { type: 'video_embed', content: 'Can Control Master Tutorial - Tecnica avanzada de aerosol', videoId: 'aFmHkQVi9yA' },
      {
        type: 'text',
        content: 'Estas cuatro variables no actuan de forma independiente: cada una modifica el efecto de las otras tres. Un trazo a alta presion + distancia corta + velocidad lenta producira un goteo catastrofico. Ese mismo trazo a alta presion + distancia media + velocidad rapida producira una linea gruesa y limpia. La maestria del can control es la capacidad de ajustar las cuatro variables simultaneamente, de manera instintiva, en cada centimetro del trazo. Esto no se aprende en horas: requiere semanas de practica deliberada con objetivos especificos, como aprende el musico sus escalas antes de improvisar.'
      },
      { type: 'glossary', content: 'Las 4 variables del control del aerosol', glossaryTerms: [
        { term: 'Presion del dedo (P)', definition: 'La fuerza aplicada sobre la valvula, de 0% (valvula cerrada) a 100% (apertura maxima). Controla directamente el caudal de aerosol. Presion parcial (~60-80%) da lineas mas controladas que la presion total en trabajos de precision.' },
        { term: 'Distancia al muro (D)', definition: 'La separacion entre la boquilla del cap y la superficie. A 2-3cm: trazo concentrado y saturado, riesgo de goteo. A 10-15cm: trazo normal de trabajo. A 20-30cm: overspray difuminado. A 40+cm: velo casi imperceptible. Cada cap tiene su "zona optima" especifica.' },
        { term: 'Angulo de inclinacion (A)', definition: 'La inclinacion del bote respecto al muro, de 90 grados (perpendicular) a 30 grados (casi paralelo). El angulo afecta la forma del patron de atomizacion y la distribucion del pigmento en el soporte. Angulo de 45 grados es el estandar para degradados y fades.' },
        { term: 'Velocidad de desplazamiento (V)', definition: 'La rapidez del movimiento horizontal o vertical de la mano. Velocidad lenta = mayor deposito de pigmento. Velocidad rapida = menor deposito, trazo mas sutil. La velocidad debe ser constante a lo largo de toda la linea para un resultado homogeneo.' },
      ]},
      { type: 'heading', content: 'Los 3 Defectos del Principiante y Su Correccion' },
      {
        type: 'text',
        content: 'Los errores de can control en principiantes son siempre los mismos y tienen siempre la misma causa: no haber calibrado las cuatro variables entre si. Identificar el error propio es el primer paso para corregirlo. El diagnostico es directo: si sabes cual de los cuatro parametros esta mal ajustado, tienes la solucion en la mano.'
      },
      { type: 'comparison', content: 'Diagnostico de errores de can control', tableData: {
        header: ['Error', 'Causa raiz', 'Correccion especifica'],
        rows: [
          ['Goteo (chorreon)', 'D demasiado corta + V demasiado lenta + P alta', 'Alejar el bote 5cm. Acelerar el movimiento. Si persiste: reducir presion al 70%.'],
          ['Trazo palido y granulado', 'D excesiva + V demasiado rapida + P insuficiente', 'Acercar el bote a la zona optima del cap. Reducir velocidad. Aumentar presion gradualmente.'],
          ['Bordes de rebaba / "overspray sucio"', 'D correcta pero A perpendicular en vez de paralela al movimiento', 'Inclinar ligeramente el bote en la direccion del movimiento (unos 15 grados). El chorro adelanta el trazo y el sobrante cae fuera del trazo activo.'],
          ['Trazo de grosor irregular', 'V no constante: aceleraciones y frenadas durante el trazo', 'Practica el trazo en el aire (sin pintar) hasta que el movimiento sea metronomico. Luego aplica al muro.'],
        ]
      }},
      { type: 'heading', content: 'Protocolo de Calentamiento: Siempre Antes de la Pieza' },
      {
        type: 'text',
        content: 'El calentamiento no es opcional: es el ritual que conecta el cuerpo y la mente con el instrumento antes de cualquier trabajo serio. Un deportista de alto nivel no compite sin calentamiento muscular previo; un writer profesional no afronta una pieza compleja sin haber ejecutado primero sus ejercicios de can control. El calentamiento cumple tres funciones: activa la precision motora fina de los dedos, establece la "zona optima" del bote y el cap concretos de ese dia (que puede variar por temperatura ambiente, nivel de gas, desgaste del cap), y prepara psicologicamente al writer para el nivel de atencion que requiere el trabajo fino.'
      },
      { type: 'practice_routine', content: 'Protocolo de calentamiento estandar (15 minutos)', routineItems: [
        { step: 'Ejercicio 1 — Puntos de precision', duration: '5 minutos', notes: 'Sobre carton, practica puntos de 5mm de diametro con el cap Skinny. Objetivo: que todos los puntos tengan el mismo diametro y no gotee ninguno. Cap a 3cm del carton, impulso rapido y breve de presion.' },
        { step: 'Ejercicio 2 — Rectas infinitas', duration: '5 minutos', notes: 'Lineas horizontales perfectamente paralelas entre si, de extremo a extremo del carton, separadas 2cm. Velocidad constante. Evalua: grosor uniforme, sin aceleraciones visibles, bordes limpios.' },
        { step: 'Ejercicio 3 — Circulos y cuadrados', duration: '5 minutos', notes: 'Circulos de 10cm de diametro y cuadrados de 10cm de lado. Primero lento (maximo control), luego a velocidad media, luego rapido. El circulo es el ejercicio mas dificil: requiere coordinar el movimiento de todo el brazo con la presion constante del dedo.' },
      ]},
      {
        type: 'text',
        content: 'El ejercicio de circulos y cuadrados es el test de nivel mas honesto que existe en el can control. Para trazar un circulo perfecto con aerosol, el writer debe coordinar simultaneamente el movimiento circular del brazo (desde el hombro, no desde la muneca), la presion constante del dedo durante toda la trayectoria, y la velocidad uniforme en cada punto de la curva, incluyendo los tramos donde el movimiento cambia de direccion. Si el circulo queda ovalado, la velocidad no era constante. Si queda con el grosor variable, la presion cambio. Si queda abierto, el movimiento de retorno no fue preciso. El circulo no miente.'
      },
      { type: 'formula', content: 'Formula de la zona optima de trabajo', formula: 'Zona Optima = [ D_minima (primer goteo) + 3cm ] hasta [ D_maxima (primer overspray visible) - 3cm ]. Cada combinacion bote+cap+temperatura tiene su propia zona optima. El calentamiento diario la calibra.' },
      {
        type: 'tip',
        content: 'TECNICA AVANZADA: El "trazo de entrada" de una linea debe empezar FUERA del area de trabajo, con la lata ya en movimiento a la velocidad correcta ANTES de llegar al punto de inicio. Igual que el pianista ataca la nota con el movimiento ya iniciado, no desde el reposo. Si arrancas el movimiento justo en el punto de inicio, el trazo tendra inevitablemente una acumulacion de pigmento al principio (rebaba de arranque). Llama a este patron "entrada en carrerilla".'
      },
      {
        type: 'exercise',
        content: 'EJERCICIO DE CALIBRACION (hacer una vez con cada bote nuevo): Dibuja 7 franjas verticales paralelas a distancias de 2, 5, 10, 15, 20, 30 y 40 cm del carton, misma velocidad, misma presion. Mide el ancho real de cada franja y fotografialas. Esta es tu tabla personal de comportamiento para esa combinacion bote+cap. Guarda la foto en el movil como referencia permanente.'
      },
      {
        type: 'warning',
        content: 'El can control no puede aprenderse viendo videos ni leyendo teoría. Solo se desarrolla con la lata en la mano, en carton, repitiendo los ejercicios hasta que los ajustes de las 4 variables sean instintivos. El tiempo minimo realista para desarrollar can control funcional es 3-4 semanas de practica diaria de 30 minutos. Intentar pintar piezas serias antes de ese umbral es una inversion de tiempo ineficiente: los errores tecnicos contaminan el aprendizaje del diseno.'
      }
    ],
    resources: [
      { type: 'video', title: 'Can Control Tutorial - Las 4 variables del aerosol', url: 'https://www.youtube.com/watch?v=aFmHkQVi9yA', description: 'Control del can: presion, distancia, angulo y velocidad como sistema integral' }
    ]
  },

  {
    id: 'graffiti-muralismo-gran-formato',
    title: 'Muralismo a Gran Formato',
    description: 'Metodologia completa para escalar disenos al muro: sistema de cuadricula, metodo doodle grid, proyeccion y las 7 fases de ejecucion profesional.',
    duration: '55 min',
    xpReward: 110,
    level: 'King',
    category: 'profesional',
    prerequisites: ['graffiti-tecnicas-avanzadas'],
    estimatedPracticeTime: 'Aplicar en cada proyecto mural real',
    content: [
      { type: 'heading', content: 'Del Boceto al Muro: La Ingenieria del Escalado' },
      { type: 'diagram', content: 'Como pintar murales - Metodologia profesional de gran formato', imageUrl: 'https://img.youtube.com/vi/v2fWNjlXJGU/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'Pintar un mural de 20 metros cuadrados sin metodologia es un camino seguro al fracaso o, en el mejor caso, a un resultado inconsistente con el boceto original. La diferencia entre el muralista amateur y el profesional no esta solo en la habilidad tecnica con el aerosol: esta en la metodologia de escalado. Un boceto de 20x30 cm tiene proporciones, relaciones de tamano y distribuciones de peso visual que deben preservarse al escalarse a 4x5 metros. Sin un sistema preciso, las cabezas quedan demasiado grandes, las letras se desequilibran, y los espacios negativos desaparecen o se expanden de manera no intencionada.'
      },
      { type: 'video_embed', content: 'Tecnica profesional para murales de gran formato', videoId: 'v2fWNjlXJGU' },
      {
        type: 'text',
        content: 'Existen tres metodos principales para transferir un diseno al muro: el sistema de cuadricula clasico, el metodo del doodle grid, y la proyeccion. Cada uno tiene ventajas especificas segun el contexto: el tamano del muro, la disponibilidad de electricidad, el tiempo disponible, y el nivel de precision requerido por el diseno. Un muralista profesional domina los tres y elige el mas apropiado para cada proyecto.'
      },
      { type: 'list', content: 'Los 3 metodos de escalado y cuando usar cada uno:', items: [
        'Cuadricula clasica: Para disenos geometricos y lettering. Rapido, no requiere electricidad. Funciona en cualquier superficie y cualquier tamano.',
        'Doodle grid (cuadricula de boceto): Para disenos organicos o figurativos complejos donde la cuadricula rigida distorsiona la fluidez. El grid se dibuja en el boceto Y en el muro con tiza.',
        'Proyeccion: Para el maximo de precision en disenos muy detallados o fotorrealistas. Requiere proyector y oscuridad relativa. Ideal para murales interiores o trabajo nocturno.'
      ]},
      { type: 'heading', content: 'Metodo 1: Sistema de Cuadricula' },
      {
        type: 'text',
        content: 'El sistema de cuadricula es el metodo mas antiguo y fiable de escalado en la historia del arte. Alberto Durero lo describio en el siglo XVI en su Underweysung der Messung. Los muralistas del Renacimiento italiano lo usaban para transferir cartones preparatorios a paredes de 100 metros cuadrados con precision centimetrica. Hoy los writers lo usan para exactamente lo mismo: convertir un boceto de blackbook en un mural de varios metros.'
      },
      {
        type: 'text',
        content: 'El procedimiento es matematicamente simple. Sobre el boceto original, dibuja con lapiz una cuadricula de cuadros iguales (por ejemplo, cuadros de 2cm). Cuenta los cuadros horizontal y verticalmente. En el muro, dibuja con tiza o aerosol diluido una cuadricula proporcional donde cada cuadro equivale al tamano correspondiente al escalado deseado (por ejemplo, si quieres un mural 10 veces mayor, cada cuadro del muro mide 20cm). Luego reproduce el contenido de cada cuadro del boceto en el cuadro correspondiente del muro. El ojo solo tiene que gestionar un cuadro a la vez, no la imagen completa, lo que hace el escalado enormemente mas preciso y manejable.'
      },
      { type: 'formula', content: 'Formula de escalado para cuadricula', formula: 'Factor de escala = Dimension mural / Dimension boceto\nEjemplo: Boceto 30cm ancho → Muro 300cm ancho → Factor = 10x\nSi el boceto tiene cuadros de 2cm → Cuadros del muro = 2cm × 10 = 20cm\nVerificar: Numero de cuadros igual en boceto y muro (15 columnas × 10 filas, por ejemplo).' },
      { type: 'heading', content: 'Metodo 2: Doodle Grid (Para Disenos Organicos)' },
      {
        type: 'text',
        content: 'El doodle grid es una variante del sistema de cuadricula pensada especificamente para disenos con formas organicas donde la cuadricula regular produce un efecto de "cortar" la imagen en trozos demasiado geometricos que dificultan la reproduccion fluida de curvas. En el doodle grid, la cuadricula no es una malla regular: son lineas de referencia dibujadas siguiendo los contornos principales del diseno (la silueta de un personaje, las curvas de las letras, los ejes de simetria de la composicion). Estas lineas de referencia se trasladan al muro con tiza, proporcionando los mismos puntos de anclaje pero respetando mejor la logica organica del diseno.'
      },
      {
        type: 'text',
        content: 'Los muralistas de personajes figurativos (retratos, animales, cuerpos humanos) prefieren el doodle grid porque les permite marcar puntos de referencia criticos: la linea del ojo, el contorno de la mandibula, el eje central del torso, los puntos de articulacion de los brazos. Con estas referencias en el muro, el artista puede dibujar las formas curvas libremente entre los puntos de anclaje, manteniendo las proporciones sin quedar encorsetado por una malla rigida que a menudo interfiere visualmente con el proceso de boceto en el muro.'
      },
      { type: 'heading', content: 'Metodo 3: Proyeccion' },
      {
        type: 'text',
        content: 'La proyeccion es el metodo mas preciso disponible para transferir un diseno a un muro. Un proyector de video conectado a un ordenador o movil proyecta el boceto digital sobre la superficie del muro, y el artista simplemente traza los contornos proyectados con aerosol o marcador. El resultado es un nivel de precision que ninguna cuadricula manual puede igualar, especialmente en disenos fotorrealistas o con proporciones anatomicas muy especificas.'
      },
      {
        type: 'text',
        content: 'La proyeccion tiene dos limitaciones practicas importantes. Primero, requiere oscuridad relativa para que la imagen proyectada sea visible sobre el muro: en exterior de dia, es inutilizable. Esto limita su uso a interiores o a trabajos nocturnos. Segundo, produce una dependencia que puede debilitar el desarrollo de la capacidad de boceto libre: algunos muralistas que empiezan usando siempre proyeccion nunca desarrollan la habilidad de escalar disenos sin ella. La recomendacion es usarla como herramienta ocasional para proyectos de maxima exigencia, no como sustituto permanente de las habilidades de escalado manual.'
      },
      { type: 'heading', content: 'Las 7 Fases de Ejecucion de un Mural Profesional' },
      {
        type: 'text',
        content: 'Un mural profesional no se ejecuta en una sola fase de "pintar". Se ejecuta en un proceso estructurado de capas que construye la obra de lo general a lo particular, de lo opaco a lo transparente, de lo estructural a lo decorativo. Este orden no es arbitrario: cada fase crea las condiciones optimas para la siguiente. Saltarse fases o invertir el orden compromete el resultado final de manera que frecuentemente no puede corregirse sin repintar todo desde cero.'
      },
      { type: 'practice_routine', content: 'Las 7 fases del mural profesional', routineItems: [
        { step: 'Fase 1 - Preparacion y imprimacion', duration: 'Variable (1-4 horas segun tamano)', notes: 'Lijar superficies rugosas, tapar grietas, limpiar suciedad y grasa. Aplicar imprimacion blanca (pliolite o similar para exterior). Sin este paso, los colores del aerosol no adhieren correctamente y la durabilidad se reduce drasticamente.' },
        { step: 'Fase 2 - Fondo (background)', duration: 'Variable', notes: 'Aplicar el color o degradado del fondo. El fondo cubre toda la superficie y establece el "tono" de la luz ambiental de toda la composicion. Debe secar completamente antes de la fase 3.' },
        { step: 'Fase 3 - Sketch en el muro', duration: 'Variable (30min - 2h)', notes: 'Transferir el diseno al muro usando el metodo elegido (cuadricula, doodle grid o proyeccion). El sketch se ejecuta con aerosol gris o negro muy diluido (a maxima distancia, presion minima) o con tiza. Este paso establece las proporciones definitivas antes de comprometerse con colores.' },
        { step: 'Fase 4 - Rellenos primarios (fills)', duration: 'Variable (la mas larga)', notes: 'Aplicar los colores principales de relleno de manera plana, de dentro hacia afuera. Empezar siempre por los elementos del fondo (atras) y avanzar hacia el frente. Nunca empezar por los detalles: los rellenos planos primero.' },
        { step: 'Fase 5 - Modelado y volumen', duration: 'Variable', notes: 'Anadir sombras, degradados y transiciones de color para crear profundidad y volumen. Aplicar la tecnica del fade para las transiciones. Este paso transforma los rellenos planos en formas tridimensionales.' },
        { step: 'Fase 6 - Detalles y outlines', duration: 'Variable (alta concentracion)', notes: 'Outlines finales con cap skinny, highlights blancos en aristas convexas, texturas de detalle, ojos, facciones. Este es el paso de maxima precision y el que mas tiempo por metro cuadrado requiere.' },
        { step: 'Fase 7 - Barniz protector', duration: '1-2 horas', notes: 'Aplicar barniz anti-UV para exterior (Pintyplus Tech Barniz o similar) en dos manos cruzadas. El barniz protege de la decoloracion por UV, la lluvia acida y el graffiti vandal (hace la superficie mas facil de limpiar). Sin barniz, un mural exterior pierde el 30-40% de su calidad de color en 2 anos.' },
      ]},
      {
        type: 'text',
        content: 'El trabajo de arriba hacia abajo es una regla de oro en el muralismo que los principiantes con frecuencia ignoran. Siempre empezar por la parte superior del mural y bajar hacia la parte inferior. La razon es practica: el aerosol tiene un overspray (particulas de pintura que flotan en el aire y se depositan mas alla del objetivo). Si pinta la parte inferior primero y luego la superior, el overspray de los colores superiores caera sobre los detalles ya completados de la parte inferior, contaminandolos. Trabajando de arriba a abajo, el overspray solo cae sobre areas que aun no han sido ejecutadas o que seran cubiertas en fases posteriores.'
      },
      { type: 'tip', content: 'Para murales de mas de 5 metros de altura, es fundamental trabajar en secciones horizontales con andamio o plataforma. Nunca trabajar desde escaleras: la inestabilidad de la escalera se transmite directamente a la firmeza del trazo. Un andamio estable donde el artista puede estar de pie y moverse libremente es una inversion que se recupera en calidad y eficiencia.' },
      {
        type: 'exercise',
        content: 'EJERCICIO: Toma un boceto existente (tu nombre en letras o un character pequeno) y aplica el sistema de cuadricula para escalarlo x5. Si el boceto tiene 10cm de ancho, la version escalada debe tener 50cm. Usa papel grande o varias hojas pegadas. Evalua: Donde pierde precision el escalado? Que partes de tu diseno son mas dificiles de reproducir en cuadricula a cuadricula? Esto te indicara donde tu diseno depende demasiado de detalle fino que no funcionara en gran formato.'
      },
      {
        type: 'warning',
        content: 'El mayor error de presupuesto en murales es no incluir el tiempo de preparacion de la superficie en el calculo. Lijar, limpiar e imprimar puede llevar tanto tiempo como pintar el mural mismo, especialmente en superficies exteriores deterioradas. Si cotizas sin contar la preparacion, o la absorbes como "costo propio" para mantener el precio competitivo, estas trabajando gratis durante horas. El presupuesto debe siempre incluir: diagnostico de la superficie, materiales de preparacion, tiempo de preparacion, y en caso necesario, costo de andamio o plataforma elevadora.'
      }
    ],
    resources: [
      { type: 'video', title: 'Como pintar murales paso a paso - Metodologia profesional', url: 'https://www.youtube.com/watch?v=v2fWNjlXJGU', description: 'Proceso completo de muralismo: cuadricula, fases de ejecucion y tecnicas de escalado' }
    ]
  },

  {
    id: 'graffiti-seguridad-laboral',
    title: 'Seguridad Laboral y Toxicologia',
    description: 'Los riesgos reales del aerosol: toxicologia de disolventes, proteccion respiratoria NIOSH y prevencion de lesiones cronicas. Lo que ningun tutorial te dice.',
    duration: '40 min',
    xpReward: 75,
    level: 'King',
    category: 'profesional',
    prerequisites: ['graffiti-quimica-aerosol'],
    estimatedPracticeTime: 'Conocimiento de aplicacion permanente en cada sesion',
    content: [
      { type: 'heading', content: 'El Riesgo que Nadie Menciona en los Tutoriales' },
      { type: 'diagram', content: 'Spray Paint Safety Guide - Proteccion respiratoria para artistas', imageUrl: 'https://img.youtube.com/vi/oHaGmBhv60I/maxresdefault.jpg' },
      {
        type: 'text',
        content: 'Los tutoriales de graffiti en YouTube tienen millones de visualizaciones y cubren con precision tecnica exhaustiva los fades, las perspectivas y los sistemas de color. Casi ninguno dedica mas de un segundo a la seguridad laboral. Esta omision no es inocente: es el resultado de una cultura que romantiza el trabajo en condiciones adversas (paredes sin ventilacion, trabajo nocturno sin proteccion, exposicion cronica a disolventes) como parte de la autenticidad del writing. El resultado documentado de esta cultura es una tasa de enfermedades respiratorias y neurologicas significativamente elevada entre writers veteranos que trabajaron durante anos sin proteccion adecuada.'
      },
      { type: 'video_embed', content: 'Spray Paint Safety - Proteccion respiratoria profesional', videoId: 'oHaGmBhv60I' },
      {
        type: 'text',
        content: 'Los disolventes del aerosol profesional no son "peligrosos si los bebes". Son sustancias quimicas volatiles que se vaporizan instantaneamente al salir del bote y que el sistema respiratorio absorbe de manera eficientisima en cada inhalacion. El tolueno, el xileno y la acetona (los tres disolventes mas comunes en aerosoles de alta gama) tienen umbrales de toxicidad aguda bajos y efectos de toxicidad cronica bien documentados tras exposicion repetida. "Bien documentado" significa que hay estudios clinicos con decenas de miles de casos que muestran exactamente que le pasa al higado, al sistema nervioso y al aparato respiratorio de las personas que trabajan con estos compuestos sin proteccion.'
      },
      { type: 'glossary', content: 'Toxicologia de los tres disolventes principales', glossaryTerms: [
        { term: 'Tolueno (Metilbenceno)', definition: 'COV aromatico, SNC-depresivo, liposoluble. Cruza facilmente la barrera hematoencefalica. Exposicion aguda: euforia transitoria, vertigo, cefalea. Exposicion cronica (trabajo sin mascarilla >3h/semana durante meses): neuropatia periferica, hepatotoxicidad, nefrotoxicidad. TLV-TWA de ACGIH: 20 ppm (80 mg/m3). Algunos botes de aerosol industrial pueden superar los 200 ppm en espacios cerrados.' },
        { term: 'Xileno (Dimetilbenceno)', definition: 'Tres isomeros (o, m, p). Irritante de mucosas en exposicion aguda: ojos, nariz, garganta. Depresion del SNC. Metabolismo hepatico: convierte en acido metilhipurico excretado en orina. Marcador de exposicion: se detecta en analisis de orina. TLV-TWA: 100 ppm. Mas toxico que tolueno en exposicion aguda, pero menos en cronica.' },
        { term: 'Acetona (2-Propanona)', definition: 'La menos neurotoxica de las tres. Buena noticia: metabolito normal del cuerpo humano (cetogenesis). Mala noticia: es el disolvente de mayor volatilidad y el que mas rapidamente satura el aire en espacios cerrados. TLV-TWA: 250 ppm. Irritante ocular y de vias respiratorias superiores en concentraciones moderadas.' },
      ]},
      { type: 'heading', content: 'Proteccion Respiratoria: Que Realmente Funciona' },
      {
        type: 'text',
        content: 'Existe una confusion muy extendida en la comunidad writer entre los diferentes tipos de mascarillas, que lleva a muchos artistas a creer que estan protegidos cuando en realidad no lo estan. Una mascarilla quirurgica de papel o tela (las que se usaron masivamente durante la pandemia de COVID-19) filtra particulas mecanicas (polvo, esporas, gotitas de agua) pero NO filtra vapores quimicos organicos. Los vapores de tolueno, xileno y acetona son moleculas gaseosas infinitamente mas pequenas que cualquier particula filtrable por fibras mecanicas. Atraviesan la mascarilla quirurgica como si no existiera. Llevar una mascarilla quirurgica mientras pintas con aerosol es peor que no llevar nada, porque da falsa sensacion de proteccion.'
      },
      {
        type: 'text',
        content: 'La proteccion respiratoria real contra vapores organicos requiere cartuchos de carbon activado especificos para compuestos organicos volatiles (COV). El carbon activado tiene una superficie especifica enorme (hasta 1500 m2 por gramo) que atrapa las moleculas organicas por adsorcion. Los cartuchos NIOSH tipo OV (Organic Vapor) o combinados OV/P100 son el estandar de la industria para trabajos con disolventes. El filtro P100 anadido retiene adicionalmente las particulas de pigmento en suspension (que aunque menos toxicas que los vapores, pueden causar silicosis y enfermedades pulmonares cronicas con exposicion repetida).'
      },
      { type: 'comparison', content: 'Tipos de proteccion respiratoria: que protege y que no', tableData: {
        header: ['Tipo de mascarilla', 'Protege contra vapores organicos?', 'Protege contra particulas de pigmento?', 'Uso recomendado'],
        rows: [
          ['Mascarilla quirurgica (papel/tela)', 'NO. Completamente ineficaz.', 'Minimo: grandes particulas solo.', 'Infecciones respiratorias. Inutil con aerosol.'],
          ['FFP2/KN95 de filtracion mecanica', 'NO. No contiene carbon activado.', 'Si, filtra >94% de particulas >0.4 micras.', 'Polvo de lijado. No para vapores quimicos.'],
          ['Mascarilla media cara + cartucho OV', 'SI. Carbon activado filtra COV eficazmente.', 'Parcial, segun cartucho.', 'Trabajo con aerosol en espacios semiabiertos.'],
          ['Mascarilla media cara + cartucho OV/P100', 'SI. Maxima proteccion combinada.', 'SI. >99.97% de particulas.', 'ESTANDAR RECOMENDADO para trabajo profesional con aerosol.'],
          ['Mascarilla cara completa + OV/P100', 'SI. + proteccion ocular integrada.', 'SI.', 'Espacios muy cerrados, pinturas de alta toxicidad, trabajo prolongado.'],
        ]
      }},
      { type: 'heading', content: 'La Prueba de Ajuste: El Paso que Todos Omiten' },
      {
        type: 'text',
        content: 'Comprar la mascarilla correcta es el primer paso, pero no el ultimo. Una mascarilla con el cartucho OV/P100 correcto pero con un ajuste deficiente al rostro es casi tan inutil como no llevar mascarilla. El aire siempre encuentra el camino de menor resistencia: si hay una fuga entre la mascarilla y la piel de la cara, el 100% del vapor organico tomara ese camino en lugar de pasar por el carbon activado del cartucho. Esta fuga es indetectable sin una prueba de ajuste activa.'
      },
      { type: 'practice_routine', content: 'Prueba de ajuste (seal test) - 2 minutos antes de cada uso', routineItems: [
        { step: 'Test de presion positiva', duration: '30 segundos', notes: 'Cubre las salidas de exhalacion con las palmas. Exhala suavemente. Si la mascarilla se infla ligeramente y no escapa aire por los bordes, el ajuste es correcto. Si sientes aire salir por alguna zona del borde, ajusta las correas o recoloca la mascarilla.' },
        { step: 'Test de presion negativa', duration: '30 segundos', notes: 'Cubre los cartuchos/entrada de aire con las palmas. Inhala suavemente. La mascarilla debe "colapsarse" ligeramente hacia tu cara. Si sientes que entra aire por los bordes sin pasar por los cartuchos, hay una fuga. Ajusta y repite.' },
        { step: 'Verificacion de posicion', duration: '30 segundos', notes: 'El borde inferior de la mascarilla debe cubrir la barbilla completamente. El clip nasal metalico debe estar adaptado exactamente al contorno de tu nariz (usar ambas manos para moldearlo, nunca solo una). Las correas superiores e inferiores deben estar a igual tension.' },
      ]},
      { type: 'heading', content: 'Proteccion Dermica y Ergonomia' },
      {
        type: 'text',
        content: 'Los disolventes organicos penetran facilmente la piel intacta. La exposicion dermica cronica a tolueno y xileno produce dermatitis de contacto, que en fases avanzadas puede convertirse en eccema profesional cronificado. Los writers con anos de experiencia frecuentemente muestran enrojecimiento, sequedad extrema y descamacion en manos, munecas y antebrazos, zonas tipicamente expuestas durante el trabajo. La solucion es simple: guantes de nitrilo de al menos 0.2mm de espesor. El latex natural no es suficiente contra disolventes aromaticos: el tolueno lo atraviesa en menos de 30 minutos. Los guantes de nitrilo de calidad industrial tienen un tiempo de permeacion superior a 4 horas para tolueno y xileno.'
      },
      { type: 'list', content: 'Equipamiento de proteccion personal completo para muralista:', items: [
        'Mascarilla media cara 3M o Moldex con cartuchos OV/P100: proteccion respiratoria completa',
        'Guantes de nitrilo industrial >0.2mm: proteccion contra disolventes dermicos',
        'Gafas de seguridad (no gafas de sol): proteccion ocular contra overspray y salpicaduras',
        'Ropa de trabajo manga larga: minimizar la superficie de piel expuesta al overspray',
        'Calzado cerrado y resistente: las latas vacias pesan y ruedan',
        'Sunscreen en zonas expuestas si trabajo exterior prolongado (5+ horas)'
      ]},
      { type: 'heading', content: 'Espacios de Trabajo: Ventilacion como Prioridad' },
      {
        type: 'text',
        content: 'La ventilacion no es un extra de comodidad: es la variable mas importante de la seguridad en el trabajo con aerosol. En exterior con viento natural, la concentracion de vapores organicos en el aire circundante del writer raramente supera el TLV (threshold limit value) de seguridad para tolueno y xileno, incluso sin mascarilla. En interior sin ventilacion, pintando durante una hora con aerosol de alta gama, la concentracion de vapores puede superar el TLV en 3-5x en un espacio de 50m2. La mascarilla OV/P100 es imprescindible en esas condiciones, pero la ventilacion activa (puertas y ventanas abiertas, ventilador orientado a empujar el aire hacia afuera) es la primera medida de reduccion del riesgo.'
      },
      {
        type: 'text',
        content: 'La ventilacion cruzada (entrada de aire fresco por un lado del espacio, salida del aire contaminado por el lado opuesto) es significativamente mas efectiva que la ventilacion unilateral. Con ventilacion cruzada activa y mascarilla OV/P100, el trabajo en interiores de tamano medio (30-80m2) puede realizarse con un nivel de exposicion aceptable. Sin ninguno de los dos elementos, el riesgo aumenta de manera no lineal con el tiempo de trabajo.'
      },
      {
        type: 'quote',
        content: '"He visto a writers veteranos con 20 anos de carrera que no pueden subir un tramo de escaleras sin quedarse sin aliento. No es genetica: es el resultado de 20 anos de pintar sin mascarilla en espacios cerrados." - Statement anonimo en un foro de arte urbano europeo'
      },
      {
        type: 'tip',
        content: 'Los cartuchos OV/P100 tienen una vida util limitada. La mayoria de fabricantes (3M, Moldex, Honeywell) indica que los cartuchos deben reemplazarse cada 40 horas de uso o cada 6 meses desde que se abre el envase (lo que ocurra primero). Un cartucho saturado no filtra: el carbon activado ha alcanzado su capacidad de adsorcion y los vapores pasan sin ser atrapados. El olor a disolvente a traves de la mascarilla es la senal de que el cartucho esta saturado y debe reemplazarse inmediatamente.'
      },
      {
        type: 'exercise',
        content: 'AUDITORIA DE SEGURIDAD: Analiza tu propio entorno de trabajo habitual. Contesta: (1) Donde pinto habitualmente? (ventilacion disponible). (2) Que mascarilla uso actualmente? (tipo y cartucho). (3) Cuanto tiempo llevo de trabajo por sesion sin mascarilla? Basandote en el contenido de esta leccion, identifica los 2-3 cambios mas urgentes que debes hacer en tu protocolo de seguridad. Hazlos antes de tu proxima sesion.'
      },
      {
        type: 'warning',
        content: 'Los sintomas de exposicion aguda a disolventes (mareo, dolor de cabeza, nauseas, sensacion de euforia o "colocado") no son senales de que "el trabajo va bien": son senales de intoxicacion activa del sistema nervioso. Si experimentas alguno de estos sintomas mientras trabajas, detente inmediatamente, sal al exterior, respira aire fresco durante 10-15 minutos. Si los sintomas no mejoran en 20 minutos, busca atencion medica. La "resistencia" a los efectos que desarrollan algunos writers con anos de exposicion NO indica que el cuerpo se haya adaptado: indica que el umbral de percepcion de los sintomas se ha elevado debido al dano neurologico acumulado.'
      }
    ],
    resources: [
      { type: 'video', title: 'Spray Paint Safety - Respiratory Protection for Artists', url: 'https://www.youtube.com/watch?v=oHaGmBhv60I', description: 'Seguridad laboral: mascarillas NIOSH, toxicologia de disolventes y protocolo de proteccion' },
      { type: 'document', title: '3M OV/P100 Respirator Guide', url: 'https://www.3m.com/3M/en_US/safety-centers-of-expertise-us/respiratory-protection/', description: 'Guia tecnica de proteccion respiratoria 3M' }
    ]
  }
]

// Merge all lessons into single export array
const ALL_GRAFFITI_LESSONS: Lesson[] = [...GRAFFITI_LESSONS, ...GRAFFITI_LESSONS_ADVANCED]

export function getGraffitiLessons(): Lesson[] {
  return ALL_GRAFFITI_LESSONS
}

export function getGraffitiLessonById(id: string): Lesson | undefined {
  return ALL_GRAFFITI_LESSONS.find(l => l.id === id)
}
