import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Link } from "react-router";
import { ContentListContext } from '@airo/content';
import { ps_games } from 'virtual:content';
import { ArrowLeft, ShoppingCart, ExternalLink, Tag, Info, ChevronRight, Gamepad2, Zap } from 'lucide-react';
import { trackAffiliateClick } from '@/lib/affiliate-tracking';
const site = 'https://nevafind.com';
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
      delay: i * 0.08,
      ease: 'easeOut' as const
    }
  })
};
const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09
    }
  }
};
export default function PSGamesPage() {
  return <>
      <Helmet>
        <title>PlayStation Games — PS5 & PS4 | NevaFind</title>
        <meta name="description" content="Browse PS5 and PS4 games on Amazon and eBay. Find exclusives, new releases, and pre-owned titles at the best prices." />
        <link rel="canonical" href={`${site}/games/playstation`} />
        <meta property="og:title" content="PlayStation Games — PS5 & PS4 | NevaFind" />
        <meta property="og:description" content="Browse PS5 and PS4 games on Amazon and eBay. Find exclusives, new releases, and pre-owned titles at the best prices." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site}/games/playstation`} />
        <meta property="og:image" content={`${site}/airo-assets/images/pages/og-image`} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="NevaFind" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@NevaFind" />
        <meta name="twitter:title" content="PlayStation Games — PS5 & PS4 | NevaFind" />
        <meta name="twitter:description" content="Browse PS5 and PS4 games on Amazon and eBay. Find exclusives, new releases, and pre-owned titles at the best prices." />
        <meta name="twitter:image" content={`${site}/airo-assets/images/pages/og-image`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': `${site}/games/playstation#webpage`,
          name: 'PlayStation Games — PS5 & PS4 | NevaFind',
          url: `${site}/games/playstation`,
          description: 'Browse PS5 and PS4 games on Amazon and eBay.',
          isPartOf: {
            '@id': `${site}/#website`
          },
          about: {
            '@id': `${site}/#organization`
          }
        })}</script>
      </Helmet>

      <main>
        {/* ── HERO ── */}
        <section className="relative overflow-hidden bg-background">
          <div className="absolute inset-0 pointer-events-none">
            <img src="/airo-assets/images/gaming/ps-games-hero" alt="" className="w-full h-full object-cover opacity-20" loading="eager" fetchPriority="high" width={1440} height={500} />
            <div className="absolute inset-0" style={{
            background: 'linear-gradient(135deg, hsl(var(--background)/0.97) 35%, hsl(var(--background)/0.80))'
          }} />
            {/* Cyan glow — PlayStation accent */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-3xl opacity-15 pointer-events-none" style={{
            background: 'radial-gradient(ellipse, hsl(var(--primary)/0.7), transparent 70%)'
          }} />
            {/* Neon grid */}
            <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: 'linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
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
          }} className="flex flex-col gap-3 max-w-2xl">
              <div className="flex items-center gap-2">
                <Gamepad2 size={15} className="text-primary" />
                <span className="text-sm font-semibold text-primary">{ps_games.hero.eyebrow}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-none tracking-tight" style={{
              fontFamily: 'var(--font-heading)'
            }}>
                <span className="text-foreground">{ps_games.hero.headline}</span>
                <br />
                <span className="text-transparent bg-clip-text" style={{
                backgroundImage: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.6))'
              }}>
                  {ps_games.hero.headlineAccent}
                </span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                {ps_games.hero.subhead}
              </p>

              {/* Quick-jump CTAs */}
              <div className="flex flex-wrap gap-3 mt-2">
                <a href={ps_games.hero.amazonHref} target="_blank" rel="noopener noreferrer" onClick={() => trackAffiliateClick('amazon', 'ps-games-hero', ps_games.hero.amazonHref)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-background transition-all duration-200 hover:scale-105" style={{
                background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.75))'
              }}>
                  <ShoppingCart size={14} />
                  Browse on Amazon
                </a>
                <a href={ps_games.hero.ebayHref} target="_blank" rel="noopener noreferrer" onClick={() => trackAffiliateClick('ebay', 'ps-games-hero', ps_games.hero.ebayHref)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-foreground border border-border hover:border-primary hover:text-primary transition-colors duration-200">
                  <ExternalLink size={14} />
                  Browse on eBay
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── BREADCRUMB ── */}
        <nav aria-label="Breadcrumb" className="bg-muted border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight size={11} />
            <span className="text-foreground font-medium">PlayStation Games</span>
          </div>
        </nav>

        {/* ── LIFESTYLE IMAGE STRIP ── */}
        <section className="bg-background py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl overflow-hidden aspect-[21/7] relative">
              <img src="/airo-assets/images/gaming/ps-games-lifestyle" alt="PlayStation gaming" className="w-full h-full object-cover" loading="lazy" width={1200} height={400} />
              <div className="absolute inset-0 pointer-events-none" style={{
              background: 'linear-gradient(90deg, hsl(var(--background)/0.7) 0%, transparent 50%, hsl(var(--background)/0.4) 100%)'
            }} />
              <div className="absolute inset-0 flex items-center px-8 pointer-events-none">
                <div>
                  <p className="text-xs font-semibold text-primary mb-1 uppercase tracking-widest">PlayStation</p>
                  <p className="text-2xl sm:text-3xl font-bold text-foreground" style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                    Play What Matters
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── GAME CATEGORY SECTIONS ── */}
        <section className="bg-background pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{
            once: true
          }} className="flex flex-col gap-10">
              {/* Section intro */}
              <motion.div variants={fadeUp} custom={0} className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Zap size={15} className="text-primary" />
                  <span className="text-sm font-semibold text-primary">Shop by Platform</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground" style={{
                fontFamily: 'var(--font-heading)'
              }}>
                  PlayStation Games by Console
                </h2>
                <p className="text-muted-foreground text-sm max-w-xl leading-relaxed">
                  Browse current listings and live prices on Amazon and eBay — updated in real time at the retailer.
                </p>
              </motion.div>

              {/* Retailer cards per section */}
              <ContentListContext field="sections">
                {ps_games.sections.map((section, idx) => <motion.div key={section.id} variants={fadeUp} custom={idx + 1} className="flex flex-col gap-4">
                    {/* Sub-heading */}
                    <div className="flex items-center gap-3">
                      <div className="w-1 h-8 rounded-full" style={{
                    background: 'linear-gradient(180deg, hsl(var(--primary)), hsl(var(--primary)/0.3))'
                  }} />
                      <h3 className="text-xl font-bold text-foreground" style={{
                    fontFamily: 'var(--font-heading)'
                  }}>
                        {section.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed pl-4">
                      {section.description}
                    </p>

                    {/* Retailer pair */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-4">
                      {/* Amazon */}
                      <div className="flex flex-col gap-4 p-5 rounded-2xl border bg-card" style={{
                    borderColor: 'hsl(var(--primary)/0.35)',
                    boxShadow: '0 0 24px hsl(var(--primary)/0.05)'
                  }}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-background font-black text-lg shrink-0" style={{
                        background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.7))'
                      }}>
                            A
                          </div>
                          <div>
                            <p className="font-bold text-foreground text-sm" style={{
                          fontFamily: 'var(--font-heading)'
                        }}>Amazon</p>
                            <p className="text-xs text-muted-foreground">Fast shipping · Easy returns</p>
                          </div>
                        </div>
                        <ul className="flex flex-col gap-1.5">
                          {section.amazonBullets.map(bullet => <li key={bullet} className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Tag size={10} className="text-primary shrink-0" />
                              <span>{bullet}</span>
                            </li>)}
                        </ul>
                        <a href={section.amazonHref} target="_blank" rel="noopener noreferrer" onClick={() => trackAffiliateClick('amazon', 'ps-games', section.amazonHref)} className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm text-background transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/20" style={{
                      background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.75))'
                    }}>
                          <ShoppingCart size={13} />
                          Shop {section.title} on Amazon
                        </a>
                      </div>

                      {/* eBay */}
                      <div className="flex flex-col gap-4 p-5 rounded-2xl border border-border bg-card">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg border border-border shrink-0" style={{
                        background: 'hsl(var(--muted))',
                        color: 'hsl(var(--foreground))'
                      }}>
                            e
                          </div>
                          <div>
                            <p className="font-bold text-foreground text-sm" style={{
                          fontFamily: 'var(--font-heading)'
                        }}>eBay</p>
                            <p className="text-xs text-muted-foreground">New, used &amp; bundle listings</p>
                          </div>
                        </div>
                        <ul className="flex flex-col gap-1.5">
                          {section.ebayBullets.map(bullet => <li key={bullet} className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Tag size={10} className="text-muted-foreground shrink-0" />
                              <span>{bullet}</span>
                            </li>)}
                        </ul>
                        <a href={section.ebayHref} target="_blank" rel="noopener noreferrer" onClick={() => trackAffiliateClick('ebay', 'ps-games', section.ebayHref)} className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm text-foreground border border-border hover:border-primary hover:text-primary transition-all duration-200 hover:scale-[1.02]">
                          <ExternalLink size={13} />
                          Shop {section.title} on eBay
                        </a>
                      </div>
                    </div>
                  </motion.div>)}
              </ContentListContext>

              {/* Future expansion note */}
              <motion.div variants={fadeUp} custom={4} className="flex items-start gap-2 px-4 py-3 rounded-xl bg-muted border border-border">
                <Info size={13} className="text-muted-foreground mt-0.5 shrink-0" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Coming soon:</strong> {ps_games.futureNote}
                </p>
              </motion.div>

              {/* Affiliate disclosure */}
              <motion.p variants={fadeUp} custom={5} className="text-[11px] text-muted-foreground flex items-start gap-1.5">
                <Info size={11} className="mt-0.5 shrink-0" />
                Affiliate links — NevaFind may earn a commission if you purchase through these links, at no extra cost to you. Prices are set by the retailer and change frequently.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* ── RELATED CATEGORIES ── */}
        <section className="bg-muted py-10 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-sm font-bold text-foreground mb-4" style={{
            fontFamily: 'var(--font-heading)'
          }}>
              Related Categories
            </h2>
            <div className="flex flex-wrap gap-3">
              {[{
              label: 'PS5 & PS5 Pro Consoles',
              href: '/category/ps5-consoles'
            }, {
              label: 'PS4 & PS4 Pro',
              href: '/category/ps4'
            }, {
              label: 'PlayStation Controllers',
              href: '/category/ps-controllers'
            }, {
              label: 'Xbox Games',
              href: '/games/xbox'
            }, {
              label: 'Gaming Headsets',
              href: '/category/headsets'
            }, {
              label: 'All Categories',
              href: '/category'
            }].map(link => <Link key={link.href} to={link.href} className="px-4 py-2 rounded-full border border-border bg-background text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors duration-200">
                  {link.label}
                </Link>)}
            </div>
          </div>
        </section>
      </main>
    </>;
}
