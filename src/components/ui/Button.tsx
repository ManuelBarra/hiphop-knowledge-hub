'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { forwardRef, type ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { jomorEase } from '@/lib/motion';

/**
 * Button variants - jomor.design Minimal Aesthetic
 *
 * 4 main variants:
 * - primary: white background, dark text
 * - secondary: border only, white text
 * - ghost: no border, subtle hover
 * - accent: gold background
 */
const buttonVariants = cva(
  [
    'group relative inline-flex items-center justify-center gap-2',
    'font-light tracking-wide rounded-full',
    'transition-all duration-[400ms]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--content-primary)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-base)]',
    'disabled:pointer-events-none disabled:opacity-50',
    'select-none cursor-pointer',
  ],
  {
    variants: {
      intent: {
        primary: [
          'bg-[var(--content-primary)] text-[var(--content-inverse)]',
          'hover:bg-[var(--gray-200)]',
          'border border-transparent',
        ],
        secondary: [
          'bg-transparent text-[var(--content-primary)]',
          'border border-[var(--border-default)]',
          'hover:border-[var(--border-interactive)] hover:bg-[var(--border-subtle)]',
        ],
        ghost: [
          'bg-transparent text-[var(--content-secondary)]',
          'border border-transparent',
          'hover:text-[var(--content-primary)]',
        ],
        accent: [
          'bg-[var(--accent)] text-[var(--gray-950)]',
          'hover:bg-[var(--accent-light)]',
          'border border-transparent',
        ],
        // Element-specific variants (minimal versions)
        mcing: [
          'bg-[var(--element-mcing)] text-[var(--content-primary)]',
          'hover:bg-[var(--element-mcing)]/90',
          'border border-transparent',
        ],
        djing: [
          'bg-[var(--element-djing)] text-[var(--content-primary)]',
          'hover:bg-[var(--element-djing)]/90',
          'border border-transparent',
        ],
        breaking: [
          'bg-[var(--element-breaking)] text-[var(--gray-950)]',
          'hover:bg-[var(--element-breaking)]/90',
          'border border-transparent',
        ],
        graffiti: [
          'bg-[var(--element-graffiti)] text-[var(--content-primary)]',
          'hover:bg-[var(--element-graffiti)]/90',
          'border border-transparent',
        ],
        knowledge: [
          'bg-[var(--accent)] text-[var(--gray-950)]',
          'hover:bg-[var(--accent-light)]',
          'border border-transparent',
        ],
        production: [
          'bg-[var(--gray-600)] text-[var(--content-primary)]',
          'hover:bg-[var(--gray-500)]',
          'border border-transparent',
        ],
        // Legacy support
        red: [
          'bg-[var(--element-mcing)] text-[var(--content-primary)]',
          'hover:bg-[var(--element-mcing)]/90',
          'border border-transparent',
        ],
        gold: [
          'bg-[var(--accent)] text-[var(--gray-950)]',
          'hover:bg-[var(--accent-light)]',
          'border border-transparent',
        ],
        outline: [
          'bg-transparent text-[var(--content-primary)]',
          'border border-[var(--border-default)]',
          'hover:border-[var(--border-interactive)] hover:bg-[var(--border-subtle)]',
        ],
        destructive: [
          'bg-[var(--feedback-error)] text-[var(--content-primary)]',
          'hover:bg-[var(--feedback-error)]/90',
          'border border-transparent',
        ],
      },
      size: {
        xs: 'h-8 px-4 text-xs',
        sm: 'h-10 px-5 text-sm',
        md: 'h-12 px-6 text-base',
        lg: 'h-14 px-8 text-lg',
        xl: 'h-16 px-10 text-xl',
        icon: 'h-10 w-10 p-0',
        'icon-sm': 'h-8 w-8 p-0',
        'icon-lg': 'h-12 w-12 p-0',
      },
      fullWidth: {
        true: 'w-full',
        false: '',
      },
    },
    defaultVariants: {
      intent: 'primary',
      size: 'md',
      fullWidth: false,
    },
  }
);

interface ButtonProps
  extends Omit<HTMLMotionProps<'button'>, 'children'>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  icon?: ReactNode;
  isLoading?: boolean;
  glow?: boolean; // Ignored in minimal design
}

/**
 * Minimal Button component with subtle hover animations
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      intent,
      size,
      fullWidth,
      leftIcon,
      rightIcon,
      icon,
      isLoading = false,
      className,
      disabled,
      ...motionProps
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <motion.button
        ref={ref}
        whileHover={isDisabled ? undefined : { y: -1 }}
        whileTap={isDisabled ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.4, ease: jomorEase }}
        className={buttonVariants({ intent, size, fullWidth, className })}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={isLoading}
        {...motionProps}
      >
        {/* Loading spinner overlay */}
        {isLoading && (
          <span
            aria-hidden
            className="absolute inset-0 flex items-center justify-center bg-inherit rounded-[inherit]"
          >
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
          </span>
        )}

        {/* Content */}
        <span
          className={`relative z-10 flex items-center gap-2 ${isLoading ? 'invisible' : ''}`}
        >
          {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
          {icon && !children ? (
            <span className="flex-shrink-0">{icon}</span>
          ) : (
            children
          )}
          {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
        </span>
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
export type { ButtonProps };
