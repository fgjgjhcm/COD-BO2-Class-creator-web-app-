"use client";

import { Analytics } from "@vercel/analytics/next";
import { sanitizeAnalyticsEvent } from "@/lib/analytics";

/**
 * Client wrapper so `beforeSend` stays in the browser.
 * Server layouts cannot pass a function into the Analytics component.
 */
export function VercelAnalytics() {
  return <Analytics beforeSend={sanitizeAnalyticsEvent} />;
}
