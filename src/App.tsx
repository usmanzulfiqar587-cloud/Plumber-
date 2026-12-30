/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { About } from './components/About';
import { ContactSection } from './components/ContactSection';
import { EmergencyBanner } from './components/EmergencyBanner';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OwnerManagerModal } from './components/OwnerManagerModal';
import { ProjectGallery } from './components/ProjectGallery';
import { ServiceAreas } from './components/ServiceAreas';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { WhyChooseUs } from './components/WhyChooseUs';
import {
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_SAMPLE_REVIEWS,
  SERVICES,
  type ProjectGalleryItem,
  type ReviewItem,
} from './data/business';

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [galleryItems, setGalleryItems] = useState<ProjectGalleryItem[]>(DEFAULT_GALLERY_ITEMS);
  const [reviews, setReviews] = useState<ReviewItem[]>(DEFAULT_SAMPLE_REVIEWS);
  const [ownerAuthConfigured, setOwnerAuthConfigured] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  const [ownerModal, setOwnerModal] = useState<{
    open: boolean;
    tab: 'gallery' | 'reviews';
    galleryId?: string;
  }>({
    open: false,
    tab: 'gallery',
  });

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/content')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.ok) return;
        if (Array.isArray(data.gallery) && data.gallery.length > 0) {
          setGalleryItems(data.gallery);
        }
        if (Array.isArray(data.reviews)) {
          setReviews(data.reviews);
        }
        setOwnerAuthConfigured(Boolean(data.ownerAuthConfigured));
      })
      .catch(() => {
        // Keep bundled defaults gracefully if offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('enquiry-name');
      nameInput?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#10243A]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header />

      <main className="flex-1">
        <Hero />
        <About />
        <Services onSelectService={handleSelectService} />
        <WhyChooseUs />
        <EmergencyBanner />
        <ProjectGallery
          items={galleryItems}
          onOpenOwnerGallery={(itemId) =>
            setOwnerModal({ open: true, tab: 'gallery', galleryId: itemId })
          }
        />
        <ServiceAreas />
        <Testimonials
          reviews={reviews}
          onOpenOwnerReviews={() => setOwnerModal({ open: true, tab: 'reviews' })}
        />
        <ContactSection preselectedService={selectedService} />
      </main>

      <Footer onOpenOwnerStudio={() => setOwnerModal({ open: true, tab: 'gallery' })} />
      <FloatingActions />

      <OwnerManagerModal
        open={ownerModal.open}
        initialTab={ownerModal.tab}
        initialGalleryId={ownerModal.galleryId}
        galleryItems={galleryItems}
        reviews={reviews}
        ownerAuthConfigured={ownerAuthConfigured}
        onClose={() => setOwnerModal((prev) => ({ ...prev, open: false }))}
        onGalleryUpdated={setGalleryItems}
        onReviewsUpdated={setReviews}
      />
    </div>
  );
}
