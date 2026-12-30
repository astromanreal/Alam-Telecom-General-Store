import { useState } from 'react';
import {
  BatteryCharging,
  Cable,
  CreditCard,
  Headphones,
  Home,
  Layers,
  NotebookPen,
  Package,
  Plug,
  ShieldCheck,
  ShoppingBasket,
  Smartphone,
  SmartphoneCharging,
  Speaker,
  Sparkles,
  UtensilsCrossed,
  Wifi,
  Wrench,
  Cpu,
} from 'lucide-react';
import { VisualMotif } from '../data/storeData';

interface ProductVisualProps {
  image?: string;
  alt: string;
  motif: VisualMotif;
  aspectClass?: string;
  label?: string;
}

const MOTIF_CONFIG: Record<
  VisualMotif,
  {
    Icon: typeof Smartphone;
    bgLight: string;
    bgDark: string;
    iconColor: string;
    ringColor: string;
  }
> = {
  smartphone: {
    Icon: Smartphone,
    bgLight: 'from-blue-50 via-indigo-50/70 to-slate-100',
    bgDark: 'dark:from-blue-950/60 dark:via-indigo-950/50 dark:to-slate-900',
    iconColor: 'text-blue-700 dark:text-blue-300',
    ringColor: 'border-blue-200/70 dark:border-blue-800/60',
  },
  'feature-phone': {
    Icon: Smartphone,
    bgLight: 'from-slate-100 via-blue-50/60 to-slate-100',
    bgDark: 'dark:from-slate-900 dark:via-blue-950/40 dark:to-slate-900',
    iconColor: 'text-indigo-700 dark:text-indigo-300',
    ringColor: 'border-indigo-200/70 dark:border-indigo-800/60',
  },
  sim: {
    Icon: Wifi,
    bgLight: 'from-indigo-50 via-blue-50/60 to-slate-100',
    bgDark: 'dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-slate-900',
    iconColor: 'text-indigo-700 dark:text-indigo-300',
    ringColor: 'border-indigo-200/70 dark:border-indigo-800/60',
  },
  transfer: {
    Icon: CreditCard,
    bgLight: 'from-emerald-50 via-slate-50 to-blue-50/60',
    bgDark: 'dark:from-emerald-950/50 dark:via-slate-900 dark:to-blue-950/40',
    iconColor: 'text-emerald-700 dark:text-emerald-300',
    ringColor: 'border-emerald-200/70 dark:border-emerald-800/60',
  },
  cover: {
    Icon: Layers,
    bgLight: 'from-indigo-50 via-slate-50 to-slate-100',
    bgDark: 'dark:from-indigo-950/50 dark:via-slate-900 dark:to-slate-900',
    iconColor: 'text-indigo-700 dark:text-indigo-300',
    ringColor: 'border-indigo-200/70 dark:border-indigo-800/60',
  },
  glass: {
    Icon: ShieldCheck,
    bgLight: 'from-blue-50 via-slate-50 to-indigo-50/50',
    bgDark: 'dark:from-blue-950/50 dark:via-slate-900 dark:to-indigo-950/40',
    iconColor: 'text-blue-700 dark:text-blue-300',
    ringColor: 'border-blue-200/70 dark:border-blue-800/60',
  },
  charger: {
    Icon: Plug,
    bgLight: 'from-amber-50/80 via-slate-50 to-blue-50/40',
    bgDark: 'dark:from-amber-950/40 dark:via-slate-900 dark:to-slate-900',
    iconColor: 'text-amber-700 dark:text-amber-300',
    ringColor: 'border-amber-200/70 dark:border-amber-800/60',
  },
  cable: {
    Icon: Cable,
    bgLight: 'from-slate-100 via-indigo-50/50 to-slate-50',
    bgDark: 'dark:from-slate-900 dark:via-indigo-950/40 dark:to-slate-900',
    iconColor: 'text-slate-700 dark:text-slate-200',
    ringColor: 'border-slate-300/70 dark:border-slate-700/70',
  },
  audio: {
    Icon: Headphones,
    bgLight: 'from-indigo-50 via-blue-50/50 to-slate-100',
    bgDark: 'dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-slate-900',
    iconColor: 'text-indigo-700 dark:text-indigo-300',
    ringColor: 'border-indigo-200/70 dark:border-indigo-800/60',
  },
  powerbank: {
    Icon: BatteryCharging,
    bgLight: 'from-emerald-50/80 via-slate-50 to-slate-100',
    bgDark: 'dark:from-emerald-950/40 dark:via-slate-900 dark:to-slate-900',
    iconColor: 'text-emerald-700 dark:text-emerald-300',
    ringColor: 'border-emerald-200/70 dark:border-emerald-800/60',
  },
  speaker: {
    Icon: Speaker,
    bgLight: 'from-blue-50 via-slate-100 to-indigo-50/60',
    bgDark: 'dark:from-blue-950/50 dark:via-slate-900 dark:to-indigo-950/50',
    iconColor: 'text-blue-700 dark:text-blue-300',
    ringColor: 'border-blue-200/70 dark:border-blue-800/60',
  },
  'repair-screen': {
    Icon: SmartphoneCharging,
    bgLight: 'from-blue-50 via-slate-50 to-indigo-50/60',
    bgDark: 'dark:from-blue-950/50 dark:via-slate-900 dark:to-indigo-950/40',
    iconColor: 'text-blue-700 dark:text-blue-300',
    ringColor: 'border-blue-200/70 dark:border-blue-800/60',
  },
  'repair-battery': {
    Icon: BatteryCharging,
    bgLight: 'from-emerald-50/80 via-slate-50 to-slate-100',
    bgDark: 'dark:from-emerald-950/40 dark:via-slate-900 dark:to-slate-900',
    iconColor: 'text-emerald-700 dark:text-emerald-300',
    ringColor: 'border-emerald-200/70 dark:border-emerald-800/60',
  },
  'repair-port': {
    Icon: Wrench,
    bgLight: 'from-amber-50/80 via-slate-50 to-slate-100',
    bgDark: 'dark:from-amber-950/40 dark:via-slate-900 dark:to-slate-900',
    iconColor: 'text-amber-700 dark:text-amber-300',
    ringColor: 'border-amber-200/70 dark:border-amber-800/60',
  },
  'repair-software': {
    Icon: Cpu,
    bgLight: 'from-indigo-50 via-slate-50 to-blue-50/50',
    bgDark: 'dark:from-indigo-950/50 dark:via-slate-900 dark:to-blue-950/40',
    iconColor: 'text-indigo-700 dark:text-indigo-300',
    ringColor: 'border-indigo-200/70 dark:border-indigo-800/60',
  },
  grocery: {
    Icon: ShoppingBasket,
    bgLight: 'from-emerald-50 via-amber-50/40 to-slate-50',
    bgDark: 'dark:from-emerald-950/50 dark:via-slate-900 dark:to-slate-900',
    iconColor: 'text-emerald-700 dark:text-emerald-300',
    ringColor: 'border-emerald-200/70 dark:border-emerald-800/60',
  },
  snacks: {
    Icon: UtensilsCrossed,
    bgLight: 'from-amber-50 via-orange-50/40 to-slate-50',
    bgDark: 'dark:from-amber-950/40 dark:via-slate-900 dark:to-slate-900',
    iconColor: 'text-amber-700 dark:text-amber-300',
    ringColor: 'border-amber-200/70 dark:border-amber-800/60',
  },
  'personal-care': {
    Icon: Sparkles,
    bgLight: 'from-blue-50/80 via-slate-50 to-emerald-50/40',
    bgDark: 'dark:from-blue-950/40 dark:via-slate-900 dark:to-emerald-950/30',
    iconColor: 'text-blue-700 dark:text-blue-300',
    ringColor: 'border-blue-200/70 dark:border-blue-800/60',
  },
  household: {
    Icon: Home,
    bgLight: 'from-emerald-50/70 via-slate-50 to-blue-50/40',
    bgDark: 'dark:from-emerald-950/40 dark:via-slate-900 dark:to-slate-900',
    iconColor: 'text-emerald-700 dark:text-emerald-300',
    ringColor: 'border-emerald-200/70 dark:border-emerald-800/60',
  },
  stationery: {
    Icon: NotebookPen,
    bgLight: 'from-indigo-50/80 via-slate-50 to-amber-50/40',
    bgDark: 'dark:from-indigo-950/40 dark:via-slate-900 dark:to-slate-900',
    iconColor: 'text-indigo-700 dark:text-indigo-300',
    ringColor: 'border-indigo-200/70 dark:border-indigo-800/60',
  },
};

export function ProductVisual({
  image,
  alt,
  motif,
  aspectClass = 'aspect-[4/3]',
  label,
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const config = MOTIF_CONFIG[motif] ?? {
    Icon: Package,
    bgLight: 'from-slate-100 to-slate-50',
    bgDark: 'dark:from-slate-900 dark:to-slate-800',
    iconColor: 'text-slate-600 dark:text-slate-300',
    ringColor: 'border-slate-200 dark:border-slate-700',
  };
  const Icon = config.Icon;

  if (image && !imgFailed) {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden bg-slate-100 dark:bg-slate-800`}
      >
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full ${aspectClass} items-center justify-center overflow-hidden bg-gradient-to-br ${config.bgLight} ${config.bgDark}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, currentColor 0.75px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />
      <div
        className={`relative flex flex-col items-center justify-center gap-2.5 px-4 text-center`}
      >
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl border bg-white/90 shadow-sm dark:bg-slate-900/90 ${config.ringColor}`}
        >
          <Icon className={`h-7 w-7 ${config.iconColor}`} strokeWidth={1.75} />
        </div>
        {label ? (
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
