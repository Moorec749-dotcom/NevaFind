import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from "react-router";
import { Search, Menu, X, Gamepad2 } from 'lucide-react';
import SearchDropdown from '@/components/SearchDropdown';
const navLinks = [{
  label: 'Home',
  href: '/',
  hash: false
}, {
  label: 'PlayStation',
  href: '/category/ps5-consoles',
  hash: false
}, {
  label: 'Xbox',
  href: '/category/xbox-series',
  hash: false
}, {
  label: 'PS Games',
  href: '/games/playstation',
  hash: false
}, {
  label: 'Xbox Games',
  href: '/games/xbox',
  hash: false
}, {
  label: 'Controllers',
  href: '/category/ps-controllers',
  hash: false
}, {
  label: 'Headsets',
  href: '/category/headsets',
  hash: false
}, {
  label: 'Deals',
  href: '/#deals',
  hash: true
}, {
  label: 'Contact',
  href: '/contact',
  hash: false
}];
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const searchRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location]);

  // Close search when clicking outside
  useEffect(() => {
    if (!searchOpen) return;
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [searchOpen]);
  return <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-card/95 backdrop-blur-md shadow-lg shadow-black/40 border-b border-border' : 'bg-background/90 backdrop-blur-sm border-b border-border'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={searchRef}>
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="shrink-0 flex items-center">
            <img src="/airo-assets/images/logo/horizontal/light" alt="NevaFind" className="block h-auto max-h-9 w-auto max-w-full object-contain" />
          </Link>

          {/* Center Nav — desktop */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5">
            {navLinks.map(link => link.hash ? <a key={link.href} href={link.href} className="relative px-3 py-1.5 text-sm font-medium text-foreground/60 hover:text-primary transition-colors duration-200 group">
                  {link.label}
                  <span className="absolute bottom-0 left-3 right-3 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a> : <Link key={link.href} to={link.href} className="relative px-3 py-1.5 text-sm font-medium text-foreground/60 hover:text-primary transition-colors duration-200 group">
                  {link.label}
                  <span className="absolute bottom-0 left-3 right-3 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </Link>)}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search" className="p-2 rounded-full text-foreground/50 hover:text-primary hover:bg-muted transition-colors duration-200">
              <Search size={18} />
            </button>
            <a href="/#deals" className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-background text-sm font-semibold hover:bg-primary/80 transition-colors duration-200">
              <Gamepad2 size={15} />
              View Deals
            </a>
            <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" className="lg:hidden p-2 rounded-full text-foreground/50 hover:text-primary hover:bg-muted transition-colors duration-200">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && <SearchDropdown onClose={() => setSearchOpen(false)} />}
      </div>

      {/* Mobile nav */}
      {mobileOpen && <div className="lg:hidden border-t border-border bg-card/95 backdrop-blur-md">
          <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map(link => link.hash ? <a key={link.href} href={link.href} className="px-3 py-2.5 text-sm font-medium text-foreground/60 hover:text-primary hover:bg-muted rounded-lg transition-colors duration-200">
                  {link.label}
                </a> : <Link key={link.href} to={link.href} className="px-3 py-2.5 text-sm font-medium text-foreground/60 hover:text-primary hover:bg-muted rounded-lg transition-colors duration-200">
                  {link.label}
                </Link>)}
            <a href="/#deals" className="mt-2 px-4 py-2.5 rounded-full bg-primary text-background text-sm font-semibold text-center hover:bg-primary/80 transition-colors duration-200">
              View Deals
            </a>
          </nav>
        </div>}
    </header>;
}
