import { useState, type FormEvent } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { home } from 'virtual:content';
import { home_signup } from 'virtual:content';
import { ContentListContext } from '@airo/content';
import {
  Gamepad2, ChevronRight, Zap, Shield, Trophy, ArrowRight, DollarSign, CheckCircle, Sparkles,
} from 'lucide-react';
import { trackAffiliateClick } from '@/lib/affiliate-tracking';

// v2 — dual-platform PS + Xbox redesign
const site = 'https://nevafind.com';
const IMPACT_VERIFICATION = '9d2baa32-4228-4be3-a260-a5df4612a885';

const ogImage = `${site}/airo-assets/images/pages/og-image`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${site}/#website`,
      name: 'NevaFind',
      url: `${site}/`,
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${site}/search?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'Organization',
      '@id': `${site}/#organization`,
      name: 'NevaFind',
      url: `${site}/`,
      description: 'Gaming affiliate site covering PS5, Xbox Series X|S, games, controllers, headsets, and accessories — with honest comparisons and deals from Amazon and eBay.',
      logo: `${site}/airo-assets/images/logo/horizontal`,
    },
    {
      '@type': 'WebPage',
      '@id': `${site}/#webpage`,
      url: `${site}/`,
      name: 'NevaFind – PS5, Xbox & Gaming Deals | Consoles, Games & More',
      description: 'Shop PS5, Xbox Series X|S, games, controllers, headsets & accessories. Expert picks and honest comparisons to help you find the best gaming deals on Amazon and eBay.',
      isPartOf: { '@id': `${site}/#website` },
      about: { '@id': `${site}/#organization` },
      datePublished: '2026-01-01',
      dateModified: '2026-08-14',
    },
  ],
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};



export default function HomePage() {
  const [signupStatus, setSignupStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [signupError, setSignupError] = useState('');

  async function handleSignup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    if (formData.get('_gotcha')) return;
    const email = String(formData.get('signup_email') ?? '').trim();
    if (!email) return;

    setSignupStatus('sending');
    setSignupError('');

    try {
      const res = await fetch('/api/contact/contact-us', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: 'New deal alert signup' }],
            data: {
              __gd_contact_form_title: 'Deal Alert Signup',
              'Source': 'Homepage email signup',
            },
          },
          user: { email },
        }),
      });
      const json = await res.json();
      if (json.success) {
        setSignupStatus('success');
        form.reset();
      } else {
        throw new Error(json.error || 'Something went wrong.');
      }
    } catch (err) {
      setSignupStatus('error');
      setSignupError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }
  return (
    <>
      <Helmet>
        {/* Impact site verification — hidden from visitors, read by Impact crawler */}
        <meta name="impact-site-verification" content={IMPACT_VERIFICATION} />

        <title>NevaFind – PS5, Xbox & Gaming Deals | Consoles, Games & More</title>
        <meta
          name="description"
          content="Shop PS5, Xbox Series X|S, games, controllers, headsets & accessories. Expert picks and honest comparisons to help you find the best gaming deals on Amazon and eBay."
        />
        <link rel="canonical" href={`${site}/`} />
        <meta property="og:title" content="NevaFind – PS5, Xbox & Gaming Deals | Consoles, Games & More" />
        <meta
          property="og:description"
          content="Shop PS5, Xbox Series X|S, games, controllers, headsets & accessories. Expert picks and honest comparisons to help you find the best gaming deals on Amazon and eBay."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site}/`} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="NevaFind" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@NevaFind" />
        <meta name="twitter:title" content="NevaFind – PS5, Xbox & Gaming Deals | Consoles, Games & More" />
        <meta
          name="twitter:description"
          content="Shop PS5, Xbox Series X|S, games, controllers, headsets & accessories. Expert picks and honest comparisons to help you find the best gaming deals on Amazon and eBay."
        />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main>
        {/* ── HERO ── */}
        <section className="relative overflow-hidden min-h-[85vh] flex items-center">
          <div className="absolute inset-0">
            <img
              src="/airo-assets/images/pages/home/hero"
              alt=""
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>

          {/* Neon grid overlay */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
            <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-2xl">
              {/* Eyebrow */}
              <motion.div variants={fadeUp} className="flex items-center gap-2 mb-5">
                <Gamepad2 size={16} className="text-primary" />
                <span className="text-sm font-semibold text-primary tracking-wide">
                  {home.hero.eyebrow}
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeUp}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-none tracking-tight mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <span className="text-foreground">{home.hero.headline}</span>
                <br />
                <span
                  className="text-transparent bg-clip-text"
                  style={{ backgroundImage: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))' }}
                >
                  {home.hero.headlineAccent}
                </span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
                {home.hero.subhead}
              </motion.p>

              {/* Platform pills */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mb-8">
                {['PS5', 'PS5 Pro', 'PS4', 'Xbox Series X', 'Xbox Series S'].map((p) => (
                  <span
                    key={p}
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-muted border border-border text-muted-foreground"
                  >
                    {p}
                  </span>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-10">
                <a
                  href={home.hero.ctaHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-background transition-all duration-200 hover:scale-105"
                  style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))' }}
                >
                  <Zap size={16} />
                  {home.hero.ctaLabel}
                </a>
                <a
                  href={home.hero.secondaryCtaHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-foreground border border-border hover:border-primary hover:text-primary transition-colors duration-200"
                >
                  {home.hero.secondaryCtaLabel}
                  <ChevronRight size={16} />
                </a>
              </motion.div>

              {/* Trust badges */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                {home.hero.badges.map((badge) => (
                  <span
                    key={badge.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-muted/60 text-muted-foreground border border-border backdrop-blur-sm"
                  >
                    <Shield size={11} className="text-primary" />
                    {badge.text}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── FEATURED DEALS ── */}
        <section id="deals" className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div variants={fadeUp} className="mb-10">
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={16} className="text-primary" />
                  <span className="text-sm font-semibold text-primary tracking-wide">Hot Right Now</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  {home.featuredDeals.sectionTitle}
                </h2>
                <p className="mt-2 text-muted-foreground">{home.featuredDeals.sectionSubtitle}</p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {home.featuredDeals.deals.map((deal) => (
                  <motion.div key={deal.id} variants={fadeUp}>
                    <a
                      href={deal.href}
                      className="group block rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
                    >
                      <div className="relative aspect-video overflow-hidden">
                        <img
                          src={deal.image}
                          alt={deal.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent pointer-events-none" />
                        <div className="absolute top-3 left-3">
                          <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${deal.badgeColor === 'purple' ? 'bg-accent/20 text-accent border border-accent/30' : 'bg-primary/20 text-primary border border-primary/30'}`}>
                            {deal.badge}
                          </span>
                        </div>
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-foreground text-lg mb-1 group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                          {deal.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{deal.description}</p>
                        <div className="flex items-center justify-end">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:gap-2 transition-all">
                            Check Price <ArrowRight size={13} />
                          </span>
                        </div>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── PLAYSTATION ── */}
        <section id="playstation" className="py-20 bg-card/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div variants={fadeUp} className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm font-semibold text-primary tracking-wide">{home.playstation.sectionTitle}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  {home.playstation.sectionTitle}
                </h2>
                <p className="mt-2 text-muted-foreground">{home.playstation.sectionSubtitle}</p>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {home.playstation.items.map((item) => (
                  <motion.div key={item.id} variants={fadeUp}>
                    <a
                      href={item.href}
                      className="group relative block rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 aspect-[4/3]"
                    >
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent pointer-events-none" />
                      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: 'inset 0 0 0 1px hsl(var(--primary)/0.5)' }} />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                          {item.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-0.5">{item.tagline}</p>
                        <span className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-primary">
                          Shop Now <ChevronRight size={13} />
                        </span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── PS5 DIGITAL EDITION SPOTLIGHT ── */}
        <section id="ps5-digital" className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div variants={fadeUp} className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm font-semibold text-primary tracking-wide">Featured Product</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  PlayStation 5 Digital Edition
                </h2>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="rounded-2xl border border-border bg-card overflow-hidden"
                style={{ boxShadow: '0 0 40px hsl(var(--primary)/0.08)' }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Image */}
                  <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden bg-muted min-h-[260px]">
                    <img
                      src="/airo-assets/images/gaming/ps5-console"
                      alt="PlayStation 5 Digital Edition – 825GB"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/30 pointer-events-none" />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary text-background">
                        Best Value PS5
                      </span>
                    </div>
                  </div>

                  {/* Info + Buttons */}
                  <div className="flex flex-col justify-center gap-5 p-8 lg:p-10">
                    <div>
                      <h3
                        className="text-2xl sm:text-3xl font-bold text-foreground mb-2 leading-tight"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        PlayStation 5 Digital Edition – 825GB
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        The full next-gen PlayStation experience — lightning-fast SSD, DualSense haptic feedback, and access to the entire PS5 game library. Perfect for digital-first gamers.
                      </p>
                    </div>

                    {/* Price note */}
                    <p className="text-xs text-muted-foreground">
                      Price varies by retailer. Check current offers below.
                    </p>

                    {/* Retailer buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href="https://amzn.to/4g9ZNXf"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackAffiliateClick('amazon', 'ps5-spotlight', 'https://amzn.to/4g9ZNXf')}
                        className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-background transition-all duration-200 hover:scale-[1.03] hover:shadow-lg hover:shadow-primary/20"
                        style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.75))' }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M13.23 10.56V10c-1.94 0-3.99.39-3.99 2.67 0 1.15.6 1.93 1.62 1.93.75 0 1.41-.46 1.83-1.22.51-.93.54-1.8.54-2.82zm2.43 5.86c-.16.14-.39.15-.57.06-1.04-.87-1.23-1.27-1.8-2.1-1.72 1.76-2.94 2.29-5.17 2.29-2.64 0-4.7-1.63-4.7-4.9 0-2.55 1.38-4.29 3.35-5.14 1.71-.75 4.09-.89 5.91-1.1v-.41c0-.75.06-1.64-.38-2.29-.38-.58-1.11-.82-1.76-.82-1.19 0-2.26.62-2.52 1.9-.05.28-.27.55-.56.56l-3.12-.34c-.26-.06-.55-.27-.47-.67C4.52 1.77 7.27 1 9.73 1c1.26 0 2.91.34 3.9 1.29C14.88 3.53 14.75 5.1 14.75 6.8v4.45c0 1.34.55 1.93 1.07 2.65.18.26.22.56-.01.75l-2.15 1.77z"/>
                        </svg>
                        Check on Amazon
                      </a>
                      <a
                        href="https://ebay.us/ACfa3x"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackAffiliateClick('ebay', 'ps5-spotlight', 'https://ebay.us/ACfa3x')}
                        className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-foreground border border-border hover:border-accent hover:text-accent transition-all duration-200 hover:scale-[1.03]"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/>
                        </svg>
                        Shop on eBay
                      </a>
                    </div>

                    {/* Full page link */}
                    <a
                      href="/products/ps5-digital-edition"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:gap-2 transition-all duration-200"
                    >
                      View full specs, comparison &amp; more <ChevronRight size={13} />
                    </a>

                    {/* Affiliate disclosure */}
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      Affiliate links — NevaFind may earn a commission if you purchase through these links, at no extra cost to you.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── XBOX ── */}
        <section id="xbox" className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div variants={fadeUp} className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-sm font-semibold text-accent tracking-wide">{home.xbox.sectionTitle}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  {home.xbox.sectionTitle}
                </h2>
                <p className="mt-2 text-muted-foreground">{home.xbox.sectionSubtitle}</p>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {home.xbox.items.map((item) => (
                  <motion.div key={item.id} variants={fadeUp}>
                    <a
                      href={item.href}
                      className="group relative block rounded-2xl overflow-hidden border border-border hover:border-accent/50 transition-all duration-300 aspect-[4/3]"
                    >
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent pointer-events-none" />
                      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: 'inset 0 0 0 1px hsl(var(--accent)/0.5)' }} />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                          {item.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-0.5">{item.tagline}</p>
                        <span className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-accent">
                          Shop Now <ChevronRight size={13} />
                        </span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── GAMES HUB ── */}
        <section id="games" className="py-20 bg-card/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div variants={fadeUp} className="mb-10">
                <div className="flex items-center gap-2 mb-2">
                  <Trophy size={16} className="text-primary" />
                  <span className="text-sm font-semibold text-primary tracking-wide">Browse Games</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  {home.popularGames.sectionTitle}
                </h2>
                <p className="mt-2 text-muted-foreground max-w-xl">{home.popularGames.sectionSubtitle}</p>
              </motion.div>

              {/* PS + Xbox side-by-side panels */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* PlayStation Games panel */}
                <motion.div variants={fadeUp}>
                  <a
                    href="/games/playstation"
                    className="group relative flex flex-col justify-end rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 aspect-[16/9]"
                  >
                    <img
                      src="/airo-assets/images/gaming/ps-games-hero"
                      alt="PlayStation Games"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      width={700}
                      height={394}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent pointer-events-none" />
                    {/* Cyan glow top-right */}
                    <div
                      className="absolute top-0 right-0 w-48 h-48 rounded-full blur-2xl opacity-30 pointer-events-none"
                      style={{ background: 'radial-gradient(ellipse, hsl(var(--primary)/0.8), transparent 70%)' }}
                    />
                    <div className="relative p-6 flex flex-col gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-background w-fit"
                        style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.7))' }}
                      >
                        PlayStation
                      </span>
                      <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                        PlayStation Games
                      </h3>
                      <p className="text-sm text-muted-foreground">PS5 exclusives, PS4 classics, new releases &amp; more.</p>
                      <span className="inline-flex items-center gap-1 mt-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all duration-200">
                        Browse PlayStation Games <ChevronRight size={14} />
                      </span>
                    </div>
                  </a>
                </motion.div>

                {/* Xbox Games panel */}
                <motion.div variants={fadeUp}>
                  <a
                    href="/games/xbox"
                    className="group relative flex flex-col justify-end rounded-2xl overflow-hidden border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 aspect-[16/9]"
                  >
                    <img
                      src="/airo-assets/images/gaming/xbox-games-hero"
                      alt="Xbox Games"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      width={700}
                      height={394}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent pointer-events-none" />
                    {/* Purple glow top-right */}
                    <div
                      className="absolute top-0 right-0 w-48 h-48 rounded-full blur-2xl opacity-30 pointer-events-none"
                      style={{ background: 'radial-gradient(ellipse, hsl(var(--accent)/0.8), transparent 70%)' }}
                    />
                    <div className="relative p-6 flex flex-col gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-background w-fit"
                        style={{ background: 'linear-gradient(135deg, hsl(var(--accent)), hsl(var(--accent)/0.7))' }}
                      >
                        Xbox
                      </span>
                      <h3 className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                        Xbox Games
                      </h3>
                      <p className="text-sm text-muted-foreground">Xbox Series X|S exclusives, backward-compatible titles &amp; more.</p>
                      <span className="inline-flex items-center gap-1 mt-1 text-sm font-semibold text-accent group-hover:gap-2 transition-all duration-200">
                        Browse Xbox Games <ChevronRight size={14} />
                      </span>
                    </div>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── ACCESSORIES ── */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div variants={fadeUp} className="mb-10">
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  {home.accessories.sectionTitle}
                </h2>
                <p className="mt-2 text-muted-foreground">{home.accessories.sectionSubtitle}</p>
              </motion.div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {home.accessories.items.map((item) => (
                  <motion.div key={item.id} variants={fadeUp}>
                    <a
                      href={item.href}
                      className="group relative block rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 aspect-square"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="font-bold text-foreground group-hover:text-primary transition-colors text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                          {item.name}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-xs text-primary mt-0.5">
                          Browse <ChevronRight size={11} />
                        </span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── EARN REWARDS ── */}
        <section className="py-20 bg-card/40 relative overflow-hidden">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full blur-3xl pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, hsl(var(--accent)/0.15), hsl(var(--primary)/0.08))' }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {/* Section header */}
              <motion.div variants={fadeUp} className="mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign size={16} className="text-primary" />
                  <span className="text-sm font-semibold text-primary tracking-wide">Earning Opportunities</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  {home.earnSection.headline}
                </h2>
              </motion.div>

              {/* Disclaimer — clearly separates this from product recommendations */}
              <motion.div variants={fadeUp} className="mb-10">
                <div className="inline-flex items-start gap-2 px-4 py-3 rounded-xl bg-muted border border-border max-w-2xl">
                  <span className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Note:</strong> {home.earnSection.subtext}
                  </span>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {home.earnSection.programs.map((program) => {
                  const isFreecash = program.id === 'ep1';
                  return (
                    <motion.div key={program.id} variants={fadeUp}>
                      <div className={`flex flex-col rounded-2xl overflow-hidden border bg-card transition-all duration-300 hover:shadow-lg h-full ${isFreecash ? 'border-primary/40 hover:border-primary/70 hover:shadow-primary/10' : 'border-border hover:border-primary/30 hover:shadow-primary/5'}`}>
                        <div className="relative aspect-video overflow-hidden">
                          <img
                            src={program.image}
                            alt={program.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent pointer-events-none" />
                          <div className="absolute top-3 left-3">
                            <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${isFreecash ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-muted text-muted-foreground border border-border'}`}>
                              {program.badge}
                            </span>
                          </div>
                        </div>
                        <div className="p-5 flex flex-col gap-3 flex-1">
                          <h3 className="font-bold text-foreground text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                            {program.name}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed flex-1">{program.description}</p>
                          {/* Freecash gets a dedicated CTA button; others get a text link */}
                          {isFreecash ? (
                            <a
                              href={program.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => trackAffiliateClick('freecash', 'earn-section', program.href)}
                              className="mt-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-background transition-all duration-200 hover:scale-[1.02] hover:shadow-md"
                              style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.75))' }}
                            >
                              <DollarSign size={14} />
                              Start Earning on Freecash
                            </a>
                          ) : (
                            <a
                              href={program.href}
                              onClick={() => trackAffiliateClick('freecash', 'earn-section', program.href)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:gap-2 transition-all duration-200 mt-1"
                            >
                              Learn More <ArrowRight size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── WHY TRUST ── */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl font-bold text-foreground mb-12"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {home.trust.sectionTitle}
              </motion.h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {home.trust.pillars.map((pillar) => (
                  <motion.div key={pillar.id} variants={fadeUp} className="flex flex-col gap-4">
                    <div
                      className="text-4xl font-bold text-transparent bg-clip-text w-fit"
                      style={{ backgroundImage: 'linear-gradient(135deg, hsl(var(--primary)/0.5), hsl(var(--accent)/0.5))' }}
                    >
                      {pillar.numeral}
                    </div>
                    <h3 className="text-lg font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── EMAIL SIGNUP ── */}
        <section className="py-20 relative overflow-hidden" style={{ background: 'hsl(var(--card)/0.4)' }}>
          {/* Glow */}
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-10 blur-3xl pointer-events-none"
            style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))' }}
          />

          <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div variants={fadeUp} className="mb-4">
                <span
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border"
                  style={{
                    background: 'hsl(var(--primary)/0.1)',
                    borderColor: 'hsl(var(--primary)/0.3)',
                    color: 'hsl(var(--primary))',
                  }}
                >
                  <Sparkles size={12} />
                  <span>{home_signup.eyebrow}</span>
                </span>
              </motion.div>

              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl font-black text-foreground mb-3"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {home_signup.title}
              </motion.h2>

              <motion.p variants={fadeUp} className="text-muted-foreground mb-6">
                {home_signup.subtitle}
              </motion.p>

              {/* Perks row */}
              <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4 mb-8">
                <ContentListContext field="perks">
                  {home_signup.perks.map((perk) => (
                    <span key={perk.id} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CheckCircle size={13} style={{ color: 'hsl(var(--primary))' }} />
                      <span>{perk.text}</span>
                    </span>
                  ))}
                </ContentListContext>
              </motion.div>

              {signupStatus === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-3 py-6"
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ background: 'hsl(var(--primary)/0.12)' }}
                  >
                    <CheckCircle size={28} style={{ color: 'hsl(var(--primary))' }} />
                  </div>
                  <p className="font-black text-xl text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                    {home_signup.successTitle}
                  </p>
                  <p className="text-sm text-muted-foreground">{home_signup.successBody}</p>
                </motion.div>
              ) : (
                <motion.form
                  variants={fadeUp}
                  onSubmit={handleSignup}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  {/* Honeypot — never included in POST body */}
                  <input
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    style={{ position: 'absolute', left: '-9999px' }}
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    name="signup_email"
                    required
                    placeholder={home_signup.placeholder}
                    className="flex-1 px-5 py-3 rounded-full border border-border bg-muted text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition text-sm"
                  />
                  <button
                    type="submit"
                    disabled={signupStatus === 'sending'}
                    className="px-6 py-3 rounded-full font-semibold text-background text-sm transition-all duration-200 hover:scale-105 shrink-0 disabled:opacity-60 disabled:scale-100"
                    style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))' }}
                  >
                    {signupStatus === 'sending' ? (
                      <span className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 border-2 border-background/40 border-t-background rounded-full animate-spin" />
                        <span>{home_signup.sendingLabel}</span>
                      </span>
                    ) : (
                      <span>{home_signup.submitLabel}</span>
                    )}
                  </button>
                </motion.form>
              )}

              {signupStatus === 'error' && (
                <p role="alert" className="mt-3 text-xs" style={{ color: 'hsl(var(--destructive))' }}>
                  {signupError}
                </p>
              )}

              <motion.p variants={fadeUp} className="text-xs text-muted-foreground mt-4">
                {home_signup.disclaimer}
              </motion.p>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
