/* global CustomEvent, location, HTMLAnchorElement, URL, StorageEvent, MessageEvent */
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

import { choice, consentKey, purpose } from "../lib/analytics-consent";
const BANNER_RESET_KEY = "airo-banner-reset";

declare global {
  interface Window {
    _signalsDataLayer?: unknown[];
    _trfd?: unknown[];
    _allowCT?: boolean;
    revokeAnalyticsConsent?: () => void;
    __SCC_INIT__?: boolean;
  }
}

function initTracking(): void {
  if (typeof window === "undefined" || window.__SCC_INIT__) return;
  window.__SCC_INIT__ = true;
  window.dispatchEvent(new CustomEvent("nf-count-visit"));
  window._signalsDataLayer = window._signalsDataLayer || [];

  const appId: string | undefined = import.meta.env.SITE_ID;
  window._trfd = window._trfd || [];
  window._trfd.push({
    ap: "airo-app-builder",
    ...(appId ? { websiteId: appId } : {}),
  });

  const h = location.hostname;
  const url =
    h === "localhost" || h.includes("dev-airoapp")
      ? "https://img1.dev-wsimg.com/signals/js/clients/scc-c2/scc-c2.js"
      : h.includes("test-airoapp")
        ? "https://img1.test-wsimg.com/signals/js/clients/scc-c2/scc-c2.min.js"
        : "https://img1.wsimg.com/signals/js/clients/scc-c2/scc-c2.min.js";
  const script = document.createElement("script");
  script.referrerPolicy = "no-referrer";
  script.src = url;
  script.async = true;
  document.head.appendChild(script);

  const track = (
    eid: string,
    type: string,
    label: string,
    props?: Record<string, unknown>,
  ) => {
    window._signalsDataLayer!.push({
      schema: "add_event",
      version: "v1",
      data: { eid, type, event_label: label, custom_properties: { ...props } },
    });
  };

  const getSection = (el: HTMLElement): string => {
    if (el.closest("header")) return "header";
    if (el.closest("footer")) return "footer";
    if (el.closest("nav")) return "nav";
    if (el.closest("main")) return "main";
    return "page";
  };

  document.addEventListener(
    "click",
    (e) => {
      if (!window._allowCT) return;
      const el = (e.target as HTMLElement)?.closest(
        'a, button, [role="button"]',
      ) as HTMLElement;
      if (!el) return;

      const href = (el as HTMLAnchorElement).href || "";
      const type = el.tagName.toLowerCase() === "a" ? "link" : "button";

      let isExternal: boolean | undefined;
      if (href) {
        try {
          isExternal =
            new URL(href, location.origin).origin !== location.origin;
        } catch {
          // Malformed URL, treat as internal
        }
      }

      track("airo.website.click", "click", type, {
        element_type: type,

        element_id: el.id || undefined,
        section: getSection(el),

        is_external: href ? isExternal : undefined,
      });
    },
    true,
  );
}

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const isEmbedded: boolean =
    typeof window !== "undefined" && window.parent !== window;
  const [hideForBuilderPreview, setHideForBuilderPreview] = useState<boolean>(
    () => {
      if (!isEmbedded) return false;
      try {
        return sessionStorage.getItem(BANNER_RESET_KEY) !== "true";
      } catch (e) {
        console.warn(
          "CookieBanner: sessionStorage unavailable, banner state will not persist across remounts:",
          e instanceof Error ? e.message : String(e),
        );
        return true;
      }
    },
  );

  const [issue, setIssue] = useState(false);
  useEffect(() => {
    function refresh() {
      const value = choice();
      window._allowCT = value === true && window.parent === window;
      if (window._allowCT) initTracking();
      setShowBanner(value === null);
      setIsLoaded(true);
    }
    function open() {
      setShowBanner(true);
      window.requestAnimationFrame(() =>
        document.getElementById("nf-decline")?.focus(),
      );
    }
    function storage(e: StorageEvent) {
      if (e.key === null || e.key === consentKey) refresh();
    }
    refresh();
    window.addEventListener("nf-preferences", open);
    window.addEventListener("storage", storage);
    window.addEventListener("pageshow", refresh);
    const timer = window.setInterval(() => {
      if (window._allowCT && choice() !== true) {
        refresh();
        window.dispatchEvent(
          new CustomEvent("cookie-consent-changed", {
            detail: { consented: false },
          }),
        );
      }
    }, 30000);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("storage", storage);
      window.removeEventListener("nf-preferences", open);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  function saveConsent(analytics: boolean) {
    setIssue(false);
    window.nevaDeclined = false;
    try {
      localStorage.setItem(
        consentKey,
        JSON.stringify({ analytics, timestamp: Date.now(), purpose }),
      );
    } catch {
      try {
        localStorage.removeItem(consentKey);
      } catch {
        /* Storage blocked */
      }
      analytics = false;
      window.nevaDeclined = true;
      setIssue(true);
    }
    window._allowCT = analytics;

    if (analytics) initTracking();
    window.dispatchEvent(
      new CustomEvent("cookie-consent-changed", {
        detail: { consented: analytics },
      }),
    );
    setShowBanner(false);
  }

  function revokeConsent() {
    saveConsent(false);
    setShowBanner(true);
  }

  useEffect(function exposeRevokeFunction() {
    if (typeof window === "undefined") return;
    window.revokeAnalyticsConsent = revokeConsent;
    return () => {
      delete window.revokeAnalyticsConsent;
    };
  });

  useEffect(function listenForBuilderBuildComplete() {
    if (typeof window === "undefined" || window.parent === window) return;

    function handleMessage(event: MessageEvent): void {
      if (event.source !== window.parent) return;
      if (event.data?.type === "INITIAL_BUILD_COMPLETE") {
        setShowBanner(false);
        setHideForBuilderPreview(true);
        try {
          sessionStorage.removeItem(BANNER_RESET_KEY);
        } catch (e) {
          console.warn(
            "CookieBanner: sessionStorage unavailable, could not clear reset flag:",
            e instanceof Error ? e.message : String(e),
          );
        }
      }
      if (event.data?.type === "RESET_INITIAL_BUILD_HIDE") {
        setHideForBuilderPreview(false);
        try {
          sessionStorage.setItem(BANNER_RESET_KEY, "true");
        } catch (e) {
          console.warn(
            "CookieBanner: sessionStorage unavailable, reset flag will not persist:",
            e instanceof Error ? e.message : String(e),
          );
        }
      }
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  if (hideForBuilderPreview || !isLoaded) return null;
  if (!showBanner)
    return issue ? (
      <p role="status">Preferences could not be saved. Analytics is off.</p>
    ) : null;

  return (
    <div
      style={{
        background: "#151726",
        color: "#fff",
        maxHeight: "48vh",
        overflow: "auto",
        borderTop: "1px solid #655599",
      }}
      className="fixed bottom-0 left-0 right-0 z-50 shadow-lg"
      role="alertdialog"
      aria-live="polite"
      aria-label="Cookie consent banner"
      aria-describedby="cookie-banner-description"
      data-airo-non-editable
    >
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-white mb-1">
              Cookie Consent
            </h3>
            <p id="cookie-banner-description" className="text-sm text-white">
              Allow optional Google Analytics cookies, site analytics and a
              visit counter to measure page views and retailer clicks? You can
              change your choice in the footer.{" "}
              <a style={{ textDecoration: "underline" }} href="/privacy">
                Privacy policy
              </a>
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button
              id="nf-decline"
              variant="secondary"
              style={{ minHeight: 44, minWidth: 108 }}
              onClick={() => saveConsent(false)}
            >
              Decline
            </Button>
            <Button
              variant="secondary"
              style={{ minHeight: 44, minWidth: 108 }}
              onClick={(event) => {
                if (event.isTrusted && !isEmbedded) saveConsent(true);
              }}
            >
              Accept
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
