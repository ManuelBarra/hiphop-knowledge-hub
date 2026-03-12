/**
 * Centralized Animation Library - jomor.design Aesthetic
 *
 * Design principles:
 * 1. Slow, elegant transitions (0.6s - 0.8s)
 * 2. Custom easing: cubic-bezier(0.22, 1, 0.36, 1)
 * 3. Subtle movements, no bouncy physics
 * 4. Fade and slide, no scale animations
 */

import { type Variants, type Transition } from 'framer-motion';

/* ══════════════════════════════════════════════════════════════
   JOMOR.DESIGN SIGNATURE EASING
   ══════════════════════════════════════════════════════════════ */

export const jomorEase = [0.22, 1, 0.36, 1] as const;
export const jomorEaseOut = [0, 0, 0.2, 1] as const;

/* ══════════════════════════════════════════════════════════════
   SHARED TRANSITIONS
   ══════════════════════════════════════════════════════════════ */

export const tweenSubtle: Transition = {
  duration: 0.4,
  ease: jomorEase,
};

export const tweenNormal: Transition = {
  duration: 0.6,
  ease: jomorEase,
};

export const tweenSlow: Transition = {
  duration: 0.8,
  ease: jomorEase,
};

export const tweenSlower: Transition = {
  duration: 1,
  ease: jomorEase,
};

// Spring for cursor only
export const springCursor: Transition = {
  type: 'spring',
  stiffness: 500,
  damping: 28,
  mass: 0.5,
};

/* ══════════════════════════════════════════════════════════════
   ENTRANCE VARIANTS - Subtle
   Use with initial="hidden" animate="visible"
   ══════════════════════════════════════════════════════════════ */

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: tweenNormal,
  },
  exit: { opacity: 0, transition: { duration: 0.3, ease: jomorEase } },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: tweenNormal,
  },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3, ease: jomorEase } },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: tweenNormal,
  },
  exit: { opacity: 0, y: 10, transition: { duration: 0.3, ease: jomorEase } },
};

export const fadeInScale: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: tweenNormal,
  },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.3, ease: jomorEase } },
};

export const slideInFromLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: tweenNormal,
  },
  exit: { opacity: 0, x: -15, transition: { duration: 0.3, ease: jomorEase } },
};

export const slideInFromRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: tweenNormal,
  },
  exit: { opacity: 0, x: 15, transition: { duration: 0.3, ease: jomorEase } },
};

/* ══════════════════════════════════════════════════════════════
   TEXT REVEAL VARIANTS
   For broken typography animations
   ══════════════════════════════════════════════════════════════ */

export const textReveal: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: jomorEase },
  },
};

export const textRevealStagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const letterReveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: jomorEase },
  },
};

/* ══════════════════════════════════════════════════════════════
   STAGGER CONTAINERS
   ══════════════════════════════════════════════════════════════ */

export const staggerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

export const staggerNormal: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

export const staggerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

/* ══════════════════════════════════════════════════════════════
   PAGE TRANSITIONS - jomor.design style
   ══════════════════════════════════════════════════════════════ */

export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: jomorEase },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.4, ease: jomorEase },
  },
};

export const pageSlide: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: jomorEase },
  },
  exit: {
    opacity: 0,
    x: -30,
    transition: { duration: 0.4, ease: jomorEase },
  },
};

/* ══════════════════════════════════════════════════════════════
   HOVER / INTERACTION PRESETS - Subtle
   ══════════════════════════════════════════════════════════════ */

export const hoverLift = {
  y: -2,
  transition: tweenSubtle,
};

export const hoverLiftSubtle = {
  y: -1,
  transition: tweenSubtle,
};

export const hoverOpacity = {
  opacity: 0.8,
  transition: tweenSubtle,
};

export const tapPress = {
  scale: 0.98,
  transition: tweenSubtle,
};

/* ══════════════════════════════════════════════════════════════
   SCROLL-TRIGGERED VARIANTS
   ══════════════════════════════════════════════════════════════ */

export const revealOnScroll: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: jomorEase },
  },
};

export const revealFromLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: jomorEase },
  },
};

export const revealFromRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: jomorEase },
  },
};

/* ══════════════════════════════════════════════════════════════
   MODAL / OVERLAY VARIANTS
   ══════════════════════════════════════════════════════════════ */

export const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: tweenNormal },
  exit: { opacity: 0, transition: { duration: 0.3, ease: jomorEase } },
};

export const modalVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: tweenNormal,
  },
  exit: {
    opacity: 0,
    y: 20,
    transition: { duration: 0.3, ease: jomorEase },
  },
};

export const drawerVariants: Variants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { duration: 0.6, ease: jomorEase },
  },
  exit: { x: '100%', transition: { duration: 0.4, ease: jomorEase } },
};

export const dropdownVariants: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: tweenSubtle,
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: jomorEase },
  },
};

/* ══════════════════════════════════════════════════════════════
   CAROUSEL / SLIDER
   ══════════════════════════════════════════════════════════════ */

export const carouselSlide: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '15%' : '-15%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: jomorEase },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '15%' : '-15%',
    opacity: 0,
    transition: { duration: 0.4, ease: jomorEase },
  }),
};

/* ══════════════════════════════════════════════════════════════
   SUBTLE CONTINUOUS ANIMATIONS
   ══════════════════════════════════════════════════════════════ */

export const floatAnimation = {
  y: [0, -6, 0],
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: 'easeInOut' as const,
  },
};

export const pulseOpacity = {
  opacity: [0.4, 1, 0.4],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: 'easeInOut' as const,
  },
};

/* ══════════════════════════════════════════════════════════════
   LEGACY EXPORTS (for backward compatibility)
   ══════════════════════════════════════════════════════════════ */

export const springBouncy = tweenNormal;
export const springSmooth = tweenNormal;
export const springStiff = tweenSubtle;
export const tweenFast = tweenSubtle;
export const tweenStandard = tweenNormal;
export const fadeInScaleSpring = fadeInScale;
export const scaleIn = fadeInScale;
export const rotateIn = fadeIn;
export const hoverGrow = hoverLift;
export const hoverGrowSubtle = hoverLiftSubtle;
export const hoverShrink = hoverOpacity;
export const tapShrink = tapPress;
export const staggerReverse = staggerNormal;
export const scaleOnScroll = revealOnScroll;
export const hoverRotate = hoverLift;
export const hoverShine = hoverOpacity;
export const floatAnimationSubtle = floatAnimation;
export const pulseAnimation = pulseOpacity;
export const rotateAnimation = floatAnimation;
export const spinAnimation = floatAnimation;
export const bounceAnimation = floatAnimation;
export const glowPulse = pulseOpacity;
