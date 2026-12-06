import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { SITE_INFO } from '../data/siteContent';

const NAV_ITEMS = [
  { to: '/', label: 'Home', mobileLabel: 'Home', end: true },
  { to: '/offerings', label: 'Offerings', mobileLabel: 'Offerings' },
  { to: '/testimonials', label: 'Testimonials', mobileLabel: 'Testimonials' },
  { to: '/resources', label: 'Resources', mobileLabel: 'Resources & Connect' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className="sticky top-0 md:static z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-5xl mx-auto px-lg lg:px-xl py-md md:py-lg flex items-center justify-between gap-sm md:gap-lg">
        <Link
          to="/"
          className="font-headline italic text-headline-md text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
        >
          {SITE_INFO.brandName}
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-xl">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive
                  ? 'font-label text-label-lg text-light-primary border-b border-light-primary pb-xs'
                  : 'font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-press'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/resources#connect"
          className="hidden md:inline-flex whitespace-nowrap shrink-0 items-center justify-center bg-light-primary text-light-on-primary rounded-full px-lg py-sm font-label text-label-lg transition-colors duration-press ease-press hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <span>Let’s Connect</span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          {mobileMenuOpen ? (
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-lg py-md flex flex-col gap-md"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive
                  ? 'font-label text-label-lg text-light-primary'
                  : 'font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-press'
              }
            >
              {item.mobileLabel}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
