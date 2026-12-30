import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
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
  const [paused, setPaused] = useState(false);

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
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-24 pb-8 px-6 lg:px-10 bg-[#0B0C0E]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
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

      {/* ── Top Corner Telemetry HUD (syncs sideways with each slide) ── */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex flex-wrap items-start justify-between gap-6 pt-2">
        <div
          key={`hud-l-${slide.id}`}
          className={`font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#F4F5F6]/90 space-y-1 ${
            direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
          }`}
        >
          <div className="text-[#C8A97E] font-medium">{slide.kicker}</div>
          <div>{slide.coords}</div>
        </div>

        <div className="hidden md:flex flex-col items-center gap-1 text-center font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F4F5F6]/80">
          <Compass className="w-4 h-4 text-[#C8A97E]" strokeWidth={1.5} />
          <span>Official India Atlas</span>
          <span className="text-[#C8A97E] font-medium">{slide.altitude}</span>
        </div>

        <div
          key={`hud-r-${slide.id}`}
          className={`font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#F4F5F6]/90 text-right space-y-1 ${
            direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
          }`}
        >
          <div className="text-[#C8A97E] font-medium">Best Season: {slide.season}</div>
          <div>
            Avg Temp: {slide.avgTemp} · From {formatINR(slide.priceFrom)}
          </div>
        </div>
      </div>

      {/* ── Center Monumental Display Typography (Magical Sideways Swap) ── */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto my-auto py-8 flex flex-col items-center text-center">
        {/* Outgoing ghost text drifting out sideways */}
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
            <div className="font-display uppercase leading-[0.82] text-[clamp(4.6rem,16vw,14rem)] text-[#F4F5F6]/30">
              {prevSlide.displayMain}
            </div>
          </div>
        )}

        {/* Active Hero Copy gliding in with staggered choreography */}
        <div
          key={`content-${slide.id}-${transitionKey}`}
          className="relative w-full flex flex-col items-center"
        >
          <span
            className={`font-mono-tech text-xs sm:text-[13px] uppercase tracking-[0.34em] text-[#C8A97E] mb-3 font-medium ${
              direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
            }`}
            style={{ animationDelay: '60ms' }}
          >
            {slide.displayTop} · Chapter {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>

          {/* Monumental BIG uppercase hero headline */}
          <h1
            className={`font-display uppercase leading-[0.84] text-[clamp(4.8rem,17.5vw,14.5rem)] text-transparent bg-clip-text bg-gradient-to-b from-[#F4F5F6] via-[#EFE6D6] to-[#C8A97E]/65 drop-shadow-[0_28px_60px_rgba(0,0,0,0.6)] select-none ${
              direction === 'next' ? 'hero-title-in-next' : 'hero-title-in-prev'
            }`}
          >
            {slide.displayMain}
          </h1>

          {/* Signature Basgira wordmark */}
          <div
            className={`mt-4 sm:-mt-3 ${
              direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
            }`}
            style={{ animationDelay: '150ms' }}
          >
            <BrandWordmark size="lg" tone="gold" />
          </div>

          <p
            className={`font-mono-tech text-xs sm:text-sm uppercase tracking-[0.32em] text-[#F4F5F6]/95 mt-5 font-medium ${
              direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
            }`}
            style={{ animationDelay: '220ms' }}
          >
            {slide.tagline}
          </p>

          <p
            className={`font-serif-editorial italic text-2xl sm:text-[28px] leading-snug text-[#F4F5F6]/88 max-w-2xl mt-3 ${
              direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
            }`}
            style={{ animationDelay: '290ms' }}
          >
            {slide.subtitle}
          </p>

          <div
            className={`mt-8 flex flex-wrap items-center justify-center gap-4 ${
              direction === 'next' ? 'hero-sub-in-next' : 'hero-sub-in-prev'
            }`}
            style={{ animationDelay: '350ms' }}
          >
            <button
              type="button"
              onClick={onBeginJourney}
              className="group inline-flex items-center gap-3 px-7 py-4 bg-[#C8A97E] text-[#0B0C0E] font-mono-tech text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#D49A5A] transition-colors cursor-pointer whitespace-nowrap"
            >
              Begin Map Journey
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => onOpenPortal(linkedState)}
              className="inline-flex items-center gap-2.5 px-6 py-4 border border-white/25 bg-[#0B0C0E]/55 backdrop-blur-md text-[#F4F5F6] font-mono-tech text-xs uppercase tracking-[0.18em] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors cursor-pointer whitespace-nowrap"
            >
              Open {slide.displayMain} Portal
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Bottom Slide Navigation & Live 10-Second Progress Bar ── */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto space-y-4 border-t border-white/[0.12] pt-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Interactive chapter jump tabs with live 10s fill bar */}
          <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar">
            {HERO_SLIDES.map((s, idx) => {
              const isActive = idx === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(idx, idx > index ? 'next' : 'prev')}
                  className="group text-left min-w-[76px] sm:min-w-[104px] cursor-pointer"
                  aria-label={`Show ${s.displayMain}`}
                >
                  <div className="flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] mb-1.5">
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

          {/* Prev / Next Controls + Auto indicator */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden lg:inline font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#8E95A0]">
              {paused ? 'Paused on hover' : 'Auto slide · 10s'}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous destination"
              className="w-10 h-10 flex items-center justify-center border border-white/18 bg-[#0B0C0E]/55 text-[#F4F5F6] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next destination"
              className="w-10 h-10 flex items-center justify-center border border-white/18 bg-[#0B0C0E]/55 text-[#F4F5F6] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
