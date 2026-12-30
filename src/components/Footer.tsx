import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_ITEMS, RoutePath, SHOPS } from '../data/storeData';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-100 text-slate-700 transition-colors dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {BUSINESS_INFO.tagline}
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                <span>{BUSINESS_INFO.locationShort}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-blue-700 dark:hover:text-blue-400"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                <span>{BUSINESS_INFO.openingHours}</span>
              </div>
            </div>
          </div>

          {/* 3 Shops Overview */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Our 3 Shops
            </h3>
            <ul className="mt-3 space-y-3 text-sm">
              {SHOPS.map((shop) => (
                <li key={shop.id}>
                  <a
                    href={shop.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(shop.path);
                    }}
                    className="group block"
                  >
                    <span className="font-medium text-slate-800 transition-colors group-hover:text-blue-700 dark:text-slate-200 dark:group-hover:text-blue-400">
                      {shop.index}. {shop.name}
                    </span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      Hours: {shop.hours}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Directions & Coordinates */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Coordinates &amp; Directions
            </h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Navigate directly to our Chirki storefront using Google Maps.
            </p>
            <p className="mt-2 font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
              {BUSINESS_INFO.coordinatesLabel}
            </p>
            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 dark:bg-slate-800 dark:hover:bg-blue-600"
            >
              <Navigation className="h-4 w-4 shrink-0" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Chirki, Giridih, Jharkhand 825108</p>
        </div>
      </div>
    </footer>
  );
}
