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
  distance: number;      // 5-30 cm (simulated)
  velocity: number;      // pixels per millisecond
  color: string;         // hex color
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

  // Parse color once
  const rgb = hexToRgb(color);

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
 * Render spray particles to a canvas context
 */
export function renderSprayToCanvas(
  ctx: CanvasRenderingContext2D,
  result: SprayResult
): void {
  const { particles, rgb } = result;

  for (const particle of particles) {
    ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${particle.opacity})`;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();
  }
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
