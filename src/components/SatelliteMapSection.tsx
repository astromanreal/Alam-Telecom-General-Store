import { MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/storeData';

interface SatelliteMapSectionProps {
  variant?: 'strip' | 'full';
}

export function SatelliteMapSection({ variant = 'strip' }: SatelliteMapSectionProps) {
  if (variant === 'full') {
    return (
      <section aria-labelledby="contact-map-heading" className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                Exact Satellite Location
              </p>
              <h2
                id="contact-map-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
              >
                Find Us in Chirki, Giridih
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                {BUSINESS_INFO.locationShort}
                <span aria-hidden="true" className="mx-2 text-slate-400">
                  ·
                </span>
                <span className="font-mono text-xs tabular-nums">
                  {BUSINESS_INFO.coordinatesLabel}
                </span>
              </p>
            </div>
            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 whitespace-nowrap shrink-0"
            >
              <Navigation className="h-4 w-4 shrink-0" />
              <span>Get Directions</span>
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="relative h-[420px] w-full sm:h-[480px] lg:h-[540px]">
              <iframe
                title="Alam Telecom and General Store exact satellite map location in Chirki, Giridih"
                src={BUSINESS_INFO.satelliteMapEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="location-strip-heading"
      className="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-slate-900/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                Visit All 3 Shops
              </p>
              <h2
                id="location-strip-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
              >
                Located in Chirki, Giridih
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                All three divisions—Mobile &amp; Telecom, Accessories &amp; Repair, and General
                Store—are located together at Chirki, making errands quick and easy for local
                families.
              </p>
            </div>

            <div className="space-y-2.5 border-t border-slate-200 pt-5 text-sm dark:border-slate-800">
              <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-200">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                <span>{BUSINESS_INFO.locationShort}</span>
              </div>
              <p className="pl-6.5 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                Coordinates: {BUSINESS_INFO.coordinatesLabel} · Satellite Zoom 20x
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0"
              >
                <Navigation className="h-4 w-4 shrink-0" />
                <span>Get Directions</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>Call Store</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-[300px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:h-[340px] lg:h-full lg:min-h-[300px] dark:border-slate-800 dark:bg-slate-800">
              <iframe
                title="Alam Telecom and General Store satellite map in Chirki, Giridih"
                src={BUSINESS_INFO.satelliteMapEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
