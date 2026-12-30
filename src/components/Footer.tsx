import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { Logo } from './Logo';

interface FooterProps {
  onOpenOwnerStudio: () => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact Us', href: '#contact' },
];

export function Footer({ onOpenOwnerStudio }: FooterProps) {
  return (
    <footer className="bg-[#10243A] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <a href="#home" aria-label="TRUST FLOW PLUMBER Home" className="inline-block">
              <Logo variant="dark" />
            </a>
            <p className="mt-4 font-display font-medium text-[15px] text-sky-200">
              &ldquo;{BUSINESS_INFO.tagline}&rdquo;
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-slate-300">
              Professional plumbing services, emergency repairs, water tanks, pumps, and large
              plumbing contracts across Punjab and Pakistan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-[15px] text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-[14px] text-slate-300">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#FF8A24] transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-display font-bold text-[15px] text-white mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-[14px] text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#FF8A24] shrink-0 mt-1" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#FF8A24] shrink-0 mt-1" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.emailMailto}
                  className="hover:text-white transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF8A24] shrink-0 mt-1" aria-hidden="true" />
                <span className="leading-snug">{BUSINESS_INFO.addressShort}</span>
              </li>
            </ul>
          </div>

          {/* Working Hours & WhatsApp Shortcut */}
          <div>
            <h3 className="font-display font-bold text-[15px] text-white mb-4">Working Hours</h3>
            <div className="flex items-center gap-2.5 text-[15px] font-semibold text-white">
              <Clock className="w-4 h-4 text-[#FF8A24] shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.workingHoursShort}</span>
            </div>
            <p className="mt-1.5 text-[13px] text-slate-300">{BUSINESS_INFO.workingHours}</p>

            <a
              href={BUSINESS_INFO.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF8A24] hover:bg-[#E87612] text-[#10243A] font-display font-bold text-[13.5px] px-4 py-2.5 min-h-[44px] whitespace-nowrap transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp Shortcut</span>
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-slate-400">
          <p>
            &copy; {BUSINESS_INFO.copyrightYear} {BUSINESS_INFO.companyName}. Owner:{' '}
            {BUSINESS_INFO.ownerName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={onOpenOwnerStudio}
            className="text-slate-300 hover:text-[#FF8A24] transition-colors underline underline-offset-4"
          >
            Owner Content Manager
          </button>
        </div>
      </div>
    </footer>
  );
}
