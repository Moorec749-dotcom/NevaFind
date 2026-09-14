/**
 * NevaFind static search index
 * Covers: categories, guides, pages, and key products/consoles.
 * All entries are matched client-side — no API call needed.
 */

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  href: string;
  type: 'category' | 'guide' | 'page' | 'product';
  platform?: 'playstation' | 'xbox' | 'both';
  keywords: string[];
}

export const searchIndex: SearchResult[] = [
  // ── CATEGORIES ──────────────────────────────────────────────────────────────
  {
    id: 'cat-ps5',
    title: 'PS5 & PS5 Pro Consoles',
    description: 'PlayStation 5 consoles, bundles, and the PS5 Pro.',
    href: '/category/ps5-consoles',
    type: 'category',
    platform: 'playstation',
    keywords: ['ps5', 'playstation 5', 'ps5 pro', 'console', 'playstation', 'sony', 'next gen', 'disc edition', 'digital edition'],
  },
  {
    id: 'cat-ps4',
    title: 'PS4 & PS4 Pro',
    description: 'PlayStation 4 consoles, bundles, and the PS4 Pro.',
    href: '/category/ps4',
    type: 'category',
    platform: 'playstation',
    keywords: ['ps4', 'playstation 4', 'ps4 pro', 'ps4 slim', 'playstation', 'sony', 'console'],
  },
  {
    id: 'cat-xbox',
    title: 'Xbox Series X & Series S',
    description: "Microsoft's most powerful consoles with Game Pass.",
    href: '/category/xbox-series',
    type: 'category',
    platform: 'xbox',
    keywords: ['xbox', 'xbox series x', 'xbox series s', 'microsoft', 'console', 'game pass', 'series x', 'series s'],
  },
  {
    id: 'cat-ps-games',
    title: 'PlayStation Games',
    description: 'PS5 exclusives, PS4 classics, and new releases.',
    href: '/category/ps-games',
    type: 'category',
    platform: 'playstation',
    keywords: ['ps5 games', 'ps4 games', 'playstation games', 'games', 'exclusives', 'god of war', 'spider-man', 'horizon'],
  },
  {
    id: 'cat-xbox-games',
    title: 'Xbox Games',
    description: 'Xbox exclusives, Game Pass titles, and new releases.',
    href: '/category/xbox-games',
    type: 'category',
    platform: 'xbox',
    keywords: ['xbox games', 'game pass', 'halo', 'forza', 'xbox exclusives', 'games', 'series x games'],
  },
  {
    id: 'cat-ps-controllers',
    title: 'PlayStation Controllers',
    description: 'DualSense, DualSense Edge, and PS4 controllers.',
    href: '/category/ps-controllers',
    type: 'category',
    platform: 'playstation',
    keywords: ['dualsense', 'dualsense edge', 'ps5 controller', 'ps4 controller', 'dualshock', 'controller', 'playstation controller', 'haptic'],
  },
  {
    id: 'cat-xbox-controllers',
    title: 'Xbox Controllers',
    description: 'Xbox Wireless, Elite Series 2, and special editions.',
    href: '/category/xbox-controllers',
    type: 'category',
    platform: 'xbox',
    keywords: ['xbox controller', 'elite series 2', 'xbox wireless controller', 'controller', 'microsoft controller'],
  },
  {
    id: 'cat-headsets',
    title: 'Gaming Headsets',
    description: 'Headsets for PS5, Xbox, and PC — all budgets.',
    href: '/category/headsets',
    type: 'category',
    platform: 'both',
    keywords: ['headset', 'gaming headset', 'pulse 3d', 'steelseries', 'hyperx', 'turtle beach', 'wireless headset', 'audio', 'headphones'],
  },
  {
    id: 'cat-storage',
    title: 'Storage & SSD',
    description: 'NVMe SSDs for PS5, Xbox expansion cards, and external drives.',
    href: '/category/storage',
    type: 'category',
    platform: 'both',
    keywords: ['ssd', 'nvme', 'storage', 'ps5 ssd', 'xbox expansion card', 'hard drive', 'wd black', 'seagate', 'expand storage'],
  },
  {
    id: 'cat-accessories',
    title: 'Gaming Accessories',
    description: 'Charging docks, HDMI cables, capture cards, and more.',
    href: '/category/accessories',
    type: 'category',
    platform: 'both',
    keywords: ['accessories', 'charging dock', 'hdmi', 'capture card', 'elgato', 'charging station', 'play and charge', 'cable'],
  },

  // ── PRODUCTS ─────────────────────────────────────────────────────────────────
  {
    id: 'prod-ps5-digital',
    title: 'PS5 Digital Edition',
    description: 'Full PS5 Digital Edition specs, features, and deals.',
    href: '/products/ps5-digital-edition',
    type: 'product',
    platform: 'playstation',
    keywords: ['ps5 digital', 'ps5 digital edition', 'playstation 5 digital', 'disc-free', 'ps5 slim digital'],
  },

  // ── GAMES HUBS ───────────────────────────────────────────────────────────────
  {
    id: 'page-ps-games-hub',
    title: 'PlayStation Games Hub',
    description: 'Browse PS5 exclusives, new releases, and PS4 classics.',
    href: '/games/playstation',
    type: 'page',
    platform: 'playstation',
    keywords: ['playstation games', 'ps5 games hub', 'ps4 games', 'exclusives', 'new releases'],
  },
  {
    id: 'page-xbox-games-hub',
    title: 'Xbox Games Hub',
    description: 'Browse Xbox Series X|S titles, Game Pass games, and more.',
    href: '/games/xbox',
    type: 'page',
    platform: 'xbox',
    keywords: ['xbox games hub', 'game pass', 'xbox series x games', 'xbox exclusives'],
  },

  // ── GUIDES ───────────────────────────────────────────────────────────────────
  {
    id: 'guide-best-ps5-games',
    title: 'Best PS5 Games of 2026',
    description: 'Essential PS5 games worth buying — exclusives, hits, and hidden gems.',
    href: '/guides/best-ps5-games-2026',
    type: 'guide',
    platform: 'playstation',
    keywords: ['best ps5 games', 'ps5 games guide', 'ps5 recommendations', 'god of war', 'elden ring', 'astro'],
  },
  {
    id: 'guide-best-xbox-games',
    title: 'Best Xbox Series X Games',
    description: 'Top Xbox Series X|S games — exclusives, Game Pass picks, and more.',
    href: '/guides/best-xbox-series-games',
    type: 'guide',
    platform: 'xbox',
    keywords: ['best xbox games', 'xbox series x games guide', 'halo', 'forza', 'game pass picks'],
  },
  {
    id: 'guide-ps5-vs-xbox',
    title: 'PS5 vs Xbox Series X',
    description: 'Which console is right for you? A full comparison.',
    href: '/guides/ps5-vs-xbox-series-x',
    type: 'guide',
    platform: 'both',
    keywords: ['ps5 vs xbox', 'ps5 or xbox', 'console comparison', 'which console', 'playstation vs xbox'],
  },
  {
    id: 'guide-best-headsets',
    title: 'Best Gaming Headsets',
    description: 'Top headsets for PS5, Xbox, and PC at every price point.',
    href: '/guides/best-gaming-headsets',
    type: 'guide',
    platform: 'both',
    keywords: ['best gaming headsets', 'headset guide', 'ps5 headset', 'xbox headset', 'wireless headset'],
  },
  {
    id: 'guide-ps5-ssd',
    title: 'Best PS5 SSD Upgrades',
    description: 'Top NVMe SSDs to expand your PS5 storage.',
    href: '/guides/best-ps5-ssd-upgrades',
    type: 'guide',
    platform: 'playstation',
    keywords: ['ps5 ssd', 'ps5 storage upgrade', 'nvme ssd', 'best ssd ps5', 'wd black sn850x', 'seagate firecuda'],
  },
  {
    id: 'guide-ps5-accessories',
    title: 'Best PS5 Accessories',
    description: 'Must-have accessories to complete your PS5 setup.',
    href: '/guides/best-ps5-accessories',
    type: 'guide',
    platform: 'playstation',
    keywords: ['ps5 accessories', 'ps5 setup', 'dualsense charging', 'ps5 headset', 'ps5 must haves'],
  },

  // ── PAGES ────────────────────────────────────────────────────────────────────
  {
    id: 'page-guides',
    title: 'Gaming Buying Guides',
    description: 'Expert PlayStation and Xbox buying guides.',
    href: '/guides',
    type: 'page',
    platform: 'both',
    keywords: ['guides', 'buying guide', 'gaming guide', 'recommendations', 'best picks'],
  },
  {
    id: 'page-categories',
    title: 'All Categories',
    description: 'Browse all gaming categories on NevaFind.',
    href: '/category',
    type: 'page',
    platform: 'both',
    keywords: ['categories', 'browse', 'all products', 'shop'],
  },
  {
    id: 'page-contact',
    title: 'Contact NevaFind',
    description: 'Get in touch with the NevaFind team.',
    href: '/contact',
    type: 'page',
    platform: 'both',
    keywords: ['contact', 'get in touch', 'support', 'help', 'feedback'],
  },
];

/**
 * Search the index for a query string.
 * Returns up to `limit` results ranked by relevance.
 */
export function searchNevaFind(query: string, limit = 8): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q || q.length < 2) return [];

  const terms = q.split(/\s+/).filter(Boolean);

  const scored = searchIndex.map((item) => {
    const haystack = [
      item.title,
      item.description,
      ...item.keywords,
    ].join(' ').toLowerCase();

    let score = 0;

    for (const term of terms) {
      // Exact title match — highest weight
      if (item.title.toLowerCase().includes(term)) score += 10;
      // Keyword match
      if (item.keywords.some((k) => k.includes(term))) score += 6;
      // Description match
      if (item.description.toLowerCase().includes(term)) score += 3;
      // General haystack match
      if (haystack.includes(term)) score += 1;
    }

    // Boost products and categories slightly
    if (item.type === 'product') score += 2;
    if (item.type === 'category') score += 1;

    return { item, score };
  });

  return scored
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}
