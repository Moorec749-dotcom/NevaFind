export const markets = {
  US: {
    active: true,
    locale: "en-US",
    currency: "USD",
    marketplace: "EBAY_US",
    amazon: "amazon.com",
    ebay: "ebay.com",
  },
  CA: {
    active: false,
    locale: "en-CA",
    currency: "CAD",
    marketplace: "EBAY_CA",
    amazon: "amazon.ca",
    ebay: "ebay.ca",
  },
  GB: {
    active: false,
    locale: "en-GB",
    currency: "GBP",
    marketplace: "EBAY_GB",
    amazon: "amazon.co.uk",
    ebay: "ebay.co.uk",
  },
  AU: {
    active: false,
    locale: "en-AU",
    currency: "AUD",
    marketplace: "EBAY_AU",
    amazon: "amazon.com.au",
    ebay: "ebay.com.au",
  },
  DE: {
    active: false,
    locale: "de-DE",
    currency: "EUR",
    marketplace: "EBAY_DE",
    amazon: "amazon.de",
    ebay: "ebay.de",
  },
} as const;
export type Market = keyof typeof markets;
