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
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-20 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="font-cinzel text-[11px] uppercase tracking-[0.26em] text-[#C8A97E] mb-3">
              Scroll-Driven India Atlas · 17 State Chapters
            </div>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#F4F5F6] uppercase leading-[0.92]">
              State-Wise Journey Across India
            </h2>
            <p className="font-serif-editorial italic text-2xl text-[#8E95A0] mt-3.5 leading-snug">
              Scroll from Ladakh through royal forts, emerald backwaters, and into the cloud valleys of all Northeast India.
            </p>
          </div>

          {/* Interactive Region Progress Tabs */}
          <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-3 lg:pb-0 lg:border-0">
            {REGIONS.map((region) => {
              const isCurrent = activeState.region === region.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => jumpToRegion(region.id)}
                  className={`px-3.5 py-2 text-xs font-mono-tech uppercase tracking-[0.12em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pb-24">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left sticky full-height India topographical map */}
          <div className="lg:col-span-6 lg:sticky lg:top-20 h-[520px] sm:h-[580px] lg:h-[calc(100vh-6.5rem)] z-10">
            <IndiaMapAtlas
              activeState={activeState}
              progress={scrollProgress}
              onSelectState={(st) => jumpToState(st.id)}
              onOpenPortal={onOpenPortal}
            />
          </div>

          {/* Right scrolling editorial state chapters */}
          <div className="lg:col-span-6 space-y-10 relative">
            {STATE_CHAPTERS.map((state, idx) => {
              const isCurrent = state.id === activeState.id;
              const isNEStart = state.id === 'meghalaya';

              return (
                <div key={state.id}>
                  {/* Dedicated Northeast India Highlight divider */}
                  {isNEStart && (
                    <div
                      id="northeast"
                      className="scroll-mt-24 mb-8 pt-6 pb-5 border-y border-[#C8A97E]/30 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
                    >
                      <div>
                        <div className="font-cinzel text-[11px] uppercase tracking-[0.24em] text-[#C8A97E]">
                          04 · Dedicated Highlight Circuit
                        </div>
                        <h3 className="font-syne font-bold text-2xl sm:text-3xl text-[#F4F5F6] tracking-tight mt-1">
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
                    className={`group relative border transition-all duration-500 overflow-hidden bg-[#121417] ${
                      isCurrent
                        ? 'border-[#C8A97E]/70 shadow-[0_24px_64px_rgba(0,0,0,0.55)]'
                        : 'border-white/[0.08] hover:border-white/25'
                    }`}
                  >
                    {/* Clickable visual portal entry */}
                    <button
                      type="button"
                      onClick={() => onOpenPortal(state)}
                      className="relative block w-full aspect-[16/10] overflow-hidden text-left cursor-pointer"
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

                      {/* Subtle top-left editorial index & NE note */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#F4F5F6]">
                          <span className="text-[#C8A97E]">{state.index}</span>
                          <span className="opacity-40">/</span>
                          <span>{state.regionLabel}</span>
                          {state.badge && (
                            <>
                              <span className="text-[#C8A97E]">·</span>
                              <span className="text-[#C8A97E]">{state.badge}</span>
                            </>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#F4F5F6] opacity-0 group-hover:opacity-100 transition-opacity">
                          Zoom Portal
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A97E]" />
                        </span>
                      </div>

                      {/* Layered monumental destination title */}
                      <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                        <div>
                          <div className="font-serif-editorial italic text-base sm:text-lg text-[#C8A97E]">
                            Chapter {String(idx + 1).padStart(2, '0')}
                          </div>
                          <h3 className="font-display text-4xl sm:text-5xl uppercase tracking-tight text-[#F4F5F6] leading-[0.92] mt-0.5 drop-shadow-md">
                            {state.name}
                          </h3>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8E95A0]">
                            From
                          </div>
                          <div className="font-mono-tech text-xl sm:text-2xl font-semibold text-[#C8A97E] tabular-nums">
                            {formatINR(state.startingPrice)}
                          </div>
                        </div>
                      </div>
                    </button>

                    {/* Editorial copy, spots, telemetry */}
                    <div className="p-7 space-y-5">
                      <p className="font-serif-editorial italic text-2xl text-[#F4F5F6]/95 leading-snug">
                        “{state.tagline}”
                      </p>
                      <p className="text-[15px] leading-relaxed text-[#8E95A0]">
                        {state.lore}
                      </p>

                      {/* Unboxed key spot links */}
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1">
                        {state.spots.map((spot) => (
                          <button
                            key={spot.id}
                            type="button"
                            onClick={() => onOpenPortal(state, spot)}
                            className="font-syne inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F4F5F6]/90 hover:text-[#C8A97E] transition-colors cursor-pointer"
                          >
                            <MapPin className="w-3.5 h-3.5 text-[#C8A97E]" />
                            {spot.name}
                          </button>
                        ))}
                      </div>

                      {/* Metadata footer row */}
                      <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[11px] text-[#8E95A0] tabular-nums">
                          <span>{state.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span>{state.altitude}</span>
                          <span aria-hidden="true">·</span>
                          <span>{state.bestSeason}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenPortal(state)}
                          className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#C8A97E] hover:text-[#F4F5F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Compass className="w-3.5 h-3.5" />
                          Enter Destination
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
