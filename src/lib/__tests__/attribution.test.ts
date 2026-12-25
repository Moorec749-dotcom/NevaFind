import { expect, test } from "vitest";
import { entryAttribution } from "../attribution";
test.each([
  "www.google.com",
  "google.co.uk",
  "www.google.ca",
  "l.facebook.com",
  "lm.facebook.com",
  "facebook.com",
  "l.instagram.com",
  "www.tiktok.com",
  "m.youtube.com",
  "pin.it",
  "t.co",
  "x.com",
  "twitter.com",
  "out.reddit.com",
  "www.bing.com",
])("allows only origin for %s", (host) => {
  expect(
    entryAttribution("?q=private", "https://" + host + "/secret?name=user#id"),
  ).toEqual({
    campaign: "",
    page_referrer: "https://" + host,
    ignore_referrer: false,
  });
});
test.each([
  "",
  "garbage",
  "https://unknown.test",
  "https://google.com.example.com",
  "https://www.google.com@bad.test",
  "https://name:pass@www.google.com",
  "https://foo.google.com",
  "https://google.com:8443",
  "http://facebook.com",
  "https://nevafind.onrender.com/",
  "https://l.instagram.com.evil.org",
])("suppresses direct and unrecognized sources %s", (ref) => {
  expect(entryAttribution("", ref)).toEqual({
    campaign: "",
    page_referrer: "",
    ignore_referrer: true,
  });
});
test("approved campaign wins over a known referral", () => {
  expect(
    entryAttribution(
      "?utm_source=instagram&utm_campaign=launch&utm_medium=social&q=secret",
      "https://www.google.com/search?q=test",
    ),
  ).toEqual({
    campaign: "?utm_source=instagram&utm_medium=social&utm_campaign=launch",
    page_referrer: "",
    ignore_referrer: true,
  });
});
test("invalid or ambiguous UTM does not override a trusted referral", () => {
  for (const q of [
    "?utm_source=private",
    "?utm_source=facebook&utm_source=google",
    "?utm_medium=social",
  ]) {
    expect(
      entryAttribution(q, "https://l.facebook.com/l.php?u=private"),
    ).toEqual({
      campaign: "",
      page_referrer: "https://l.facebook.com",
      ignore_referrer: false,
    });
  }
});
