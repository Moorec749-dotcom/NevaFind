import { Link } from "react-router";
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { ChevronRight, Gamepad2 } from 'lucide-react';
import { ContentListContext } from '@airo/content';
import { categories } from 'virtual:content';
const site = 'https://nevafind.com';
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 22
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: i * 0.07,
      ease: 'easeOut' as const
    }
  })
};

// Slug sets — used only for className toggling, not for filtering arrays
const playstationSlugs = new Set(['ps5-consoles', 'ps4']);
const xboxSlugs = new Set(['xbox-series']);
const sharedSlugs = new Set(['ps-games', 'xbox-games', 'ps-controllers', 'xbox-controllers', 'headsets', 'storage', 'accessories']);
export default function CategoriesPage() {
  return <main>
      <Helmet>
        <title>All Gaming Categories — NevaFind</title>
        <meta name="description" content="Browse all gaming categories on NevaFind — PS5, PS4, Xbox Series X|S, games, controllers, headsets, storage, and accessories. Find the best deals on Amazon and eBay." />
        <link rel="canonical" href={`${site}/category`} />
        <meta property="og:title" content="All Gaming Categories — NevaFind" />
        <meta property="og:description" content="Browse all gaming categories on NevaFind — PS5, PS4, Xbox, games, controllers, headsets, storage, and accessories." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site}/category`} />
        <meta property="og:image" content={`${site}/og-image.svg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="All Gaming Categories — NevaFind" />
        <meta name="twitter:description" content="Browse all gaming categories on NevaFind — PS5, PS4, Xbox, games, controllers, headsets, storage, and accessories." />
        <meta name="twitter:image" content={`${site}/og-image.svg`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': `${site}/category#webpage`,
          name: 'All Gaming Categories — NevaFind',
          url: `${site}/category`,
          description: 'Browse all gaming categories on NevaFind — PS5, PS4, Xbox Series X|S, games, controllers, headsets, storage, and accessories.',
          isPartOf: {
            '@id': `${site}/#website`
          },
          about: {
            '@id': `${site}/#organization`
          }
        })}</script>
      </Helmet>

      {/* ── HERO ── */}
      <section className="relative bg-background overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-3xl opacity-15" style={{
          background: 'radial-gradient(ellipse, hsl(var(--primary)/0.7), transparent 70%)'
        }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-3xl opacity-10" style={{
          background: 'radial-gradient(ellipse, hsl(var(--accent)/0.6), transparent 70%)'
        }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-foreground font-medium">All Categories</span>
          </nav>
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5,
          ease: 'easeOut' as const
        }} className="flex flex-col gap-4 max-w-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-background shrink-0" style={{
              background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.7))'
            }}>
                <Gamepad2 size={20} />
              </div>
              <span className="text-xs font-semibold text-primary" style={{
              fontFamily: 'var(--font-heading)',
              letterSpacing: '0.08em'
            }}>
                NEVAFIND GAMING
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight" style={{
            fontFamily: 'var(--font-heading)'
          }}>
              All Gaming{' '}
              <span style={{
              color: 'hsl(var(--primary))'
            }}>Categories</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Browse every gaming category — consoles, games, controllers, headsets, storage, and accessories. Every page links directly to Amazon and eBay deals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── PLAYSTATION ── */}
      <section className="bg-background py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{
          opacity: 0,
          x: -10
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.4
        }} className="text-lg font-bold text-foreground mb-5 flex items-center gap-2" style={{
          fontFamily: 'var(--font-heading)'
        }}>
            <span className="w-3 h-3 rounded-full bg-primary shrink-0" />
            PlayStation
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <ContentListContext field="categories">
              {categories.map((category, i) => <motion.div key={category.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{
              once: true
            }} className={playstationSlugs.has(category.slug) ? 'block' : 'hidden'}>
                  <Link to={`/category/${category.slug}`} className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 h-full">
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={400} height={225} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-primary text-background text-xs font-bold pointer-events-none">
                        Shop Now
                      </span>
                    </div>
                    <div className="flex flex-col gap-2 p-5 flex-1">
                      <h3 className="text-base font-bold text-foreground leading-snug" style={{
                    fontFamily: 'var(--font-heading)'
                  }}>
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                        {category.tagline}
                      </p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all duration-200 mt-1">
                        Browse <ChevronRight size={14} />
                      </span>
                    </div>
                  </Link>
                </motion.div>)}
            </ContentListContext>

            {/* PS5 Digital Edition dedicated guide card — not a category, always shown */}
            <motion.div custom={categories.length} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{
            once: true
          }}>
              <Link to="/products/ps5-digital-edition" className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 h-full">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img src="/airo-assets/images/gaming/ps5-console" alt="PS5 Digital Edition guide" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={400} height={225} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-primary text-background text-xs font-bold pointer-events-none">
                    Full Guide
                  </span>
                </div>
                <div className="flex flex-col gap-2 p-5 flex-1">
                  <h3 className="text-base font-bold text-foreground leading-snug" style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                    PS5 Digital Edition
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    Full specs, Digital vs Disc comparison, and direct Amazon &amp; eBay links.
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all duration-200 mt-1">
                    View guide <ChevronRight size={14} />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── XBOX ── */}
      {/* Ad slot — insert AdSense <ins> tag here when ready */}
      <div data-ad-slot="categories-between-ps-xbox" aria-hidden="true" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2" />

      <section className="bg-muted py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{
          opacity: 0,
          x: -10
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.4
        }} className="text-lg font-bold text-foreground mb-5 flex items-center gap-2" style={{
          fontFamily: 'var(--font-heading)'
        }}>
            <span className="w-3 h-3 rounded-full bg-accent shrink-0" />
            Xbox
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <ContentListContext field="categories">
              {categories.map((category, i) => <motion.div key={category.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{
              once: true
            }} className={xboxSlugs.has(category.slug) ? 'block' : 'hidden'}>
                  <Link to={`/category/${category.slug}`} className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5 transition-all duration-300 h-full">
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={400} height={225} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold pointer-events-none">
                        Shop Now
                      </span>
                    </div>
                    <div className="flex flex-col gap-2 p-5 flex-1">
                      <h3 className="text-base font-bold text-foreground leading-snug" style={{
                    fontFamily: 'var(--font-heading)'
                  }}>
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                        {category.tagline}
                      </p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent group-hover:gap-2 transition-all duration-200 mt-1">
                        Browse <ChevronRight size={14} />
                      </span>
                    </div>
                  </Link>
                </motion.div>)}
            </ContentListContext>
          </div>
        </div>
      </section>

      {/* ── GAMES, CONTROLLERS & ACCESSORIES ── */}
      {/* Ad slot — insert AdSense <ins> tag here when ready */}
      <div data-ad-slot="categories-between-xbox-shared" aria-hidden="true" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2" />

      <section className="bg-background py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{
          opacity: 0,
          x: -10
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.4
        }} className="text-lg font-bold text-foreground mb-5 flex items-center gap-2" style={{
          fontFamily: 'var(--font-heading)'
        }}>
            <span className="w-3 h-3 rounded-full bg-border shrink-0" />
            Games, Controllers &amp; Accessories
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <ContentListContext field="categories">
              {categories.map((category, i) => <motion.div key={category.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{
              once: true
            }} className={sharedSlugs.has(category.slug) ? 'block' : 'hidden'}>
                  <Link to={`/category/${category.slug}`} className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 h-full">
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={400} height={225} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-background text-xs font-bold pointer-events-none" style={{
                    background: category.platform === 'xbox' ? 'hsl(var(--accent))' : 'hsl(var(--primary))'
                  }}>
                        Shop Now
                      </span>
                    </div>
                    <div className="flex flex-col gap-2 p-5 flex-1">
                      <h3 className="text-base font-bold text-foreground leading-snug" style={{
                    fontFamily: 'var(--font-heading)'
                  }}>
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                        {category.tagline}
                      </p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all duration-200 mt-1" style={{
                    color: category.platform === 'xbox' ? 'hsl(var(--accent))' : 'hsl(var(--primary))'
                  }}>
                        Browse <ChevronRight size={14} />
                      </span>
                    </div>
                  </Link>
                </motion.div>)}
            </ContentListContext>
          </div>
        </div>
      </section>
    </main>;
}
