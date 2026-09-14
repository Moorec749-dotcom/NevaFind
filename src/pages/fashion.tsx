import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { ChevronRight, ArrowUpRight, Star, BookOpen, TrendingUp, Tag } from 'lucide-react';
import { ContentListContext } from '@airo/content';
import { fashion } from 'virtual:content';

/* ─── animation helpers ─────────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07, ease: 'easeOut' as const },
  }),
};

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const brandBadgeStyles: Record<string, string> = {
  Luxury: 'bg-primary text-primary-foreground',
  'Affordable Luxury': 'bg-accent/10 text-accent border border-accent/30',
  Sustainable: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'Black-Owned': 'bg-purple-50 text-purple-700 border border-purple-200',
};

const site = 'https://nevafind.com';

export default function FashionPage() {
  return (
    <>
      <Helmet>
        <title>Women's Fashion Reviews — Handbags, Shoes, Dresses, Jewelry & More | NevaFind</title>
        <meta
          name="description"
          content="Honest reviews of women's fashion — handbags, shoes, dresses, jewelry, watches, and accessories. Luxury, affordable, and Black-owned brands reviewed by our editors."
        />
        <link rel="canonical" href={`${site}/fashion`} />
        <meta property="og:title" content="Women's Fashion Reviews — NevaFind" />
        <meta property="og:description" content="Honest reviews of handbags, shoes, dresses, jewelry, watches, and accessories. Luxury to affordable, including Black-owned brands." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site}/fashion`} />
        <meta property="og:image" content={`${site}/og-image.svg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Women's Fashion Reviews — NevaFind" />
        <meta name="twitter:description" content="Honest reviews of handbags, shoes, dresses, jewelry, watches, and accessories. Luxury to affordable, including Black-owned brands." />
        <meta name="twitter:image" content={`${site}/og-image.svg`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': `${site}/fashion#webpage`,
          name: "Women's Fashion Reviews",
          url: `${site}/fashion`,
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#organization` },
        })}</script>
      </Helmet>

      <main>

        {/* ── 1. HERO ── */}
        <section className="relative bg-primary overflow-hidden min-h-[520px] flex items-center">
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={fashion.hero.image}
              alt=""
              className="w-full h-full object-cover opacity-25"
              loading="eager"
              fetchPriority="high"
              width={1440}
              height={520}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={0}
              className="text-xs font-semibold uppercase tracking-widest text-accent mb-4"
            >
              {fashion.hero.eyebrow}
            </motion.p>
            <motion.h1
              variants={fadeUp} initial="hidden" animate="visible" custom={1}
              className="text-primary-foreground leading-tight mb-5 max-w-2xl"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
            >
              {fashion.hero.headline}
            </motion.h1>
            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={2}
              className="text-primary-foreground/70 text-lg leading-relaxed max-w-xl mb-8"
            >
              {fashion.hero.subheadline}
            </motion.p>
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={3}
              className="flex flex-wrap gap-3"
            >
              <ContentListContext field="categories">
                {fashion.categories.map((cat) => (
                  <a
                    key={cat.id}
                    href={cat.href}
                    className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-primary-foreground text-sm font-medium hover:bg-accent hover:border-accent transition-colors duration-200"
                  >
                    {cat.name}
                  </a>
                ))}
              </ContentListContext>
            </motion.div>
          </div>
        </section>

        {/* ── 2. STATS BAR ── */}
        <section className="bg-accent py-8 px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <ContentListContext field="stats">
              {fashion.stats.map((stat, i) => (
                <motion.div
                  key={stat.id}
                  variants={fadeUp} initial="hidden" whileInView="visible"
                  viewport={{ once: true }} custom={i}
                >
                  <p className="text-white text-2xl font-bold leading-none mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                    {stat.value}
                  </p>
                  <p className="text-white/80 text-xs">{stat.label}</p>
                </motion.div>
              ))}
            </ContentListContext>
          </div>
        </section>

        {/* ── 3. FEATURED COLLECTIONS ── */}
        <section className="bg-background py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
              <h2 className="text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
                Featured Collections
              </h2>
              <p className="text-muted-foreground">Three ways to shop — by taste, budget, and values.</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ContentListContext field="collections">
                {fashion.collections.map((col, i) => (
                  <motion.a
                    key={col.id}
                    href={col.href}
                    variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
                    className="group relative rounded-2xl overflow-hidden aspect-[4/5] flex flex-col justify-end cursor-pointer"
                  >
                    <img src={col.image} alt={col.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" width={480} height={600} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />
                    <div className="relative p-6 flex flex-col gap-2">
                      <span className="text-xs font-semibold uppercase tracking-widest text-accent">{col.tag}</span>
                      <h3 className="text-white text-xl font-bold leading-snug" style={{ fontFamily: 'var(--font-heading)' }}>{col.title}</h3>
                      <p className="text-white/70 text-sm leading-relaxed">{col.description}</p>
                      <span className="flex items-center gap-1 text-accent text-sm font-semibold mt-1 group-hover:gap-2 transition-all duration-200">Explore <ChevronRight size={14} /></span>
                    </div>
                  </motion.a>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── 4. EDITOR'S TOP PICKS ── */}
        <section id="featured" className="bg-background py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
              <h2 className="text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>Editor's Top Picks</h2>
              <p className="text-muted-foreground">The pieces our fashion editors keep coming back to — tested, worn, and genuinely recommended.</p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <ContentListContext field="featuredProducts">
                {fashion.featuredProducts.map((product, i) => (
                  <motion.div key={product.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}>
                    <a href={product.href} className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full">
                      <div className="relative aspect-square overflow-hidden bg-muted">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={400} height={400} />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-accent text-white text-xs font-semibold pointer-events-none">{product.verdict}</span>
                      </div>
                      <div className="flex flex-col gap-3 p-5 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                            <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{product.name}</h3>
                          </div>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${brandBadgeStyles[product.brandType] ?? 'bg-muted text-muted-foreground'}`}>{product.brandType}</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{product.description}</p>
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
                          <div className="flex flex-col gap-1">
                            <span className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((n) => (
                                <Star key={n} size={11} fill={n <= Math.round(product.rating) ? 'currentColor' : 'none'} className={n <= Math.round(product.rating) ? 'text-accent' : 'text-border'} />
                              ))}
                              <span className="text-xs font-semibold text-foreground ml-1">{product.rating}</span>
                            </span>
                            <span className="text-xs text-muted-foreground">{product.reviewCount.toLocaleString()} reviews</span>
                          </div>
                          <span className="text-lg font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{product.price}</span>
                        </div>
                        <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200">Read Full Review <ChevronRight size={14} /></span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── 6. TRENDING FASHION FINDS ── */}
        <section className="bg-muted py-16 px-4 border-t border-border">
          <div className="max-w-7xl mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
              <h2 className="text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>Trending Fashion Finds</h2>
              <p className="text-muted-foreground">What our editors are reading, testing, and talking about right now.</p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <ContentListContext field="trending">
                {fashion.trending.map((item, i) => (
                  <motion.a key={item.id} href={item.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={400} height={300} />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-accent text-white text-xs font-semibold pointer-events-none">{item.tag}</span>
                    </div>
                    <div className="p-5 flex flex-col gap-2 flex-1">
                      <h3 className="font-bold text-foreground text-base leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1">{item.description}</p>
                      <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-2">Read more <ChevronRight size={14} /></span>
                    </div>
                  </motion.a>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            CATEGORY DEEP-DIVE SECTIONS — each fully inlined
        ══════════════════════════════════════════════════════════════ */}

        {/* ── 7. BEST HANDBAGS ── */}
        <section id="handbags" className="bg-background py-16 px-4 border-t border-border">
          <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>{fashion.handbags.sectionTitle}</h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">{fashion.handbags.sectionSubtitle}</p>
            </motion.div>
            {/* Guide + callout banners */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <motion.a href={fashion.handbags.buyingGuide.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} className="group flex gap-5 items-start bg-card border border-border rounded-2xl p-6 hover:border-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center"><BookOpen size={18} className="text-accent" /></span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-accent uppercase tracking-widest">Buying Guide</span>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{fashion.handbags.buyingGuide.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{fashion.handbags.buyingGuide.description}</p>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-1">{fashion.handbags.buyingGuide.cta} <ChevronRight size={14} /></span>
                </div>
              </motion.a>
              <motion.a href={fashion.handbags.seasonalCallout.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="group flex gap-5 items-start bg-primary/5 border border-primary/10 rounded-2xl p-6 hover:border-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><TrendingUp size={18} className="text-primary" /></span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-primary/70 uppercase tracking-widest">{fashion.handbags.seasonalCallout.label}</span>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{fashion.handbags.seasonalCallout.headline}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{fashion.handbags.seasonalCallout.body}</p>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-1">Read more <ChevronRight size={14} /></span>
                </div>
              </motion.a>
            </div>
            {/* Budget tiers */}
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-wrap gap-3 items-center">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Tag size={13} /> Shop by budget:</span>
              <ContentListContext field="handbags.budgetTiers">
                {fashion.handbags.budgetTiers.map((tier) => (
                  <a key={tier.id} href={tier.href} title={tier.description} className="px-4 py-1.5 rounded-full border border-border bg-card text-sm font-semibold text-foreground hover:border-accent hover:text-accent transition-colors duration-200">{tier.label}</a>
                ))}
              </ContentListContext>
            </motion.div>
            {/* Product grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <ContentListContext field="handbags.products">
                {fashion.handbags.products.map((product, i) => (
                  <motion.div key={product.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}>
                    <a href={product.href} className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full">
                      <div className="relative aspect-square overflow-hidden bg-muted">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={320} height={320} />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-accent text-white text-[10px] font-semibold pointer-events-none leading-tight">{product.verdict}</span>
                      </div>
                      <div className="flex flex-col gap-2.5 p-4 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs text-muted-foreground truncate">{product.brand}</span>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${brandBadgeStyles[product.brandType] ?? 'bg-muted text-muted-foreground'}`}>{product.brandType}</span>
                        </div>
                        <h3 className="text-sm font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{product.name}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1">{product.description}</p>
                        <p className="text-xs text-foreground/60 leading-relaxed border-t border-border pt-2"><span className="font-semibold text-accent">✓ </span>{product.pros}</p>
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
                          <div className="flex flex-col gap-0.5">
                            <span className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((n) => (<Star key={n} size={10} fill={n <= Math.round(product.rating) ? 'currentColor' : 'none'} className={n <= Math.round(product.rating) ? 'text-accent' : 'text-border'} />))}
                              <span className="text-xs font-semibold text-foreground ml-1">{product.rating}</span>
                            </span>
                            <span className="text-[10px] text-muted-foreground">{product.reviewCount.toLocaleString()} reviews</span>
                          </div>
                          <span className="text-base font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{product.price}</span>
                        </div>
                        <span className="text-xs font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200">Read Review <ChevronRight size={12} /></span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── 8. BEST SHOES ── */}
        <section id="shoes" className="bg-muted py-16 px-4 border-t border-border">
          <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>{fashion.shoes.sectionTitle}</h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">{fashion.shoes.sectionSubtitle}</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <motion.a href={fashion.shoes.buyingGuide.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} className="group flex gap-5 items-start bg-card border border-border rounded-2xl p-6 hover:border-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center"><BookOpen size={18} className="text-accent" /></span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-accent uppercase tracking-widest">Buying Guide</span>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{fashion.shoes.buyingGuide.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{fashion.shoes.buyingGuide.description}</p>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-1">{fashion.shoes.buyingGuide.cta} <ChevronRight size={14} /></span>
                </div>
              </motion.a>
              <motion.a href={fashion.shoes.seasonalCallout.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="group flex gap-5 items-start bg-primary/5 border border-primary/10 rounded-2xl p-6 hover:border-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><TrendingUp size={18} className="text-primary" /></span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-primary/70 uppercase tracking-widest">{fashion.shoes.seasonalCallout.label}</span>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{fashion.shoes.seasonalCallout.headline}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{fashion.shoes.seasonalCallout.body}</p>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-1">Read more <ChevronRight size={14} /></span>
                </div>
              </motion.a>
            </div>
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-wrap gap-3 items-center">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Tag size={13} /> Shop by budget:</span>
              <ContentListContext field="shoes.budgetTiers">
                {fashion.shoes.budgetTiers.map((tier) => (
                  <a key={tier.id} href={tier.href} title={tier.description} className="px-4 py-1.5 rounded-full border border-border bg-card text-sm font-semibold text-foreground hover:border-accent hover:text-accent transition-colors duration-200">{tier.label}</a>
                ))}
              </ContentListContext>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <ContentListContext field="shoes.products">
                {fashion.shoes.products.map((product, i) => (
                  <motion.div key={product.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}>
                    <a href={product.href} className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full">
                      <div className="relative aspect-square overflow-hidden bg-muted">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={320} height={320} />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-accent text-white text-[10px] font-semibold pointer-events-none leading-tight">{product.verdict}</span>
                      </div>
                      <div className="flex flex-col gap-2.5 p-4 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs text-muted-foreground truncate">{product.brand}</span>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${brandBadgeStyles[product.brandType] ?? 'bg-muted text-muted-foreground'}`}>{product.brandType}</span>
                        </div>
                        <h3 className="text-sm font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{product.name}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1">{product.description}</p>
                        <p className="text-xs text-foreground/60 leading-relaxed border-t border-border pt-2"><span className="font-semibold text-accent">✓ </span>{product.pros}</p>
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
                          <div className="flex flex-col gap-0.5">
                            <span className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((n) => (<Star key={n} size={10} fill={n <= Math.round(product.rating) ? 'currentColor' : 'none'} className={n <= Math.round(product.rating) ? 'text-accent' : 'text-border'} />))}
                              <span className="text-xs font-semibold text-foreground ml-1">{product.rating}</span>
                            </span>
                            <span className="text-[10px] text-muted-foreground">{product.reviewCount.toLocaleString()} reviews</span>
                          </div>
                          <span className="text-base font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{product.price}</span>
                        </div>
                        <span className="text-xs font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200">Read Review <ChevronRight size={12} /></span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── 9. BEST DRESSES ── */}
        <section id="dresses" className="bg-background py-16 px-4 border-t border-border">
          <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>{fashion.dresses.sectionTitle}</h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">{fashion.dresses.sectionSubtitle}</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <motion.a href={fashion.dresses.buyingGuide.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} className="group flex gap-5 items-start bg-card border border-border rounded-2xl p-6 hover:border-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center"><BookOpen size={18} className="text-accent" /></span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-accent uppercase tracking-widest">Buying Guide</span>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{fashion.dresses.buyingGuide.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{fashion.dresses.buyingGuide.description}</p>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-1">{fashion.dresses.buyingGuide.cta} <ChevronRight size={14} /></span>
                </div>
              </motion.a>
              <motion.a href={fashion.dresses.seasonalCallout.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="group flex gap-5 items-start bg-primary/5 border border-primary/10 rounded-2xl p-6 hover:border-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><TrendingUp size={18} className="text-primary" /></span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-primary/70 uppercase tracking-widest">{fashion.dresses.seasonalCallout.label}</span>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{fashion.dresses.seasonalCallout.headline}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{fashion.dresses.seasonalCallout.body}</p>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-1">Read more <ChevronRight size={14} /></span>
                </div>
              </motion.a>
            </div>
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-wrap gap-3 items-center">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Tag size={13} /> Shop by budget:</span>
              <ContentListContext field="dresses.budgetTiers">
                {fashion.dresses.budgetTiers.map((tier) => (
                  <a key={tier.id} href={tier.href} title={tier.description} className="px-4 py-1.5 rounded-full border border-border bg-card text-sm font-semibold text-foreground hover:border-accent hover:text-accent transition-colors duration-200">{tier.label}</a>
                ))}
              </ContentListContext>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <ContentListContext field="dresses.products">
                {fashion.dresses.products.map((product, i) => (
                  <motion.div key={product.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}>
                    <a href={product.href} className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full">
                      <div className="relative aspect-square overflow-hidden bg-muted">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={320} height={320} />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-accent text-white text-[10px] font-semibold pointer-events-none leading-tight">{product.verdict}</span>
                      </div>
                      <div className="flex flex-col gap-2.5 p-4 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs text-muted-foreground truncate">{product.brand}</span>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${brandBadgeStyles[product.brandType] ?? 'bg-muted text-muted-foreground'}`}>{product.brandType}</span>
                        </div>
                        <h3 className="text-sm font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{product.name}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1">{product.description}</p>
                        <p className="text-xs text-foreground/60 leading-relaxed border-t border-border pt-2"><span className="font-semibold text-accent">✓ </span>{product.pros}</p>
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
                          <div className="flex flex-col gap-0.5">
                            <span className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((n) => (<Star key={n} size={10} fill={n <= Math.round(product.rating) ? 'currentColor' : 'none'} className={n <= Math.round(product.rating) ? 'text-accent' : 'text-border'} />))}
                              <span className="text-xs font-semibold text-foreground ml-1">{product.rating}</span>
                            </span>
                            <span className="text-[10px] text-muted-foreground">{product.reviewCount.toLocaleString()} reviews</span>
                          </div>
                          <span className="text-base font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{product.price}</span>
                        </div>
                        <span className="text-xs font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200">Read Review <ChevronRight size={12} /></span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── 10. BEST JEWELRY ── */}
        <section id="jewelry" className="bg-muted py-16 px-4 border-t border-border">
          <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>{fashion.jewelry.sectionTitle}</h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">{fashion.jewelry.sectionSubtitle}</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <motion.a href={fashion.jewelry.buyingGuide.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} className="group flex gap-5 items-start bg-card border border-border rounded-2xl p-6 hover:border-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center"><BookOpen size={18} className="text-accent" /></span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-accent uppercase tracking-widest">Buying Guide</span>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{fashion.jewelry.buyingGuide.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{fashion.jewelry.buyingGuide.description}</p>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-1">{fashion.jewelry.buyingGuide.cta} <ChevronRight size={14} /></span>
                </div>
              </motion.a>
              <motion.a href={fashion.jewelry.seasonalCallout.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="group flex gap-5 items-start bg-primary/5 border border-primary/10 rounded-2xl p-6 hover:border-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><TrendingUp size={18} className="text-primary" /></span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-primary/70 uppercase tracking-widest">{fashion.jewelry.seasonalCallout.label}</span>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{fashion.jewelry.seasonalCallout.headline}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{fashion.jewelry.seasonalCallout.body}</p>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-1">Read more <ChevronRight size={14} /></span>
                </div>
              </motion.a>
            </div>
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-wrap gap-3 items-center">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Tag size={13} /> Shop by budget:</span>
              <ContentListContext field="jewelry.budgetTiers">
                {fashion.jewelry.budgetTiers.map((tier) => (
                  <a key={tier.id} href={tier.href} title={tier.description} className="px-4 py-1.5 rounded-full border border-border bg-card text-sm font-semibold text-foreground hover:border-accent hover:text-accent transition-colors duration-200">{tier.label}</a>
                ))}
              </ContentListContext>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <ContentListContext field="jewelry.products">
                {fashion.jewelry.products.map((product, i) => (
                  <motion.div key={product.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}>
                    <a href={product.href} className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full">
                      <div className="relative aspect-square overflow-hidden bg-muted">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={320} height={320} />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-accent text-white text-[10px] font-semibold pointer-events-none leading-tight">{product.verdict}</span>
                      </div>
                      <div className="flex flex-col gap-2.5 p-4 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs text-muted-foreground truncate">{product.brand}</span>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${brandBadgeStyles[product.brandType] ?? 'bg-muted text-muted-foreground'}`}>{product.brandType}</span>
                        </div>
                        <h3 className="text-sm font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{product.name}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1">{product.description}</p>
                        <p className="text-xs text-foreground/60 leading-relaxed border-t border-border pt-2"><span className="font-semibold text-accent">✓ </span>{product.pros}</p>
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
                          <div className="flex flex-col gap-0.5">
                            <span className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((n) => (<Star key={n} size={10} fill={n <= Math.round(product.rating) ? 'currentColor' : 'none'} className={n <= Math.round(product.rating) ? 'text-accent' : 'text-border'} />))}
                              <span className="text-xs font-semibold text-foreground ml-1">{product.rating}</span>
                            </span>
                            <span className="text-[10px] text-muted-foreground">{product.reviewCount.toLocaleString()} reviews</span>
                          </div>
                          <span className="text-base font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{product.price}</span>
                        </div>
                        <span className="text-xs font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200">Read Review <ChevronRight size={12} /></span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── 11. BEST WATCHES ── */}
        <section id="watches" className="bg-background py-16 px-4 border-t border-border">
          <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>{fashion.watches.sectionTitle}</h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">{fashion.watches.sectionSubtitle}</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <motion.a href={fashion.watches.buyingGuide.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} className="group flex gap-5 items-start bg-card border border-border rounded-2xl p-6 hover:border-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center"><BookOpen size={18} className="text-accent" /></span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-accent uppercase tracking-widest">Buying Guide</span>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{fashion.watches.buyingGuide.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{fashion.watches.buyingGuide.description}</p>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-1">{fashion.watches.buyingGuide.cta} <ChevronRight size={14} /></span>
                </div>
              </motion.a>
              <motion.a href={fashion.watches.seasonalCallout.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="group flex gap-5 items-start bg-primary/5 border border-primary/10 rounded-2xl p-6 hover:border-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><TrendingUp size={18} className="text-primary" /></span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-primary/70 uppercase tracking-widest">{fashion.watches.seasonalCallout.label}</span>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{fashion.watches.seasonalCallout.headline}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{fashion.watches.seasonalCallout.body}</p>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-1">Read more <ChevronRight size={14} /></span>
                </div>
              </motion.a>
            </div>
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-wrap gap-3 items-center">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Tag size={13} /> Shop by budget:</span>
              <ContentListContext field="watches.budgetTiers">
                {fashion.watches.budgetTiers.map((tier) => (
                  <a key={tier.id} href={tier.href} title={tier.description} className="px-4 py-1.5 rounded-full border border-border bg-card text-sm font-semibold text-foreground hover:border-accent hover:text-accent transition-colors duration-200">{tier.label}</a>
                ))}
              </ContentListContext>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <ContentListContext field="watches.products">
                {fashion.watches.products.map((product, i) => (
                  <motion.div key={product.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}>
                    <a href={product.href} className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full">
                      <div className="relative aspect-square overflow-hidden bg-muted">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={320} height={320} />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-accent text-white text-[10px] font-semibold pointer-events-none leading-tight">{product.verdict}</span>
                      </div>
                      <div className="flex flex-col gap-2.5 p-4 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs text-muted-foreground truncate">{product.brand}</span>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${brandBadgeStyles[product.brandType] ?? 'bg-muted text-muted-foreground'}`}>{product.brandType}</span>
                        </div>
                        <h3 className="text-sm font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{product.name}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1">{product.description}</p>
                        <p className="text-xs text-foreground/60 leading-relaxed border-t border-border pt-2"><span className="font-semibold text-accent">✓ </span>{product.pros}</p>
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
                          <div className="flex flex-col gap-0.5">
                            <span className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((n) => (<Star key={n} size={10} fill={n <= Math.round(product.rating) ? 'currentColor' : 'none'} className={n <= Math.round(product.rating) ? 'text-accent' : 'text-border'} />))}
                              <span className="text-xs font-semibold text-foreground ml-1">{product.rating}</span>
                            </span>
                            <span className="text-[10px] text-muted-foreground">{product.reviewCount.toLocaleString()} reviews</span>
                          </div>
                          <span className="text-base font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{product.price}</span>
                        </div>
                        <span className="text-xs font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200">Read Review <ChevronRight size={12} /></span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── 12. BEST ACCESSORIES ── */}
        <section id="accessories" className="bg-muted py-16 px-4 border-t border-border">
          <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>{fashion.accessories.sectionTitle}</h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">{fashion.accessories.sectionSubtitle}</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <motion.a href={fashion.accessories.buyingGuide.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} className="group flex gap-5 items-start bg-card border border-border rounded-2xl p-6 hover:border-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center"><BookOpen size={18} className="text-accent" /></span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-accent uppercase tracking-widest">Buying Guide</span>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{fashion.accessories.buyingGuide.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{fashion.accessories.buyingGuide.description}</p>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-1">{fashion.accessories.buyingGuide.cta} <ChevronRight size={14} /></span>
                </div>
              </motion.a>
              <motion.a href={fashion.accessories.seasonalCallout.href} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="group flex gap-5 items-start bg-primary/5 border border-primary/10 rounded-2xl p-6 hover:border-accent hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><TrendingUp size={18} className="text-primary" /></span>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="text-xs font-semibold text-primary/70 uppercase tracking-widest">{fashion.accessories.seasonalCallout.label}</span>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{fashion.accessories.seasonalCallout.headline}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{fashion.accessories.seasonalCallout.body}</p>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200 mt-1">Read more <ChevronRight size={14} /></span>
                </div>
              </motion.a>
            </div>
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-wrap gap-3 items-center">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Tag size={13} /> Shop by budget:</span>
              <ContentListContext field="accessories.budgetTiers">
                {fashion.accessories.budgetTiers.map((tier) => (
                  <a key={tier.id} href={tier.href} title={tier.description} className="px-4 py-1.5 rounded-full border border-border bg-card text-sm font-semibold text-foreground hover:border-accent hover:text-accent transition-colors duration-200">{tier.label}</a>
                ))}
              </ContentListContext>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <ContentListContext field="accessories.products">
                {fashion.accessories.products.map((product, i) => (
                  <motion.div key={product.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}>
                    <a href={product.href} className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full">
                      <div className="relative aspect-square overflow-hidden bg-muted">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={320} height={320} />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-accent text-white text-[10px] font-semibold pointer-events-none leading-tight">{product.verdict}</span>
                      </div>
                      <div className="flex flex-col gap-2.5 p-4 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs text-muted-foreground truncate">{product.brand}</span>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${brandBadgeStyles[product.brandType] ?? 'bg-muted text-muted-foreground'}`}>{product.brandType}</span>
                        </div>
                        <h3 className="text-sm font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{product.name}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1">{product.description}</p>
                        <p className="text-xs text-foreground/60 leading-relaxed border-t border-border pt-2"><span className="font-semibold text-accent">✓ </span>{product.pros}</p>
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
                          <div className="flex flex-col gap-0.5">
                            <span className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((n) => (<Star key={n} size={10} fill={n <= Math.round(product.rating) ? 'currentColor' : 'none'} className={n <= Math.round(product.rating) ? 'text-accent' : 'text-border'} />))}
                              <span className="text-xs font-semibold text-foreground ml-1">{product.rating}</span>
                            </span>
                            <span className="text-[10px] text-muted-foreground">{product.reviewCount.toLocaleString()} reviews</span>
                          </div>
                          <span className="text-base font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{product.price}</span>
                        </div>
                        <span className="text-xs font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200">Read Review <ChevronRight size={12} /></span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── 13. AFFORDABLE PICKS ── */}
        <section id="affordable" className="bg-background py-16 px-4 border-t border-border">
          <div className="max-w-7xl mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex items-end justify-between mb-10 flex-wrap gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-2">Budget-Friendly</p>
                <h2 className="text-foreground" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>Chic Under $200</h2>
              </div>
              <p className="text-muted-foreground max-w-sm text-sm">Great style doesn't require a great budget. These are our editors' favorite affordable finds.</p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <ContentListContext field="affordablePicks">
                {fashion.affordablePicks.map((product, i) => (
                  <motion.div key={product.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}>
                    <a href={product.href} className="group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full">
                      <div className="relative aspect-square overflow-hidden bg-muted">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={400} height={400} />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-accent text-white text-xs font-semibold pointer-events-none">{product.verdict}</span>
                      </div>
                      <div className="flex flex-col gap-3 p-5 flex-1">
                        <p className="text-xs text-muted-foreground">{product.brand} · {product.category}</p>
                        <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{product.name}</h3>
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
                          <div className="flex flex-col gap-1">
                            <span className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((n) => (<Star key={n} size={11} fill={n <= Math.round(product.rating) ? 'currentColor' : 'none'} className={n <= Math.round(product.rating) ? 'text-accent' : 'text-border'} />))}
                              <span className="text-xs font-semibold text-foreground ml-1">{product.rating}</span>
                            </span>
                            <span className="text-xs text-muted-foreground">{product.reviewCount.toLocaleString()} reviews</span>
                          </div>
                          <span className="text-lg font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{product.price}</span>
                        </div>
                        <span className="text-sm font-semibold text-accent flex items-center gap-1 group-hover:gap-2 transition-all duration-200">Read Review <ChevronRight size={14} /></span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── 14. BLACK-OWNED BRANDS ── */}
        <section id="black-owned" className="bg-primary py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">Brand Spotlight</p>
              <h2 className="text-primary-foreground mb-3" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>Black-Owned Fashion Brands We Love</h2>
              <p className="text-primary-foreground/70 max-w-2xl leading-relaxed">Independent designers and founders building some of the most exciting fashion labels right now. Shop direct, support independent, dress brilliantly.</p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <ContentListContext field="blackOwnedBrands">
                {fashion.blackOwnedBrands.map((brand, i) => (
                  <motion.a key={brand.id} href={brand.href} target="_blank" rel="noopener noreferrer" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} className="group bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-3 hover:bg-white/10 hover:border-accent/50 transition-all duration-200">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-primary-foreground font-bold text-lg leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{brand.name}</h3>
                        <p className="text-accent text-xs font-medium mt-0.5">Founded by {brand.founder}</p>
                      </div>
                      <ArrowUpRight size={16} className="text-primary-foreground/40 group-hover:text-accent transition-colors shrink-0 mt-1" />
                    </div>
                    <p className="text-primary-foreground/60 text-sm leading-relaxed">{brand.description}</p>
                    <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/10">
                      <span className="text-primary-foreground/50 text-xs">{brand.specialty}</span>
                      <span className="text-primary-foreground/70 text-xs font-medium">{brand.priceRange}</span>
                    </div>
                  </motion.a>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── 15. EDITORIAL PROMISE ── */}
        <section className="bg-muted py-14 px-4 border-t border-border">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">Our Promise</p>
              <h2 className="text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}>Fashion reviews you can actually trust</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">Every product on this page was purchased at retail price, worn by our editors, and scored without brand influence. We don't accept gifted items, sponsored placements, or affiliate pressure. Our only loyalty is to the people reading our work.</p>
              <a href="/about" className="inline-flex items-center gap-2 text-accent font-semibold text-sm hover:gap-3 transition-all duration-200">
                Read our editorial standards <ChevronRight size={14} />
              </a>
            </motion.div>
          </div>
        </section>

      </main>
    </>
  );
}
