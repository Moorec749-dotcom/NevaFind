import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { ShieldCheck, FlaskConical, BookOpen, TrendingUp, CheckCircle2 } from 'lucide-react';
import { ContentListContext } from '@airo/content';
import { about } from 'virtual:content';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' as const },
  }),
};

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

const standardIcons = [ShieldCheck, FlaskConical, BookOpen, TrendingUp];

export default function AboutPage() {
  const site = 'https://nevafind.com';

  return (
    <>
      <Helmet>
        <title>About NevaFind — PlayStation & Xbox Gaming Reviews & Deals</title>
        <meta
          name="description"
          content="NevaFind is an independent gaming review site covering PlayStation and Xbox. Honest picks, affiliate deals, and buying guides for PS5, Xbox Series X, and more."
        />
        <link rel="canonical" href={`${site}/about`} />
        <meta property="og:title" content="About NevaFind — PlayStation & Xbox Gaming Reviews" />
        <meta property="og:description" content="Independent PlayStation and Xbox reviews, honest comparisons, and gaming buying guides." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site}/about`} />
        <meta property="og:image" content={`${site}/og-image.svg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About NevaFind — Honest Reviews, Smarter Buying Decisions" />
        <meta name="twitter:description" content="Independent product reviews, rigorous comparisons, and buying guides that cut through the noise." />
        <meta name="twitter:image" content={`${site}/og-image.svg`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          '@id': `${site}/about#webpage`,
          name: 'About NevaFind',
          url: `${site}/about`,
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#organization` },
        })}</script>
      </Helmet>

      <main>

        {/* ── 1. HERO ── */}
        <section className="bg-primary py-24 md:py-32 px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={0}
              className="text-xs font-semibold uppercase tracking-widest text-accent mb-5"
            >
              {about.hero.eyebrow}
            </motion.p>
            <motion.h1
              variants={fadeUp} initial="hidden" animate="visible" custom={1}
              className="text-white leading-tight mb-6"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 5vw, 3.75rem)' }}
            >
              {about.hero.headline}
            </motion.h1>
            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={2}
              className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto"
            >
              {about.hero.subheadline}
            </motion.p>
          </div>
        </section>

        {/* ── 2. STATS BAR ── */}
        <section className="bg-accent py-10 px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <ContentListContext field="stats">
              {about.stats.map((stat, i) => (
                <motion.div
                  key={stat.id}
                  variants={fadeUp} initial="hidden" whileInView="visible"
                  viewport={{ once: true }} custom={i}
                >
                  <p
                    className="text-white text-3xl font-bold leading-none mb-1"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-white/80 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </ContentListContext>
          </div>
        </section>

        {/* ── 3. MISSION ── */}
        <section className="bg-background py-20 px-4">
          <div className="max-w-3xl mx-auto">
            <motion.h2
              variants={fadeIn} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="text-foreground mb-8"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              {about.mission.heading}
            </motion.h2>
            <ContentListContext field="body">
              {about.mission.body.map((item) => (
                <motion.p
                  key={item.id}
                  variants={fadeIn} initial="hidden" whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  className="text-muted-foreground text-lg leading-relaxed mb-5 last:mb-0"
                >
                  {item.text}
                </motion.p>
              ))}
            </ContentListContext>
          </div>
        </section>

        {/* ── 4. HOW WE TEST ── */}
        <section className="bg-muted py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <motion.h2
              variants={fadeIn} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="text-foreground mb-12 text-center"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              {about.process.heading}
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ContentListContext field="steps">
                {about.process.steps.map((step, i) => (
                  <motion.div
                    key={step.id}
                    variants={fadeUp} initial="hidden" whileInView="visible"
                    viewport={{ once: true, margin: '-40px' }} custom={i}
                    className="bg-card rounded-2xl p-8 border border-border flex flex-col gap-3"
                  >
                    <span
                      className="text-5xl font-bold text-accent leading-none"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {step.number}
                    </span>
                    <p className="font-semibold text-foreground text-lg">{step.title}</p>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </motion.div>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── 5. EDITORIAL STANDARDS ── */}
        <section className="bg-background py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <motion.h2
              variants={fadeIn} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="text-foreground mb-4 text-center"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              {about.standards.heading}
            </motion.h2>
            <motion.p
              variants={fadeIn} initial="hidden" whileInView="visible"
              viewport={{ once: true }}
              className="text-muted-foreground text-center max-w-xl mx-auto mb-12"
            >
              The rules we hold ourselves to — publicly, permanently.
            </motion.p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ContentListContext field="items">
                {about.standards.items.map((item, i) => {
                  const Icon = standardIcons[i % standardIcons.length];
                  return (
                    <motion.div
                      key={item.id}
                      variants={fadeUp} initial="hidden" whileInView="visible"
                      viewport={{ once: true, margin: '-40px' }} custom={i}
                      className="bg-card rounded-2xl p-8 border border-border flex flex-col gap-3"
                    >
                      <span className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                        <Icon size={18} className="text-accent" />
                      </span>
                      <p className="font-semibold text-foreground text-lg">{item.title}</p>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </motion.div>
                  );
                })}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── 6. EDITORIAL TEAM ── */}
        <section className="bg-muted py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              variants={fadeIn} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="text-foreground mb-4 text-center"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              {about.editorial.heading}
            </motion.h2>
            <motion.p
              variants={fadeIn} initial="hidden" whileInView="visible"
              viewport={{ once: true }}
              className="text-muted-foreground text-center text-lg leading-relaxed max-w-2xl mx-auto mb-14"
            >
              {about.editorial.intro}
            </motion.p>

            {/* Principles grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-14">
              <ContentListContext field="principles">
                {about.editorial.principles.map((item, i) => (
                  <motion.div
                    key={item.id}
                    variants={fadeUp} initial="hidden" whileInView="visible"
                    viewport={{ once: true, margin: '-40px' }} custom={i}
                    className="bg-card rounded-2xl p-7 border border-border flex flex-col gap-3"
                  >
                    <span className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={17} className="text-accent" />
                    </span>
                    <p className="font-semibold text-foreground text-base">{item.title}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </ContentListContext>
            </div>

            {/* Contributor callout */}
            <motion.div
              variants={fadeIn} initial="hidden" whileInView="visible"
              viewport={{ once: true }}
              className="bg-primary rounded-2xl px-10 py-10 text-center"
            >
              <p
                className="text-white mb-3"
                style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)' }}
              >
                {about.editorial.closingHeading}
              </p>
              <p className="text-white/70 leading-relaxed max-w-xl mx-auto">
                {about.editorial.closingBody}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── 7. CTA ── */}
        <section className="bg-primary py-24 px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <motion.h2
              variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true }} custom={0}
              className="text-white mb-4"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              {about.cta.heading}
            </motion.h2>
            <motion.p
              variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true }} custom={1}
              className="text-white/70 text-lg mb-8 leading-relaxed"
            >
              {about.cta.body}
            </motion.p>
            <motion.div
              variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true }} custom={2}
            >
              <a
                href={about.cta.buttonHref}
                className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-8 py-3 rounded-full hover:bg-accent/90 transition-colors duration-200"
              >
                {about.cta.buttonLabel}
              </a>
            </motion.div>
          </div>
        </section>

      </main>
    </>
  );
}
