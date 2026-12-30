import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ABOUT_IMAGE, BUSINESS_INFO } from '../data/business';

const COMPANY_FOCUS = [
  'Quality workmanship using durable pipe fittings and neat layouts',
  'Clear, practical advice before starting any repair or installation',
  'Local service base in Shakargarh with Punjab-wide coverage',
  'Prepared for large plumbing projects and contracts across Pakistan',
];

export function About() {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Image Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] rounded-xl overflow-hidden bg-[#F4F7FA] border border-slate-200">
              <img
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-right"
              />
            </div>
          </div>

          {/* Editorial Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#1769AA] mb-3">
              About Our Company
            </p>
            <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#10243A] tracking-tight">
              About Trust Flow Plumber
            </h2>

            <div className="mt-5 space-y-4 text-[16px] leading-[1.7] text-slate-700 max-w-2xl">
              <p>
                Trust Flow Plumber is committed to providing reliable and professional plumbing
                solutions. Under the ownership of <strong className="font-semibold text-[#10243A]">{BUSINESS_INFO.ownerName}</strong>,
                our business focuses on quality workmanship, customer satisfaction and dependable
                service.
              </p>
              <p>
                We provide plumbing services across Punjab and undertake larger plumbing projects
                throughout Pakistan.
              </p>
              <p>
                Our mission is to deliver practical, reliable and professional plumbing solutions
                for homes, businesses and commercial properties.
              </p>
            </div>

            <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-2xl">
              {COMPANY_FOCUS.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[14.5px] text-slate-700">
                  <CheckCircle2
                    className="w-5 h-5 text-[#1769AA] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-2xl">
              <div>
                <p className="text-[12.5px] text-slate-500">Business Owner</p>
                <p className="font-display font-bold text-[18px] text-[#10243A]">
                  {BUSINESS_INFO.ownerName}
                </p>
                <p className="text-[13px] text-slate-600 mt-0.5">
                  Main Shakargarh, District Narowal, Punjab
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#10243A] hover:bg-[#1B3654] text-white font-display font-semibold text-[14px] px-5 py-3 min-h-[44px] whitespace-nowrap transition-colors"
              >
                <span>Speak With Us</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
