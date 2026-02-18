'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

/**
 * Custom Cursor Component - jomor.design style
 *
 * Features:
 * - White circle with mix-blend-mode: exclusion
 * - Grows 3x when hovering interactive elements
 * - Spring animation for smooth movement
 * - Hidden on touch devices
 */
export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  // Use motion values for smooth cursor tracking
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring animation for smooth following
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Check if device supports hover (not touch)
  useEffect(() => {
    const checkTouchDevice = () => {
      const hasHover = window.matchMedia('(hover: hover)').matches;
      const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
      setIsTouchDevice(!hasHover || !hasFinePointer);
    };

    checkTouchDevice();
    window.addEventListener('resize', checkTouchDevice);

    return () => window.removeEventListener('resize', checkTouchDevice);
  }, []);

  // Mouse move handler
  const handleMouseMove = useCallback((e: MouseEvent) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);

    if (!isVisible) {
      setIsVisible(true);
    }
  }, [cursorX, cursorY, isVisible]);

  // Mouse enter/leave handlers for interactive elements
  const handleMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const isInteractive =
      target.tagName === 'A' ||
      target.tagName === 'BUTTON' ||
      target.closest('a') ||
      target.closest('button') ||
      target.closest('[role="button"]') ||
      target.closest('[data-cursor-hover]');

    setIsHovering(!!isInteractive);
  }, []);

  // Mouse leave viewport
  const handleMouseLeave = useCallback(() => {
    setIsVisible(false);
  }, []);

  // Mouse enter viewport
  const handleMouseEnter = useCallback(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    // Add cursor-active class to body
    document.body.classList.add('cursor-active');

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isTouchDevice, handleMouseMove, handleMouseOver, handleMouseLeave, handleMouseEnter]);

  // Don't render on touch devices
  if (isTouchDevice) return null;

  const cursorSize = isHovering ? 80 : 24;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9000]"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
      }}
    >
      <motion.div
        className="relative rounded-full bg-white"
        style={{
          mixBlendMode: 'exclusion',
        }}
        animate={{
          width: cursorSize,
          height: cursorSize,
          x: -cursorSize / 2,
          y: -cursorSize / 2,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          width: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
          height: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
          x: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
          y: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.2 },
        }}
      />
    </motion.div>
  );
}
