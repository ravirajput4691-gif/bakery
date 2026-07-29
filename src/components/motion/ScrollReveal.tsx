"use client";

import { motion, useReducedMotion, Variants } from "framer-motion";
import { ReactNode } from "react";

type RevealDirection = "up" | "left" | "right" | "scale" | "blur";

interface ScrollRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  className?: string;
  /** Fires once, first time the element enters view — never re-triggers on scroll back. */
  once?: boolean;
  /** How far into the viewport before revealing (0-1, fraction of element visible). */
  amount?: number;
}

function buildVariants(direction: RevealDirection, prefersReduced: boolean): Variants {
  if (prefersReduced) {
    // Respect prefers-reduced-motion: simple opacity only, no movement.
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.3 } },
    };
  }

  const base = {
    up: { y: 28, opacity: 0 },
    left: { x: -32, opacity: 0 },
    right: { x: 32, opacity: 0 },
    scale: { scale: 0.94, opacity: 0 },
    blur: { opacity: 0, filter: "blur(8px)" },
  }[direction];

  return {
    hidden: base,
    visible: {
      y: 0,
      x: 0,
      scale: 1,
      opacity: 1,
      filter: "blur(0px)",
    },
  };
}

/**
 * Wraps content that should animate in as it scrolls into view.
 * Use this instead of ad-hoc animation code so every section in the
 * site reveals consistently. Automatically respects
 * prefers-reduced-motion (falls back to a simple opacity fade).
 */
export function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.6,
  className,
  once = true,
  amount = 0.2,
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();
  const variants = buildVariants(direction, Boolean(prefersReduced));

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Wraps a list/grid so children reveal in a staggered sequence rather
 * than all at once. Pair with <StaggerItem> for each child.
 */
export function StaggerGroup({
  children,
  className,
  staggerDelay = 0.08,
  once = true,
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  once?: boolean;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
}) {
  const prefersReduced = useReducedMotion();
  const variants = buildVariants(direction, Boolean(prefersReduced));

  return (
    <motion.div
      className={className}
      variants={variants}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
