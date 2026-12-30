import { useEffect, useState } from 'react';
import { X, Check, Heart, Minus, Plus, Calendar, Users, ArrowRight } from 'lucide-react';
import { formatINR, type TravelPackage } from '../data/destinations';
import { SafeImage } from './SafeImage';

export type StayTier = 'Explorer' | 'Boutique' | 'Private Luxury';

const TIER_CONFIG: { id: StayTier; multiplier: number; desc: string }[] = [
  { id: 'Explorer', multiplier: 1.0, desc: 'Curated guesthouses & small-group SUV' },
  { id: 'Boutique', multiplier: 1.35, desc: 'Design lodges, heritage rooms & private guide' },
  { id: 'Private Luxury', multiplier: 1.85, desc: 'Signature suites, private 4x4 & curated dining' },
];

export interface BagItem {
  id: string;
  pkgId: string;
  title: string;
  stateName: string;
  duration: string;
  tier: StayTier;
  travelers: number;
  date: string;
  unitPrice: number;
  totalPrice: number;
  image: string;
  fallbackImage: string;
}

interface PackageDrawerProps {
  pkg: TravelPackage;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onClose: () => void;
  onAddToBag: (item: BagItem) => void;
}

export function PackageDrawer({
  pkg,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onAddToBag,
}: PackageDrawerProps) {
  const [travelers, setTravelers] = useState(2);
  const [tier, setTier] = useState<StayTier>('Boutique');
  const [date, setDate] = useState('2027-02-14');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const activeTier = TIER_CONFIG.find((t) => t.id === tier) || TIER_CONFIG[0];
  const perPerson = Math.round((pkg.price * activeTier.multiplier) / 50) * 50;
  const groupDiscount = travelers >= 4 ? 0.08 : 0;
  const rawTotal = perPerson * travelers;
  const discountAmount = Math.round(rawTotal * groupDiscount);
  const finalTotal = rawTotal - discountAmount;

  const handleBook = () => {
    onAddToBag({
      id: `${pkg.id}-${tier}-${date}`,
      pkgId: pkg.id,
      title: pkg.title,
      stateName: pkg.stateName,
      duration: pkg.duration,
      tier,
      travelers,
      date,
      unitPrice: perPerson,
      totalPrice: finalTotal,
      image: pkg.image,
      fallbackImage: pkg.fallbackImage,
    });
    setAdded(true);
    window.setTimeout(() => {
      onClose();
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B0C0E]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Configure ${pkg.title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-xl h-[100dvh] bg-[#121417] border-l border-white/10 overflow-y-auto flex flex-col animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top image header */}
        <div className="relative h-52 sm:h-64 shrink-0 overflow-hidden">
          <SafeImage
            src={pkg.image}
            fallbackSrc={pkg.fallbackImage}
            fallbackLabel={pkg.stateName}
            alt={pkg.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-[#0B0C0E]/40 to-transparent" />

          <div className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleWishlist(pkg.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className="w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center bg-[#0B0C0E]/75 backdrop-blur-md border border-white/15 text-[#F4F5F6] hover:border-[#C8A97E] transition-colors cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${isWishlisted ? 'fill-[#C8A97E] text-[#C8A97E]' : ''}`}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center bg-[#0B0C0E]/75 backdrop-blur-md border border-white/15 text-[#F4F5F6] hover:border-[#C8A97E] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C8A97E]">
              {pkg.stateName} · {pkg.duration} · Rated {pkg.rating}
            </div>
            <h3 className="font-serif-editorial italic text-2xl sm:text-3xl text-[#F4F5F6] mt-1 leading-tight">
              {pkg.title}
            </h3>
          </div>
        </div>

        {/* Drawer body */}
        <div className="px-4 py-5 sm:p-6 space-y-6 sm:space-y-7 flex-1">
          {/* Inclusions strip */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#8E95A0] border-b border-white/[0.08] pb-4">
            {pkg.inclusions.map((inc) => (
              <span key={inc} className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#C8A97E]" />
                {inc}
              </span>
            ))}
          </div>

          {/* Stay Tier Selector */}
          <div className="space-y-2.5">
            <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E95A0]">
              Select Stay Tier
            </label>
            <div className="grid grid-cols-1 gap-2">
              {TIER_CONFIG.map((t) => {
                const active = tier === t.id;
                const estPrice = Math.round((pkg.price * t.multiplier) / 50) * 50;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTier(t.id)}
                    className={`flex items-center justify-between gap-4 px-4 py-3 border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#C8A97E] bg-[#181B20]'
                        : 'border-white/[0.08] bg-[#0B0C0E]/50 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-medium text-[#F4F5F6]">{t.id}</div>
                      <div className="text-xs text-[#8E95A0] mt-0.5">{t.desc}</div>
                    </div>
                    <div className="font-mono-tech text-sm text-[#C8A97E] whitespace-nowrap tabular-nums">
                      {formatINR(estPrice)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Travelers & Departure Date */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E95A0]">
                <Users className="w-3.5 h-3.5 text-[#C8A97E]" />
                Travelers
              </label>
              <div className="flex items-center justify-between border border-white/12 bg-[#0B0C0E]/60 px-2 py-1">
                <button
                  type="button"
                  onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                  aria-label="Decrease travelers"
                  className="w-11 h-11 sm:w-9 sm:h-9 flex items-center justify-center text-[#F4F5F6] hover:text-[#C8A97E] cursor-pointer"
                >
                  <Minus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                </button>
                <span className="font-mono-tech text-sm text-[#F4F5F6] tabular-nums">
                  {travelers} {travelers === 1 ? 'Guest' : 'Guests'}
                </span>
                <button
                  type="button"
                  onClick={() => setTravelers((n) => Math.min(10, n + 1))}
                  aria-label="Increase travelers"
                  className="w-11 h-11 sm:w-9 sm:h-9 flex items-center justify-center text-[#F4F5F6] hover:text-[#C8A97E] cursor-pointer"
                >
                  <Plus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>
              {travelers >= 4 && (
                <div className="font-mono-tech text-[10px] text-[#C8A97E]">
                  8% small-group rate unlocked
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="departure-date"
                className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E95A0]"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C8A97E]" />
                Preferred Start
              </label>
              <input
                id="departure-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full h-12 sm:h-[52px] border border-white/12 bg-[#0B0C0E]/60 px-3.5 font-mono-tech text-base sm:text-xs text-[#F4F5F6] focus:outline-none focus:border-[#C8A97E] [color-scheme:dark]"
              />
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-2.5">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E95A0]">
              Route Highlights
            </div>
            <ul className="grid sm:grid-cols-2 gap-2 text-xs text-[#F4F5F6]/85">
              {pkg.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="text-[#C8A97E] leading-none mt-0.5">·</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Day-by-day summary */}
          <div className="space-y-3 border-t border-white/[0.08] pt-5">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E95A0]">
              Day-by-Day Flow
            </div>
            <div className="space-y-2.5">
              {pkg.itinerary.map((step) => (
                <div key={step.day} className="grid grid-cols-[44px_1fr] gap-2 text-xs">
                  <span className="font-mono-tech text-[#C8A97E]">{step.day}</span>
                  <div>
                    <span className="text-[#F4F5F6] font-medium">{step.title}</span>
                    <span className="text-[#8E95A0]"> — {step.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky INR price recalculation footer */}
        <div className="sticky bottom-0 border-t border-white/10 bg-[#0B0C0E]/95 backdrop-blur-md px-4 pt-4 safe-pb sm:p-6 space-y-3.5 sm:space-y-4">
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between text-[#8E95A0]">
              <span>
                {formatINR(perPerson)} × {travelers} ({tier})
              </span>
              <span className="font-mono-tech tabular-nums">{formatINR(rawTotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[#C8A97E]">
                <span>Group privilege (8% off)</span>
                <span className="font-mono-tech tabular-nums">-{formatINR(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between items-baseline pt-2 border-t border-white/[0.08]">
              <span className="text-[#F4F5F6] font-medium">Total (Transparent INR)</span>
              <span className="font-mono-tech text-xl sm:text-2xl font-medium text-[#C8A97E] tabular-nums">
                {formatINR(finalTotal)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleBook}
            className="w-full min-h-[48px] py-3.5 px-6 bg-[#C8A97E] text-[#0B0C0E] font-mono-tech text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#D49A5A] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                Added to Expedition Bag
              </>
            ) : (
              <>
                Add to Expedition Bag
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
