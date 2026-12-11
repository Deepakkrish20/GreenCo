/**
 * Shared Motion transition presets aligned with Module 01 & 02 design tokens.
 * All animations operate exclusively on GPU-composited properties (transform, opacity).
 */
export const MOTION_EASE = {
  standard: [0.22, 1, 0.36, 1],
  decelerate: [0, 0, 0.2, 1],
  accelerate: [0.4, 0, 1, 1],
};

export const MOTION_DURATION = {
  fast: 0.15,
  base: 0.22,
  reveal: 0.5,
  slow: 0.65,
};

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.18,
};

export const PAGE_TRANSITION = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: MOTION_DURATION.base, ease: MOTION_EASE.standard },
};

export const DROPDOWN_TRANSITION = {
  initial: { opacity: 0, y: -6, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -4, scale: 0.98 },
  transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE.standard },
};

export const DRAWER_TRANSITION = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: MOTION_DURATION.base, ease: MOTION_EASE.standard },
};

export const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: (stagger = 0.07) => ({
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.04,
    },
  }),
};

export const STAGGER_ITEM = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.reveal,
      ease: MOTION_EASE.standard,
    },
  },
};
