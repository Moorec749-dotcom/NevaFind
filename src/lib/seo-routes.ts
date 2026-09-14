/**
 * Auto-synced registry of publicly-crawlable routes. Consumed by the
 * /sitemap.xml handler in src/server/entry.ts.
 *
 * DO NOT add or remove paths by hand. Static paths are mirrored here from
 * src/routes.tsx automatically whenever that file is edited (any manual
 * path edit would be overwritten on the next routes.tsx change). For sync
 * to pick up a route, its `path` must be a literal string starting with "/";
 * template literals and identifier refs are skipped, and dynamic-param routes
 * like "/products/:id" are excluded.
 *
 * The only fields safe to hand-edit are the per-entry metadata below, after a
 * sync:
 * - `priority` (0.0–1.0): Home = 1.0, main sections = 0.8, deep pages = 0.5.
 * - `changefreq` and `lastmod`.
 */

export interface SeoRoute {
  path: string;
  changefreq?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
  lastmod?: string;
}

export const seoRoutes: SeoRoute[] = [
  { path: "/", changefreq: "weekly", priority: 1.0, lastmod: "2026-08-14" },
  { path: "/category", changefreq: "weekly", priority: 0.9, lastmod: "2026-08-14" },
  { path: "/products/ps5-digital-edition", changefreq: "monthly", priority: 0.7, lastmod: "2026-08-14" },
  { path: "/ps5-digital-edition", changefreq: "monthly", priority: 0.7 },
  { path: "/games/playstation", changefreq: "weekly", priority: 0.8, lastmod: "2026-08-14" },
  { path: "/games/xbox", changefreq: "weekly", priority: 0.8, lastmod: "2026-08-14" },
  { path: "/ps-games", changefreq: "weekly", priority: 0.8 },
  { path: "/xbox-games", changefreq: "weekly", priority: 0.8 },
  { path: "/category/home", changefreq: "monthly", priority: 0.5 },
  { path: "/category/games", changefreq: "monthly", priority: 0.5 },
  { path: "/category/controllers", changefreq: "monthly", priority: 0.5 },
  { path: "/gaming/playstation", changefreq: "monthly", priority: 0.5 },
  { path: "/gaming/xbox", changefreq: "monthly", priority: 0.5 },
  { path: "/review", changefreq: "weekly", priority: 0.5 },
  { path: "/reviews", changefreq: "monthly", priority: 0.8 },
  { path: "/about", changefreq: "monthly", priority: 0.8, lastmod: "2026-08-14" },
  { path: "/contact", changefreq: "monthly", priority: 0.6, lastmod: "2026-08-14" },
  { path: "/guides", changefreq: "weekly", priority: 0.9, lastmod: "2026-08-14" },
  { path: "/fashion", changefreq: "weekly", priority: 0.5 },
];
