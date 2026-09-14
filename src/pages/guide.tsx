import { useParams, Link } from "react-router";
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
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
export default function GuidePage() {
  const {
    slug
  } = useParams<{
    slug: string;
  }>();
  return <main>
      <ContentListContext field="guides">
        {guides.map(guide => <div key={guide.id} className={guide.slug === slug ? 'block' : 'hidden'}>

            {/* SEO Head */}
            <Helmet>
              <title>{guide.title + ' — NevaFind'}</title>
              <meta name="description" content={guide.subtitle} />
              <link rel="canonical" href={`${site}/guides/${guide.slug}`} />
              <meta property="og:title" content={guide.title + ' — NevaFind'} />
              <meta property="og:description" content={guide.subtitle} />
              <meta property="og:type" content="article" />
              <meta property="og:url" content={`${site}/guides/${guide.slug}`} />
              <meta property="og:image" content={`${site}/airo-assets/images/pages/og-image`} />
              <meta property="og:image:type" content="image/png" />
              <meta property="og:image:width" content="1200" />
              <meta property="og:image:height" content="630" />
              <meta property="og:site_name" content="NevaFind" />
              <meta name="twitter:card" content="summary_large_image" />
              <meta name="twitter:site" content="@NevaFind" />
              <meta name="twitter:title" content={guide.title + ' — NevaFind'} />
              <meta name="twitter:description" content={guide.subtitle} />
              <meta name="twitter:image" content={`${site}/airo-assets/images/pages/og-image`} />
              <script type="application/ld+json">{JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Article',
              '@id': `${site}/guides/${guide.slug}#article`,
              headline: guide.title,
              description: guide.subtitle,
              url: `${site}/guides/${guide.slug}`,
              dateModified: guide.updatedDate,
              isPartOf: {
                '@id': `${site}/#website`
              },
              publisher: {
                '@id': `${site}/#organization`
              }
            })}</script>
            </Helmet>

            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="bg-background border-b border-border px-4 py-3">
              <ol className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
                <li>
                  <Link to="/" className="hover:text-foreground transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-border">›</li>
                <li>
                  <Link to={'/category/' + guide.categorySlug} className="hover:text-foreground transition-colors">
                    {guide.categoryName}
                  </Link>
                </li>
                <li aria-hidden="true" className="text-border">›</li>
                <li className="text-foreground font-medium truncate max-w-[200px]">
                  {guide.title}
                </li>
              </ol>
            </nav>

            {/* Hero */}
            <section className="bg-primary py-16 px-4 overflow-hidden">
              <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10">
                {/* Text side */}
                <div className="flex-1 min-w-0">
                  <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp} className="mb-3">
                    <span className="inline-block text-xs font-semibold uppercase tracking-wide text-accent bg-accent/20 rounded-full px-3 py-1">
                      {guide.categoryName}
                    </span>
                  </motion.div>

                  <motion.h1 initial="hidden" animate="visible" custom={1} variants={fadeUp} style={{
                fontFamily: 'var(--font-heading)'
              }} className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4 leading-tight">
                    {guide.title}
                  </motion.h1>

                  <motion.p initial="hidden" animate="visible" custom={2} variants={fadeUp} className="text-lg text-primary-foreground/80 mb-6">
                    {guide.subtitle}
                  </motion.p>

                  <motion.div initial="hidden" animate="visible" custom={3} variants={fadeUp} className="flex items-center gap-4 text-sm text-primary-foreground/60">
                    <span>Updated </span>
                    <time dateTime={guide.updatedDate} className="font-medium text-primary-foreground/80">
                      {guide.updatedDate}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readTime}</span>
                  </motion.div>
                </div>

                {/* Hero image — hidden on mobile */}
                <div className="hidden lg:block flex-shrink-0 w-96 rounded-2xl overflow-hidden shadow-2xl">
                  <img src={guide.heroImage} alt={guide.title} width={384} height={256} loading="eager" fetchPriority="high" className="w-full h-64 object-cover" />
                </div>
              </div>
            </section>

            {/* Intro */}
            <section className="bg-background py-12 px-4">
              <div className="max-w-3xl mx-auto">
                <p className="text-base md:text-lg text-foreground leading-relaxed">
                  {guide.intro}
                </p>
              </div>
            </section>

            {/* Top Picks */}
            <section className="bg-muted/30 py-14 px-4">
              <div className="max-w-4xl mx-auto">
                <h2 style={{
              fontFamily: 'var(--font-heading)'
            }} className="text-2xl md:text-3xl font-bold text-foreground mb-8">
                  Our Top Picks
                </h2>

                <ContentListContext field="picks">
                  <div className="flex flex-col gap-6">
                    {guide.picks.map((pick, pi) => <motion.div key={pick.id} initial="hidden" animate="visible" custom={pi} variants={fadeUp} className="bg-card rounded-2xl border border-border p-5 flex flex-col md:flex-row gap-5 items-start">
                        {/* Rank */}
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                          <span className="text-xl font-bold text-accent">
                            {pick.rank}
                          </span>
                        </div>

                        {/* Product image */}
                        <div className="flex-shrink-0">
                          <img src={pick.image} alt={pick.name} width={128} height={96} loading="lazy" fetchPriority="auto" className="w-32 h-24 object-cover rounded-xl" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          {/* Verdict badge */}
                          <span className="inline-block text-xs font-semibold uppercase tracking-wide text-accent bg-accent/10 rounded-full px-3 py-1 mb-2">
                            {pick.verdict}
                          </span>

                          {/* Name */}
                          <h3 style={{
                      fontFamily: 'var(--font-heading)'
                    }} className="text-lg font-bold text-card-foreground mb-1">
                            {pick.name}
                          </h3>

                          {/* Price + rating row */}
                          <div className="flex items-center gap-4 mb-2">
                            <span className="text-sm font-semibold text-foreground">
                              {pick.price}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              <span>{pick.rating}</span>
                              <span> / 5</span>
                            </span>
                          </div>

                          {/* Summary */}
                          <p className="text-sm text-muted-foreground mb-3">
                            {pick.summary}
                          </p>

                          {/* CTA */}
                          <a href={pick.href} target={pick.href.startsWith('http') ? '_blank' : undefined} rel={pick.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="text-sm font-semibold text-accent hover:underline">
                            {pick.href.startsWith('http') ? 'Check current price →' : 'Read full review →'}
                          </a>
                        </div>
                      </motion.div>)}
                  </div>
                </ContentListContext>
              </div>
            </section>

            {/* Comparison Table */}
            <section className="bg-background py-14 px-4">
              <div className="max-w-4xl mx-auto">
                <h2 style={{
              fontFamily: 'var(--font-heading)'
            }} className="text-2xl md:text-3xl font-bold text-foreground mb-8">
                  Side-by-Side Comparison
                </h2>

                <div className="bg-card rounded-xl overflow-hidden border border-border">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-muted/60">
                        <th className="text-left px-4 py-3 font-semibold text-foreground border-b border-border">
                          Feature
                        </th>
                        <ContentListContext field="picks">
                          {guide.picks.map(pick => <th key={pick.id} className="text-left px-4 py-3 font-semibold text-foreground border-b border-border">
                              {pick.name}
                            </th>)}
                        </ContentListContext>
                      </tr>
                    </thead>
                    <tbody>
                      <ContentListContext field="comparisonRows">
                        {guide.comparisonRows.map((row, ri) => <tr key={row.id} className={ri % 2 === 1 ? 'bg-muted/50' : 'bg-card'}>
                            <td className="px-4 py-3 font-medium text-foreground border-b border-border/50">
                              {row.feature}
                            </td>
                            {row.values.map((val, vi) => <td key={vi} className="px-4 py-3 text-muted-foreground border-b border-border/50">
                                {val}
                              </td>)}
                          </tr>)}
                      </ContentListContext>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* CTA Strip */}
            <section className="bg-background pb-16 px-4">
              <div className="max-w-4xl mx-auto">
                <div className="bg-accent/10 border border-accent/20 rounded-2xl py-10 px-6 text-center">
                  <p className="text-base text-muted-foreground mb-4">
                    Ready to shop?
                  </p>
                  <Link to={'/category/' + guide.categorySlug} className="inline-block text-base font-semibold text-accent hover:underline">
                    <span>Explore all </span>
                    <span>{guide.categoryName}</span>
                    <span> products →</span>
                  </Link>
                </div>
              </div>
            </section>

          </div>)}
      </ContentListContext>
    </main>;
}
