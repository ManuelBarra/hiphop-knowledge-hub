'use client';

import { motion } from 'framer-motion';
import {
  ArrowUUpLeft,
  ArrowUUpRight,
  Trash,
  Download,
  GridFour,
  MagnifyingGlassPlus,
  MagnifyingGlassMinus,
  Keyboard,
  PaintBucket,
  Eraser,
  Pen,
  FrameCorners,
  Drop,
} from '@phosphor-icons/react';
import type { ToolType } from '@/components/graffiti/SprayCanvas';

// ════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════

const BLEND_MODES: { value: GlobalCompositeOperation; label: string }[] = [
  { value: 'source-over', label: 'Normal' },
  { value: 'multiply',    label: 'Multiply' },
  { value: 'screen',      label: 'Screen' },
  { value: 'overlay',     label: 'Overlay' },
  { value: 'hard-light',  label: 'Hard Light' },
  { value: 'color-dodge', label: 'Dodge' },
  { value: 'color-burn',  label: 'Burn' },
];

interface CanvasToolbarProps {
  onUndo: () => void;
  onRedo: () => void;
  onClear: () => void;
  onSave: () => void;
  onToggleGrid: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onZoomReset: () => void;
  onShowShortcuts: () => void;
  onApplyOutline: () => void;
  onApplyDropShadow: () => void;
  canUndo: boolean;
  canRedo: boolean;
  showGrid: boolean;
  zoom: number;
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
  blendMode: GlobalCompositeOperation;
  onBlendModeChange: (mode: GlobalCompositeOperation) => void;
  className?: string;
}

// ════════════════════════════════════════════════════════════════
// COMPONENT
// ════════════════════════════════════════════════════════════════

export default function CanvasToolbar({
  onUndo,
  onRedo,
  onClear,
  onSave,
  onToggleGrid,
  onZoomIn,
  onZoomOut,
  onZoomReset,
  onShowShortcuts,
  onApplyOutline,
  onApplyDropShadow,
  canUndo,
  canRedo,
  showGrid,
  zoom,
  activeTool,
  onToolChange,
  blendMode,
  onBlendModeChange,
  className = '',
}: CanvasToolbarProps) {
  return (
    <div
      className={`
        flex flex-wrap items-center justify-between gap-2 px-4 py-2
        bg-zinc-900/90 backdrop-blur-md border-b border-zinc-800
        ${className}
      `}
    >
      {/* Left: Tool selector */}
      <div className="flex items-center gap-1" role="toolbar" aria-label="Herramientas de dibujo">
        <ToolButton
          icon={Pen}
          onClick={() => onToolChange('spray')}
          active={activeTool === 'spray'}
          tooltip="Spray (S)"
        />
        <ToolButton
          icon={PaintBucket}
          onClick={() => onToolChange('fill')}
          active={activeTool === 'fill'}
          tooltip="Relleno (F)"
        />
        <ToolButton
          icon={Eraser}
          onClick={() => onToolChange('eraser')}
          active={activeTool === 'eraser'}
          tooltip="Borrador (E)"
        />

        <div className="w-px h-6 bg-zinc-700 mx-1" aria-hidden="true" />

        {/* Blend mode */}
        <select
          value={blendMode}
          onChange={e => onBlendModeChange(e.target.value as GlobalCompositeOperation)}
          className="text-xs bg-zinc-800 text-zinc-300 border border-zinc-700 rounded px-2 py-1.5 hover:border-zinc-500 transition-colors cursor-pointer"
          aria-label="Modo de mezcla"
        >
          {BLEND_MODES.map(m => (
            <option key={m.value} value={m.value}>{m.label}</option>
          ))}
        </select>
      </div>

      {/* Center: History + FX */}
      <div className="flex items-center gap-1" role="toolbar" aria-label="Historial y efectos">
        <ToolButton icon={ArrowUUpLeft} onClick={onUndo} disabled={!canUndo} tooltip="Deshacer (Ctrl+Z)" />
        <ToolButton icon={ArrowUUpRight} onClick={onRedo} disabled={!canRedo} tooltip="Rehacer (Ctrl+Y)" />

        <div className="w-px h-6 bg-zinc-700 mx-1" aria-hidden="true" />

        <ToolButton icon={FrameCorners} onClick={onApplyOutline} tooltip="Auto-outline" />
        <ToolButton icon={Drop} onClick={onApplyDropShadow} tooltip="Drop shadow" />

        <div className="w-px h-6 bg-zinc-700 mx-1" aria-hidden="true" />

        <ToolButton icon={Trash} onClick={onClear} tooltip="Limpiar (Del)" variant="danger" />
      </div>

      {/* Right: View + Save */}
      <div className="flex items-center gap-1" role="toolbar" aria-label="Vista y guardado">
        <ToolButton icon={MagnifyingGlassMinus} onClick={onZoomOut} disabled={zoom <= 0.25} tooltip="Alejar" />
        <button
          onClick={onZoomReset}
          className="px-2 py-1 text-xs font-mono text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded transition-colors min-w-[52px]"
          aria-label={`Zoom actual ${Math.round(zoom * 100)}%, click para resetear`}
        >
          {Math.round(zoom * 100)}%
        </button>
        <ToolButton icon={MagnifyingGlassPlus} onClick={onZoomIn} disabled={zoom >= 2} tooltip="Acercar" />

        <div className="w-px h-6 bg-zinc-700 mx-1" aria-hidden="true" />

        <ToolButton icon={GridFour} onClick={onToggleGrid} active={showGrid} tooltip="Cuadricula (G)" />
        <ToolButton icon={Keyboard} onClick={onShowShortcuts} tooltip="Atajos" />

        <div className="w-px h-6 bg-zinc-700 mx-1" aria-hidden="true" />

        <ToolButton icon={Download} onClick={onSave} tooltip="Guardar PNG" variant="primary" />
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// TOOL BUTTON
// ════════════════════════════════════════════════════════════════

interface ToolButtonProps {
  icon: React.ComponentType<{ className?: string }>;
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
  tooltip: string;
  variant?: 'default' | 'primary' | 'danger';
}

function ToolButton({
  icon: Icon,
  onClick,
  disabled = false,
  active = false,
  tooltip,
  variant = 'default',
}: ToolButtonProps) {
  const variantStyles = {
    default: active
      ? 'bg-zinc-700 text-white'
      : 'bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700',
    primary: 'bg-[var(--interactive-primary)] text-zinc-900 hover:bg-[var(--interactive-primary-hover)]',
    danger: 'bg-zinc-800 text-zinc-400 hover:text-red-400 hover:bg-red-500/10',
  };

  return (
    <div className="relative group">
      <motion.button
        onClick={onClick}
        disabled={disabled}
        aria-label={tooltip}
        aria-pressed={active !== undefined ? active : undefined}
        whileHover={disabled ? undefined : { scale: 1.05 }}
        whileTap={disabled ? undefined : { scale: 0.95 }}
        className={`
          flex items-center justify-center w-9 h-9 rounded-lg
          transition-all duration-150
          disabled:opacity-30 disabled:cursor-not-allowed
          ${variantStyles[variant]}
        `}
      >
        <Icon className="w-4 h-4" aria-hidden="true" />
      </motion.button>

      {/* Custom tooltip */}
      <span
        className="
          absolute top-full left-1/2 -translate-x-1/2 mt-1.5
          px-2 py-0.5 rounded
          bg-zinc-900 border border-zinc-700
          text-[9px] text-zinc-300 whitespace-nowrap
          pointer-events-none z-50
          opacity-0 group-hover:opacity-100
          translate-y-0.5 group-hover:translate-y-0
          transition-all duration-150
        "
      >
        {tooltip}
      </span>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// SHORTCUTS MODAL
// ════════════════════════════════════════════════════════════════

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShortcutsModal({ isOpen, onClose }: ShortcutsModalProps) {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'S',      action: 'Herramienta spray' },
    { key: 'F',      action: 'Relleno (fill)' },
    { key: 'E',      action: 'Borrador' },
    { key: 'A',      action: 'Acercar (zoom in)' },
    { key: 'Z',      action: 'Alejar (zoom out)' },
    { key: '1-6',    action: 'Seleccionar capsula' },
    { key: '+/-',    action: 'Ajustar distancia' },
    { key: 'Ctrl+Z', action: 'Deshacer' },
    { key: 'Ctrl+Y', action: 'Rehacer' },
    { key: 'G',      action: 'Toggle cuadricula' },
    { key: 'Del',    action: 'Limpiar canvas' },
    { key: 'Scroll', action: 'Ajustar distancia' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label="Atajos de teclado"
        className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Keyboard className="w-5 h-5" />
          Atajos de Teclado
        </h2>

        <div className="space-y-2">
          {shortcuts.map(({ key, action }) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-zinc-400">{action}</span>
              <kbd className="px-2 py-1 bg-zinc-800 rounded text-sm font-mono text-zinc-300">
                {key}
              </kbd>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          aria-label="Cerrar diálogo de atajos"
          className="mt-6 w-full py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg
                     text-sm font-medium text-white transition-colors"
        >
          Cerrar
        </button>
      </motion.div>
    </motion.div>
  );
}
