import { Link } from "react-router";
import { Gamepad2 } from 'lucide-react';
const playstationLinks = [{
  label: 'PS5 & PS5 Pro',
  href: '/category/ps5-consoles',
  external: false
}, {
  label: 'PS4 & PS4 Pro',
  href: '/category/ps4',
  external: false
}, {
  label: 'PlayStation Games',
  href: '/games/playstation',
  external: false
}, {
  label: 'PS Controllers',
  href: '/category/ps-controllers',
  external: false
}];
const xboxLinks = [{
  label: 'Xbox Series X & Series S',
  href: '/category/xbox-series',
  external: false
}, {
  label: 'Xbox Games',
  href: '/games/xbox',
  external: false
}, {
  label: 'Xbox Controllers',
  href: '/category/xbox-controllers',
  external: false
}, {
  label: 'Xbox Accessories',
  href: '/category/accessories',
  external: false
}];
const moreLinks = [{
  label: 'Headsets',
  href: '/category/headsets',
  external: false
}, {
  label: 'Storage & SSD',
  href: '/category/storage',
  external: false
}, {
  label: 'All Categories',
  href: '/category',
  external: false
}, {
  label: 'Gaming Deals',
  href: '/#deals',
  external: true
}];
const companyLinks = [{
  label: 'About NevaFind',
  href: '/about',
  external: false
}, {
  label: 'Buying Guides',
  href: '/guides',
  external: false
}, {
  label: 'Editorial Standards',
  href: '/about',
  external: false
}, {
  label: 'Contact Us',
  href: '/about',
  external: false
}];
type NavLink = {
  label: string;
  href: string;
  external: boolean;
};
function FooterLink({
  link
}: {
  link: NavLink;
}) {
  const cls = 'text-sm text-muted-foreground hover:text-primary transition-colors duration-200';
  if (link.external) {
    return <a href={link.href} className={cls}>
        {link.label}
      </a>;
  }
  return <Link to={link.href} className={cls}>
      {link.label}
    </Link>;
}
export default function Footer() {
  return <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-4">
            <Link to="/" className="inline-flex items-center gap-2">
              <img src="/airo-assets/images/logo/horizontal/light" alt="NevaFind" className="block h-auto max-h-9 w-auto max-w-full object-contain" />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Expert PlayStation and Xbox picks, honest reviews, and the best gaming deals — curated for every type of gamer.
            </p>
            <div className="flex items-center gap-2 mt-1">
              <Gamepad2 size={14} className="text-primary" />
              <p className="text-xs text-muted-foreground">
                Affiliate links disclosed. No paid rankings. Ever.
              </p>
            </div>
          </div>

          {/* PlayStation */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">
              PlayStation
            </h3>
            <nav aria-label="Footer PlayStation links" className="flex flex-col gap-2">
              {playstationLinks.map(link => <FooterLink key={link.href + link.label} link={link} />)}
            </nav>
          </div>

          {/* Xbox */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">
              Xbox
            </h3>
            <nav aria-label="Footer Xbox links" className="flex flex-col gap-2">
              {xboxLinks.map(link => <FooterLink key={link.href + link.label} link={link} />)}
            </nav>
          </div>

          {/* More */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">
              More
            </h3>
            <nav aria-label="Footer more links" className="flex flex-col gap-2">
              {moreLinks.map(link => <FooterLink key={link.href + link.label} link={link} />)}
            </nav>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">
              Company
            </h3>
            <nav aria-label="Footer company links" className="flex flex-col gap-2">
              {companyLinks.map(link => <FooterLink key={link.href + link.label} link={link} />)}
            </nav>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} NevaFind. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link to="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>;
}
