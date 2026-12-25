/* global URL */
import { markets, type Market } from "./markets";
export interface Offer {
  productId: string;
  platform: string;
  edition: string;
  condition: "new" | "used" | "refurbished";
  destinationId: string;
  provider: "amazon" | "ebay";
  market: Market;
  currency: string;
  marketplace?: string;
  retailer: string;
  url: string;
  disclosure: string;
  status: "approved" | "paused";
  verified: boolean;
  attributionVerified: boolean;
  verifiedUntil: string;
  label?: string;
  sameTab?: boolean;
}
// Owner-approved PUBLIC tracking IDs only. No credentials or secret keys.
export type Match = Pick<
  Offer,
  "productId" | "platform" | "edition" | "condition" | "url"
>;
// Independently reviewed mapping from market/provider/listing ID to the exact selection.
export const approvedListings: Record<string, Match> = {};
export const tracking: Record<string, string> = {};
export const offers: Record<string, Offer[]> = {};
export function activeOffers(
  key: string,
  region: Market = "US",
  data = offers,
  ids = tracking,
  listings = approvedListings,
) {
  const config = markets[region];
  if (!config?.active) return [];
  return (data[key] ?? []).filter((o) => {
    if (
      !["amazon", "ebay"].includes(o.provider) ||
      o.productId !== key ||
      o.market !== region ||
      o.currency !== config.currency ||
      o.status !== "approved" ||
      o.verified !== true ||
      o.attributionVerified !== true ||
      !(Date.parse(o.verifiedUntil) > Date.now()) ||
      !o.disclosure?.trim() ||
      o.retailer?.toLowerCase() !== o.provider
    )
      return false;
    const match = listings[[region, o.provider, o.destinationId].join("/")];
    if (
      !match ||
      match.productId !== key ||
      match.url !== o.url ||
      !o.platform?.trim() ||
      !o.edition?.trim() ||
      !["new", "used", "refurbished"].includes(o.condition) ||
      match.platform !== o.platform ||
      match.edition !== o.edition ||
      match.condition !== o.condition
    )
      return false;
    const owner = ids[region + "-" + o.provider];
    if (
      !owner ||
      Object.values(data)
        .flat()
        .filter(
          (x) =>
            x.url === o.url ||
            (x.provider === o.provider &&
              x.market === o.market &&
              x.destinationId === o.destinationId),
        ).length !== 1
    )
      return false;
    try {
      const link = new URL(o.url);
      const host = config[o.provider];
      if (
        link.protocol !== "https:" ||
        /[\s\\]/.test(o.url) ||
        link.hash ||
        link.pathname.includes("%2F") ||
        o.url.includes("/../") ||
        o.url.includes("/./") ||
        link.username ||
        link.password ||
        ![host, "www." + host].includes(link.host)
      )
        return false;
      const amazon = o.provider === "amazon";
      const tag = link.searchParams.getAll(amazon ? "tag" : "campid");
      if (tag.length !== 1 || tag[0] !== owner) return false;
      for (const k of link.searchParams.keys()) {
        if (
          /^(url|redirect|redirect_url|redirect_uri|destination|next|mkevt_url|returnurl|u)$/i.test(
            k,
          )
        )
          return false;
        if (/^(tag|campid)$/i.test(k) && k !== (amazon ? "tag" : "campid"))
          return false;
      }
      if (amazon)
        return (
          /^[A-Z0-9]{10}$/.test(o.destinationId) &&
          new RegExp("^/(?:[^/]+/)?dp/" + o.destinationId + "/?$").test(
            link.pathname,
          )
        );
      return (
        o.marketplace === config.marketplace &&
        /^\d{9,15}$/.test(o.destinationId) &&
        new RegExp("^/itm/(?:[^/]+/)?" + o.destinationId + "/?$").test(
          link.pathname,
        )
      );
    } catch {
      return false;
    }
  });
}
