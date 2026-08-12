"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenisInstance?: Lenis;
  }
}

/**
 * Drives a buttery, inertia-based smooth scroll across the entire site
 * (desktop wheel, trackpad, and touch) so every page and every nav bar
 * shares the same fluid "eased momentum" feel instead of the browser's
 * default instant/step scroll.
 *
 * The Lenis instance is exposed on `window.__lenisInstance` so utils/scroll.ts and
 * any nav component can drive programmatic scrolling (anchor links,
 * "back to top", sticky sub-nav tabs, etc.) through the same smooth engine.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Respect users who've asked for reduced motion — skip the custom
    // easing entirely and let the browser handle native (instant) scroll.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1, // higher = smoother/floatier momentum, mirrors Flutter's eased scroll physics
      easing: (t: number) => 1 - Math.pow(1 - t, 3), // easeOutCubic — gentle deceleration
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.35, // slightly livelier on touch devices, still natural
      autoRaf: false, // we drive the rAF loop ourselves below
    });

    lenisRef.current = lenis;
    window.__lenisInstance = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      window.__lenisInstance = undefined;
    };
  }, []);

  return <>{children}</>;
}
