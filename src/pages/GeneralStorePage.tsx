import { useState } from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import {
  GENERAL_STORE_CATEGORIES,
  GENERAL_STORE_ITEMS,
  GeneralStoreCategory,
  getWhatsAppUrl,
} from '../data/storeData';
import { ProductVisual } from '../components/ProductVisual';

export function GeneralStorePage() {
  const [activeCategory, setActiveCategory] = useState<GeneralStoreCategory>('All');

  const filteredItems =
    activeCategory === 'All'
      ? GENERAL_STORE_ITEMS
      : GENERAL_STORE_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="animate-page-enter">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              Shop 03 · Chirki, Giridih
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              General Store
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Fresh daily essentials for families in Chirki—from kitchen staples and snacks to
              personal care, household supplies, and school stationery.
            </p>
          </div>

          {/* Everyday Availability & Fair Local Pricing Banner */}
          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Everyday Availability &amp; Fair Local Pricing
                </h2>
                <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">
                  Open daily 8:00 AM – 9:00 PM with fresh stock, loose &amp; packed sizes, and
                  honest Chirki market rates.
                </p>
              </div>
            </div>
            <a
              href={getWhatsAppUrl(
                'Hello Alam General Store, I want to check availability of these daily items: '
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 sm:self-auto dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Send Grocery List</span>
            </a>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="General store categories"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {GENERAL_STORE_CATEGORIES.map((category) => {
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
                      ? 'bg-emerald-700 text-white shadow-sm dark:bg-emerald-600'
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

      {/* Daily Needs Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-6 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
          <span>
            Showing{' '}
            <strong className="font-semibold text-slate-900 dark:text-white">
              {filteredItems.length}
            </strong>{' '}
            {filteredItems.length === 1 ? 'aisle' : 'aisles'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </span>
          <span className="hidden sm:inline">Walk in daily or message us ahead</span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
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
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {item.category}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {item.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.itemsSummary}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {item.priceHint}
                  </span>
                  <a
                    href={getWhatsAppUrl(
                      `Hello Alam General Store, is ${item.name} available today?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    Ask Availability
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
