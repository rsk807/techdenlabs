/**
 * Lightweight Analytics Tracking Utility for TechDenLab
 * Tracks brochure previews, downloads, and enquiries per domain.
 */

export interface AnalyticsEvent {
  event: "preview_brochure" | "download_brochure" | "enquire_now" | "view_domain_page";
  domainSlug: string;
  domainTitle?: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export function trackEvent(
  event: AnalyticsEvent["event"],
  domainSlug: string,
  domainTitle?: string,
  metadata?: Record<string, unknown>
): void {
  if (typeof window === "undefined") return;

  const payload: AnalyticsEvent = {
    event,
    domainSlug,
    domainTitle,
    timestamp: new Date().toISOString(),
    metadata,
  };

  // 1. Console log in development for immediate visibility
  if (process.env.NODE_ENV !== "production") {
    console.info(`[Analytics] Tracked: ${event} for ${domainSlug}`, payload);
  }

  // 2. Persist to localStorage for local metrics aggregation
  try {
    const existingEvents: AnalyticsEvent[] = JSON.parse(
      localStorage.getItem("techdenlab_analytics_events") || "[]"
    );
    existingEvents.push(payload);
    // Keep max 200 recent events
    if (existingEvents.length > 200) {
      existingEvents.shift();
    }
    localStorage.setItem("techdenlab_analytics_events", JSON.stringify(existingEvents));
  } catch {
    // Ignore storage quota or disabled storage errors
  }

  // 3. Dispatch a custom window event for any listening tracking scripts / Google Tag Manager
  try {
    const customEvent = new CustomEvent("techdenlab_event", { detail: payload });
    window.dispatchEvent(customEvent);
  } catch {
    // Graceful fallback
  }
}
