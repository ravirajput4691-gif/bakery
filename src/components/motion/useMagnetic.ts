"use client";

import { useRef } from "react";
import { useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Gives an element a subtle "magnetic" pull toward the cursor while
 * hovered — a small, premium-feeling detail on buttons/CTAs. Returns
 * motion values to feed into a <motion.element style={{ x, y }}>, plus
 * the mouse handlers to attach.
 *
 * Automatically inert on touch devices (no persistent hover state to
 * chase) and when the user prefers reduced motion.
 */
export function useMagnetic(strength = 0.3) {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  function handleMouseMove(e: React.MouseEvent) {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return { ref, x: springX, y: springY, handleMouseMove, handleMouseLeave };
}
