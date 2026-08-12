/**
 * Shared scroll utilities — handles smooth programmatic navigation and leak-proof scroll locking.
 *
 * Programmatic scrolling routes through Lenis when available for unified momentum,
 * and gracefully falls back to native browser smooth scrolling.
 */

const FLOATING_HEADER_OFFSET = -90; // Offset for floating header

function smoothScrollTo(y: number): void {
  const lenis = typeof window !== "undefined" ? window.__lenisInstance : undefined;
  if (lenis) {
    try {
      lenis.scrollTo(y, {
        duration: 1.0,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      return;
    } catch {
      // Fall back to native if lenis fails
    }
  }
  if (typeof window !== "undefined") {
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

/**
 * Smoothly scrolls to a section by its CSS selector id (e.g. '#home' or '/#about').
 * Takes floating navbar height into account for alignment.
 */
export function scrollToSection(id: string, offset: number = FLOATING_HEADER_OFFSET): void {
  if (typeof window === "undefined") return;

  const cleanId = id.startsWith('/#') ? id.slice(1) : id;
  const element = document.querySelector(cleanId);
  if (element) {
    const y = element.getBoundingClientRect().top + window.scrollY + offset;
    smoothScrollTo(Math.max(0, y));
  } else {
    window.location.href = id.startsWith('/') ? id : `/${id}`;
  }
}

/**
 * React anchor click handler for smooth navigation.
 * Prevents default navigation if the section element exists on the page.
 */
export function handleNavClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  onBeforeScroll?: () => void,
  offset: number = FLOATING_HEADER_OFFSET
): void {
  if (typeof window === "undefined") return;

  const cleanId = href.startsWith('/#') ? href.slice(1) : href;
  const element = document.querySelector(cleanId);
  if (element) {
    e.preventDefault();
    onBeforeScroll?.();
    const y = element.getBoundingClientRect().top + window.scrollY + offset;
    smoothScrollTo(Math.max(0, y));
  } else {
    onBeforeScroll?.();
    window.location.href = href.startsWith('/') ? href : `/${href}`;
  }
}

/**
 * Scrolls smoothly to the very top of the page (e.g. "Back to top" buttons).
 */
export function scrollToTop(): void {
  smoothScrollTo(0);
}

/**
 * Reference counter for modal/drawer scroll locks.
 * Prevents multiple nested or overlapping modals from prematurely unlocking
 * or permanently trapping page scroll.
 */
let activeLockCount = 0;

/**
 * Locks/unlocks background scrolling for modals, drawers, and menus.
 * Reference-counted to prevent scroll lock leaks.
 */
export function lockBodyScroll(locked: boolean): void {
  if (typeof window === "undefined" || !document.body) return;

  if (locked) {
    activeLockCount++;
    if (activeLockCount === 1) {
      document.body.style.overflow = "hidden";
      const lenis = window.__lenisInstance;
      if (lenis) {
        try {
          lenis.stop();
        } catch {
          // Ignore
        }
      }
    }
  } else {
    activeLockCount = Math.max(0, activeLockCount - 1);
    if (activeLockCount === 0) {
      document.body.style.overflow = "";
      const lenis = window.__lenisInstance;
      if (lenis) {
        try {
          lenis.start();
        } catch {
          // Ignore
        }
      }
    }
  }
}

/**
 * Failsafe unlock to reset any leaked scroll locks (e.g. on route change).
 */
export function forceUnlockBodyScroll(): void {
  if (typeof window === "undefined" || !document.body) return;
  activeLockCount = 0;
  document.body.style.overflow = "";
  const lenis = window.__lenisInstance;
  if (lenis) {
    try {
      lenis.start();
    } catch {
      // Ignore
    }
  }
}

