import { Clock, MessageCircle, Phone, Wrench } from 'lucide-react';
import {
  ACCESSORIES_CATALOG,
  BUSINESS_INFO,
  getWhatsAppUrl,
  REPAIR_SERVICES,
} from '../data/storeData';
import { ProductVisual } from '../components/ProductVisual';

export function AccessoriesPage() {
  return (
    <div className="animate-page-enter">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-indigo-700 dark:text-indigo-400">
                Shop 02 · Chirki, Giridih
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Accessories &amp; Repair Shop
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Protective covers, tempered glass, fast chargers, cables, earbuds, power banks,
                speakers, and dependable mobile repair handled carefully at our counter.
              </p>
            </div>
            <a
              href="#repair-services"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('repair-services')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-lg bg-indigo-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-800 whitespace-nowrap shrink-0 lg:self-auto dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              <Wrench className="h-4 w-4 shrink-0" />
              <span>Repair &amp; Services</span>
            </a>
          </div>
        </div>
      </section>

      {/* Accessories Grid */}
      <section
        aria-labelledby="accessories-grid-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14"
      >
        <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="accessories-grid-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
            >
              Mobile Accessories Range
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Prices are indicative INR placeholders and vary by phone model and brand.
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACCESSORIES_CATALOG.map((item) => {
            const waUrl = getWhatsAppUrl(
              `Hello Alam Telecom, please share availability for ${item.name}.`
            );
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <ProductVisual
                  image={item.image}
                  alt={item.name}
                  motif={item.motif}
                  aspectClass="aspect-[4/3]"
                  label={item.category}
                />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-indigo-700 dark:text-indigo-400">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.detail}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                    <span className="font-display text-base font-bold text-slate-900 tabular-nums dark:text-white">
                      {item.price}
                    </span>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>Ask Stock</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Dedicated Repair & Services Section */}
      <section
        id="repair-services"
        aria-labelledby="repair-heading"
        className="border-t border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-900/40 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
                Counter Diagnostics &amp; Fix
              </p>
              <h2
                id="repair-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
              >
                Repair &amp; Services
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Bring your device to Shop 02 in Chirki for clear upfront estimates before any repair
                work begins.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REPAIR_SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="overflow-hidden rounded-xl border border-slate-200/80 dark:border-slate-800">
                  <ProductVisual
                    alt={service.name}
                    motif={service.motif}
                    aspectClass="aspect-[16/10]"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {service.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {service.description}
                </p>
                <div className="mt-4 flex flex-col gap-1 border-t border-slate-200 pt-4 text-xs dark:border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>Typical time: {service.estimatedTime}</span>
                  </span>
                  <span className="font-display text-base font-bold text-slate-900 tabular-nums dark:text-white">
                    {service.priceRange}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Quick Booking Note */}
          <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Quick Repair Booking Note
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                Share your phone model and issue by call or WhatsApp before visiting so we can
                confirm spare part availability and give you the fastest turnaround time.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>Call for Repair</span>
              </a>
              <a
                href={getWhatsAppUrl(
                  'Hello Alam Telecom, I want to book a mobile repair. Model & issue: '
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap dark:hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Book on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
