import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import {
  REGIONS,
  STATE_CHAPTERS,
  formatINR,
  type RegionId,
  type SpotPin,
  type StateChapter,
} from '../data/destinations';
import { IndiaMapAtlas } from './IndiaMapAtlas';
import { SafeImage } from './SafeImage';

interface AtlasSectionProps {
  onOpenPortal: (state: StateChapter, spot?: SpotPin) => void;
  onJumpReady?: (jumpFn: (stateId: string) => void) => void;
}

export function AtlasSection({ onOpenPortal, onJumpReady }: AtlasSectionProps) {
  const [activeStateId, setActiveStateId] = useState<string>(STATE_CHAPTERS[0].id);
  const [scrollProgress, setScrollProgress] = useState<number>(0.05);
  const sectionRef = useRef<HTMLElement>(null);
  const chapterRefs = useRef<Record<string, HTMLElement | null>>({});

  const activeIndex = Math.max(
    0,
    STATE_CHAPTERS.findIndex((s) => s.id === activeStateId),
  );
  const activeState = STATE_CHAPTERS[activeIndex] || STATE_CHAPTERS[0];

  const jumpToState = (stateId: string) => {
    setActiveStateId(stateId);
    const el = chapterRefs.current[stateId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  useEffect(() => {
    if (onJumpReady) onJumpReady(jumpToState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onJumpReady]);

  // Observe active scrolling state chapters
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = (visible[0].target as HTMLElement).dataset.stateId;
          if (id) setActiveStateId(id);
        }
      },
      {
        rootMargin: '-32% 0px -32% 0px',
        threshold: [0.15, 0.35, 0.6],
      },
    );

    Object.values(chapterRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Track smooth route trail stroke-dashoffset with rAF
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const container = sectionRef.current;
        if (!container) return;
        const rect = container.getBoundingClientRect();
        const total = Math.max(1, rect.height - window.innerHeight * 0.7);
        const passed = Math.max(0, -rect.top + window.innerHeight * 0.25);
        setScrollProgress(Math.max(0, Math.min(1, passed / total)));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const jumpToRegion = (regionId: RegionId) => {
    const reg = REGIONS.find((r) => r.id === regionId);
    if (reg) jumpToState(reg.firstStateId);
  };

  return (
    <section
      id="atlas"
      ref={sectionRef}
      className="relative bg-[#0B0C0E] border-t border-white/[0.08]"
    >
      {/* Section Heading & Floating Region Jump Rail */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-20 pb-7 sm:pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
          <div className="max-w-2xl">
            <div className="font-cinzel text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#C8A97E] mb-2.5 sm:mb-3">
              Scroll-Driven India Atlas · 17 State Chapters
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#F4F5F6] uppercase leading-[0.94] sm:leading-[0.92]">
              State-Wise Journey Across India
            </h2>
            <p className="font-serif-editorial italic text-lg sm:text-2xl text-[#8E95A0] mt-2.5 sm:mt-3.5 leading-snug">
              Scroll from Ladakh through royal forts, emerald backwaters, and into the cloud valleys of all Northeast India.
            </p>
          </div>

          {/* Interactive Region Progress Tabs (single-row snap scroll on mobile) */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap pb-1 sm:pb-0">
            {REGIONS.map((region) => {
              const isCurrent = activeState.region === region.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => jumpToRegion(region.id)}
                  className={`px-3.5 py-2.5 sm:py-2 min-h-[40px] sm:min-h-0 snap-start text-[11px] sm:text-xs font-mono-tech uppercase tracking-[0.12em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isCurrent
                      ? 'border-[#C8A97E] bg-[#C8A97E] text-[#0B0C0E] font-medium'
                      : 'border-white/12 text-[#8E95A0] hover:text-[#F4F5F6] hover:border-white/30'
                  }`}
                >
                  {region.index} {region.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Split: Sticky India Vector Map + Scrolling Editorial State Chapters */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pb-16 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left sticky full-height India topographical map */}
          <div className="lg:col-span-6 lg:sticky lg:top-20 h-[430px] sm:h-[520px] lg:h-[calc(100vh-6.5rem)] z-10">
            <IndiaMapAtlas
              activeState={activeState}
              progress={scrollProgress}
              onSelectState={(st) => jumpToState(st.id)}
              onOpenPortal={onOpenPortal}
            />
          </div>

          {/* Right scrolling editorial state chapters (2-col on portrait tablet, 1-col beside map on desktop) */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 sm:gap-8 lg:gap-10 relative">
            {STATE_CHAPTERS.map((state, idx) => {
              const isCurrent = state.id === activeState.id;
              const isNEStart = state.id === 'meghalaya';

              return (
                <div key={state.id} className={isNEStart ? 'md:col-span-2 lg:col-span-1' : ''}>
                  {/* Dedicated Northeast India Highlight divider */}
                  {isNEStart && (
                    <div
                      id="northeast"
                      className="scroll-mt-24 mb-6 sm:mb-8 pt-5 sm:pt-6 pb-4 sm:pb-5 border-y border-[#C8A97E]/30 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4"
                    >
                      <div>
                        <div className="font-cinzel text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.24em] text-[#C8A97E]">
                          04 · Dedicated Highlight Circuit
                        </div>
                        <h3 className="font-syne font-bold text-xl sm:text-3xl text-[#F4F5F6] tracking-tight mt-1">
                          Northeast India — Seven Sisters & Sikkim
                        </h3>
                      </div>
                      <span className="font-serif-editorial italic text-base text-[#8E95A0]">
                        6 untouched chapters
                      </span>
                    </div>
                  )}

                  <article
                    ref={(el) => {
                      chapterRefs.current[state.id] = el;
                    }}
                    data-state-id={state.id}
                    className={`group relative border transition-all duration-500 overflow-hidden bg-[#121417] h-full flex flex-col ${
                      isCurrent
                        ? 'border-[#C8A97E]/70 shadow-[0_24px_64px_rgba(0,0,0,0.55)]'
                        : 'border-white/[0.08] hover:border-white/25'
                    }`}
                  >
                    {/* Clickable visual portal entry */}
                    <button
                      type="button"
                      onClick={() => onOpenPortal(state)}
                      className="relative block w-full aspect-[16/10] overflow-hidden text-left cursor-pointer shrink-0"
                      aria-label={`Open ${state.name} destination portal`}
                    >
                      <SafeImage
                        src={state.image}
                        fallbackSrc={state.fallbackImage}
                        fallbackLabel={state.name}
                        alt={`${state.name} — ${state.spots.map((s) => s.name).join(', ')}`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-[#0B0C0E]/30 to-transparent" />

                      <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 sm:gap-2 font-mono-tech text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] text-[#F4F5F6] min-w-0">
                          <span className="text-[#C8A97E]">{state.index}</span>
                          <span className="opacity-40">/</span>
                          <span className="truncate">{state.regionLabel}</span>
                          {state.badge && (
                            <>
                              <span className="text-[#C8A97E] hidden sm:inline">·</span>
                              <span className="text-[#C8A97E] hidden sm:inline">{state.badge}</span>
                            </>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#0B0C0E]/55 backdrop-blur-sm border border-white/15 font-mono-tech text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] text-[#F4F5F6] opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity shrink-0">
                          Explore
                          <ArrowUpRight className="w-3 h-3 text-[#C8A97E]" />
                        </span>
                      </div>

                      <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-6 right-4 sm:right-6 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <div className="font-serif-editorial italic text-sm sm:text-lg text-[#C8A97E]">
                            Chapter {String(idx + 1).padStart(2, '0')}
                          </div>
                          <h3 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#F4F5F6] leading-[0.94] sm:leading-[0.92] mt-0.5 drop-shadow-md truncate">
                            {state.name}
                          </h3>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-mono-tech text-[9.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#8E95A0]">
                            From
                          </div>
                          <div className="font-mono-tech text-lg sm:text-2xl font-semibold text-[#C8A97E] tabular-nums">
                            {formatINR(state.startingPrice)}
                          </div>
                        </div>
                      </div>
                    </button>

                    {/* Editorial copy, spots, telemetry */}
                    <div className="p-5 sm:p-7 space-y-4 sm:space-y-5 flex-1 flex flex-col justify-between">
                      <div className="space-y-3 sm:space-y-4">
                        <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#F4F5F6]/95 leading-snug">
                          “{state.tagline}”
                        </p>
                        <p className="text-sm sm:text-[15px] leading-relaxed text-[#8E95A0]">
                          {state.lore}
                        </p>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          {state.spots.map((spot) => (
                            <button
                              key={spot.id}
                              type="button"
                              onClick={() => onOpenPortal(state, spot)}
                              className="font-syne inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] sm:text-[13px] font-medium border border-white/10 bg-white/[0.02] text-[#F4F5F6]/90 hover:border-[#C8A97E]/60 hover:text-[#C8A97E] active:bg-white/10 transition-colors cursor-pointer"
                            >
                              <MapPin className="w-3.5 h-3.5 text-[#C8A97E]" />
                              {spot.name}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tech text-[10.5px] sm:text-[11px] text-[#8E95A0] tabular-nums">
                          <span>{state.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span>{state.altitude}</span>
                          <span className="hidden sm:inline" aria-hidden="true">·</span>
                          <span className="hidden sm:inline">{state.bestSeason}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenPortal(state)}
                          className="inline-flex items-center gap-2 py-1 text-xs font-mono-tech uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#C8A97E] hover:text-[#F4F5F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Compass className="w-3.5 h-3.5" />
                          Enter
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Compact Floating Side Region Progress Rail (desktop xl+) */}
      <aside
        aria-label="Region progress rail"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 pointer-events-auto"
      >
        {REGIONS.map((region) => {
          const isCurrent = activeState.region === region.id;
          return (
            <button
              key={region.id}
              type="button"
              onClick={() => jumpToRegion(region.id)}
              className={`group flex items-center gap-2.5 text-right transition-all cursor-pointer ${
                isCurrent ? 'opacity-100' : 'opacity-45 hover:opacity-85'
              }`}
            >
              <span
                className={`font-mono-tech text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  isCurrent ? 'text-[#C8A97E]' : 'text-[#F4F5F6]'
                }`}
              >
                {region.index} {region.label.split(' ')[0]}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isCurrent ? 'w-7 bg-[#C8A97E]' : 'w-3 bg-white/40 group-hover:w-5'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </section>
  );
}
