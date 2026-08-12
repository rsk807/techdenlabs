import { isValidSecureUrl } from '@/config';
import { checkRateLimit } from '@/utils/security';

/**
 * Shared secure external redirect utility.
 * Combines URL validation + rate limiting + safe window.open.
 * Replaces copy-pasted redirect logic in Contact.tsx and DomainEnquirySection.tsx.
 */
export function secureExternalRedirect(
  url: string,
  actionKey: string,
  rateLimitMs: number = 3000
): boolean {
  if (!checkRateLimit(actionKey, rateLimitMs)) {
    return false; // rate limited
  }
  if (isValidSecureUrl(url)) {
    window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  }
  return false;
}
