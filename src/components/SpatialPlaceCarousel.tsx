import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Maximize2,
  X,
} from 'lucide-react';
import type { PlacePhotoCard } from '../data/destinations';
import { SafeImage } from './SafeImage';

interface SpatialPlaceCarouselProps {
  regionTitle: string;
  regionSubtitle: string;
  cards: PlacePhotoCard[];
  wishlistedIds?: string[];
  onToggleWishlist?: (id: string) => void;
  autoPlay?: boolean;
}

/**
 * Glassmorphic 3D Spatial Perspective Carousel modeled directly after the
 * floating VisionOS-style reference: a crisp center frosted-glass hero card
 * flanked by angled 3D side wing cards, Expand lightbox button, floating
 * bottom circular-thumb pill dock, and smooth click/drag/keyboard navigation.
 */
export function SpatialPlaceCarousel({
  regionTitle,
  regionSubtitle,
  cards,
  wishlistedIds = [],
  onToggleWishlist,
  autoPlay = false,
}: SpatialPlaceCarouselProps) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const count = cards.length;
  const current = cards[active] || cards[0];

  useEffect(() => {
    setActive(0);
  }, [regionTitle, count]);

  const goNext = useCallback(() => {
    setActive((i) => (i + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setActive((i) => (i - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (!autoPlay || paused || expanded || count <= 1) return;
    const t = window.setInterval(goNext, 5500);
    return () => window.clearInterval(t);
  }, [autoPlay, paused, expanded, count, goNext]);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded, goNext, goPrev]);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };
  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  if (!count) return null;

  const isSaved = wishlistedIds.includes(current.id);

  // Compute signed shortest circular offset for 3D fan positioning
  const getOffset = (idx: number) => {
    let diff = idx - active;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <div
      className="relative w-full py-6 sm:py-10 select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Top atmospheric browser-like frosted bar */}
      <div className="flex items-center justify-center mb-6 sm:mb-8 px-4">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.06] backdrop-blur-xl border border-white/[0.18] shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous place photo"
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#F4F5F6]/80 hover:bg-white/10 hover:text-[#F4F5F6] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#F4F5F6]/90 px-3 whitespace-nowrap">
            {regionTitle} Explorer
          </span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next place photo"
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#F4F5F6]/80 hover:bg-white/10 hover:text-[#F4F5F6] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── 3D Perspective Stage ── */}
      <div
        className="relative h-[470px] sm:h-[520px] w-full flex items-center justify-center overflow-hidden touch-pan-y"
        style={{ perspective: '1350px' }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {/* Warm ambient radial backdrop */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_50%_50%,rgba(200,169,126,0.16),transparent_72%)]" />

        {cards.map((card, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          if (abs > 2) return null;

          const isCenter = offset === 0;
          const sign = offset < 0 ? -1 : 1;

          // Match exact spatial fan geometry from the reference screenshot
          const translateX = isCenter
            ? 0
            : abs === 1
              ? sign * 255
              : sign * 425;
          const translateZ = isCenter ? 0 : abs === 1 ? -110 : -220;
          const rotateY = isCenter ? 0 : abs === 1 ? -sign * 26 : -sign * 34;
          const scale = isCenter ? 1 : abs === 1 ? 0.84 : 0.72;
          const opacity = isCenter ? 1 : abs === 1 ? 0.86 : 0.56;
          const zIndex = isCenter ? 30 : abs === 1 ? 20 : 10;

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                if (!isCenter) setActive(idx);
                else setExpanded(true);
              }}
              aria-label={isCenter ? `Expand ${card.title}` : `Focus ${card.title}`}
              className="group absolute w-[300px] sm:w-[356px] h-[440px] sm:h-[490px] rounded-[28px] overflow-hidden text-left border backdrop-blur-md transition-all duration-[780ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
              style={{
                transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex,
                borderColor: isCenter
                  ? 'rgba(255,255,255,0.34)'
                  : 'rgba(255,255,255,0.2)',
                boxShadow: isCenter
                  ? '0 32px 80px rgba(0,0,0,0.68), inset 0 1px 0 rgba(255,255,255,0.3)'
                  : '0 22px 50px rgba(0,0,0,0.52)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Full-bleed real destination photography */}
              <SafeImage
                src={card.image}
                fallbackSrc={card.fallbackImage}
                fallbackLabel={card.title}
                alt={`${card.title} — ${card.location}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Subtle frosted top highlight + dark bottom legibility veil */}
              <div
                className="absolute inset-0"
                style={{
                  background: isCenter
                    ? 'linear-gradient(180deg, rgba(16,16,20,0.24) 0%, rgba(16,16,20,0.04) 36%, rgba(14,15,18,0.82) 72%, rgba(11,12,14,0.94) 100%)'
                    : 'linear-gradient(180deg, rgba(16,16,20,0.18) 0%, rgba(14,15,18,0.35) 55%, rgba(11,12,14,0.92) 100%)',
                }}
              />

              {/* Top glass Expand pill (only on active center card) */}
              {isCenter && (
                <div className="absolute top-4 inset-x-0 flex items-center justify-center px-5">
                  <span
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/[0.16] backdrop-blur-xl border border-white/25 text-xs font-medium text-[#F4F5F6] shadow-lg"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Expand
                  </span>
                </div>
              )}

              {/* Bottom Glass Content Overlay */}
              <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col justify-end gap-2">
                <div className="flex items-baseline justify-between gap-3">
                  <h4
                    className={`font-syne font-semibold text-[#F4F5F6] leading-tight truncate ${
                      isCenter ? 'text-[26px] sm:text-[30px]' : 'text-xl'
                    }`}
                  >
                    {card.title}
                  </h4>
                  {isCenter && (
                    <span className="font-mono-tech text-xs text-[#F4F5F6]/80 shrink-0 tabular-nums">
                      {active + 1} / {count}
                    </span>
                  )}
                </div>

                {isCenter ? (
                  <>
                    <p className="text-[13px] leading-relaxed text-[#F4F5F6]/85 line-clamp-3">
                      {card.description}
                    </p>
                    <div className="pt-2.5 mt-1 border-t border-white/15 space-y-0.5 text-[11px] font-mono-tech text-[#F4F5F6]/75">
                      <div className="inline-flex items-center gap-1.5 truncate max-w-full">
                        <MapPin className="w-3 h-3 text-[#C8A97E] shrink-0" />
                        <span className="truncate">{card.location}</span>
                      </div>
                      <div className="text-[#C8A97E]/90 tabular-nums pl-[18px]">
                        {card.coords}
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-[#F4F5F6]/72 truncate">{card.location}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* ── Floating Glass Pill Dock (matching reference bottom bar) ── */}
      <div className="mt-6 flex flex-col items-center gap-4 px-4">
        <div className="inline-flex items-center gap-3 sm:gap-4 px-3.5 py-2.5 rounded-full bg-white/[0.07] backdrop-blur-2xl border border-white/[0.2] shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-full bg-white/[0.1] hover:bg-white/[0.2] flex items-center justify-center text-[#F4F5F6] transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Circular thumbnail */}
          <div className="w-12 h-12 rounded-full overflow-hidden border border-white/30 shrink-0 shadow-md">
            <SafeImage
              src={current.image}
              fallbackSrc={current.fallbackImage}
              alt={current.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="min-w-[130px] sm:min-w-[175px] pr-1">
            <div className="font-syne text-sm font-semibold text-[#F4F5F6] leading-tight truncate">
              {regionTitle}
            </div>
            <div className="font-serif-editorial italic text-sm text-[#C8A97E] leading-tight truncate">
              {current.title}
            </div>
            <div className="text-[10px] text-[#8E95A0] truncate">{regionSubtitle}</div>
          </div>

          {onToggleWishlist && (
            <button
              type="button"
              onClick={() => onToggleWishlist(current.id)}
              aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
              className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-[#F4F5F6] transition-colors cursor-pointer shrink-0"
            >
              <Heart
                className={`w-4 h-4 ${isSaved ? 'fill-[#C8A97E] text-[#C8A97E]' : ''}`}
              />
            </button>
          )}

          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="w-9 h-9 rounded-full bg-white/[0.1] hover:bg-white/[0.2] flex items-center justify-center text-[#F4F5F6] transition-colors cursor-pointer shrink-0"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Sleek pagination dots */}
        <div className="flex items-center gap-2">
          {cards.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Jump to ${c.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === active ? 'w-6 bg-[#F4F5F6]' : 'w-1.5 bg-white/30 hover:bg-white/55'
              }`}
            />
          ))}
        </div>
      </div>

      {/* ── Expanded Fullscreen Lightbox View ── */}
      {expanded && (
        <div
          className="fixed inset-0 z-[70] bg-[#0B0C0E]/94 backdrop-blur-xl flex items-center justify-center p-4 sm:p-10 animate-fade-up"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setExpanded(false)}
        >
          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-label="Close expanded view"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#F4F5F6] hover:bg-white/20 cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous photo"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#F4F5F6] hover:border-[#C8A97E] cursor-pointer z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-5xl w-full rounded-[28px] overflow-hidden border border-white/25 bg-[#121417] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full">
              <SafeImage
                key={current.id}
                src={current.image}
                fallbackSrc={current.fallbackImage}
                alt={current.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-transparent to-transparent" />
            </div>
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#C8A97E]">
                  {regionTitle} · {active + 1} / {count}
                </div>
                <h4 className="font-syne text-3xl sm:text-4xl font-semibold text-[#F4F5F6]">
                  {current.title}
                </h4>
                <p className="text-sm sm:text-base text-[#F4F5F6]/80 leading-relaxed">
                  {current.description}
                </p>
              </div>
              <div className="font-mono-tech text-xs text-[#8E95A0] text-left sm:text-right shrink-0">
                <div className="text-[#F4F5F6]">{current.location}</div>
                <div className="text-[#C8A97E] mt-1">{current.coords}</div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next photo"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#F4F5F6] hover:border-[#C8A97E] cursor-pointer z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
