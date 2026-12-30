import { useEffect, useMemo, useState } from 'react';
import { Minus, Plus, RotateCcw, ArrowUpRight, Compass, Play, Pause } from 'lucide-react';
import {
  INDIA_OUTLINE_PATH,
  INDIA_PIN_COORDS,
  INDIA_STATE_CENTERS,
  INDIA_STATE_PATHS,
  INDIA_VIEWBOX,
} from '../data/indiaMapPaths';
import { STATE_CHAPTERS, type SpotPin, type StateChapter, formatINR } from '../data/destinations';

interface IndiaMapAtlasProps {
  activeState: StateChapter;
  progress: number; // 0..1 across all state chapters
  onSelectState: (state: StateChapter) => void;
  onOpenPortal: (state: StateChapter, spot?: SpotPin) => void;
}

const ROUTE_KEYS = [
  'leh',
  'spiti',
  'chopta',
  'dalLake',
  'udaipur',
  'southGoa',
  'kutch',
  'khajuraho',
  'munnar',
  'hampi',
  'mahabalipuram',
  'cherrapunji',
  'tawang',
  'tsomgo',
  'kaziranga',
  'dzukou',
  'loktak',
];

const NORTHEAST_NAMES = new Set([
  'Arunachal Pradesh',
  'Assam',
  'Meghalaya',
  'Nagaland',
  'Manipur',
  'Mizoram',
  'Tripura',
  'Sikkim',
]);

export function IndiaMapAtlas({
  activeState,
  progress,
  onSelectState,
  onOpenPortal,
}: IndiaMapAtlasProps) {
  const [zoomDelta, setZoomDelta] = useState(0);
  const [overviewMode, setOverviewMode] = useState(false);
  const [autoTour, setAutoTour] = useState(false);
  const [hoveredSpot, setHoveredSpot] = useState<SpotPin | null>(null);
  const [hoveredStateName, setHoveredStateName] = useState<string | null>(null);

  // Dynamic Auto-Tour flight mode cycling smoothly across all 17 Indian states
  useEffect(() => {
    if (!autoTour) return;
    const timer = window.setInterval(() => {
      const idx = STATE_CHAPTERS.findIndex((s) => s.id === activeState.id);
      const next = STATE_CHAPTERS[(idx + 1) % STATE_CHAPTERS.length];
      setOverviewMode(false);
      onSelectState(next);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [autoTour, activeState.id, onSelectState]);

  // Sweeping golden curved SVG route path across all of India
  const routePathD = useMemo(() => {
    const pts = ROUTE_KEYS.map((k) => INDIA_PIN_COORDS[k]).filter(Boolean);
    if (pts.length < 2) return '';
    let d = `M ${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const mx = (prev[0] + curr[0]) / 2;
      const my = (prev[1] + curr[1]) / 2;
      const cx = mx + (curr[1] - prev[1]) * 0.09;
      const cy = my - (curr[0] - prev[0]) * 0.09;
      d += ` Q ${cx.toFixed(1)},${cy.toFixed(1)} ${curr[0]},${curr[1]}`;
    }
    return d;
  }, []);

  // Next state connecting sightline arc
  const nextChapter = useMemo(() => {
    const idx = STATE_CHAPTERS.findIndex((s) => s.id === activeState.id);
    return STATE_CHAPTERS[(idx + 1) % STATE_CHAPTERS.length];
  }, [activeState.id]);

  const activeArcD = useMemo(() => {
    const [x1, y1] = activeState.mapCenter;
    const [x2, y2] = nextChapter.mapCenter;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 - Math.min(75, Math.hypot(x2 - x1, y2 - y1) * 0.25);
    return `M ${x1},${y1} Q ${mx.toFixed(1)},${my.toFixed(1)} ${x2},${y2}`;
  }, [activeState.mapCenter, nextChapter.mapCenter]);

  const scale = overviewMode
    ? Math.max(0.95, 1.0 + zoomDelta * 0.35)
    : Math.max(1.0, Math.min(4.2, activeState.mapScale + zoomDelta * 0.45));

  const targetX = overviewMode ? 404 : activeState.mapCenter[0];
  const targetY = overviewMode ? 445 : activeState.mapCenter[1];

  const txPct = ((400 - targetX) / INDIA_VIEWBOX.width) * 100;
  const tyPct = ((450 - targetY) / INDIA_VIEWBOX.height) * 100;

  const stateLookup = useMemo(() => {
    const map = new Map<string, StateChapter>();
    for (const chapter of STATE_CHAPTERS) {
      for (const s of chapter.mapStates) {
        if (!map.has(s)) map.set(s, chapter);
      }
    }
    return map;
  }, []);

  const dashOffset = Math.max(0, 1 - Math.min(1, progress * 1.12 + 0.05)) * 2800;
  const isNortheastActive = activeState.region === 'northeast';
  const invScale = 1 / Math.max(1.05, Math.sqrt(scale) * 0.92);
  const activeCentroid = activeState.mapCenter;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0E1014] border border-white/[0.1] flex flex-col">
      {/* Topographical grid & warm ambient aura */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(212,154,90,0.17),transparent_60%)]" />

      {/* Top HUD inside map */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 px-3.5 sm:px-6 py-3 sm:py-4 border-b border-white/[0.08] bg-[#0B0C0E]/82 backdrop-blur-md">
        <div className="min-w-0">
          <div className="font-cinzel text-[9.5px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#C8A97E] font-medium truncate">
            Official Map of India · {activeState.regionLabel}
          </div>
          <div className="flex items-baseline gap-2.5 mt-0.5">
            <span className="font-display text-xl sm:text-3xl tracking-tight text-[#F4F5F6] uppercase truncate">
              {activeState.name}
            </span>
            <span className="hidden sm:inline font-mono-tech text-xs text-[#8E95A0] tabular-nums">
              {activeState.coords}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setAutoTour((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] sm:min-h-0 sm:py-2 text-[10.5px] sm:text-[11px] font-mono-tech uppercase tracking-[0.12em] sm:tracking-[0.14em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              autoTour
                ? 'border-[#C8A97E] bg-[#C8A97E] text-[#0B0C0E] font-semibold'
                : 'border-white/15 text-[#F4F5F6] hover:border-[#C8A97E] hover:text-[#C8A97E]'
            }`}
          >
            {autoTour ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {autoTour ? 'Pause' : 'Fly Tour'}
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoTour(false);
              setOverviewMode((v) => !v);
            }}
            className="px-3 min-h-[38px] sm:min-h-0 sm:py-2 text-[10.5px] sm:text-[11px] font-mono-tech uppercase tracking-[0.12em] sm:tracking-[0.14em] border border-white/15 text-[#F4F5F6] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {overviewMode ? 'Focus' : 'Full India'}
          </button>
          <button
            type="button"
            onClick={() => onOpenPortal(activeState)}
            className="inline-flex items-center gap-1 px-3 sm:px-3.5 min-h-[38px] sm:min-h-0 sm:py-2 text-[10.5px] sm:text-[11px] font-mono-tech uppercase tracking-[0.12em] sm:tracking-[0.14em] bg-[#C8A97E] text-[#0B0C0E] font-semibold hover:bg-[#D49A5A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enter
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Dynamic SVG Map Viewport */}
      <div className="relative flex-1 min-h-[290px] sm:min-h-[390px] lg:min-h-[440px] overflow-hidden select-none">
        <div
          className="absolute inset-0 flex items-center justify-center will-change-transform"
          style={{
            transform: `scale(${scale}) translate3d(${txPct}%, ${tyPct}%, 0)`,
            transition: 'transform 1150ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <svg
            viewBox={`0 0 ${INDIA_VIEWBOX.width} ${INDIA_VIEWBOX.height}`}
            className="w-full h-full max-h-[860px] p-2"
            role="img"
            aria-label={`Official full map of India dynamically highlighting ${activeState.name}`}
          >
            <defs>
              <filter id="amberGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="4.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="stateHalo" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="9" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="activeStateFill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EBC286" stopOpacity="0.68" />
                <stop offset="100%" stopColor="#C8A97E" stopOpacity="0.28" />
              </linearGradient>
              <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0.8">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#D49A5A" />
                <stop offset="100%" stopColor="#C8A97E" />
              </linearGradient>
              <path id="fullIndiaRouteRef" d={routePathD} />
            </defs>

            {/* Subtle latitude/longitude arc rings */}
            {[155, 265, 375, 485].map((r) => (
              <circle
                key={r}
                cx="404"
                cy="440"
                r={r}
                fill="none"
                stroke="rgba(255,255,255,0.045)"
                strokeWidth="0.9"
                strokeDasharray="4 9"
              />
            ))}

            {/* Soft outer sovereign silhouette glow */}
            <path
              d={INDIA_OUTLINE_PATH}
              fill="#111318"
              stroke="rgba(200,169,126,0.24)"
              strokeWidth="4.8"
              strokeLinejoin="round"
            />

            {/* All 35 official India states & UTs */}
            <g>
              {Object.entries(INDIA_STATE_PATHS).map(([stateName, d]) => {
                const isActive = activeState.mapStates.includes(stateName);
                const mappedChapter = stateLookup.get(stateName);
                const isNE = NORTHEAST_NAMES.has(stateName);
                const isHovered = hoveredStateName === stateName;

                let fill = '#171A20';
                if (isNE && isNortheastActive && !isActive) fill = 'rgba(200,169,126,0.16)';
                else if (isHovered && mappedChapter) fill = '#2A303B';
                else if (isHovered) fill = '#20242C';
                if (isActive) fill = 'url(#activeStateFill)';

                return (
                  <path
                    key={stateName}
                    d={d}
                    fill={fill}
                    stroke={
                      isActive
                        ? '#F8DCB0'
                        : isNE && isNortheastActive
                          ? 'rgba(200,169,126,0.58)'
                          : isHovered
                            ? '#D49A5A'
                            : 'rgba(255,255,255,0.16)'
                    }
                    strokeWidth={isActive ? 2.2 : isHovered ? 1.5 : 0.85}
                    filter={isActive ? 'url(#stateHalo)' : undefined}
                    className={
                      mappedChapter
                        ? 'cursor-pointer transition-all duration-500'
                        : 'transition-colors duration-300'
                    }
                    onMouseEnter={() => setHoveredStateName(stateName)}
                    onMouseLeave={() => setHoveredStateName(null)}
                    onClick={() => {
                      if (mappedChapter) {
                        setAutoTour(false);
                        setOverviewMode(false);
                        onSelectState(mappedChapter);
                      }
                    }}
                  />
                );
              })}
            </g>

            {/* Luminous composite national outer border */}
            <path
              d={INDIA_OUTLINE_PATH}
              fill="none"
              stroke="rgba(212,154,90,0.52)"
              strokeWidth="1.35"
              strokeLinejoin="round"
              pointerEvents="none"
            />

            {/* Dual counter-rotating dynamic radar reticle around active state */}
            <g
              transform={`translate(${activeCentroid[0]}, ${activeCentroid[1]})`}
              pointerEvents="none"
            >
              <circle
                r={60 * invScale}
                fill="none"
                stroke="rgba(212,154,90,0.42)"
                strokeWidth={0.9 * invScale}
                strokeDasharray="8 6"
                className="radar-spin"
              />
              <circle
                r={42 * invScale}
                fill="rgba(212,154,90,0.06)"
                stroke="rgba(244,245,246,0.28)"
                strokeWidth={0.8 * invScale}
                strokeDasharray="3 8"
                className="radar-spin-reverse"
              />
              <circle
                r={20 * invScale}
                fill="rgba(244,212,162,0.18)"
                className="pin-pulse"
              />
            </g>

            {/* Active curved flight sightline arc connecting current state -> next chapter */}
            <path
              d={activeArcD}
              fill="none"
              stroke="#F8DCB0"
              strokeWidth={1.6 * invScale}
              strokeDasharray="5 5"
              className="dash-flow"
              opacity="0.72"
              pointerEvents="none"
            />

            {/* Flowing dashed amber background route */}
            <path
              d={routePathD}
              fill="none"
              stroke="rgba(200,169,126,0.28)"
              strokeWidth="1.35"
              strokeDasharray="5 7"
              className="dash-flow"
            />

            {/* Scroll-driven illuminated golden route trail */}
            <path
              d={routePathD}
              fill="none"
              stroke="url(#routeGrad)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="2800"
              strokeDashoffset={dashOffset}
              filter="url(#amberGlow)"
              style={{
                transition: 'stroke-dashoffset 750ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />

            {/* Live animated traveling light beacon racing continuously across India */}
            <g filter="url(#amberGlow)" pointerEvents="none">
              <circle r={4.2 * invScale} fill="#FFFFFF">
                <animateMotion dur="18s" repeatCount="indefinite">
                  <mpath href="#fullIndiaRouteRef" />
                </animateMotion>
              </circle>
              <circle r={8.5 * invScale} fill="rgba(212,154,90,0.45)">
                <animateMotion dur="18s" repeatCount="indefinite">
                  <mpath href="#fullIndiaRouteRef" />
                </animateMotion>
              </circle>
            </g>

            {/* Other chapters clickable dots & labels */}
            {STATE_CHAPTERS.map((ch) => {
              const isCurrent = ch.id === activeState.id;
              if (isCurrent) return null;
              const [cx, cy] = ch.mapCenter;
              return (
                <g
                  key={`dot-${ch.id}`}
                  className="cursor-pointer"
                  onClick={() => {
                    setAutoTour(false);
                    setOverviewMode(false);
                    onSelectState(ch);
                  }}
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={overviewMode ? 5.2 : 3.2}
                    fill="#181B20"
                    stroke="rgba(200,169,126,0.9)"
                    strokeWidth="1.4"
                  />
                  {overviewMode && (
                    <text
                      x={cx + 8}
                      y={cy + 3.5}
                      fill="rgba(244,245,246,0.9)"
                      fontSize="11.5"
                      fontWeight="600"
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        paintOrder: 'stroke',
                        stroke: '#0B0C0E',
                        strokeWidth: 3.5,
                      }}
                    >
                      {ch.shortTitle.split(' ')[0]}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Hover label for ANY state polygon on the official map */}
            {hoveredStateName &&
              !activeState.mapStates.includes(hoveredStateName) &&
              INDIA_STATE_CENTERS[hoveredStateName] && (
                <text
                  x={INDIA_STATE_CENTERS[hoveredStateName][0]}
                  y={INDIA_STATE_CENTERS[hoveredStateName][1]}
                  textAnchor="middle"
                  fill="#F8DCB0"
                  fontSize={13 * invScale}
                  fontWeight="700"
                  pointerEvents="none"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    paintOrder: 'stroke',
                    stroke: '#0B0C0E',
                    strokeWidth: 4.2 * invScale,
                  }}
                >
                  {hoveredStateName}
                </text>
              )}

            {/* Pulsing glowing destination pins inside active zoomed state */}
            {activeState.spots.map((spot) => {
              const pt = INDIA_PIN_COORDS[spot.svgKey];
              if (!pt) return null;
              const [px, py] = pt;
              const isHovered = hoveredSpot?.id === spot.id;

              return (
                <g
                  key={spot.id}
                  transform={`translate(${px}, ${py})`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredSpot(spot)}
                  onMouseLeave={() => setHoveredSpot(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenPortal(activeState, spot);
                  }}
                >
                  <circle
                    r={8.5 * invScale}
                    fill="rgba(212,154,90,0.52)"
                    className="pin-pulse"
                  />
                  <circle
                    r={isHovered ? 6.2 * invScale : 4.4 * invScale}
                    fill="#F8DCB0"
                    stroke="#0B0C0E"
                    strokeWidth={1.3 * invScale}
                    filter="url(#amberGlow)"
                  />
                  <g transform={`translate(${10 * invScale}, ${4 * invScale})`}>
                    <text
                      fill="#FFFFFF"
                      fontSize={12.5 * invScale}
                      fontWeight="700"
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        paintOrder: 'stroke',
                        stroke: '#0B0C0E',
                        strokeWidth: 4.4 * invScale,
                      }}
                    >
                      {spot.name}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Ocean & compass labels */}
            <text
              x="102"
              y="665"
              fill="rgba(255,255,255,0.13)"
              fontSize="14"
              letterSpacing="4"
              pointerEvents="none"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              ARABIAN SEA
            </text>
            <text
              x="442"
              y="665"
              fill="rgba(255,255,255,0.13)"
              fontSize="14"
              letterSpacing="4"
              pointerEvents="none"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              BAY OF BENGAL
            </text>

            <g transform="translate(74, 818)" opacity="0.72">
              <line x1="0" y1="-22" x2="0" y2="22" stroke="#C8A97E" strokeWidth="1" />
              <line x1="-22" y1="0" x2="22" y2="0" stroke="#C8A97E" strokeWidth="1" />
              <circle r="15" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="0.9" />
              <text
                x="0"
                y="-28"
                textAnchor="middle"
                fill="#C8A97E"
                fontSize="11"
                fontWeight="600"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                N
              </text>
            </g>
          </svg>
        </div>

        {/* Dynamic floating watermark label */}
        <div
          key={`lbl-${activeState.id}`}
          className="pointer-events-none absolute top-3 left-3.5 sm:top-4 sm:left-5 z-10 max-w-[65%] animate-fade-up"
        >
          <div className="inline-flex items-center gap-1.5 font-mono-tech text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#C8A97E]">
            <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            {autoTour ? 'Live Tour' : 'Active'} · {activeState.index} / 17
          </div>
          <div className="font-display text-2xl sm:text-4xl uppercase text-[#F4F5F6]/92 tracking-tight leading-none mt-0.5 sm:mt-1 drop-shadow-md">
            {activeState.shortTitle}
          </div>
          <div className="hidden sm:block font-serif-editorial italic text-sm text-[#F4F5F6]/70 mt-0.5">
            Next → {nextChapter.name}
          </div>
        </div>

        {/* Hover spot tooltip (desktop pointer devices) */}
        {hoveredSpot && (
          <div className="hidden lg:block pointer-events-none absolute top-24 left-5 z-20 max-w-[260px] border border-[#C8A97E]/50 bg-[#0B0C0E]/94 backdrop-blur-md px-4 py-3 animate-fade-up">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#C8A97E]">
              {hoveredSpot.elevation} · Click to enter portal
            </div>
            <div className="font-syne text-base font-semibold text-[#F4F5F6] mt-0.5">
              {hoveredSpot.name}
            </div>
            <div className="text-xs text-[#8E95A0] mt-1 leading-snug">{hoveredSpot.highlight}</div>
          </div>
        )}

        {/* Zoom Controls (44x44 touch targets on mobile/tablet) */}
        <div className="absolute right-3 bottom-3 sm:right-4 sm:bottom-4 z-20 flex flex-col border border-white/15 bg-[#0B0C0E]/88 backdrop-blur-md">
          <button
            type="button"
            onClick={() => {
              setOverviewMode(false);
              setZoomDelta((z) => Math.min(2, z + 0.5));
            }}
            aria-label="Zoom in map"
            className="w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center text-[#F4F5F6] hover:text-[#C8A97E] active:bg-white/10 border-b border-white/10 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoomDelta((z) => Math.max(-1.2, z - 0.5))}
            aria-label="Zoom out map"
            className="w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center text-[#F4F5F6] hover:text-[#C8A97E] active:bg-white/10 border-b border-white/10 transition-colors cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoTour(false);
              setZoomDelta(0);
              setOverviewMode(true);
            }}
            aria-label="Show full India map"
            className="w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center text-[#8E95A0] hover:text-[#C8A97E] active:bg-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom telemetry */}
        <div className="pointer-events-none absolute left-3.5 sm:left-5 bottom-3 sm:bottom-4 right-16 z-10 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.15em]">
          <span className="text-[#8E95A0]">
            Alt <span className="text-[#F4F5F6] font-medium">{activeState.altitude}</span>
          </span>
          <span className="hidden sm:inline text-white/25">·</span>
          <span className="hidden sm:inline text-[#8E95A0]">
            Season <span className="text-[#F4F5F6] font-medium">{activeState.bestSeason}</span>
          </span>
          <span className="text-white/25">·</span>
          <span className="text-[#8E95A0]">
            From <span className="text-[#C8A97E] font-semibold">{formatINR(activeState.startingPrice)}</span>
          </span>
        </div>
      </div>

      {/* Pin quick-bar (snap-scroll touch pills) */}
      <div className="relative z-10 px-3.5 sm:px-5 py-3 border-t border-white/[0.08] bg-[#0B0C0E]/90 flex items-center gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory">
        <span className="font-cinzel text-[10px] uppercase tracking-[0.18em] text-[#C8A97E] whitespace-nowrap shrink-0 mr-1">
          Pins:
        </span>
        {activeState.spots.map((spot) => (
          <button
            key={spot.id}
            type="button"
            onClick={() => onOpenPortal(activeState, spot)}
            onMouseEnter={() => setHoveredSpot(spot)}
            onMouseLeave={() => setHoveredSpot(null)}
            className="px-3.5 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 snap-start text-xs font-medium text-[#F4F5F6] border border-white/15 bg-white/[0.03] hover:border-[#C8A97E] hover:text-[#C8A97E] active:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {spot.name}
          </button>
        ))}
      </div>
    </div>
  );
}
