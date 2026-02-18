// Hip Hop for Life - Tu Guia en la Cultura

export type RankLevel = 'Toy' | 'Writer' | 'King' | 'Legend';

export interface LevelRequirement {
  rank: RankLevel;
  pointsRequired: number;
  description: string;
  skills: string[];
}

export interface HipHopBranch {
  id: string;
  title: string;
  emoji: string;
  description: string;
  subBranches: string[];
  levels: LevelRequirement[];
  color: string;
}

export const BRANCHES: HipHopBranch[] = [
  {
    id: 'mcing',
    title: 'MCing',
    emoji: '🎤',
    description: 'El microfono es tu herramienta. El flow es tu firma. Aprende a construir barras que impacten y a dominar la metrica.',
    subBranches: ['Flow', 'Escritura', 'Freestyle', 'Punchlines', 'Storytelling', 'Battle Rap'],
    color: 'from-red-600 to-red-800',
    levels: [
      {
        rank: 'Toy',
        pointsRequired: 0,
        description: 'Empiezas a escribir tus primeras barras',
        skills: ['Entender la estructura de 16 barras', 'Conocer que es una rima', 'Escribir tu primera letra', 'Control de respiracion basico']
      },
      {
        rank: 'Writer',
        pointsRequired: 500,
        description: 'Tu pluma tiene peso y tu flow es reconocible',
        skills: ['Rimar sobre beats en compas', 'Freestyle basico', 'Doble tempo', 'Figuras retoricas', 'Punchlines']
      },
      {
        rank: 'King',
        pointsRequired: 2000,
        description: 'Dominas el arte y respetas las raices',
        skills: ['Versatilidad de flows', 'Presencia escenica', 'Conocimiento historico', 'Creacion de conceptos unicos']
      },
      {
        rank: 'Legend',
        pointsRequired: 5000,
        description: 'Eres leyenda. Tu palabra es ley.',
        skills: ['Dominio total del freestyle', 'Mentoria a nuevos MCs', 'Innovacion lirica', 'Legado cultural']
      }
    ]
  },
  {
    id: 'djing',
    title: 'DJing',
    emoji: '🎧',
    description: 'Todo empezo con dos platos y un mixer. Descubre como el DJ construye el paisaje sonoro sobre el que todo existe.',
    subBranches: ['Scratch', 'Beatjuggling', 'Mixing', 'Beat Making', 'Sampling', 'Controllerism'],
    color: 'from-blue-600 to-blue-800',
    levels: [
      {
        rank: 'Toy',
        pointsRequired: 0,
        description: 'Conoces los equipos basicos',
        skills: ['Identificar partes del setup', 'Primer contacto con vinilos', 'Entender BPM', 'Baby scratch']
      },
      {
        rank: 'Writer',
        pointsRequired: 500,
        description: 'El scratch es tu lenguaje',
        skills: ['Beatmatching manual', 'Scratches intermedios', 'Transiciones limpias', 'Leer a la multitud']
      },
      {
        rank: 'King',
        pointsRequired: 2000,
        description: 'Dominas el arte del vinilo',
        skills: ['Beatjuggling', 'Crab scratch', 'Crear routines', 'Notacion de scratch']
      },
      {
        rank: 'Legend',
        pointsRequired: 5000,
        description: 'Eres un virtuoso de los platos',
        skills: ['Turntablism avanzado', 'Creacion de sets conceptuales', 'Innovacion tecnica', 'Mentoria']
      }
    ]
  },
  {
    id: 'breaking',
    title: 'Breaking',
    emoji: '🕺',
    description: 'Toprock, footwork, power moves, freeze. Cada movimiento cuenta una historia. El breaking es conversacion sin palabras.',
    subBranches: ['Toprock', 'Footwork', 'Power Moves', 'Freezes', 'Drops', 'Transitions'],
    color: 'from-green-600 to-green-800',
    levels: [
      {
        rank: 'Toy',
        pointsRequired: 0,
        description: 'Das tus primeros pasos',
        skills: ['Toprock basico', 'Indian step', 'Escuchar los breaks', '6-step']
      },
      {
        rank: 'Writer',
        pointsRequired: 500,
        description: 'Tienes tu propio estilo y combos fluidos',
        skills: ['3-step', 'Baby freeze', 'Power moves basicos', 'Musicalidad']
      },
      {
        rank: 'King',
        pointsRequired: 2000,
        description: 'Conoces la historia y dominas el cypher',
        skills: ['Windmill', 'Flare', 'Originalidad en battles', 'Signature moves']
      },
      {
        rank: 'Legend',
        pointsRequired: 5000,
        description: 'Eres un B-boy/B-girl legendario',
        skills: ['Dominio de cyphers', 'Influencia en la comunidad', 'Innovacion de movimientos', 'Mentoria']
      }
    ]
  },
  {
    id: 'graffiti',
    title: 'Graffiti',
    emoji: '🎨',
    description: 'Desde el tag hasta el mural. El graffiti es identidad visual, territorio marcado, grito silencioso en las paredes.',
    subBranches: ['Tagging', 'Throw-ups', 'Piezas', 'Wildstyle', 'Characters', 'Murales'],
    color: 'from-purple-600 to-purple-800',
    levels: [
      {
        rank: 'Toy',
        pointsRequired: 0,
        description: 'Disenas tu primer tag',
        skills: ['Crear tu nombre', 'Control basico del spray', 'Conocer los caps', 'Bocetos en blackbook']
      },
      {
        rank: 'Writer',
        pointsRequired: 500,
        description: 'Eres reconocido en tu zona',
        skills: ['Throw-ups', 'Piezas con colores', 'Outlines limpios', 'Conocer crews']
      },
      {
        rank: 'King',
        pointsRequired: 2000,
        description: 'Tu nombre tiene historia y respeto',
        skills: ['Wildstyle', 'Characters', 'Respeto en la escena', 'Teoria del color avanzada']
      },
      {
        rank: 'Legend',
        pointsRequired: 5000,
        description: 'Eres All City King',
        skills: ['Murales conceptuales', 'Innovacion estilistica', 'Legado en la cultura', 'Mentoria']
      }
    ]
  },
  {
    id: 'knowledge',
    title: 'Conocimiento',
    emoji: '📚',
    description: 'Sin conocimiento, todo lo demas es entretenimiento. La historia, la Zulu Nation, el porque detras del que.',
    subBranches: ['Historia', 'Peace', 'Love', 'Unity', 'Having Fun', 'Activismo'],
    color: 'from-yellow-600 to-yellow-700',
    levels: [
      {
        rank: 'Toy',
        pointsRequired: 0,
        description: 'Descubres las raices',
        skills: ['Conocer los origenes en el Bronx', 'Los padres fundadores', 'Que significa Hip Hop', 'Los 4 elementos']
      },
      {
        rank: 'Writer',
        pointsRequired: 500,
        description: 'Vives los valores y entiendes la cultura',
        skills: ['Historia de cada elemento', 'Crews legendarias', 'Peace, Love, Unity', 'Impacto social']
      },
      {
        rank: 'King',
        pointsRequired: 2000,
        description: 'Eres guardian de la cultura',
        skills: ['Conexion global del movimiento', 'Hip Hop como herramienta social', 'Preservacion historica', 'Zulu Nation']
      },
      {
        rank: 'Legend',
        pointsRequired: 5000,
        description: 'Eres un embajador del Hip Hop',
        skills: ['Mentoria activa', 'Contribucion a la comunidad', 'Legado cultural', 'Documentacion y archivo']
      }
    ]
  },
  {
    id: 'production',
    title: 'Produccion',
    emoji: '🎹',
    description: 'El beatmaker es el arquitecto invisible. Sampling, sintesis, secuenciacion. Construye la base sobre la que todo se mueve.',
    subBranches: ['Sampling', 'Beat Making', 'Sound Design', 'Mixing', 'Mastering', 'DAW'],
    color: 'from-gray-400 to-gray-600',
    levels: [
      {
        rank: 'Toy',
        pointsRequired: 0,
        description: 'Conoces tu DAW',
        skills: ['Navegacion basica del DAW', 'Conceptos de audio digital', 'Primer patron de drums', 'Programacion de 808s']
      },
      {
        rank: 'Writer',
        pointsRequired: 500,
        description: 'Tu sonido tiene identidad',
        skills: ['Sampling basico', 'Melodias y arreglos', 'Sound design', 'Mezcla basica']
      },
      {
        rank: 'King',
        pointsRequired: 2000,
        description: 'Dominas la produccion profesional',
        skills: ['Mezcla avanzada', 'Colaboracion profesional', 'Sampling creativo', 'Grabacion de voces']
      },
      {
        rank: 'Legend',
        pointsRequired: 5000,
        description: 'Eres un productor legendario',
        skills: ['Mastering', 'Workflow optimizado', 'Sonido unico reconocible', 'Mentoria']
      }
    ]
  }
];

// Datos para Pasapalabra Hip Hop
export interface PasapalabraQuestion {
  letter: string;
  question: string;
  answer: string;
  hint?: string;
}

export const PASAPALABRA_QUESTIONS: PasapalabraQuestion[] = [
  { letter: 'A', question: 'Productor legendario conocido como "The ___", ha trabajado con Nas y Mobb Deep', answer: 'alchemist', hint: 'Relacionado con la quimica medieval' },
  { letter: 'B', question: 'Lugar de nacimiento del Hip Hop en Nueva York', answer: 'bronx', hint: 'Un borough de NYC' },
  { letter: 'C', question: 'Circulo donde los B-boys bailan y compiten', answer: 'cypher', hint: 'Tambien se usa en freestyle' },
  { letter: 'D', question: 'Persona que pone musica en una fiesta, uno de los 4 elementos', answer: 'dj', hint: 'Disc Jockey' },
  { letter: 'E', question: 'Otro nombre para un MC o rapero', answer: 'emcee', hint: 'Maestro de ceremonias' },
  { letter: 'F', question: 'La manera en que un MC entrega sus rimas sobre el beat', answer: 'flow', hint: 'Ritmo y cadencia' },
  { letter: 'G', question: 'Arte urbano con spray, uno de los 4 elementos', answer: 'graffiti', hint: 'Se hace en paredes' },
  { letter: 'H', question: 'Cultura que une MCing, DJing, Breaking y Graffiti', answer: 'hiphop', hint: 'Lo que celebramos' },
  { letter: 'I', question: 'Tipo de musica sin voces, solo el beat', answer: 'instrumental', hint: 'Lo que usan para freestyle' },
  { letter: 'J', question: 'Tecnica de DJ donde manipulas dos copias del mismo disco: Beat___', answer: 'juggling', hint: 'Como hacer malabares' },
  { letter: 'K', question: 'DJ considerado padre del Hip Hop: DJ ___ Herc', answer: 'kool', hint: 'Significa "genial" en ingles' },
  { letter: 'L', question: 'La letra de una cancion de rap', answer: 'lyrics', hint: 'Lo que escribe el MC' },
  { letter: 'M', question: 'Persona que presenta y rapea, siglas de Maestro de Ceremonias', answer: 'mc', hint: 'Dos letras' },
  { letter: 'N', question: 'Grupo de Long Island conocido por "Fight The Power": Public Enemy usa el numero...', answer: 'numero', hint: 'Contiene la N, se refiere al #1' },
  { letter: 'O', question: 'Artistas veteranos respetados en la cultura, siglas en ingles', answer: 'og', hint: 'Original Gangster' },
  { letter: 'P', question: 'Linea ingeniosa que golpea fuerte en una batalla', answer: 'punchline', hint: 'El remate del chiste' },
  { letter: 'Q', question: 'Grupo de rap legendario con Q-Tip y Phife Dawg: A Tribe Called ___', answer: 'quest', hint: 'Significa "busqueda"' },
  { letter: 'R', question: 'Repetir palabras o sonidos similares al final de versos', answer: 'rima', hint: 'Base del rap' },
  { letter: 'S', question: 'Tomar un fragmento de otra cancion para crear algo nuevo', answer: 'sample', hint: 'Los productores lo hacen constantemente' },
  { letter: 'T', question: 'Firma personal de un escritor de graffiti', answer: 'tag', hint: 'Lo mas basico del graff' },
  { letter: 'U', question: 'Uno de los valores del Hip Hop junto con Peace y Love', answer: 'unity', hint: 'Estar unidos' },
  { letter: 'V', question: 'Disco de acetato usado por DJs old school', answer: 'vinilo', hint: 'LP, disco negro grande' },
  { letter: 'W', question: 'Estilo de graffiti con letras entrelazadas y complejas', answer: 'wildstyle', hint: 'Estilo salvaje' },
  { letter: 'X', question: 'DJ innovador conocido por tecnicas de scratch: Grand Mixer D.S___', answer: 'xt', hint: 'Dos letras despues de la S' },
  { letter: 'Y', question: 'Expresion de afirmacion y saludo en la cultura Hip Hop', answer: 'yo', hint: 'Hola en jerga urbana' },
  { letter: 'Z', question: 'Zona o territorio que controla una crew de graffiti', answer: 'zona', hint: 'Tu barrio' }
];

// Drinking Game Questions
export interface DrinkingGameCard {
  id: number;
  type: 'question' | 'challenge' | 'rule' | 'everyone';
  text: string;
  drinks: number;
}

export const DRINKING_GAME_CARDS: DrinkingGameCard[] = [
  // PREGUNTAS - Conocimiento Hip Hop
  { id: 1, type: 'question', text: 'Quien es considerado el padre del Hip Hop?', drinks: 2 },
  { id: 2, type: 'question', text: 'Nombra 3 miembros de Wu-Tang Clan', drinks: 2 },
  { id: 3, type: 'question', text: 'En que ano se considera que nacio el Hip Hop?', drinks: 2 },
  { id: 4, type: 'question', text: 'Cuales son los 4 elementos originales del Hip Hop?', drinks: 3 },
  { id: 5, type: 'question', text: 'Que significa MC?', drinks: 1 },
  { id: 6, type: 'question', text: 'En que barrio de NYC nacio el Hip Hop?', drinks: 1 },
  { id: 7, type: 'question', text: 'Quien produjo "Illmatic" de Nas?', drinks: 3 },
  { id: 8, type: 'question', text: 'Que es un "cypher"?', drinks: 1 },
  { id: 9, type: 'question', text: 'Nombra 2 albumes de Tupac', drinks: 2 },
  { id: 10, type: 'question', text: 'Que grupo lanzo "Straight Outta Compton"?', drinks: 1 },
  { id: 11, type: 'question', text: 'Que DJ invento el scratch?', drinks: 3 },
  { id: 12, type: 'question', text: 'Que es un "throwup" en graffiti?', drinks: 2 },
  { id: 13, type: 'question', text: 'Nombra un miembro de Run-DMC', drinks: 1 },
  { id: 14, type: 'question', text: 'Que significa "flow" en el rap?', drinks: 1 },
  { id: 15, type: 'question', text: 'Quien es Grandmaster Flash?', drinks: 2 },
  { id: 16, type: 'question', text: 'Que es el "breakbeat"?', drinks: 2 },
  { id: 17, type: 'question', text: 'Nombra 2 estilos de graffiti', drinks: 2 },
  { id: 18, type: 'question', text: 'Que es la Zulu Nation?', drinks: 3 },

  // RETOS - Actividades Hip Hop
  { id: 19, type: 'challenge', text: 'Haz un freestyle de 4 barras o bebe', drinks: 3 },
  { id: 20, type: 'challenge', text: 'Imita un scratch de DJ o bebe', drinks: 2 },
  { id: 21, type: 'challenge', text: 'Haz un freeze de B-boy por 5 segundos o bebe', drinks: 3 },
  { id: 22, type: 'challenge', text: 'Haz 8 segundos de beatbox o bebe', drinks: 2 },
  { id: 23, type: 'challenge', text: 'Rapea el primer verso de tu cancion favorita o bebe', drinks: 2 },
  { id: 24, type: 'challenge', text: 'Dibuja un tag en 10 segundos (en papel) o bebe', drinks: 2 },
  { id: 25, type: 'challenge', text: 'Haz el toprock mas basico o bebe', drinks: 2 },
  { id: 26, type: 'challenge', text: 'Nombra 5 raperos en 10 segundos o bebe', drinks: 2 },
  { id: 27, type: 'challenge', text: 'Imita la voz de un rapero famoso o bebe', drinks: 2 },
  { id: 28, type: 'challenge', text: 'Canta el hook de una cancion de Hip Hop o bebe', drinks: 1 },
  { id: 29, type: 'challenge', text: 'Haz una rima con el nombre del jugador a tu derecha o bebe', drinks: 2 },
  { id: 30, type: 'challenge', text: 'Nombra el artista de la cancion que suena o bebe el doble', drinks: 3 },
  { id: 31, type: 'challenge', text: 'Cuenta una historia de Hip Hop real en 30 segundos o bebe', drinks: 2 },
  { id: 32, type: 'challenge', text: 'Haz el "Humpty Dance" o cualquier baile old school o bebe', drinks: 2 },
  { id: 33, type: 'challenge', text: 'Di 3 punchlines de cualquier cancion o bebe', drinks: 2 },
  { id: 34, type: 'challenge', text: 'Freestyle de 8 barras: el grupo vota si es bueno o bebes', drinks: 3 },

  // REGLAS - Nuevas dinamicas del juego
  { id: 35, type: 'rule', text: 'El proximo en equivocarse en una pregunta bebe doble', drinks: 0 },
  { id: 36, type: 'rule', text: 'Nadie puede decir "Hip Hop" hasta la proxima regla. Quien lo diga, bebe', drinks: 0 },
  { id: 37, type: 'rule', text: 'Todos deben llamarse por nombres de raperos hasta nueva regla', drinks: 0 },
  { id: 38, type: 'rule', text: 'Antes de beber, todos dicen "Peace, Love, Unity"', drinks: 0 },
  { id: 39, type: 'rule', text: 'El que menos sepa de Hip Hop (vota el grupo) es el "bartender" por 3 turnos', drinks: 0 },
  { id: 40, type: 'rule', text: 'Nadie puede apuntar con el dedo. Usa el codo o bebe', drinks: 0 },
  { id: 41, type: 'rule', text: 'Todo lo que digas debe terminar en rima por 2 turnos', drinks: 0 },
  { id: 42, type: 'rule', text: 'El mas veterano del grupo no bebe en las proximas 2 cartas "everyone"', drinks: 0 },
  { id: 43, type: 'rule', text: 'Nadie puede decir numeros con palabras (solo con dedos) hasta nueva regla', drinks: 0 },
  { id: 44, type: 'rule', text: 'Quien diga "que?" bebe. Di "word?" en su lugar', drinks: 0 },

  // TODOS - Actividades grupales
  { id: 45, type: 'everyone', text: 'Todos beben por la cultura!', drinks: 1 },
  { id: 46, type: 'everyone', text: 'Todos los que no sepan hacer beatbox beben', drinks: 1 },
  { id: 47, type: 'everyone', text: 'Todos los que no hayan ido a un concierto de Hip Hop beben', drinks: 1 },
  { id: 48, type: 'everyone', text: 'El ultimo en hacer el gesto de "peace" bebe doble', drinks: 2 },
  { id: 49, type: 'everyone', text: 'Todos cantan el hook de "Juicy" de Biggie o beben', drinks: 2 },
  { id: 50, type: 'everyone', text: 'Todos los que tengan vinilos en casa NO beben. Los demas si', drinks: 1 },
  { id: 51, type: 'everyone', text: 'El mas joven y el mas viejo del grupo brindan y beben juntos', drinks: 1 },
  { id: 52, type: 'everyone', text: 'Todos mencionan su album favorito. El ultimo bebe doble', drinks: 2 },
  { id: 53, type: 'everyone', text: 'Waterfall! Empezando por quien saco la carta', drinks: 2 },
  { id: 54, type: 'everyone', text: 'Todos los que NO sepan quien es Afrika Bambaataa beben', drinks: 1 },
  { id: 55, type: 'everyone', text: 'Thumb master: el que saco la carta pone el pulgar en la mesa cuando quiera. El ultimo en imitarlo bebe', drinks: 1 },
  { id: 56, type: 'everyone', text: 'Todos hacen un brindis: cada uno dice un valor del Hip Hop (Peace, Love, Unity, Having Fun)', drinks: 1 },
  { id: 57, type: 'everyone', text: 'Categoria: Productores. Por turnos, nombra uno. El que repita o no sepa, bebe', drinks: 2 },
  { id: 58, type: 'everyone', text: 'Categoria: B-boys/B-girls famosos. El que repita o no sepa, bebe', drinks: 2 },
  { id: 59, type: 'everyone', text: 'Todos los que prefieran East Coast beben. Todos los que prefieran West Coast tambien beben', drinks: 1 },
  { id: 60, type: 'everyone', text: 'Quien tenga mas anos escuchando Hip Hop reparte 3 tragos', drinks: 3 },
];

// User Progress Mock Data
export interface UserProgress {
  userId: string;
  userName: string;
  rank: RankLevel;
  totalPoints: number;
  branchProgress: {
    branchId: string;
    points: number;
    currentLevel: RankLevel;
  }[];
}

export const MOCK_USER_PROGRESS: UserProgress = {
  userId: 'user-001',
  userName: 'Underground Rookie',
  rank: 'Toy',
  totalPoints: 150,
  branchProgress: [
    { branchId: 'mcing', points: 50, currentLevel: 'Toy' },
    { branchId: 'djing', points: 30, currentLevel: 'Toy' },
    { branchId: 'breaking', points: 20, currentLevel: 'Toy' },
    { branchId: 'graffiti', points: 25, currentLevel: 'Toy' },
    { branchId: 'knowledge', points: 25, currentLevel: 'Toy' },
    { branchId: 'production', points: 0, currentLevel: 'Toy' },
  ]
};
