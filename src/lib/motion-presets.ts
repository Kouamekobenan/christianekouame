import type { Transition, Variants } from "motion/react";

/**
 * Premium editorial easing curves — restrained, confident, zero bounce.
 */
export const MOTION_EASE = {
  editorial: [0.22, 1, 0.36, 1] as const,
  smooth: [0.25, 0.1, 0.25, 1] as const,
  curtain: [0.76, 0, 0.24, 1] as const,
  subtleOut: [0.16, 1, 0.3, 1] as const,
};

export const MOTION_DURATION = {
  fast: 0.4,
  base: 0.65,
  slow: 0.85,
  curtain: 0.9,
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;

export const editorialTransition: Transition = {
  duration: MOTION_DURATION.base,
  ease: MOTION_EASE.editorial,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.base,
      ease: MOTION_EASE.editorial,
    },
  },
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: MOTION_DURATION.fast,
      ease: MOTION_EASE.smooth,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

export const lineDrawVariants: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: MOTION_DURATION.slow,
      ease: MOTION_EASE.editorial,
    },
  },
};

export const maskRevealVariants: Variants = {
  hidden: { opacity: 0, y: "105%" },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: "0%",
    transition: {
      duration: MOTION_DURATION.slow,
      delay: custom * 0.09,
      ease: MOTION_EASE.editorial,
    },
  }),
};
