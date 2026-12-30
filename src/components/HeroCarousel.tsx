import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Pause,
  Play,
} from 'lucide-react';
import {
  HERO_SLIDES,
  STATE_CHAPTERS,
  formatINR,
  type StateChapter,
} from '../data/destinations';
import { BrandWordmark } from './BrandWordmark';
import { SafeImage } from './SafeImage';

interface HeroCarouselProps {
  onBeginJourney: () => void;
  onOpenPortal: (state: StateChapter) => void;
}

const SLIDE_DURATION_MS = 10000;

export function HeroCarousel({ onBeginJourney, onOpenPortal }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [transitionKey, setTransitionKey] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [manualPause, setManualPause] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const paused = hovered || manualPause;

  const total = HERO_SLIDES.length;
  const slide = HERO_SLIDES[index];
  const prevSlide = prevIndex !== null ? HERO_SLIDES[prevIndex] : null;

  const goTo = useCallback(
    (nextIdx: number, dir: 'next' | 'prev') => {
      const normalized = (nextIdx + total) % total;
      if (normalized === index) return;
      setDirection(dir);
      setPrevIndex(index);
      setIndex(normalized);
      setTransitionKey((k) => k + 1);
    },
    [index, total],
  );

  const handleNext = useCallback(() => goTo(index + 1, 'next'), [goTo, index]);
  const handlePrev = useCallback(() => goTo(index - 1, 'prev'), [goTo, index]);

  // Automatic 10-second magical sideways slide
  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => {
      handleNext();
    }, SLIDE_DURATION_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, handleNext]);

  // Clear outgoing slide once transition settles
  useEffect(() => {
    if (prevIndex === null) return;
    const id = window.setTimeout(() => setPrevIndex(null), 1100);
    return () => window.clearTimeout(id);
  }, [prevIndex, transitionKey]);

  const linkedState =
    STATE_CHAPTERS.find((s) => s.id === slide.stateId) || STATE_CHAPTERS[0];

  return (
    <section
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 pb-[max(1.25rem,env(safe-area-inset-bottom))] px-4 sm:px-6 lg:px-10 bg-[#0B0C0E] touch-pan-y"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onPointerDown={(e) => {
        touchStartX.current = e.clientX;
        touchStartY.current = e.clientY;
      }}
      onPointerUp={(e) => {
        if (touchStartX.current === null || touchStartY.current === null) return;
        const dx = e.clientX - touchStartX.current;
        const dy = e.clientY - touchStartY.current;
        touchStartX.current = null;
        touchStartY.current = null;
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          if (dx < 0) handleNext();
          else handlePrev();
        }
      }}
      onPointerCancel={() => {
        touchStartX.current = null;
        touchStartY.current = null;
      }}
      aria-label="Featured India destinations"
    >
      {/* ── Background Layer: Cross-drifting Photography with Ken Burns Motion ── */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Outgoing background gliding sideways */}
        {prevSlide && (
          <div
            key={`out-${prevSlide.id}-${transitionKey}`}
            className="absolute inset-0 will-change-transform transition-all duration-[1050ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform:
                direction === 'next'
                  ? 'translate3d(-7%, 0, 0) scale(1.06)'
                  : 'translate3d(7%, 0, 0) scale(1.06)',
              opacity: 0,
              filter: 'blur(6px)',
            }}
          >
            <SafeImage
              src={prevSlide.image}
              fallbackSrc={prevSlide.fallbackImage}
              alt={prevSlide.displayMain}
              className="w-full h-full object-cover object-center"
            />
          </div>
        )}

        {/* Active incoming background gliding in & slowly breathing */}
        <div
          key={`in-${slide.id}-${transitionKey}`}
          className="absolute inset-0 will-change-transform animate-hero-kenburns"
          style={{
            animationName: 'heroKenBurns',
          }}
        >
          <SafeImage
            src={slide.image}
            fallbackSrc={slide.fallbackImage}
            fallbackLabel={slide.displayMain}
            alt={`${slide.displayMain} — ${slide.kicker}`}
            className={`w-full h-full object-cover object-center ${
              transitionKey > 0 ? 'animate-portal-in' : ''
            }`}
          />
        </div>

        {/* Magical warm diagonal light-veil sweep on each transition */}
        {transitionKey > 0 && (
          <div
            key={`sweep-${transitionKey}`}
            className="pointer-events-none absolute inset-y-0 w-1/2 hero-light-sweep"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(212,154,90,0.22) 50%, transparent 100%)',
            }}
          />
        )}

        {/* Measured obsidian vignettes ensuring high legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0C0E]/82 via-[#0B0C0E]/34 to-[#0B0C0E]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_22%,rgba(11,12,14,0.74)_100%)]" />
        <div className="absolute inset-0 film-grain opacity-45 pointer-events-none" />
      </div>

      {/* ── Top Corner Telemetry HUD (clean 2-col on mobile, 3-col on md+) ── */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto grid grid-cols-2 md:grid-cols-3 items-start gap-3 sm:gap-6 pt-1 sm:pt-2">
        <div
          key={`hud-l-${slide.id}`}
          className={`font-mono-tech text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#F4F5F6]/90 space-y-0.5 sm:space-y-1 min-w-0 ${
            direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
          }`}
        >
          <div className="text-[#C8A97E] font-medium truncate">{slide.kicker}</div>
          <div className="truncate">{slide.coords}</div>
        </div>

        <div className="hidden md:flex flex-col items-center gap-1 text-center font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F4F5F6]/80">
          <Compass className="w-4 h-4 text-[#C8A97E]" strokeWidth={1.5} />
          <span>Official India Atlas</span>
          <span className="text-[#C8A97E] font-medium">{slide.altitude}</span>
        </div>

        <div
          key={`hud-r-${slide.id}`}
          className={`font-mono-tech text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#F4F5F6]/90 text-right space-y-0.5 sm:space-y-1 min-w-0 ${
            direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
          }`}
        >
          <div className="text-[#C8A97E] font-medium truncate">{slide.season}</div>
          <div className="truncate">
            {slide.avgTemp} · {formatINR(slide.priceFrom)}
          </div>
        </div>
      </div>

      {/* ── Center Monumental Display Typography (Magical Sideways Swap) ── */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto my-auto py-5 sm:py-8 flex flex-col items-center text-center">
        {prevSlide && (
          <div
            key={`ghost-${prevSlide.id}-${transitionKey}`}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              opacity: 0,
              filter: 'blur(14px)',
              transform:
                direction === 'next'
                  ? 'translate3d(-110px, -50%, 0) scale(0.94)'
                  : 'translate3d(110px, -50%, 0) scale(0.94)',
            }}
            aria-hidden="true"
          >
            <div className="font-display uppercase leading-[0.82] text-[clamp(3.35rem,16vw,14rem)] text-[#F4F5F6]/30">
              {prevSlide.displayMain}
            </div>
          </div>
        )}

        <div
          key={`content-${slide.id}-${transitionKey}`}
          className="relative w-full flex flex-col items-center"
        >
          <span
            className={`font-mono-tech text-[10px] sm:text-[13px] uppercase tracking-[0.22em] sm:tracking-[0.34em] text-[#C8A97E] mb-2 sm:mb-3 font-medium ${
              direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
            }`}
            style={{ animationDelay: '60ms' }}
          >
            {slide.displayTop} · {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>

          <h1
            className={`font-display uppercase leading-[0.86] sm:leading-[0.84] text-[clamp(3.4rem,16vw,14.5rem)] text-transparent bg-clip-text bg-gradient-to-b from-[#F4F5F6] via-[#EFE6D6] to-[#C8A97E]/65 drop-shadow-[0_28px_60px_rgba(0,0,0,0.6)] select-none max-w-full ${
              direction === 'next' ? 'hero-title-in-next' : 'hero-title-in-prev'
            }`}
          >
            {slide.displayMain}
          </h1>

          <div
            className={`mt-2 sm:-mt-2.5 scale-90 sm:scale-100 ${
              direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
            }`}
            style={{ animationDelay: '150ms' }}
          >
            <BrandWordmark size="lg" tone="gold" />
          </div>

          <p
            className={`font-mono-tech text-[10.5px] sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.32em] text-[#F4F5F6]/95 mt-3 sm:mt-5 font-medium px-2 ${
              direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
            }`}
            style={{ animationDelay: '220ms' }}
          >
            {slide.tagline}
          </p>

          <p
            className={`font-serif-editorial italic text-lg sm:text-2xl lg:text-[28px] leading-snug text-[#F4F5F6]/88 max-w-2xl mt-2 sm:mt-3 px-2 ${
              direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
            }`}
            style={{ animationDelay: '290ms' }}
          >
            {slide.subtitle}
          </p>

          <div
            className={`mt-6 sm:mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 px-2 sm:px-0 ${
              direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
            }`}
            style={{ animationDelay: '350ms' }}
          >
            <button
              type="button"
              onClick={onBeginJourney}
              className="group inline-flex items-center justify-center gap-3 px-7 min-h-[48px] bg-[#C8A97E] text-[#0B0C0E] font-mono-tech text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#D49A5A] active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
            >
              Begin Map Journey
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => onOpenPortal(linkedState)}
              className="inline-flex items-center justify-center gap-2.5 px-6 min-h-[48px] border border-white/25 bg-[#0B0C0E]/55 backdrop-blur-md text-[#F4F5F6] font-mono-tech text-xs uppercase tracking-[0.18em] hover:border-[#C8A97E] hover:text-[#C8A97E] active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
            >
              Open {slide.displayMain} Portal
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Bottom Slide Navigation & Live 10-Second Progress Bar ── */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto border-t border-white/[0.12] pt-3.5 sm:pt-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0">
            {HERO_SLIDES.map((s, idx) => {
              const isActive = idx === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(idx, idx > index ? 'next' : 'prev')}
                  className="group text-left min-w-[78px] sm:min-w-[104px] py-1.5 snap-start shrink-0 cursor-pointer"
                  aria-label={`Show ${s.displayMain}`}
                >
                  <div className="flex items-center gap-1.5 font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] mb-1.5">
                    <span className={isActive ? 'text-[#C8A97E] font-medium' : 'text-[#8E95A0]'}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`transition-colors whitespace-nowrap ${
                        isActive
                          ? 'text-[#F4F5F6] font-medium'
                          : 'text-[#8E95A0] group-hover:text-[#F4F5F6]'
                      }`}
                    >
                      {s.displayMain}
                    </span>
                  </div>
                  <div className="h-[2px] w-full bg-white/15 overflow-hidden relative">
                    {isActive && (
                      <div
                        key={`prog-${slide.id}-${transitionKey}-${paused ? 'p' : 'r'}`}
                        className={`h-full w-full bg-[#C8A97E] ${paused ? '' : 'hero-progress-bar'}`}
                        style={paused ? { transform: 'scaleX(0.5)' } : undefined}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setManualPause((p) => !p)}
              aria-label={manualPause ? 'Resume auto slide' : 'Pause auto slide'}
              className="inline-flex items-center gap-1.5 h-11 sm:h-10 px-3.5 border border-white/18 bg-[#0B0C0E]/55 text-[10px] font-mono-tech uppercase tracking-[0.15em] text-[#F4F5F6] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors cursor-pointer"
            >
              {manualPause ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{manualPause ? 'Resume' : 'Pause'}</span>
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous destination"
                className="w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center border border-white/18 bg-[#0B0C0E]/55 text-[#F4F5F6] hover:border-[#C8A97E] hover:text-[#C8A97E] active:bg-white/10 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next destination"
                className="w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center border border-white/18 bg-[#0B0C0E]/55 text-[#F4F5F6] hover:border-[#C8A97E] hover:text-[#C8A97E] active:bg-white/10 transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
