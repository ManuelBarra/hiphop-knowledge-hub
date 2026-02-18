'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { type ReactNode } from 'react';
import { jomorEase } from '@/lib/motion';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Page Transition Component - jomor.design style
 *
 * Wraps page content with smooth fade + slide transitions
 * Uses AnimatePresence for exit animations
 */
export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{
          duration: 0.6,
          ease: jomorEase,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Section Transition - for individual sections
 */
export function SectionTransition({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.8,
        ease: jomorEase,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
