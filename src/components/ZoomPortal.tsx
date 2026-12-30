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
      {/* Full-screen hero zoom-through backdrop */}
      <div className="relative min-h-[72vh] w-full overflow-hidden flex flex-col justify-between">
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

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0C0E]/75 via-[#0B0C0E]/35 to-[#0B0C0E]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0C0E]/85 via-transparent to-[#0B0C0E]/55" />

        {/* Top portal navigation bar */}
        <div className="relative z-10 flex items-center justify-between gap-4 px-6 lg:px-12 py-6">
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex items-center gap-2.5 px-4 py-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#F4F5F6] border border-white/15 bg-[#0B0C0E]/60 backdrop-blur-md hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Atlas
          </button>

          <div className="hidden sm:flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#F4F5F6]/80">
            <span>{state.regionLabel}</span>
            <span className="text-[#C8A97E]">·</span>
            <span>ESC to exit</span>
          </div>
        </div>

        {/* Monumental layered display center */}
        <div className="relative z-10 px-6 lg:px-12 pt-12 pb-10 max-w-7xl mx-auto w-full">
          <div className="animate-fade-up" style={{ animationDelay: '120ms' }}>
            <div className="font-cinzel text-xs sm:text-sm tracking-[0.28em] uppercase text-[#C8A97E] mb-3">
              Chapter {state.index} · {activeSpot.name}
            </div>
            <h2 className="font-display text-[clamp(3.4rem,9.5vw,8rem)] leading-[0.9] tracking-tight text-[#F4F5F6] uppercase">
              {state.shortTitle}
            </h2>
            <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[#F4F5F6]/90 mt-4 max-w-2xl">
              “{state.tagline}”
            </p>
          </div>

          <div
            className="mt-10 pt-6 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-up"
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
        <div className="relative bg-gradient-to-b from-[#0B0C0E] via-[#121417] to-[#0B0C0E] border-y border-white/[0.08] py-12 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center space-y-2 mb-2">
            <div className="font-cinzel text-xs uppercase tracking-[0.26em] text-[#C8A97E]">
              Authentic Visual Collection · {galleryCards.length} Places
            </div>
            <h3 className="font-syne text-3xl sm:text-4xl font-semibold text-[#F4F5F6]">
              Explore {state.name} in Depth
            </h3>
            <p className="font-serif-editorial italic text-xl text-[#8E95A0]">
              Swipe, click the angled cards, or tap Expand for full-screen photography directly from {state.name}.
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
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 space-y-12">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-cinzel text-2xl sm:text-3xl tracking-wide text-[#F4F5F6] uppercase">
              Field Notes & Key Locations
            </h3>
            <p className="text-[15.5px] leading-relaxed text-[#8E95A0] max-w-2xl">
              {state.lore}
            </p>

            {/* Clickable destination pins list */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {state.spots.map((spot) => {
                const isSelected = spot.id === activeSpot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveSpot(spot)}
                    className={`text-left p-5 border transition-colors cursor-pointer ${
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
          <div className="lg:col-span-5 border border-white/[0.08] bg-[#121417] p-6 sm:p-8 space-y-6">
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
              className="w-full py-3.5 px-6 bg-[#C8A97E] text-[#0B0C0E] font-mono-tech text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#D49A5A] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Configure {state.name} Package
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
