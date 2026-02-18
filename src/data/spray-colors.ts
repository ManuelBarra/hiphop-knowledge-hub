/**
 * Spray Paint Color Palette
 *
 * Colors inspired by Montana, Ironlak, and Molotow spray paint lines.
 * Organized by category for easy navigation.
 */

export interface ColorSwatch {
  id: string;
  name: string;
  nameEs: string;
  hex: string;
  category: ColorCategory;
}

export type ColorCategory =
  | 'essentials'
  | 'primary'
  | 'secondary'
  | 'neon'
  | 'earth'
  | 'metallic'
  | 'skin';

export interface CategoryInfo {
  id: ColorCategory;
  name: string;
  nameEs: string;
}

export const COLOR_CATEGORIES: CategoryInfo[] = [
  { id: 'essentials', name: 'Essentials', nameEs: 'Esenciales' },
  { id: 'primary', name: 'Primary', nameEs: 'Primarios' },
  { id: 'secondary', name: 'Secondary', nameEs: 'Secundarios' },
  { id: 'neon', name: 'Neon', nameEs: 'Neon' },
  { id: 'earth', name: 'Earth', nameEs: 'Tierra' },
  { id: 'metallic', name: 'Metallic', nameEs: 'Metalicos' },
  { id: 'skin', name: 'Skin Tones', nameEs: 'Tonos Piel' },
];

export const SPRAY_COLORS: ColorSwatch[] = [
  // Essentials - The foundation of any piece
  { id: 'black', name: 'Black', nameEs: 'Negro', hex: '#0A0A0A', category: 'essentials' },
  { id: 'white', name: 'White', nameEs: 'Blanco', hex: '#FAFAFA', category: 'essentials' },
  { id: 'grey-dark', name: 'Dark Grey', nameEs: 'Gris Oscuro', hex: '#3D3D3D', category: 'essentials' },
  { id: 'grey', name: 'Grey', nameEs: 'Gris', hex: '#808080', category: 'essentials' },
  { id: 'grey-light', name: 'Light Grey', nameEs: 'Gris Claro', hex: '#C0C0C0', category: 'essentials' },

  // Primary - Bold statement colors
  { id: 'red-flame', name: 'Flame Red', nameEs: 'Rojo Fuego', hex: '#E32636', category: 'primary' },
  { id: 'red-blood', name: 'Blood Red', nameEs: 'Rojo Sangre', hex: '#8B0000', category: 'primary' },
  { id: 'blue-royal', name: 'Royal Blue', nameEs: 'Azul Real', hex: '#4169E1', category: 'primary' },
  { id: 'blue-navy', name: 'Navy Blue', nameEs: 'Azul Marino', hex: '#1B1B6F', category: 'primary' },
  { id: 'yellow-cadmium', name: 'Cadmium Yellow', nameEs: 'Amarillo Cadmio', hex: '#FFF600', category: 'primary' },
  { id: 'yellow-gold', name: 'Golden Yellow', nameEs: 'Amarillo Dorado', hex: '#FFD700', category: 'primary' },

  // Secondary - Complementary tones
  { id: 'violet', name: 'Violet', nameEs: 'Violeta', hex: '#8B00FF', category: 'secondary' },
  { id: 'purple', name: 'Purple', nameEs: 'Purpura', hex: '#6B2D7B', category: 'secondary' },
  { id: 'orange', name: 'Orange', nameEs: 'Naranja', hex: '#FF6600', category: 'secondary' },
  { id: 'orange-red', name: 'Red Orange', nameEs: 'Naranja Rojo', hex: '#FF4500', category: 'secondary' },
  { id: 'green-lime', name: 'Lime Green', nameEs: 'Verde Lima', hex: '#32CD32', category: 'secondary' },
  { id: 'green-forest', name: 'Forest Green', nameEs: 'Verde Bosque', hex: '#228B22', category: 'secondary' },
  { id: 'cyan', name: 'Cyan', nameEs: 'Cian', hex: '#00CED1', category: 'secondary' },
  { id: 'magenta', name: 'Magenta', nameEs: 'Magenta', hex: '#FF00FF', category: 'secondary' },
  { id: 'pink', name: 'Pink', nameEs: 'Rosa', hex: '#FF69B4', category: 'secondary' },

  // Neon - High visibility fluorescent colors
  { id: 'neon-pink', name: 'Neon Pink', nameEs: 'Rosa Neon', hex: '#FF6EC7', category: 'neon' },
  { id: 'neon-green', name: 'Neon Green', nameEs: 'Verde Neon', hex: '#39FF14', category: 'neon' },
  { id: 'neon-orange', name: 'Neon Orange', nameEs: 'Naranja Neon', hex: '#FF5F1F', category: 'neon' },
  { id: 'neon-yellow', name: 'Neon Yellow', nameEs: 'Amarillo Neon', hex: '#DFFF00', category: 'neon' },
  { id: 'neon-blue', name: 'Neon Blue', nameEs: 'Azul Neon', hex: '#1B03A3', category: 'neon' },

  // Earth - Natural organic tones
  { id: 'brown', name: 'Brown', nameEs: 'Marron', hex: '#8B4513', category: 'earth' },
  { id: 'brown-dark', name: 'Dark Brown', nameEs: 'Marron Oscuro', hex: '#3D2314', category: 'earth' },
  { id: 'terracotta', name: 'Terracotta', nameEs: 'Terracota', hex: '#E2725B', category: 'earth' },
  { id: 'olive', name: 'Olive', nameEs: 'Oliva', hex: '#808000', category: 'earth' },
  { id: 'burgundy', name: 'Burgundy', nameEs: 'Burdeos', hex: '#800020', category: 'earth' },
  { id: 'rust', name: 'Rust', nameEs: 'Oxido', hex: '#B7410E', category: 'earth' },

  // Metallic - Chrome and metal effects (simulated)
  { id: 'chrome', name: 'Chrome', nameEs: 'Cromo', hex: '#C4C4C4', category: 'metallic' },
  { id: 'silver', name: 'Silver', nameEs: 'Plata', hex: '#A8A8A8', category: 'metallic' },
  { id: 'gold', name: 'Gold', nameEs: 'Oro', hex: '#D4AF37', category: 'metallic' },
  { id: 'copper', name: 'Copper', nameEs: 'Cobre', hex: '#B87333', category: 'metallic' },
  { id: 'bronze', name: 'Bronze', nameEs: 'Bronce', hex: '#CD7F32', category: 'metallic' },

  // Skin Tones - For character work
  { id: 'skin-light', name: 'Light Skin', nameEs: 'Piel Clara', hex: '#FFE0BD', category: 'skin' },
  { id: 'skin-medium', name: 'Medium Skin', nameEs: 'Piel Media', hex: '#D1A684', category: 'skin' },
  { id: 'skin-tan', name: 'Tan Skin', nameEs: 'Piel Bronceada', hex: '#A67B5B', category: 'skin' },
  { id: 'skin-brown', name: 'Brown Skin', nameEs: 'Piel Morena', hex: '#8D5524', category: 'skin' },
  { id: 'skin-dark', name: 'Dark Skin', nameEs: 'Piel Oscura', hex: '#4A2912', category: 'skin' },
];

/**
 * Get colors by category
 */
export function getColorsByCategory(category: ColorCategory): ColorSwatch[] {
  return SPRAY_COLORS.filter(color => color.category === category);
}

/**
 * Get color by ID
 */
export function getColorById(id: string): ColorSwatch | undefined {
  return SPRAY_COLORS.find(color => color.id === id);
}

/**
 * Parse hex color to RGB
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) {
    return { r: 0, g: 0, b: 0 };
  }
  return {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  };
}

/**
 * Convert RGB to hex
 */
export function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(x => {
    const hex = Math.round(x).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
}

/**
 * Get default starting color
 */
export function getDefaultColor(): string {
  return SPRAY_COLORS.find(c => c.id === 'black')?.hex ?? '#0A0A0A';
}

/**
 * Maximum recent colors to store
 */
export const MAX_RECENT_COLORS = 12;
