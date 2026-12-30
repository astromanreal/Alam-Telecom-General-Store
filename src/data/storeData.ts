export type RoutePath = '/' | '/mobiles' | '/accessories' | '/general-store' | '/contact';

export const BUSINESS_INFO = {
  name: 'Alam Telecom & General Store',
  shortName: 'Alam Telecom',
  tagline: 'Your One-Stop Hub for Mobiles, Accessories & Daily Essentials',
  category: 'Mobile Phones, Telecom, Accessories, Repair & General Store',
  locationShort: 'Chirki, Giridih, Jharkhand 825108',
  street: 'Chirki Main Market',
  cityStatePin: 'Giridih, Jharkhand 825108, India',
  coordinatesLabel: '24.0431875, 86.1604375',
  latitude: 24.0431875,
  longitude: 86.1604375,
  // Replace phoneDisplay, phoneHref, and whatsappNumber with your actual business number.
  phoneDisplay: '+91 [Insert Business Phone Number]',
  phoneHref: 'tel:+910000000000',
  whatsappNumber: '910000000000',
  openingHours: 'Mon – Sun: 8:00 AM – 9:00 PM (Editable)',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=24.0431875,86.1604375',
  satelliteMapEmbedUrl:
    'https://maps.google.com/maps?q=24.0431875,86.1604375&t=k&z=20&ie=UTF8&iwloc=&output=embed',
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const GENERATED_IMAGES = {
  heroHub: '/src/assets/images/hero_telecom_hub_1798624519887.jpg',
  mobileShowcase: '/src/assets/images/shop_mobile_showcase_1798624518583.jpg',
  accessoriesRepair: '/src/assets/images/shop_accessories_repair_1798624519796.jpg',
  generalStore: '/src/assets/images/shop_general_store_1798624519860.jpg',
  ownerPortrait: '/src/assets/images/owner_portrait_welcome_1798624520164.jpg',
  audioGadgets: '/src/assets/images/featured_audio_gadgets_1798624521021.jpg',
};

export interface NavItem {
  label: string;
  path: RoutePath;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Mobiles', path: '/mobiles' },
  { label: 'Accessories', path: '/accessories' },
  { label: 'General Store', path: '/general-store' },
  { label: 'Contact', path: '/contact' },
];

export interface ShopDivision {
  id: string;
  index: string;
  name: string;
  shortDesc: string;
  highlights: string[];
  path: RoutePath;
  ctaLabel: string;
  image: string;
  hours: string;
  accent: 'blue' | 'indigo' | 'emerald';
}

export const SHOPS: ShopDivision[] = [
  {
    id: 'mobile-telecom',
    index: '01',
    name: 'Mobile & Telecom Store',
    shortDesc:
      'Latest 4G/5G smartphones, durable keypad feature phones, new SIM activations, mobile & DTH recharges, and fast domestic money transfer services.',
    highlights: ['5G Smartphones', 'Feature Phones', 'SIM & Recharge', 'Money Transfer'],
    path: '/mobiles',
    ctaLabel: 'Browse Mobiles',
    image: GENERATED_IMAGES.mobileShowcase,
    hours: '9:00 AM – 8:30 PM',
    accent: 'blue',
  },
  {
    id: 'accessories-repair',
    index: '02',
    name: 'Accessories & Repair Shop',
    shortDesc:
      'Quality protective covers, edge-to-edge tempered glass, fast chargers, earbuds, power banks, and reliable same-day mobile repair services.',
    highlights: ['Covers & Glass', 'Chargers & Audio', 'Screen Repair', 'Battery Change'],
    path: '/accessories',
    ctaLabel: 'View Accessories & Repair',
    image: GENERATED_IMAGES.accessoriesRepair,
    hours: '9:00 AM – 8:30 PM',
    accent: 'indigo',
  },
  {
    id: 'general-store',
    index: '03',
    name: 'General Store',
    shortDesc:
      'Fresh everyday essentials for Chirki households—staple grains, spices, snacks, cold drinks, personal care, home cleaning, and stationery items.',
    highlights: ['Groceries & Staples', 'Snacks & Drinks', 'Personal Care', 'Household Needs'],
    path: '/general-store',
    ctaLabel: 'Explore General Store',
    image: GENERATED_IMAGES.generalStore,
    hours: '8:00 AM – 9:00 PM',
    accent: 'emerald',
  },
];

export type VisualMotif =
  | 'smartphone'
  | 'feature-phone'
  | 'sim'
  | 'transfer'
  | 'cover'
  | 'glass'
  | 'charger'
  | 'cable'
  | 'audio'
  | 'powerbank'
  | 'speaker'
  | 'repair-screen'
  | 'repair-battery'
  | 'repair-port'
  | 'repair-software'
  | 'grocery'
  | 'snacks'
  | 'personal-care'
  | 'household'
  | 'stationery';

export interface FeaturedItem {
  id: string;
  shop: string;
  title: string;
  meta: string;
  price: string;
  image?: string;
  motif: VisualMotif;
  path: RoutePath;
}

export const FEATURED_PRODUCTS: FeaturedItem[] = [
  {
    id: 'feat-1',
    shop: 'Mobile & Telecom',
    title: 'Everyday 5G Smartphone (6GB / 128GB)',
    meta: '6.6" FHD+ · 5000mAh Battery',
    price: '₹12,999',
    image: GENERATED_IMAGES.mobileShowcase,
    motif: 'smartphone',
    path: '/mobiles',
  },
  {
    id: 'feat-2',
    shop: 'Accessories & Repair',
    title: 'Wireless Earbuds & Compact Speaker',
    meta: 'Bluetooth 5.3 · Fast Type-C Charging',
    price: '₹1,199',
    image: GENERATED_IMAGES.audioGadgets,
    motif: 'audio',
    path: '/accessories',
  },
  {
    id: 'feat-3',
    shop: 'Accessories & Repair',
    title: '33W Fast Charger & Braided Cable',
    meta: 'Surge Protected · Universal USB-C',
    price: '₹549',
    image: GENERATED_IMAGES.accessoriesRepair,
    motif: 'charger',
    path: '/accessories',
  },
  {
    id: 'feat-4',
    shop: 'General Store',
    title: 'Monthly Grocery & Staples Pack',
    meta: 'Rice, Dal, Cooking Oil & Spices',
    price: '₹1,450',
    image: GENERATED_IMAGES.generalStore,
    motif: 'grocery',
    path: '/general-store',
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  shopVisited: string;
  rating: number;
  comment: string;
  dateNote: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Imran Ansari',
    location: 'Chirki Bazar',
    shopVisited: 'Mobile & Telecom',
    rating: 5,
    comment:
      'Bought my family’s new 5G phone here. Fair local pricing and they transferred all my contacts and SIM setup right at the counter without any hassle.',
    dateNote: 'Sample Review · Editable',
  },
  {
    id: 'rev-2',
    name: 'Sunita Devi',
    location: 'Near Chirki More',
    shopVisited: 'General Store',
    rating: 5,
    comment:
      'Very convenient having fresh groceries, soaps, snacks, and school stationery all in one tidy shop. Rates are honest and items are always in stock.',
    dateNote: 'Sample Review · Editable',
  },
  {
    id: 'rev-3',
    name: 'Rakesh Verma',
    location: 'Giridih Road',
    shopVisited: 'Accessories & Repair',
    rating: 5,
    comment:
      'Got my cracked phone display replaced the same afternoon. Touch works smoothly and I picked up a matte cover and tempered glass together.',
    dateNote: 'Sample Review · Editable',
  },
  {
    id: 'rev-4',
    name: 'Md. Sahil',
    location: 'Chirki',
    shopVisited: 'Telecom Services',
    rating: 4,
    comment:
      'Quick recharge, DTH renewal, and money transfer counter saves a trip to town. Helpful staff and reliable everyday timings.',
    dateNote: 'Sample Review · Editable',
  },
];

export type MobileCategory =
  | 'All'
  | 'Smartphones'
  | 'Feature Phones'
  | 'SIM & Recharge'
  | 'Money Transfer / Online Services';

export interface MobileCatalogItem {
  id: string;
  category: Exclude<MobileCategory, 'All'>;
  brand: string;
  name: string;
  specs: string;
  price: string;
  note: string;
  image?: string;
  motif: VisualMotif;
}

export const MOBILE_CATEGORIES: MobileCategory[] = [
  'All',
  'Smartphones',
  'Feature Phones',
  'SIM & Recharge',
  'Money Transfer / Online Services',
];

export const MOBILE_CATALOG: MobileCatalogItem[] = [
  {
    id: 'mob-1',
    category: 'Smartphones',
    brand: '5G Series',
    name: 'Budget 5G Smartphone (4GB / 128GB)',
    specs: '6.56" 90Hz Display · 50MP Camera · 5000mAh Battery',
    price: '₹10,499',
    note: 'Placeholder Price · In Stock',
    image: GENERATED_IMAGES.mobileShowcase,
    motif: 'smartphone',
  },
  {
    id: 'mob-2',
    category: 'Smartphones',
    brand: '5G Pro Series',
    name: 'Everyday 5G Smartphone (6GB / 128GB)',
    specs: '6.67" AMOLED · Dual Stereo Speakers · 33W Fast Charge',
    price: '₹14,999',
    note: 'Placeholder Price · Multiple Colors',
    image: GENERATED_IMAGES.mobileShowcase,
    motif: 'smartphone',
  },
  {
    id: 'mob-3',
    category: 'Smartphones',
    brand: 'Camera Series',
    name: 'Performance 5G Phone (8GB / 256GB)',
    specs: '6.7" 120Hz Display · OIS Camera · 67W Turbo Charge',
    price: '₹19,999',
    note: 'Placeholder Price · Bill & Warranty',
    motif: 'smartphone',
  },
  {
    id: 'mob-4',
    category: 'Feature Phones',
    brand: '4G VoLTE',
    name: '4G Keypad Feature Phone',
    specs: 'Long Backup Battery · UPI Ready · Loud Speaker & Torch',
    price: '₹1,399',
    note: 'Placeholder Price · Dual SIM',
    motif: 'feature-phone',
  },
  {
    id: 'mob-5',
    category: 'Feature Phones',
    brand: 'Classic Series',
    name: 'Durable Dual-SIM Keypad Phone',
    specs: '2.4" Clear Screen · Wireless FM Radio · 2500mAh Battery',
    price: '₹999',
    note: 'Placeholder Price · Easy Buttons',
    motif: 'feature-phone',
  },
  {
    id: 'mob-6',
    category: 'SIM & Recharge',
    brand: 'All Operators',
    name: 'New SIM Activation & MNP Porting',
    specs: 'Jio, Airtel, Vi & BSNL · Fast eKYC Verification at Counter',
    price: '₹99 onwards',
    note: 'Carry Valid ID Proof',
    motif: 'sim',
  },
  {
    id: 'mob-7',
    category: 'SIM & Recharge',
    brand: 'Instant Top-Up',
    name: 'Mobile, Data & DTH Recharges',
    specs: 'Prepaid Plans, Postpaid Bills, Dish TV, Tata Play & Airtel DTH',
    price: 'Plan Rates',
    note: 'Instant SMS Confirmation',
    motif: 'sim',
  },
  {
    id: 'mob-8',
    category: 'Money Transfer / Online Services',
    brand: 'Banking Desk',
    name: 'Domestic Money Transfer (DMT)',
    specs: 'Instant IMPS Transfers to Any Indian Bank Account · Receipt Provided',
    price: 'Nominal Fee',
    note: 'Secure & Verified',
    motif: 'transfer',
  },
  {
    id: 'mob-9',
    category: 'Money Transfer / Online Services',
    brand: 'AEPS & Utility',
    name: 'Cash Withdrawal & Bill Payments',
    specs: 'Electricity Bills, Fastag, PAN Support & Print / Online Forms',
    price: 'Counter Service',
    note: 'Daily Availability',
    motif: 'transfer',
  },
];

export interface AccessoryItem {
  id: string;
  category: string;
  name: string;
  detail: string;
  price: string;
  image?: string;
  motif: VisualMotif;
}

export const ACCESSORIES_CATALOG: AccessoryItem[] = [
  {
    id: 'acc-1',
    category: 'Mobile Covers',
    name: 'Shockproof Matte & Silicone Back Covers',
    detail: 'Raised camera lip protection available for popular Android & iPhone models.',
    price: '₹149 – ₹399',
    motif: 'cover',
  },
  {
    id: 'acc-2',
    category: 'Tempered Glass',
    name: '9D Edge-to-Edge & Matte Tempered Glass',
    detail: 'Scratch-resistant glass with free bubble-free installation at our counter.',
    price: '₹99 – ₹249',
    motif: 'glass',
  },
  {
    id: 'acc-3',
    category: 'Chargers',
    name: 'Fast Wall Adapters (18W / 33W / 65W)',
    detail: 'Safe voltage-regulated charging bricks with BIS-compliant build quality.',
    price: '₹299 – ₹899',
    image: GENERATED_IMAGES.accessoriesRepair,
    motif: 'charger',
  },
  {
    id: 'acc-4',
    category: 'Cables',
    name: 'Braided USB-C, Micro-USB & Lightning Cables',
    detail: 'Tangle-free reinforced connectors for reliable fast charging and data sync.',
    price: '₹120 – ₹349',
    motif: 'cable',
  },
  {
    id: 'acc-5',
    category: 'Earphones & Earbuds',
    name: 'Wired Earphones, Neckbands & TWS Earbuds',
    detail: 'Clear calling mic, deep bass sound, and long battery life for daily travel.',
    price: '₹199 – ₹1,499',
    image: GENERATED_IMAGES.audioGadgets,
    motif: 'audio',
  },
  {
    id: 'acc-6',
    category: 'Power Banks',
    name: '10,000mAh & 20,000mAh Fast Power Banks',
    detail: 'Dual USB output with slim portable body for trips and power cuts.',
    price: '₹799 – ₹1,699',
    motif: 'powerbank',
  },
  {
    id: 'acc-7',
    category: 'Speakers',
    name: 'Portable Bluetooth & Mini Home Speakers',
    detail: 'Compact wireless speakers with USB/TF card slot and crisp room audio.',
    price: '₹499 – ₹1,899',
    image: GENERATED_IMAGES.audioGadgets,
    motif: 'speaker',
  },
];

export interface RepairService {
  id: string;
  name: string;
  description: string;
  estimatedTime: string;
  priceRange: string;
  motif: VisualMotif;
}

export const REPAIR_SERVICES: RepairService[] = [
  {
    id: 'rep-1',
    name: 'Screen & Display Replacement',
    description:
      'Cracked glass, dead touch, or blank LCD/AMOLED panel replacement with tested quality displays.',
    estimatedTime: '2 – 4 Hours',
    priceRange: '₹999 onwards',
    motif: 'repair-screen',
  },
  {
    id: 'rep-2',
    name: 'Battery Change',
    description:
      'Fix fast draining, swollen, or sudden shutdown batteries using reliable replacement cells.',
    estimatedTime: '45 – 90 Mins',
    priceRange: '₹499 onwards',
    motif: 'repair-battery',
  },
  {
    id: 'rep-3',
    name: 'Charging Port Repair',
    description:
      'Repair loose Type-C/Micro-USB jacks, slow charging boards, and faulty mic/speaker strips.',
    estimatedTime: '1 – 2 Hours',
    priceRange: '₹299 onwards',
    motif: 'repair-port',
  },
  {
    id: 'rep-4',
    name: 'Software Updates & Diagnostics',
    description:
      'OS updates, hanging/lag cleanup, factory reset backup, storage optimization, and app setup.',
    estimatedTime: '30 – 60 Mins',
    priceRange: '₹150 onwards',
    motif: 'repair-software',
  },
];

export type GeneralStoreCategory =
  | 'All'
  | 'Groceries & Staples'
  | 'Snacks & Beverages'
  | 'Personal Care'
  | 'Household Essentials'
  | 'Stationery & Misc Items';

export interface GeneralStoreItem {
  id: string;
  category: Exclude<GeneralStoreCategory, 'All'>;
  name: string;
  itemsSummary: string;
  priceHint: string;
  image?: string;
  motif: VisualMotif;
}

export const GENERAL_STORE_CATEGORIES: GeneralStoreCategory[] = [
  'All',
  'Groceries & Staples',
  'Snacks & Beverages',
  'Personal Care',
  'Household Essentials',
  'Stationery & Misc Items',
];

export const GENERAL_STORE_ITEMS: GeneralStoreItem[] = [
  {
    id: 'gen-1',
    category: 'Groceries & Staples',
    name: 'Rice, Flour & Pulses (Dal)',
    itemsSummary: 'Basmati & daily rice, wheat atta, chana, toor, moong, and masoor dal.',
    priceHint: 'Daily Market Rates',
    image: GENERATED_IMAGES.generalStore,
    motif: 'grocery',
  },
  {
    id: 'gen-2',
    category: 'Groceries & Staples',
    name: 'Cooking Oils, Sugar & Spices',
    itemsSummary: 'Mustard oil, refined oil, ghee, salt, sugar, turmeric, chilli, and whole spices.',
    priceHint: 'Loose & Packed Sizes',
    motif: 'grocery',
  },
  {
    id: 'gen-3',
    category: 'Snacks & Beverages',
    name: 'Biscuits, Namkeen & Instant Foods',
    itemsSummary: 'Cream & glucose biscuits, chips, mixtures, noodles, and breakfast packs.',
    priceHint: '₹10 onwards',
    motif: 'snacks',
  },
  {
    id: 'gen-4',
    category: 'Snacks & Beverages',
    name: 'Tea, Coffee & Cold Drinks',
    itemsSummary: 'Leaf tea packs, coffee pouches, bottled water, fruit juices, and chilled soft drinks.',
    priceHint: 'MRP & Combo Rates',
    motif: 'snacks',
  },
  {
    id: 'gen-5',
    category: 'Personal Care',
    name: 'Bath Soaps, Shampoo & Skincare',
    itemsSummary: 'Everyday soaps, hair oils, shampoos, face wash, talcum powder, and cold creams.',
    priceHint: 'Sachets to Family Packs',
    motif: 'personal-care',
  },
  {
    id: 'gen-6',
    category: 'Personal Care',
    name: 'Oral Care & Grooming',
    itemsSummary: 'Toothpaste, brushes, shaving creams, razors, and hygiene essentials.',
    priceHint: 'Trusted Brands',
    motif: 'personal-care',
  },
  {
    id: 'gen-7',
    category: 'Household Essentials',
    name: 'Detergents & Dishwashing',
    itemsSummary: 'Washing powders, detergent bars, liquid dishwash, scrubbers, and fabric care.',
    priceHint: '₹10 – ₹350 packs',
    motif: 'household',
  },
  {
    id: 'gen-8',
    category: 'Household Essentials',
    name: 'Cleaning & Utility Supplies',
    itemsSummary: 'Floor cleaners, brooms, garbage bags, mosquito coils, LED bulbs, and batteries.',
    priceHint: 'Everyday Availability',
    motif: 'household',
  },
  {
    id: 'gen-9',
    category: 'Stationery & Misc Items',
    name: 'School & Office Stationery',
    itemsSummary: 'Notebooks, pens, pencils, erasers, geometry boxes, glue sticks, and tape.',
    priceHint: 'Student-Friendly Pricing',
    motif: 'stationery',
  },
  {
    id: 'gen-10',
    category: 'Stationery & Misc Items',
    name: 'Daily Utility & Miscellaneous',
    itemsSummary: 'Matchboxes, candles, incense sticks, locks, torch cells, and gift wrap items.',
    priceHint: 'Stocked Daily',
    motif: 'stationery',
  },
];
