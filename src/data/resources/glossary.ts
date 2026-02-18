// Glosario Hip Hop - Hip Hop for Life
import type { GlossaryEntry } from '@/types'

export const GLOSSARY: GlossaryEntry[] = [
  // ==================== TERMINOS GENERALES ====================
  {
    term: 'Hip Hop',
    definition: 'Cultura urbana nacida en el South Bronx a principios de los 70s que comprende cinco elementos: MCing, DJing, Breaking, Graffiti y Conocimiento.',
    category: 'general',
    relatedTerms: ['Cultura', 'Bronx', 'Cinco Elementos']
  },
  {
    term: 'Cypher',
    definition: 'Circulo donde los artistas (MCs, B-boys/B-girls) se turnan para demostrar sus habilidades. Espacio sagrado de intercambio y competencia.',
    category: 'general',
    relatedTerms: ['Battle', 'Freestyle', 'Cipher']
  },
  {
    term: 'OG',
    definition: 'Original Gangster. Termino de respeto para veteranos de la cultura.',
    category: 'general',
    relatedTerms: ['Veterano', 'Old School', 'Pionero']
  },
  {
    term: 'Underground',
    definition: 'Escena alternativa no comercial que mantiene la esencia original de la cultura.',
    category: 'general',
    relatedTerms: ['Mainstream', 'Independiente']
  },
  {
    term: 'Crew',
    definition: 'Grupo de artistas que trabajan juntos y comparten identidad. Puede ser de MCs, DJs, B-boys o writers.',
    category: 'general',
    relatedTerms: ['Colectivo', 'Grupo', 'Squad']
  },
  {
    term: 'Props',
    definition: 'Respeto, reconocimiento. Dar props = dar credito o reconocimiento.',
    category: 'general',
    relatedTerms: ['Respeto', 'Credito']
  },
  {
    term: 'Wack',
    definition: 'Malo, de baja calidad. Lo opuesto a dope.',
    category: 'general',
    relatedTerms: ['Malo', 'Debil']
  },
  {
    term: 'Dope',
    definition: 'Excelente, de alta calidad. Elogio maximo en la cultura.',
    category: 'general',
    relatedTerms: ['Bueno', 'Fresh', 'Tight']
  },
  {
    term: 'Rep',
    definition: 'Reputacion. Tambien verbo: representar tu barrio, crew o cultura.',
    category: 'general',
    relatedTerms: ['Reputacion', 'Representar']
  },

  // ==================== MCING ====================
  {
    term: 'MC / Emcee',
    definition: 'Maestro de Ceremonias. El que rapea, controla el microfono y anima la fiesta.',
    category: 'mcing',
    relatedTerms: ['Rapper', 'Host', 'Lirico']
  },
  {
    term: 'Flow',
    definition: 'La cadencia, ritmo y manera en que el MC entrega sus rimas sobre el beat.',
    category: 'mcing',
    relatedTerms: ['Cadencia', 'Ritmo', 'Delivery']
  },
  {
    term: 'Barra',
    definition: 'Una linea o compas de rap. 16 barras es la estructura estandar de un verso.',
    category: 'mcing',
    relatedTerms: ['Linea', 'Bar', 'Compas']
  },
  {
    term: 'Punchline',
    definition: 'Linea ingeniosa o remate que golpea fuerte. El momento culminante de una rima.',
    category: 'mcing',
    relatedTerms: ['Remate', 'Golpe', 'Punch']
  },
  {
    term: 'Freestyle',
    definition: 'Improvisacion rapida sin letra preparada. Puede ser sobre temas aleatorios o en batalla.',
    category: 'mcing',
    relatedTerms: ['Improvisacion', 'Off the top']
  },
  {
    term: 'Battle Rap',
    definition: 'Competencia entre MCs donde se evalua ingenio, flow, punchlines y respuesta.',
    category: 'mcing',
    relatedTerms: ['Batalla', 'Competencia', 'Versus']
  },
  {
    term: 'Doble Tempo',
    definition: 'Tecnica de rapear al doble de velocidad normal, duplicando silabas por compas.',
    category: 'mcing',
    relatedTerms: ['Double Time', 'Fast Flow']
  },
  {
    term: 'Hook / Coro',
    definition: 'Estribillo de la cancion. Parte memorable que se repite.',
    category: 'mcing',
    relatedTerms: ['Estribillo', 'Chorus', 'Refrain']
  },
  {
    term: 'Ad-lib',
    definition: 'Exclamaciones de apoyo durante la grabacion (yeah, what, uh). Dan energia a la pista.',
    category: 'mcing',
    relatedTerms: ['Exclamacion', 'Backing']
  },
  {
    term: 'Ghost Writer',
    definition: 'Escritor fantasma que crea letras para otro artista sin recibir credito publico.',
    category: 'mcing',
    relatedTerms: ['Escritor', 'Letrista']
  },
  {
    term: 'Entrar en la caja',
    definition: 'Hacer que la silaba tonica de la rima caiga exactamente en el cuarto pulso del compas.',
    category: 'mcing',
    relatedTerms: ['Snare', 'Cuarto pulso']
  },
  {
    term: 'Calambur',
    definition: 'Figura retorica donde la fragmentacion silabica cambia el sentido de la frase.',
    category: 'mcing',
    relatedTerms: ['Juego de palabras', 'Doble sentido']
  },

  // ==================== DJING ====================
  {
    term: 'DJ',
    definition: 'Disc Jockey. El que controla la musica, mezcla y manipula los discos.',
    category: 'djing',
    relatedTerms: ['Selector', 'Turntablist']
  },
  {
    term: 'Turntablist',
    definition: 'DJ que usa el tocadiscos como instrumento musical para crear sonidos originales.',
    category: 'djing',
    relatedTerms: ['DJ', 'Scratch DJ']
  },
  {
    term: 'Scratch',
    definition: 'Mover el disco adelante y atras para crear sonidos ritmicos. Tecnica fundamental del DJing.',
    category: 'djing',
    relatedTerms: ['Rayar', 'Turntablism']
  },
  {
    term: 'Baby Scratch',
    definition: 'El scratch mas basico. Movimiento adelante-atras sin usar el crossfader.',
    category: 'djing',
    relatedTerms: ['Scratch basico']
  },
  {
    term: 'Crossfader',
    definition: 'Control deslizante del mixer que alterna entre los dos canales de audio.',
    category: 'djing',
    relatedTerms: ['Fader', 'Corte']
  },
  {
    term: 'Beatmatching',
    definition: 'Sincronizar el tempo (BPM) de dos canciones para mezclarlas sin choques ritmicos.',
    category: 'djing',
    relatedTerms: ['Sincronizacion', 'Mezcla']
  },
  {
    term: 'BPM',
    definition: 'Beats Per Minute. Medida de velocidad de la musica.',
    category: 'djing',
    relatedTerms: ['Tempo', 'Velocidad']
  },
  {
    term: 'Break',
    definition: 'Seccion instrumental de una cancion, generalmente percusiva. Base del breakbeat.',
    category: 'djing',
    relatedTerms: ['Breakdown', 'Breakbeat']
  },
  {
    term: 'Merry-Go-Round',
    definition: 'Tecnica de Kool Herc: extender el break usando dos copias del mismo disco.',
    category: 'djing',
    relatedTerms: ['Looping', 'Break extension']
  },
  {
    term: 'Beat Juggling',
    definition: 'Crear patrones ritmicos nuevos manipulando dos discos (generalmente iguales).',
    category: 'djing',
    relatedTerms: ['Juggle', 'Pattern']
  },
  {
    term: 'Cue',
    definition: 'Punto de inicio marcado en la cancion para comenzar la mezcla.',
    category: 'djing',
    relatedTerms: ['Marca', 'Punto de inicio']
  },
  {
    term: 'Crab Scratch',
    definition: 'Scratch avanzado usando 3-4 dedos golpeando el fader contra el pulgar.',
    category: 'djing',
    relatedTerms: ['Scratch avanzado', 'Flare']
  },
  {
    term: 'Transformer',
    definition: 'Tecnica de scratch con clics rapidos del fader que segmentan el sonido.',
    category: 'djing',
    relatedTerms: ['Scratch', 'Chopear']
  },
  {
    term: 'Sample',
    definition: 'Fragmento de audio tomado de otra cancion para crear algo nuevo.',
    category: 'djing',
    relatedTerms: ['Muestra', 'Sampling']
  },

  // ==================== BREAKING ====================
  {
    term: 'B-Boy / B-Girl',
    definition: 'Bailarin/a de breaking. La B viene de "break" (el break de la cancion donde bailaban).',
    category: 'breaking',
    relatedTerms: ['Breaker', 'Breakdancer']
  },
  {
    term: 'Toprock',
    definition: 'Pasos de baile de pie. Introduccion antes de bajar al suelo.',
    category: 'breaking',
    relatedTerms: ['Pasos de pie', 'Uprock']
  },
  {
    term: 'Footwork',
    definition: 'Trabajo de pies en el suelo con las manos como soporte.',
    category: 'breaking',
    relatedTerms: ['Downrock', 'Floorwork']
  },
  {
    term: '6-Step',
    definition: 'El footwork mas fundamental. Seis pasos en circulo con las manos en el suelo.',
    category: 'breaking',
    relatedTerms: ['Footwork basico']
  },
  {
    term: 'Power Moves',
    definition: 'Movimientos acrobaticos que usan inercia y fuerza centrifuga.',
    category: 'breaking',
    relatedTerms: ['Acrobacias', 'Spins']
  },
  {
    term: 'Freeze',
    definition: 'Postura estatica que marca el final de una frase musical o combo.',
    category: 'breaking',
    relatedTerms: ['Congelacion', 'Pose']
  },
  {
    term: 'Windmill',
    definition: 'Power move donde el cuerpo gira sobre hombros/espalda con piernas abiertas.',
    category: 'breaking',
    relatedTerms: ['Molino', 'Continuous backspin']
  },
  {
    term: 'Flare',
    definition: 'Power move derivado de la gimnasia donde las piernas giran sobre las manos.',
    category: 'breaking',
    relatedTerms: ['Thomas', 'Gymnastics']
  },
  {
    term: 'Headspin',
    definition: 'Girar sobre la cabeza. Requiere equilibrio y control extremo.',
    category: 'breaking',
    relatedTerms: ['Head spin', 'Giro de cabeza']
  },
  {
    term: 'Baby Freeze',
    definition: 'El freeze mas basico. Equilibrio en manos con cabeza en el suelo.',
    category: 'breaking',
    relatedTerms: ['Freeze basico']
  },
  {
    term: 'Set / Run',
    definition: 'Secuencia completa de movimientos que un breaker ejecuta en el cypher.',
    category: 'breaking',
    relatedTerms: ['Rutina', 'Combo']
  },
  {
    term: 'Battle',
    definition: 'Competencia entre breakers o crews. Turnos alternados de sets.',
    category: 'breaking',
    relatedTerms: ['Competencia', 'Versus']
  },
  {
    term: 'Signature Move',
    definition: 'Movimiento unico y distintivo que identifica a un breaker.',
    category: 'breaking',
    relatedTerms: ['Movimiento firma', 'Original']
  },

  // ==================== GRAFFITI ====================
  {
    term: 'Writer',
    definition: 'Artista de graffiti. El que escribe su nombre en las calles.',
    category: 'graffiti',
    relatedTerms: ['Grafitero', 'Escritor']
  },
  {
    term: 'Tag',
    definition: 'Firma personal del writer. La forma mas basica de graffiti.',
    category: 'graffiti',
    relatedTerms: ['Firma', 'Handstyle']
  },
  {
    term: 'Handstyle',
    definition: 'El estilo unico de escritura de cada writer. Su caligrafia personal.',
    category: 'graffiti',
    relatedTerms: ['Estilo de firma', 'Tag']
  },
  {
    term: 'Throw-up',
    definition: 'Letras simples y rapidas, generalmente con dos colores (outline + relleno).',
    category: 'graffiti',
    relatedTerms: ['Bomba', 'Throwie']
  },
  {
    term: 'Pieza / Piece',
    definition: 'Trabajo elaborado con multiples colores, efectos y detalles.',
    category: 'graffiti',
    relatedTerms: ['Masterpiece', 'Mural']
  },
  {
    term: 'Wildstyle',
    definition: 'Estilo complejo con letras entrelazadas, flechas y conexiones. El mas avanzado.',
    category: 'graffiti',
    relatedTerms: ['Estilo salvaje', 'Complejo']
  },
  {
    term: 'Outline',
    definition: 'El contorno de las letras. Linea que define la forma.',
    category: 'graffiti',
    relatedTerms: ['Contorno', 'Trazo']
  },
  {
    term: 'Fill / Relleno',
    definition: 'El color interior de las letras.',
    category: 'graffiti',
    relatedTerms: ['Interior', 'Fill-in']
  },
  {
    term: 'Can Control',
    definition: 'Habilidad para controlar el spray: presion, distancia, angulo.',
    category: 'graffiti',
    relatedTerms: ['Control del spray', 'Tecnica']
  },
  {
    term: 'Cap / Boquilla',
    definition: 'Boquilla del spray. Diferentes caps producen diferentes grosores de linea.',
    category: 'graffiti',
    relatedTerms: ['Nozzle', 'Tip']
  },
  {
    term: 'Blackbook',
    definition: 'Cuaderno de bocetos del writer. Archivo personal de disenos.',
    category: 'graffiti',
    relatedTerms: ['Sketch book', 'Cuaderno']
  },
  {
    term: 'Toy',
    definition: 'Principiante inexperto. Tambien describe trabajo de baja calidad.',
    category: 'graffiti',
    relatedTerms: ['Novato', 'Principiante']
  },
  {
    term: 'King / Queen',
    definition: 'Writer que ha demostrado maestria y respeto en la escena.',
    category: 'graffiti',
    relatedTerms: ['Maestro', 'Leyenda']
  },
  {
    term: 'All City',
    definition: 'Writer conocido en toda la ciudad. Estatus de maxima reputacion.',
    category: 'graffiti',
    relatedTerms: ['Ciudad completa', 'Famous']
  },
  {
    term: 'Buff',
    definition: 'Limpieza o borrado del graffiti por las autoridades.',
    category: 'graffiti',
    relatedTerms: ['Borrar', 'Limpiar']
  },
  {
    term: 'Bite / Morder',
    definition: 'Copiar el estilo de otro writer sin permiso. Falta de respeto grave.',
    category: 'graffiti',
    relatedTerms: ['Copiar', 'Robar estilo']
  },
  {
    term: 'Props',
    definition: 'Reconocimiento de respeto entre writers.',
    category: 'graffiti',
    relatedTerms: ['Respeto', 'Credito']
  },

  // ==================== CONOCIMIENTO ====================
  {
    term: 'Conocimiento',
    definition: 'El quinto elemento del Hip Hop. Filosofia, historia y valores de la cultura.',
    category: 'knowledge',
    relatedTerms: ['Knowledge', 'Quinto elemento']
  },
  {
    term: 'Peace, Love, Unity, Having Fun',
    definition: 'Los cuatro pilares filosoficos del Hip Hop segun Afrika Bambaataa.',
    category: 'knowledge',
    relatedTerms: ['Pilares', 'Valores']
  },
  {
    term: 'Zulu Nation',
    definition: 'Organizacion fundada por Afrika Bambaataa para promover la paz a traves del Hip Hop.',
    category: 'knowledge',
    relatedTerms: ['Universal Zulu Nation', 'Bambaataa']
  },
  {
    term: 'Block Party',
    definition: 'Fiesta callejera donde nacio el Hip Hop. DJs, MCs y breakers actuaban en las calles del Bronx.',
    category: 'knowledge',
    relatedTerms: ['Fiesta de bloque', 'Street party']
  },
  {
    term: 'Era Dorada',
    definition: 'Periodo de 1986-1996 considerado el apogeo creativo del Hip Hop.',
    category: 'knowledge',
    relatedTerms: ['Golden Age', 'Golden Era']
  },
  {
    term: 'H-LAW',
    definition: 'Marco filosofico de KRS-One: Health, Love, Awareness, Wealth.',
    category: 'knowledge',
    relatedTerms: ['KRS-One', 'Gospel of Hip Hop']
  },
  {
    term: 'Overstanding',
    definition: 'Concepto de KRS-One: comprension superior que trasciende el simple entendimiento.',
    category: 'knowledge',
    relatedTerms: ['Understanding', 'Comprension']
  }
]

export function getGlossaryByCategory(category: string): GlossaryEntry[] {
  return GLOSSARY.filter(g => g.category === category)
}

export function searchGlossary(query: string): GlossaryEntry[] {
  const lowQuery = query.toLowerCase()
  return GLOSSARY.filter(g =>
    g.term.toLowerCase().includes(lowQuery) ||
    g.definition.toLowerCase().includes(lowQuery)
  )
}

export function getGlossaryByLetter(letter: string): GlossaryEntry[] {
  return GLOSSARY.filter(g => g.term.toLowerCase().startsWith(letter.toLowerCase()))
}

export function getAllCategories(): string[] {
  return [...new Set(GLOSSARY.map(g => g.category))]
}
