"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { MagneticWrapper } from "@/components/motion/MagneticWrapper";
import { ChevronDown } from "lucide-react";

const headlineWords = ["Joy", "in", "Every", "Bite"];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const glowX = useMotionValue(0.5);
  const glowY = useMotionValue(0.35);
  const springGlowX = useSpring(glowX, { stiffness: 60, damping: 20 });
  const springGlowY = useSpring(glowY, { stiffness: 60, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    glowX.set((e.clientX - rect.left) / rect.width);
    glowY.set((e.clientY - rect.top) / rect.height);
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-cream min-h-[92vh] flex items-center"
    >
      {/* Ambient gradient mesh + floating blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-beige via-cream to-cream" />
        <div
          className="blob blob-a absolute -top-24 -left-24 w-[32rem] h-[32rem] opacity-40"
          style={{ background: "radial-gradient(circle, var(--color-pink-500), transparent 70%)" }}
        />
        <div
          className="blob blob-b absolute top-1/3 -right-32 w-[36rem] h-[36rem] opacity-35"
          style={{ background: "radial-gradient(circle, var(--color-choc-500), transparent 70%)" }}
        />
        <div
          className="blob blob-a absolute bottom-0 left-1/4 w-96 h-96 opacity-30"
          style={{ background: "radial-gradient(circle, var(--color-pink-300), transparent 70%)", animationDelay: "-6s" }}
        />

        {/* Mouse-following ambient glow (desktop; harmless static position on touch) */}
        <motion.div
          className="absolute w-[40rem] h-[40rem] rounded-full pointer-events-none"
          style={{
            left: springGlowX,
            top: springGlowY,
            x: "-50%",
            y: "-50%",
            background: "radial-gradient(circle, color-mix(in srgb, var(--color-pink-500) 18%, transparent), transparent 70%)",
            filter: "blur(20px)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32 w-full">
        <div className="max-w-3xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block text-xs md:text-sm font-semibold tracking-[0.25em] uppercase text-pink-700 mb-5"
          >
            {siteConfig.name} Bakery
          </motion.span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-choc-900 leading-[1.1] text-balance flex flex-wrap justify-center gap-x-4">
            {headlineWords.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 0.25 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-6 text-base md:text-lg text-choc-700 max-w-xl mx-auto text-balance"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <MagneticWrapper>
              <Button href="/products" size="lg">
                Explore Products
              </Button>
            </MagneticWrapper>
            <MagneticWrapper>
              <Button href="/custom-cake" variant="outline" size="lg">
                Order a Custom Cake
              </Button>
            </MagneticWrapper>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 text-choc-500"
        aria-hidden="true"
      >
        <motion.div
          animate={prefersReduced ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
