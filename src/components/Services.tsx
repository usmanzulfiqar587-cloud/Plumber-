import {
  AlertTriangle,
  ArrowRight,
  Bath,
  Building2,
  Container,
  Droplets,
  Gauge,
  HardHat,
  Wrench,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/business';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

function getServiceIcon(iconKey: ServiceItem['iconKey']) {
  switch (iconKey) {
    case 'emergency':
      return AlertTriangle;
    case 'pipe':
      return Wrench;
    case 'bathroom':
      return Bath;
    case 'drainage':
      return Droplets;
    case 'tank':
      return Container;
    case 'pump':
      return Gauge;
    case 'commercial':
      return Building2;
    case 'large':
      return HardHat;
  }
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="bg-[#F4F7FA] py-16 sm:py-24 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#1769AA] mb-3">
              What We Do
            </p>
            <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#10243A] tracking-tight">
              Our Professional Plumbing Services
            </h2>
            <p className="mt-3 text-[16px] text-slate-600 leading-relaxed">
              Practical, dependable plumbing solutions covering urgent residential repairs, complete
              installations, commercial maintenance, and large-scale contracts across Pakistan.
            </p>
          </div>
          <p className="text-[13.5px] text-slate-500 whitespace-nowrap shrink-0 tabular-nums">
            8 Core Plumbing Services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => {
            const Icon = getServiceIcon(service.iconKey);
            return (
              <article
                key={service.id}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(16,36,58,0.08)]"
              >
                {service.image ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#10243A]">
                    <img
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#10243A]/55 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                      <Icon className="w-4 h-4 text-[#FF8A24]" aria-hidden="true" />
                      <span className="text-[12px] font-semibold tracking-wider tabular-nums">
                        {service.number}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-[4/3] w-full bg-[#10243A] p-6 flex flex-col justify-between overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-[0.09]"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 85% 20%, #1769AA 0%, transparent 55%), linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                        backgroundSize: '100% 100%, 36px 36px, 36px 36px',
                      }}
                    />
                    <div className="relative flex items-center justify-between">
                      <div className="w-11 h-11 rounded-lg bg-[#1769AA]/25 border border-sky-400/30 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#FF8A24]" aria-hidden="true" />
                      </div>
                      <span className="font-display font-bold text-[14px] text-sky-200/80 tabular-nums">
                        {service.number}
                      </span>
                    </div>
                    <p className="relative font-display font-semibold text-[15px] text-white/90">
                      {service.shortTitle}
                    </p>
                  </div>
                )}

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-[18px] text-[#10243A] leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-[13px] text-slate-600 flex-1">
                    {service.details.map((detail) => (
                      <li key={detail} className="leading-snug">
                        · {detail}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#10243A] text-[#10243A] hover:bg-[#10243A] hover:text-white font-display font-semibold text-[13.5px] px-4 py-2.5 min-h-[44px] whitespace-nowrap transition-colors"
                  >
                    <span>CONTACT US</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
