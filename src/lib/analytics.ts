import type { BeforeSendEvent } from "@vercel/analytics/next";

/**
 * Query keys that must never be sent to Vercel Web Analytics.
 * Includes encoded class payloads (`c`), auth/OAuth, tokens, and PII-ish fields.
 */
const REDACTED_QUERY_KEYS = new Set([
  "access_token",
  "api_key",
  "apikey",
  "c",
  "claim",
  "code",
  "community",
  "email",
  "error",
  "error_code",
  "error_description",
  "error_uri",
  "id_token",
  "key",
  "name",
  "next",
  "password",
  "q",
  "refresh_token",
  "secret",
  "state",
  "token",
  "token_hash",
  "type",
  "user",
  "user_id",
  "userid",
  "username",
]);

const USER_PROFILE_PATH = /^(\/community\/user\/)[^/]+/i;

function parseTrackedUrl(raw: string): { url: URL; absolute: boolean } {
  const absolute = /^https?:\/\//i.test(raw);
  return {
    url: new URL(raw, "https://www.bo2loadouts.com"),
    absolute,
  };
}

/** Strip encoded builds, auth/PII query params, hashes, and profile usernames. */
export function sanitizeAnalyticsUrl(raw: string): string {
  const { url, absolute } = parseTrackedUrl(raw);
  url.hash = "";
  url.pathname = url.pathname.replace(USER_PROFILE_PATH, "$1[username]");

  for (const key of [...url.searchParams.keys()]) {
    if (REDACTED_QUERY_KEYS.has(key.toLowerCase())) {
      url.searchParams.delete(key);
    }
  }

  const pathAndSearch = `${url.pathname}${url.search}`;
  return absolute ? `${url.origin}${pathAndSearch}` : pathAndSearch;
}

export function sanitizeAnalyticsEvent(
  event: BeforeSendEvent,
): BeforeSendEvent {
  return { ...event, url: sanitizeAnalyticsUrl(event.url) };
}
