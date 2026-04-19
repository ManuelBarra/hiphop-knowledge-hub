import type { MachineTutorial, MachineType, HipHopStyle } from '@/types'

// Tutoriales de máquinas secuenciadoras y samplers clásicos del Hip Hop
export const MACHINE_TUTORIALS: MachineTutorial[] = [
  // ── MPC ─────────────────────────────────────────────────────────────────────

  // TOY
  {
    id: 'mpc-intro',
    machine: 'mpc',
    title: 'MPC: Historia, arquitectura y primer beat',
    description: 'Del MPC 3000 de Roger Linn a los modelos actuales. Por qué el motor de 16 bits colorea los transitorios y da ese calor que las DAW no replican.',
    videoId: 'QYUVQpP3kDY',
    level: 'Toy',
  },
  {
    id: 'mpc-bit-depth',
    machine: 'mpc',
    title: 'MPC: Profundidad de bits — 12, 16 y 24 bits en contexto',
    description: '12 bits = aliasing y distorsión armónica: la textura granulada de la era dorada (E-mu SP-1200, MPC 60). 16 bits = 96 dB de rango dinámico, impacto clásico sin ruido excesivo — el estándar del MPC 3000 y el Boom Bap definitivo. 24 bits = 144 dB de headroom, ideal para instrumentos en vivo y modo controlador hacia un DAW (Trap, R&B moderno). La profundidad de bits no es solo calidad: es una decisión estética que define la era sonora que buscas.',
    videoId: 'QYUVQpP3kDY',
    level: 'Toy',
  },

  // WRITER
  {
    id: 'mpc-sampling',
    machine: 'mpc',
    title: 'MPC: Samplear desde vinilo — flujo completo',
    description: 'Graba desde vinilo, choppea con precisión, asigna a pads. La diferencia entre un chop y un slice inteligente.',
    videoId: 'BkMnRXF1MBY',
    level: 'Writer',
  },
  {
    id: 'mpc-boom-bap',
    machine: 'mpc',
    title: 'MPC: Beat boom bap del Este — kick, snare y swing',
    description: 'Kick en 1 y 3, snare en 2 y 4, samples de jazz. Swing entre 55-65% para ese rebote de NY que obliga al oyente a mover la cabeza.',
    videoId: 'hOKhPCaXECU',
    level: 'Writer',
    style: 'boom-bap',
  },
  {
    id: 'mpc-swing-linn',
    machine: 'mpc',
    title: 'MPC: La matemática del groove — Roger Linn Swing',
    description: 'El swing del MPC retrasa las subdivisiones pares sistemáticamente. 54% = suelto sin sonar sincopado. 62% = rebote de costa este. 66% = tresillo perfecto. Aprende a manipular cada valor con intención.',
    videoId: 'J4TVGXWBY2Y',
    level: 'Writer',
  },
  {
    id: 'mpc-hihat-delay',
    machine: 'mpc',
    title: 'MPC: Ghost notes automáticas con Air Delay en tresillo',
    description: 'Inserta Air Delay (1/8T sincronizado al tempo) en el pad del hi-hat. Feedback al 0%, mezcla al 30%. Un solo golpe genera su eco en la subdivición de tresillo — groove sin saturar el secuenciador MIDI.',
    videoId: '8KI0JPoESpo',
    level: 'Writer',
  },
  {
    id: 'mpc-16-levels',
    machine: 'mpc',
    title: 'MPC: 16 Levels — la técnica de DJ Premier',
    description: 'Distribuye un chop en 16 pads con variación de Velocity (notas fantasma), Tune (líneas de bajo cromáticas), Filter (hi-hat abierto/cerrado) o Decay (cola vs. percusivo). Premier construyó Illmatic así.',
    videoId: 'Vl7C1m8UEw0',
    level: 'Writer',
  },
  {
    id: 'mpc-chop-methods',
    machine: 'mpc',
    title: 'MPC: 3 métodos de chopping — Manual, Threshold y Lazy Chop',
    description: 'Manual: navega la forma de onda, coloca Start/End en cruces por cero (zero-crossings) para eliminar clics. Threshold: la MPC detecta transitorios automáticamente según el umbral en dB — ideal para breaks limpios. Lazy Chop: golpea el pad en tiempo real mientras suena el sample y la máquina corta en ese milisegundo exacto. Convierte los chops a Drum Program en un paso. Cada método tiene su caso de uso según la fuente.',
    videoId: 'JUNzPegD9Xo',
    level: 'Writer',
  },
  {
    id: 'mpc-sp1200-emulation',
    machine: 'mpc',
    title: 'MPC: Truco SP-1200 — 12 bits de suciedad boom bap',
    description: 'Graba el sample con el vinilo a 45 RPM (velocidad doble) para acortarlo y preservar RAM — técnica obligada en la era de la E-mu SP-1200 con solo 10 segundos de memoria. Dentro de la MPC, baja el Tune hasta devolver el pitch original lento. El proceso introduce aliasing, pérdida de agudos y distorsión armónica digital: la textura áspera, oscura y contundente que define el Boom Bap clásico. Funciona igual en modelos modernos.',
    videoId: 'G9kACzdgMC8',
    level: 'Writer',
    style: 'boom-bap',
  },
  {
    id: 'mpc-choke-adsr',
    machine: 'mpc',
    title: 'MPC: Choke Groups y ADSR por pad — polifonía controlada',
    description: 'Choke Groups: pads en el mismo grupo se silencian mutuamente al dispararse — exactamente como un hi-hat acústico (abierto cortado por el cerrado). Sin este ajuste, las colas se acumulan creando una masa fangosa. ADSR por pad: aumenta el Attack para eliminar clics en muestras de viento mal cortadas. Release a cero = comportamiento Note On (staccato con el dedo); One Shot = reproduce hasta el final sin importar si sueltas el pad.',
    videoId: 'mKPBplQ-9x4',
    level: 'Writer',
  },
  {
    id: 'mpc-keygroup-bass',
    machine: 'mpc',
    title: 'MPC: Keygroup Programs — líneas de bajo cromáticas desde un one-shot',
    description: 'Carga un sub-bajo 808 o un golpe de bajo acústico en un Keygroup Program. La MPC interpola el pitch matemáticamente a lo largo de los 16 pads o un teclado MIDI externo. Activa 16 Levels → Tune para tener 16 semitonos cromáticos listos para grabar. Aplica EQ High Pass en 90 Hz para limpiar armónicos fangosos del sample original y suma una onda sinusoidal pura en los sub-graves — bajo completo, limpio y cromáticamente preciso.',
    videoId: 'DxbpEWGtdmk',
    level: 'Writer',
  },
  {
    id: 'mpc-note-repeat',
    machine: 'mpc',
    title: 'MPC: Note Repeat — rolls de hi-hat y patrones de trap',
    description: 'Mantén pulsado Note Repeat a 1/16 y golpea el pad del hi-hat: la MPC dispara en bucle bloqueado al tempo. El secreto: la presión del dedo varía la velocity en tiempo real, generando rolls ultra-dinámicos sin destreza de baterista. Para trap, graba ráfagas de 1/32 y 1/64 entre los golpes principales. Combina con Choke Groups para el efecto físico del hi-hat abierto/cerrado. Un dedo, resultado de productor de Atlanta.',
    videoId: 'cXMJeERkfN0',
    level: 'Writer',
    style: 'trap',
  },

  // KING
  {
    id: 'mpc-jdilla-humanize',
    machine: 'mpc',
    title: 'MPC: J Dilla — finger drumming sin cuantizar',
    description: 'Dilla desactivaba el metrónomo y grababa en vivo en los pads. El snare se adelanta o atrasa micro-segundos, tirando y empujando el groove. Aprende a combinar grabación libre con track shift de 10-20 ticks.',
    videoId: 'SENzTt3ftiU',
    level: 'King',
  },
  {
    id: 'mpc-low-end-theory',
    machine: 'mpc',
    title: 'MPC: Low End Theory — extraer el bajo del sample',
    description: 'Técnica de Pete Rock: duplica el sample en dos pistas. Pista 1 → filtro paso bajo 24dB/oct hasta silenciar todo excepto el bajo fundamental. Pista 2 → filtro paso alto para los medios y agudos. EQ Pultec en el sub + retraso Haas de 10-40ms para amplitud estéreo.',
    videoId: 'crjlv-BlncA',
    level: 'King',
    style: 'boom-bap',
  },
  {
    id: 'mpc-lfo-filter',
    machine: 'mpc',
    title: 'MPC: LFO en filtro — el bajo que respira',
    description: 'Vincula un LFO sincronizado al tempo a la frecuencia de corte del filtro paso bajo. Genera el efecto "washy" analógico que hace que el bajo se mueva con el beat. Suma bitcrushing sutil para armónicos de aliasing que funcionan en altavoces pequeños.',
    videoId: '5Ar36nHCaIs',
    level: 'King',
  },
  {
    id: 'mpc-mother-ducker',
    machine: 'mpc',
    title: 'MPC: Mother Ducker — sidechain kick vs. bajo',
    description: 'Carga Mother Ducker en la pista de bajo, Mother Ducker Input en el kick (mismo bus interno). Ajusta threshold bajo los picos del kick. Versión avanzada: sidechain solo en el bus sub-grave, los medios del bajo siguen sin tocar — ilusión de bajo monolítico ininterrumpido.',
    videoId: 'm_xpToGsuGA',
    level: 'King',
  },
  {
    id: 'mpc-808-portamento',
    machine: 'mpc',
    title: 'MPC: 808 Glides y Portamento — deslizamientos de nota en Keygroups',
    description: 'Carga un golpe de TR-808 o bajo acústico en un Keygroup Program. Capa 1: HP Filter a 90 Hz para limpiar graves fangosos. Capa 2: Sine Wave pura afinada con la Capa 1 (subgrave matemáticamente limpio que no distorsiona el master). Activa Portamento en Program Edit → modo Legato → ajusta el tiempo a 20-40 ms. Superpón notas MIDI en el piano roll: el MPC genera el clásico deslizamiento (whoop) del Drill y Trap moderno. El glide ocurre solo cuando las notas se solapan en el piano roll — notas separadas suenan sueltas, notas ligadas se deslizan.',
    videoId: 'DxbpEWGtdmk',
    level: 'King',
    style: 'drill',
  },
  {
    id: 'mpc-drum-layering',
    machine: 'mpc',
    title: 'MPC: Layering de batería — fase, transitorios y stack',
    description: 'Una snare perfecta = impacto grave (200Hz) + clap explosivo de medios + siseo de alta. El problema: cancelación de fase. Solución: retraso de 1-10ms entre capas + Attack suavizado en muestras secundarias. Solo la muestra principal perfora con su transitorio afilado.',
    videoId: 'aVDtyF2--to',
    level: 'King',
  },
  {
    id: 'mpc-os3-arranger',
    machine: 'mpc',
    title: 'MPC OS 3.0: Del patrón al Arranger lineal',
    description: 'OS 3.0 unifica Programas en Pistas estilo DAW e introduce el Arranger en Main Mode. Flujo: crea supersecuencia de 4-8 compases → muta pistas para aislar secciones → proyecta a clips con "Copy Arrangement to Clip Row" → esculpe con Erase y Copy/Insert Bars.',
    videoId: '19L_tK5S9nY',
    level: 'King',
  },
  {
    id: 'mpc-stem-separation',
    machine: 'mpc',
    title: 'MPC: Separación de Stems por IA — sampling sin límites',
    description: 'Firmware 2.14+ (MPC X, Live II, One+, Key 61): en Sample Edit → pestaña Stems, presiona "Create Stems". La IA separa cualquier mezcla completa en 4 stems aislados: Vocals, Bass, Drums, Melody. Activa vía Wi-Fi para descargar el modelo algorítmico (registro inMusic requerido); luego corre 100% offline. Elimina la batería original que choca con tu drum program, extrae únicamente las cuerdas de un disco de soul, construye sobre el bajo limpio — fin de las muestras "inutilizables".',
    videoId: '5gEqDyHAneI',
    level: 'King',
  },
  {
    id: 'mpc-pad-perform',
    machine: 'mpc',
    title: 'MPC: Pad Perform — acordes y progresiones sin conocer teoría',
    description: 'Activa Pad Perform en una Keygroup o Plugin Track. Modo Notes: los 16 pads tocan solo notas de la escala elegida (ej. Mi menor) — imposible producir disonancias. Modo Chords: un pad = un acorde completo (Maj7, Dom9, menor sus4). Modo Progressions: secuencias de acordes teóricamente interdependientes mapeadas a pads para tocar cambios de R&B y soul con un solo dedo. El acceso completo a la armonía para beatmakers sin teclado.',
    videoId: 'Rf5P0wkFjGc',
    level: 'King',
  },
  {
    id: 'mpc-track-mute',
    machine: 'mpc',
    title: 'MPC: Track Mute Mode — arreglo sustractivo en vivo',
    description: 'Construye el loop más denso posible: kick, snare, hi-hat, 808, sample melódico, texturas — cada elemento en pista MIDI independiente. Activa Track Mute: cada pad = interruptor on/off de una pista. Graba en Overdub: mutea percusiones para el intro, activa todo en el drop (silencio de un pulso → explosión total), retira melodías cuando el vocalista rapea. La MPC graba toda esta "dirección orquestal" como automatización longitudinal desde un solo loop maestro.',
    videoId: 'Kt9FLQjkLCo',
    level: 'King',
  },
  {
    id: 'mpc-gain-submix',
    machine: 'mpc',
    title: 'MPC: Gain Staging y submixes — mezcla interna sin clipping',
    description: 'Regla de oro: Master Out por debajo de -6 dBFS para preservar headroom antes de masterización. Enruta todas las pistas de batería a Submix 1 (Bus Drums) y los instrumentos melódicos a Submix 2 — un único compresor glue por Submix en lugar de uno por pad: CPU libre y cohesión sónica. Bass splitting: pista 1 con HP Filter a 90 Hz (armónicos medios limpios) + pista 2 con LP Filter a 90 Hz (sub puro sin mud). El bombo perfora limpio sin colisiones de fase.',
    videoId: 'nbpUOJNFfRE',
    level: 'King',
  },
  {
    id: 'mpc-dj-premier',
    machine: 'mpc',
    title: 'MPC: Técnica DJ Premier — collage de chops en mosaico',
    description: 'Premier rechaza los bucles directos. Extrae 2-3 notas de metales rotos, vocales accidentales o rasgueos disonantes de discos oscuros de jazz. Los asigna a pads distintos del mismo Choke Group para que cada golpe corte inmediatamente el anterior. Toca estos fragmentos en orden completamente nuevo sobre una base cruda de bombo y caja — el collage nunca existió en el disco original. El "mosaico sincopado" que define Illmatic, Moment of Truth y el Boom Bap de la Costa Este.',
    videoId: 'X2kEJT5Fnd4',
    level: 'King',
    style: 'boom-bap',
  },

  // LEGEND
  {
    id: 'mpc-parallel-compression',
    machine: 'mpc',
    title: 'MPC: NY Compression — compresión paralela de batería',
    description: 'Envía la batería a un Return Track con compresor punitivo (ratio máximo, ataque rápido, mezcla al 100%). Ese canal solo sonaría aplastado — mézclalo suave bajo la batería sin comprimir. Resultado: transitorios intactos + gruñidos y notas fantasma elevados.',
    videoId: 'vOAtgGMwxjA',
    level: 'Legend',
  },
  {
    id: 'mpc-disk-streaming',
    machine: 'mpc',
    title: 'MPC OS 3.0: Disk Streaming — superar el límite de RAM',
    description: 'OS 3.0 libera el cuello de botella de 2GB de RAM: streaming directo desde SSD interno, SD o USB. Proyectos con stems de 5+ minutos, acapellas largas y plugins de NI de varios GB sin mensajes de "Low Memory". El límite ahora es el ancho de banda del SSD.',
    videoId: 'vBJqHU0HU6M',
    level: 'Legend',
  },
  {
    id: 'mpc-cv-gate-modular',
    machine: 'mpc',
    title: 'MPC: CV/Gate modular — secuenciar sintetizadores externos',
    description: 'Las salidas CV del MPC escalan linealmente con el valor MIDI. Dibuja alternancia entre C6 (+5V) y C1 (0V) en el piano roll para generar ondas cuadradas que modulan filtros externos. Cambia duraciones de nota para afinar la frecuencia del LFO. El MPC como neurocirujano analógico.',
    videoId: 'lFtugdBgAQU',
    level: 'Legend',
  },
  {
    id: 'mpc-multitrack-export',
    machine: 'mpc',
    title: 'MPC: Exportar multitracks y Controller Mode para DAW',
    description: 'Export → As Audio Tracks: la MPC renderiza cada pad y cada Track de audio como .WAV individual, todos alineados al mismo cero temporal — importación perfecta en Pro Tools, Logic o Ableton sin sincronización manual. Controller Mode (vía USB): el hardware funciona como controlador físico + interfaz de audio mientras el software MPC corre en el ordenador. Drag & Drop directo desde la interfaz al DAW. La transición final: los pads físicos de la MPC, la potencia ilimitada del ordenador.',
    videoId: 'ZHk9HdqSBkY',
    level: 'Legend',
  },
  {
    id: 'mpc-live-performance',
    machine: 'mpc',
    title: 'MPC Live: Next Sequence Mode para sets sin interrupciones',
    description: 'Song Mode es rígido — Next Sequence Mode libera al productor. Bounce stems a un Live Set, mapea Q-Links a macros de filtro y reverb, usa Next para cambiar de sección en el downbeat exacto sin romper el flujo. El escudo contra el loop infinito en vivo.',
    videoId: 'Rl2jGMZbvkA',
    level: 'King',
  },

  // ── SP-404 ───────────────────────────────────────────────────────────────────
  {
    id: 'sp404-intro',
    machine: 'sp404',
    title: 'SP-404: La máquina del lo-fi',
    description: 'Por qué la SP-404 se convirtió en el instrumento del lo-fi Hip Hop y el beattape.',
    videoId: 'fDFbFRJPMG8',
    level: 'Toy',
  },
  {
    id: 'sp404-effects',
    machine: 'sp404',
    title: 'SP-404: Efectos built-in para texturizar',
    description: 'Bit crusher, vinyl sim, reverb y compresión. Todo adentro de la caja.',
    videoId: 'nYQBN2e0GQc',
    level: 'Writer',
  },
  {
    id: 'sp404-lofi-beat',
    machine: 'sp404',
    title: 'SP-404: Beat lo-fi completo',
    description: 'Armar un beat lo-fi desde cero: sample, batería, efectos y mezcla.',
    videoId: 'Kp_5oPHpSmU',
    level: 'Writer',
    style: 'lo-fi',
  },

  // ── ROLAND 404 ───────────────────────────────────────────────────────────────
  {
    id: 'r404-intro',
    machine: 'roland404',
    title: 'Roland 404: Historia y fundamentos',
    description: 'La evolución del sampler Roland y su lugar en la cultura Hip Hop.',
    videoId: 'oBF7xR-y5A0',
    level: 'Toy',
  },
  {
    id: 'r404-patterns',
    machine: 'roland404',
    title: 'Roland 404: Programar patrones de batería',
    description: 'Step sequencer, swing y cómo construir grooves que funcionen en el cipher.',
    videoId: 'zyQKEq-W-E8',
    level: 'Writer',
  },

  // ── AKAI FORCE ───────────────────────────────────────────────────────────────
  {
    id: 'force-intro',
    machine: 'akai-force',
    title: 'Akai Force: El standalone moderno',
    description: 'La MPC meets Ableton. Producción completa sin computadora.',
    videoId: 'UGD9VYU2i8A',
    level: 'King',
  },
  {
    id: 'force-clip-launch',
    machine: 'akai-force',
    title: 'Akai Force: Clip launch para shows',
    description: 'Armar escenas para performance en vivo. La alternativa al laptop.',
    videoId: 'V_qNPGWS8BE',
    level: 'King',
  },

  // ── MASCHINE ─────────────────────────────────────────────────────────────────
  {
    id: 'maschine-intro',
    machine: 'maschine',
    title: 'Native Instruments Maschine: Intro',
    description: 'Workflow Maschine: pads, plugin host y cómo encaja en un setup moderno.',
    videoId: 'wBCYLRhAMg8',
    level: 'Toy',
  },
  {
    id: 'maschine-trap',
    machine: 'maschine',
    title: 'Maschine: Producir trap moderno',
    description: 'Hi-hats rodantes, 808s y la paleta sonora del trap desde Maschine.',
    videoId: '7jtKzqOVWxo',
    level: 'Writer',
    style: 'trap',
  },
]

// ── ESTILOS DE HIP HOP ───────────────────────────────────────────────────────

export interface HipHopStyleInfo {
  id: HipHopStyle
  label: string
  description: string
  bpmRange: [number, number]
  era: string
  referentes: string[]
  productores: string[]
  caracteristicas: string[]
}

export const HIP_HOP_STYLES: HipHopStyleInfo[] = [
  {
    id: 'boom-bap',
    label: 'Boom Bap',
    description: 'El sonido clásico de Nueva York. Kicks pesados, snares crujientes y samples de jazz y soul.',
    bpmRange: [85, 100],
    era: '1988 – presente',
    referentes: ['Nas', 'Rakim', 'Big L', 'Gang Starr', 'KRS-One'],
    productores: ['DJ Premier', 'Pete Rock', 'Large Professor', 'Q-Tip'],
    caracteristicas: [
      'Kick en el 1 y el 3',
      'Snare en el 2 y el 4',
      'Samples de vinilo de jazz, funk o soul',
      'Swing entre el 55-65%',
      'Bajo prominente y dirty',
    ],
  },
  {
    id: 'trap',
    label: 'Trap',
    description: 'Nacido en Atlanta. 808s retumbantes, hi-hats rodantes y un sonido oscuro y cinematográfico.',
    bpmRange: [130, 160],
    era: '2003 – presente',
    referentes: ['T.I.', 'Young Jeezy', 'Gucci Mane', 'Travis Scott', 'Future'],
    productores: ['Zaytoven', 'Southside', 'Metro Boomin', 'Mike WiLL Made-It'],
    caracteristicas: [
      'Hi-hats en corcheas, semicorcheas y tresillos',
      '808 bass como melodía y base',
      'Tempo alto pero flow lento por encima',
      'Reverb y delay en casi todo',
      'Snare con sustain largo',
    ],
  },
  {
    id: 'lo-fi',
    label: 'Lo-Fi Hip Hop',
    description: 'Beats para estudiar o relajarse. Texturas sucias, piano melancolico y drums chill.',
    bpmRange: [70, 90],
    era: '2010 – presente',
    referentes: ['Nujabes', 'J Dilla (influencia)', 'Jinsang', 'Idealism'],
    productores: ['Tomppabeats', 'Philanthrope', 'Kupla'],
    caracteristicas: [
      'Samples de piano o guitarra melancólica',
      'Drums con mucho swing y reverb',
      'Crackle de vinilo en el master',
      'Tempos lentos y grooves relajados',
      'Influencia de jazz japonés',
    ],
  },
  {
    id: 'drill',
    label: 'Drill',
    description: 'Originario de Chicago, globalizado desde Londres. Más oscuro y agresivo que el trap.',
    bpmRange: [135, 150],
    era: '2010 – presente',
    referentes: ['Chief Keef', 'Polo G', 'Pop Smoke', 'Headie One'],
    productores: ['Young Chop', 'DY Krazy', 'AXL Beats'],
    caracteristicas: [
      'Slides de 808 lentos y cargados',
      'Hi-hats muy definidos',
      'Melodías menores y oscuras',
      'Patterns de batería con gaps y silencios',
      'UK drill: tempo más lento, más sintetizadores',
    ],
  },
  {
    id: 'jazz-rap',
    label: 'Jazz Rap',
    description: 'La fusión entre jazz y Hip Hop. Samples de contrabajo, metales y piano acústico.',
    bpmRange: [80, 100],
    era: '1990 – presente',
    referentes: ['A Tribe Called Quest', 'De La Soul', 'Digable Planets', 'Common'],
    productores: ['Q-Tip', 'Ali Shaheed Muhammad', 'Jay Dee'],
    caracteristicas: [
      'Samples directos de jazz de los 60s-70s',
      'Contrabajo prominente en el groove',
      'Swing natural del jazz integrado',
      'Líricas introspectivas y conscientes',
      'Drums limpios sin mucho procesado',
    ],
  },
  {
    id: 'conscious',
    label: 'Conscious Hip Hop',
    description: 'Más allá del estilo, es una postura. Líricas con mensaje, crítica social y filosofía.',
    bpmRange: [85, 105],
    era: '1987 – presente',
    referentes: ['KRS-One', 'Public Enemy', 'Immortal Technique', 'Kendrick Lamar'],
    productores: ['No Doubt (Bomb Squad)', 'DJ Premier', 'No I.D.'],
    caracteristicas: [
      'Líricas con contenido social o político',
      'Samples de discursos o soul gospel',
      'Beats que refuerzan el mensaje',
      'Sin glorificación de violencia o materialismo',
      'Influencia del movimiento Black Power',
    ],
  },
  {
    id: 'cloud-rap',
    label: 'Cloud Rap',
    description: 'Atmósferas etéreas, autotune melódico y estética soñadora. Lo abstracto como norma.',
    bpmRange: [65, 90],
    era: '2010 – presente',
    referentes: ['A$AP Rocky', 'Yung Lean', 'Bladee', 'Corbin'],
    productores: ['Clams Casino', 'SpaceGhostPurrp', 'Awful Records'],
    caracteristicas: [
      'Sintetizadores con mucho reverb y delay',
      'Drums muy tenues o en segundo plano',
      'Melodías etéreas y espaciales',
      'Autotune como instrumento expresivo',
      'Tempos muy lentos y dreamy',
    ],
  },
]

export function getMachineTutorialsByMachine(machine: MachineType): MachineTutorial[] {
  return MACHINE_TUTORIALS.filter((t) => t.machine === machine)
}

export function getMachineTutorialsByStyle(style: HipHopStyle): MachineTutorial[] {
  return MACHINE_TUTORIALS.filter((t) => t.style === style)
}

export function getStyleById(id: HipHopStyle): HipHopStyleInfo | undefined {
  return HIP_HOP_STYLES.find((s) => s.id === id)
}

export const MACHINE_LABELS: Record<MachineType, string> = {
  mpc: 'Akai MPC',
  sp404: 'Roland SP-404',
  roland404: 'Roland 404',
  'akai-force': 'Akai Force',
  maschine: 'Native Instruments Maschine',
  push: 'Ableton Push',
}
