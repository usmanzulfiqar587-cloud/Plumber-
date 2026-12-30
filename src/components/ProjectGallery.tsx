import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, ImagePlus, Wrench, X } from 'lucide-react';
import { GALLERY_CATEGORIES, type ProjectGalleryItem } from '../data/business';

interface ProjectGalleryProps {
  items: ProjectGalleryItem[];
  onOpenOwnerGallery: (itemId?: string) => void;
}

export function ProjectGallery({ items, onOpenOwnerGallery }: ProjectGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const filteredItems =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <section id="projects" className="bg-[#F4F7FA] py-16 sm:py-24 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#1769AA] mb-3">
              Work &amp; Project Gallery
            </p>
            <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#10243A] tracking-tight">
              Our Work and Project Gallery
            </h2>
            <p className="mt-3 text-[16px] text-slate-600 leading-relaxed">
              Explore plumbing installations across bathroom fittings, pressurized pipelines, water
              storage tanks, pumps, and commercial sites. Illustrative showcase photos can be
              replaced with actual site photos anytime.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenOwnerGallery()}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white hover:border-[#1769AA] hover:text-[#1769AA] text-[#10243A] font-display font-semibold text-[13.5px] px-4 py-2.5 min-h-[44px] whitespace-nowrap shrink-0 transition-colors"
          >
            <ImagePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Replace Project Photos</span>
          </button>
        </div>

        {/* Functional Filter Segmented Controls */}
        <div
          role="tablist"
          aria-label="Filter gallery by plumbing category"
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap shrink-0 min-h-[40px] transition-colors ${
                  isActive
                    ? 'bg-[#10243A] text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#1769AA] hover:text-[#1769AA]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const hasFailed = failedIds[item.id];
            return (
              <article
                key={item.id}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(16,36,58,0.08)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#10243A] text-left focus-visible:outline-offset-[-2px]"
                  aria-label={`View larger photo of ${item.title}`}
                >
                  {hasFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#10243A] to-[#1769AA] text-white">
                      <Wrench className="w-8 h-8 text-[#FF8A24] mb-2" aria-hidden="true" />
                      <p className="font-display font-semibold text-[15px]">{item.title}</p>
                    </div>
                  ) : (
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                        item.id === 'gal-fitting' ? 'object-right' : 'object-center'
                      }`}
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#10243A]/0 group-hover:bg-[#10243A]/35 transition-colors flex items-center justify-center"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-lg bg-white/95 text-[#10243A] text-[12.5px] font-semibold px-3 py-1.5 shadow">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      View Photo
                    </span>
                  </div>
                </button>

                <div className="p-5 flex flex-col flex-1">
                  <p className="text-[12px] font-medium text-slate-500">
                    {item.category}
                    <span aria-hidden="true" className="mx-1.5 text-slate-300">
                      ·
                    </span>
                    <span className={item.isIllustrative ? 'text-slate-500' : 'text-[#1769AA]'}>
                      {item.isIllustrative ? 'Illustrative Photo' : item.locationLabel}
                    </span>
                  </p>
                  <h3 className="mt-1.5 font-display font-bold text-[17px] text-[#10243A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed flex-1">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenOwnerGallery(item.id)}
                    className="mt-4 pt-3 border-t border-slate-100 text-left text-[12.5px] font-semibold text-[#1769AA] hover:text-[#10243A] transition-colors w-fit"
                  >
                    Replace with actual site photo
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0B1929]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <p className="text-[13px] font-medium text-slate-600 truncate pr-4">
                {activeItem.category} ·{' '}
                {activeItem.isIllustrative ? 'Illustrative Showcase' : activeItem.locationLabel}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo preview"
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-[#10243A] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#10243A] aspect-[16/10] w-full flex items-center justify-center">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous project photo"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#10243A] flex items-center justify-center shadow-md transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project photo"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#10243A] flex items-center justify-center shadow-md transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="font-display font-bold text-[20px] text-[#10243A]">
                {activeItem.title}
              </h3>
              <p className="mt-1.5 text-[14.5px] text-slate-600 leading-relaxed">
                {activeItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
