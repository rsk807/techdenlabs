/**
 * Shared scroll utilities — replaces copy-pasted scroll logic in Header, Footer, MarketingFooter,
 * DomainStickyNav, Hero, and DomainHero.
 *
 * All programmatic scrolling routes through the global Lenis instance (see
 * SmoothScrollProvider) so every nav bar and CTA shares the same fluid,
 * eased "flutter-like" momentum scroll. If Lenis hasn't mounted yet (or the
 * user prefers reduced motion, in which case SmoothScrollProvider never
 * creates it), we fall back to the browser's native smooth scroll so nothing
 * ever breaks.
 */

const FLOATING_HEADER_OFFSET = -90; // Offset for floating header

function smoothScrollTo(y: number): void {
  const lenis = typeof window !== "undefined" ? window.__lenisInstance : undefined;
  if (lenis) {
    lenis.scrollTo(y, { duration: 1.1, easing: (t: number) => 1 - Math.pow(1 - t, 3) });
  } else {
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

/**
 * Smoothly scrolls to a section by its CSS selector id (e.g. '#home' or '/#about').
 * Takes floating navbar height (-90px) into account for perfect alignment.
 */
export function scrollToSection(id: string, offset: number = FLOATING_HEADER_OFFSET): void {
  const selector = id.startsWith('/#') ? id.slice(1) : id;
  const element = document.querySelector(selector);
  if (element) {
    const y = element.getBoundingClientRect().top + window.pageYOffset + offset;
    smoothScrollTo(y);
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
  const selector = href.startsWith('/#') ? href.slice(1) : href;
  const element = document.querySelector(selector);
  if (element) {
    e.preventDefault();
    onBeforeScroll?.();
    const y = element.getBoundingClientRect().top + window.pageYOffset + offset;
    smoothScrollTo(y);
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
 * Locks/unlocks background scrolling for modals, drawers, and the mobile
 * nav menu. Pauses the Lenis instance too — Lenis drives scroll via its own
 * rAF loop, so `overflow: hidden` on <body> alone isn't enough to stop the
 * page scrolling underneath an open overlay.
 */
export function lockBodyScroll(locked: boolean): void {
  document.body.style.overflow = locked ? "hidden" : "";
  const lenis = typeof window !== "undefined" ? window.__lenisInstance : undefined;
  if (lenis) {
    if (locked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }
}
