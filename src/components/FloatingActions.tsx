import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function FloatingActions() {
  return (
    <a
      href={BUSINESS_INFO.getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message TRUST FLOW PLUMBER on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#1769AA] hover:bg-[#12568C] text-white font-display font-semibold text-[13.5px] px-4 py-3 min-h-[48px] shadow-[0_10px_28px_rgba(16,36,58,0.28)] border border-sky-300/30 transition-transform duration-200 hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
