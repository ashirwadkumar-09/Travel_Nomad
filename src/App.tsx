import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ShieldCheck,
  Compass,
  MapPin,
  BadgeIndianRupee,
} from 'lucide-react';
import {
  BOUTIQUE_HOTELS,
  CATEGORY_STRIP,
  PACKAGES,
  STATE_CHAPTERS,
  formatINR,
  type SpotPin,
  type StateChapter,
  type TravelPackage,
} from './data/destinations';
import { BrandWordmark } from './components/BrandWordmark';
import { SafeImage } from './components/SafeImage';
import { HeroCarousel } from './components/HeroCarousel';
import { AtlasSection } from './components/AtlasSection';
import { ZoomPortal } from './components/ZoomPortal';
import { PackageDrawer, type BagItem } from './components/PackageDrawer';
import {
  BagDrawer,
  MenuOverlay,
  SearchModal,
  WishlistDrawer,
} from './components/SearchAndMenuModals';
import { JournalSection } from './components/JournalSection';
import { AtmosphericWind } from './components/AtmosphericWind';

type PackageFilter = 'all' | 'north' | 'west' | 'south' | 'northeast' | 'weekend';

const PACKAGE_FILTERS: { id: PackageFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'north', label: 'North' },
  { id: 'west', label: 'West' },
  { id: 'south', label: 'South' },
  { id: 'northeast', label: 'Northeast' },
  { id: 'weekend', label: 'Weekend Escapes' },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState<PackageFilter>('all');
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('tn_wishlist');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [bag, setBag] = useState<BagItem[]>(() => {
    try {
      const raw = localStorage.getItem('tn_bag');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [portalState, setPortalState] = useState<{
    state: StateChapter;
    spot?: SpotPin | null;
  } | null>(null);
  const [drawerPkg, setDrawerPkg] = useState<TravelPackage | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const jumpToStateRef = useRef<((stateId: string) => void) | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('tn_wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore storage errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('tn_bag', JSON.stringify(bag));
    } catch {
      // ignore storage errors
    }
  }, [bag]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleAddToBag = (item: BagItem) => {
    setBag((prev) => [...prev.filter((i) => i.id !== item.id), item]);
    showToast(`${item.stateName} expedition added to bag`);
  };

  const handleRemoveFromBag = (id: string) => {
    setBag((prev) => prev.filter((i) => i.id !== id));
  };

  const handleBookFromPortal = (state: StateChapter) => {
    const matched =
      PACKAGES.find((p) => p.stateId === state.id) ||
      PACKAGES.find((p) => p.region === state.region) ||
      PACKAGES[0];
    setPortalState(null);
    setDrawerPkg(matched);
  };

  const handleJumpSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpState = (stateId: string) => {
    if (jumpToStateRef.current) {
      jumpToStateRef.current(stateId);
    } else {
      handleJumpSection('atlas');
    }
  };

  const handleJumpReady = useCallback((fn: (stateId: string) => void) => {
    jumpToStateRef.current = fn;
  }, []);

  const filteredPackages = useMemo(() => {
    if (activeFilter === 'all') return PACKAGES;
    return PACKAGES.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to the Travel Nomad dispatch');
  };

  const navItems = [
    { label: 'Map Atlas', target: 'atlas' },
    { label: 'States', target: 'atlas' },
    { label: 'Northeast', target: 'northeast' },
    { label: 'Packages', target: 'packages' },
    { label: 'Hotels', target: 'hotels' },
    { label: 'Trust', target: 'trust' },
  ];

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#F4F5F6] relative">
      {/* Ambient wind, sparse drifting leaves & wispy fog */}
      <AtmosphericWind />

      {/* ── 1. MINIMALIST TOP NAVIGATION BAR ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0C0E]/92 backdrop-blur-md border-b border-white/[0.08]'
            : 'bg-gradient-to-b from-[#0B0C0E]/85 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-5 lg:px-10 h-[calc(3.75rem+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] sm:h-[calc(4.5rem+env(safe-area-inset-top))] flex items-center justify-between gap-2 sm:gap-6">
          {/* Left: Basgira-styled Travel Nomad wordmark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A97E]"
            aria-label="Travel Nomad home"
          >
            <div className="scale-90 origin-left sm:scale-100">
              <BrandWordmark size="sm" />
            </div>
          </button>

          {/* Center: Clean single-line links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#F4F5F6]/80"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleJumpSection(item.target)}
                className="relative py-1 hover:text-[#C8A97E] transition-colors whitespace-nowrap shrink-0 cursor-pointer after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1px] after:bg-[#C8A97E] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: Search, Wishlist counter, Bag counter, Menu */}
          <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search destinations"
              className="w-10 h-10 flex items-center justify-center text-[#F4F5F6]/85 hover:text-[#C8A97E] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px] sm:w-4 sm:h-4" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label={`Open wishlist (${wishlist.length} saved)`}
              className="relative w-10 h-10 flex items-center justify-center text-[#F4F5F6]/85 hover:text-[#C8A97E] transition-colors cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px] sm:w-4 sm:h-4" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 bg-[#C8A97E] text-[#0B0C0E] font-mono-tech text-[9px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label={`Open booking bag (${bag.length} items)`}
              className="relative w-10 h-10 flex items-center justify-center text-[#F4F5F6]/85 hover:text-[#C8A97E] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px] sm:w-4 sm:h-4" strokeWidth={1.6} />
              {bag.length > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 bg-[#F4F5F6] text-[#0B0C0E] font-mono-tech text-[9px] font-semibold flex items-center justify-center tabular-nums">
                  {bag.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open full navigation menu"
              className="min-h-[40px] inline-flex items-center gap-2 pl-2.5 sm:pl-3 border-l border-white/15 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#F4F5F6] hover:text-[#C8A97E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Menu</span>
              <Menu className="w-[18px] h-[18px] sm:w-4 sm:h-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* ── 2. MAGICAL 10-SECOND AUTO-SLIDING HERO CAROUSEL ── */}
      <HeroCarousel
        onBeginJourney={() => handleJumpSection('atlas')}
        onOpenPortal={(state) => setPortalState({ state })}
      />

      {/* ── 3. EXPLORE OUR WORLD (Horizontal 5-Category Strip — Kaelon Style) ── */}
      <section
        id="categories"
        className="bg-[#0B0C0E] border-t border-white/[0.08] py-16 sm:py-20 scroll-mt-16"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8 sm:space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
            <div>
              <div className="font-cinzel text-[11px] uppercase tracking-[0.28em] text-[#C8A97E] mb-2">
                Curated Circuits
              </div>
              <h2 className="font-display text-3xl sm:text-5xl tracking-tight text-[#F4F5F6] uppercase">
                Explore Our World
              </h2>
            </div>
            <p className="font-serif-editorial italic text-base sm:text-lg text-[#8E95A0]">
              Swipe terrains across 20+ Indian states & UTs
            </p>
          </div>

          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 sm:gap-4 sm:overflow-visible">
            {CATEGORY_STRIP.map((cat) => (
              <button
                key={cat.index}
                type="button"
                onClick={() => {
                  setActiveFilter(cat.filterKey as PackageFilter);
                  handleJumpSection('packages');
                }}
                className="group relative min-w-[72vw] max-w-[260px] snap-start shrink-0 sm:min-w-0 sm:max-w-none border border-white/[0.08] bg-[#121417] hover:border-[#C8A97E]/65 transition-all duration-300 flex flex-col text-left overflow-hidden cursor-pointer"
              >
                <div className="p-5 pb-4 flex-1 flex flex-col justify-between gap-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono-tech text-[10px] text-[#C8A97E] block">
                        {cat.index}
                      </span>
                      <span className="font-syne text-lg font-bold tracking-tight text-[#F4F5F6] uppercase mt-1 block">
                        {cat.title}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#8E95A0] group-hover:text-[#C8A97E] group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                  </div>
                  <span className="text-xs text-[#8E95A0] leading-snug">{cat.subtitle}</span>
                </div>

                <div className="aspect-[4/3] w-full overflow-hidden border-t border-white/[0.06]">
                  <SafeImage
                    src={cat.image}
                    fallbackSrc={cat.fallbackImage}
                    fallbackLabel={cat.title}
                    alt={`${cat.title} — ${cat.subtitle}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 brightness-90 group-hover:brightness-100"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. SCROLL-DRIVEN STATE-WISE INDIA ATLAS (Sticky SVG Map + Chapters) ── */}
      <AtlasSection
        onOpenPortal={(state, spot) => setPortalState({ state, spot })}
        onJumpReady={handleJumpReady}
      />

      {/* ── 5. CURATED TRAVEL PACKAGES GRID & FILTER ── */}
      <section
        id="packages"
        className="bg-[#121417] border-t border-white/[0.08] py-16 sm:py-24 scroll-mt-16"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-9 sm:space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
            <div className="max-w-2xl">
              <div className="font-cinzel text-[11px] uppercase tracking-[0.28em] text-[#C8A97E] mb-2.5 sm:mb-3">
                Transparent INR Expeditions
              </div>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-tight text-[#F4F5F6] uppercase leading-[0.95]">
                Curated Travel Packages
              </h2>
              <p className="font-serif-editorial italic text-lg sm:text-xl text-[#8E95A0] mt-2">
                Tap any journey to customize guest count, travel dates, and stay tier with live pricing.
              </p>
            </div>

            {/* Interactive filter controls */}
            <div
              role="tablist"
              aria-label="Filter packages by region"
              className="flex flex-nowrap overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap items-center gap-1.5 sm:border sm:border-white/[0.08] sm:bg-[#0B0C0E] p-1 sm:p-1.5"
            >
              {PACKAGE_FILTERS.map((f) => {
                const active = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(f.id)}
                    className={`min-h-[40px] snap-start px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer border sm:border-0 ${
                      active
                        ? 'bg-[#C8A97E] border-[#C8A97E] text-[#0B0C0E] font-medium'
                        : 'bg-[#0B0C0E] sm:bg-transparent border-white/[0.1] text-[#8E95A0] hover:text-[#F4F5F6]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {filteredPackages.map((pkg) => {
              const saved = wishlist.includes(pkg.id);
              return (
                <article
                  key={pkg.id}
                  className="group border border-white/[0.08] bg-[#181B20] hover:border-[#C8A97E]/60 transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setDrawerPkg(pkg)}
                      className="block w-full h-full cursor-pointer text-left"
                      aria-label={`View details for ${pkg.title}`}
                    >
                      <SafeImage
                        src={pkg.image}
                        fallbackSrc={pkg.fallbackImage}
                        fallbackLabel={pkg.stateName}
                        alt={pkg.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                    </button>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181B20] via-transparent to-transparent" />

                    <button
                      type="button"
                      onClick={() => toggleWishlist(pkg.id)}
                      aria-label={saved ? 'Remove from wishlist' : 'Save package to wishlist'}
                      className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-[#0B0C0E]/75 backdrop-blur-md border border-white/12 text-[#F4F5F6] hover:border-[#C8A97E] transition-colors cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${saved ? 'fill-[#C8A97E] text-[#C8A97E]' : ''}`}
                      />
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8E95A0]">
                        <span className="text-[#C8A97E]">{pkg.stateName}</span>
                        <span>{pkg.duration}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDrawerPkg(pkg)}
                        className="font-syne text-left text-[15px] font-semibold tracking-tight text-[#F4F5F6] group-hover:text-[#C8A97E] transition-colors leading-snug cursor-pointer"
                      >
                        {pkg.title}
                      </button>
                      <div className="text-[11px] text-[#8E95A0] leading-relaxed">
                        {pkg.inclusions.join(' · ')}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.07] flex items-end justify-between gap-3">
                      <div>
                        <div className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#8E95A0]">
                          Starting from
                        </div>
                        <div className="font-mono-tech text-lg font-medium text-[#F4F5F6] tabular-nums">
                          {formatINR(pkg.price)}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDrawerPkg(pkg)}
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/15 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#F4F5F6] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Customize
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. HANDPICKED BOUTIQUE HOTELS & STAYS ── */}
      <section
        id="hotels"
        className="bg-[#0B0C0E] border-t border-white/[0.08] py-16 sm:py-24 scroll-mt-16"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-9 sm:space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
            <div>
              <div className="font-cinzel text-[11px] uppercase tracking-[0.28em] text-[#C8A97E] mb-2.5 sm:mb-3">
                Architect-Designed Retreats
              </div>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-tight text-[#F4F5F6] uppercase leading-[0.95]">
                Boutique Hotels & Stays
              </h2>
            </div>
            <p className="font-serif-editorial italic text-lg sm:text-xl text-[#8E95A0] max-w-md">
              Six intimate sanctuaries chosen for architecture, quiet landscapes, and genuine regional warmth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {BOUTIQUE_HOTELS.map((hotel) => {
              const saved = wishlist.includes(hotel.id);
              const linkedPkg =
                PACKAGES.find((p) => p.stateName.toLowerCase().includes(hotel.state.toLowerCase())) ||
                PACKAGES[0];
              return (
                <article
                  key={hotel.id}
                  className="group border border-white/[0.08] bg-[#121417] hover:border-[#C8A97E]/55 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <SafeImage
                      src={hotel.image}
                      fallbackSrc={hotel.fallbackImage}
                      fallbackLabel={hotel.name}
                      alt={`${hotel.name}, ${hotel.location}, ${hotel.state}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-transparent to-transparent" />
                    <button
                      type="button"
                      onClick={() => toggleWishlist(hotel.id)}
                      aria-label={saved ? 'Remove hotel from wishlist' : 'Save hotel to wishlist'}
                      className="absolute top-3.5 right-3.5 w-10 h-10 flex items-center justify-center bg-[#0B0C0E]/75 backdrop-blur-md border border-white/12 text-[#F4F5F6] hover:border-[#C8A97E] cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${saved ? 'fill-[#C8A97E] text-[#C8A97E]' : ''}`}
                      />
                    </button>
                    <div className="absolute bottom-3 left-5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#C8A97E]">
                      {hotel.altitudeOrSetting}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#8E95A0]">
                          <MapPin className="w-3.5 h-3.5 text-[#C8A97E]" />
                          {hotel.location}, {hotel.state}
                        </span>
                        <span className="font-mono-tech text-[10px] text-[#8E95A0]">
                          {hotel.rooms}
                        </span>
                      </div>
                      <h3 className="font-serif-editorial text-2xl text-[#F4F5F6]">
                        {hotel.name}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#8E95A0]">
                        {hotel.description}
                      </p>
                      <div className="text-[11px] text-[#F4F5F6]/70 pt-1">
                        {hotel.amenities.join(' · ')}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between gap-4">
                      <div>
                        <span className="font-mono-tech text-xl text-[#C8A97E] font-medium tabular-nums">
                          {formatINR(hotel.ratePerNight)}
                        </span>
                        <span className="text-xs text-[#8E95A0] ml-1.5">/ night</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDrawerPkg(linkedPkg)}
                        className="min-h-[40px] text-xs font-mono-tech uppercase tracking-[0.14em] text-[#F4F5F6] hover:text-[#C8A97E] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        Pair With Trip
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 7. CINEMATIC JOURNAL & TRUST SECTION ── */}
      <JournalSection
        wishlistedIds={wishlist}
        onToggleWishlist={toggleWishlist}
        onOpenPortal={(st) => setPortalState({ state: st })}
      />

      {/* ── 8. NEWSLETTER ("JOIN THE NOMADS") & MINIMAL FOOTER ── */}
      <footer className="relative bg-[#0B0C0E] border-t border-white/[0.08] overflow-hidden">
        {/* Atmospheric top newsletter band (Kaelon style) */}
        <div className="relative border-b border-white/[0.08]">
          <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12">
            <div className="lg:col-span-7 relative p-6 sm:p-10 lg:p-16 overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.08]">
              <SafeImage
                src={STATE_CHAPTERS[12].image}
                fallbackSrc={STATE_CHAPTERS[12].fallbackImage}
                alt="Evening monastery vista in Arunachal Pradesh"
                className="absolute inset-0 w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E]/92 via-[#0B0C0E]/82 to-[#0B0C0E]/68" />

              <div className="relative z-10 max-w-lg space-y-5">
                <div className="font-cinzel text-[11px] uppercase tracking-[0.28em] text-[#C8A97E]">
                  Seasonal Dispatches
                </div>
                <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#F4F5F6]">
                  Join the Nomads
                </h2>
                <p className="text-sm text-[#8E95A0] leading-relaxed">
                  Receive quiet seasonal openings across Ladakh, Ziro Valley, Dzukou, and our newly opened boutique stays before public release.
                </p>

                {subscribed ? (
                  <div className="inline-flex items-center gap-2.5 px-4 py-3 border border-[#C8A97E]/50 bg-[#121417]/80 text-sm text-[#C8A97E]">
                    <Check className="w-4 h-4 shrink-0" />
                    You are on the Travel Nomad dispatch list.
                  </div>
                ) : (
                  <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2.5 pt-1">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="E-mail address"
                      className="flex-1 h-12 px-4 bg-[#121417]/85 border border-white/15 text-base sm:text-sm text-[#F4F5F6] placeholder-[#8E95A0] focus:outline-none focus:border-[#C8A97E]"
                    />
                    <button
                      type="submit"
                      className="h-12 min-h-[48px] px-6 bg-[#C8A97E] text-[#0B0C0E] font-mono-tech text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#D49A5A] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      Subscribe
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-10 lg:p-16 grid sm:grid-cols-2 lg:grid-cols-1 gap-6 sm:gap-7 bg-[#0E1014]">
              <div className="flex items-start gap-4">
                <ShieldCheck className="w-5 h-5 text-[#C8A97E] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div>
                  <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F4F5F6]">
                    Verified Local Hosts
                  </div>
                  <p className="text-xs text-[#8E95A0] mt-1 leading-relaxed">
                    Every driver, trek lead, and boutique homestay is personally vetted across all regions.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <BadgeIndianRupee className="w-5 h-5 text-[#C8A97E] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div>
                  <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F4F5F6]">
                    Transparent INR Pricing
                  </div>
                  <p className="text-xs text-[#8E95A0] mt-1 leading-relaxed">
                    Clear permit fees, stays, and local taxes displayed upfront before confirmation.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Compass className="w-5 h-5 text-[#C8A97E] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div>
                  <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F4F5F6]">
                    Flexible Rescheduling
                  </div>
                  <p className="text-xs text-[#8E95A0] mt-1 leading-relaxed">
                    Complimentary date shifts on mountain and Northeast circuits during weather advisories.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom links & brand bar */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-12 pb-[max(2.5rem,env(safe-area-inset-bottom))] flex flex-col gap-9 sm:gap-10">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-9 sm:gap-10">
            <div className="space-y-3 max-w-xs">
              <BrandWordmark size="md" />
              <p className="text-xs text-[#8E95A0] leading-relaxed">
                Editorial luxury and adventure journeys organized state-wise across India—from Leh to Tawang and Alleppey.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-xs">
              <div className="space-y-1.5">
                <div className="font-cinzel text-[11px] uppercase tracking-[0.2em] text-[#C8A97E] pb-1">
                  North
                </div>
                {['ladakh', 'himachal', 'uttarakhand', 'kashmir'].map((id) => {
                  const st = STATE_CHAPTERS.find((x) => x.id === id)!;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleJumpState(id)}
                      className="block py-1 text-left text-[#8E95A0] hover:text-[#F4F5F6] transition-colors cursor-pointer"
                    >
                      {st.name}
                    </button>
                  );
                })}
              </div>
              <div className="space-y-1.5">
                <div className="font-cinzel text-[11px] uppercase tracking-[0.2em] text-[#C8A97E] pb-1">
                  West & Central
                </div>
                {['rajasthan', 'goa', 'gujarat', 'madhya-pradesh'].map((id) => {
                  const st = STATE_CHAPTERS.find((x) => x.id === id)!;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleJumpState(id)}
                      className="block py-1 text-left text-[#8E95A0] hover:text-[#F4F5F6] transition-colors cursor-pointer"
                    >
                      {st.name}
                    </button>
                  );
                })}
              </div>
              <div className="space-y-1.5">
                <div className="font-cinzel text-[11px] uppercase tracking-[0.2em] text-[#C8A97E] pb-1">
                  South
                </div>
                {['kerala', 'karnataka', 'tamil-nadu'].map((id) => {
                  const st = STATE_CHAPTERS.find((x) => x.id === id)!;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleJumpState(id)}
                      className="block py-1 text-left text-[#8E95A0] hover:text-[#F4F5F6] transition-colors cursor-pointer"
                    >
                      {st.name}
                    </button>
                  );
                })}
              </div>
              <div className="space-y-1.5">
                <div className="font-cinzel text-[11px] uppercase tracking-[0.2em] text-[#C8A97E] pb-1">
                  Northeast
                </div>
                {['meghalaya', 'arunachal', 'sikkim', 'assam', 'nagaland', 'manipur-mizoram'].map(
                  (id) => {
                    const st = STATE_CHAPTERS.find((x) => x.id === id)!;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleJumpState(id)}
                        className="block py-1 text-left text-[#8E95A0] hover:text-[#F4F5F6] transition-colors cursor-pointer"
                      >
                        {st.name}
                      </button>
                    );
                  },
                )}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#8E95A0]">
            <span>© 2026 Travel Nomad. All rights reserved.</span>
            <span>Curated across India · All prices in INR (₹)</span>
          </div>
        </div>
      </footer>

      {/* ── OVERLAYS, PORTALS & DRAWERS ── */}
      {portalState && (
        <ZoomPortal
          state={portalState.state}
          initialSpot={portalState.spot}
          wishlistedIds={wishlist}
          onToggleWishlist={toggleWishlist}
          onClose={() => setPortalState(null)}
          onBookState={handleBookFromPortal}
        />
      )}

      {drawerPkg && (
        <PackageDrawer
          pkg={drawerPkg}
          isWishlisted={wishlist.includes(drawerPkg.id)}
          onToggleWishlist={toggleWishlist}
          onClose={() => setDrawerPkg(null)}
          onAddToBag={handleAddToBag}
        />
      )}

      {searchOpen && (
        <SearchModal
          onClose={() => setSearchOpen(false)}
          onSelectState={(st) => setPortalState({ state: st })}
          onSelectPackage={(pkg) => setDrawerPkg(pkg)}
        />
      )}

      {wishlistOpen && (
        <WishlistDrawer
          ids={wishlist}
          onClose={() => setWishlistOpen(false)}
          onRemove={toggleWishlist}
          onSelectPackage={(pkg) => setDrawerPkg(pkg)}
        />
      )}

      {bagOpen && (
        <BagDrawer
          items={bag}
          onClose={() => setBagOpen(false)}
          onRemove={handleRemoveFromBag}
          onClear={() => setBag([])}
        />
      )}

      {menuOpen && (
        <MenuOverlay
          onClose={() => setMenuOpen(false)}
          onJumpSection={handleJumpSection}
          onJumpState={handleJumpState}
        />
      )}

      {/* Subtle transient confirmation toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-[60] max-w-[calc(100vw-2rem)] px-5 py-2.5 bg-[#181B20] border border-[#C8A97E]/50 text-xs font-mono-tech uppercase tracking-[0.14em] text-[#F4F5F6] text-center shadow-2xl animate-fade-up"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
