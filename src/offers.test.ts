import { expect, it } from "vitest";
import { activeOffers, type Offer } from "./offers";
// Offline, non-navigated fixtures. No tracking IDs are installed in the application.
const ids = { "US-amazon": "fixture", "US-ebay": "fixture" };
const a: Offer = {
  productId: "sample",
  platform: "PS5",
  edition: "Standard",
  condition: "new",
  destinationId: "TEST000000",
  market: "US",
  currency: "USD",
  provider: "amazon",
  retailer: "Amazon",
  url: "https://www.amazon.com/dp/TEST000000?tag=fixture",
  disclosure: "Commission",
  status: "approved",
  verified: true,
  attributionVerified: true,
  verifiedUntil: "2099-01-01",
};
const e: Offer = {
  ...a,
  destinationId: "000000000000",
  marketplace: "EBAY_US",
  provider: "ebay",
  retailer: "eBay",
  url: "https://www.ebay.com/itm/000000000000?campid=fixture",
};
const approved = { "US/amazon/TEST000000": a, "US/ebay/000000000000": e };
it("allows separate approved destinations only with matching ownership", () => {
  expect(
    activeOffers("sample", "US", { sample: [a, e] }, ids, approved),
  ).toEqual([a, e]);
  expect(activeOffers("sample", "US", { sample: [a] })).toEqual([]);
  expect(activeOffers("sample", "CA", { sample: [a] }, ids, approved)).toEqual(
    [],
  );
});
it("blocks pending, expired, mismatched, unapproved and generic offers", () => {
  for (const patch of [
    { platform: "Xbox" },
    { condition: "used" },
    { edition: "Deluxe" },
    { verified: false },
    { attributionVerified: false },
    { status: "paused" },
    { verifiedUntil: "2000-01-01" },
    { provider: "other" },
    { productId: "wrong" },
    { currency: "GBP" },
    { market: "CA" },
    { destinationId: "OTHER00000" },
    { url: "https://www.amazon.com/" },
    { url: a.url.replace("fixture", "other") },
    { url: a.url.replace(".com", ".ca") },
    { url: a.url + "&tag=duplicate" },
  ]) {
    expect(
      activeOffers(
        "sample",
        "US",
        { sample: [{ ...a, ...patch } as Offer] },
        ids,
        approved,
      ),
    ).toEqual([]);
  }
  expect(
    activeOffers(
      "sample",
      "US",
      { sample: [{ ...e, marketplace: "EBAY_GB" }] },
      ids,
      approved,
    ),
  ).toEqual([]);
});
it("rejects duplicate retailer items across unrelated products", () => {
  expect(
    activeOffers(
      "sample",
      "US",
      {
        sample: [a],
        wrong: [{ ...a, productId: "wrong", url: a.url + "&x=1" }],
      },
      ids,
      approved,
    ),
  ).toEqual([]);
});

it("requires the exact reviewed URL and rejects ambiguous routing even if copied into the approval table", () => {
  const changed = { ...a, url: a.url + "&th=1" };
  expect(
    activeOffers("sample", "US", { sample: [changed] }, ids, approved),
  ).toEqual([]);
  for (const url of [
    a.url + "&tag=",
    a.url + "&TAG=fixture",
    a.url + "&redirect=somewhere",
    a.url + "#other",
    a.url.replace(".com", ".com.example.org"),
    a.url.replace("TEST000000", "TEST000001"),
    a.url.replace("https:", "http:"),
  ]) {
    const row = { ...a, url };
    expect(
      activeOffers("sample", "US", { sample: [row] }, ids, {
        "US/amazon/TEST000000": row,
      }),
    ).toEqual([]);
  }
});
