import { retailerPanel } from "./Retail";
import { alternate, origin, secondary, knownPages } from "./lib/public-pages";
import { activeOffers } from "./offers";
/* global HTMLFormElement, FormData, fetch, URLSearchParams */
import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router";
import { Helmet } from "@dr.pogodin/react-helmet";
import {
  Gamepad2,
  Disc3,
  Headphones,
  HardDrive,
  Plug,
  Monitor,
  ArrowUpRight,
  Search,
} from "lucide-react";
import { items, guides, reviews } from "./shop.json";
import { trackAffiliateClick } from "./lib/affiliate-tracking";
import games from "./games.json";
import systems from "./systems.json";
import Pad from "./Pad";

const tips = [
  [
    "PS5 Slim, Digital Edition or Pro?",
    "Start with your game shelf. If you own discs, choose a system with a drive or budget for a compatible add-on. Check the exact model before buying a separate drive.",
  ],
  [
    "Buying a used PS4",
    "Ask for a video of the console loading a disc. Check the HDMI port, controller battery and included cables. Avoid paying extra for games tied to someone else’s account.",
  ],
  [
    "Series X or Series S?",
    "Series S uses digital games. For physical games, choose a Series X model with a disc drive. Compare usable storage against the install sizes of your regular games.",
  ],
  [
    "PS4 and PS5 editions",
    "Check the platform badge first. A PS4 copy may require a paid upgrade for PS5 features. A disc-based upgrade still needs the original disc.",
  ],
  [
    "Xbox editions and bundles",
    "Look for the Series X|S label and check whether the purchase includes the base game. Expansion packs alone usually require a separate copy.",
  ],
  [
    "DualSense or DualShock 4?",
    "For PS5 games, choose a PS5-compatible controller. A DualShock 4 works with supported PS4 games on PS5. Check used sticks for drift.",
  ],
  [
    "Xbox Wireless Controller",
    "Compare the cost of batteries or a rechargeable pack. For PC use, confirm the controller supports your connection and check whether a USB cable is included.",
  ],
  [
    "Wired or wireless audio?",
    "A wired headset with a 3.5 mm plug is a simple option for controllers with a headset jack. For wireless models, verify console support for both audio and chat.",
  ],
  [
    "SSD and expansion cards",
    "PS5 and Xbox Series use different internal expansion formats. Check PS5 M.2 size and cooling requirements or look for an Xbox Series expansion card. USB storage may require moving games before play.",
  ],
  [
    "Charging docks and cables",
    "Match the dock to your controller model and check for required battery packs. Measure the distance from your seat to the console before choosing a cable.",
  ],
];
const lessons = [
  [
    "Choosing a PS5 game",
    "For two people sharing a sofa, check the local player count. Online multiplayer alone won’t give you split-screen play. Check for a subscription requirement before buying for online play.",
  ],
  [
    "Choosing an Xbox game",
    "Before buying a game you play through a subscription, compare the included edition with the store edition. Check whether your saves and add-ons transfer.",
  ],
  [
    "Choosing a gaming headset",
    "If you switch consoles, check the model suffix. A headset sold in Xbox and PlayStation versions can use different USB transmitters. Look for a physical mute button for party chat.",
  ],
  [
    "PS5 vs Xbox Series X",
    "List the games you already own, the friends you play with and the exclusives you want. Check cross-play for each multiplayer game. Compare the cost of a second controller and storage for both setups.",
  ],
  [
    "Choosing a PS5 controller",
    "For couch co-op, start with a standard DualSense. Consider a premium model only if you’ll use remappable controls or adjustable triggers. Check return terms for comfort and fit.",
  ],
  [
    "Planning a PS5 storage upgrade",
    "Check free space and the size of your largest games first. Moving rarely played titles to USB can save space. For direct PS5 game playback, verify the drive against Sony’s M.2 specifications.",
  ],
];
const pages: Record<string, string[]> = {
  "/games": [
    "Games for your console",
    "U.S. game library · Check the exact platform and edition before ordering.",
  ],
  "/merch": [
    "NevaFind Gaming merch",
    "Rep the game beyond the screen. Explore our signature T-shirt, front-and-back hoodie and cap in the official NevaFind shop.",
  ],
  "/about": [
    "About NevaFind",
    "We organize console shopping by compatibility and use. Our guides are buying checklists. We don’t claim hands-on testing or track live prices.",
  ],
  "/terms": [
    "Terms of use",
    "Use these guides for general information. Verify compatibility and listing details before ordering. The retailer handles payment, delivery, returns and warranties under its own terms. NevaFind may earn commissions.",
  ],
  "/privacy": [
    "Privacy",
    "Search filters run in your browser. The contact form sends your name, email and message to the site for replies. The site includes Google advertising. Optional analytics and a Firebase visit counter run after you accept. These services may process device or visit data. Partner sites may use cookies to attribute purchases. Use your browser settings to manage cookies or contact us about your data.",
  ],
  "/deals": [
    "How to compare offers",
    "Compare the total with shipping, seller reputation, return window and included accessories. We do not verify live discounts or stock.",
  ],
  "/contact": [
    "Contact NevaFind",
    "For a listing correction, include the page address. Leave out passwords and payment details.",
  ],
  "/fashion": [
    "Fashion directory",
    "This directory is under review. Check sizing, shipping and returns with each store.",
  ],
};
const merchShop = "https://nevafind-gaming-shop.fourthwall.com";
const merchProducts = [
  { slug: "nevafind-gaming-signature-t-shirt", title: "Signature T-shirt", image: "/merch-images/shirt.webp", description: "Everyday gaming style." },
  { slug: "nevafind-gaming-signature-front-back-hoodie", title: "Signature hoodie", image: "/merch-images/hoodie.webp", description: "NevaFind design on the front and back." },
  { slug: "nevafind-gaming-signature-cap", title: "Signature cap", image: "/merch-images/cap.webp", description: "Finish your gaming look." },
];
function Merch() {
  return (
    <section aria-label="Official NevaFind merchandise">
      <div className="merch-grid">
        {merchProducts.map(({ slug, title, image, description }) => (
          <article className="merch-item" key={slug}>
            <img src={image} alt={title + " product photo"} width={1536} height={2048} />
            <div>
              <h2>{title}</h2>
              <p>{description}</p>
              <a className="action" href={merchShop + "/products/" + slug} target="_blank" rel="noopener noreferrer">
                Shop {title.toLowerCase()} <ArrowUpRight size={17} />
              </a>
            </div>
          </article>
        ))}
      </div>
      <p>See the shop for current prices, colors, sizes and shipping options. Merchandise checkout and fulfillment are handled by Fourthwall.</p>
      <a className="action" href={merchShop + "/collections/all"} target="_blank" rel="noopener noreferrer">
        Browse the full merch shop <ArrowUpRight size={17} />
      </a>
    </section>
  );
}
function Contact() {
  const [status, set] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const { name, email, message, topic } = Object.fromEntries(
      new FormData(form),
    );
    set("Sending…");
    try {
      const r = await fetch("/api/contact/contact-us", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: message }],
            data: { __gd_contact_form_title: "Contact NevaFind", Topic: topic },
          },
          user: { email, name },
        }),
      });
      if (!r.ok || !(await r.json()).success) throw Error();
      form.reset();
      set("Message sent.");
    } catch {
      set("Delivery could not be confirmed. Please try again later.");
    }
  }
  const offline =
    typeof window !== "undefined" && window.location.protocol === "file:";
  return (
    <form onSubmit={send}>
      <label>
        Name
        <input required name="name" />
      </label>
      <label>
        Email
        <input type="email" required name="email" />
      </label>
      <label>
        Topic
        <input name="topic" required />
      </label>
      <label>
        Message
        <textarea required name="message" />
      </label>
      <button disabled={offline || status === "Sending…"}>
        {offline ? "Offline preview · sending disabled" : "Send message"}
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
function partner(
  label: string,
  url: string,
  slug: string,
  sameTab = false,
  merchant = label,
) {
  return (
    <a
      className="action"
      key={url}
      href={url}
      target={sameTab ? "_self" : "_blank"}
      rel="sponsored noopener"
      onClick={() => trackAffiliateClick(merchant.toLowerCase(), slug, url)}
    >
      {label}
      <ArrowUpRight size={17} />
    </a>
  );
}
export default function Store() {
  const loc = useLocation();
  return <Screen key={loc.pathname + loc.search + loc.hash} />;
}
function Screen() {
  const { pathname: p, search, hash } = useLocation();
  const listing = retailerPanel(p);
  const canonical = origin + (alternate[p] || p);
  const home = p === "/";
  const [q, set] = useState(new URLSearchParams(search).get("q") || "");
  const filters = new URLSearchParams(search);
  const [platform, choose] = useState(
    filters.get("platform") ||
      ((p + hash).includes("playstation")
        ? "playstation"
        : (p + hash).includes("xbox")
          ? "xbox"
          : "all"),
  );
  const [era, setEra] = useState(filters.get("generation") || "All");
  const [portable, toggle] = useState(filters.get("portable") === "1");
  const game = games.find(([id]) => p === "/game/" + id);
  const system = systems.find(([id]) => p === "/systems/" + id);
  const slug = p.split("/").pop() || "";
  const aliases: Record<string, string> = {
    "/games/playstation": "ps-games",
    "/games/xbox": "xbox-games",
    "/ps-games": "ps-games",
    "/xbox-games": "xbox-games",
    "/category/controllers": "ps-controllers",
    "/category/games": "ps-games",
  };
  const digital = [
    "/products/ps5-digital-edition",
    "/ps5-digital-edition",
  ].includes(p);
  const idx = items.findIndex(
    (x) =>
      x.slug ===
      (digital
        ? "ps5-consoles"
        : aliases[p] || (p.startsWith("/category/") ? slug : "")),
  );
  const item = items[idx];
  const guide = p.startsWith("/guides/")
    ? guides.findIndex((x) => x.slug === slug)
    : -1;
  const old = reviews.find((x) => p === "/reviews/" + x.slug);
  const catalog =
    home ||
    [
      "/search",
      "/category",
      "/category/home",
      "/category/home-living",
      "/gaming/xbox",
      "/gaming/playstation",
    ].includes(p);
  const list = ["/guides", "/review", "/reviews"].includes(p);
  // Keep aliases on the same artwork as their destination. Only trusted
  // catalog keys may become asset paths, never the raw URL or search text.
  const collections: Record<string, [string, string, string]> = {
    nintendo: [
      "nintendo",
      "Nintendo systems",
      "Compare Switch models, classic consoles and handhelds. Check cartridge formats and which accessories fit.",
    ],
    pc: [
      "pc",
      "Gaming PCs",
      "Compare desktops, laptops and handheld PCs by how you play, where you play and what you can upgrade.",
    ],
    handhelds: [
      "handhelds",
      "Handhelds",
      "Explore portable and hybrid systems. Compare game libraries, charging options and battery condition.",
    ],
    retro: [
      "retro",
      "Retro classics",
      "Explore earlier generations. Check video outputs, region compatibility and original accessories before buying.",
    ],
    playstation: [
      "playstation",
      "PlayStation systems and gear",
      "Explore PlayStation generations, PS5 and PS4 games, controllers and compatibility tips.",
    ],
    xbox: [
      "xbox",
      "Xbox systems and gear",
      "Explore Xbox consoles from the original Xbox to Series X and S, plus games and accessories.",
    ],
  };
  const selection = portable
    ? "handhelds"
    : era === "Retro"
      ? "retro"
      : platform;
  const collection =
    catalog && !home && p !== "/search" && Object.hasOwn(collections, selection)
      ? collections[selection]
      : undefined;
  const sectionArt = home
    ? undefined
    : digital
      ? "digital"
      : item?.slug ||
        collection?.[0] ||
        (catalog
          ? p === "/search"
            ? "search"
            : "shop"
          : list
            ? "guides"
            : ["/games", "/deals", "/about", "/contact"].includes(p)
              ? slug
              : undefined);
  const [title, body] = collection
    ? [collection[1], collection[2]]
    : game
      ? [game[1] + " · " + game[2], game[4]]
      : system
        ? [system[1], system[6]]
        : catalog
          ? [
              home
                ? "Find your gear."
                : p === "/search"
                  ? "Search NevaFind"
                  : "Shop gaming gear",
              home
                ? "Compare gaming consoles, handhelds and PC gear with buying guides for new and classic systems."
                : "Explore modern consoles, handhelds, gaming PCs and retro classics.",
            ]
          : list
            ? ["Buying guides", "Start with what you play and how you play it."]
            : lessons[guide] ||
              pages[p] ||
              (item
                ? [
                    digital ? "PS5 Digital Edition" : item.name,
                    digital
                      ? "Download games from PlayStation Store. This edition ships without a disc drive. Original digital models cannot use the detachable drive. Check the model number on newer systems before buying one."
                      : tips[idx][1],
                  ]
                : old
                  ? [
                      old.name,
                      "Archived listing. Check the current model, condition and return terms with the seller.",
                    ]
                  : ["Page unavailable", "Explore the catalog below."]);
  const matches = systems.filter(
    (row) =>
      (platform === "all" || row[2].toLowerCase() === platform) &&
      (era === "All" || era === row[3]) &&
      (!portable || ["Handheld", "Hybrid"].includes(row[4])) &&
      q
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .every((w) => row.slice(0, 5).join(" ").toLowerCase().includes(w)),
  );
  const available = activeOffers(
    digital ? "ps5-digital-edition" : item?.slug || slug,
  );
  const results = items
    .map((x, i) => ({ ...x, i }))
    .filter(
      (x) =>
        !portable &&
        (era === "All" ||
          (x.i < 3 && (x.i === 1 ? "Previous" : "Modern") === era)) &&
        (platform === "all" ||
          (x.platform === "both" &&
            ["playstation", "xbox"].includes(platform)) ||
          x.platform === platform) &&
        q
          .trim()
          .toLowerCase()
          .split(/\s+/)
          .every((w) =>
            [
              x.name,
              x.slug,
              x.platform,
              tips[x.i][0],
              x.i === 3
                ? "god of war ragnarök ragnarok elden ring"
                : x.i === 4
                  ? "forza horizon 5 halo infinite starfield"
                  : "",
              x.i < 3 ? "console" : "",
              x.i === 3 ? "ps4 ps5" : "",
              x.i === 5 ? "ps4 ps5" : "",
            ]
              .join(" ")
              .toLowerCase()
              .includes(w),
          ),
    );
  return (
    <main className="nf" id="main">
      <Helmet>
        <title>
          {(home ? "Gaming consoles, games and accessories" : title) +
            " | NevaFind"}
        </title>
        {(secondary.includes(p) || !knownPages.has(p)) && (
          <meta name="robots" content="noindex,follow" />
        )}
        <meta name="description" content={body.slice(0, 155)} />
        <meta property="og:title" content={title + " | NevaFind"} />
        <meta property="og:description" content={body.slice(0, 155)} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:url" content={canonical} />
        <meta
          property="og:image"
          content="https://nevafind.onrender.com/nevafind-share.png"
        />
        <meta
          property="og:image:alt"
          content="NevaFind gaming guide and illustrated controller"
        />
        <meta
          name="twitter:image"
          content="https://nevafind.onrender.com/nevafind-share.png"
        />
        <link rel="canonical" href={canonical} />
      </Helmet>
      <section
        className={home ? "hero" : sectionArt ? "section-banner" : "intro"}
      >
        {sectionArt && (
          <img
            key={sectionArt}
            src={"/sections/" + sectionArt + ".webp"}
            alt=""
            width={756}
            height={500}
            fetchPriority="high"
          />
        )}
        <div>
          <small>
            {catalog
              ? "U.S.  /  GAMING GUIDE"
              : "NEVAFIND  /  " + (p === "/merch" ? "OFFICIAL MERCH" : item ? "SHOP" : "FIELD NOTES")}
          </small>
          <h1>{title}</h1>
          <p>{body}</p>
          {home && (
            <Link className="action" to="/guides">
              Browse buying guides →
            </Link>
          )}
        </div>
        {home && <Pad />}
      </section>
      {home && (
        <Link className="merch-teaser" to="/merch">
          <div><small>OFFICIAL NEVAFIND MERCH</small><strong>Wear your game.</strong><span>Shop signature tees, hoodies and caps →</span></div>
          <img src="/merch-images/hoodie.webp" alt="" width={1536} height={2048} />
        </Link>
      )}
      {p === "/merch" && <Merch />}
      {p === "/privacy" && (
        <section className="strip">
          <h2>Optional Google Analytics</h2>
          <p>
            If you accept, Google Analytics uses cookies and device information
            to measure page views, selected campaign labels and clicks to
            retailers. A click does not confirm a sale. On entry we may share
            the origin of a recognized search or social site, such as
            https://www.google.com. We omit referring paths, search terms, form
            entries and full retailer links from our analytics events. Google
            signals and ad personalization are disabled for this measurement.
          </p>
          <p>
            Accepting also allows site interaction measurement and the Firebase
            visit counter. Advertising and retailers have separate practices.
            Use Cookie preferences in the footer and choose Decline to stop
            future measurement and clear this site’s Google Analytics cookies.
            Your acceptance lasts up to 180 days.
          </p>
          <a
            href="https://policies.google.com/technologies/partner-sites"
            rel="noopener noreferrer"
          >
            How Google uses information from partner sites ↗
          </a>
        </section>
      )}
      {catalog && (
        <>
          {home && (
            <div className="platforms">
              <Link to="/gaming/playstation">
                PlayStation <span>PS5 + PS4 →</span>
              </Link>
              <Link to="/gaming/xbox">
                Xbox <span>Series X|S →</span>
              </Link>
              <Link to="/category?platform=nintendo">
                Nintendo <span>Switch & classics →</span>
              </Link>
              <Link to="/category?platform=pc">
                Gaming PC <span>Desktop & laptop →</span>
              </Link>
              <Link to="/category?portable=1">
                Handhelds <span>Portable & hybrid →</span>
              </Link>
              <Link to="/category?generation=Retro">
                Retro Classics <span>Explore systems →</span>
              </Link>
            </div>
          )}
          <div className="tools">
            <label>
              <Search size={20} />
              <input
                aria-label="Search gaming gear"
                type="search"
                placeholder="Search gear, games or consoles"
                value={q}
                onChange={(e) => set(e.target.value)}
              />
            </label>
            <div className="facets">
              <label>
                Platform
                <select
                  value={platform}
                  onChange={(e) => choose(e.target.value)}
                >
                  {["All", "PlayStation", "Xbox", "Nintendo", "PC", "Sega"].map(
                    (v) => (
                      <option key={v} value={v.toLowerCase()}>
                        {v}
                      </option>
                    ),
                  )}
                </select>
              </label>
              <label>
                Generation
                <select value={era} onChange={(e) => setEra(e.target.value)}>
                  {["All", "Modern", "Previous", "Retro"].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <button aria-pressed={portable} onClick={() => toggle(!portable)}>
                Portable
              </button>
            </div>
          </div>
          <h2 aria-live="polite">
            Systems & gear · {results.length + matches.length}
          </h2>
          <div className="grid">
            {results.map(({ name, slug, i }) => {
              const Icon = [
                Monitor,
                Monitor,
                Monitor,
                Disc3,
                Disc3,
                Gamepad2,
                Gamepad2,
                Headphones,
                HardDrive,
                Plug,
              ][i];
              return (
                <Link
                  className="tile"
                  key={slug}
                  id={["playstation", "ps4", "xbox", "games"][i]}
                  to={"/category/" + slug}
                >
                  <Icon />
                  <strong>{name}</strong>
                  <span>{tips[i][0]}</span>
                </Link>
              );
            })}
            {matches.map(([id, name, brand, generation, format, tip]) => (
              <Link key={id} className="tile" to={"/systems/" + id}>
                {["Hybrid", "Handheld"].includes(format) ? (
                  <Gamepad2 />
                ) : (
                  <Monitor />
                )}
                <strong>{name}</strong>
                <span>
                  {brand} · {generation} · {format}
                </span>
                <span>{tip}</span>
              </Link>
            ))}
          </div>
          {!results.length && !matches.length && (
            <button
              onClick={() => {
                choose("all");
                setEra("All");
                toggle(false);
                set("");
              }}
            >
              No matches · Reset filters
            </button>
          )}
          {results.some((x) => x.i === 0) && (
            <section className="strip" id="ps5-digital">
              <Link to="/products/ps5-digital-edition">
                PS5 Digital Edition · Can you use discs? →
              </Link>
            </section>
          )}
        </>
      )}
      {(p === "/games" || idx === 3 || idx === 4) && (
        <>
          <div className="grid">
            {games
              .filter(
                (g) =>
                  p === "/games" ||
                  g[2] === (idx === 3 ? "PlayStation" : "Xbox"),
              )
              .map(([id, name, brand, genre]) => (
                <Link className="tile" key={id} to={"/game/" + id}>
                  <Disc3 />
                  <strong>{name}</strong>
                  <span>
                    {brand} · {genre}
                  </span>
                  <span>Edition guide →</span>
                </Link>
              ))}
          </div>
          <section className="strip">
            <h2>New U.S. releases</h2>
            <p>
              No newly released titles have been verified here yet. A new seller
              listing does not establish a game’s release date.
            </p>
            <Link to="/guides">Choosing your next game →</Link>
          </section>
        </>
      )}
      {list && (
        <div className="grid">
          {guides.map((g, i) => (
            <Link className="tile" key={g.slug} to={"/guides/" + g.slug}>
              <small>GUIDE 0{i + 1}</small>
              <strong>{lessons[i][0]}</strong>
            </Link>
          ))}
        </div>
      )}
      {guide >= 0 && (
        <Link className="action" to={"/category/" + guides[guide].categorySlug}>
          Explore this category →
        </Link>
      )}
      {!available.length && listing}
      {item && (
        <div className="strip">
          <h2>{tips[idx][0]}</h2>
          {digital && <p>{tips[idx][1]}</p>}
          {idx === 0 && !digital && (
            <Link to="/products/ps5-digital-edition">
              Explore PS5 Digital Edition →
            </Link>
          )}
          {guides.map(
            (g, i) =>
              g.categorySlug === item.slug && (
                <Link key={i} to={"/guides/" + g.slug}>
                  {lessons[i][0]} →
                </Link>
              ),
          )}
        </div>
      )}
      {system && (
        <section className="strip">
          <small>{system.slice(2, 5).join(" / ")}</small>
          <h2>{system[5]}</h2>
          <p>
            For used or refurbished hardware, ask for recent photos, a working
            demonstration and written return terms. Check who performed any
            repairs and what the warranty covers.
          </p>
          <Link to={"/category?platform=" + system[2].toLowerCase()}>
            More from {system[2]} →
          </Link>
        </section>
      )}
      {game && (
        <Link className="back" to="/games">
          ← All games
        </Link>
      )}
      {(game || digital || old || system) &&
        available.map((o) => (
          <section className="strip" key={o.url}>
            <p>
              We may earn a commission. {o.disclosure}{" "}
              {o.provider === "amazon" &&
                "As an Amazon Associate I earn from qualifying purchases."}{" "}
              The retailer handles purchases and delivery.
            </p>
            <p>
              {o.platform} · {o.edition} · {o.condition}
            </p>
            {partner(o.label || o.retailer, o.url, slug, o.sameTab, o.retailer)}
          </section>
        ))}
      {!listing &&
        (item || game || system || old) &&
        ((!digital && item) || !available.length) && (
          <p>No verified retailer offer for this selection.</p>
        )}
      {(home || p === "/deals") && (
        <section className="strip" id="deals">
          <h2>Before you buy</h2>
          <p>
            U.S. listings can change. Confirm the price in USD, return policy
            and delivery to your ZIP code with the retailer. No live discounts
            are verified.
          </p>
          <Link to="/products/ps5-digital-edition">
            PS5 Digital Edition · Buying guide →
          </Link>
        </section>
      )}
      {p === "/contact" && <Contact />}
      {p === "/fashion" && (
        <p>Partner links are paused while we verify destinations.</p>
      )}
      {!catalog && (
        <Link className="back" to="/category">
          ← All categories
        </Link>
      )}
    </main>
  );
}
