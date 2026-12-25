/* global URL, URLSearchParams */
// Exact HTTPS hosts only. Never forward a visitor-supplied domain or path.
const hosts = new Set([
  "google.com",
  "www.google.com",
  "google.ca",
  "www.google.ca",
  "google.co.uk",
  "www.google.co.uk",
  "google.com.au",
  "www.google.com.au",
  "google.de",
  "www.google.de",
  "google.fr",
  "www.google.fr",
  "google.co.in",
  "www.google.co.in",
  "bing.com",
  "www.bing.com",
  "duckduckgo.com",
  "www.duckduckgo.com",
  "search.yahoo.com",
  "facebook.com",
  "www.facebook.com",
  "m.facebook.com",
  "l.facebook.com",
  "lm.facebook.com",
  "instagram.com",
  "www.instagram.com",
  "l.instagram.com",
  "tiktok.com",
  "www.tiktok.com",
  "vm.tiktok.com",
  "vt.tiktok.com",
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "pinterest.com",
  "www.pinterest.com",
  "pin.it",
  "x.com",
  "www.x.com",
  "twitter.com",
  "www.twitter.com",
  "mobile.twitter.com",
  "t.co",
  "reddit.com",
  "www.reddit.com",
  "old.reddit.com",
  "out.reddit.com",
  "redd.it",
]);
function safeOrigin(raw: string) {
  try {
    const parsed = new URL(raw);
    if (
      parsed.protocol === "https:" &&
      !parsed.username &&
      !parsed.password &&
      !parsed.port &&
      hosts.has(parsed.hostname)
    )
      return parsed.origin;
  } catch {
    /* Direct or malformed */
  }
  return "";
}

const campaignValues = {
  utm_source: [
    "facebook",
    "instagram",
    "tiktok",
    "youtube",
    "pinterest",
    "x",
    "twitter",
    "reddit",
    "threads",
    "google",
  ],
  utm_medium: [
    "social",
    "organic_social",
    "organic",
    "referral",
    "bio",
    "social_bio",
  ],
  utm_campaign: [
    "nevafind",
    "launch",
    "relaunch",
    "nevafind_launch",
    "nevafind_relaunch",
    "profile",
    "profile_link",
    "link_in_bio",
    "gaming",
    "ps5",
    "switch_2",
    "xbox",
    "retro",
  ],
};
function attribution(search: string) {
  const params = new URLSearchParams(search);
  const safe = new URLSearchParams();
  for (const [key, allowed] of Object.entries(campaignValues)) {
    const values = params.getAll(key);
    if (values.length === 1 && allowed.includes(values[0]))
      safe.set(key, values[0]);
  }
  return safe.has("utm_source") ? "?" + safe.toString() : "";
}

export function entryAttribution(search: string, referrer: string) {
  const campaign = attribution(search);
  const page_referrer = campaign ? "" : safeOrigin(referrer);
  return { campaign, page_referrer, ignore_referrer: page_referrer === "" };
}
