import { getAnalyticsConsent } from '@/lib/analytics-consent';

/**
 * Fires a GA4 `affiliate_click` event.
 * Safe no-op if gtag is not loaded or consent has not been given.
 */
export function trackAffiliateClick(
  merchant: string,
  category: string,
  url: string
): void {
  if (typeof window === 'undefined') return;
  if (!getAnalyticsConsent()) return;
  if (typeof window.gtag !== 'function') return;

  window.gtag('event', 'affiliate_click', {
    merchant,
    category,
    link_url: url,
    page_location: window.location.href,
  });
}
