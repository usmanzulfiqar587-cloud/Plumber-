import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { Logo } from './Logo';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact Us', href: '#contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/98 backdrop-blur-md border-b border-slate-200 shadow-[0_2px_16px_rgba(16,36,58,0.06)]'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#home"
          className="shrink-0 focus-visible:outline-offset-4 rounded-lg"
          aria-label="TRUST FLOW PLUMBER Home"
          onClick={() => setMenuOpen(false)}
        >
          <Logo variant="light" compact />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6 text-[14px] font-medium text-[#10243A]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 text-slate-700 hover:text-[#1769AA] transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#1769AA] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneTel}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF8A24] hover:bg-[#E87612] text-[#10243A] font-display font-bold text-[13.5px] sm:text-[14px] tracking-wide px-4 sm:px-5 py-2.5 min-h-[44px] whitespace-nowrap shrink-0 transition-colors shadow-sm"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>CALL NOW</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#10243A] hover:bg-[#F4F7FA] transition-colors shrink-0"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="xl:hidden bg-white border-t border-slate-200 shadow-lg"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col divide-y divide-slate-100"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-[15px] font-medium text-[#10243A] hover:text-[#1769AA] transition-colors min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <a
                href={BUSINESS_INFO.phoneTel}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF8A24] hover:bg-[#E87612] text-[#10243A] font-display font-bold text-[14px] px-5 py-3 min-h-[46px] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">CALL NOW: {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#10243A] hover:bg-[#1B3654] text-white font-display font-semibold text-[14px] px-5 py-3 min-h-[46px] transition-colors"
              >
                <span>WHATSAPP US</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
