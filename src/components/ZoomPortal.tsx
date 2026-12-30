import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  MapPin,
  Calendar,
  Mountain,
  Thermometer,
} from 'lucide-react';
import { formatINR, type SpotPin, type StateChapter } from '../data/destinations';
import { STATE_PLACE_GALLERIES } from '../data/placeGalleries';
import { SafeImage } from './SafeImage';
import { SpatialPlaceCarousel } from './SpatialPlaceCarousel';

interface ZoomPortalProps {
  state: StateChapter;
  initialSpot?: SpotPin | null;
  wishlistedIds?: string[];
  onToggleWishlist?: (id: string) => void;
  onClose: () => void;
  onBookState: (state: StateChapter) => void;
}

export function ZoomPortal({
  state,
  initialSpot,
  wishlistedIds = [],
  onToggleWishlist,
  onClose,
  onBookState,
}: ZoomPortalProps) {
  const [closing, setClosing] = useState(false);
  const [activeSpot, setActiveSpot] = useState<SpotPin>(initialSpot || state.spots[0]);
  const [stage, setStage] = useState<'entering' | 'open'>('entering');

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => setStage('open'), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClose = () => {
    setClosing(true);
    window.setTimeout(() => onClose(), 380);
  };

  const galleryCards = STATE_PLACE_GALLERIES[state.id] || [];

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#0B0C0E] overflow-y-auto transition-opacity duration-400 ${
        closing ? 'opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`${state.name} destination portal`}
    >
      {/* Sticky top portal navigation bar with safe-area support */}
      <div className="sticky top-0 z-30 flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-12 pb-3 safe-pt bg-[#0B0C0E]/82 backdrop-blur-md border-b border-white/[0.06]">
        <button
          type="button"
          onClick={handleClose}
          className="min-h-[44px] inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs font-mono-tech uppercase tracking-[0.15em] text-[#F4F5F6] border border-white/15 bg-[#121417]/80 hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          Back to Atlas
        </button>

        <div className="flex items-center gap-2 sm:gap-3 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#F4F5F6]/80 min-w-0 truncate">
          <span className="truncate">{state.regionLabel}</span>
          <span className="hidden sm:inline text-[#C8A97E]">·</span>
          <span className="hidden sm:inline">ESC to exit</span>
        </div>
      </div>

      {/* Full-screen hero zoom-through backdrop */}
      <div className="relative min-h-[58svh] sm:min-h-[70svh] w-full overflow-hidden flex flex-col justify-end">
        <div
          className="absolute inset-0 will-change-transform transition-all duration-[950ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: closing
              ? 'scale(1.65)'
              : stage === 'open'
                ? 'scale(1)'
                : 'scale(1.42)',
            filter: closing ? 'blur(12px)' : stage === 'open' ? 'blur(0px)' : 'blur(10px)',
            opacity: closing ? 0.15 : 1,
          }}
        >
          <SafeImage
            src={state.image}
            fallbackSrc={state.fallbackImage}
            fallbackLabel={state.name}
            alt={state.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0C0E]/55 via-[#0B0C0E]/35 to-[#0B0C0E]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0C0E]/82 via-transparent to-[#0B0C0E]/50" />

        {/* Monumental layered display center */}
        <div className="relative z-10 px-4 sm:px-6 lg:px-12 pt-16 sm:pt-20 pb-8 sm:pb-10 max-w-7xl mx-auto w-full">
          <div className="animate-fade-up" style={{ animationDelay: '120ms' }}>
            <div className="font-cinzel text-[11px] sm:text-sm tracking-[0.22em] sm:tracking-[0.28em] uppercase text-[#C8A97E] mb-2.5 sm:mb-3">
              Chapter {state.index} · {activeSpot.name}
            </div>
            <h2 className="font-display text-[clamp(2.8rem,9.5vw,8rem)] leading-[0.9] tracking-tight text-[#F4F5F6] uppercase">
              {state.shortTitle}
            </h2>
            <p className="font-serif-editorial italic text-xl sm:text-2xl lg:text-3xl text-[#F4F5F6]/90 mt-3 sm:mt-4 max-w-2xl leading-snug">
              “{state.tagline}”
            </p>
          </div>

          <div
            className="mt-7 sm:mt-10 pt-5 sm:pt-6 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 animate-fade-up"
            style={{ animationDelay: '220ms' }}
          >
            <div>
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E95A0]">
                <Compass className="w-3.5 h-3.5 text-[#C8A97E]" />
                Coordinates
              </div>
              <div className="font-mono-tech text-sm text-[#F4F5F6] mt-1.5 tabular-nums">
                {activeSpot.coords}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E95A0]">
                <Mountain className="w-3.5 h-3.5 text-[#C8A97E]" />
                Elevation
              </div>
              <div className="font-mono-tech text-sm text-[#F4F5F6] mt-1.5 tabular-nums">
                {activeSpot.elevation}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E95A0]">
                <Calendar className="w-3.5 h-3.5 text-[#C8A97E]" />
                Best Season
              </div>
              <div className="font-mono-tech text-sm text-[#F4F5F6] mt-1.5">
                {state.bestSeason}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E95A0]">
                <Thermometer className="w-3.5 h-3.5 text-[#C8A97E]" />
                Climate & Price
              </div>
              <div className="font-mono-tech text-sm text-[#C8A97E] mt-1.5 tabular-nums">
                {state.avgTemp} · From {formatINR(state.startingPrice)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3D Glassmorphic Spatial Photo Gallery (Replaces Color Palette!) ── */}
      {galleryCards.length > 0 && (
        <div className="relative bg-gradient-to-b from-[#0B0C0E] via-[#121417] to-[#0B0C0E] border-y border-white/[0.08] py-9 sm:py-12 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center space-y-2 mb-2">
            <div className="font-cinzel text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#C8A97E]">
              Authentic Visual Collection · {galleryCards.length} Places
            </div>
            <h3 className="font-syne text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F4F5F6]">
              Explore {state.name} in Depth
            </h3>
            <p className="font-serif-editorial italic text-lg sm:text-xl text-[#8E95A0]">
              Swipe, tap side cards, or press Expand for full-screen photography from {state.name}.
            </p>
          </div>

          <SpatialPlaceCarousel
            regionTitle={state.name}
            regionSubtitle={`${state.regionLabel} · ${state.bestSeason}`}
            cards={galleryCards}
            wishlistedIds={wishlistedIds}
            onToggleWishlist={onToggleWishlist}
          />
        </div>
      )}

      {/* Portal deep dive content: spots, lore, itinerary & booking */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-14 space-y-10 sm:space-y-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <h3 className="font-cinzel text-xl sm:text-2xl lg:text-3xl tracking-wide text-[#F4F5F6] uppercase">
              Field Notes & Key Locations
            </h3>
            <p className="text-sm sm:text-[15.5px] leading-relaxed text-[#8E95A0] max-w-2xl">
              {state.lore}
            </p>

            {/* Clickable destination pins list */}
            <div className="grid sm:grid-cols-2 gap-3.5 sm:gap-4 pt-2">
              {state.spots.map((spot) => {
                const isSelected = spot.id === activeSpot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveSpot(spot)}
                    className={`min-h-[44px] text-left p-4 sm:p-5 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#C8A97E] bg-[#181B20]'
                        : 'border-white/[0.08] bg-[#121417] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-syne text-base font-semibold text-[#F4F5F6]">
                        <MapPin className="w-4 h-4 text-[#C8A97E]" />
                        {spot.name}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#8E95A0]">
                        {spot.elevation}
                      </span>
                    </div>
                    <div className="font-serif-editorial italic text-base text-[#C8A97E] mt-1">
                      {spot.subtitle}
                    </div>
                    <p className="text-xs text-[#8E95A0] mt-2 leading-relaxed">
                      {spot.highlight}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: Day-by-day itinerary + booking card */}
          <div className="lg:col-span-5 border border-white/[0.08] bg-[#121417] p-5 sm:p-8 space-y-6">
            <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8A97E]">
                  Curated Expedition · {state.duration}
                </div>
                <div className="font-cinzel text-xl text-[#F4F5F6] mt-1 uppercase tracking-wide">
                  {state.name} Circuit
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono-tech text-xs text-[#8E95A0]">From</div>
                <div className="font-mono-tech text-xl font-semibold text-[#C8A97E] tabular-nums">
                  {formatINR(state.startingPrice)}
                </div>
              </div>
            </div>

            <ol className="space-y-4">
              {state.itinerary.map((d) => (
                <li
                  key={d.day}
                  className="grid grid-cols-[44px_1fr] gap-3 pb-4 border-b border-white/[0.06] last:border-0 last:pb-0"
                >
                  <span className="font-mono-tech text-[11px] text-[#C8A97E] pt-0.5 tabular-nums">
                    D{String(d.day).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="text-sm font-medium text-[#F4F5F6]">
                      {d.title}
                      <span className="ml-2 font-mono-tech text-[10px] text-[#8E95A0] font-normal">
                        {d.location}
                      </span>
                    </div>
                    <p className="text-xs text-[#8E95A0] mt-1 leading-relaxed">
                      {d.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-4">
              <div className="text-xs text-[#8E95A0]">
                Signature Stay:{' '}
                <span className="text-[#F4F5F6]">{state.featuredStay}</span>
              </div>
              <span className="font-mono-tech text-xs text-[#C8A97E] whitespace-nowrap">
                {formatINR(state.featuredStayRate)}/nt
              </span>
            </div>

            <button
              type="button"
              onClick={() => onBookState(state)}
              className="w-full min-h-[48px] py-3.5 px-6 bg-[#C8A97E] text-[#0B0C0E] font-mono-tech text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#D49A5A] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Configure {state.name} Package
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* Sticky mobile & tablet bottom CTA bar */}
      <div className="sticky bottom-0 z-30 lg:hidden bg-[#0B0C0E]/94 backdrop-blur-md border-t border-white/12 px-4 pt-3 safe-pb flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8E95A0] truncate">
            {state.duration} · From
          </div>
          <div className="font-mono-tech text-lg font-semibold text-[#C8A97E] tabular-nums leading-tight">
            {formatINR(state.startingPrice)}
          </div>
        </div>
        <button
          type="button"
          onClick={() => onBookState(state)}
          className="min-h-[46px] px-5 bg-[#C8A97E] text-[#0B0C0E] font-mono-tech text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#D49A5A] transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          Configure
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
