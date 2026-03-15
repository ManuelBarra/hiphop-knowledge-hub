/**
 * Spray Paint Simulation Engine
 *
 * Generates realistic spray paint particles based on:
 * - Cap type (affects spread pattern and density)
 * - Distance (closer = tighter spray, farther = wider spread)
 * - Velocity (slower = denser, faster = sparser)
 */

import { type CapDefinition } from '@/data/spray-caps';
import { hexToRgb } from '@/data/spray-colors';

// ════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════

export interface Point {
  x: number;
  y: number;
}

export interface SprayParticle {
  x: number;
  y: number;
  opacity: number;
  size: number;
}

export interface SprayConfig {
  cap: CapDefinition;
  distance: number;        // 5-30 cm (simulated)
  velocity: number;        // pixels per millisecond
  color: string;           // hex color
  gradientColor?: string;  // second color for gradient spray
  gradientT?: number;      // 0 = color1, 1 = color2 (progress along stroke)
}

export interface SprayResult {
  particles: SprayParticle[];
  rgb: { r: number; g: number; b: number };
}

// ════════════════════════════════════════════════════════════════
// CONSTANTS
// ════════════════════════════════════════════════════════════════

// Distance normalization: 15cm is considered "normal" distance
const NORMAL_DISTANCE = 15;

// Velocity thresholds for particle density calculation
const MIN_VELOCITY = 0.05;   // pixels/ms - practically stationary
const MAX_VELOCITY = 5.0;    // pixels/ms - fast swipe

// Distance range
export const MIN_DISTANCE = 5;
export const MAX_DISTANCE = 30;
export const DEFAULT_DISTANCE = 15;

// Distance step for keyboard controls
export const DISTANCE_STEP = 2;

// ════════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ════════════════════════════════════════════════════════════════

/**
 * Clamp a value between min and max
 */
function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Generate a random number with Gaussian (normal) distribution
 * Using Box-Muller transform
 */
function randomGaussian(): number {
  const u1 = Math.random();
  const u2 = Math.random();
  // Avoid log(0)
  const safeU1 = Math.max(u1, 0.0001);
  return Math.sqrt(-2 * Math.log(safeU1)) * Math.cos(2 * Math.PI * u2);
}

/**
 * Linear interpolation
 */
function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Interpolate between two hex colors, returns {r, g, b}
 */
function lerpColor(hex1: string, hex2: string, t: number): { r: number; g: number; b: number } {
  const c1 = hexToRgbValues(hex1);
  const c2 = hexToRgbValues(hex2);
  return {
    r: Math.round(c1.r + (c2.r - c1.r) * t),
    g: Math.round(c1.g + (c2.g - c1.g) * t),
    b: Math.round(c1.b + (c2.b - c1.b) * t),
  };
}

// ════════════════════════════════════════════════════════════════
// CORE SPRAY GENERATION
// ════════════════════════════════════════════════════════════════

/**
 * Generate spray particles at a given position
 *
 * The spray pattern is based on:
 * 1. Cap type - determines base radius, particle count, opacity
 * 2. Distance - affects spread (farther = wider cone)
 * 3. Velocity - affects density (slower = more particles)
 */
export function generateSprayParticles(
  centerX: number,
  centerY: number,
  config: SprayConfig
): SprayResult {
  const { cap, distance, velocity, color } = config;

  // Parse color — use gradient interpolation when both gradient fields are present
  const rgb = (config.gradientColor !== undefined && config.gradientT !== undefined)
    ? lerpColor(color, config.gradientColor, clamp(config.gradientT, 0, 1))
    : hexToRgb(color);

  // 1. Calculate effective spray radius based on cap and distance
  // Distance affects spread: farther = wider cone
  const distanceFactor = distance / NORMAL_DISTANCE;
  const baseRadius = cap.baseRadius * distanceFactor;

  // 2. Calculate particle count based on velocity
  // Slower movement = more particles (denser spray)
  const normalizedVelocity = clamp(velocity, MIN_VELOCITY, MAX_VELOCITY);
  const velocityFactor = 1 - ((normalizedVelocity - MIN_VELOCITY) / (MAX_VELOCITY - MIN_VELOCITY));

  // Particle count interpolated between min and max
  const particleCount = Math.floor(
    lerp(cap.minParticles, cap.maxParticles, velocityFactor)
  );

  // 3. Distance affects opacity (farther = lighter spray)
  const distanceOpacityFactor = 1 - ((distance - MIN_DISTANCE) / (MAX_DISTANCE - MIN_DISTANCE)) * 0.5;

  // 4. Generate particles
  const particles: SprayParticle[] = [];

  for (let i = 0; i < particleCount; i++) {
    // Random angle for circular distribution
    const angle = Math.random() * Math.PI * 2;

    // Calculate radius based on cap type
    let radius: number;

    if (cap.type === 'calligraphy') {
      // Elliptical distribution for calligraphy cap
      // The ellipse is oriented along the horizontal axis
      const xRadius = baseRadius * cap.aspectRatio;
      const yRadius = baseRadius;

      // Use Gaussian for natural center-weighted distribution
      const gaussianFactor = Math.abs(randomGaussian()) * 0.5;

      // Calculate elliptical radius at this angle
      const ellipseRadius = (xRadius * yRadius) / Math.sqrt(
        Math.pow(yRadius * Math.cos(angle), 2) +
        Math.pow(xRadius * Math.sin(angle), 2)
      );

      radius = gaussianFactor * ellipseRadius;
    } else {
      // Circular distribution with Gaussian falloff (more particles in center)
      radius = Math.abs(randomGaussian()) * baseRadius * 0.5;
    }

    // Clamp radius to prevent particles outside spray area
    radius = Math.min(radius, baseRadius);

    // 5. Calculate opacity with edge falloff
    // Particles at the edge are less opaque
    const normalizedRadius = radius / baseRadius;
    const edgeFactor = 1 - Math.pow(normalizedRadius, cap.softness);

    // Final opacity combines cap base, edge falloff, distance, and random variation
    const baseOpacity = cap.opacity * edgeFactor * distanceOpacityFactor;
    const opacity = baseOpacity * (0.7 + Math.random() * 0.5);

    // 6. Calculate particle size with slight random variation
    const size = cap.particleSize * (0.7 + Math.random() * 0.6);

    // 7. Calculate final position
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;

    particles.push({
      x,
      y,
      opacity: clamp(opacity, 0, 1),
      size: Math.max(0.3, size)
    });
  }

  return { particles, rgb };
}

// ════════════════════════════════════════════════════════════════
// INTERPOLATION FOR SMOOTH STROKES
// ════════════════════════════════════════════════════════════════

/**
 * Interpolate points between two positions for smooth strokes
 * Returns array of points at regular intervals
 */
export function interpolatePoints(
  start: Point,
  end: Point,
  spacing: number
): Point[] {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const distance = Math.sqrt(dx * dx + dy * dy);

  // If points are very close, just return the end point
  if (distance < spacing) {
    return [end];
  }

  const steps = Math.ceil(distance / spacing);
  const points: Point[] = [];

  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    points.push({
      x: start.x + dx * t,
      y: start.y + dy * t
    });
  }

  return points;
}

/**
 * Calculate velocity from two points and time delta
 */
export function calculateVelocity(
  prev: Point,
  current: Point,
  deltaTime: number
): number {
  if (deltaTime <= 0) return 0;

  const dx = current.x - prev.x;
  const dy = current.y - prev.y;
  const distance = Math.sqrt(dx * dx + dy * dy);

  return distance / deltaTime;
}

// ════════════════════════════════════════════════════════════════
// CANVAS RENDERING
// ════════════════════════════════════════════════════════════════

/**
 * Render spray particles using radial gradients for realistic spray texture.
 * Each particle is a soft gradient circle, blended with globalAlpha.
 * Supports blend modes for multiply (shadows) and screen (highlights).
 */
export function renderSprayToCanvas(
  ctx: CanvasRenderingContext2D,
  result: SprayResult,
  blendMode: GlobalCompositeOperation = 'source-over'
): void {
  const { particles, rgb } = result;

  ctx.save();
  ctx.globalCompositeOperation = blendMode;

  for (const particle of particles) {
    const r = particle.size * 2.5;
    const grad = ctx.createRadialGradient(
      particle.x, particle.y, 0,
      particle.x, particle.y, r
    );
    const a = particle.opacity;
    grad.addColorStop(0,   `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Math.min(a * 1.2, 1)})`);
    grad.addColorStop(0.4, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a})`);
    grad.addColorStop(0.8, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a * 0.3})`);
    grad.addColorStop(1,   `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Render eraser stroke using destination-out composite operation.
 * Erases paint revealing the background image or fill color.
 */
export function renderEraserToCanvas(
  ctx: CanvasRenderingContext2D,
  result: SprayResult
): void {
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';

  for (const particle of result.particles) {
    const r = particle.size * 4;
    const grad = ctx.createRadialGradient(
      particle.x, particle.y, 0,
      particle.x, particle.y, r
    );
    grad.addColorStop(0,   `rgba(0,0,0,${particle.opacity})`);
    grad.addColorStop(0.6, `rgba(0,0,0,${particle.opacity * 0.5})`);
    grad.addColorStop(1,   'rgba(0,0,0,0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Scanline flood fill at pixel coordinates.
 * Fills an area of similar color with the target color.
 * @param tolerance 0-255 — color difference threshold
 */
export function floodFill(
  ctx: CanvasRenderingContext2D,
  startX: number,
  startY: number,
  fillColor: string,
  width: number,
  height: number,
  tolerance = 32
): void {
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  const sx = Math.round(startX);
  const sy = Math.round(startY);
  if (sx < 0 || sx >= width || sy < 0 || sy >= height) return;

  // Parse fill color
  const tmp = document.createElement('canvas').getContext('2d')!;
  tmp.fillStyle = fillColor;
  tmp.fillRect(0, 0, 1, 1);
  const [fr, fg, fb, fa] = Array.from(tmp.getImageData(0, 0, 1, 1).data);

  const idx = (y: number, x: number) => (y * width + x) * 4;
  const target = idx(sy, sx);
  const tr = data[target], tg = data[target + 1], tb = data[target + 2], ta = data[target + 3];

  // Don't fill if already same color
  if (tr === fr && tg === fg && tb === fb && ta === fa) return;

  const withinTolerance = (i: number) => {
    return (
      Math.abs(data[i]     - tr) <= tolerance &&
      Math.abs(data[i + 1] - tg) <= tolerance &&
      Math.abs(data[i + 2] - tb) <= tolerance &&
      Math.abs(data[i + 3] - ta) <= tolerance
    );
  };

  const visited = new Uint8Array(width * height);
  const stack: number[] = [sy * width + sx];
  visited[sy * width + sx] = 1;

  while (stack.length > 0) {
    const pos = stack.pop()!;
    const x = pos % width;
    const y = Math.floor(pos / width);
    const i = pos * 4;

    data[i]     = fr;
    data[i + 1] = fg;
    data[i + 2] = fb;
    data[i + 3] = fa;

    const neighbors = [
      pos - width, // up
      pos + width, // down
      pos - 1,     // left
      pos + 1,     // right
    ];

    for (const n of neighbors) {
      if (n < 0 || n >= width * height) continue;
      const nx = n % width;
      const ny = Math.floor(n / width);
      // Prevent wrapping across left/right edges
      if (Math.abs(nx - x) > 1) continue;
      if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
      if (!visited[n] && withinTolerance(n * 4)) {
        visited[n] = 1;
        stack.push(n);
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

/**
 * Apply auto-outline around all non-background areas.
 * Detects alpha edges and draws a stroke around painted regions.
 */
export function applyOutlineToCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  outlineColor = '#000000',
  thickness = 4,
  bgColor = '#1a1a1a'
): void {
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  // Parse background color to detect unpainted pixels
  const bgRgb = hexToRgbValues(bgColor);

  const isPainted = (i: number): boolean => {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    return !(
      Math.abs(r - bgRgb.r) < 20 &&
      Math.abs(g - bgRgb.g) < 20 &&
      Math.abs(b - bgRgb.b) < 20
    );
  };

  // Find edge pixels
  const edgeMap = new Uint8Array(width * height);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = (y * width + x) * 4;
      if (!isPainted(i)) continue;
      // Check if any neighbor is unpainted
      const neighbors = [
        ((y - 1) * width + x) * 4,
        ((y + 1) * width + x) * 4,
        (y * width + x - 1) * 4,
        (y * width + x + 1) * 4,
      ];
      if (neighbors.some(n => !isPainted(n))) {
        edgeMap[y * width + x] = 1;
      }
    }
  }

  // Draw outline using canvas stroke
  const tmp = document.createElement('canvas');
  tmp.width = width;
  tmp.height = height;
  const tmpCtx = tmp.getContext('2d')!;

  // Put edge map as mask
  const maskData = tmpCtx.createImageData(width, height);
  for (let i = 0; i < edgeMap.length; i++) {
    if (edgeMap[i]) {
      maskData.data[i * 4]     = 0;
      maskData.data[i * 4 + 1] = 0;
      maskData.data[i * 4 + 2] = 0;
      maskData.data[i * 4 + 3] = 255;
    }
  }
  tmpCtx.putImageData(maskData, 0, 0);

  // Draw outline by stroking expanded area
  ctx.save();
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = thickness;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.drawImage(tmp, 0, 0);
  ctx.restore();
}

/**
 * Apply drop shadow to all painted areas.
 */
export function applyDropShadow(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  shadowColor = '#000000',
  blur = 20,
  offsetX = 8,
  offsetY = 8
): void {
  // Snapshot current content
  const snapshot = ctx.getImageData(0, 0, width, height);

  // Draw shadow layer below
  const tmp = document.createElement('canvas');
  tmp.width = width;
  tmp.height = height;
  const tmpCtx = tmp.getContext('2d')!;
  tmpCtx.putImageData(snapshot, 0, 0);

  ctx.save();
  ctx.shadowColor = shadowColor;
  ctx.shadowBlur = blur;
  ctx.shadowOffsetX = offsetX;
  ctx.shadowOffsetY = offsetY;
  ctx.drawImage(tmp, 0, 0);
  ctx.restore();

  // Redraw original on top (no shadow)
  ctx.putImageData(snapshot, 0, 0);
}

// ════════════════════════════════════════════════════════════════
// DRIP SIMULATION
// ════════════════════════════════════════════════════════════════

export interface DripParticle {
  x: number;
  y: number;          // spawn Y (tip of drip)
  velocityY: number;
  width: number;      // drip width in px
  r: number;
  g: number;
  b: number;
  opacity: number;
  length: number;     // current drip tail length (grows each frame)
  maxLength: number;
}

export const DRIP_VELOCITY_THRESHOLD = 0.4;  // px/ms — below this → may spawn drip
export const DRIP_SPAWN_CHANCE = 0.015;       // per spray call at low velocity
export const DRIP_VISCOSITY = 0.985;          // velocity multiplier each frame
export const DRIP_INITIAL_VELOCITY = 1.8;    // px/frame

/**
 * Maybe spawn a drip at given point given current velocity.
 * Returns new DripParticle or null.
 */
export function maybeSpawnDrip(
  x: number,
  y: number,
  velocity: number,
  rgb: { r: number; g: number; b: number },
  cap: CapDefinition
): DripParticle | null {
  if (velocity > DRIP_VELOCITY_THRESHOLD) return null;
  if (Math.random() > DRIP_SPAWN_CHANCE) return null;

  return {
    x: x + (Math.random() - 0.5) * cap.baseRadius * 0.4,
    y,
    velocityY: DRIP_INITIAL_VELOCITY + Math.random() * 1.2,
    width: cap.particleSize * (0.6 + Math.random() * 0.8),
    r: rgb.r,
    g: rgb.g,
    b: rgb.b,
    opacity: 0.75 + Math.random() * 0.2,
    length: 0,
    maxLength: 40 + Math.random() * 80,
  };
}

/**
 * Advance all drip particles one frame.
 * Mutates the array in-place (removes finished drips).
 */
export function updateDrips(drips: DripParticle[], canvasHeight: number): void {
  for (let i = drips.length - 1; i >= 0; i--) {
    const d = drips[i];
    d.length += d.velocityY;
    d.velocityY *= DRIP_VISCOSITY;
    if (
      d.y + d.length >= canvasHeight ||
      d.length >= d.maxLength ||
      d.velocityY < 0.1
    ) {
      drips.splice(i, 1);
    }
  }
}

/**
 * Render all active drips to the given canvas context.
 */
export function renderDrips(ctx: CanvasRenderingContext2D, drips: DripParticle[]): void {
  if (drips.length === 0) return;
  ctx.save();
  for (const d of drips) {
    const grad = ctx.createLinearGradient(d.x, d.y, d.x, d.y + d.length);
    grad.addColorStop(0, `rgba(${d.r},${d.g},${d.b},${d.opacity})`);
    grad.addColorStop(0.7, `rgba(${d.r},${d.g},${d.b},${d.opacity * 0.6})`);
    grad.addColorStop(1, `rgba(${d.r},${d.g},${d.b},0)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    // Tapered teardrop: wide at top, pointed at bottom
    ctx.ellipse(
      d.x,
      d.y + d.length * 0.3,
      d.width / 2,
      Math.max(d.length * 0.7, 1),
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
  ctx.restore();
}

// Internal helper
function hexToRgbValues(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
    : { r: 0, g: 0, b: 0 };
}

/**
 * Get spacing for point interpolation based on cap type
 * Smaller caps need finer interpolation for smooth lines
 */
export function getInterpolationSpacing(cap: CapDefinition): number {
  // Spacing is roughly 1/3 of the cap's base radius
  // This ensures smooth continuous strokes
  return Math.max(2, cap.baseRadius * 0.3);
}

// ════════════════════════════════════════════════════════════════
// CURSOR PREVIEW
// ════════════════════════════════════════════════════════════════

/**
 * Calculate the effective spray radius for cursor preview
 */
export function getEffectiveRadius(cap: CapDefinition, distance: number): number {
  const distanceFactor = distance / NORMAL_DISTANCE;
  return cap.baseRadius * distanceFactor;
}

/**
 * Generate SVG cursor for spray preview
 */
export function generateSprayCursor(
  cap: CapDefinition,
  distance: number,
  color: string
): string {
  const radius = getEffectiveRadius(cap, distance);
  const size = Math.max(radius * 2 + 10, 24);
  const center = size / 2;

  // For calligraphy cap, show ellipse
  const isCalligraphy = cap.type === 'calligraphy';
  const xRadius = isCalligraphy ? radius * cap.aspectRatio : radius;
  const yRadius = radius;

  const svg = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sprayGradient">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.5"/>
          <stop offset="70%" stop-color="${color}" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse
        cx="${center}"
        cy="${center}"
        rx="${xRadius}"
        ry="${yRadius}"
        fill="url(#sprayGradient)"
        stroke="${color}"
        stroke-width="0.5"
        stroke-opacity="0.5"
      />
      <line x1="${center - 4}" y1="${center}" x2="${center + 4}" y2="${center}"
            stroke="white" stroke-width="1" stroke-opacity="0.8"/>
      <line x1="${center}" y1="${center - 4}" x2="${center}" y2="${center + 4}"
            stroke="white" stroke-width="1" stroke-opacity="0.8"/>
    </svg>
  `;

  return `url("data:image/svg+xml,${encodeURIComponent(svg.trim())}") ${center} ${center}, crosshair`;
}

// ════════════════════════════════════════════════════════════════
// HISTORY MANAGEMENT
// ════════════════════════════════════════════════════════════════

export const MAX_HISTORY_SIZE = 25;

/**
 * Create a snapshot of canvas state for undo/redo
 */
export function createCanvasSnapshot(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
): ImageData {
  return ctx.getImageData(0, 0, width, height);
}

/**
 * Restore canvas state from snapshot
 */
export function restoreCanvasSnapshot(
  ctx: CanvasRenderingContext2D,
  snapshot: ImageData
): void {
  ctx.putImageData(snapshot, 0, 0);
}
