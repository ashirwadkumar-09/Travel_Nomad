import { useState } from 'react';
import {
  ArrowUpRight,
  ShieldCheck,
  Globe2,
  Headphones,
  BadgeIndianRupee,
} from 'lucide-react';
import {
  STATE_CHAPTERS,
  TRUST_METRICS,
  type StateChapter,
} from '../data/destinations';
import { STATE_PLACE_GALLERIES } from '../data/placeGalleries';
import { SafeImage } from './SafeImage';
import { SpatialPlaceCarousel } from './SpatialPlaceCarousel';

interface JournalSectionProps {
  wishlistedIds?: string[];
  onToggleWishlist?: (id: string) => void;
  onOpenPortal: (state: StateChapter) => void;
}

const FEATURED_CHAPTER_IDS = [
  'ladakh',
  'meghalaya',
  'arunachal',
  'rajasthan',
  'kerala',
  'sikkim',
];

export function JournalSection({
  wishlistedIds = [],
  onToggleWishlist,
  onOpenPortal,
}: JournalSectionProps) {
  const [selectedId, setSelectedId] = useState<string>('ladakh');
  const chapter =
    STATE_CHAPTERS.find((s) => s.id === selectedId) || STATE_CHAPTERS[0];
  const cards = STATE_PLACE_GALLERIES[chapter.id] || [];

  const trustIcons = [ShieldCheck, Globe2, Headphones, BadgeIndianRupee];

  return (
    <section
      id="trust"
      className="relative bg-[#0E1014] border-t border-white/[0.08] py-16 sm:py-24 scroll-mt-16 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-11 sm:space-y-16">
        {/* Top Heading + Interactive State Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
          <div className="max-w-2xl">
            <div className="font-cinzel text-[11px] sm:text-xs uppercase tracking-[0.26em] sm:tracking-[0.28em] text-[#C8A97E] mb-2.5 sm:mb-3">
              Spatial Destination Explorer
            </div>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl text-[#F4F5F6] leading-[1.02]">
              Every journey tells a <span className="italic text-[#C8A97E]">story.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#8E95A0] mt-3 max-w-xl">
              Swipe or tap side cards to rotate the glass deck from each landmark, or open the full expedition chapter.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap pb-1 sm:pb-0">
            {FEATURED_CHAPTER_IDS.map((id) => {
              const st = STATE_CHAPTERS.find((x) => x.id === id);
              if (!st) return null;
              const active = id === selectedId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedId(id)}
                  className={`min-h-[40px] snap-start px-4 py-2 font-cinzel text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-[#C8A97E] bg-[#C8A97E] text-[#0B0C0E] font-semibold'
                      : 'border-white/14 text-[#8E95A0] hover:text-[#F4F5F6] hover:border-white/35'
                  }`}
                >
                  {st.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 3D Glassmorphic Spatial Card Carousel (replaces color palette!) ── */}
        <div className="relative rounded-[22px] sm:rounded-[32px] border border-white/[0.1] bg-[radial-gradient(ellipse_75%_65%_at_50%_42%,rgba(44,38,32,0.55),rgba(11,12,14,0.95))] overflow-hidden py-3 sm:py-4 shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
          <SpatialPlaceCarousel
            regionTitle={chapter.name}
            regionSubtitle={`${chapter.regionLabel} · ${chapter.altitude}`}
            cards={cards}
            wishlistedIds={wishlistedIds}
            onToggleWishlist={onToggleWishlist}
            autoPlay
          />

          <div className="flex justify-center pb-6 sm:pb-8 px-4">
            <button
              type="button"
              onClick={() => onOpenPortal(chapter)}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full border border-[#C8A97E]/50 bg-[#0B0C0E]/70 backdrop-blur-md font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#F4F5F6] hover:bg-[#C8A97E] hover:text-[#0B0C0E] transition-colors cursor-pointer"
            >
              Open Full {chapter.name} Chapter
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>

        {/* Timeline Filmstrip (Day 1 Arrival -> Day 5 Return) using real landmark photos */}
        <div className="border border-white/[0.08] bg-[#121417] p-5 sm:p-8 space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
            <span className="font-cinzel text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.24em] text-[#C8A97E]">
              Timeline Filmstrip · {chapter.name}
            </span>
            <span className="font-mono-tech text-[10px] sm:text-[11px] text-[#8E95A0]">
              Day 1 Arrival → Day 5 Return
            </span>
          </div>

          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-5 sm:overflow-visible">
            {chapter.itinerary.map((day, idx) => {
              const card = cards[idx % cards.length];
              return (
                <div
                  key={day.day}
                  className="space-y-2.5 min-w-[74vw] max-w-[280px] snap-start shrink-0 sm:min-w-0 sm:max-w-none"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#C8A97E] shrink-0" />
                    <div className="h-[1px] flex-1 bg-white/14" />
                  </div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#C8A97E]">
                    Day {day.day} · {day.location}
                  </div>
                  <div className="aspect-[16/10] overflow-hidden border border-white/[0.08] bg-[#181B20]">
                    <SafeImage
                      src={card ? card.image : chapter.image}
                      fallbackSrc={card ? card.fallbackImage : chapter.fallbackImage}
                      alt={day.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="font-syne text-sm font-medium text-[#F4F5F6] leading-snug">
                    {day.title}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Serif Italic Pull Quote */}
        <div className="py-4 sm:py-8 text-center max-w-3xl mx-auto px-2">
          <blockquote className="font-serif-editorial italic text-2xl sm:text-4xl lg:text-5xl text-[#F4F5F6] leading-tight">
            “We do not remember days, we remember moments.”
          </blockquote>
          <div className="font-cinzel text-[11px] sm:text-xs uppercase tracking-[0.28em] sm:tracking-[0.3em] text-[#C8A97E] mt-4 sm:mt-5">
            — Cesare Pavese
          </div>
        </div>

        {/* Trust Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-white/[0.08]">
          {TRUST_METRICS.map((m, i) => {
            const Icon = trustIcons[i] || ShieldCheck;
            return (
              <div
                key={m.label}
                className="p-5 sm:p-8 border-r border-b border-white/[0.08] bg-[#0B0C0E]/65 space-y-2.5 sm:space-y-3"
              >
                <Icon className="w-5 h-5 text-[#C8A97E]" strokeWidth={1.4} />
                <div className="font-display text-3xl sm:text-5xl text-[#F4F5F6] tabular-nums tracking-tight">
                  {m.value}
                </div>
                <div className="font-syne text-sm sm:text-base font-semibold text-[#F4F5F6] leading-snug">{m.label}</div>
                <p className="text-[11px] sm:text-xs text-[#8E95A0] leading-relaxed">{m.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
