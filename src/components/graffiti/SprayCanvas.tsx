'use client';

import { useRef, useEffect, useCallback, useState, forwardRef, useImperativeHandle } from 'react';
import { type CapDefinition } from '@/data/spray-caps';
import {
  generateSprayParticles,
  renderSprayToCanvas,
  renderEraserToCanvas,
  floodFill,
  applyOutlineToCanvas,
  applyDropShadow,
  interpolatePoints,
  calculateVelocity,
  getInterpolationSpacing,
  generateSprayCursor,
  createCanvasSnapshot,
  restoreCanvasSnapshot,
  MAX_HISTORY_SIZE,
  maybeSpawnDrip,
  updateDrips,
  renderDrips,
  type Point,
  type DripParticle,
} from '@/lib/spray-engine';

export type ToolType = 'spray' | 'fill' | 'eraser' | 'line' | 'eyedropper';

// ════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════

export interface SprayCanvasProps {
  width?: number;
  height?: number;
  cap: CapDefinition;
  color: string;
  distance: number;
  showGrid?: boolean;
  zoom?: number;
  className?: string;
  backgroundImageUrl?: string;
  activeTool?: ToolType;
  blendMode?: GlobalCompositeOperation;
  gradientColor?: string;
  zoomOrigin?: { x: number; y: number };
  dripEnabled?: boolean;
  onColorPicked?: (hex: string) => void;
  onDrawStart?: () => void;
  onDrawEnd?: () => void;
}

export interface SprayCanvasRef {
  undo: () => boolean;
  redo: () => boolean;
  clear: () => void;
  save: () => void;
  getCanvas: () => HTMLCanvasElement | null;
  canUndo: () => boolean;
  canRedo: () => boolean;
  getImageData: () => string | null;
  isEmpty: () => boolean;
  applyOutline: (color?: string, thickness?: number) => void;
  applyDropShadow: (color?: string, blur?: number, offsetX?: number, offsetY?: number) => void;
}

// ════════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════════

/** Load an image and return it — resolves even on error (returns null). */
function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload  = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** Composite background + paint layer into a new canvas and return it. */
function buildExportCanvas(
  bgImage: HTMLImageElement | null,
  paintCanvas: HTMLCanvasElement,
  width: number,
  height: number,
): HTMLCanvasElement {
  const out = document.createElement('canvas');
  out.width  = width;
  out.height = height;
  const ctx = out.getContext('2d')!;

  // 1. Background
  if (bgImage) {
    ctx.drawImage(bgImage, 0, 0, width, height);
  } else {
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, width, height);
  }

  // 2. Paint strokes on top
  ctx.drawImage(paintCanvas, 0, 0);
  return out;
}

// ════════════════════════════════════════════════════════════════
// COMPONENT
// ════════════════════════════════════════════════════════════════

const GRADIENT_FULL_DISTANCE = 600; // px in canvas coords for full color transition

const SprayCanvas = forwardRef<SprayCanvasRef, SprayCanvasProps>(function SprayCanvas(
  {
    width = 1920,
    height = 1080,
    cap,
    color,
    distance,
    showGrid = false,
    zoom = 1,
    className = '',
    backgroundImageUrl,
    activeTool = 'spray',
    blendMode = 'source-over',
    gradientColor,
    zoomOrigin,
    dripEnabled = false,
    onColorPicked,
    onDrawStart,
    onDrawEnd,
  },
  ref
) {
  // Loaded bg image — kept only for export compositing
  const bgImageRef = useRef<HTMLImageElement | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  // Offscreen canvas contains ONLY paint strokes (transparent base)
  const offscreenCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const isDrawingRef      = useRef(false);
  const lastPointRef      = useRef<Point | null>(null);
  const lastTimeRef       = useRef<number>(0);
  const lineStartRef      = useRef<Point | null>(null);
  const strokeDistanceRef = useRef(0);

  // Drip simulation
  const dripParticlesRef = useRef<DripParticle[]>([]);
  const rafRef           = useRef<number>(0);

  const [historyStack, setHistoryStack] = useState<ImageData[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // ══════════════════════════════════════════════════════════════
  // INITIALIZATION  — transparent offscreen + load bg for export
  // ══════════════════════════════════════════════════════════════

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const offscreen = document.createElement('canvas');
    offscreen.width  = width;
    offscreen.height = height;
    offscreenCanvasRef.current = offscreen;

    const offCtx = offscreen.getContext('2d')!;

    // Paint layer starts fully transparent
    offCtx.clearRect(0, 0, width, height);
    ctx.clearRect(0, 0, width, height);

    const initialState = createCanvasSnapshot(offCtx, width, height);
    // Use microtask to avoid synchronous setState in effect
    queueMicrotask(() => {
      setHistoryStack([initialState]);
      setHistoryIndex(0);
    });

    // Load bg image async — only needed at export time
    if (backgroundImageUrl) {
      loadImage(backgroundImageUrl).then((img) => {
        bgImageRef.current = img;
      });
    } else {
      bgImageRef.current = null;
    }
  }, [width, height, backgroundImageUrl]);

  // ══════════════════════════════════════════════════════════════
  // CURSOR
  // ══════════════════════════════════════════════════════════════

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (activeTool === 'fill' || activeTool === 'line') {
      canvas.style.cursor = 'crosshair';
    } else if (activeTool === 'eyedropper') {
      canvas.style.cursor = 'cell';
    } else if (activeTool === 'eraser') {
      canvas.style.cursor = generateSprayCursor(cap, distance * 1.5, '#ffffff');
    } else {
      canvas.style.cursor = generateSprayCursor(cap, distance, color);
    }
  }, [cap, distance, color, activeTool]);

  // ══════════════════════════════════════════════════════════════
  // COMPOSITE: offscreen paint → visible canvas
  // ══════════════════════════════════════════════════════════════

  const compositeToVisible = useCallback(() => {
    const canvas    = canvasRef.current;
    const offscreen = offscreenCanvasRef.current;
    if (!canvas || !offscreen) return;

    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(offscreen, 0, 0);

    // Grid overlay
    if (showGrid) {
      const gridSize = 50;
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 0.5;
      for (let x = gridSize; x < width; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
      }
      for (let y = gridSize; y < height; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(width / 2, 0); ctx.lineTo(width / 2, height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, height / 2); ctx.lineTo(width, height / 2); ctx.stroke();
      ctx.restore();
    }
  }, [width, height, showGrid]);

  useEffect(() => {
    compositeToVisible();
  }, [showGrid, compositeToVisible]);

  // ══════════════════════════════════════════════════════════════
  // DRIP RAF LOOP
  // ══════════════════════════════════════════════════════════════

  useEffect(() => {
    if (!dripEnabled) {
      cancelAnimationFrame(rafRef.current);
      return;
    }

    const loop = () => {
      const offscreen = offscreenCanvasRef.current;
      if (offscreen && dripParticlesRef.current.length > 0) {
        const ctx = offscreen.getContext('2d')!;
        updateDrips(dripParticlesRef.current, height);
        if (dripParticlesRef.current.length > 0) {
          renderDrips(ctx, dripParticlesRef.current);
          compositeToVisible();
        }
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [dripEnabled, height, compositeToVisible]);

  // ══════════════════════════════════════════════════════════════
  // SPRAY
  // ══════════════════════════════════════════════════════════════

  const spray = useCallback((x: number, y: number, velocity: number) => {
    const offscreen = offscreenCanvasRef.current;
    if (!offscreen) return;

    const ctx = offscreen.getContext('2d')!;
    const gradientT = gradientColor
      ? Math.min(strokeDistanceRef.current / GRADIENT_FULL_DISTANCE, 1)
      : undefined;
    const result = generateSprayParticles(x, y, {
      cap, distance, velocity, color,
      gradientColor: gradientColor || undefined,
      gradientT,
    });

    if (activeTool === 'eraser') {
      renderEraserToCanvas(ctx, result);
    } else {
      renderSprayToCanvas(ctx, result, blendMode);
      // Maybe spawn a drip when moving slowly
      if (dripEnabled) {
        const drip = maybeSpawnDrip(x, y, velocity, result.rgb, cap);
        if (drip) dripParticlesRef.current.push(drip);
      }
    }

    compositeToVisible();
  }, [cap, distance, color, gradientColor, activeTool, blendMode, dripEnabled, compositeToVisible]);

  // ══════════════════════════════════════════════════════════════
  // POINTER EVENTS
  // ══════════════════════════════════════════════════════════════

  const getCanvasPoint = useCallback((clientX: number, clientY: number): Point | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect   = canvas.getBoundingClientRect();
    const scaleX = width  / rect.width;
    const scaleY = height / rect.height;
    return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
  }, [width, height]);

  const saveSnapshot = useCallback((offCtx: CanvasRenderingContext2D) => {
    const snapshot = createCanvasSnapshot(offCtx, width, height);
    setHistoryStack(prev => {
      const next = prev.slice(0, historyIndex + 1);
      next.push(snapshot);
      while (next.length > MAX_HISTORY_SIZE) next.shift();
      return next;
    });
    setHistoryIndex(prev => Math.min(prev + 1, MAX_HISTORY_SIZE - 1));
  }, [historyIndex, width, height]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    e.preventDefault();
    const point = getCanvasPoint(e.clientX, e.clientY);
    if (!point) return;

    if (activeTool === 'eyedropper') {
      const offscreen = offscreenCanvasRef.current;
      if (!offscreen) return;
      const offCtx = offscreen.getContext('2d')!;
      const px = offCtx.getImageData(Math.round(point.x), Math.round(point.y), 1, 1).data;
      if (px[3] > 0) {
        // Has paint — pick from offscreen (paint layer)
        const hex = `#${px[0].toString(16).padStart(2, '0')}${px[1].toString(16).padStart(2, '0')}${px[2].toString(16).padStart(2, '0')}`;
        onColorPicked?.(hex);
      } else {
        // Transparent — try visible canvas (may have background color)
        const visCtx = canvasRef.current?.getContext('2d');
        if (visCtx) {
          const px2 = visCtx.getImageData(Math.round(point.x), Math.round(point.y), 1, 1).data;
          const hex = `#${px2[0].toString(16).padStart(2, '0')}${px2[1].toString(16).padStart(2, '0')}${px2[2].toString(16).padStart(2, '0')}`;
          onColorPicked?.(hex);
        }
      }
      return;
    }

    if (activeTool === 'fill') {
      const offscreen = offscreenCanvasRef.current;
      if (!offscreen) return;
      const ctx = offscreen.getContext('2d')!;
      floodFill(ctx, point.x, point.y, color, width, height);
      compositeToVisible();
      saveSnapshot(ctx);
      return;
    }

    if (activeTool === 'line') {
      lineStartRef.current = point;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      return;
    }

    strokeDistanceRef.current = 0;
    isDrawingRef.current = true;
    lastPointRef.current = point;
    lastTimeRef.current  = performance.now();
    onDrawStart?.();
    spray(point.x, point.y, 0.1);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [getCanvasPoint, spray, activeTool, color, width, height, compositeToVisible, saveSnapshot, onColorPicked, onDrawStart]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    // Line tool: draw dashed preview on visible canvas
    if (activeTool === 'line' && lineStartRef.current) {
      const point = getCanvasPoint(e.clientX, e.clientY);
      if (!point) return;
      compositeToVisible();
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d')!;
        ctx.save();
        ctx.setLineDash([15, 15]);
        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(lineStartRef.current.x, lineStartRef.current.y);
        ctx.lineTo(point.x, point.y);
        ctx.stroke();
        ctx.strokeStyle = color;
        ctx.lineWidth = 4;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.moveTo(lineStartRef.current.x, lineStartRef.current.y);
        ctx.lineTo(point.x, point.y);
        ctx.stroke();
        ctx.restore();
      }
      return;
    }

    if (!isDrawingRef.current) return;
    const point = getCanvasPoint(e.clientX, e.clientY);
    if (!point || !lastPointRef.current) return;

    const now       = performance.now();
    const deltaTime = now - lastTimeRef.current;
    const velocity  = calculateVelocity(lastPointRef.current, point, deltaTime);
    const spacing   = getInterpolationSpacing(cap);
    const points    = interpolatePoints(lastPointRef.current, point, spacing);

    // Accumulate stroke distance for gradient
    const dx = point.x - lastPointRef.current.x;
    const dy = point.y - lastPointRef.current.y;
    strokeDistanceRef.current += Math.sqrt(dx * dx + dy * dy);

    for (const p of points) spray(p.x, p.y, velocity);

    lastPointRef.current = point;
    lastTimeRef.current  = now;
  }, [getCanvasPoint, spray, cap, activeTool, compositeToVisible, color]);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    // Commit line tool stroke
    if (activeTool === 'line' && lineStartRef.current) {
      const point = getCanvasPoint(e.clientX, e.clientY);
      if (point) {
        const offscreen = offscreenCanvasRef.current;
        if (offscreen) {
          const spacing = getInterpolationSpacing(cap);
          const points  = interpolatePoints(lineStartRef.current, point, spacing);
          strokeDistanceRef.current = 0;
          for (const p of points) spray(p.x, p.y, 0.3);
          saveSnapshot(offscreen.getContext('2d')!);
        }
      }
      lineStartRef.current = null;
      compositeToVisible();
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      return;
    }

    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    onDrawEnd?.();

    const offscreen = offscreenCanvasRef.current;
    if (!offscreen) return;
    const offCtx = offscreen.getContext('2d')!;
    saveSnapshot(offCtx);
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  }, [saveSnapshot, activeTool, getCanvasPoint, cap, spray, compositeToVisible, onDrawEnd]);

  // ══════════════════════════════════════════════════════════════
  // TOUCH EVENTS
  // ══════════════════════════════════════════════════════════════

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    const point = getCanvasPoint(touch.clientX, touch.clientY);
    if (!point) return;
    strokeDistanceRef.current = 0;
    isDrawingRef.current = true;
    lastPointRef.current = point;
    lastTimeRef.current  = performance.now();
    spray(point.x, point.y, 0.1);
  }, [getCanvasPoint, spray]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDrawingRef.current || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const point = getCanvasPoint(touch.clientX, touch.clientY);
    if (!point || !lastPointRef.current) return;

    const now       = performance.now();
    const deltaTime = now - lastTimeRef.current;
    const velocity  = calculateVelocity(lastPointRef.current, point, deltaTime);
    const spacing   = getInterpolationSpacing(cap);
    const points    = interpolatePoints(lastPointRef.current, point, spacing);

    for (const p of points) spray(p.x, p.y, velocity);
    lastPointRef.current = point;
    lastTimeRef.current  = now;
  }, [getCanvasPoint, spray, cap]);

  const handleTouchEnd = useCallback(() => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    const offscreen = offscreenCanvasRef.current;
    if (!offscreen) return;
    saveSnapshot(offscreen.getContext('2d')!);
  }, [saveSnapshot]);

  // ══════════════════════════════════════════════════════════════
  // IMPERATIVE API
  // ══════════════════════════════════════════════════════════════

  useImperativeHandle(ref, () => ({
    undo: () => {
      if (historyIndex <= 0) return false;
      const newIndex = historyIndex - 1;
      const snapshot = historyStack[newIndex];
      const offscreen = offscreenCanvasRef.current;
      if (!offscreen || !snapshot) return false;
      const ctx = offscreen.getContext('2d')!;
      restoreCanvasSnapshot(ctx, snapshot);
      compositeToVisible();
      setHistoryIndex(newIndex);
      return true;
    },

    redo: () => {
      if (historyIndex >= historyStack.length - 1) return false;
      const newIndex = historyIndex + 1;
      const snapshot = historyStack[newIndex];
      const offscreen = offscreenCanvasRef.current;
      if (!offscreen || !snapshot) return false;
      const ctx = offscreen.getContext('2d')!;
      restoreCanvasSnapshot(ctx, snapshot);
      compositeToVisible();
      setHistoryIndex(newIndex);
      return true;
    },

    clear: () => {
      const offscreen = offscreenCanvasRef.current;
      if (!offscreen) return;
      const ctx = offscreen.getContext('2d')!;
      ctx.clearRect(0, 0, width, height);
      compositeToVisible();
      saveSnapshot(ctx);
    },

    save: () => {
      const offscreen = offscreenCanvasRef.current;
      if (!offscreen) return;
      const out  = buildExportCanvas(bgImageRef.current, offscreen, width, height);
      const link = document.createElement('a');
      link.download = `graffiti-${Date.now()}.png`;
      link.href = out.toDataURL('image/png');
      link.click();
    },

    getCanvas: () => offscreenCanvasRef.current,

    canUndo: () => historyIndex > 0,

    canRedo: () => historyIndex < historyStack.length - 1,

    getImageData: () => {
      const offscreen = offscreenCanvasRef.current;
      if (!offscreen) return null;
      return buildExportCanvas(bgImageRef.current, offscreen, width, height).toDataURL('image/png');
    },

    isEmpty: () => historyIndex <= 0,

    applyOutline: (outlineColor = '#000000', thickness = 6) => {
      const offscreen = offscreenCanvasRef.current;
      if (!offscreen) return;
      const ctx = offscreen.getContext('2d')!;
      applyOutlineToCanvas(ctx, width, height, outlineColor, thickness);
      compositeToVisible();
      saveSnapshot(ctx);
    },

    applyDropShadow: (shadowColor = '#000000', blur = 20, offsetX = 10, offsetY = 10) => {
      const offscreen = offscreenCanvasRef.current;
      if (!offscreen) return;
      const ctx = offscreen.getContext('2d')!;
      applyDropShadow(ctx, width, height, shadowColor, blur, offsetX, offsetY);
      compositeToVisible();
      saveSnapshot(ctx);
    },
  }), [historyIndex, historyStack, compositeToVisible, width, height, saveSnapshot]);

  // ══════════════════════════════════════════════════════════════
  // RENDER
  // ══════════════════════════════════════════════════════════════

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-lg shadow-2xl ${className}`}
      style={{
        transform: `scale(${zoom})`,
        transformOrigin: zoomOrigin ? `${zoomOrigin.x}% ${zoomOrigin.y}%` : 'center center',
        aspectRatio: `${width} / ${height}`,
        width: '100%',
      }}
    >
      {/* ── Layer 1: Location background (CSS — always visible) ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#111111',
          backgroundImage:    backgroundImageUrl ? `url(${backgroundImageUrl})` : undefined,
          backgroundSize:     'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* ── Layer 2: Paint strokes (transparent canvas) ── */}
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        role="img"
        aria-label="Canvas de graffiti — dibuja con el ratón o táctil"
        className="absolute inset-0 w-full h-full"
        style={{ touchAction: 'none' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      />
    </div>
  );
});

export default SprayCanvas;
