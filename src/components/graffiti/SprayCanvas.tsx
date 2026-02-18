'use client';

import { useRef, useEffect, useCallback, useState, forwardRef, useImperativeHandle } from 'react';
import { type CapDefinition } from '@/data/spray-caps';
import {
  generateSprayParticles,
  renderSprayToCanvas,
  interpolatePoints,
  calculateVelocity,
  getInterpolationSpacing,
  generateSprayCursor,
  createCanvasSnapshot,
  restoreCanvasSnapshot,
  MAX_HISTORY_SIZE,
  type Point,
} from '@/lib/spray-engine';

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
}

// ════════════════════════════════════════════════════════════════
// COMPONENT
// ════════════════════════════════════════════════════════════════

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
  },
  ref
) {
  // Canvas refs
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Drawing state
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<Point | null>(null);
  const lastTimeRef = useRef<number>(0);

  // History for undo/redo
  const [historyStack, setHistoryStack] = useState<ImageData[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // ══════════════════════════════════════════════════════════════
  // INITIALIZATION
  // ══════════════════════════════════════════════════════════════

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set up main canvas
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Create offscreen canvas for double buffering
    const offscreen = document.createElement('canvas');
    offscreen.width = width;
    offscreen.height = height;
    offscreenCanvasRef.current = offscreen;

    // Fill with dark background
    const offCtx = offscreen.getContext('2d');
    if (offCtx) {
      offCtx.fillStyle = '#1a1a1a';
      offCtx.fillRect(0, 0, width, height);
    }

    // Initial render
    ctx.drawImage(offscreen, 0, 0);

    // Save initial state to history
    const initialState = createCanvasSnapshot(ctx, width, height);
    setHistoryStack([initialState]);
    setHistoryIndex(0);
  }, [width, height]);

  // ══════════════════════════════════════════════════════════════
  // CURSOR UPDATE
  // ══════════════════════════════════════════════════════════════

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.style.cursor = generateSprayCursor(cap, distance, color);
  }, [cap, distance, color]);

  // ══════════════════════════════════════════════════════════════
  // GRID DRAWING
  // ══════════════════════════════════════════════════════════════

  const drawGrid = useCallback((ctx: CanvasRenderingContext2D) => {
    if (!showGrid) return;

    const gridSize = 50;
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 0.5;

    // Vertical lines
    for (let x = gridSize; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    // Horizontal lines
    for (let y = gridSize; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Center lines (stronger)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;

    // Vertical center
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();

    // Horizontal center
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();

    ctx.restore();
  }, [showGrid, width, height]);

  // ══════════════════════════════════════════════════════════════
  // COMPOSITE TO VISIBLE CANVAS
  // ══════════════════════════════════════════════════════════════

  const compositeToVisible = useCallback(() => {
    const canvas = canvasRef.current;
    const offscreen = offscreenCanvasRef.current;
    if (!canvas || !offscreen) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear and draw offscreen content
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(offscreen, 0, 0);

    // Draw grid overlay
    drawGrid(ctx);
  }, [width, height, drawGrid]);

  // Update visible canvas when grid changes
  useEffect(() => {
    compositeToVisible();
  }, [showGrid, compositeToVisible]);

  // ══════════════════════════════════════════════════════════════
  // SPRAY DRAWING
  // ══════════════════════════════════════════════════════════════

  const spray = useCallback((x: number, y: number, velocity: number) => {
    const offscreen = offscreenCanvasRef.current;
    if (!offscreen) return;

    const ctx = offscreen.getContext('2d');
    if (!ctx) return;

    const result = generateSprayParticles(x, y, {
      cap,
      distance,
      velocity,
      color,
    });

    renderSprayToCanvas(ctx, result);
    compositeToVisible();
  }, [cap, distance, color, compositeToVisible]);

  // ══════════════════════════════════════════════════════════════
  // MOUSE EVENT HANDLERS
  // ══════════════════════════════════════════════════════════════

  const getCanvasPoint = useCallback((clientX: number, clientY: number): Point | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    const scaleX = width / rect.width;
    const scaleY = height / rect.height;

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  }, [width, height]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    e.preventDefault();
    const point = getCanvasPoint(e.clientX, e.clientY);
    if (!point) return;

    isDrawingRef.current = true;
    lastPointRef.current = point;
    lastTimeRef.current = performance.now();

    // Initial spray at click point
    spray(point.x, point.y, 0.1);

    // Capture pointer for smooth drawing outside canvas
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [getCanvasPoint, spray]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDrawingRef.current) return;

    const point = getCanvasPoint(e.clientX, e.clientY);
    if (!point || !lastPointRef.current) return;

    const now = performance.now();
    const deltaTime = now - lastTimeRef.current;
    const velocity = calculateVelocity(lastPointRef.current, point, deltaTime);

    // Interpolate points for smooth strokes
    const spacing = getInterpolationSpacing(cap);
    const points = interpolatePoints(lastPointRef.current, point, spacing);

    // Spray at each interpolated point
    for (const p of points) {
      spray(p.x, p.y, velocity);
    }

    lastPointRef.current = point;
    lastTimeRef.current = now;
  }, [getCanvasPoint, spray, cap]);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (!isDrawingRef.current) return;

    isDrawingRef.current = false;
    lastPointRef.current = null;

    // Save state to history after stroke completes
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Get current state from offscreen canvas
    const offscreen = offscreenCanvasRef.current;
    if (!offscreen) return;

    const offCtx = offscreen.getContext('2d');
    if (!offCtx) return;

    const snapshot = createCanvasSnapshot(offCtx, width, height);

    setHistoryStack(prev => {
      // Remove any future states if we're not at the end
      const newStack = prev.slice(0, historyIndex + 1);
      newStack.push(snapshot);

      // Limit history size
      while (newStack.length > MAX_HISTORY_SIZE) {
        newStack.shift();
      }

      return newStack;
    });

    setHistoryIndex(prev => Math.min(prev + 1, MAX_HISTORY_SIZE - 1));

    // Release pointer capture
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  }, [historyIndex, width, height]);

  // ══════════════════════════════════════════════════════════════
  // TOUCH HANDLERS (for mobile)
  // ══════════════════════════════════════════════════════════════

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    if (e.touches.length !== 1) return;

    const touch = e.touches[0];
    const point = getCanvasPoint(touch.clientX, touch.clientY);
    if (!point) return;

    isDrawingRef.current = true;
    lastPointRef.current = point;
    lastTimeRef.current = performance.now();

    spray(point.x, point.y, 0.1);
  }, [getCanvasPoint, spray]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDrawingRef.current || e.touches.length !== 1) return;

    const touch = e.touches[0];
    const point = getCanvasPoint(touch.clientX, touch.clientY);
    if (!point || !lastPointRef.current) return;

    const now = performance.now();
    const deltaTime = now - lastTimeRef.current;
    const velocity = calculateVelocity(lastPointRef.current, point, deltaTime);

    const spacing = getInterpolationSpacing(cap);
    const points = interpolatePoints(lastPointRef.current, point, spacing);

    for (const p of points) {
      spray(p.x, p.y, velocity);
    }

    lastPointRef.current = point;
    lastTimeRef.current = now;
  }, [getCanvasPoint, spray, cap]);

  const handleTouchEnd = useCallback(() => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;

    // Save to history
    const offscreen = offscreenCanvasRef.current;
    if (!offscreen) return;

    const offCtx = offscreen.getContext('2d');
    if (!offCtx) return;

    const snapshot = createCanvasSnapshot(offCtx, width, height);

    setHistoryStack(prev => {
      const newStack = prev.slice(0, historyIndex + 1);
      newStack.push(snapshot);
      while (newStack.length > MAX_HISTORY_SIZE) {
        newStack.shift();
      }
      return newStack;
    });

    setHistoryIndex(prev => Math.min(prev + 1, MAX_HISTORY_SIZE - 1));
  }, [historyIndex, width, height]);

  // ══════════════════════════════════════════════════════════════
  // IMPERATIVE METHODS (exposed via ref)
  // ══════════════════════════════════════════════════════════════

  useImperativeHandle(ref, () => ({
    undo: () => {
      if (historyIndex <= 0) return false;

      const newIndex = historyIndex - 1;
      const snapshot = historyStack[newIndex];

      const offscreen = offscreenCanvasRef.current;
      if (!offscreen || !snapshot) return false;

      const ctx = offscreen.getContext('2d');
      if (!ctx) return false;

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

      const ctx = offscreen.getContext('2d');
      if (!ctx) return false;

      restoreCanvasSnapshot(ctx, snapshot);
      compositeToVisible();
      setHistoryIndex(newIndex);

      return true;
    },

    clear: () => {
      const offscreen = offscreenCanvasRef.current;
      if (!offscreen) return;

      const ctx = offscreen.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, width, height);
      compositeToVisible();

      // Save cleared state to history
      const snapshot = createCanvasSnapshot(ctx, width, height);
      setHistoryStack(prev => {
        const newStack = prev.slice(0, historyIndex + 1);
        newStack.push(snapshot);
        while (newStack.length > MAX_HISTORY_SIZE) {
          newStack.shift();
        }
        return newStack;
      });
      setHistoryIndex(prev => Math.min(prev + 1, MAX_HISTORY_SIZE - 1));
    },

    save: () => {
      const offscreen = offscreenCanvasRef.current;
      if (!offscreen) return;

      const link = document.createElement('a');
      link.download = `graffiti-${Date.now()}.png`;
      link.href = offscreen.toDataURL('image/png');
      link.click();
    },

    getCanvas: () => offscreenCanvasRef.current,

    canUndo: () => historyIndex > 0,

    canRedo: () => historyIndex < historyStack.length - 1,

    getImageData: () => {
      const offscreen = offscreenCanvasRef.current;
      if (!offscreen) return null;
      return offscreen.toDataURL('image/png');
    },

    isEmpty: () => {
      // Check if canvas only has the initial background
      return historyIndex <= 0;
    },
  }), [historyIndex, historyStack, compositeToVisible, width, height]);

  // ══════════════════════════════════════════════════════════════
  // RENDER
  // ══════════════════════════════════════════════════════════════

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{
        transform: `scale(${zoom})`,
        transformOrigin: 'center center',
      }}
    >
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="block bg-zinc-900 rounded-lg shadow-2xl"
        style={{
          width: '100%',
          height: 'auto',
          aspectRatio: `${width} / ${height}`,
          touchAction: 'none',
        }}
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
