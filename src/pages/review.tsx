import { useParams, Link } from "react-router";
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { ChevronRight, Check, X, ExternalLink, ArrowLeft } from 'lucide-react';
import { ContentListContext } from '@airo/content';
import { reviews } from 'virtual:content';
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 18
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
export default function ReviewPage() {
  const {
    slug
  } = useParams<{
    slug: string;
  }>();
  const site = 'https://nevafind.com';
  return <main>
      <ContentListContext field="reviews">
        {reviews.map(review => <div key={review.id} className={review.slug === slug ? 'block' : 'hidden'}>
            <Helmet>
              <title>{review.name} Review — NevaFind</title>
              <meta name="description" content={review.summary.slice(0, 158)} />
              <link rel="canonical" href={`${site}/reviews/${review.slug}`} />
              <meta property="og:title" content={`${review.name} Review — NevaFind`} />
              <meta property="og:description" content={review.tagline} />
              <meta property="og:type" content="article" />
              <meta property="og:url" content={`${site}/reviews/${review.slug}`} />
              <meta property="og:image" content={`${site}/airo-assets/images/pages/og-image`} />
              <meta name="twitter:card" content="summary_large_image" />
              <meta name="twitter:title" content={`${review.name} Review — NevaFind`} />
              <meta name="twitter:description" content={review.tagline} />
              <meta name="twitter:image" content={`${site}/airo-assets/images/pages/og-image`} />
              <script type="application/ld+json">{JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Review',
              '@id': `${site}/reviews/${review.slug}#review`,
              name: `${review.name} Review`,
              description: review.tagline,
              url: `${site}/reviews/${review.slug}`,
              itemReviewed: {
                '@type': 'Product',
                name: review.name
              },
              isPartOf: {
                '@id': `${site}/#website`
              },
              publisher: {
                '@id': `${site}/#organization`
              }
            })}</script>
            </Helmet>

            {/* ── HERO ── */}
            <section className="bg-background border-b border-border">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-0">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6">
                  <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
                  <ChevronRight size={11} />
                  <Link to={`/category/${review.categorySlug}`} className="hover:text-foreground transition-colors">
                    {review.categoryName}
                  </Link>
                  <ChevronRight size={11} />
                  <span className="text-foreground font-medium line-clamp-1">{review.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start pb-10">
                  {/* Left: text */}
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-accent text-white text-xs font-semibold">
                        {review.verdict}
                      </span>
                      <span className="text-xs text-muted-foreground">Updated {review.updatedDate}</span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight" style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                      {review.name}
                    </h1>

                    <p className="text-lg text-muted-foreground italic leading-relaxed">
                      {review.tagline}
                    </p>

                    {/* Overall score */}
                    <div className="flex items-center gap-4 p-4 bg-muted rounded-xl">
                      <div className="flex flex-col items-center justify-center w-16 h-16 rounded-full bg-accent text-white shrink-0">
                        <span className="text-2xl font-bold leading-none" style={{
                      fontFamily: 'var(--font-heading)'
                    }}>
                          {review.rating}
                        </span>
                        <span className="text-xs opacity-80">/ 5</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-foreground">NevaFind Score</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Based on <span>{review.reviewCount.toLocaleString()}</span> verified reviews
                        </p>
                      </div>
                    </div>

                    {/* Price + CTA */}
                    <div className="flex items-center gap-4">
                      <span className="text-3xl font-bold text-foreground" style={{
                    fontFamily: 'var(--font-heading)'
                  }}>
                        {review.price}
                      </span>
                      <a href={review.buyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors duration-200">
                        Check Price <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>

                  {/* Right: hero image */}
                  <motion.div initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.6,
                ease: 'easeOut' as const
              }} className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl">
                    <img src={review.heroImage} alt={review.name} className="w-full h-full object-cover" loading="eager" fetchPriority="high" width={600} height={450} />
                  </motion.div>
                </div>
              </div>
            </section>

            {/* ── BODY ── */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
              {/* Main column */}
              <div className="lg:col-span-2 flex flex-col gap-10">

                {/* Summary */}
                <motion.section initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              ease: 'easeOut' as const
            }} aria-labelledby="summary-heading">
                  <h2 id="summary-heading" className="text-xl font-bold text-foreground mb-4" style={{
                fontFamily: 'var(--font-heading)'
              }}>
                    Our Verdict
                  </h2>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {review.summary}
                  </p>
                </motion.section>

                {/* Pros & Cons */}
                <motion.section initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              ease: 'easeOut' as const
            }} aria-labelledby="pros-cons-heading">
                  <h2 id="pros-cons-heading" className="text-xl font-bold text-foreground mb-5" style={{
                fontFamily: 'var(--font-heading)'
              }}>
                    Pros &amp; Cons
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Pros */}
                    <div className="bg-card border border-border rounded-xl p-5">
                      <p className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-green-500/15 flex items-center justify-center">
                          <Check size={12} className="text-green-600" />
                        </span>
                        What we love
                      </p>
                      <ul className="flex flex-col gap-2.5">
                        <ContentListContext field="pros">
                          {review.pros.map(pro => <li key={pro.id} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                              <Check size={14} className="text-green-500 mt-0.5 shrink-0" />
                              <span>{pro.text}</span>
                            </li>)}
                        </ContentListContext>
                      </ul>
                    </div>
                    {/* Cons */}
                    <div className="bg-card border border-border rounded-xl p-5">
                      <p className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-red-500/15 flex items-center justify-center">
                          <X size={12} className="text-red-500" />
                        </span>
                        Watch out for
                      </p>
                      <ul className="flex flex-col gap-2.5">
                        <ContentListContext field="cons">
                          {review.cons.map(con => <li key={con.id} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                              <X size={14} className="text-red-400 mt-0.5 shrink-0" />
                              <span>{con.text}</span>
                            </li>)}
                        </ContentListContext>
                      </ul>
                    </div>
                  </div>
                </motion.section>

                {/* Performance scores */}
                <motion.section initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              ease: 'easeOut' as const
            }} aria-labelledby="scores-heading">
                  <h2 id="scores-heading" className="text-xl font-bold text-foreground mb-5" style={{
                fontFamily: 'var(--font-heading)'
              }}>
                    Performance Breakdown
                  </h2>
                  <div className="bg-card border border-border rounded-xl p-6 flex flex-col gap-5">
                    <ContentListContext field="scores">
                      {review.scores.map((item, i) => <motion.div key={item.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{
                    once: true
                  }} className="flex flex-col gap-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-foreground">{item.label}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                              <motion.div className="h-full bg-accent rounded-full" initial={{
                          width: 0
                        }} whileInView={{
                          width: `${item.score / 10 * 100}%`
                        }} viewport={{
                          once: true
                        }} transition={{
                          duration: 0.7,
                          ease: 'easeOut' as const
                        }} />
                            </div>
                            <span className="text-sm font-bold text-foreground w-8 text-right">{item.score}</span>
                          </div>
                        </motion.div>)}
                    </ContentListContext>
                  </div>
                </motion.section>
              </div>

              {/* Sidebar */}
              <aside className="flex flex-col gap-6">
                {/* Specs */}
                <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              ease: 'easeOut' as const
            }} className="bg-card border border-border rounded-xl p-5">
                  <h3 className="text-base font-bold text-foreground mb-4" style={{
                fontFamily: 'var(--font-heading)'
              }}>
                    Key Specs
                  </h3>
                  <dl className="flex flex-col gap-3">
                    <ContentListContext field="specs">
                      {review.specs.map(spec => <div key={spec.id} className="flex flex-col gap-0.5 pb-3 border-b border-border last:border-0 last:pb-0">
                          <dt className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            {spec.label}
                          </dt>
                          <dd className="text-sm font-medium text-foreground">{spec.value}</dd>
                        </div>)}
                    </ContentListContext>
                  </dl>
                </motion.div>

                {/* Buy CTA */}
                <div className="bg-accent/10 border border-accent/20 rounded-xl p-5 flex flex-col gap-3">
                  <p className="text-sm font-bold text-foreground">Ready to buy?</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    We earn a small commission on purchases — at no extra cost to you. It helps keep NevaFind independent.
                  </p>
                  <a href={review.buyUrl} target="_blank" rel="noopener noreferrer" className="w-full text-center px-4 py-2.5 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors duration-200 flex items-center justify-center gap-2">
                    Check Best Price <ExternalLink size={13} />
                  </a>
                </div>

                {/* Back to category */}
                <Link to={`/category/${review.categorySlug}`} className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  <ArrowLeft size={14} />
                  Back to <span>{review.categoryName}</span>
                </Link>
              </aside>
            </div>
          </div>)}
      </ContentListContext>
    </main>;
}
