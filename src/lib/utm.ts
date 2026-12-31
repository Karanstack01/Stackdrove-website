"use client";

const UTM_STORAGE_KEY = "sd_utm_attribution_v1";
const UTM_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

export type UtmRecord = Partial<Record<(typeof UTM_PARAMS)[number], string>> & {
  referrer?: string;
  landingPath?: string;
};

/**
 * Captures UTM campaign query parameters & external referrer once per session
 * into sessionStorage (first-touch attribution, no cookies, privacy-friendly).
 */
export function captureUtmFromLocation(): void {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const incoming: UtmRecord = {};
    let hasUtm = false;

    for (const key of UTM_PARAMS) {
      const raw = params.get(key)?.trim();
      if (raw) {
        incoming[key] = raw.slice(0, 80);
        hasUtm = true;
      }
    }

    const existingRaw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!hasUtm && existingRaw) return;

    const ref = document.referrer;
    if (ref && !ref.startsWith(window.location.origin)) {
      incoming.referrer = ref.slice(0, 140);
    }
    incoming.landingPath = window.location.pathname.slice(0, 80);

    if (hasUtm || (!existingRaw && (incoming.referrer || incoming.landingPath))) {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(incoming));
    }
  } catch {
    // Ignore storage errors (private browsing, blocked storage)
  }
}

export function getStoredUtm(): UtmRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UtmRecord;
  } catch {
    return null;
  }
}

/**
 * Formats a concise attribution suffix safe for Google Sheets `sourcePage` (max 200 chars).
 */
export function appendUtmToSource(baseSource: string): string {
  const utm = getStoredUtm();
  if (!utm) return baseSource.slice(0, 200);

  const parts: string[] = [];
  if (utm.utm_source) parts.push(`src:${utm.utm_source}`);
  if (utm.utm_medium) parts.push(`med:${utm.utm_medium}`);
  if (utm.utm_campaign) parts.push(`cmp:${utm.utm_campaign}`);

  if (parts.length === 0) return baseSource.slice(0, 200);
  return `${baseSource} [${parts.join(" ")}]`.slice(0, 200);
}
