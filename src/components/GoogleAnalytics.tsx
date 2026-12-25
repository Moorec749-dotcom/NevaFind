/* global URL, Element, MouseEvent, StorageEvent */
import { entryAttribution } from "../lib/attribution";
import { useEffect } from "react";
import { useLocation } from "react-router";
import retail from "../retail.json";
import { origin, knownPages } from "../lib/public-pages";
import { choice, consentKey } from "../lib/analytics-consent";

const id = "G-8HDDKFXLVL";
const flag = "ga-disable-G-8HDDKFXLVL";
declare global {
  interface Window {
    nevaLayer?: unknown[];
    "ga-disable-G-8HDDKFXLVL"?: boolean;
  }
}

// Use an isolated queue. Do not change AdSense consent or its tag configuration.
function tag(..._args: unknown[]) {
  window.nevaLayer?.push(arguments);
}
let entrySent = false;
// Read the original landing query only after consent, even if the visitor
// has since navigated within the app. Never retain the original URL.
function landingSearch() {
  const first = window.performance.getEntriesByType?.("navigation")[0];
  return first ? new URL(first.name).search : window.location.search;
}
let configured = false;
let viewed = "";
function permitted() {
  return (
    window.location.origin === origin &&
    window.parent === window &&
    choice() === true
  );
}
function stop() {
  window[flag] = true;
  if (configured) {
    tag("consent", "update", { analytics_storage: "denied" });
    configured = false;
  }
  let cookies = "";
  try {
    cookies = document.cookie;
  } catch {
    return;
  }
  for (const pair of cookies.split(";")) {
    const key = pair.split("=")[0].trim();
    if (key === "_ga" || key === "_ga_8HDDKFXLVL") {
      document.cookie = key + "=; Max-Age=0; Path=/; SameSite=Lax; Secure";
    }
  }
}
function context(path: string, entry = false) {
  const source = entry
    ? entryAttribution(landingSearch(), document.referrer)
    : { campaign: "", page_referrer: "", ignore_referrer: true };
  return {
    page_location: origin + path + source.campaign,
    page_referrer: source.page_referrer,
    ignore_referrer: source.ignore_referrer,
    page_title:
      path === "/"
        ? "NevaFind"
        : "NevaFind " + path.slice(1).replace(/[-/]/g, " "),
  };
}
function sync() {
  if (viewed !== window.location.pathname) viewed = "";
  if (!permitted()) {
    stop();
    return;
  }
  const path = window.location.pathname;
  if (!knownPages.has(path)) {
    viewed = "";
    return;
  }
  if (viewed === path && configured) return;
  window[flag] = false;
  const page = context(path, !entrySent);
  if (!configured) {
    configured = true;
    window.nevaLayer ??= [];
    const initial = !document.getElementById("nevafind-ga");
    tag("consent", initial ? "default" : "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    if (initial) tag("js", new Date());
    tag("config", id, {
      ...page,
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: "none",
      cookie_expires: 15552000,
      cookie_flags: "SameSite=Lax;Secure",
    });
    if (initial) {
      const script = document.createElement("script");
      script.id = "nevafind-ga";
      script.async = true;
      script.referrerPolicy = "no-referrer";
      script.src =
        "https://www.googletagmanager.com/gtag/js?id=" + id + "&l=nevaLayer";
      document.head.appendChild(script);
    }
  }
  if (viewed === path) return;
  entrySent = true;
  viewed = path;
  tag("event", "page_view", { ...page, send_to: id });
}

function outbound(event: MouseEvent) {
  if (
    !event.isTrusted ||
    event.defaultPrevented ||
    !configured ||
    !permitted() ||
    event.button !== (event.type === "auxclick" ? 1 : 0)
  )
    return;
  const link =
    event.target instanceof Element
      ? event.target.closest('main a[rel~="sponsored"]')
      : null;
  if (!link) return;
  const path = window.location.pathname;
  const url = link.getAttribute("href");
  const offer = Object.entries(retail.items).find(
    ([route, item]) => route === path && item.url === url,
  )?.[1];
  const digital = [
    "/products/ps5-digital-edition",
    "/ps5-digital-edition",
  ].includes(path);
  if (!offer && !(digital && (url === retail.amazon || url === retail.ebay)))
    return;
  tag("event", "affiliate_click", {
    ...context(path),
    send_to: id,
    merchant: url === retail.amazon ? "amazon" : "ebay",
    product_id: offer?.sku ?? "ps5-digital-edition",
  });
}

export default function GoogleAnalytics() {
  const { pathname } = useLocation();
  useEffect(() => {
    function storage(e: StorageEvent) {
      if (e.key === consentKey || e.key === null) sync();
    }
    window.addEventListener("storage", storage);
    window.addEventListener("pageshow", sync);
    window.addEventListener("cookie-consent-changed", sync);
    window.addEventListener("click", outbound);
    window.addEventListener("auxclick", outbound);
    return () => {
      window.removeEventListener("storage", storage);
      window.removeEventListener("pageshow", sync);
      window.removeEventListener("cookie-consent-changed", sync);
      window.removeEventListener("click", outbound);
      window.removeEventListener("auxclick", outbound);
    };
  }, []);
  useEffect(sync, [pathname]);
  return null;
}
