import { Building2, MapPin, Phone, Truck } from 'lucide-react';
import { BUSINESS_INFO, PUNJAB_CITIES } from '../data/business';

export function ServiceAreas() {
  return (
    <section id="areas" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#1769AA] mb-3">
            Service Coverage
          </p>
          <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#10243A] tracking-tight">
            Serving Punjab and Major Projects Across Pakistan
          </h2>
          <p className="mt-3 text-[16px] text-slate-600 leading-relaxed">
            Our primary dispatch base is in Shakargarh, District Narowal. For other Punjab cities,
            services are coordinated by schedule, and large plumbing contracts are undertaken
            nationwide.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Punjab Service Cities */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-[19px] text-[#10243A]">
                Punjab Service Areas
              </h3>
              <span className="text-[13px] text-slate-500">11 coverage zones</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 flex-1">
              {PUNJAB_CITIES.map((city) => {
                const isBase = city.name === 'Shakargarh';
                return (
                  <div
                    key={city.name}
                    className={`rounded-xl p-4 border flex flex-col justify-between transition-colors ${
                      isBase
                        ? 'bg-[#F4F7FA] border-[#1769AA]'
                        : 'bg-white border-slate-200 hover:bg-[#F4F7FA]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <MapPin
                        className={`w-4 h-4 shrink-0 ${
                          isBase ? 'text-[#FF8A24]' : 'text-[#1769AA]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-display font-bold text-[15.5px] text-[#10243A]">
                        {city.name}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12.5px] text-slate-600 leading-snug">
                      {city.note}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-[13px] text-slate-500 leading-relaxed flex items-start gap-2">
              <Truck className="w-4 h-4 text-[#1769AA] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Note: Immediate local emergency response originates from our Shakargarh, District
                Narowal base. Availability and travel time to other cities in Punjab depend on
                distance and current booking schedule.
              </span>
            </p>
          </div>

          {/* Large Projects Across Pakistan Card */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="h-full rounded-xl bg-[#10243A] text-white p-7 sm:p-8 flex flex-col justify-between border border-[#1B3654]">
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#1769AA]/30 border border-sky-400/30 flex items-center justify-center mb-6">
                  <Building2 className="w-6 h-6 text-[#FF8A24]" aria-hidden="true" />
                </div>
                <p className="text-[12.5px] font-semibold tracking-[0.06em] text-[#FF8A24] mb-2">
                  Nationwide Contracts
                </p>
                <h3 className="font-display font-bold text-[22px] leading-snug text-white">
                  Large Plumbing Projects
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-200">
                  Available for large plumbing projects and contracts throughout Pakistan.
                </p>
                <ul className="mt-5 pt-5 border-t border-white/15 space-y-2.5 text-[14px] text-slate-200">
                  <li>· Commercial plazas &amp; office buildings</li>
                  <li>· Residential developments &amp; housing works</li>
                  <li>· Schools, hospitals &amp; institutional facilities</li>
                  <li>· Complete water tank, pump &amp; drainage systems</li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15">
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF8A24] hover:bg-[#E87612] text-[#10243A] font-display font-bold text-[14px] px-5 py-3 min-h-[46px] whitespace-nowrap transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Discuss a Project</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
