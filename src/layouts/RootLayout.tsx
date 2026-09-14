import { Helmet } from '@dr.pogodin/react-helmet';
import { type ReactElement } from 'react';
import { ScrollRestoration } from "react-router";
import Footer from '@/layouts/parts/Footer';
import Header from '@/layouts/parts/Header';
import Website from '@/layouts/Website';
import GoogleAnalytics from '@/components/GoogleAnalytics';

/**
 * Root layout component that wraps all pages with consistent header and footer.
 *
 * To customize the header or footer, directly edit the Header.tsx and Footer.tsx
 * files in the layouts/parts directory.
 *
 * Site-wide <title> and <meta> live in the <Helmet> below. Individual pages can
 * override them by rendering their own <Helmet> — last-mounted wins.
 */
interface RootLayoutProps {
  children: ReactElement;
}
export default function RootLayout({
  children
}: RootLayoutProps) {
  return <Website>
      <GoogleAnalytics />
      <Helmet>
        <title>NevaFind — Find Better. Buy Smarter.</title>
        <meta name="description" content="Honest reviews, expert comparisons, and curated picks across Home, Beauty, Electronics, Kitchen, Fashion, Pets, Gifts, and Travel." />
        <meta property="og:site_name" content="NevaFind" />
        <meta property="og:image" content="https://nevafind.com/airo-assets/images/pages/og-image" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@NevaFind" />
        <meta name="twitter:image" content="https://nevafind.com/airo-assets/images/pages/og-image" />
      </Helmet>
      <ScrollRestoration getKey={location => location.pathname} />
      <Header />
      {children}
      <Footer />
    </Website>;
}
