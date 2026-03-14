import type { RoundConfig, RoundType } from '@/types'

export interface RoundTypeInfo {
  type: RoundType
  label: string
  description: string
  icon: string // Phosphor icon name
  defaultDuration: number // seconds
  defaultWordInterval?: number // ms
  hasWords: boolean
  hasTheme: boolean
  hasCharacter: boolean
  hasObject: boolean
}

export const ROUND_TYPES: RoundTypeInfo[] = [
  {
    type: 'free',
    label: 'A Sangre',
    description: 'Freestyle libre sin restricciones. Pura improvisación.',
    icon: 'Fire',
    defaultDuration: 60,
    hasWords: false,
    hasTheme: false,
    hasCharacter: false,
    hasObject: false,
  },
  {
    type: 'acapella',
    label: 'Acapella',
    description: 'Sin beat. Solo tu voz y el silencio. La prueba definitiva.',
    icon: 'Microphone',
    defaultDuration: 45,
    hasWords: false,
    hasTheme: false,
    hasCharacter: false,
    hasObject: false,
  },
  {
    type: 'word-easy',
    label: 'Palabras Fáciles',
    description: 'Palabras sencillas que cambian cada cierto tiempo. Ideal para calentar.',
    icon: 'TextAa',
    defaultDuration: 60,
    defaultWordInterval: 8000,
    hasWords: true,
    hasTheme: false,
    hasCharacter: false,
    hasObject: false,
  },
  {
    type: 'word-hard',
    label: 'Palabras Difíciles',
    description: 'Palabras complejas que cambian rápido. Para MCs experimentados.',
    icon: 'Lightning',
    defaultDuration: 60,
    defaultWordInterval: 5000,
    hasWords: true,
    hasTheme: false,
    hasCharacter: false,
    hasObject: false,
  },
  {
    type: 'theme',
    label: 'Temática',
    description: 'Rapea sobre un tema específico durante toda la ronda.',
    icon: 'BookOpen',
    defaultDuration: 90,
    hasWords: false,
    hasTheme: true,
    hasCharacter: false,
    hasObject: false,
  },
  {
    type: 'character',
    label: 'Personajes',
    description: 'Encarna un personaje y rapea desde su perspectiva.',
    icon: 'MaskHappy',
    defaultDuration: 60,
    hasWords: false,
    hasTheme: false,
    hasCharacter: true,
    hasObject: false,
  },
  {
    type: 'object',
    label: 'Objetos',
    description: 'Improvisa incluyendo un objeto aleatorio en tus barras.',
    icon: 'Cube',
    defaultDuration: 60,
    defaultWordInterval: 10000,
    hasWords: false,
    hasTheme: false,
    hasCharacter: false,
    hasObject: true,
  },
  {
    type: 'deluxe',
    label: 'Deluxe',
    description: 'Todo combinado: palabras, temas y objetos. El modo más exigente.',
    icon: 'Crown',
    defaultDuration: 120,
    defaultWordInterval: 6000,
    hasWords: true,
    hasTheme: true,
    hasCharacter: false,
    hasObject: true,
  },
]

export function getRoundTypeInfo(type: RoundType): RoundTypeInfo {
  return ROUND_TYPES.find(r => r.type === type) ?? ROUND_TYPES[0]
}

export function createRoundConfig(type: RoundType, overrides?: Partial<RoundConfig>): RoundConfig {
  const info = getRoundTypeInfo(type)
  return {
    type: info.type,
    label: info.label,
    description: info.description,
    durationSeconds: overrides?.durationSeconds ?? info.defaultDuration,
    wordIntervalMs: overrides?.wordIntervalMs ?? info.defaultWordInterval,
  }
}

// Preset configs
export const ROUND_PRESETS = {
  warmup: [
    createRoundConfig('free', { durationSeconds: 30 }),
    createRoundConfig('word-easy'),
    createRoundConfig('free'),
  ],
  training: [
    createRoundConfig('word-easy'),
    createRoundConfig('theme'),
    createRoundConfig('word-hard'),
    createRoundConfig('object'),
    createRoundConfig('free'),
  ],
  battle: [
    createRoundConfig('free', { durationSeconds: 60 }),
    createRoundConfig('word-hard'),
    createRoundConfig('character'),
    createRoundConfig('deluxe'),
  ],
  hardcore: [
    createRoundConfig('acapella'),
    createRoundConfig('word-hard', { wordIntervalMs: 3000 }),
    createRoundConfig('theme'),
    createRoundConfig('character'),
    createRoundConfig('deluxe', { durationSeconds: 180 }),
  ],
} as const
