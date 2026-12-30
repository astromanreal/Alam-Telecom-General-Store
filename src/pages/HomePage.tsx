import { useState } from 'react';
import { ArrowRight, MapPin, Phone, Star } from 'lucide-react';
import {
  BUSINESS_INFO,
  FEATURED_PRODUCTS,
  GENERATED_IMAGES,
  REVIEWS,
  RoutePath,
  SHOPS,
} from '../data/storeData';
import { ProductVisual } from '../components/ProductVisual';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [ownerImgFailed, setOwnerImgFailed] = useState(false);

  return (
    <div className="animate-page-enter">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{BUSINESS_INFO.locationShort}</span>
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-slate-900 dark:text-white"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.5rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                {BUSINESS_INFO.name}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {BUSINESS_INFO.tagline}. Three trusted local shops serving Chirki with genuine
                smartphones, fast mobile repairs, and everyday household essentials under one roof.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#three-shops"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('three-shops')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <span>Explore Our 3 Shops</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>Call Now</span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-5 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>Mobile &amp; Telecom</span>
                <span aria-hidden="true">·</span>
                <span>Accessories &amp; Repair</span>
                <span aria-hidden="true">·</span>
                <span>General Store</span>
                <span aria-hidden="true">·</span>
                <span>Open Daily</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:min-h-[360px] lg:min-h-[420px] dark:border-slate-800 dark:bg-slate-900">
                {!heroImgFailed ? (
                  <img
                    src={GENERATED_IMAGES.heroHub}
                    alt="Modern showroom interior of Alam Telecom & General Store"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-900 to-indigo-900 p-8 text-center text-white">
                    <div>
                      <p className="font-display text-2xl font-bold">{BUSINESS_INFO.name}</p>
                      <p className="mt-2 text-sm text-blue-100">{BUSINESS_INFO.locationShort}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Shop Overview Bento Grid */}
      <section
        id="three-shops"
        aria-labelledby="shops-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
              Three Dedicated Divisions
            </p>
            <h2
              id="shops-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
            >
              Our 3 Shops in Chirki
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            Visit any division directly for telecom needs, quick device repairs, or daily grocery
            shopping.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SHOPS.map((shop) => {
            const accentText =
              shop.accent === 'emerald'
                ? 'text-emerald-700 dark:text-emerald-400'
                : shop.accent === 'indigo'
                  ? 'text-indigo-700 dark:text-indigo-400'
                  : 'text-blue-700 dark:text-blue-400';

            return (
              <article
                key={shop.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <ProductVisual
                  image={shop.image}
                  alt={shop.name}
                  motif={
                    shop.id === 'mobile-telecom'
                      ? 'smartphone'
                      : shop.id === 'accessories-repair'
                        ? 'charger'
                        : 'grocery'
                  }
                  aspectClass="aspect-[4/3]"
                />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className={accentText}>Shop {shop.index}</span>
                    <span className="tabular-nums">{shop.hours}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {shop.name}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {shop.shortDesc}
                  </p>

                  <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                    {shop.highlights.join(' · ')}
                  </p>

                  <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => onNavigate(shop.path)}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${accentText} hover:opacity-80`}
                    >
                      <span>{shop.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Featured Products Strip */}
      <section
        aria-labelledby="featured-heading"
        className="border-y border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-900/40 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-indigo-700 dark:text-indigo-400">
                Sample Prices (Editable)
              </p>
              <h2
                id="featured-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
              >
                Featured Across Our Shops
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-blue-700 hover:text-blue-800 sm:self-auto dark:text-blue-400 dark:hover:text-blue-300"
            >
              <span>Check Live Stock</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_PRODUCTS.map((item) => (
              <article
                key={item.id}
                onClick={() => onNavigate(item.path)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <ProductVisual
                  image={item.image}
                  alt={item.title}
                  motif={item.motif}
                  aspectClass="aspect-[4/3]"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.shop}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.meta}</p>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <span className="font-display text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                      {item.price}
                    </span>
                    <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                      View
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Owner Welcome Card + Customer Reviews */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Mini Owner Welcome Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="grid items-stretch md:grid-cols-12">
            <div className="md:col-span-4 lg:col-span-3">
              <div className="aspect-square h-full w-full overflow-hidden bg-slate-100 dark:bg-slate-800 md:aspect-auto">
                {!ownerImgFailed ? (
                  <img
                    src={GENERATED_IMAGES.ownerPortrait}
                    alt="Owner welcome portrait at Alam Telecom & General Store"
                    referrerPolicy="no-referrer"
                    onError={() => setOwnerImgFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full min-h-[220px] items-center justify-center bg-blue-50 text-blue-800 dark:bg-blue-950/50 dark:text-blue-300">
                    <span className="font-display text-3xl font-bold">AT</span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-8 lg:col-span-9">
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                Welcome Note
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Serving Chirki With Honest Pricing &amp; Everyday Care
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                “Whether you need a new smartphone, a quick screen repair, mobile recharge, money
                transfer, or fresh daily groceries for your home, our three shops are here to help
                with dependable products and friendly service. Stop by anytime in Chirki.”
              </p>
              <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-slate-100">
                Proprietor · {BUSINESS_INFO.name}
                <span className="ml-2 text-xs font-normal text-slate-500 dark:text-slate-400">
                  (Photo &amp; note editable)
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Customer Reviews Grid */}
        <div className="mt-14">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
                Customer Feedback
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                What Local Shoppers Say
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sample reviews · Replace with real customer quotes anytime
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div
                  className="flex items-center gap-0.5 text-amber-500"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < review.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300 dark:text-slate-700'
                      }`}
                    />
                  ))}
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  “{review.comment}”
                </p>

                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {review.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {review.location} · {review.shopVisited}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
