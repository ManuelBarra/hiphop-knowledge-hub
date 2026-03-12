// ════════════════════════════════════════════════════════════════
// Color Cluster Assignment
// HSL-based color distribution for rhyme clusters
// ════════════════════════════════════════════════════════════════

// Curated palette for first 12 clusters (high contrast, accessible)
const CURATED_PALETTE = [
  '#f59e0b', // amber
  '#06b6d4', // cyan
  '#10b981', // emerald
  '#f43f5e', // rose
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#3b82f6', // blue
  '#22c55e', // green
  '#f97316', // orange
  '#a855f7', // purple
  '#14b8a6', // teal
  '#e11d48', // red
]

/**
 * Generate a color for cluster index N using HSL distribution
 * Used as fallback when we exceed the curated palette
 */
function generateHSLColor(index: number, total: number): string {
  // Distribute hues evenly around the color wheel
  // Start at 30° (warm) and offset to avoid overlap with curated colors
  const hue = (30 + (index * 360) / Math.max(total, 1)) % 360
  const saturation = 70 + (index % 3) * 5 // 70-80%
  const lightness = 55 + (index % 4) * 3   // 55-64%

  return hslToHex(hue, saturation, lightness)
}

/**
 * Convert HSL values to hex color string
 */
function hslToHex(h: number, s: number, l: number): string {
  s /= 100
  l /= 100

  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2

  let r = 0, g = 0, b = 0

  if (h < 60) { r = c; g = x; b = 0 }
  else if (h < 120) { r = x; g = c; b = 0 }
  else if (h < 180) { r = 0; g = c; b = x }
  else if (h < 240) { r = 0; g = x; b = c }
  else if (h < 300) { r = x; g = 0; b = c }
  else { r = c; g = 0; b = x }

  const toHex = (v: number) => {
    const hex = Math.round((v + m) * 255).toString(16)
    return hex.length === 1 ? '0' + hex : hex
  }

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

/**
 * Assign maximally-separated colors to rhyme clusters
 */
export function assignClusterColors(
  clusterIds: string[],
): Map<string, string> {
  const colorMap = new Map<string, string>()

  clusterIds.forEach((id, index) => {
    if (index < CURATED_PALETTE.length) {
      colorMap.set(id, CURATED_PALETTE[index])
    } else {
      colorMap.set(id, generateHSLColor(index, clusterIds.length))
    }
  })

  return colorMap
}

/**
 * Get a specific color from the palette by index
 */
export function getClusterColor(index: number): string {
  if (index < CURATED_PALETTE.length) return CURATED_PALETTE[index]
  return generateHSLColor(index, 20)
}

export { CURATED_PALETTE }
