/**
 * Security utilities for TechDenLab.
 * Only contains functions that are actually used.
 */

/**
 * Basic rate-limiting check using localStorage to limit repeated actions.
 * Prevents automated script-spamming on client redirects.
 */
export function checkRateLimit(actionKey: string, limitMs: number = 3000): boolean {
  if (typeof window === 'undefined') return true;

  const storageKey = `rate_limit_${actionKey}`;
  const lastActionTime = localStorage.getItem(storageKey);
  const now = Date.now();

  if (lastActionTime) {
    const elapsed = now - parseInt(lastActionTime, 10);
    if (elapsed < limitMs) {
      return false; // Rate limited
    }
  }

  localStorage.setItem(storageKey, now.toString());
  return true;
}
