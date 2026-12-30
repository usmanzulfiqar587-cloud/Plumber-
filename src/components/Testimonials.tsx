import { Info, PlusCircle, Quote, Star } from 'lucide-react';
import type { ReviewItem } from '../data/business';

interface TestimonialsProps {
  reviews: ReviewItem[];
  onOpenOwnerReviews: () => void;
}

export function Testimonials({ reviews, onOpenOwnerReviews }: TestimonialsProps) {
  const hasSamples = reviews.some((r) => r.isSample);

  return (
    <section id="reviews" className="bg-[#F4F7FA] py-16 sm:py-24 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#1769AA] mb-3">
              Customer Testimonials
            </p>
            <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#10243A] tracking-tight">
              Customer Reviews &amp; Feedback
            </h2>
            <p className="mt-3 text-[16px] text-slate-600 leading-relaxed">
              We publish only genuine customer feedback submitted to Trust Flow Plumber. Real
              customer reviews can be added directly by the business owner at any time.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenOwnerReviews}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white hover:border-[#1769AA] hover:text-[#1769AA] text-[#10243A] font-display font-semibold text-[13.5px] px-4 py-2.5 min-h-[44px] whitespace-nowrap shrink-0 transition-colors"
          >
            <PlusCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Add / Manage Reviews</span>
          </button>
        </div>

        {hasSamples && (
          <div
            role="note"
            className="mb-8 rounded-xl border border-amber-300 bg-amber-50/80 px-5 py-3.5 flex items-start gap-3 text-[13.5px] text-amber-950"
          >
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Sample preview notice:</strong> Cards labeled &ldquo;Sample Entry&rdquo; are
              development placeholders only and are not genuine customer reviews. Use{' '}
              <button
                type="button"
                onClick={onOpenOwnerReviews}
                className="underline font-semibold text-amber-950 hover:text-[#1769AA]"
              >
                Add / Manage Reviews
              </button>{' '}
              to replace them with real verified customer feedback.
            </p>
          </div>
        )}

        {reviews.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
            <p className="font-display font-semibold text-[17px] text-[#10243A]">
              No customer reviews published yet
            </p>
            <p className="mt-1.5 text-[14px] text-slate-600">
              Use the review manager to publish genuine feedback from your customers.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`Rating: ${review.rating} out of 5`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? 'text-[#FF8A24] fill-[#FF8A24]'
                              : 'text-slate-200 fill-slate-200'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-slate-200 shrink-0" aria-hidden="true" />
                  </div>

                  <p className="text-[14.5px] leading-[1.7] text-slate-700">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <p className="font-display font-bold text-[15.5px] text-[#10243A]">
                    {review.authorName}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-slate-500">
                    {review.roleOrCity}
                    <span aria-hidden="true" className="mx-1.5 text-slate-300">
                      ·
                    </span>
                    {review.serviceUsed}
                    <span aria-hidden="true" className="mx-1.5 text-slate-300">
                      ·
                    </span>
                    <span className={review.isSample ? 'text-amber-700 font-medium' : 'text-[#1769AA] font-medium'}>
                      {review.isSample ? 'Sample Entry' : review.dateLabel}
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
