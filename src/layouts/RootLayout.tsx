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
        <meta name="description" content="Explore modern consoles, classic systems and PC gear, games and buying guides." />
        <meta property="og:site_name" content="NevaFind" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <ScrollRestoration getKey={location => location.pathname} />
      <Header />
      {children}
      <Footer />
    </Website>;
}
