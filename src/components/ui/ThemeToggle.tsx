'use client';

import { motion } from 'framer-motion';
import { Sun, Moon } from '@phosphor-icons/react';
import { useTheme } from '@/lib/hooks/useTheme';

interface ThemeToggleProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function ThemeToggle({ className = '', size = 'sm' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  const iconSizeNum = size === 'sm' ? 14 : 16;
  const buttonSize = size === 'sm' ? 'p-1.5' : 'p-2';

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        ${buttonSize}
        rounded-full
        border border-[var(--border-default)]
        bg-[var(--surface-raised)]
        text-[var(--content-secondary)]
        hover:text-[var(--content-primary)]
        hover:border-[var(--border-strong)]
        transition-colors duration-300
        ${className}
      `}
      aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === 'dark' ? 0 : 180 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {theme === 'dark' ? (
          <Moon size={iconSizeNum} />
        ) : (
          <Sun size={iconSizeNum} />
        )}
      </motion.div>
    </motion.button>
  );
}
