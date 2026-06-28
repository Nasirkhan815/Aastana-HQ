"use client"

import * as React from "react"
import { motion, HTMLMotionProps, AnimatePresence } from "framer-motion"
import { motionTokens } from "@/shared/config/motion-tokens"

// -----------------------------------------------------------------------------
// Fade
// -----------------------------------------------------------------------------
export interface FadeProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  show?: boolean
}

export function Fade({ children, show = true, ...props }: FadeProps) {
  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          initial="initial"
          animate="animate"
          exit="exit"
          variants={motionTokens.variants.fade}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.easeOut }}
          {...props}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// -----------------------------------------------------------------------------
// Slide
// -----------------------------------------------------------------------------
export interface SlideProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  show?: boolean
  direction?: "up" | "down" | "left" | "right"
}

export function Slide({ children, show = true, direction = "up", ...props }: SlideProps) {
  const variantMap = {
    up: motionTokens.variants.slideUp,
    down: motionTokens.variants.slideDown,
    right: motionTokens.variants.slideRight,
    left: {
      initial: { opacity: 0, x: 10 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 10 },
    },
  }

  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          initial="initial"
          animate="animate"
          exit="exit"
          variants={variantMap[direction]}
          transition={motionTokens.spring.bouncy}
          {...props}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// -----------------------------------------------------------------------------
// Scale
// -----------------------------------------------------------------------------
export interface ScaleProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  show?: boolean
}

export function Scale({ children, show = true, ...props }: ScaleProps) {
  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          initial="initial"
          animate="animate"
          exit="exit"
          variants={motionTokens.variants.scale}
          transition={motionTokens.spring.bouncy}
          {...props}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// -----------------------------------------------------------------------------
// Collapse
// -----------------------------------------------------------------------------
export interface CollapseProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  show?: boolean
}

export function Collapse({ children, show = true, ...props }: CollapseProps) {
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.easeOut }}
          className="overflow-hidden"
          {...props}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// -----------------------------------------------------------------------------
// Page Transition Wrapper
// -----------------------------------------------------------------------------
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.easeOut }}
      className="flex min-h-screen flex-col w-full"
    >
      {children}
    </motion.div>
  )
}
