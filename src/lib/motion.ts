import type { Transition, Variants } from "framer-motion";

/**
 * Silk-weighted motion curve — slow, regal, zero bounce.
 */
export const SILK_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SILK_TRANSITION_SLOW: Transition = {
  duration: 1.4,
  ease: SILK_EASE,
};

export const SILK_TRANSITION_BASE: Transition = {
  duration: 1.0,
  ease: SILK_EASE,
};

export const SILK_TRANSITION_DELICATE: Transition = {
  duration: 0.85,
  ease: SILK_EASE,
};

export const eventCardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 36,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.15,
      ease: SILK_EASE,
    },
  },
};

export const drawerBackdropVariants: Variants = {
  closed: {
    opacity: 0,
    transition: {
      duration: 0.32,
      ease: SILK_EASE,
    },
  },
  open: {
    opacity: 1,
    transition: {
      duration: 0.55,
      ease: SILK_EASE,
    },
  },
};

export const drawerListVariants: Variants = {
  closed: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
  open: {
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.09,
    },
  },
};

export const drawerItemVariants: Variants = {
  closed: {
    opacity: 0,
    y: 12,
    transition: {
      duration: 0.25,
      ease: SILK_EASE,
    },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: SILK_EASE,
    },
  },
};
