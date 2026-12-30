import { Building2, Clock, MapPin, MessageSquare, Users, Wrench } from 'lucide-react';
import { TRUST_POINTS } from '../data/business';

const ICONS = {
  clock: Clock,
  users: Users,
  wrench: Wrench,
  map: MapPin,
  building: Building2,
  message: MessageSquare,
};

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#1769AA] mb-3">
            Why Customers Choose Us
          </p>
          <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#10243A] tracking-tight">
            Why Choose Trust Flow Plumber?
          </h2>
          <p className="mt-3 text-[16px] text-slate-600 leading-relaxed">
            Built on straightforward communication, practical plumbing workmanship, and honest
            availability for homes, businesses, and major projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-slate-200 rounded-xl overflow-hidden bg-slate-200 gap-px">
          {TRUST_POINTS.map((point, index) => {
            const Icon = ICONS[point.iconKey];
            return (
              <div
                key={point.id}
                className="bg-white p-7 sm:p-8 flex flex-col justify-between transition-colors hover:bg-[#F4F7FA]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#F4F7FA] border border-slate-200 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#1769AA]" aria-hidden="true" />
                    </div>
                    <span className="font-display font-semibold text-[13px] text-slate-400 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-[19px] text-[#10243A] leading-snug">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] text-slate-600 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
