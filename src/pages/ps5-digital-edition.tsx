import { ps5_digital_edition } from 'virtual:content';
import { ContentListContext } from '@airo/content';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Link } from "react-router";
import { ArrowLeft, ShoppingCart, ExternalLink, ChevronRight, Zap, Wifi, Gamepad2, HardDrive, Volume2, Monitor, CheckCircle2, XCircle, Info } from 'lucide-react';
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
const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

// Icon map — keyed by the iconKey string stored in content
const iconMap: Record<string, React.ComponentType<{
  size?: number;
  className?: string;
}>> = {
  Zap,
  Gamepad2,
  Monitor,
  Volume2,
  Wifi,
  HardDrive
};

// ── Shared retailer buttons ──────────────────────────────────────────────────
function AmazonButton({
  className = ''
}: {
  className?: string;
}) {
  return <a href="https://amzn.to/4g9ZNXf" target="_blank" rel="noopener noreferrer" onClick={() => {
    import('@/lib/affiliate-tracking').then(({
      trackAffiliateClick
    }) => trackAffiliateClick('amazon', 'ps5-digital-edition', 'https://amzn.to/4g9ZNXf'));
  }} className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-background transition-all duration-200 hover:scale-[1.03] hover:shadow-lg hover:shadow-primary/25 ${className}`} style={{
    background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.75))'
  }}>
      <ShoppingCart size={16} />
      Check on Amazon
    </a>;
}
function EbayButton({
  className = ''
}: {
  className?: string;
}) {
  return <a href="https://ebay.us/ACfa3x" target="_blank" rel="noopener noreferrer" onClick={() => {
    import('@/lib/affiliate-tracking').then(({
      trackAffiliateClick
    }) => trackAffiliateClick('ebay', 'ps5-digital-edition', 'https://ebay.us/ACfa3x'));
  }} className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-foreground border border-border hover:border-accent hover:text-accent transition-all duration-200 hover:scale-[1.03] ${className}`}>
      <ExternalLink size={16} />
      Shop on eBay
    </a>;
}
export default function PS5DigitalEditionPage() {
  return <>
      <Helmet>
        <title>PS5 Digital Edition – Deals, Specs & Review — NevaFind</title>
        <meta name="description" content="PS5 Digital Edition: full specs, key features, Digital vs Disc comparison, and the best current deals on Amazon and eBay. No disc drive — lower price, same next-gen power." />
        <link rel="canonical" href={`${site}/products/ps5-digital-edition`} />
        <meta property="og:title" content="PS5 Digital Edition – Deals, Specs & Review — NevaFind" />
        <meta property="og:description" content="PS5 Digital Edition: full specs, key features, Digital vs Disc comparison, and the best current deals on Amazon and eBay." />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={`${site}/products/ps5-digital-edition`} />
        <meta property="og:image" content={`${site}/airo-assets/images/pages/og-image`} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="NevaFind" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@NevaFind" />
        <meta name="twitter:title" content="PS5 Digital Edition – Deals, Specs & Review — NevaFind" />
        <meta name="twitter:description" content="PS5 Digital Edition specs, features, Digital vs Disc comparison, and current deals on Amazon and eBay." />
        <meta name="twitter:image" content={`${site}/airo-assets/images/pages/og-image`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${site}/products/ps5-digital-edition#webpage`,
          name: 'PS5 Digital Edition – Deals, Specs & Review — NevaFind',
          url: `${site}/products/ps5-digital-edition`,
          description: 'PS5 Digital Edition specs, features, Digital vs Disc comparison, and current deals.',
          isPartOf: {
            '@id': `${site}/#website`
          },
          about: {
            '@id': `${site}/#organization`
          }
        })}</script>
      </Helmet>

      <main>
        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section className="relative bg-background overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none opacity-20" style={{
          background: 'radial-gradient(ellipse, hsl(var(--primary)/0.6), transparent 70%)'
        }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none opacity-10" style={{
          background: 'radial-gradient(ellipse, hsl(var(--accent)/0.5), transparent 70%)'
        }} />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-0">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6">
              <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
              <ChevronRight size={12} />
              <Link to="/category/ps5-consoles" className="hover:text-foreground transition-colors">PS5 &amp; PS5 Pro</Link>
              <ChevronRight size={12} />
              <span className="text-foreground font-medium">PS5 Digital Edition</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center pb-16">
              {/* Left — text */}
              <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col gap-5">
                <motion.div variants={fadeUp} custom={0}>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary/15 text-primary border border-primary/30 mb-3">
                    {ps5_digital_edition.hero.badge}
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight" style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                    <span>{ps5_digital_edition.hero.headline}</span>
                    <br />
                    <span style={{
                    color: 'hsl(var(--primary))'
                  }}>{ps5_digital_edition.hero.headlineAccent}</span>
                  </h1>
                </motion.div>

                <motion.p variants={fadeUp} custom={1} className="text-muted-foreground text-lg leading-relaxed">
                  {ps5_digital_edition.hero.description}
                </motion.p>

                <motion.div variants={fadeUp} custom={2} className="flex flex-col gap-2">
                  <p className="text-xs text-muted-foreground">{ps5_digital_edition.hero.priceNote}</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <AmazonButton className="flex-1" />
                    <EbayButton className="flex-1" />
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed flex items-start gap-1.5">
                    <Info size={11} className="mt-0.5 shrink-0" />
                    Affiliate links — NevaFind may earn a commission if you purchase through these links, at no extra cost to you.
                  </p>
                </motion.div>
              </motion.div>

              {/* Right — image */}
              <motion.div initial={{
              opacity: 0,
              scale: 0.96
            }} animate={{
              opacity: 1,
              scale: 1
            }} transition={{
              duration: 0.6,
              ease: 'easeOut' as const
            }} className="relative">
                <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30 pointer-events-none" style={{
                background: 'radial-gradient(ellipse, hsl(var(--primary)/0.5), transparent 70%)'
              }} />
                <div className="relative rounded-3xl overflow-hidden border border-primary/20 aspect-[4/3] bg-muted">
                  <img src="/airo-assets/images/gaming/ps5-console" alt="PlayStation 5 Digital Edition console" className="w-full h-full object-cover" loading="eager" fetchPriority="high" width={800} height={600} />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── AFFILIATE DISCLOSURE BANNER ──────────────────────────────────── */}
        <div className="bg-muted border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <p className="text-xs text-muted-foreground flex items-start gap-2">
              <Info size={13} className="mt-0.5 shrink-0 text-primary" />
              <span>
                <strong className="text-foreground">Affiliate disclosure: </strong>
                {ps5_digital_edition.disclosure}
              </span>
            </p>
          </div>
        </div>

        {/* ── WHO IS IT FOR ─────────────────────────────────────────────────── */}
        <section className="py-16 bg-card/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{
            once: true
          }}>
              <motion.div variants={fadeUp} custom={0} className="mb-8">
                <span className="text-sm font-semibold text-primary tracking-wide">{ps5_digital_edition.whoIsItFor.eyebrow}</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-1" style={{
                fontFamily: 'var(--font-heading)'
              }}>
                  {ps5_digital_edition.whoIsItFor.headline}
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Good for */}
                <motion.div variants={fadeUp} custom={1} className="rounded-2xl border border-primary/20 bg-card p-6">
                  <h3 className="font-bold text-foreground mb-4 flex items-center gap-2" style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                    <CheckCircle2 size={18} className="text-primary" />
                    {ps5_digital_edition.whoIsItFor.goodFor.heading}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    <ContentListContext field="whoIsItFor.goodFor.items">
                      {ps5_digital_edition.whoIsItFor.goodFor.items.map(item => <li key={item.id} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                          <span>{item.text}</span>
                        </li>)}
                    </ContentListContext>
                  </ul>
                </motion.div>

                {/* Not ideal for */}
                <motion.div variants={fadeUp} custom={2} className="rounded-2xl border border-border bg-card p-6">
                  <h3 className="font-bold text-foreground mb-4 flex items-center gap-2" style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                    <XCircle size={18} className="text-muted-foreground" />
                    {ps5_digital_edition.whoIsItFor.notFor.heading}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    <ContentListContext field="whoIsItFor.notFor.items">
                      {ps5_digital_edition.whoIsItFor.notFor.items.map(item => <li key={item.id} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <XCircle size={14} className="text-muted-foreground mt-0.5 shrink-0" />
                          <span>{item.text}</span>
                        </li>)}
                    </ContentListContext>
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── KEY FEATURES ─────────────────────────────────────────────────── */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{
            once: true
          }}>
              <motion.div variants={fadeUp} custom={0} className="mb-8">
                <span className="text-sm font-semibold text-primary tracking-wide">{ps5_digital_edition.featuresSection.eyebrow}</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-1" style={{
                fontFamily: 'var(--font-heading)'
              }}>
                  {ps5_digital_edition.featuresSection.headline}
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <ContentListContext field="featuresSection.items">
                  {ps5_digital_edition.featuresSection.items.map((f, i) => {
                  const Icon = iconMap[f.iconKey] ?? Zap;
                  return <motion.div key={f.id} variants={fadeUp} custom={i + 1}>
                        <div className="flex flex-col gap-3 p-5 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors duration-300 h-full">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{
                        background: 'hsl(var(--primary)/0.12)'
                      }}>
                            <Icon size={20} className="text-primary" />
                          </div>
                          <h3 className="font-bold text-foreground text-sm" style={{
                        fontFamily: 'var(--font-heading)'
                      }}>
                            {f.label}
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">{f.detail}</p>
                        </div>
                      </motion.div>;
                })}
                </ContentListContext>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── SPECS ────────────────────────────────────────────────────────── */}
        <section className="py-16 bg-card/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{
            once: true
          }}>
              <motion.div variants={fadeUp} custom={0} className="mb-8">
                <span className="text-sm font-semibold text-primary tracking-wide">{ps5_digital_edition.specsSection.eyebrow}</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-1" style={{
                fontFamily: 'var(--font-heading)'
              }}>
                  {ps5_digital_edition.specsSection.headline}
                </h2>
              </motion.div>

              <motion.div variants={fadeUp} custom={1} className="rounded-2xl border border-border bg-card overflow-hidden">
                <table className="w-full text-sm">
                  <tbody>
                    <ContentListContext field="specsSection.items">
                      {ps5_digital_edition.specsSection.items.map((s, i) => <tr key={s.id} className={`border-b border-border last:border-0 ${i % 2 === 0 ? 'bg-muted/30' : ''}`}>
                          <td className="px-5 py-3.5 font-semibold text-foreground w-1/3 align-top" style={{
                        fontFamily: 'var(--font-heading)'
                      }}>
                            {s.label}
                          </td>
                          <td className="px-5 py-3.5 text-muted-foreground">{s.value}</td>
                        </tr>)}
                    </ContentListContext>
                  </tbody>
                </table>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── DIGITAL vs DISC COMPARISON ───────────────────────────────────── */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{
            once: true
          }}>
              <motion.div variants={fadeUp} custom={0} className="mb-8">
                <span className="text-sm font-semibold text-primary tracking-wide">{ps5_digital_edition.comparisonSection.eyebrow}</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-1" style={{
                fontFamily: 'var(--font-heading)'
              }}>
                  {ps5_digital_edition.comparisonSection.headline}
                </h2>
                <p className="text-muted-foreground text-sm mt-2 max-w-xl">{ps5_digital_edition.comparisonSection.subtext}</p>
              </motion.div>

              <motion.div variants={fadeUp} custom={1} className="rounded-2xl border border-border bg-card overflow-hidden">
                {/* Header row */}
                <div className="grid grid-cols-3 border-b border-border bg-muted/50">
                  <div className="px-5 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Feature</div>
                  <div className="px-5 py-4 text-center">
                    <span className="text-sm font-bold text-primary" style={{
                    fontFamily: 'var(--font-heading)'
                  }}>Digital Edition</span>
                    <div className="text-[10px] text-muted-foreground mt-0.5">No disc drive</div>
                  </div>
                  <div className="px-5 py-4 text-center">
                    <span className="text-sm font-bold text-foreground" style={{
                    fontFamily: 'var(--font-heading)'
                  }}>Disc Edition</span>
                    <div className="text-[10px] text-muted-foreground mt-0.5">With disc drive</div>
                  </div>
                </div>

                <ContentListContext field="comparisonSection.rows">
                  {ps5_digital_edition.comparisonSection.rows.map((row, i) => <div key={row.id} className={`grid grid-cols-3 border-b border-border last:border-0 ${i % 2 === 0 ? 'bg-muted/20' : ''}`}>
                      <div className="px-5 py-3.5 text-sm text-foreground font-medium">{row.feature}</div>
                      <div className="px-5 py-3.5 flex justify-center items-center">
                        {row.digital ? <CheckCircle2 size={18} className="text-primary" /> : <XCircle size={18} className="text-muted-foreground/40" />}
                      </div>
                      <div className="px-5 py-3.5 flex justify-center items-center">
                        {row.disc ? <CheckCircle2 size={18} className="text-foreground/60" /> : <XCircle size={18} className="text-muted-foreground/40" />}
                      </div>
                    </div>)}
                </ContentListContext>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── DEALS / BUY SECTION ──────────────────────────────────────────── */}
        <section className="py-16 bg-card/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{
            once: true
          }}>
              <motion.div variants={fadeUp} custom={0} className="mb-8">
                <span className="text-sm font-semibold text-primary tracking-wide">{ps5_digital_edition.dealsSection.eyebrow}</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-1" style={{
                fontFamily: 'var(--font-heading)'
              }}>
                  {ps5_digital_edition.dealsSection.headline}
                </h2>
                <p className="text-muted-foreground text-sm mt-2 max-w-xl">{ps5_digital_edition.dealsSection.subtext}</p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Amazon card */}
                <motion.div variants={fadeUp} custom={1}>
                  <div className="flex flex-col gap-5 p-6 rounded-2xl border bg-card h-full" style={{
                  borderColor: 'hsl(var(--primary)/0.35)',
                  boxShadow: '0 0 30px hsl(var(--primary)/0.06)'
                }}>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-background font-black text-lg" style={{
                      background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.7))'
                    }}>
                        A
                      </div>
                      <div>
                        <p className="font-bold text-foreground" style={{
                        fontFamily: 'var(--font-heading)'
                      }}>{ps5_digital_edition.dealsSection.amazon.name}</p>
                        <p className="text-xs text-muted-foreground">{ps5_digital_edition.dealsSection.amazon.tagline}</p>
                      </div>
                    </div>
                    <ul className="flex flex-col gap-2">
                      <ContentListContext field="dealsSection.amazon.points">
                        {ps5_digital_edition.dealsSection.amazon.points.map(pt => <li key={pt.id} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 size={13} className="text-primary shrink-0" />
                            <span>{pt.text}</span>
                          </li>)}
                      </ContentListContext>
                    </ul>
                    <AmazonButton className="mt-auto" />
                  </div>
                </motion.div>

                {/* eBay card */}
                <motion.div variants={fadeUp} custom={2}>
                  <div className="flex flex-col gap-5 p-6 rounded-2xl border border-border bg-card h-full">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-foreground font-black text-lg border border-border" style={{
                      background: 'hsl(var(--muted))'
                    }}>
                        e
                      </div>
                      <div>
                        <p className="font-bold text-foreground" style={{
                        fontFamily: 'var(--font-heading)'
                      }}>{ps5_digital_edition.dealsSection.ebay.name}</p>
                        <p className="text-xs text-muted-foreground">{ps5_digital_edition.dealsSection.ebay.tagline}</p>
                      </div>
                    </div>
                    <ul className="flex flex-col gap-2">
                      <ContentListContext field="dealsSection.ebay.points">
                        {ps5_digital_edition.dealsSection.ebay.points.map(pt => <li key={pt.id} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 size={13} className="text-foreground/50 shrink-0" />
                            <span>{pt.text}</span>
                          </li>)}
                      </ContentListContext>
                    </ul>
                    <EbayButton className="mt-auto" />
                  </div>
                </motion.div>
              </div>

              <motion.div variants={fadeUp} custom={3} className="mt-5">
                <p className="text-[11px] text-muted-foreground leading-relaxed flex items-start gap-1.5">
                  <Info size={11} className="mt-0.5 shrink-0" />
                  Affiliate links — NevaFind may earn a commission if you purchase through these links, at no extra cost to you.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── POPULAR PS5 GAMES ─────────────────────────────────────────────── */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{
            once: true
          }}>
              <motion.div variants={fadeUp} custom={0} className="mb-8 flex items-end justify-between gap-4 flex-wrap">
                <div>
                  <span className="text-sm font-semibold text-primary tracking-wide">{ps5_digital_edition.gamesSection.eyebrow}</span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-1" style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                    {ps5_digital_edition.gamesSection.headline}
                  </h2>
                  <p className="text-muted-foreground text-sm mt-1">{ps5_digital_edition.gamesSection.subtext}</p>
                </div>
                <a href="/category/games" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all duration-200 shrink-0">
                  Browse all games <ChevronRight size={14} />
                </a>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <ContentListContext field="gamesSection.items">
                  {ps5_digital_edition.gamesSection.items.map((game, i) => <motion.div key={game.id} variants={fadeUp} custom={i + 1}>
                      <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors duration-200">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{
                      background: 'hsl(var(--primary)/0.12)'
                    }}>
                          <Gamepad2 size={18} className="text-primary" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-foreground text-sm leading-snug truncate" style={{
                        fontFamily: 'var(--font-heading)'
                      }}>
                            {game.name}
                          </p>
                          <p className="text-xs text-muted-foreground">{game.genre}</p>
                          <span className="inline-block mt-1 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                            {game.note}
                          </span>
                        </div>
                      </div>
                    </motion.div>)}
                </ContentListContext>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── ACCESSORIES ──────────────────────────────────────────────────── */}
        <section className="py-16 bg-card/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{
            once: true
          }}>
              <motion.div variants={fadeUp} custom={0} className="mb-8">
                <span className="text-sm font-semibold text-primary tracking-wide">{ps5_digital_edition.accessoriesSection.eyebrow}</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-1" style={{
                fontFamily: 'var(--font-heading)'
              }}>
                  {ps5_digital_edition.accessoriesSection.headline}
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <ContentListContext field="accessoriesSection.items">
                  {ps5_digital_edition.accessoriesSection.items.map((acc, i) => <motion.div key={acc.id} variants={fadeUp} custom={i + 1}>
                      <a href={acc.href} className="group flex flex-col gap-3 p-5 rounded-2xl border border-border bg-card hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 h-full">
                        <h3 className="font-bold text-foreground group-hover:text-primary transition-colors text-base" style={{
                      fontFamily: 'var(--font-heading)'
                    }}>
                          {acc.name}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed flex-1">{acc.description}</p>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:gap-2 transition-all duration-200">
                          Browse <ChevronRight size={12} />
                        </span>
                      </a>
                    </motion.div>)}
                </ContentListContext>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── BOTTOM CTA ───────────────────────────────────────────────────── */}
        <section className="py-16 bg-background relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse at 50% 100%, hsl(var(--primary)/0.08), transparent 70%)'
        }} />
          <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{
            once: true
          }} className="flex flex-col items-center gap-5">
              <motion.h2 variants={fadeUp} custom={0} className="text-3xl sm:text-4xl font-bold text-foreground" style={{
              fontFamily: 'var(--font-heading)'
            }}>
                {ps5_digital_edition.bottomCta.headline}
              </motion.h2>
              <motion.p variants={fadeUp} custom={1} className="text-muted-foreground">
                {ps5_digital_edition.bottomCta.subtext}
              </motion.p>
              <motion.div variants={fadeUp} custom={2} className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                <AmazonButton className="flex-1" />
                <EbayButton className="flex-1" />
              </motion.div>
              <motion.p variants={fadeUp} custom={3} className="text-[11px] text-muted-foreground leading-relaxed flex items-start gap-1.5">
                <Info size={11} className="mt-0.5 shrink-0" />
                Affiliate links — NevaFind may earn a commission if you purchase through these links, at no extra cost to you.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* ── BACK NAV ─────────────────────────────────────────────────────── */}
        <div className="bg-muted border-t border-border py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 flex-wrap">
            <Link to="/category/ps5-consoles" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={14} /> Back to PS5 &amp; PS5 Pro
            </Link>
            <span className="text-border">·</span>
            <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={14} /> Back to home
            </Link>
          </div>
        </div>
      </main>
    </>;
}
