import { ArrowUpRight } from "lucide-react";
import retail from "./retail.json";
export function retailerPanel(path: string) {
  const items: Record<
    string,
    (typeof retail.items)[keyof typeof retail.items]
  > = retail.items;
  const offer = items[path];
  return ["/products/ps5-digital-edition", "/ps5-digital-edition"].includes(
    path,
  ) ? (
    <section className="strip" aria-label="Retailer options">
      <small>RETAILER LINKS · US</small>
      <h2>PS5 Digital Edition · 825&nbsp;GB</h2>
      <p>
        Check price, availability and returns with each retailer. The eBay
        seller describes model CFI-2115 as new and factory sealed.
      </p>
      <p>
        As an Amazon Associate I earn from qualifying purchases. We may earn a
        commission from purchases through the eBay link.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <a
          className="action"
          href={retail.amazon}
          target="_blank"
          rel="sponsored noopener"
        >
          View this PS5 on Amazon <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <a
          className="action"
          href={retail.ebay}
          target="_blank"
          rel="sponsored noopener"
        >
          View this PS5 on eBay <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  ) : offer ? (
    <section className="strip" aria-label="eBay listing">
      <small>RETAILER LINKS · US</small>
      <h2>{offer.model}</h2>
      <p>Seller condition · {offer.condition}</p>
      <p>
        Check availability, price and returns on eBay. We may earn a commission
        if you buy through this link.
      </p>
      <a
        className="action"
        href={offer.url}
        target="_blank"
        rel="sponsored noopener"
        aria-label={"View " + offer.model + " on eBay"}
      >
        View on eBay <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </section>
  ) : undefined;
}
