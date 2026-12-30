import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Maximize2,
  Pause,
  Play,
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
 * Responsive 3D Spatial Perspective Carousel optimized for mobile, tablet,
 * and desktop: dynamically adapts card dimensions & 3D fan offsets to the
 * stage width so cards never clip awkwardly on phones or portrait tablets.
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
  const [manualPause, setManualPause] = useState(false);
  const [stageWidth, setStageWidth] = useState(1024);
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);
  const lightboxStartX = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

  const count = cards.length;
  const current = cards[active] || cards[0];

  useEffect(() => {
    setActive(0);
  }, [regionTitle, count]);

  // Observe stage width so 3D card spacing scales smoothly across mobile/tablet/desktop
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setStageWidth(el.clientWidth || window.innerWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isMobile = stageWidth < 600;
  const isTablet = stageWidth >= 600 && stageWidth < 1024;

  const goNext = useCallback(() => {
    setActive((i) => (i + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setActive((i) => (i - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (!autoPlay || paused || manualPause || expanded || count <= 1) return;
    const t = window.setInterval(goNext, 5500);
    return () => window.clearInterval(t);
  }, [autoPlay, paused, manualPause, expanded, count, goNext]);

  useEffect(() => {
    if (!expanded) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [expanded, goNext, goPrev]);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
    pointerStartY.current = e.clientY;
    didSwipeRef.current = false;
  };
  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null || pointerStartY.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    const dy = e.clientY - pointerStartY.current;
    pointerStartX.current = null;
    pointerStartY.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      didSwipeRef.current = true;
      if (dx < 0) goNext();
      else goPrev();
    }
  };
  const handlePointerCancel = () => {
    pointerStartX.current = null;
    pointerStartY.current = null;
  };

  if (!count) return null;

  const isSaved = wishlistedIds.includes(current.id);

  const getOffset = (idx: number) => {
    let diff = idx - active;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  // Compute responsive geometry
  const cardWidth = isMobile
    ? Math.max(244, Math.min(306, Math.round(stageWidth * 0.78)))
    : isTablet
      ? 316
      : 356;
  const cardHeight = isMobile ? 392 : isTablet ? 446 : 490;
  const offset1 = isMobile ? Math.round(stageWidth * 0.34) : isTablet ? 196 : 255;
  const offset2 = isMobile ? 0 : isTablet ? 332 : 425;
  const maxVisibleAbs = isMobile ? 1 : 2;

  return (
    <div
      className="relative w-full py-5 sm:py-9 select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Top frosted explorer bar */}
      <div className="flex items-center justify-center mb-5 sm:mb-8 px-4">
        <div className="inline-flex items-center gap-1.5 sm:gap-2.5 max-w-full px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/[0.06] backdrop-blur-xl border border-white/[0.18] shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous place photo"
            className="w-9 h-9 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#F4F5F6]/85 hover:bg-white/10 active:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#F4F5F6]/90 px-2 truncate max-w-[185px] sm:max-w-none">
            {regionTitle} Explorer
          </span>
          {autoPlay && (
            <button
              type="button"
              onClick={() => setManualPause((p) => !p)}
              aria-label={manualPause ? 'Resume auto rotation' : 'Pause auto rotation'}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#C8A97E] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              {manualPause ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          )}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next place photo"
            className="w-9 h-9 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#F4F5F6]/85 hover:bg-white/10 active:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Responsive 3D Perspective Stage ── */}
      <div
        ref={stageRef}
        className="relative w-full flex items-center justify-center overflow-hidden touch-pan-y"
        style={{
          height: `${cardHeight + 28}px`,
          perspective: isMobile ? '980px' : '1350px',
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_50%_50%,rgba(200,169,126,0.16),transparent_72%)]" />

        {cards.map((card, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          if (abs > maxVisibleAbs) return null;

          const isCenter = offset === 0;
          const sign = offset < 0 ? -1 : 1;

          const translateX = isCenter ? 0 : abs === 1 ? sign * offset1 : sign * offset2;
          const translateZ = isCenter
            ? 0
            : abs === 1
              ? isMobile
                ? -95
                : -110
              : -220;
          const rotateY = isCenter
            ? 0
            : abs === 1
              ? -sign * (isMobile ? 22 : 26)
              : -sign * 34;
          const scale = isCenter ? 1 : abs === 1 ? (isMobile ? 0.8 : 0.84) : 0.72;
          const opacity = isCenter ? 1 : abs === 1 ? (isMobile ? 0.62 : 0.86) : 0.56;
          const zIndex = isCenter ? 30 : abs === 1 ? 20 : 10;

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                if (didSwipeRef.current) {
                  didSwipeRef.current = false;
                  return;
                }
                if (!isCenter) setActive(idx);
                else setExpanded(true);
              }}
              aria-label={isCenter ? `Expand ${card.title}` : `Focus ${card.title}`}
              className="group absolute rounded-[24px] sm:rounded-[28px] overflow-hidden text-left border backdrop-blur-md transition-all duration-[720ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
              style={{
                width: `${cardWidth}px`,
                height: `${cardHeight}px`,
                transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex,
                borderColor: isCenter ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.2)',
                boxShadow: isCenter
                  ? '0 28px 70px rgba(0,0,0,0.68), inset 0 1px 0 rgba(255,255,255,0.3)'
                  : '0 20px 44px rgba(0,0,0,0.52)',
                transformStyle: 'preserve-3d',
              }}
            >
              <SafeImage
                src={card.image}
                fallbackSrc={card.fallbackImage}
                fallbackLabel={card.title}
                alt={`${card.title} — ${card.location}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                draggable={false}
              />

              <div
                className="absolute inset-0"
                style={{
                  background: isCenter
                    ? 'linear-gradient(180deg, rgba(16,16,20,0.24) 0%, rgba(16,16,20,0.04) 36%, rgba(14,15,18,0.84) 72%, rgba(11,12,14,0.95) 100%)'
                    : 'linear-gradient(180deg, rgba(16,16,20,0.18) 0%, rgba(14,15,18,0.35) 55%, rgba(11,12,14,0.92) 100%)',
                }}
              />

              {isCenter && (
                <div className="absolute top-3.5 sm:top-4 inset-x-0 flex items-center justify-center px-4">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.16] backdrop-blur-xl border border-white/25 text-[11px] sm:text-xs font-medium text-[#F4F5F6] shadow-lg">
                    <Maximize2 className="w-3.5 h-3.5" />
                    Tap to Expand
                  </span>
                </div>
              )}

              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-col justify-end gap-1.5 sm:gap-2">
                <div className="flex items-baseline justify-between gap-2.5">
                  <h4
                    className={`font-syne font-semibold text-[#F4F5F6] leading-tight truncate ${
                      isCenter ? 'text-[22px] sm:text-[28px]' : 'text-lg sm:text-xl'
                    }`}
                  >
                    {card.title}
                  </h4>
                  {isCenter && (
                    <span className="font-mono-tech text-[11px] sm:text-xs text-[#F4F5F6]/80 shrink-0 tabular-nums">
                      {active + 1} / {count}
                    </span>
                  )}
                </div>

                {isCenter ? (
                  <>
                    <p className="text-[12.5px] sm:text-[13px] leading-relaxed text-[#F4F5F6]/85 line-clamp-3">
                      {card.description}
                    </p>
                    <div className="pt-2 mt-1 border-t border-white/15 space-y-0.5 text-[10.5px] sm:text-[11px] font-mono-tech text-[#F4F5F6]/75">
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
                  <p className="text-[11px] sm:text-xs text-[#F4F5F6]/72 truncate">{card.location}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Subtle touch-swipe hint on mobile */}
      {isMobile && count > 1 && (
        <div className="text-center mt-1 font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-[#8E95A0]/80">
          Swipe left or right
        </div>
      )}

      {/* ── Floating Glass Pill Dock (safe width on 320px–390px phones) ── */}
      <div className="mt-4 sm:mt-6 flex flex-col items-center gap-3.5 sm:gap-4 px-3 sm:px-4">
        <div className="flex items-center gap-2 sm:gap-4 max-w-[calc(100vw-1.5rem)] sm:max-w-lg px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-full bg-white/[0.07] backdrop-blur-2xl border border-white/[0.2] shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white/[0.1] hover:bg-white/[0.2] active:bg-white/[0.25] flex items-center justify-center text-[#F4F5F6] transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-white/30 shrink-0 shadow-md">
            <SafeImage
              src={current.image}
              fallbackSrc={current.fallbackImage}
              alt={current.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="min-w-0 flex-1 sm:min-w-[165px] pr-0.5">
            <div className="font-syne text-xs sm:text-sm font-semibold text-[#F4F5F6] leading-tight truncate">
              {regionTitle}
            </div>
            <div className="font-serif-editorial italic text-xs sm:text-sm text-[#C8A97E] leading-tight truncate">
              {current.title}
            </div>
            <div className="hidden sm:block text-[10px] text-[#8E95A0] truncate">
              {regionSubtitle}
            </div>
          </div>

          {onToggleWishlist && (
            <button
              type="button"
              onClick={() => onToggleWishlist(current.id)}
              aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full hover:bg-white/10 active:bg-white/15 flex items-center justify-center text-[#F4F5F6] transition-colors cursor-pointer shrink-0"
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
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white/[0.1] hover:bg-white/[0.2] active:bg-white/[0.25] flex items-center justify-center text-[#F4F5F6] transition-colors cursor-pointer shrink-0"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Pagination dots with generous touch hit area */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {cards.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Jump to ${c.title}`}
              className="p-2 flex items-center justify-center cursor-pointer"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  idx === active ? 'w-6 bg-[#F4F5F6]' : 'w-1.5 bg-white/30 hover:bg-white/55'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* ── Expanded Fullscreen Lightbox View (Mobile Swipe + Safe Area) ── */}
      {expanded && (
        <div
          className="fixed inset-0 z-[70] bg-[#0B0C0E]/96 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8 safe-pt safe-pb animate-fade-up"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setExpanded(false)}
          onPointerDown={(e) => {
            lightboxStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (lightboxStartX.current === null) return;
            const dx = e.clientX - lightboxStartX.current;
            lightboxStartX.current = null;
            if (Math.abs(dx) > 48) {
              e.stopPropagation();
              if (dx < 0) goNext();
              else goPrev();
            }
          }}
        >
          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-label="Close expanded view"
            className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 sm:right-6 w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#F4F5F6] hover:bg-white/20 cursor-pointer z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Desktop/Tablet side arrows */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous photo"
            className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/20 items-center justify-center text-[#F4F5F6] hover:border-[#C8A97E] cursor-pointer z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-5xl w-full rounded-[22px] sm:rounded-[28px] overflow-hidden border border-white/25 bg-[#121417] shadow-2xl max-h-[80dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full shrink-0">
              <SafeImage
                key={current.id}
                src={current.image}
                fallbackSrc={current.fallbackImage}
                alt={current.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-transparent to-transparent" />
            </div>
            <div className="p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 overflow-y-auto">
              <div className="space-y-1.5 sm:space-y-2 max-w-2xl">
                <div className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#C8A97E]">
                  {regionTitle} · {active + 1} / {count}
                </div>
                <h4 className="font-syne text-2xl sm:text-4xl font-semibold text-[#F4F5F6]">
                  {current.title}
                </h4>
                <p className="text-sm sm:text-base text-[#F4F5F6]/80 leading-relaxed">
                  {current.description}
                </p>
              </div>
              <div className="font-mono-tech text-xs text-[#8E95A0] text-left sm:text-right shrink-0 pt-2 sm:pt-0 border-t border-white/10 sm:border-t-0">
                <div className="text-[#F4F5F6]">{current.location}</div>
                <div className="text-[#C8A97E] mt-1">{current.coords}</div>
              </div>
            </div>
          </div>

          {/* Mobile bottom prev/next controls so thumbs never block the photo */}
          <div
            className="flex md:hidden items-center justify-center gap-4 mt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#F4F5F6] active:bg-white/20 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-mono-tech text-xs text-[#8E95A0] tabular-nums min-w-[60px] text-center">
              {active + 1} / {count}
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#F4F5F6] active:bg-white/20 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next photo"
            className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/20 items-center justify-center text-[#F4F5F6] hover:border-[#C8A97E] cursor-pointer z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
