"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { useMagnetic } from "./useMagnetic";

/**
 * Wraps a prominent CTA (typically a <Button>) to add a subtle
 * magnetic pull toward the cursor on hover. Used sparingly — reserved
 * for the highest-prominence calls to action (the Hero) rather than
 * applied to every button site-wide, so the effect stays a genuine
 * highlight rather than becoming noise.
 */
export function MagneticWrapper({
  children,
  strength = 0.25,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const { ref, x, y, handleMouseMove, handleMouseLeave } = useMagnetic(strength);

  return (
    <motion.div
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      style={{ x, y, display: "inline-block" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}
