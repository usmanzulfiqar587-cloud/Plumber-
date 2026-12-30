import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  KeyRound,
  MessageSquarePlus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { SERVICES, type ProjectGalleryItem, type ReviewItem } from '../data/business';

interface OwnerManagerModalProps {
  open: boolean;
  initialTab: 'gallery' | 'reviews';
  initialGalleryId?: string;
  galleryItems: ProjectGalleryItem[];
  reviews: ReviewItem[];
  ownerAuthConfigured: boolean;
  onClose: () => void;
  onGalleryUpdated: (items: ProjectGalleryItem[]) => void;
  onReviewsUpdated: (items: ReviewItem[]) => void;
}

export function OwnerManagerModal({
  open,
  initialTab,
  initialGalleryId,
  galleryItems,
  reviews,
  ownerAuthConfigured,
  onClose,
  onGalleryUpdated,
  onReviewsUpdated,
}: OwnerManagerModalProps) {
  const [tab, setTab] = useState<'gallery' | 'reviews'>(initialTab);
  const [ownerKey, setOwnerKey] = useState('');
  const [selectedGalId, setSelectedGalId] = useState<string>(
    initialGalleryId || galleryItems[0]?.id || ''
  );
  const [galTitle, setGalTitle] = useState('');
  const [galLocation, setGalLocation] = useState('');
  const [galDescription, setGalDescription] = useState('');
  const [galImageUrl, setGalImageUrl] = useState('');

  const [revName, setRevName] = useState('');
  const [revCity, setRevCity] = useState('');
  const [revService, setRevService] = useState<string>(SERVICES[0].title);
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');

  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    setTab(initialTab);
    setStatusMessage(null);
    const targetId = initialGalleryId || galleryItems[0]?.id || '';
    setSelectedGalId(targetId);
  }, [open, initialTab, initialGalleryId, galleryItems]);

  useEffect(() => {
    const item = galleryItems.find((g) => g.id === selectedGalId);
    if (item) {
      setGalTitle(item.title);
      setGalLocation(item.isIllustrative ? '' : item.locationLabel);
      setGalDescription(item.description);
      setGalImageUrl('');
    }
  }, [selectedGalId, galleryItems]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const authHeaders = (): Record<string, string> => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (ownerKey.trim()) {
      headers.Authorization = `Bearer ${ownerKey.trim()}`;
    }
    return headers;
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setStatusMessage({
        type: 'error',
        text: 'Please choose a JPG, PNG, or WebP image file.',
      });
      return;
    }
    if (file.size > 2.2 * 1024 * 1024) {
      setStatusMessage({
        type: 'error',
        text: 'Please select an image smaller than 2 MB.',
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setGalImageUrl(reader.result);
        setStatusMessage(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveGallery = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedGalId) return;
    setBusy(true);
    setStatusMessage(null);

    try {
      const res = await fetch(`/api/gallery/${encodeURIComponent(selectedGalId)}`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({
          title: galTitle.trim(),
          locationLabel: galLocation.trim() || 'Actual Project Photo',
          description: galDescription.trim(),
          imageUrl: galImageUrl.trim(),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setStatusMessage({
          type: 'error',
          text: data?.error || 'Could not update project photo.',
        });
        return;
      }
      onGalleryUpdated(data.gallery);
      setGalImageUrl('');
      setStatusMessage({ type: 'success', text: 'Project gallery item updated and saved.' });
    } catch {
      setStatusMessage({ type: 'error', text: 'Network error while saving photo.' });
    } finally {
      setBusy(false);
    }
  };

  const handleAddReview = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          authorName: revName.trim(),
          roleOrCity: revCity.trim(),
          serviceUsed: revService,
          rating: revRating,
          comment: revComment.trim(),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setStatusMessage({
          type: 'error',
          text: data?.error || 'Could not add review.',
        });
        return;
      }
      onReviewsUpdated(data.reviews);
      setRevName('');
      setRevCity('');
      setRevComment('');
      setRevRating(5);
      setStatusMessage({ type: 'success', text: 'Real customer review added and saved.' });
    } catch {
      setStatusMessage({ type: 'error', text: 'Network error while saving review.' });
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteReview = async (id: string) => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/reviews/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: authHeaders(),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setStatusMessage({
          type: 'error',
          text: data?.error || 'Could not remove review.',
        });
        return;
      }
      onReviewsUpdated(data.reviews);
      setStatusMessage({ type: 'success', text: 'Review removed.' });
    } catch {
      setStatusMessage({ type: 'error', text: 'Network error while deleting review.' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Owner Content Manager"
      className="fixed inset-0 z-50 bg-[#0B1929]/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#10243A] text-white flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-[18px]">Owner Content Manager</h2>
            <p className="text-[12.5px] text-slate-300">
              Update real project photos and genuine customer reviews
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close owner content manager"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Tab Controls */}
        <div className="px-6 pt-4 pb-3 border-b border-slate-200 flex flex-wrap items-center gap-2 bg-[#F4F7FA]">
          <button
            type="button"
            onClick={() => {
              setTab('gallery');
              setStatusMessage(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[13.5px] font-semibold min-h-[40px] transition-colors ${
              tab === 'gallery'
                ? 'bg-[#10243A] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:text-[#1769AA]'
            }`}
          >
            <ImagePlus className="w-4 h-4" aria-hidden="true" />
            <span>Project Gallery Photos</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTab('reviews');
              setStatusMessage(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[13.5px] font-semibold min-h-[40px] transition-colors ${
              tab === 'reviews'
                ? 'bg-[#10243A] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:text-[#1769AA]'
            }`}
          >
            <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
            <span>Customer Reviews</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {ownerAuthConfigured && (
            <div className="rounded-lg border border-slate-200 bg-[#F4F7FA] p-3.5">
              <label
                htmlFor="owner-access-key"
                className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#10243A] mb-1.5"
              >
                <KeyRound className="w-3.5 h-3.5 text-[#1769AA]" aria-hidden="true" />
                Owner Access Key
              </label>
              <input
                id="owner-access-key"
                type="password"
                value={ownerKey}
                onChange={(e) => setOwnerKey(e.target.value)}
                placeholder="Enter OWNER_ACCESS_KEY to save changes"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[14px] text-[#10243A]"
              />
            </div>
          )}

          {statusMessage && (
            <div
              role={statusMessage.type === 'error' ? 'alert' : 'status'}
              className={`rounded-lg border px-4 py-3 text-[13.5px] flex items-start gap-2.5 ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-red-50 border-red-300 text-red-950'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}

          {tab === 'gallery' ? (
            <form onSubmit={handleSaveGallery} className="space-y-4">
              <div>
                <label
                  htmlFor="gal-select"
                  className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                >
                  Select Gallery Slot to Replace
                </label>
                <select
                  id="gal-select"
                  value={selectedGalId}
                  onChange={(e) => setSelectedGalId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 min-h-[44px] text-[14px] text-[#10243A]"
                >
                  {galleryItems.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.category} — {item.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="gal-title"
                    className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Project Title
                  </label>
                  <input
                    id="gal-title"
                    type="text"
                    maxLength={120}
                    value={galTitle}
                    onChange={(e) => setGalTitle(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 min-h-[44px] text-[14px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="gal-loc"
                    className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Location / Project Label
                  </label>
                  <input
                    id="gal-loc"
                    type="text"
                    maxLength={80}
                    placeholder="e.g. Completed in Shakargarh"
                    value={galLocation}
                    onChange={(e) => setGalLocation(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 min-h-[44px] text-[14px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="gal-desc"
                  className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                >
                  Short Work Description
                </label>
                <textarea
                  id="gal-desc"
                  rows={2}
                  maxLength={320}
                  value={galDescription}
                  onChange={(e) => setGalDescription(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px]"
                />
              </div>

              <div className="space-y-3">
                <label className="block text-[13px] font-semibold text-[#10243A]">
                  Upload Actual Site Photo (JPG, PNG, WebP · max 2 MB)
                </label>
                <label className="flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 hover:border-[#1769AA] bg-[#F4F7FA] p-4 cursor-pointer text-[13.5px] font-medium text-[#10243A] transition-colors">
                  <Upload className="w-4 h-4 text-[#1769AA]" aria-hidden="true" />
                  <span>{galImageUrl.startsWith('data:') ? 'Image ready — click to change' : 'Choose photo from device'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileUpload}
                    className="sr-only"
                  />
                </label>

                <div>
                  <label
                    htmlFor="gal-url"
                    className="block text-[12.5px] text-slate-600 mb-1"
                  >
                    Or paste an HTTPS image URL
                  </label>
                  <input
                    id="gal-url"
                    type="url"
                    value={galImageUrl.startsWith('data:') ? '' : galImageUrl}
                    onChange={(e) => setGalImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-[14px]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF8A24] hover:bg-[#E87612] disabled:opacity-60 text-[#10243A] font-display font-bold text-[14px] px-6 py-3 min-h-[46px] transition-colors"
              >
                <span>{busy ? 'Saving...' : 'Save Gallery Photo'}</span>
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              <form onSubmit={handleAddReview} className="space-y-4 pb-6 border-b border-slate-200">
                <h3 className="font-display font-bold text-[16px] text-[#10243A]">
                  Publish a Verified Customer Review
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rev-name"
                      className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                    >
                      Customer Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      required
                      maxLength={80}
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 min-h-[44px] text-[14px]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rev-city"
                      className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                    >
                      City / Property Type
                    </label>
                    <input
                      id="rev-city"
                      type="text"
                      maxLength={100}
                      value={revCity}
                      onChange={(e) => setRevCity(e.target.value)}
                      placeholder="e.g. Homeowner · Shakargarh"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 min-h-[44px] text-[14px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rev-service"
                      className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                    >
                      Service Completed
                    </label>
                    <select
                      id="rev-service"
                      value={revService}
                      onChange={(e) => setRevService(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 min-h-[44px] text-[14px]"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="rev-rating"
                      className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                    >
                      Rating
                    </label>
                    <select
                      id="rev-rating"
                      value={revRating}
                      onChange={(e) => setRevRating(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 min-h-[44px] text-[14px]"
                    >
                      <option value={5}>5 Stars</option>
                      <option value={4}>4 Stars</option>
                      <option value={3}>3 Stars</option>
                      <option value={2}>2 Stars</option>
                      <option value={1}>1 Star</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rev-comment"
                    className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Customer Review Text <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="rev-comment"
                    required
                    rows={3}
                    maxLength={600}
                    value={revComment}
                    onChange={(e) => setRevComment(e.target.value)}
                    placeholder="Enter the customer's actual feedback..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF8A24] hover:bg-[#E87612] disabled:opacity-60 text-[#10243A] font-display font-bold text-[14px] px-6 py-3 min-h-[46px] transition-colors"
                >
                  <span>{busy ? 'Publishing...' : 'Add Customer Review'}</span>
                </button>
              </form>

              <div>
                <h3 className="font-display font-bold text-[15px] text-[#10243A] mb-3">
                  Current Entries ({reviews.length})
                </h3>
                <div className="space-y-2.5">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-lg border border-slate-200 p-3.5 flex items-start justify-between gap-4 bg-[#F4F7FA]"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[14px] text-[#10243A]">
                          {rev.authorName}
                          <span className="ml-2 text-[12px] font-normal text-slate-500">
                            {rev.isSample ? '(Sample placeholder)' : `(${rev.dateLabel})`}
                          </span>
                        </p>
                        <p className="text-[13px] text-slate-600 line-clamp-2 mt-0.5">
                          {rev.comment}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleDeleteReview(rev.id)}
                        aria-label={`Remove review by ${rev.authorName}`}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-700 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
