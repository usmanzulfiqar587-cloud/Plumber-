import { AlertCircle, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function EmergencyBanner() {
  return (
    <section
      aria-labelledby="emergency-heading"
      className="relative bg-[#10243A] text-white overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #1769AA 0px, #1769AA 1px, transparent 1px, transparent 28px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[#FF8A24] text-[13px] font-semibold tracking-[0.06em] mb-3">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Urgent Plumbing Support · 24 Hours / 7 Days</span>
            </div>
            <h2
              id="emergency-heading"
              className="font-display font-extrabold text-[clamp(1.65rem,3vw,2.45rem)] leading-[1.12] tracking-tight text-white"
            >
              PLUMBING EMERGENCY? WE ARE HERE 24/7!
            </h2>
            <p className="mt-3 text-[16px] sm:text-[17px] text-slate-200 leading-relaxed max-w-xl">
              Don&apos;t let plumbing problems disturb your home or business. Contact Trust Flow
              Plumber for professional assistance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
            <a
              href={BUSINESS_INFO.phoneTel}
              className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#FF8A24] hover:bg-[#E87612] text-[#10243A] font-display font-bold text-[15px] px-6 py-3.5 min-h-[52px] whitespace-nowrap transition-colors shadow-md"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">CALL NOW – {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href={BUSINESS_INFO.getWhatsAppUrl(
                'Assalam-o-Alaikum TRUST FLOW PLUMBER, I have an urgent plumbing emergency and need assistance.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-white hover:bg-slate-100 text-[#10243A] font-display font-bold text-[15px] px-6 py-3.5 min-h-[52px] whitespace-nowrap transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-[#1769AA] shrink-0" aria-hidden="true" />
              <span>WHATSAPP NOW</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
