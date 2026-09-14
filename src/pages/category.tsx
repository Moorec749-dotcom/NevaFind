import { useParams, Link } from "react-router";
import React, { useEffect } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { ChevronRight, ArrowLeft, ShoppingCart, ExternalLink, Info, Tag } from 'lucide-react';
import { ContentListContext } from '@airo/content';
import { categories } from 'virtual:content';
import { trackAffiliateClick } from '@/lib/affiliate-tracking';
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 20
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
const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

// Platform badge styles — keyed by platform string, no content prop drilling
const PLATFORM_BADGE: Record<string, React.ReactNode> = {
  playstation: <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-background" style={{
    background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.7))'
  }}>
      PlayStation
    </span>,
  xbox: <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-background" style={{
    background: 'linear-gradient(135deg, hsl(var(--accent)), hsl(var(--accent)/0.7))'
  }}>
      Xbox
    </span>,
  both: <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-foreground border border-border">
      PlayStation &amp; Xbox
    </span>
};
export default function CategoryPage() {
  const {
    slug
  } = useParams<{
    slug: string;
  }>();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  }, [slug]);
  const site = 'https://nevafind.com';
  return <main>
      <ContentListContext field="categories">
        {categories.map(category => <div key={category.id} className={category.slug === slug ? 'block' : 'hidden'}>
            <Helmet>
              <title>Shop {category.name} — NevaFind Gaming</title>
              <meta name="description" content={category.description} />
              <link rel="canonical" href={`${site}/category/${category.slug}`} />
              <meta property="og:title" content={`Shop ${category.name} — NevaFind Gaming`} />
              <meta property="og:description" content={category.description} />
              <meta property="og:type" content="website" />
              <meta property="og:url" content={`${site}/category/${category.slug}`} />
              <meta property="og:image" content={`${site}/airo-assets/images/pages/og-image`} />
              <meta property="og:image:type" content="image/png" />
              <meta property="og:image:width" content="1200" />
              <meta property="og:image:height" content="630" />
              <meta property="og:site_name" content="NevaFind" />
              <meta name="twitter:card" content="summary_large_image" />
              <meta name="twitter:site" content="@NevaFind" />
              <meta name="twitter:title" content={`Shop ${category.name} — NevaFind Gaming`} />
              <meta name="twitter:description" content={category.description} />
              <meta name="twitter:image" content={`${site}/airo-assets/images/pages/og-image`} />
              <script type="application/ld+json">{JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'CollectionPage',
              '@id': `${site}/category/${category.slug}#webpage`,
              name: `Shop ${category.name} — NevaFind Gaming`,
              url: `${site}/category/${category.slug}`,
              description: category.description,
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
                <img src={category.image} alt="" className="w-full h-full object-cover opacity-15" loading="eager" fetchPriority="high" width={1440} height={400} />
                <div className="absolute inset-0" style={{
              background: 'linear-gradient(135deg, hsl(var(--background)/0.97) 40%, hsl(var(--background)/0.85))'
            }} />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20" style={{
              background: 'radial-gradient(ellipse, hsl(var(--primary)/0.6), transparent 70%)'
            }} />
              </div>

              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
                  <ArrowLeft size={14} /> Back to home
                </Link>
                <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              ease: 'easeOut' as const
            }} className="flex flex-col gap-3">
                  <div>
                    {PLATFORM_BADGE[category.platform] ?? PLATFORM_BADGE['both']}
                  </div>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground" style={{
                fontFamily: 'var(--font-heading)'
              }}>
                    {category.name}
                  </h1>
                  <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                    {category.tagline}
                  </p>
                </motion.div>
              </div>
            </section>

            {/* ── BREADCRUMB + DESCRIPTION ── */}
            <section className="bg-muted border-b border-border">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
                  <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
                  <ChevronRight size={12} />
                  <span className="text-foreground font-medium">{category.name}</span>
                </nav>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                  {category.description}
                </p>
              </div>
            </section>

            {/* ── SHOP DEALS HUB ── */}
            <section className="bg-background py-12 lg:py-16">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{
              once: true
            }} className="flex flex-col gap-8">
                  {/* Section heading */}
                  <motion.div variants={fadeUp} custom={0} className="flex flex-col gap-2">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground" style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                      Browse <span>{category.name}</span> Deals
                    </h2>
                    <p className="text-muted-foreground text-sm leading-relaxed max-w-xl">
                      Click through to browse current listings and live prices on Amazon and eBay — updated in real time at the retailer.
                    </p>
                  </motion.div>

                  {/* Retailer cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    {/* Amazon card */}
                    <motion.div variants={fadeUp} custom={1}>
                      <div className="flex flex-col gap-5 p-6 rounded-2xl border bg-card h-full" style={{
                    borderColor: 'hsl(var(--primary)/0.35)',
                    boxShadow: '0 0 30px hsl(var(--primary)/0.06)'
                  }}>
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-background font-black text-xl shrink-0" style={{
                        background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.7))'
                      }}>
                            A
                          </div>
                          <div>
                            <p className="font-bold text-foreground" style={{
                          fontFamily: 'var(--font-heading)'
                        }}>Amazon</p>
                            <p className="text-xs text-muted-foreground">Fast shipping · Easy returns</p>
                          </div>
                        </div>

                        <ul className="flex flex-col gap-2">
                          {category.amazonBullets.map(bullet => <li key={bullet} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Tag size={11} className="text-primary shrink-0" />
                              <span>{bullet}</span>
                            </li>)}
                        </ul>

                        <a href={category.amazonHref} target="_blank" rel="noopener noreferrer" onClick={() => trackAffiliateClick('amazon', category.slug, category.amazonHref)} className="mt-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-background transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/20" style={{
                      background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.75))'
                    }}>
                          <ShoppingCart size={15} />
                          Shop {category.name} on Amazon
                        </a>
                      </div>
                    </motion.div>

                    {/* eBay card */}
                    <motion.div variants={fadeUp} custom={2}>
                      <div className="flex flex-col gap-5 p-6 rounded-2xl border border-border bg-card h-full">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl border border-border shrink-0" style={{
                        background: 'hsl(var(--muted))',
                        color: 'hsl(var(--foreground))'
                      }}>
                            e
                          </div>
                          <div>
                            <p className="font-bold text-foreground" style={{
                          fontFamily: 'var(--font-heading)'
                        }}>eBay</p>
                            <p className="text-xs text-muted-foreground">New, used &amp; bundle listings</p>
                          </div>
                        </div>

                        <ul className="flex flex-col gap-2">
                          {category.ebayBullets.map(bullet => <li key={bullet} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Tag size={11} className="text-muted-foreground shrink-0" />
                              <span>{bullet}</span>
                            </li>)}
                        </ul>

                        <a href={category.ebayHref} target="_blank" rel="noopener noreferrer" onClick={() => trackAffiliateClick('ebay', category.slug, category.ebayHref)} className="mt-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-foreground border border-border hover:border-accent hover:text-accent transition-all duration-200 hover:scale-[1.02]">
                          <ExternalLink size={15} />
                          Shop {category.name} on eBay
                        </a>
                      </div>
                    </motion.div>
                  </div>

                  {/* Affiliate disclosure */}
                  <motion.p variants={fadeUp} custom={3} className="text-[11px] text-muted-foreground flex items-start gap-1.5">
                    <Info size={11} className="mt-0.5 shrink-0" />
                    Affiliate links — NevaFind may earn a commission if you purchase through these links, at no extra cost to you. Prices are set by the retailer and change frequently — always check the retailer for the current price.
                  </motion.p>
                </motion.div>
              </div>
            </section>

            {/* ── OTHER CATEGORIES ── */}
            {/* Ad slot — insert AdSense <ins> tag here when ready */}
            <div data-ad-slot="category-bottom" aria-hidden="true" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2" />

            <section className="bg-muted py-12 border-t border-border">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-lg font-bold text-foreground mb-5" style={{
              fontFamily: 'var(--font-heading)'
            }}>
                  Explore Other Categories
                </h2>
                <div className="flex flex-wrap gap-3">
                  {categories.map(c => <Link key={c.id} to={`/category/${c.slug}`} className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors duration-200${c.slug === category.slug ? ' hidden' : ' border-border bg-background text-foreground hover:border-primary hover:text-primary'}`}>
                      {c.name}
                    </Link>)}
                </div>
              </div>
            </section>

          </div>)}
      </ContentListContext>
    </main>;
}
