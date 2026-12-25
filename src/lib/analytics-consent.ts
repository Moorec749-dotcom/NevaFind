/* global Event, CustomEvent */
export const consentKey = "c2_analytics_consent";

interface ConsentData {
  purpose?: string;
  analytics: boolean;
  timestamp: number;
}

function parseConsent(raw: string | null): ConsentData | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ConsentData;
  } catch {
    return null;
  }
}

/**
 * Returns true if the visitor has accepted analytics cookies.
 * Reads the stored consent set by CookieBanner.
 */
export const purpose = "nevafind-ga4-v1";
export const lifetime = 180 * 86400000;
declare global {
  interface Window {
    nevaDeclined?: boolean;
  }
}
export function choice(): boolean | null {
  if (typeof window !== "undefined" && window.nevaDeclined) return false;
  try {
    const value = parseConsent(localStorage.getItem(consentKey));
    if (
      !value ||
      !Number.isFinite(value.timestamp) ||
      value.timestamp > Date.now()
    )
      return null;
    const age = Date.now() - value.timestamp;
    if (value.analytics === false && age < 365 * 86400000) return false;
    return value.purpose === purpose &&
      value.analytics === true &&
      age < lifetime
      ? true
      : null;
  } catch {
    return null;
  }
}
export function getAnalyticsConsent() {
  return choice() === true;
}

export function onConsentChange(
  callback: (consented: boolean) => void,
): () => void {
  function handler(event: Event): void {
    const e = event as CustomEvent<{ consented: boolean }>;
    callback(e.detail.consented);
  }
  window.addEventListener("cookie-consent-changed", handler);
  return () => window.removeEventListener("cookie-consent-changed", handler);
}
