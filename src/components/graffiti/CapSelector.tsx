'use client';

import { motion } from 'framer-motion';
import {
  Pencil,
  Minus,
  Cloud,
  Circle,
  Square,
  Feather,
  type Icon as PhosphorIcon
} from '@phosphor-icons/react';
import { getAllCaps, type CapType, type CapDefinition } from '@/data/spray-caps';

// ════════════════════════════════════════════════════════════════
// ICON MAPPING
// ════════════════════════════════════════════════════════════════

const ICON_MAP: Record<string, PhosphorIcon> = {
  Pencil,
  Minus,
  Cloud,
  Circle,
  Square,
  Feather,
};

// ════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════

interface CapSelectorProps {
  selectedCap: CapType;
  onSelectCap: (cap: CapType) => void;
  className?: string;
}

// ════════════════════════════════════════════════════════════════
// COMPONENT
// ════════════════════════════════════════════════════════════════

export default function CapSelector({
  selectedCap,
  onSelectCap,
  className = '',
}: CapSelectorProps) {
  const caps = getAllCaps();

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <h3 className="text-xs font-bold text-[var(--content-secondary)] uppercase tracking-wider mb-2">
        Capsulas
      </h3>

      <div className="flex flex-col gap-1.5">
        {caps.map((cap) => (
          <CapButton
            key={cap.type}
            cap={cap}
            isSelected={selectedCap === cap.type}
            onClick={() => onSelectCap(cap.type)}
          />
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// CAP BUTTON
// ════════════════════════════════════════════════════════════════

interface CapButtonProps {
  cap: CapDefinition;
  isSelected: boolean;
  onClick: () => void;
}

function CapButton({ cap, isSelected, onClick }: CapButtonProps) {
  const Icon = ICON_MAP[cap.icon] || Circle;

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      aria-label={`Cápsula ${cap.nameEs}, atajo ${cap.shortcut}`}
      aria-pressed={isSelected}
      className={`
        relative flex items-center gap-3 px-3 py-2.5 rounded-xl
        transition-all duration-200 text-left group
        ${isSelected
          ? 'bg-[var(--surface-overlay)] border-2'
          : 'bg-[var(--surface-raised)] border border-[var(--border-default)] hover:border-[var(--border-strong)]'
        }
      `}
      style={{
        borderColor: isSelected ? cap.color : undefined,
        boxShadow: isSelected ? `0 0 20px ${cap.color}30` : undefined,
      }}
      title={`${cap.nameEs} (${cap.shortcut})`}
    >
      {/* Icon */}
      <div
        className={`
          flex items-center justify-center w-8 h-8 rounded-lg
          transition-colors duration-200
          ${isSelected ? 'bg-[var(--surface-elevated)]' : 'bg-[var(--surface-overlay)] group-hover:bg-[var(--surface-elevated)]'}
        `}
        style={{ color: isSelected ? cap.color : undefined }}
      >
        <Icon className="w-4 h-4" />
      </div>

      {/* Name & Description */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={`text-sm font-medium truncate ${
              isSelected ? 'text-[var(--content-primary)]' : 'text-[var(--content-primary)]'
            }`}
          >
            {cap.nameEs}
          </span>
          <span className="text-xs text-[var(--content-tertiary)] font-mono">
            {cap.shortcut}
          </span>
        </div>
        <p className="text-xs text-[var(--content-secondary)] truncate">
          {cap.type === 'skinny' && '0.4-1.5cm'}
          {cap.type === 'thin' && '1-2cm'}
          {cap.type === 'soft' && '2-3cm suave'}
          {cap.type === 'fat' && '3-5cm'}
          {cap.type === 'super-fat' && '5-8cm'}
          {cap.type === 'calligraphy' && 'Ovalado'}
        </p>
      </div>

      {/* Spray preview indicator */}
      <div
        className="w-4 h-4 rounded-full opacity-60"
        style={{
          background: `radial-gradient(circle, ${cap.color}80 0%, transparent 70%)`,
          transform: `scale(${0.5 + cap.baseRadius / 60})`,
        }}
      />
    </motion.button>
  );
}
