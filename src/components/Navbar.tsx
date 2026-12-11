import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#research', label: 'Research' },
  { href: '#skills', label: 'Skills' },
  { href: '#interests', label: 'Interests' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#hero"
          className="font-headline text-[20px] leading-[28px] font-semibold text-light-primary tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
        >
          {PORTFOLIO_DATA.name}
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-[14px] leading-[20px] font-semibold tracking-[0.15px] text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-[14px] leading-[20px] font-semibold tracking-[0.15px] transition-colors duration-150 ease-out hover:bg-light-primary-container whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-6 py-4"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 font-label text-[14px] leading-[20px] font-semibold text-light-on-surface hover:text-light-primary"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="py-2 font-label text-[14px] leading-[20px] font-semibold text-light-primary"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
