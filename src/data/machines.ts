import type { MachineTutorial, MachineType, HipHopStyle } from '@/types'

// Tutoriales de máquinas secuenciadoras y samplers clásicos del Hip Hop
export const MACHINE_TUTORIALS: MachineTutorial[] = [
  // ── MPC ─────────────────────────────────────────────────────────────────────
  {
    id: 'mpc-intro',
    machine: 'mpc',
    title: 'MPC: Introducción y workflow básico',
    description: 'Qué es una MPC, cómo funciona y por qué cambió la historia de la producción Hip Hop.',
    videoId: 'QYUVQpP3kDY',
    level: 'Toy',
  },
  {
    id: 'mpc-sampling',
    machine: 'mpc',
    title: 'MPC: Cómo samplear correctamente',
    description: 'Graba samples desde vinilo, choppea y asigna a los pads. Flujo completo.',
    videoId: 'BkMnRXF1MBY',
    level: 'Writer',
  },
  {
    id: 'mpc-boom-bap',
    machine: 'mpc',
    title: 'MPC: Hacer un beat boom bap clásico',
    description: 'Patrón de batería, swing del 60%, samples de jazz y el sonido de NY.',
    videoId: 'hOKhPCaXECU',
    level: 'Writer',
    style: 'boom-bap',
  },
  {
    id: 'mpc-live-performance',
    machine: 'mpc',
    title: 'MPC: Performance en vivo',
    description: 'Cómo usar la MPC en directo: armar sets, mutes, efectos en tiempo real.',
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
