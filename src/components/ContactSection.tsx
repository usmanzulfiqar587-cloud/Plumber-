import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/business';
import { BusinessMap } from './BusinessMap';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormState {
  name: string;
  phone: string;
  city: string;
  service: string;
  description: string;
}

interface SubmitSuccessState {
  id: string;
  emailConfigured: boolean;
  emailSent: boolean;
  whatsappText: string;
  emailSubject: string;
  emailBody: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    city: '',
    service: preselectedService || SERVICES[0].title,
    description: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<SubmitSuccessState | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validateClient = (data: FormState): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (data.name.trim().length < 2) {
      errs.name = 'Please enter your full name.';
    }
    const digits = data.phone.replace(/[\s\-+()]/g, '');
    if (!/^[0-9]{7,15}$/.test(digits)) {
      errs.phone = 'Please enter a valid mobile number (e.g. 03091836174).';
    }
    if (data.city.trim().length < 2) {
      errs.city = 'Please enter your city or town.';
    }
    if (!data.service.trim()) {
      errs.service = 'Please select the required plumbing service.';
    }
    if (data.description.trim().length < 10) {
      errs.description = 'Please describe the plumbing issue (minimum 10 characters).';
    }
    return errs;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    const errs = validateClient(form);
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          city: form.city.trim(),
          service: form.service.trim(),
          description: form.description.trim(),
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors && typeof payload.fieldErrors === 'object') {
          setFieldErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload?.error ||
            'Could not submit your enquiry right now. Please call 03091836174 or send a WhatsApp message.'
        );
        return;
      }

      const summary = [
        `Ref: ${payload.id}`,
        `Name: ${form.name.trim()}`,
        `Phone: ${form.phone.trim()}`,
        `City: ${form.city.trim()}`,
        `Service: ${form.service.trim()}`,
        `Details: ${form.description.trim()}`,
      ].join('\n');

      setSubmitSuccess({
        id: String(payload.id),
        emailConfigured: Boolean(payload.emailConfigured),
        emailSent: Boolean(payload.emailSent),
        whatsappText: `Assalam-o-Alaikum TRUST FLOW PLUMBER,\n${summary}`,
        emailSubject: `Plumbing Enquiry [${payload.id}] – ${form.service.trim()}`,
        emailBody: summary,
      });

      setForm({
        name: '',
        phone: '',
        city: '',
        service: form.service,
        description: '',
      });
    } catch {
      setSubmitError(
        'Network error while connecting to the enquiry server. Please call 03091836174 or message us on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#1769AA] mb-3">
            Get In Touch
          </p>
          <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#10243A] tracking-tight">
            Contact Trust Flow Plumber
          </h2>
          <p className="mt-3 text-[16px] text-slate-600 leading-relaxed">
            Call directly, message us on WhatsApp, or submit your plumbing enquiry below for prompt
            assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-12">
          {/* Official Business Contact Card */}
          <div className="lg:col-span-5 bg-[#10243A] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-[21px] text-white">
                Official Business Details
              </h3>
              <p className="mt-1.5 text-[14px] text-slate-300">
                Direct contact with owner-managed plumbing services.
              </p>

              <dl className="mt-6 space-y-5 text-[14.5px]">
                <div className="flex items-start gap-3.5">
                  <User className="w-5 h-5 text-[#FF8A24] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-[12px] text-slate-400">Owner</dt>
                    <dd className="font-semibold text-white">{BUSINESS_INFO.ownerName}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#FF8A24] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-[12px] text-slate-400">Phone &amp; WhatsApp</dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.phoneTel}
                        className="font-semibold text-white hover:text-[#FF8A24] transition-colors tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#FF8A24] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[12px] text-slate-400">Email</dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.emailMailto}
                        className="font-medium text-white hover:text-[#FF8A24] transition-colors break-all"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#FF8A24] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-[12px] text-slate-400">Address</dt>
                    <dd className="text-slate-200 leading-relaxed">{BUSINESS_INFO.addressLine}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#FF8A24] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-[12px] text-slate-400">Working Hours</dt>
                    <dd className="font-semibold text-white">{BUSINESS_INFO.workingHoursShort} ({BUSINESS_INFO.workingHours})</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={BUSINESS_INFO.phoneTel}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF8A24] hover:bg-[#E87612] text-[#10243A] font-display font-bold text-[14px] px-4 py-3 min-h-[46px] whitespace-nowrap transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={BUSINESS_INFO.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1769AA] hover:bg-[#12568C] text-white font-display font-semibold text-[14px] px-4 py-3 min-h-[46px] whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.emailMailto}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-display font-semibold text-[14px] px-4 py-3 min-h-[46px] whitespace-nowrap transition-colors border border-white/15"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <a
                href={BUSINESS_INFO.getDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-display font-semibold text-[14px] px-4 py-3 min-h-[46px] whitespace-nowrap transition-colors border border-white/15"
              >
                <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Real Validated Contact Form */}
          <div className="lg:col-span-7 bg-[#F4F7FA] border border-slate-200 rounded-xl p-6 sm:p-8">
            <h3 className="font-display font-bold text-[21px] text-[#10243A]">
              Send a Plumbing Enquiry
            </h3>
            <p className="mt-1.5 text-[14px] text-slate-600">
              Complete the form below to record your enquiry with our server and receive a reference
              number.
            </p>

            {submitSuccess && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border border-emerald-300 bg-emerald-50 p-5 text-emerald-950"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="font-display font-bold text-[15.5px]">
                      Enquiry Recorded — Ref{' '}
                      <span className="tabular-nums">{submitSuccess.id}</span>
                    </p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-emerald-900">
                      {submitSuccess.emailSent
                        ? `Your enquiry was saved on our server and forwarded to ${BUSINESS_INFO.email}.`
                        : submitSuccess.emailConfigured
                          ? `Your enquiry was saved on our server, but email forwarding could not be delivered right now. Please send it via WhatsApp or call ${BUSINESS_INFO.phoneDisplay} for fastest response.`
                          : `Your enquiry was saved to the server inbox. Automated email forwarding is not configured yet, so please also tap WhatsApp or Send Email below for immediate attention.`}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={BUSINESS_INFO.getWhatsAppUrl(submitSuccess.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#10243A] hover:bg-[#1B3654] text-white text-[13px] font-semibold px-3.5 py-2 min-h-[40px] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
                          submitSuccess.emailSubject
                        )}&body=${encodeURIComponent(submitSuccess.emailBody)}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-950 text-[13px] font-semibold px-3.5 py-2 min-h-[40px] transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open Email Draft</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-300 bg-red-50 p-4 text-red-950 flex items-start gap-3 text-[13.5px]"
              >
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p>{submitError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[13.5px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Customer Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 min-h-[46px] text-[15px] text-[#10243A] placeholder:text-slate-400 transition-colors ${
                      fieldErrors.name
                        ? 'border-red-500 focus-visible:outline-red-600'
                        : 'border-slate-300 focus-visible:border-[#1769AA]'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-[12.5px] text-red-700">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-[13.5px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    maxLength={24}
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="e.g. 03001234567"
                    aria-invalid={Boolean(fieldErrors.phone)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 min-h-[46px] text-[15px] text-[#10243A] placeholder:text-slate-400 tabular-nums transition-colors ${
                      fieldErrors.phone
                        ? 'border-red-500 focus-visible:outline-red-600'
                        : 'border-slate-300 focus-visible:border-[#1769AA]'
                    }`}
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-[12.5px] text-red-700">{fieldErrors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="enquiry-city"
                    className="block text-[13.5px] font-semibold text-[#10243A] mb-1.5"
                  >
                    City <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    required
                    maxLength={80}
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g. Shakargarh, Narowal, Lahore"
                    aria-invalid={Boolean(fieldErrors.city)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 min-h-[46px] text-[15px] text-[#10243A] placeholder:text-slate-400 transition-colors ${
                      fieldErrors.city
                        ? 'border-red-500 focus-visible:outline-red-600'
                        : 'border-slate-300 focus-visible:border-[#1769AA]'
                    }`}
                  />
                  {fieldErrors.city && (
                    <p className="mt-1.5 text-[12.5px] text-red-700">{fieldErrors.city}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-[13.5px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Required Plumbing Service <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="enquiry-service"
                    name="service"
                    required
                    value={form.service}
                    onChange={(e) => updateField('service', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.service)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 min-h-[46px] text-[15px] text-[#10243A] transition-colors ${
                      fieldErrors.service
                        ? 'border-red-500 focus-visible:outline-red-600'
                        : 'border-slate-300 focus-visible:border-[#1769AA]'
                    }`}
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.service && (
                    <p className="mt-1.5 text-[12.5px] text-red-700">{fieldErrors.service}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-description"
                  className="block text-[13.5px] font-semibold text-[#10243A] mb-1.5"
                >
                  Complete Problem Description <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="enquiry-description"
                  name="description"
                  rows={4}
                  required
                  maxLength={1500}
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Describe the issue, location within your property, urgency, or project requirements..."
                  aria-invalid={Boolean(fieldErrors.description)}
                  className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[15px] text-[#10243A] placeholder:text-slate-400 resize-y transition-colors ${
                    fieldErrors.description
                      ? 'border-red-500 focus-visible:outline-red-600'
                      : 'border-slate-300 focus-visible:border-[#1769AA]'
                  }`}
                />
                {fieldErrors.description && (
                  <p className="mt-1.5 text-[12.5px] text-red-700">{fieldErrors.description}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#FF8A24] hover:bg-[#E87612] disabled:opacity-65 disabled:cursor-not-allowed text-[#10243A] font-display font-bold text-[15px] tracking-wide px-7 py-3.5 min-h-[52px] transition-colors shadow-sm"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                    <span>SUBMITTING...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>SUBMIT YOUR ENQUIRY</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Google Maps Integration */}
        <BusinessMap />
      </div>
    </section>
  );
}
