/**
 * Spray Can Cap Definitions
 *
 * Each cap type affects the spray pattern, coverage, and style.
 * Parameters are calibrated to simulate real graffiti caps.
 */

export type CapType =
  | 'skinny'
  | 'thin'
  | 'soft'
  | 'fat'
  | 'super-fat'
  | 'calligraphy';

export interface CapDefinition {
  type: CapType;
  name: string;
  nameEs: string;
  description: string;
  descriptionEs: string;

  // Spray characteristics
  baseRadius: number;      // Base radius in pixels at 15cm distance
  minParticles: number;    // Minimum particles per spray burst (fast movement)
  maxParticles: number;    // Maximum particles per burst (slow/stationary)
  particleSize: number;    // Average particle size in pixels
  opacity: number;         // Base opacity (0-1)
  softness: number;        // Edge falloff exponent (1 = sharp, 3 = very soft)
  aspectRatio: number;     // For calligraphy cap (1 = circular, >1 = elliptical)

  // Visual representation
  icon: string;            // Lucide icon name
  color: string;           // UI accent color
  shortcut: string;        // Keyboard shortcut
}

export const SPRAY_CAPS: Record<CapType, CapDefinition> = {
  skinny: {
    type: 'skinny',
    name: 'Skinny Cap',
    nameEs: 'Pico Skinny',
    description: 'Ultra-fine lines for details and outlines. 0.4-1.5cm width.',
    descriptionEs: 'Lineas ultra finas para detalles y outlines. 0.4-1.5cm de ancho.',
    baseRadius: 8,
    minParticles: 15,
    maxParticles: 40,
    particleSize: 0.5,
    opacity: 0.85,
    softness: 1.5,
    aspectRatio: 1,
    icon: 'Pencil',
    color: '#58a4b0',
    shortcut: '1'
  },

  thin: {
    type: 'thin',
    name: 'Thin Cap',
    nameEs: 'Pico Fino',
    description: 'Precise lines for lettering and tags. 1-2cm width.',
    descriptionEs: 'Lineas precisas para lettering y tags. 1-2cm de ancho.',
    baseRadius: 14,
    minParticles: 25,
    maxParticles: 60,
    particleSize: 0.6,
    opacity: 0.8,
    softness: 1.8,
    aspectRatio: 1,
    icon: 'Minus',
    color: '#0c7c59',
    shortcut: '2'
  },

  soft: {
    type: 'soft',
    name: 'Soft Cap',
    nameEs: 'Pico Suave',
    description: 'Smooth fades and gradients. 2-3cm with soft edges.',
    descriptionEs: 'Degradados y transiciones suaves. 2-3cm con bordes difusos.',
    baseRadius: 22,
    minParticles: 40,
    maxParticles: 100,
    particleSize: 0.7,
    opacity: 0.55,
    softness: 2.8,
    aspectRatio: 1,
    icon: 'Cloud',
    color: '#d64933',
    shortcut: '3'
  },

  fat: {
    type: 'fat',
    name: 'Fat Cap',
    nameEs: 'Pico Gordo',
    description: 'Bold fills and coverage. 3-5cm width.',
    descriptionEs: 'Rellenos y cobertura amplia. 3-5cm de ancho.',
    baseRadius: 35,
    minParticles: 60,
    maxParticles: 150,
    particleSize: 0.8,
    opacity: 0.7,
    softness: 2.0,
    aspectRatio: 1,
    icon: 'Circle',
    color: '#f5a623',
    shortcut: '4'
  },

  'super-fat': {
    type: 'super-fat',
    name: 'Super Fat Cap',
    nameEs: 'Pico Ultra Gordo',
    description: 'Maximum coverage for backgrounds. 5-8cm width.',
    descriptionEs: 'Cobertura maxima para fondos. 5-8cm de ancho.',
    baseRadius: 55,
    minParticles: 100,
    maxParticles: 250,
    particleSize: 1.0,
    opacity: 0.65,
    softness: 2.2,
    aspectRatio: 1,
    icon: 'Square',
    color: '#9b2eff',
    shortcut: '5'
  },

  calligraphy: {
    type: 'calligraphy',
    name: 'Calligraphy Cap',
    nameEs: 'Pico Caligrafico',
    description: 'Oval pattern for varied strokes like a chisel tip.',
    descriptionEs: 'Patron ovalado para trazos variados como punta biselada.',
    baseRadius: 25,
    minParticles: 35,
    maxParticles: 90,
    particleSize: 0.65,
    opacity: 0.72,
    softness: 1.8,
    aspectRatio: 2.5,
    icon: 'Feather',
    color: '#00d4ff',
    shortcut: '6'
  }
};

/**
 * Get cap definition by type
 */
export function getCap(type: CapType): CapDefinition {
  return SPRAY_CAPS[type];
}

/**
 * Get all caps as array for UI rendering
 */
export function getAllCaps(): CapDefinition[] {
  return Object.values(SPRAY_CAPS);
}

/**
 * Get cap by keyboard shortcut
 */
export function getCapByShortcut(key: string): CapDefinition | undefined {
  return Object.values(SPRAY_CAPS).find(cap => cap.shortcut === key);
}
