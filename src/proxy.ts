import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const CLEANUP_INTERVAL = 60000;
let lastCleanup = Date.now();

const BOTS_SCANNERS_REGEX = /\/wp-admin|\/\.env|\/phpinfo|\/\.git|\/config\.php|\.sql/i;

export function proxy(request: NextRequest) {
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for") ?? "127.0.0.1";
  const { pathname } = request.nextUrl;
  const now = Date.now();

  // Cleanup map periodically
  if (now - lastCleanup > CLEANUP_INTERVAL) {
    for (const [key, value] of rateLimitMap.entries()) {
      if (value.resetTime < now) {
        rateLimitMap.delete(key);
      }
    }
    lastCleanup = now;
  }

  // 1. Bot/scanner detection
  if (BOTS_SCANNERS_REGEX.test(pathname)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  // 2. Request size limits
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 1024 * 1024 && !pathname.startsWith("/api/upload")) {
    return new NextResponse("Payload Too Large", { status: 413 });
  }

  // 3. Brochure access checks (Hotlink protection)
  if (pathname.startsWith("/brochures/")) {
    const referer = request.headers.get("referer");
    const host = request.headers.get("host");
    // Block external hotlinking if referer comes from another domain
    if (referer && host && !referer.includes(host)) {
      return new NextResponse("Forbidden - Invalid Referer", { status: 403 });
    }
  }

  // 4. Rate Limiting
  const isApi = pathname.startsWith("/api/");
  const maxRequests = isApi ? 100 : 300;
  
  const rlData = rateLimitMap.get(ip);
  if (rlData && rlData.resetTime > now) {
    if (rlData.count >= maxRequests) {
      return new NextResponse("Too Many Requests", {
        status: 429,
        headers: { "Retry-After": "60" },
      });
    }
    rlData.count++;
  } else {
    rateLimitMap.set(ip, { count: 1, resetTime: now + 60000 });
  }

  // 5. Security Headers and Content Security Policy
  const isDev = process.env.NODE_ENV === "development";
  const response = NextResponse.next();

  const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-inline' 'unsafe-eval';
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
    img-src 'self' data: blob: https://images.unsplash.com;
    font-src 'self' data: https://fonts.gstatic.com;
    connect-src 'self' ws: wss:;
    frame-src 'self' data: blob: https://docs.google.com https://forms.gle https://www.linkedin.com;
    object-src 'self' data: blob:;
    base-uri 'self';
    form-action 'self' https://forms.gle https://docs.google.com;
    frame-ancestors 'self';
    ${!isDev ? "upgrade-insecure-requests;" : ""}
  `.replace(/\s{2,}/g, " ").trim();

  response.headers.set("Content-Security-Policy", cspHeader);
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  response.headers.set("Cross-Origin-Resource-Policy", "same-origin");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
