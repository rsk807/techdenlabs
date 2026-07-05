import DOMPurify from "dompurify";

/**
 * Sanitizes input HTML string to prevent XSS.
 * Useful if any dynamic data is rendered or inputted.
 */
export function sanitizeInput(input: string): string {
  if (typeof window === "undefined") {
    // Basic server-side sanitization fallback
    return input
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;");
  }
  return DOMPurify.sanitize(input);
}

/**
 * Escapes characters for HTML output encoding.
 */
export function encodeHTML(str: string): string {
  return str.replace(/[&<>"']/g, (match) => {
    switch (match) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#x27;";
      default:
        return match;
    }
  });
}

/**
 * Basic rate-limiting check using local storage to limit clicks on CTAs or forms.
 * Prevents automated script-spamming on client redirects.
 */
export function checkRateLimit(actionKey: string, limitMs: number = 3000): boolean {
  if (typeof window === "undefined") return true;

  const lastActionTime = localStorage.getItem(`rate_limit_${actionKey}`);
  const now = Date.now();

  if (lastActionTime) {
    const elapsed = now - parseInt(lastActionTime, 10);
    if (elapsed < limitMs) {
      return false; // Rate limited
    }
  }

  localStorage.setItem(`rate_limit_${actionKey}`, now.toString());
  return true; // Allowed
}
