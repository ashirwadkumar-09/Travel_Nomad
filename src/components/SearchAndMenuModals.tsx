import { useEffect, useMemo, useState } from 'react';
import { X, Search, ArrowUpRight, Trash2, Heart, CheckCircle2, ShoppingBag } from 'lucide-react';
import {
  BOUTIQUE_HOTELS,
  PACKAGES,
  STATE_CHAPTERS,
  formatINR,
  type StateChapter,
  type TravelPackage,
} from '../data/destinations';
import type { BagItem } from './PackageDrawer';
import { SafeImage } from './SafeImage';
import { BrandWordmark } from './BrandWordmark';

/* ── Search Modal ── */
interface SearchModalProps {
  onClose: () => void;
  onSelectState: (state: StateChapter) => void;
  onSelectPackage: (pkg: TravelPackage) => void;
}

export function SearchModal({ onClose, onSelectState, onSelectPackage }: SearchModalProps) {
  const [query, setQuery] = useState('');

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

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const states = STATE_CHAPTERS.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.regionLabel.toLowerCase().includes(q) ||
        s.spots.some((sp) => sp.name.toLowerCase().includes(q)),
    ).slice(0, 6);

    const pkgs = PACKAGES.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.stateName.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q),
    ).slice(0, 4);

    return { states, pkgs };
  }, [query]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0C0E]/85 backdrop-blur-md flex items-start justify-center pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-20 px-3 sm:px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search destinations and packages"
    >
      <div
        className="w-full max-w-2xl max-h-[92dvh] flex flex-col bg-[#121417] border border-white/12 overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 sm:gap-3 px-4 sm:px-5 py-3 sm:py-4 border-b border-white/[0.08] shrink-0">
          <Search className="w-4 h-4 text-[#C8A97E] shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search states, Tawang, Dawki, Hampi..."
            className="w-full bg-transparent text-base sm:text-sm text-[#F4F5F6] placeholder-[#8E95A0] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-10 h-10 flex items-center justify-center text-[#8E95A0] hover:text-[#F4F5F6] cursor-pointer shrink-0 -mr-1.5"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E95A0] mb-3">
              States & Regions
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {results.states.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onSelectState(s);
                    onClose();
                  }}
                  className="min-h-[48px] flex items-center justify-between gap-3 p-2.5 border border-white/[0.06] bg-[#181B20]/70 hover:border-[#C8A97E] text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 overflow-hidden shrink-0">
                      <SafeImage
                        src={s.image}
                        fallbackSrc={s.fallbackImage}
                        alt={s.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#F4F5F6] truncate">{s.name}</div>
                      <div className="font-mono-tech text-[10px] text-[#8E95A0]">
                        {s.regionLabel} · {formatINR(s.startingPrice)}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A97E] shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {results.pkgs.length > 0 && (
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E95A0] mb-3">
                Curated Packages
              </div>
              <div className="space-y-2">
                {results.pkgs.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onSelectPackage(p);
                      onClose();
                    }}
                    className="w-full min-h-[48px] flex items-center justify-between gap-4 px-3 py-2.5 border border-white/[0.06] hover:border-[#C8A97E] text-left transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-sm text-[#F4F5F6]">{p.title}</div>
                      <div className="font-mono-tech text-[10px] text-[#8E95A0]">
                        {p.stateName} · {p.duration}
                      </div>
                    </div>
                    <span className="font-mono-tech text-sm text-[#C8A97E] whitespace-nowrap">
                      {formatINR(p.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.states.length === 0 && results.pkgs.length === 0 && (
            <p className="text-sm text-[#8E95A0] py-6 text-center">
              No destinations matched “{query}”. Try Ladakh, Meghalaya, Tawang, Kerala, or Udaipur.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Wishlist Drawer ── */
interface WishlistDrawerProps {
  ids: string[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onSelectPackage: (pkg: TravelPackage) => void;
}

export function WishlistDrawer({ ids, onClose, onRemove, onSelectPackage }: WishlistDrawerProps) {
  const savedPackages = PACKAGES.filter((p) => ids.includes(p.id));
  const savedHotels = BOUTIQUE_HOTELS.filter((h) => ids.includes(h.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B0C0E]/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Saved wishlist"
    >
      <div
        className="w-full sm:max-w-md h-[100dvh] bg-[#121417] border-l border-white/10 flex flex-col animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 sm:px-6 pb-4 safe-pt border-b border-white/[0.08]">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8A97E]">
              Saved Collection
            </div>
            <h3 className="font-serif-editorial italic text-2xl text-[#F4F5F6]">Wishlist</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-10 h-10 flex items-center justify-center text-[#8E95A0] hover:text-[#F4F5F6] cursor-pointer -mr-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 safe-pb space-y-4">
          {savedPackages.length === 0 && savedHotels.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <Heart className="w-8 h-8 text-[#8E95A0]/40 mx-auto" strokeWidth={1.3} />
              <p className="text-sm text-[#8E95A0]">
                Your travel wishlist is quiet. Tap any heart to curate your dream India circuit.
              </p>
            </div>
          ) : (
            <>
              {savedPackages.map((p) => (
                <div
                  key={p.id}
                  className="flex gap-3 p-3 border border-white/[0.08] bg-[#181B20]"
                >
                  <div className="w-20 h-20 shrink-0 overflow-hidden">
                    <SafeImage
                      src={p.image}
                      fallbackSrc={p.fallbackImage}
                      alt={p.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase text-[#C8A97E]">
                        {p.stateName} · {p.duration}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectPackage(p);
                          onClose();
                        }}
                        className="text-sm font-medium text-[#F4F5F6] hover:text-[#C8A97E] text-left truncate block w-full cursor-pointer"
                      >
                        {p.title}
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs text-[#F4F5F6]">
                        {formatINR(p.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemove(p.id)}
                        className="min-h-[36px] px-2 -mr-2 text-xs text-[#8E95A0] hover:text-[#F4F5F6] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {savedHotels.map((h) => (
                <div
                  key={h.id}
                  className="flex gap-3 p-3 border border-white/[0.08] bg-[#181B20]"
                >
                  <div className="w-20 h-20 shrink-0 overflow-hidden">
                    <SafeImage
                      src={h.image}
                      fallbackSrc={h.fallbackImage}
                      alt={h.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase text-[#C8A97E]">
                        Boutique Stay · {h.state}
                      </div>
                      <div className="text-sm font-medium text-[#F4F5F6] truncate">{h.name}</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs text-[#F4F5F6]">
                        {formatINR(h.ratePerNight)} / night
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemove(h.id)}
                        className="min-h-[36px] px-2 -mr-2 text-xs text-[#8E95A0] hover:text-[#F4F5F6] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Booking Bag Drawer ── */
interface BagDrawerProps {
  items: BagItem[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function BagDrawer({ items, onClose, onRemove, onClear }: BagDrawerProps) {
  const [confirmed, setConfirmed] = useState(false);
  const subtotal = items.reduce((sum, i) => sum + i.totalPrice, 0);

  const handleConfirm = () => {
    setConfirmed(true);
    window.setTimeout(() => {
      onClear();
    }, 400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B0C0E]/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Expedition booking bag"
    >
      <div
        className="w-full sm:max-w-md h-[100dvh] bg-[#121417] border-l border-white/10 flex flex-col animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 sm:px-6 pb-4 safe-pt border-b border-white/[0.08]">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8A97E]">
              Expedition Summary
            </div>
            <h3 className="font-serif-editorial italic text-2xl text-[#F4F5F6]">Booking Bag</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-10 h-10 flex items-center justify-center text-[#8E95A0] hover:text-[#F4F5F6] cursor-pointer -mr-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {confirmed ? (
            <div className="py-16 text-center space-y-4">
              <CheckCircle2 className="w-11 h-11 text-[#C8A97E] mx-auto" strokeWidth={1.5} />
              <div className="font-serif-editorial italic text-3xl text-[#F4F5F6]">
                Inquiry Reserved
              </div>
              <p className="text-sm text-[#8E95A0] max-w-xs mx-auto leading-relaxed">
                Our regional trip curator has received your itinerary request and will confirm permits and boutique availability shortly.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 border border-[#C8A97E] text-[#C8A97E] font-mono-tech text-xs uppercase tracking-[0.16em] cursor-pointer"
              >
                Return to Atlas
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <ShoppingBag className="w-8 h-8 text-[#8E95A0]/40 mx-auto" strokeWidth={1.3} />
              <p className="text-sm text-[#8E95A0]">
                No journeys added yet. Open any curated package to customize guests, dates, and stay tier.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="p-3.5 border border-white/[0.08] bg-[#181B20] space-y-3">
                <div className="flex gap-3">
                  <div className="w-20 h-20 overflow-hidden shrink-0">
                    <SafeImage
                      src={item.image}
                      fallbackSrc={item.fallbackImage}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-mono-tech text-[10px] uppercase text-[#C8A97E]">
                      {item.stateName} · {item.tier}
                    </div>
                    <div className="text-sm font-medium text-[#F4F5F6] truncate">{item.title}</div>
                    <div className="font-mono-tech text-[11px] text-[#8E95A0] mt-1">
                      {item.travelers} guest{item.travelers > 1 ? 's' : ''} · {item.date}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label="Remove item"
                    className="w-10 h-10 flex items-center justify-center text-[#8E95A0] hover:text-[#F4F5F6] self-start -mt-1.5 -mr-2 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/[0.06] text-xs">
                  <span className="text-[#8E95A0]">{item.duration}</span>
                  <span className="font-mono-tech text-[#C8A97E] tabular-nums">
                    {formatINR(item.totalPrice)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {!confirmed && items.length > 0 && (
          <div className="px-5 pt-4 safe-pb sm:p-6 border-t border-white/10 bg-[#0B0C0E] space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-[#8E95A0]">Estimated Total (INR)</span>
              <span className="font-mono-tech text-2xl text-[#C8A97E] tabular-nums">
                {formatINR(subtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleConfirm}
              className="w-full min-h-[48px] py-3.5 bg-[#C8A97E] text-[#0B0C0E] font-mono-tech text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#D49A5A] transition-colors cursor-pointer"
            >
              Hold Itinerary & Request Call
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Full-Screen Editorial Menu Overlay ── */
interface MenuOverlayProps {
  onClose: () => void;
  onJumpSection: (id: string) => void;
  onJumpState: (stateId: string) => void;
}

export function MenuOverlay({ onClose, onJumpSection, onJumpState }: MenuOverlayProps) {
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

  const primaryLinks = [
    { label: 'India Map Atlas', id: 'atlas' },
    { label: 'Northeast Circuit', id: 'northeast' },
    { label: 'Explore Categories', id: 'categories' },
    { label: 'Curated Packages', id: 'packages' },
    { label: 'Boutique Hotels', id: 'hotels' },
    { label: 'Journal & Trust', id: 'trust' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 h-[100dvh] bg-[#0B0C0E]/98 backdrop-blur-xl flex flex-col justify-between px-5 sm:px-8 lg:px-12 safe-pt safe-pb overflow-y-auto animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 sm:pb-6">
        <BrandWordmark size="sm" />
        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] px-2 -mr-2 inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F4F5F6] hover:text-[#C8A97E] cursor-pointer"
        >
          Close
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-10 lg:gap-12 py-8 sm:py-12">
        <nav className="lg:col-span-7 space-y-2 sm:space-y-3">
          {primaryLinks.map((link, idx) => (
            <button
              key={link.id}
              type="button"
              onClick={() => {
                onJumpSection(link.id);
                onClose();
              }}
              className="group flex items-baseline gap-4 w-full text-left py-2.5 sm:py-2 border-b border-white/[0.06] cursor-pointer"
            >
              <span className="font-mono-tech text-xs text-[#C8A97E]">
                0{idx + 1}
              </span>
              <span className="font-display text-2xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#F4F5F6] group-hover:text-[#C8A97E] transition-colors">
                {link.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="lg:col-span-5 space-y-5 sm:space-y-6">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C8A97E]">
            Direct State Jump
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-x-4 gap-y-1.5">
            {STATE_CHAPTERS.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  onJumpState(st.id);
                  onClose();
                }}
                className="text-left py-1.5 text-sm text-[#8E95A0] hover:text-[#F4F5F6] transition-colors cursor-pointer"
              >
                {st.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#8E95A0]">
        <span>Transparent INR Pricing · Verified Local Hosts</span>
        <span>North · West · South · Northeast India</span>
      </div>
    </div>
  );
}
