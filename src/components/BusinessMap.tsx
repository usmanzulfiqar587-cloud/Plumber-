import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMapView,
  Pin,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface ResolvedLocation {
  lat: number;
  lng: number;
  formattedAddress: string;
  googleMapsURI?: string;
}

const DEFAULT_FALLBACK_ZOOM = 14;

function ShakargarhMapCanvas() {
  const placesLib = useMapsLibrary('places');
  const [resolved, setResolved] = useState<ResolvedLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  const lastFetchedQueryRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ query: string; promise: Promise<ResolvedLocation | null> } | null>(
    null
  );

  const primaryQuery = BUSINESS_INFO.addressQuery;
  const fallbackQuery = BUSINESS_INFO.addressFallbackQuery;

  useEffect(() => {
    if (!placesLib) return;
    if (lastFetchedQueryRef.current === primaryQuery) return;

    let cancelled = false;

    const runLookup = async (): Promise<ResolvedLocation | null> => {
      const searchOnce = async (textQuery: string): Promise<ResolvedLocation | null> => {
        const result = await placesLib.Place.searchByText({
          textQuery,
          fields: ['location', 'displayName', 'formattedAddress', 'googleMapsURI'],
          maxResultCount: 1,
          region: 'PK',
          language: 'en',
        });
        const first = result?.places?.[0];
        if (!first?.location) return null;
        return {
          lat: first.location.lat(),
          lng: first.location.lng(),
          formattedAddress: first.formattedAddress || BUSINESS_INFO.addressLine,
          googleMapsURI: first.googleMapsURI ?? undefined,
        };
      };

      const exact = await searchOnce(primaryQuery);
      if (exact) return exact;
      return searchOnce(fallbackQuery);
    };

    const promise =
      inFlightRef.current?.query === primaryQuery
        ? inFlightRef.current.promise
        : (() => {
            const p = runLookup();
            inFlightRef.current = { query: primaryQuery, promise: p };
            return p;
          })();

    promise
      .then((loc) => {
        if (cancelled) return;
        lastFetchedQueryRef.current = primaryQuery;
        if (loc) {
          setResolved(loc);
          setLookupError(null);
        } else {
          setLookupError('Location pin could not be resolved automatically.');
        }
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedQueryRef.current = primaryQuery;
        const msg = String(err ?? '');
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('QuotaExceeded') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Interactive pin lookup unavailable right now. Use Get Directions below.');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, primaryQuery, fallbackQuery]);

  if (loading) {
    return (
      <div className="w-full h-[380px] sm:h-[420px] bg-[#F4F7FA] flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-7 h-7 text-[#1769AA] mb-3" aria-hidden="true" />
        <p className="font-display font-semibold text-[15px] text-[#10243A]">
          Loading Shakargarh location map...
        </p>
        <p className="mt-1 text-[13px] text-slate-500 max-w-sm">{BUSINESS_INFO.addressLine}</p>
      </div>
    );
  }

  if (!resolved) {
    return (
      <div className="w-full h-[380px] sm:h-[420px] bg-[#10243A] text-white flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-9 h-9 text-[#FF8A24] mb-3" aria-hidden="true" />
        <h4 className="font-display font-bold text-[19px]">{BUSINESS_INFO.companyName}</h4>
        <p className="mt-2 text-[14px] text-slate-200 max-w-md leading-relaxed">
          {BUSINESS_INFO.addressLine}
        </p>
        {lookupError && <p className="mt-2 text-[12.5px] text-slate-300">{lookupError}</p>}
        <a
          href={BUSINESS_INFO.getDirectionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF8A24] hover:bg-[#E87612] text-[#10243A] font-display font-bold text-[14px] px-5 py-3 min-h-[44px] transition-colors"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
          <span>GET DIRECTIONS</span>
        </a>
      </div>
    );
  }

  const directionsUrl = resolved.googleMapsURI || BUSINESS_INFO.getDirectionsUrl(resolved);

  return (
    <div className="relative w-full h-[380px] sm:h-[420px]">
      <GoogleMapView
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        defaultCenter={{ lat: resolved.lat, lng: resolved.lng }}
        defaultZoom={DEFAULT_FALLBACK_ZOOM}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          position={{ lat: resolved.lat, lng: resolved.lng }}
          title={BUSINESS_INFO.companyName}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin background="#10243A" glyphColor="#FFFFFF" borderColor="#FF8A24" />
        </AdvancedMarker>

        {infoOpen && (
          <InfoWindow
            position={{ lat: resolved.lat, lng: resolved.lng }}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 max-w-[240px] text-[#10243A]">
              <p className="font-display font-bold text-[14px] leading-snug">
                {BUSINESS_INFO.companyName}
              </p>
              <p className="text-[12px] text-slate-600 mt-1 leading-snug">
                Main Shakargarh, Near PSO Petrol Pump, Noorkot Road, District Narowal
              </p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#1769AA] hover:underline"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMapView>
    </div>
  );
}

export function BusinessMap() {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';

  return (
    <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
      <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-[17px] text-[#10243A]">
            Our Shakargarh Location
          </h3>
          <p className="text-[13px] text-slate-600 mt-0.5">{BUSINESS_INFO.addressLine}</p>
        </div>

        <a
          href={BUSINESS_INFO.getDirectionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1769AA] hover:bg-[#12568C] text-white font-display font-semibold text-[13.5px] px-4 py-2.5 min-h-[42px] whitespace-nowrap shrink-0 transition-colors"
        >
          <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>GET DIRECTIONS</span>
        </a>
      </div>

      {apiKey ? (
        <APIProvider apiKey={apiKey} language="en" region="PK">
          <ShakargarhMapCanvas />
        </APIProvider>
      ) : (
        <div className="w-full h-[360px] bg-[#10243A] text-white flex flex-col items-center justify-center p-6 text-center">
          <MapPin className="w-9 h-9 text-[#FF8A24] mb-3" aria-hidden="true" />
          <h4 className="font-display font-bold text-[19px]">{BUSINESS_INFO.companyName}</h4>
          <p className="mt-2 text-[14px] text-slate-200 max-w-md leading-relaxed">
            {BUSINESS_INFO.addressLine}
          </p>
          <a
            href={BUSINESS_INFO.getDirectionsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF8A24] hover:bg-[#E87612] text-[#10243A] font-display font-bold text-[14px] px-5 py-3 min-h-[44px] transition-colors"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            <span>GET DIRECTIONS</span>
          </a>
        </div>
      )}
    </div>
  );
}
