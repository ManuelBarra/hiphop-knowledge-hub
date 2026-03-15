'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type ButtonVariant = 'gold' | 'red' | 'accent' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface NeonButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  glow?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

const variantStyles: Record<ButtonVariant, { base: string; glow: string; hover: string }> = {
  gold: {
    base: 'bg-gradient-to-r from-yellow-500 to-amber-500 text-[var(--content-inverse)] border-yellow-400',
    glow: 'shadow-[0_0_15px_rgba(251,191,36,0.5),0_0_30px_rgba(251,191,36,0.3)]',
    hover: 'hover:shadow-[0_0_20px_rgba(251,191,36,0.7),0_0_40px_rgba(251,191,36,0.4)]',
  },
  red: {
    base: 'bg-gradient-to-r from-red-600 to-rose-600 text-[var(--content-primary)] border-red-500',
    glow: 'shadow-[0_0_15px_rgba(225,29,72,0.5),0_0_30px_rgba(225,29,72,0.3)]',
    hover: 'hover:shadow-[0_0_20px_rgba(225,29,72,0.7),0_0_40px_rgba(225,29,72,0.4)]',
  },
  accent: {
    base: 'bg-gradient-to-r from-violet-600 to-purple-600 text-[var(--content-primary)] border-violet-500',
    glow: 'shadow-[0_0_15px_rgba(139,92,246,0.5),0_0_30px_rgba(139,92,246,0.3)]',
    hover: 'hover:shadow-[0_0_20px_rgba(139,92,246,0.7),0_0_40px_rgba(139,92,246,0.4)]',
  },
  ghost: {
    base: 'bg-transparent text-[var(--content-primary)] border-[var(--border-strong)] hover:border-[var(--border-strong)] hover:text-[var(--content-primary)]',
    glow: '',
    hover: 'hover:bg-[var(--surface-overlay)]',
  },
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function NeonButton({
  children,
  variant = 'gold',
  size = 'md',
  glow = true,
  fullWidth = false,
  icon,
  className = '',
  disabled,
  onClick,
  type = 'button',
}: NeonButtonProps) {
  const styles = variantStyles[variant];

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`
        group relative inline-flex items-center justify-center gap-2
        font-bold rounded-xl border-2
        transition-all duration-300 ease-out
        ${styles.base}
        ${glow && !disabled ? styles.glow : ''}
        ${!disabled ? styles.hover : ''}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      disabled={disabled}
    >
      {/* Shine effect overlay */}
      <span className="absolute inset-0 rounded-xl overflow-hidden">
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--border-default)] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      </span>

      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">
        {icon && <span className="flex-shrink-0">{icon}</span>}
        {children}
      </span>
    </motion.button>
  );
}

// Outline variant for secondary actions
export function NeonButtonOutline({
  children,
  variant = 'gold',
  size = 'md',
  fullWidth = false,
  icon,
  className = '',
  disabled,
  onClick,
  type = 'button',
}: NeonButtonProps) {
  const colorMap: Record<ButtonVariant, { border: string; text: string; hoverBg: string }> = {
    gold: {
      border: 'border-yellow-500/50 hover:border-yellow-500',
      text: 'text-[var(--accent)]',
      hoverBg: 'hover:bg-yellow-500/10',
    },
    red: {
      border: 'border-red-500/50 hover:border-red-500',
      text: 'text-red-500',
      hoverBg: 'hover:bg-red-500/10',
    },
    accent: {
      border: 'border-violet-500/50 hover:border-violet-500',
      text: 'text-violet-500',
      hoverBg: 'hover:bg-violet-500/10',
    },
    ghost: {
      border: 'border-[var(--border-strong)] hover:border-[var(--border-strong)]',
      text: 'text-[var(--content-secondary)] hover:text-[var(--content-primary)]',
      hoverBg: 'hover:bg-[var(--surface-overlay)]',
    },
  };

  const colors = colorMap[variant];

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`
        relative inline-flex items-center justify-center gap-2
        font-bold rounded-xl border-2 bg-transparent
        transition-all duration-300 ease-out
        ${colors.border}
        ${colors.text}
        ${colors.hoverBg}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      disabled={disabled}
    >
      <span className="relative z-10 flex items-center gap-2">
        {icon && <span className="flex-shrink-0">{icon}</span>}
        {children}
      </span>
    </motion.button>
  );
}
