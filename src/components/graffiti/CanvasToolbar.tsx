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
  ArrowCounterClockwise,
  Keyboard,
} from '@phosphor-icons/react';

// ════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════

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
  canUndo: boolean;
  canRedo: boolean;
  showGrid: boolean;
  zoom: number;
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
  canUndo,
  canRedo,
  showGrid,
  zoom,
  className = '',
}: CanvasToolbarProps) {
  return (
    <div
      className={`
        flex items-center justify-between gap-4 px-4 py-2
        bg-zinc-900/90 backdrop-blur-md border-b border-zinc-800
        ${className}
      `}
    >
      {/* Left: History controls */}
      <div className="flex items-center gap-1">
        <ToolButton
          icon={ArrowUUpLeft}
          onClick={onUndo}
          disabled={!canUndo}
          tooltip="Deshacer (Ctrl+Z)"
        />
        <ToolButton
          icon={ArrowUUpRight}
          onClick={onRedo}
          disabled={!canRedo}
          tooltip="Rehacer (Ctrl+Y)"
        />

        <div className="w-px h-6 bg-zinc-700 mx-2" />

        <ToolButton
          icon={Trash}
          onClick={onClear}
          tooltip="Limpiar (Del)"
          variant="danger"
        />
      </div>

      {/* Center: View controls */}
      <div className="flex items-center gap-1">
        <ToolButton
          icon={MagnifyingGlassMinus}
          onClick={onZoomOut}
          disabled={zoom <= 0.25}
          tooltip="Alejar"
        />

        <button
          onClick={onZoomReset}
          className="px-2 py-1 text-sm font-mono text-zinc-400 hover:text-white
                     bg-zinc-800 hover:bg-zinc-700 rounded transition-colors min-w-[60px]"
        >
          {Math.round(zoom * 100)}%
        </button>

        <ToolButton
          icon={MagnifyingGlassPlus}
          onClick={onZoomIn}
          disabled={zoom >= 2}
          tooltip="Acercar"
        />

        <div className="w-px h-6 bg-zinc-700 mx-2" />

        <ToolButton
          icon={GridFour}
          onClick={onToggleGrid}
          active={showGrid}
          tooltip="Cuadricula (G)"
        />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1">
        <ToolButton
          icon={Keyboard}
          onClick={onShowShortcuts}
          tooltip="Atajos de teclado"
        />

        <div className="w-px h-6 bg-zinc-700 mx-2" />

        <ToolButton
          icon={Download}
          onClick={onSave}
          tooltip="Guardar PNG (Ctrl+S)"
          variant="primary"
        />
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
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.05 }}
      whileTap={disabled ? undefined : { scale: 0.95 }}
      className={`
        flex items-center justify-center w-9 h-9 rounded-lg
        transition-all duration-150
        disabled:opacity-30 disabled:cursor-not-allowed
        ${variantStyles[variant]}
      `}
      title={tooltip}
    >
      <Icon className="w-4 h-4" />
    </motion.button>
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
    { key: '1-6', action: 'Seleccionar capsula' },
    { key: '+/-', action: 'Ajustar distancia' },
    { key: 'Ctrl+Z', action: 'Deshacer' },
    { key: 'Ctrl+Y', action: 'Rehacer' },
    { key: 'Ctrl+S', action: 'Guardar PNG' },
    { key: 'G', action: 'Toggle cuadricula' },
    { key: 'Del', action: 'Limpiar canvas' },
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
          className="mt-6 w-full py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg
                     text-sm font-medium text-white transition-colors"
        >
          Cerrar
        </button>
      </motion.div>
    </motion.div>
  );
}
