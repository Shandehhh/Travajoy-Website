import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  FileText,
  MessageSquare,
  Plane,
  Search,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import { IMAGES } from '../data/images';
import { DESTINATIONS } from '../data/destinations';
import { PACKAGES } from '../data/packages';
import { getUpcomingOpenTrips } from '../data/openTrips';
import { getPublishedTestimonials } from '../data/testimonials';
import { AIRPORT_CODES, GRADIENTS } from '../styles/tokens';
import {
  EASE_EDITORIAL,
  maskedLineReveal,
  staggerContainer,
  staggerItem,
  useMotionCapabilities,
} from '../motion/presets';
import { buildWhatsAppUrl, getTopicWhatsAppMessage } from '../utils/whatsapp';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PackageCard } from '../components/PackageCard';
import { OpenTripCard } from '../components/OpenTripCard';
import { WorldMapSection } from '../components/WorldMapSection';
import { TestimonialsShowcase } from '../components/TestimonialsSection';
import {
  CountUpStat,
  DestinationMarquee,
  EyebrowLabel,
  MagneticButton,
  PassportStampSVG,
  RevealBlock,
  SectionDivider,
} from '../components/Motifs';

const ROTATING_DESTS_ID = [
  'New Zealand',
  'Jepang',
  'Korea Selatan',
  'Eropa',
  'Australia',
  'Amerika Serikat',
];

const ROTATING_DESTS_EN = [
  'New Zealand',
  'Japan',
  'South Korea',
  'Europe',
  'Australia',
  'the USA',
];

export const HomePage: React.FC = () => {
  const { lang, dict, navigate, toUrl, updateSeo } = useApp();
  const { prefersReduced, saveData, tabHidden } = useMotionCapabilities();

  useEffect(() => {
    updateSeo({
      title:
        lang === 'id'
          ? 'TRAVAJOY | Perjalanan yang Dibuat untuk Anda, Bukan untuk Semua Orang'
          : 'TRAVAJOY | Trips Made for You, Not for Everyone',
      description:
        lang === 'id'
          ? 'Travel agent spesialis tailor-made trip dan open trip grup kecil ke New Zealand, Jepang, Korea Selatan, Eropa, Australia, dan Amerika Serikat.'
          : 'Boutique travel planners for tailor-made FIT trips and small-group open departures to New Zealand, Japan, South Korea, Europe, Australia, and the USA.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'TravelAgency',
        name: 'TRAVAJOY',
        description: dict.brand.tagline,
        url: window.location.origin,
        areaServed: ['New Zealand', 'Japan', 'South Korea', 'Europe', 'Australia', 'United States'],
      },
    });
  }, [lang, dict.brand.tagline, updateSeo]);

  // Hero docked search bar state
  const [heroDest, setHeroDest] = useState<string>('all');
  const [heroType, setHeroType] = useState<string>('all');
  const [heroDuration, setHeroDuration] = useState<string>('all');
  const [heroBudget, setHeroBudget] = useState<string>('all');

  // Stepped 3-photo region spotlight index & format tab
  const [regionOffset, setRegionOffset] = useState<number>(0);
  const [regionPaused, setRegionPaused] = useState<boolean>(false);
  const [activeWayIdx, setActiveWayIdx] = useState<number>(0);

  // "Pick the Place" inline catalog filter state
  const [pickDest, setPickDest] = useState<string>('all');
  const [pickType, setPickType] = useState<string>('all');
  const [pickBudget, setPickBudget] = useState<string>('all');
  const [pickDuration, setPickDuration] = useState<string>('all');

  const pickSectionRef = useRef<HTMLElement | null>(null);

  // Rotating hero destination word + synchronized country backdrop (automatic slideshow)
  const rotatingWords = lang === 'id' ? ROTATING_DESTS_ID : ROTATING_DESTS_EN;
  const heroSlides = useMemo(
    () => [
      { id: 'new-zealand', src: IMAGES.heroMilford, alt: DESTINATIONS[0].heroAlt },
      { id: 'japan', src: IMAGES.japan, alt: DESTINATIONS[1].heroAlt },
      { id: 'south-korea', src: IMAGES.southKorea, alt: DESTINATIONS[2].heroAlt },
      { id: 'europe', src: IMAGES.europe, alt: DESTINATIONS[3].heroAlt },
      { id: 'australia', src: IMAGES.australia, alt: DESTINATIONS[4].heroAlt },
      { id: 'usa', src: IMAGES.usa, alt: DESTINATIONS[5].heroAlt },
    ],
    []
  );
  const [wordIndex, setWordIndex] = useState(0);

  // Sync hero slide immediately if user chooses a country in search dropdown
  useEffect(() => {
    if (heroDest === 'all') return;
    const matchIdx = heroSlides.findIndex((s) => s.id === heroDest);
    if (matchIdx >= 0) setWordIndex(matchIdx);
  }, [heroDest, heroSlides]);

  // Automatic hero slideshow (word + background photo change together)
  useEffect(() => {
    if (prefersReduced || tabHidden) return;
    const id = window.setInterval(() => {
      setWordIndex((i) => (i + 1) % rotatingWords.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [prefersReduced, tabHidden, rotatingWords.length]);

  // Automatic stepped 3-photo region showcase rotation
  useEffect(() => {
    if (prefersReduced || tabHidden || regionPaused) return;
    const id = window.setInterval(() => {
      setRegionOffset((prev) => (prev + 1) % DESTINATIONS.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [prefersReduced, tabHidden, regionPaused]);

  const nextOpenTrips = getUpcomingOpenTrips(3);

  // Live-filtered routes for "Pick Your Route" showcase (single 3-card row on Home)
  const filteredPickPackages = useMemo(() => {
    return PACKAGES.filter((p) => {
      if (pickDest !== 'all' && p.country !== pickDest) return false;
      if (pickType !== 'all' && p.type !== pickType) return false;
      if (pickBudget !== 'all' && p.budgetTier !== pickBudget) return false;
      if (pickDuration === '5-6' && (p.durationDays < 5 || p.durationDays > 6)) return false;
      if (pickDuration === '7-8' && (p.durationDays < 7 || p.durationDays > 8)) return false;
      if (pickDuration === '9+' && p.durationDays < 9) return false;
      return true;
    }).sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
  }, [pickDest, pickType, pickBudget, pickDuration]);

  const displayedPickPackages = filteredPickPackages.slice(0, 3);

  // 3 stepped destinations cycling through all 6 regions
  const steppedDestinations = useMemo(() => {
    return [0, 1, 2].map((step) => DESTINATIONS[(regionOffset + step) % DESTINATIONS.length]);
  }, [regionOffset]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroDest !== 'all') params.set('country', heroDest);
    if (heroType !== 'all') params.set('type', heroType);
    if (heroDuration !== 'all') params.set('duration', heroDuration);
    if (heroBudget !== 'all') params.set('budget', heroBudget);
    const q = params.toString();
    navigate(q ? `paket?${q}` : 'paket');
  };

  const handlePickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    pickSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const buildPickCatalogPath = () => {
    const params = new URLSearchParams();
    if (pickDest !== 'all') params.set('country', pickDest);
    if (pickType !== 'all') params.set('type', pickType);
    if (pickBudget !== 'all') params.set('budget', pickBudget);
    if (pickDuration !== 'all') params.set('duration', pickDuration);
    const q = params.toString();
    return q ? `paket?${q}` : 'paket';
  };

  const milestoneIcons = [MessageSquare, ArrowRight, FileText, Plane];
  const activeWay = dict.home.ways[activeWayIdx] || dict.home.ways[0];
  const activeWayTarget =
    activeWayIdx === 0
      ? 'rancang-trip'
      : activeWayIdx === 1
      ? 'paket?type=standard'
      : 'paket?type=thematic';

  return (
    <div>
      {/* 1. ABOVE-THE-FOLD HERO + DOCKED 4-COLUMN SEARCH BAR */}
      <section className="relative overflow-hidden bg-[#121316]">
        <div className="relative mx-auto flex min-h-[540px] max-w-[1800px] flex-col justify-between lg:min-h-[600px]">
          {/* Preloaded 6-country synchronized crossfading backdrops */}
          <div aria-hidden="true" className="absolute inset-0">
            {heroSlides.map((slide, idx) => {
              const active = idx === wordIndex;
              return (
                <img
                  key={slide.id}
                  src={slide.src}
                  alt={active ? slide.alt[lang] : ''}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 h-full w-full object-cover ${
                    prefersReduced
                      ? 'transition-none'
                      : 'transition-[opacity,transform] duration-1000 ease-out'
                  } ${
                    active
                      ? `opacity-100 ${
                          prefersReduced || saveData || tabHidden
                            ? 'ken-burns-bg ken-burns-paused'
                            : 'ken-burns-bg'
                        }`
                      : 'opacity-0 scale-105'
                  }`}
                />
              );
            })}
          </div>

          {/* Balanced dark contrast overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: GRADIENTS.maroonHeroOverlay }}
          />

          {/* Subtle SVG Flight Arc across upper right sky */}
          <svg
            viewBox="0 0 600 160"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-16 hidden w-[440px] opacity-60 lg:block"
          >
            <motion.path
              d="M30 132 Q240 20 548 52"
              stroke="#FF8A75"
              strokeWidth="1.5"
              strokeDasharray="6 7"
              strokeLinecap="round"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{ duration: 1.5, delay: 0.35, ease: EASE_EDITORIAL }}
            />
            <circle cx="30" cy="132" r="3.5" fill="#FAFAFA" stroke="#FF8A75" strokeWidth="1.5" />
            <circle cx="548" cy="52" r="3.5" fill="#FF8A75" />
          </svg>

          {/* Compact Centered Display Lockup */}
          <div className="relative mx-auto flex flex-1 flex-col items-center justify-center px-4 pb-6 pt-20 text-center sm:px-6 lg:pb-8 lg:pt-24">
            <EyebrowLabel tone="champagne">{dict.home.heroKicker}</EyebrowLabel>

            <h1
              className="mt-2.5 max-w-4xl text-balance font-semibold leading-[1.04] text-[#FAFAFA]"
              style={{ fontSize: 'clamp(2.35rem, 5.2vw, 4.75rem)' }}
            >
              <span className="block overflow-hidden pb-0.5">
                <motion.span
                  className="block"
                  variants={maskedLineReveal}
                  initial={prefersReduced ? false : 'hidden'}
                  animate="visible"
                  custom={0.05}
                >
                  {lang === 'id' ? 'Perjalanan ke' : 'Travel crafted to'}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-1.5">
                <motion.span
                  className="inline-flex justify-center"
                  variants={maskedLineReveal}
                  initial={prefersReduced ? false : 'hidden'}
                  animate="visible"
                  custom={0.18}
                >
                  <span className="relative inline-block min-w-[230px] sm:min-w-[340px]">
                    <AnimatePresence mode="wait">
                      <motion.em
                        key={rotatingWords[wordIndex]}
                        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -16 }}
                        transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
                        className="inline-block font-normal italic text-[#FFFFFF]"
                      >
                        {rotatingWords[wordIndex]}
                      </motion.em>
                    </AnimatePresence>
                  </span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-3 max-w-lg text-sm leading-relaxed text-[#F3F4F6]/92 sm:text-base"
            >
              {dict.home.heroTitle}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3, ease: EASE_EDITORIAL }}
              className="mt-5 flex flex-wrap items-center justify-center gap-3.5"
            >
              <MagneticButton
                href={toUrl('rancang-trip')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('rancang-trip');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#111111] shadow-lg transition-colors hover:bg-[#F3F4F6]"
              >
                <span>{dict.home.heroCtaPrimary}</span>
                <ArrowRight className="h-4 w-4 text-[#CC2E18]" aria-hidden="true" />
              </MagneticButton>
              <a
                href={toUrl('paket')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('paket');
                }}
                className="inline-flex min-h-[44px] items-center rounded-xl border border-[#FAFAFA]/35 bg-[#111111]/40 px-5 py-2.5 text-sm font-medium whitespace-nowrap text-[#FAFAFA] backdrop-blur-md transition-colors hover:border-[#FFFFFF] hover:bg-[#111111]/65"
              >
                {dict.home.heroCtaSecondary}
              </a>
            </motion.div>
          </div>

          {/* Bottom-Docked Architectural Glass Search Strip */}
          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
            <form
              onSubmit={handleHeroSearch}
              className="grid grid-cols-1 overflow-hidden rounded-t-2xl border-x border-t border-[#FAFAFA]/18 bg-[#111111]/65 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-12"
            >
              <div className="border-b border-[#FAFAFA]/12 px-4 py-3 sm:border-r lg:col-span-3 lg:border-b-0 lg:px-5 lg:py-3.5">
                <label
                  htmlFor="hero-dest"
                  className="block text-[11px] font-medium text-[#F3F4F6]/75"
                >
                  {dict.home.quickSearchDestination}
                </label>
                <select
                  id="hero-dest"
                  value={heroDest}
                  onChange={(e) => setHeroDest(e.target.value)}
                  className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#FAFAFA] focus:outline-none"
                >
                  <option value="all" className="bg-[#111111] text-[#FAFAFA]">
                    {dict.home.quickSearchAllDest}
                  </option>
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.id} className="bg-[#111111] text-[#FAFAFA]">
                      {d.name[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="border-b border-[#FAFAFA]/12 px-4 py-3 lg:col-span-2 lg:border-b-0 lg:border-r lg:px-5 lg:py-3.5">
                <label
                  htmlFor="hero-style"
                  className="block text-[11px] font-medium text-[#F3F4F6]/75"
                >
                  {lang === 'id' ? 'Gaya Trip' : 'Trip Style'}
                </label>
                <select
                  id="hero-style"
                  value={heroType}
                  onChange={(e) => setHeroType(e.target.value)}
                  className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#FAFAFA] focus:outline-none"
                >
                  <option value="all" className="bg-[#111111] text-[#FAFAFA]">
                    {dict.tripsPage.all}
                  </option>
                  <option value="standard" className="bg-[#111111] text-[#FAFAFA]">
                    {dict.tripsPage.standard}
                  </option>
                  <option value="thematic" className="bg-[#111111] text-[#FAFAFA]">
                    {dict.tripsPage.thematic}
                  </option>
                </select>
              </div>

              <div className="border-b border-[#FAFAFA]/12 px-4 py-3 sm:border-b-0 sm:border-r lg:col-span-2 lg:px-5 lg:py-3.5">
                <label
                  htmlFor="hero-dur"
                  className="block text-[11px] font-medium text-[#F3F4F6]/75"
                >
                  {dict.home.quickSearchDuration}
                </label>
                <select
                  id="hero-dur"
                  value={heroDuration}
                  onChange={(e) => setHeroDuration(e.target.value)}
                  className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#FAFAFA] focus:outline-none"
                >
                  <option value="all" className="bg-[#111111] text-[#FAFAFA]">
                    {dict.home.quickSearchAllDuration}
                  </option>
                  <option value="5-6" className="bg-[#111111] text-[#FAFAFA]">
                    {dict.tripsPage.dur5to6}
                  </option>
                  <option value="7-8" className="bg-[#111111] text-[#FAFAFA]">
                    {dict.tripsPage.dur7to8}
                  </option>
                  <option value="9+" className="bg-[#111111] text-[#FAFAFA]">
                    {dict.tripsPage.dur9plus}
                  </option>
                </select>
              </div>

              <div className="border-b border-[#FAFAFA]/12 px-4 py-3 sm:border-b-0 lg:col-span-3 lg:px-5 lg:py-3.5">
                <label
                  htmlFor="hero-budget"
                  className="block text-[11px] font-medium text-[#F3F4F6]/75"
                >
                  {dict.home.quickSearchBudget}
                </label>
                <select
                  id="hero-budget"
                  value={heroBudget}
                  onChange={(e) => setHeroBudget(e.target.value)}
                  className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#FAFAFA] focus:outline-none"
                >
                  <option value="all" className="bg-[#111111] text-[#FAFAFA]">
                    {dict.home.quickSearchAllBudget}
                  </option>
                  <option value="comfort" className="bg-[#111111] text-[#FAFAFA]">
                    {dict.tripsPage.budgetComfort}
                  </option>
                  <option value="premium" className="bg-[#111111] text-[#FAFAFA]">
                    {dict.tripsPage.budgetPremium}
                  </option>
                  <option value="luxury" className="bg-[#111111] text-[#FAFAFA]">
                    {dict.tripsPage.budgetLuxury}
                  </option>
                </select>
              </div>

              <button
                type="submit"
                className="flex min-h-[54px] items-center justify-center gap-2 bg-[#FAFAFA] px-6 py-3.5 text-sm font-semibold whitespace-nowrap text-[#CC2E18] transition-colors hover:bg-[#FFFFFF] sm:col-span-2 lg:col-span-2"
              >
                <span>{lang === 'id' ? 'Jelajahi' : 'Explore'}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Slim destination marquee rail */}
      <DestinationMarquee />

      {/* 2. APPROACH + AUTO 3-PHOTO REGION SLIDESHOW + KEY PROOF METRICS */}
      <section className="bg-[#FAFAFA] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left column: Value statement + 3 format switcher */}
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-wide text-[#CC2E18]">
                {lang === 'id' ? '01. Cara Kami Merancang' : '01. Our Approach'}
              </span>
              <h2
                className="mt-2 text-balance font-semibold leading-tight text-[#111111]"
                style={{ fontSize: 'clamp(1.75rem, 2.9vw, 2.45rem)' }}
              >
                {lang === 'id'
                  ? 'Liburan pribadi tanpa drama susun rute.'
                  : 'Great trips never feel like a race against the clock.'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5A5F66]">
                {dict.home.whySubtitle}
              </p>

              {/* Interactive 3-format segmented selector */}
              <div className="mt-5">
                <div
                  role="tablist"
                  aria-label={dict.home.waysTitle}
                  className="inline-flex flex-wrap gap-1 rounded-xl bg-[#F3F4F6]/90 p-1"
                >
                  {dict.home.ways.map((way, idx) => {
                    const active = idx === activeWayIdx;
                    return (
                      <button
                        key={way.label}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveWayIdx(idx)}
                        className={`min-h-[36px] shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-[#FFFFFF] text-[#CC2E18] shadow-sm'
                            : 'text-[#5A5F66] hover:text-[#111111]'
                        }`}
                      >
                        {way.title}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-xl border border-[#111111]/10 bg-[#FFFFFF] p-4">
                  <p className="text-sm font-semibold text-[#111111]">{activeWay.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A5F66]">{activeWay.desc}</p>
                  <a
                    href={toUrl(activeWayTarget)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(activeWayTarget);
                    }}
                    className="editorial-link mt-2.5 text-xs font-semibold text-[#CC2E18]"
                  >
                    <span>{activeWay.cta}</span>
                    <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-5">
                <MagneticButton
                  href={toUrl('rancang-trip')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('rancang-trip');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#FAFAFA] transition-colors hover:bg-[#CC2E18]"
                >
                  <span>{dict.common.planMyTrip}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>

            {/* Right column: Automatic Stepped 3-Photo Region Showcase cycling all 6 destinations */}
            <div
              className="lg:col-span-7"
              onMouseEnter={() => setRegionPaused(true)}
              onMouseLeave={() => setRegionPaused(false)}
            >
              <div className="grid grid-cols-12 items-start gap-3.5 sm:gap-4">
                {steppedDestinations.map((dest, idx) => {
                  const isLead = idx === 0;
                  const isMiddle = idx === 1;
                  const colClass = isLead
                    ? 'col-span-12 sm:col-span-5'
                    : isMiddle
                    ? 'col-span-6 sm:col-span-3 sm:mt-10'
                    : 'col-span-6 sm:col-span-4 sm:mt-4';
                  const aspectClass = isLead
                    ? 'aspect-[4/5]'
                    : isMiddle
                    ? 'aspect-[3/4]'
                    : 'aspect-[4/4.4]';

                  return (
                    <motion.a
                      key={dest.id}
                      href={toUrl(`destinasi/${dest.slug}`)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`destinasi/${dest.slug}`);
                      }}
                      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE_EDITORIAL }}
                      data-cursor="view"
                      className={`group block ${colClass}`}
                    >
                      <div className="relative overflow-hidden rounded-2xl border border-[#111111]/10 shadow-[0_12px_28px_-10px_rgba(17,18,20,0.16)]">
                        <ImageWithFallback
                          src={dest.heroImage}
                          alt={dest.heroAlt[lang]}
                          aspectClass={aspectClass}
                          imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent"
                        />
                        <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 text-[#FAFAFA]">
                          <span className="font-mono text-[10px] font-semibold tracking-widest text-[#FFFFFF]">
                            {AIRPORT_CODES[dest.id]}
                          </span>
                          <span className="truncate text-xs font-semibold">
                            {dest.name[lang]}
                          </span>
                        </div>
                      </div>

                      {isLead && (
                        <div className="mt-2.5 px-0.5">
                          <h3 className="font-editorial text-lg font-semibold text-[#111111] group-hover:text-[#CC2E18]">
                            {dest.name[lang]}
                          </h3>
                          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#5A5F66]">
                            {dest.tagline[lang]}
                          </p>
                        </div>
                      )}
                    </motion.a>
                  );
                })}
              </div>

              {/* Automatic slideshow progress indicator */}
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#111111]/8 pt-3.5">
                <span className="tabular-nums font-mono text-xs text-[#5A5F66]">
                  {String(regionOffset + 1).padStart(2, '0')} / {String(DESTINATIONS.length).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {DESTINATIONS.map((d, idx) => (
                    <span
                      key={d.id}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === regionOffset ? 'w-6 bg-[#CC2E18]' : 'w-2 bg-[#111111]/15'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Merged Compact Proof Metrics & Principles Strip */}
          <RevealBlock className="mt-12 border-t border-[#111111]/10 pt-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="grid grid-cols-3 gap-4 lg:col-span-4">
                <CountUpStat
                  target={6}
                  label={lang === 'id' ? 'Wilayah fokus' : 'Focus regions'}
                />
                <CountUpStat
                  target={PACKAGES.length}
                  label={lang === 'id' ? 'Rute siap ubah' : 'Flexible routes'}
                />
                <CountUpStat
                  target={16}
                  label={lang === 'id' ? 'Maks. peserta' : 'Max group size'}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
                {dict.home.whyPoints.map((pt) => (
                  <div key={pt.num} className="border-t border-[#CC2E18]/20 pt-3.5">
                    <span className="font-editorial tabular-nums text-sm font-semibold italic text-[#CC2E18]">
                      {pt.num}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold leading-snug text-[#111111]">
                      {pt.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5A5F66]">{pt.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 3. PICK YOUR ROUTE (UNIFIED FILTER BAR + SINGLE 3-CARD ROW) */}
      <section
        ref={pickSectionRef}
        className="border-y border-[#111111]/8 bg-[#F3F4F6]/50 py-12 lg:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-wide text-[#CC2E18]">
                {lang === 'id' ? '02. Pilihan Rute Terlaris' : '02. Most-Requested Routes'}
              </span>
              <h2
                className="mt-1.5 text-balance font-semibold text-[#111111]"
                style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.85rem)' }}
              >
                {lang === 'id' ? 'Rute Standar & Tematik Siap Pakai' : 'Pick Your Starting Route'}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={toUrl('paket?type=thematic')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('paket?type=thematic');
                }}
                className="text-xs font-semibold whitespace-nowrap text-[#5A5F66] transition-colors hover:text-[#CC2E18]"
              >
                {lang === 'id' ? 'Lihat Paket Tematik' : 'Explore Thematic Trips'}
              </a>
              <a
                href={toUrl(buildPickCatalogPath())}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(buildPickCatalogPath());
                }}
                className="editorial-link text-xs font-semibold whitespace-nowrap text-[#CC2E18]"
              >
                <span>
                  {lang === 'id'
                    ? `Lihat semua ${PACKAGES.length} paket`
                    : `Explore all ${PACKAGES.length} trips`}
                </span>
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Unified Single-Container Inline Filter Bar */}
          <form
            onSubmit={handlePickSubmit}
            className="mt-6 grid grid-cols-1 items-center overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#FFFFFF] p-2 shadow-[0_8px_24px_-8px_rgba(17,18,20,0.08)] sm:grid-cols-2 lg:grid-cols-12"
          >
            <div className="border-b border-[#111111]/8 px-3.5 py-2 sm:border-r lg:col-span-3 lg:border-b-0">
              <label htmlFor="pick-dest" className="block text-xs font-semibold text-[#111111]">
                {dict.tripsPage.filterDestination}
              </label>
              <select
                id="pick-dest"
                value={pickDest}
                onChange={(e) => setPickDest(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-xs text-[#5A5F66] focus:outline-none"
              >
                <option value="all">{dict.home.quickSearchAllDest}</option>
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="border-b border-[#111111]/8 px-3.5 py-2 lg:col-span-2 lg:border-b-0 lg:border-r">
              <label htmlFor="pick-type" className="block text-xs font-semibold text-[#111111]">
                {dict.tripsPage.filterType}
              </label>
              <select
                id="pick-type"
                value={pickType}
                onChange={(e) => setPickType(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-xs text-[#5A5F66] focus:outline-none"
              >
                <option value="all">{dict.tripsPage.all}</option>
                <option value="standard">{dict.tripsPage.standard}</option>
                <option value="thematic">{dict.tripsPage.thematic}</option>
              </select>
            </div>

            <div className="border-b border-[#111111]/8 px-3.5 py-2 sm:border-b-0 sm:border-r lg:col-span-3">
              <label htmlFor="pick-budget" className="block text-xs font-semibold text-[#111111]">
                {dict.tripsPage.filterBudget}
              </label>
              <select
                id="pick-budget"
                value={pickBudget}
                onChange={(e) => setPickBudget(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-xs text-[#5A5F66] focus:outline-none"
              >
                <option value="all">{dict.home.quickSearchAllBudget}</option>
                <option value="comfort">{dict.tripsPage.budgetComfort}</option>
                <option value="premium">{dict.tripsPage.budgetPremium}</option>
                <option value="luxury">{dict.tripsPage.budgetLuxury}</option>
              </select>
            </div>

            <div className="border-b border-[#111111]/8 px-3.5 py-2 sm:border-b-0 lg:col-span-2">
              <label htmlFor="pick-dur" className="block text-xs font-semibold text-[#111111]">
                {dict.tripsPage.filterDuration}
              </label>
              <select
                id="pick-dur"
                value={pickDuration}
                onChange={(e) => setPickDuration(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-xs text-[#5A5F66] focus:outline-none"
              >
                <option value="all">{dict.home.quickSearchAllDuration}</option>
                <option value="5-6">{dict.tripsPage.dur5to6}</option>
                <option value="7-8">{dict.tripsPage.dur7to8}</option>
                <option value="9+">{dict.tripsPage.dur9plus}</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-2 p-1.5 sm:col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#111111] px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#FAFAFA] transition-colors hover:bg-[#CC2E18]"
              >
                <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{lang === 'id' ? 'Tampilkan' : 'Discover'}</span>
              </button>
            </div>
          </form>

          {/* Single 3-Card Row */}
          {displayedPickPackages.length > 0 ? (
            <motion.div
              variants={staggerContainer}
              initial={prefersReduced ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {displayedPickPackages.map((pkg) => (
                <motion.div key={pkg.id} variants={staggerItem}>
                  <PackageCard pkg={pkg} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="mt-6 rounded-2xl border border-[#111111]/10 bg-[#FFFFFF] p-7 text-center">
              <p className="text-base font-semibold text-[#111111]">
                {lang === 'id'
                  ? 'Belum ada kombinasi filter yang cocok persis.'
                  : 'No itinerary matches that exact filter mix.'}
              </p>
              <p className="mt-1 text-sm text-[#5A5F66]">
                {lang === 'id'
                  ? 'Reset filter di atas atau minta tim kami merancang rute khusus dari awal.'
                  : 'Reset the filters above or ask us to tailor a fresh route from scratch.'}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPickDest('all');
                    setPickType('all');
                    setPickBudget('all');
                    setPickDuration('all');
                  }}
                  className="min-h-[40px] rounded-xl border border-[#111111]/15 px-4 text-xs font-semibold text-[#111111] hover:border-[#CC2E18] hover:text-[#CC2E18]"
                >
                  {lang === 'id' ? 'Reset Filter' : 'Reset Filters'}
                </button>
                <a
                  href={toUrl('rancang-trip')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('rancang-trip');
                  }}
                  className="inline-flex min-h-[40px] items-center rounded-xl bg-[#CC2E18] px-4 text-xs font-semibold text-[#FAFAFA]"
                >
                  {dict.common.planMyTrip}
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. UPCOMING SMALL-GROUP OPEN TRIPS */}
      <section className="bg-[#FAFAFA] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-wide text-[#CC2E18]">
                {lang === 'id' ? '03. Open Trip Grup Kecil · 2027' : '03. Small-Group Departures · 2027'}
              </span>
              <h2
                className="mt-1.5 text-balance font-semibold text-[#111111]"
                style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)' }}
              >
                {dict.home.openTripSectionTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5A5F66]">
                {dict.home.openTripSectionSubtitle}
              </p>
            </div>
            <a
              href={toUrl('open-trip')}
              onClick={(e) => {
                e.preventDefault();
                navigate('open-trip');
              }}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full border border-[#111111]/15 bg-[#FFFFFF] px-5 py-2 text-xs font-semibold whitespace-nowrap text-[#111111] transition-colors hover:border-[#CC2E18] hover:text-[#CC2E18]"
            >
              <span>{dict.home.openTripSeeAll}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {nextOpenTrips.map((ot) => (
              <OpenTripCard key={ot.id} trip={ot} />
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="arch" topColor="#FAFAFA" bottomColor="#121316" />

      {/* 5. INTERACTIVE NATURAL EARTH WORLD ROUTE ATLAS (Dark Editorial Section) */}
      <WorldMapSection />

      <SectionDivider variant="ticket" topColor="#121316" bottomColor="#FAFAFA" />

      {/* 6. COMPACT 4-COLUMN PROCESS OVERVIEW + FAQ LINK */}
      <section className="bg-[#FAFAFA] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-wide text-[#CC2E18]">
                {lang === 'id' ? '04. Cara Kerja 9 Tahap' : '04. How We Work · 9 Steps'}
              </span>
              <h2
                className="mt-1.5 text-balance font-semibold text-[#111111]"
                style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)' }}
              >
                {dict.home.howTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5A5F66]">
                {dict.home.howSubtitle}
              </p>
            </div>
            <a
              href={toUrl('cara-kerja')}
              onClick={(e) => {
                e.preventDefault();
                navigate('cara-kerja');
              }}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl border border-[#CC2E18] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#CC2E18] transition-colors hover:bg-[#CC2E18] hover:text-[#FAFAFA]"
            >
              <span>{dict.home.howCta}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dict.home.howSteps.map((st, idx) => {
              const Icon = milestoneIcons[idx % milestoneIcons.length];
              return (
                <div
                  key={st.step}
                  className="flex flex-col justify-between rounded-2xl border border-[#111111]/10 bg-[#FFFFFF] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-editorial tabular-nums text-sm font-semibold italic text-[#CC2E18]">
                        {st.step}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FDECE8] text-[#CC2E18]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-semibold leading-snug text-[#111111]">
                      {st.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5A5F66]">{st.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#111111]/8 pt-4 text-xs text-[#5A5F66]">
            <span>
              {lang === 'id'
                ? 'Masih ada pertanyaan soal visa, DP, atau aturan open trip?'
                : 'Questions on visas, deposits, or open-trip group size?'}
            </span>
            <a
              href={toUrl('faq')}
              onClick={(e) => {
                e.preventDefault();
                navigate('faq');
              }}
              className="editorial-link font-semibold text-[#CC2E18]"
            >
              <span>{lang === 'id' ? 'Baca semua FAQ' : 'Read all FAQs'}</span>
              <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <SectionDivider variant="arch" topColor="#FAFAFA" bottomColor="#121316" />

      {/* 7. TESTIMONIALS SHOWCASE (Dark Section) */}
      <section
        className="bg-[#121316] py-12 text-[#FAFAFA] lg:py-16"
        style={{ backgroundImage: GRADIENTS.darkMesh }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <TestimonialsShowcase
            testimonials={getPublishedTestimonials()}
            dark
            subtitle={dict.home.testimonialsNote}
            showAllLink
            requireThreeForFullLayout
          />
        </div>
      </section>

      {/* 8. COMPACT VERMILION CLOSING CTA */}
      <section
        className="relative overflow-hidden py-12 text-[#FAFAFA] lg:py-16"
        style={{ background: GRADIENTS.maroonSection }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 bottom-2 hidden opacity-20 md:block"
        >
          <PassportStampSVG
            topText="TRAVAJOY PLANNER"
            centerCode="READY"
            bottomText="WHATSAPP · EMAIL"
            tone="champagne"
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <EyebrowLabel tone="champagne">
            {lang === 'id' ? 'Mulai Rencana Anda' : 'Start Your Plan'}
          </EyebrowLabel>
          <h2
            className="mt-2 text-balance font-semibold text-[#FAFAFA]"
            style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
          >
            {dict.home.closingTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#F3F4F6]/90 sm:text-base">
            {dict.home.closingBody}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticButton
              href={toUrl('rancang-trip')}
              onClick={(e) => {
                e.preventDefault();
                navigate('rancang-trip');
              }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#FAFAFA] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#CC2E18] shadow-md transition-colors hover:bg-[#F3F4F6]"
            >
              <span>{dict.home.closingCta}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </MagneticButton>
            <a
              href={buildWhatsAppUrl(getTopicWhatsAppMessage(lang, 'tailor'))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center rounded-xl border border-[#FF8A75]/55 px-5 py-2.5 text-sm font-medium whitespace-nowrap text-[#FAFAFA] transition-colors hover:bg-[#121316]/30"
            >
              {dict.home.closingSecondary}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
