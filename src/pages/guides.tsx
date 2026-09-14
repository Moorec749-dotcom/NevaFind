import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Link } from "react-router";
import { ContentListContext } from '@airo/content';
import { guides } from 'virtual:content';
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24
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
const site = 'https://nevafind.com';
export default function GuidesPage() {
  return <main>
      <Helmet>
        <title>Gaming Buying Guides — NevaFind</title>
        <meta name="description" content="PlayStation and Xbox buying guides — PS5, Xbox Series X, controllers, headsets, storage, and accessories. Expert picks to help you game smarter." />
        <link rel="canonical" href={`${site}/guides`} />
        <meta property="og:title" content="Gaming Buying Guides — NevaFind" />
        <meta property="og:description" content="PlayStation and Xbox buying guides — PS5, Xbox Series X, controllers, headsets, storage, and accessories. Expert picks to help you game smarter." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site}/guides`} />
        <meta property="og:image" content={`${site}/airo-assets/images/pages/og-image`} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="NevaFind" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@NevaFind" />
        <meta name="twitter:title" content="Gaming Buying Guides — NevaFind" />
        <meta name="twitter:description" content="PlayStation and Xbox buying guides — PS5, Xbox Series X, controllers, headsets, storage, and accessories." />
        <meta name="twitter:image" content={`${site}/airo-assets/images/pages/og-image`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${site}/guides#webpage`,
          name: 'Buying Guides — NevaFind',
          url: `${site}/guides`,
          description: 'Expert buying guides with in-depth comparisons and curated picks from our editors.',
          isPartOf: {
            '@id': `${site}/#website`
          },
          about: {
            '@id': `${site}/#organization`
          }
        })}</script>
      </Helmet>

      {/* Hero */}
      <section className="bg-primary py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1 initial="hidden" animate="visible" custom={0} variants={fadeUp} style={{
          fontFamily: 'var(--font-heading)'
        }} className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Buying Guides
          </motion.h1>
          <motion.p initial="hidden" animate="visible" custom={1} variants={fadeUp} className="text-lg text-primary-foreground/80">
            In-depth comparisons and curated picks from our editors.
          </motion.p>
        </div>
      </section>

      {/* Guide Cards Grid */}
      {/* Ad slot — insert AdSense <ins> tag here when ready */}
      <div data-ad-slot="guides-top" aria-hidden="true" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4" />

      <section className="bg-background py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ContentListContext field="guides">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {guides.map((guide, i) => <motion.div key={guide.id} initial="hidden" animate="visible" custom={i} variants={fadeUp}>
                  <Link to={'/guides/' + guide.slug} className="group block bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    {/* Hero image */}
                    <div className="aspect-[16/9] overflow-hidden">
                      <img src={guide.heroImage} alt={guide.title} width={640} height={360} loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'auto'} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>

                    {/* Card body */}
                    <div className="p-6 flex flex-col gap-3">
                      {/* Category badge */}
                      <span className="inline-block self-start text-xs font-semibold uppercase tracking-wide text-accent bg-accent/10 rounded-full px-3 py-1">
                        {guide.categoryName}
                      </span>

                      {/* Title */}
                      <h2 style={{
                    fontFamily: 'var(--font-heading)'
                  }} className="text-xl font-bold text-card-foreground leading-snug">
                        {guide.title}
                      </h2>

                      {/* Subtitle */}
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {guide.subtitle}
                      </p>

                      {/* Read time + CTA row */}
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-muted-foreground bg-muted rounded-full px-3 py-1">
                          {guide.readTime}
                        </span>
                        <span className="text-sm font-semibold text-accent group-hover:underline">
                          Read Guide →
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>)}
            </div>
          </ContentListContext>
        </div>
      </section>
    </main>;
}
