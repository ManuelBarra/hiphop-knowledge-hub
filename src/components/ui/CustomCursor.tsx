'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible]   = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  const cursorXSpring = useSpring(cursorX, { damping: 25, stiffness: 400, mass: 0.5 });
  const cursorYSpring = useSpring(cursorY, { damping: 25, stiffness: 400, mass: 0.5 });

  useEffect(() => {
    const check = () => {
      const hasHover       = window.matchMedia('(hover: hover)').matches;
      const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
      setIsTouchDevice(!hasHover || !hasFinePointer);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
    if (!isVisible) setIsVisible(true);
  }, [cursorX, cursorY, isVisible]);

  const handleMouseOver = useCallback((e: MouseEvent) => {
    const t = e.target as HTMLElement;
    const interactive =
      t.tagName === 'A' || t.tagName === 'BUTTON' ||
      t.closest('a') || t.closest('button') ||
      t.closest('[role="button"]') || t.closest('[data-cursor-hover]');
    setIsHovering(!!interactive);
  }, []);

  const handleMouseLeave = useCallback(() => setIsVisible(false), []);
  const handleMouseEnter = useCallback(() => setIsVisible(true),  []);

  useEffect(() => {
    if (isTouchDevice) return;
    document.body.classList.add('cursor-active');
    window.addEventListener('mousemove',    handleMouseMove);
    window.addEventListener('mouseover',    handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    return () => {
      document.body.classList.remove('cursor-active');
      window.removeEventListener('mousemove',    handleMouseMove);
      window.removeEventListener('mouseover',    handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isTouchDevice, handleMouseMove, handleMouseOver, handleMouseLeave, handleMouseEnter]);

  if (isTouchDevice) return null;

  const size = isHovering ? 48 : 16;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9000]"
      style={{ x: cursorXSpring, y: cursorYSpring }}
    >
      <motion.div
        className="rounded-full bg-[var(--content-primary)]"
        style={{ mixBlendMode: 'difference' }}
        animate={{
          width:   size,
          height:  size,
          x:       -size / 2,
          y:       -size / 2,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          width:   { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
          height:  { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
          x:       { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
          y:       { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.2 },
        }}
      />
    </motion.div>
  );
}
