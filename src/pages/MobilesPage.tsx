import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  getWhatsAppUrl,
  MOBILE_CATALOG,
  MOBILE_CATEGORIES,
  MobileCategory,
} from '../data/storeData';
import { ProductVisual } from '../components/ProductVisual';

export function MobilesPage() {
  const [activeCategory, setActiveCategory] = useState<MobileCategory>('All');

  const filteredItems =
    activeCategory === 'All'
      ? MOBILE_CATALOG
      : MOBILE_CATALOG.filter((item) => item.category === activeCategory);

  return (
    <div className="animate-page-enter">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                Shop 01 · Chirki, Giridih
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Mobile &amp; Telecom Store
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Explore smartphones, durable keypad feature phones, instant SIM &amp; recharge
                services, and secure money transfer facilities. All prices shown in ₹ (INR) are
                editable placeholders.
              </p>
            </div>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 lg:self-auto dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Phone className="h-4 w-4 shrink-0" />
              <span>Call for Latest Rates</span>
            </a>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Mobile and telecom categories"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {MOBILE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-blue-700 text-white shadow-sm dark:bg-blue-600'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-6 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
          <span>
            Showing <strong className="font-semibold text-slate-900 dark:text-white">{filteredItems.length}</strong>{' '}
            {filteredItems.length === 1 ? 'listing' : 'listings'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </span>
          <span className="hidden sm:inline">Editable catalog placeholders</span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const waUrl = getWhatsAppUrl(
              `Hello Alam Telecom, I would like to inquire about: ${item.name} (${item.price}).`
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
                  label={item.brand}
                />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="text-blue-700 dark:text-blue-400">{item.brand}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>

                  <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </h2>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.specs}
                  </p>

                  <div className="mt-5 flex items-baseline justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                    <span className="font-display text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                      {item.price}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{item.note}</span>
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap dark:bg-emerald-600 dark:hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
