"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { navLinks, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { CartIconButton } from "@/components/cart/CartIconButton";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    function handleScroll() {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 8);

      // Hide on scroll down, reveal on scroll up. Small threshold avoids
      // jitter from tiny scroll movements; always shown near the top.
      const delta = currentY - lastScrollY.current;
      if (currentY < 80) {
        setIsHidden(false);
      } else if (delta > 6) {
        setIsHidden(true);
      } else if (delta < -6) {
        setIsHidden(false);
      }
      lastScrollY.current = currentY;
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-choc-900 focus:text-warm-white focus:px-5 focus:py-2.5"
      >
        Skip to main content
      </a>
      <motion.header
        animate={{ y: isHidden && !prefersReduced ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "sticky top-0 z-40 w-full transition-shadow duration-300",
          isScrolled ? "glass-surface shadow-sm" : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 md:h-20 items-center justify-between">
            <Link
              href="/"
              className="font-display text-2xl md:text-3xl text-choc-900 tracking-wide"
            >
              {siteConfig.name}
            </Link>

            <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative px-4 py-2 rounded-full text-sm font-medium transition-colors",
                      isActive ? "text-choc-900" : "text-choc-700 hover:text-choc-900"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 bg-beige rounded-full -z-10"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-1 md:gap-2">
              <CartIconButton />
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden rounded-full p-2.5 text-choc-800 hover:bg-beige transition-colors"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
}
