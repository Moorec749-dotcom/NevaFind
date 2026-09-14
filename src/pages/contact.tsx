import { useState, type FormEvent } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Send, CheckCircle, AlertCircle, Mail, MessageSquare, User } from 'lucide-react';
import { ContentListContext } from '@airo/content';
import { contact } from 'virtual:content';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const site = 'https://nevafind.com';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.1, ease: 'easeOut' as const },
  }),
};

const iconMap: Record<string, React.ReactNode> = {
  'card-general': <MessageSquare size={20} />,
  'card-links': <Mail size={20} />,
  'card-partnerships': <User size={20} />,
};

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    const formData = new FormData(form);
    if (formData.get('_gotcha')) return;

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const topic = String(formData.get('topic') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    setStatus('sending');
    setErrorMsg('');

    try {
      // Field mapping: only the message textarea goes in messages_attributes[0].body.
      // All other fields (topic dropdown) go in conversation.data as { "Label": value } pairs.
      const res = await fetch('/api/contact/contact-us', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: message || 'New contact form submission' }],
            data: {
              __gd_contact_form_title: contact.form.title,
              'Topic': topic,
            },
          },
          user: { email, name },
        }),
      });

      const json = await res.json();
      if (json.success) {
        setStatus('success');
        form.reset();
      } else {
        throw new Error(json.error || 'Something went wrong.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  return (
    <>
      <Helmet>
        <title>Contact Us — NevaFind Gaming</title>
        <meta
          name="description"
          content="Get in touch with the NevaFind team. Questions about gaming deals, affiliate links, or site feedback — we'd love to hear from you."
        />
        <link rel="canonical" href={`${site}/contact`} />
        <meta property="og:title" content="Contact Us — NevaFind Gaming" />
        <meta
          property="og:description"
          content="Get in touch with the NevaFind team. Questions about gaming deals, affiliate links, or site feedback — we'd love to hear from you."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site}/contact`} />
        <meta property="og:image" content={`${site}/airo-assets/images/pages/og-image`} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="NevaFind" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@NevaFind" />
        <meta name="twitter:title" content="Contact Us — NevaFind Gaming" />
        <meta
          name="twitter:description"
          content="Get in touch with the NevaFind team. Questions about gaming deals, affiliate links, or site feedback."
        />
        <meta name="twitter:image" content={`${site}/airo-assets/images/pages/og-image`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          '@id': `${site}/contact#webpage`,
          name: 'Contact NevaFind',
          url: `${site}/contact`,
          description: 'Contact the NevaFind team with questions about gaming deals or site feedback.',
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#organization` },
        })}</script>
      </Helmet>

      <main>
        {/* ── HERO ── */}
        <section className="relative overflow-hidden bg-background py-20 lg:py-28">
          {/* Neon grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
          <div
            className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
            style={{ background: 'hsl(var(--primary))' }}
          />
          <div
            className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-8 blur-3xl pointer-events-none"
            style={{ background: 'hsl(var(--accent))' }}
          />

          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
              <span
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border mb-5"
                style={{
                  background: 'hsl(var(--primary)/0.1)',
                  borderColor: 'hsl(var(--primary)/0.3)',
                  color: 'hsl(var(--primary))',
                }}
              >
                <Mail size={12} />
                <span>{contact.hero.eyebrow}</span>
              </span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
              className="text-4xl sm:text-5xl font-black text-foreground mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <span>{contact.hero.title}</span>{' '}
              <span style={{ color: 'hsl(var(--primary))' }}>{contact.hero.titleHighlight}</span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={2}
              className="text-lg text-muted-foreground max-w-xl mx-auto"
            >
              {contact.hero.subtitle}
            </motion.p>
          </div>
        </section>

        {/* ── FORM + INFO ── */}
        <section className="bg-background pb-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">

              {/* Left — info cards */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={0}
                className="lg:col-span-2 flex flex-col gap-5"
              >
                <ContentListContext field="infoCards">
                  {contact.infoCards.map((card) => (
                    <div
                      key={card.id}
                      className="flex gap-4 p-5 rounded-2xl border border-border bg-card"
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: `hsl(var(--${card.color})/0.12)`,
                          color: `hsl(var(--${card.color}))`,
                        }}
                      >
                        {iconMap[card.id]}
                      </div>
                      <div>
                        <p
                          className="font-bold text-foreground text-sm mb-1"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {card.title}
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{card.body}</p>
                      </div>
                    </div>
                  ))}
                </ContentListContext>
              </motion.div>

              {/* Right — form */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={1}
                className="lg:col-span-3"
              >
                <div className="rounded-2xl border border-border bg-card p-8">
                  {status === 'success' ? (
                    <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center"
                        style={{ background: 'hsl(var(--primary)/0.12)' }}
                      >
                        <CheckCircle size={32} style={{ color: 'hsl(var(--primary))' }} />
                      </div>
                      <h2
                        className="text-2xl font-black text-foreground"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {contact.form.successTitle}
                      </h2>
                      <p className="text-muted-foreground max-w-sm">
                        {contact.form.successBody}
                      </p>
                      <button
                        onClick={() => setStatus('idle')}
                        className="mt-2 text-sm font-semibold transition-colors"
                        style={{ color: 'hsl(var(--primary))' }}
                      >
                        {contact.form.successReset}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                      {/* Honeypot — never included in POST body */}
                      <input
                        type="text"
                        name="_gotcha"
                        tabIndex={-1}
                        autoComplete="off"
                        style={{ position: 'absolute', left: '-9999px' }}
                        aria-hidden="true"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Name */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="contact-name" className="text-sm font-semibold text-foreground">
                            Name
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            placeholder={contact.form.namePlaceholder}
                            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                          />
                        </div>

                        {/* Email */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="contact-email" className="text-sm font-semibold text-foreground">
                            Email <span className="text-destructive">*</span>
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            placeholder={contact.form.emailPlaceholder}
                            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                          />
                        </div>
                      </div>

                      {/* Topic */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-topic" className="text-sm font-semibold text-foreground">
                          Topic
                        </label>
                        <select
                          id="contact-topic"
                          name="topic"
                          required
                          defaultValue=""
                          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all appearance-none"
                        >
                          <option value="" disabled>Select a topic…</option>
                          <option value="General Question">General Question</option>
                          <option value="Broken or Incorrect Link">Broken or Incorrect Link</option>
                          <option value="Product Suggestion">Product Suggestion</option>
                          <option value="Partnership Inquiry">Partnership Inquiry</option>
                          <option value="Site Feedback">Site Feedback</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      {/* Message */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-message" className="text-sm font-semibold text-foreground">
                          Message <span className="text-destructive">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          required
                          rows={5}
                          placeholder={contact.form.messagePlaceholder}
                          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all resize-none"
                        />
                      </div>

                      {/* Error */}
                      {status === 'error' && (
                        <div
                          role="alert"
                          className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm border"
                          style={{
                            background: 'hsl(var(--destructive)/0.08)',
                            borderColor: 'hsl(var(--destructive)/0.3)',
                            color: 'hsl(var(--destructive))',
                          }}
                        >
                          <AlertCircle size={15} className="shrink-0" />
                          {errorMsg}
                        </div>
                      )}

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl font-bold text-sm text-background transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                        style={{
                          background: status === 'sending'
                            ? 'hsl(var(--primary)/0.6)'
                            : 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)/0.75))',
                        }}
                      >
                        {status === 'sending' ? (
                          <>
                            <span className="w-4 h-4 border-2 border-background/40 border-t-background rounded-full animate-spin" />
                            <span>{contact.form.sendingLabel}</span>
                          </>
                        ) : (
                          <>
                            <Send size={15} />
                            <span>{contact.form.submitLabel}</span>
                          </>
                        )}
                      </button>

                      <p className="text-xs text-muted-foreground text-center">
                        {contact.form.responseTime}
                      </p>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
