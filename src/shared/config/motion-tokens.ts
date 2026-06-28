import { Easing, Transition } from "framer-motion"

/**
 * Motion Tokens
 * Centralized motion tokens for Framer Motion and Tailwind CSS.
 * Provides a standardized feel across the OS, inspired by premium SaaS patterns.
 */

export const motionTokens = {
  // Linear Durations (seconds for Framer Motion)
  duration: {
    instant: 0,
    fast: 0.15,
    normal: 0.3,
    slow: 0.5,
  },
  
  // Standard Easing Curves (Cubic Bezier)
  easing: {
    // Elegant, smooth ease-out (default for most UI entrances)
    easeOut: [0.16, 1, 0.3, 1] as Easing,
    // Smooth ease-in (for exits)
    easeIn: [0.7, 0, 0.84, 0] as Easing,
    // Standard symmetric easing
    easeInOut: [0.65, 0, 0.35, 1] as Easing,
    // Vercel/Linear style snappy ease
    snappy: [0.25, 1, 0.5, 1] as Easing,
  },
  
  // Spring Presets (for Framer Motion)
  spring: {
    // Fast, responsive spring (great for hovers, clicks)
    stiff: {
      type: "spring",
      stiffness: 400,
      damping: 30,
      mass: 1,
    } as Transition,
    // Fluid, bouncy spring (great for dialogs, modals, popovers)
    bouncy: {
      type: "spring",
      stiffness: 300,
      damping: 20,
      mass: 1,
    } as Transition,
    // Very subtle, smooth spring (great for page transitions)
    gentle: {
      type: "spring",
      stiffness: 100,
      damping: 20,
      mass: 1,
    } as Transition,
  },

  // Common Transition States
  variants: {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    scale: {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 },
    },
    slideUp: {
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 10 },
    },
    slideDown: {
      initial: { opacity: 0, y: -10 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -10 },
    },
    slideRight: {
      initial: { opacity: 0, x: -10 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -10 },
    },
  }
}
