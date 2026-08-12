"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenisInstance?: Lenis;
  }
}

/**
 * High-performance, resilient smooth scroll provider.
 * Uses Lenis for momentum wheel scrolling on desktop while preserving
 * native 120Hz/60Hz compositor-driven touch scrolling on mobile and tablet devices.
 * 
 * Safely falls back to native browser scrolling if reduced motion is requested,
 * if on mobile touch, or if Lenis fails to initialize.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Respect users who've asked for reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    let lenis: Lenis | null = null;
    let rafId: number | null = null;
    let isRunning = false;

    try {
      lenis = new Lenis({
        duration: 1.0,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Snappy, natural deceleration curve
        smoothWheel: true,
        syncTouch: false, // DO NOT hijack touch events — allows 100% native mobile touch scrolling
        wheelMultiplier: 1.0,
        touchMultiplier: 1.0,
        autoRaf: false,
      });

      lenisRef.current = lenis;
      window.__lenisInstance = lenis;

      const animate = (time: number) => {
        if (lenis && isRunning) {
          lenis.raf(time);
          rafId = requestAnimationFrame(animate);
        }
      };

      const startRaf = () => {
        if (!isRunning) {
          isRunning = true;
          rafId = requestAnimationFrame(animate);
        }
      };

      const stopRaf = () => {
        isRunning = false;
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      };

      // Start the render loop
      startRaf();

      // Pause RAF when tab is hidden to save GPU/CPU and prevent drift
      const handleVisibilityChange = () => {
        if (document.hidden) {
          stopRaf();
        } else {
          startRaf();
        }
      };

      document.addEventListener("visibilitychange", handleVisibilityChange);

      return () => {
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        stopRaf();
        if (lenis) {
          try {
            lenis.destroy();
          } catch {
            // Ignore destruction errors
          }
        }
        lenisRef.current = null;
        window.__lenisInstance = undefined;
      };
    } catch {
      // Graceful fallback to native browser scrolling
      lenisRef.current = null;
      window.__lenisInstance = undefined;
    }
  }, []);

  return <>{children}</>;
}

