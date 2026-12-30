import { Building2, Clock, MapPin, MessageCircle, Phone, Wrench } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE } from '../data/business';

const TRUST_HIGHLIGHTS = [
  { icon: Clock, title: '24/7 Availability', subtitle: 'Day & night enquiry response' },
  { icon: Wrench, title: 'Professional Plumbing Services', subtitle: 'Repairs, tanks, pumps & sanitary' },
  { icon: MapPin, title: 'Punjab-Wide Coverage', subtitle: 'Based in Shakargarh, Narowal' },
  { icon: Building2, title: 'Large Projects Across Pakistan', subtitle: 'Commercial & contract execution' },
];

export function Hero() {
  return (
    <section id="home" className="relative bg-[#10243A] text-white overflow-hidden">
      {/* Subtle architectural line grid backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[13px] font-medium tracking-[0.08em] text-[#FF8A24] mb-4">
              Main Shakargarh · District Narowal · Punjab, Pakistan
            </p>

            <h1 className="font-display font-extrabold text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-white max-w-2xl">
              TRUST FLOW PLUMBER – Your Trusted Plumbing Partner in Pakistan
            </h1>

            <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-slate-200 max-w-xl">
              Professional Plumbing Solutions, Emergency Repairs and Reliable Installation Services.
              Available 24/7 to Keep Your Water Flowing.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5 sm:items-center">
              <a
                href={BUSINESS_INFO.phoneTel}
                className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#FF8A24] hover:bg-[#E87612] text-[#10243A] font-display font-bold text-[15px] px-6 py-3.5 min-h-[52px] whitespace-nowrap transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">CALL NOW: {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS_INFO.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#1769AA] hover:bg-[#12568C] text-white font-display font-semibold text-[15px] px-6 py-3.5 min-h-[52px] whitespace-nowrap transition-colors border border-sky-400/25"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>WHATSAPP US</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-slate-300">
              <span>Owner: {BUSINESS_INFO.ownerName}</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span>Working Hours: {BUSINESS_INFO.workingHours}</span>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative w-full h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[420px] rounded-xl overflow-hidden bg-[#1B3654] shadow-2xl border border-white/10">
              <img
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#10243A]/90 via-[#10243A]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display font-semibold text-white text-[15px]">
                    Direct Owner Supervision
                  </p>
                  <p className="text-[12.5px] text-slate-200 mt-0.5">
                    Residential, commercial &amp; infrastructure pipework
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Trust Highlights Row */}
      <div className="relative border-t border-white/10 bg-[#0B1929]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#1769AA]/20 border border-[#1769AA]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-[#FF8A24]" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display font-semibold text-[15px] text-white leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-[13px] text-slate-300 mt-0.5 leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
