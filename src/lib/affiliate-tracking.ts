// Legacy page handlers must never forward raw destinations or arbitrary labels.
// GoogleAnalytics handles trusted activations on the reviewed storefront.
export function trackAffiliateClick(..._ignored: string[]): void {}
