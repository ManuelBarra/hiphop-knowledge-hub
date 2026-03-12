'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eyedropper, CaretDown, CaretUp } from '@phosphor-icons/react';
import {
  SPRAY_COLORS,
  COLOR_CATEGORIES,
  getColorsByCategory,
  MAX_RECENT_COLORS,
  type ColorCategory,
  type ColorSwatch,
} from '@/data/spray-colors';

// ════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════

interface ColorPaletteProps {
  selectedColor: string;
  onSelectColor: (color: string) => void;
  className?: string;
}

// ════════════════════════════════════════════════════════════════
// LOCAL STORAGE KEYS
// ════════════════════════════════════════════════════════════════

const RECENT_COLORS_KEY = 'graffiti-recent-colors';

// ════════════════════════════════════════════════════════════════
// COMPONENT
// ════════════════════════════════════════════════════════════════

export default function ColorPalette({
  selectedColor,
  onSelectColor,
  className = '',
}: ColorPaletteProps) {
  const [recentColors, setRecentColors] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(RECENT_COLORS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [expandedCategory, setExpandedCategory] = useState<ColorCategory | null>('essentials');
  const [showCustomPicker, setShowCustomPicker] = useState(false);
  const [customColor, setCustomColor] = useState('#FF0000');

  // Save color to recent and localStorage
  const addToRecent = (color: string) => {
    setRecentColors(prev => {
      const filtered = prev.filter(c => c !== color);
      const updated = [color, ...filtered].slice(0, MAX_RECENT_COLORS);

      try {
        localStorage.setItem(RECENT_COLORS_KEY, JSON.stringify(updated));
      } catch {
        // Ignore localStorage errors
      }

      return updated;
    });
  };

  const handleColorSelect = (color: string) => {
    onSelectColor(color);
    addToRecent(color);
  };

  const handleCustomColorApply = () => {
    handleColorSelect(customColor);
    setShowCustomPicker(false);
  };

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <h3 className="text-xs font-bold text-[var(--content-secondary)] uppercase tracking-wider">
        Colores
      </h3>

      {/* Current Color Display */}
      <div className="flex items-center gap-3 p-2 bg-[var(--surface-raised)] rounded-lg border border-[var(--border-default)]">
        <div
          className="w-10 h-10 rounded-lg border-2 border-[var(--border-strong)]"
          style={{ backgroundColor: selectedColor }}
        />
        <div className="flex-1">
          <div className="text-sm font-medium text-[var(--content-primary)]">Color Actual</div>
          <div className="text-xs text-[var(--content-secondary)] font-mono uppercase">
            {selectedColor}
          </div>
        </div>
      </div>

      {/* Recent Colors */}
      {recentColors.length > 0 && (
        <div className="space-y-1.5">
          <span className="text-xs text-[var(--content-secondary)]">Recientes</span>
          <div className="flex flex-wrap gap-1.5">
            {recentColors.map((color, index) => (
              <ColorButton
                key={`recent-${index}`}
                color={color}
                isSelected={color === selectedColor}
                onClick={() => handleColorSelect(color)}
                size="sm"
              />
            ))}
          </div>
        </div>
      )}

      {/* Color Categories */}
      <div className="space-y-1 max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-[var(--surface-elevated)]">
        {COLOR_CATEGORIES.map(category => (
          <CategorySection
            key={category.id}
            category={category}
            isExpanded={expandedCategory === category.id}
            onToggle={() => setExpandedCategory(
              expandedCategory === category.id ? null : category.id
            )}
            selectedColor={selectedColor}
            onSelectColor={handleColorSelect}
          />
        ))}
      </div>

      {/* Custom Color Picker */}
      <div className="pt-2 border-t border-[var(--border-default)]">
        <button
          onClick={() => setShowCustomPicker(!showCustomPicker)}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-lg
                     bg-[var(--surface-raised)] border border-[var(--border-default)] hover:border-[var(--border-strong)]
                     text-sm text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
        >
          <Eyedropper size={16} />
          <span>Color Personalizado</span>
        </button>

        <AnimatePresence>
          {showCustomPicker && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-3 space-y-2">
                <input
                  type="color"
                  value={customColor}
                  onChange={(e) => setCustomColor(e.target.value)}
                  className="w-full h-10 rounded-lg cursor-pointer border-0"
                />
                <button
                  onClick={handleCustomColorApply}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--surface-elevated)] hover:bg-[var(--surface-elevated)]
                             text-sm font-medium text-[var(--content-primary)] transition-colors"
                >
                  Aplicar Color
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// CATEGORY SECTION
// ════════════════════════════════════════════════════════════════

interface CategorySectionProps {
  category: { id: ColorCategory; name: string; nameEs: string };
  isExpanded: boolean;
  onToggle: () => void;
  selectedColor: string;
  onSelectColor: (color: string) => void;
}

function CategorySection({
  category,
  isExpanded,
  onToggle,
  selectedColor,
  onSelectColor,
}: CategorySectionProps) {
  const colors = getColorsByCategory(category.id);

  return (
    <div className="rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-label={`${isExpanded ? 'Contraer' : 'Expandir'} categoría ${category.nameEs}`}
        className="flex items-center justify-between w-full px-3 py-2
                   bg-[var(--surface-overlay)] hover:bg-[var(--surface-overlay)] transition-colors text-left"
      >
        <span className="text-sm text-[var(--content-primary)]">{category.nameEs}</span>
        {isExpanded ? (
          <CaretUp size={16} className="text-[var(--content-secondary)]" aria-hidden="true" />
        ) : (
          <CaretDown size={16} className="text-[var(--content-secondary)]" aria-hidden="true" />
        )}
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-2 bg-[var(--surface-raised)] flex flex-wrap gap-1.5">
              {colors.map(color => (
                <ColorButton
                  key={color.id}
                  color={color.hex}
                  name={color.nameEs}
                  isSelected={color.hex === selectedColor}
                  onClick={() => onSelectColor(color.hex)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// COLOR BUTTON
// ════════════════════════════════════════════════════════════════

interface ColorButtonProps {
  color: string;
  name?: string;
  isSelected: boolean;
  onClick: () => void;
  size?: 'sm' | 'md';
}

function ColorButton({
  color,
  name,
  isSelected,
  onClick,
  size = 'md',
}: ColorButtonProps) {
  const sizeClasses = size === 'sm' ? 'w-6 h-6' : 'w-8 h-8';

  // Determine if color is light (need dark border)
  const isLight = isLightColor(color);

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label={name ? `Color ${name} (${color})` : `Color ${color}`}
      aria-pressed={isSelected}
      className={`
        ${sizeClasses} rounded-md transition-all duration-150
        ${isSelected
          ? 'ring-2 ring-[var(--content-primary)] ring-offset-2 ring-offset-[var(--surface-raised)]'
          : 'hover:ring-1 hover:ring-[var(--border-strong)]'
        }
        ${isLight ? 'border border-[var(--border-strong)]' : ''}
      `}
      style={{ backgroundColor: color }}
      title={name || color}
    />
  );
}

// ════════════════════════════════════════════════════════════════
// UTILITY
// ════════════════════════════════════════════════════════════════

function isLightColor(hex: string): boolean {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return false;

  const r = parseInt(result[1], 16);
  const g = parseInt(result[2], 16);
  const b = parseInt(result[3], 16);

  // Calculate relative luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.7;
}
