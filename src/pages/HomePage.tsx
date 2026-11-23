import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  MessageSquare,
  Minus,
  Plane,
  Plus,
  Search,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '../i18n/LanguageContext';
import { IMAGES } from '../data/images';
import { DESTINATIONS } from '../data/destinations';
import {
  getFeaturedThematicPackages,
  getPackagesByCountry,
  getPopularStandardPackages,
} from '../data/packages';
import { getUpcomingOpenTrips } from '../data/openTrips';
import { getPublishedTestimonials } from '../data/testimonials';
import { AIRPORT_CODES, GRADIENTS } from '../styles/tokens';
import {
  EASE_EDITORIAL,
  SPRING_INTERACTIVE,
  maskedLineReveal,
  staggerContainer,
  staggerItem,
  useMotionCapabilities,
} from '../motion/presets';
import { buildWhatsAppUrl, getTopicWhatsAppMessage } from '../utils/whatsapp';
import { CountryId } from '../types/travel';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PackageCard } from '../components/PackageCard';
import { OpenTripCard } from '../components/OpenTripCard';
import { CountryLineArt } from '../components/CountryLineArt';
import { WorldMapSection } from '../components/WorldMapSection';
import { TestimonialsShowcase } from '../components/TestimonialsSection';
import {
  CountUpStat,
  DestinationMarquee,
  EditorialHeadline,
  EyebrowLabel,
  MagneticButton,
  PassportStampSVG,
  RevealBlock,
  SectionDivider,
} from '../components/Motifs';

gsap.registerPlugin(ScrollTrigger);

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
  const { prefersReduced, isDesktop, saveData, tabHidden } = useMotionCapabilities();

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

  // Quick search state
  const [qsDest, setQsDest] = useState<string>('all');
  const [qsDuration, setQsDuration] = useState<string>('all');
  const [qsBudget, setQsBudget] = useState<string>('all');
  const [qsTravelers, setQsTravelers] = useState<number>(2);

  // Rotating hero destination word
  const rotatingWords = lang === 'id' ? ROTATING_DESTS_ID : ROTATING_DESTS_EN;
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced || tabHidden) return;
    const id = window.setInterval(() => {
      setWordIndex((i) => (i + 1) % rotatingWords.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [prefersReduced, tabHidden, rotatingWords.length]);

  // Expanding destination panels
  const [activePanel, setActivePanel] = useState<CountryId>('japan');

  // Thematic trips (GSAP pinned horizontal scroll on desktop, swipe carousel on mobile)
  const thematicTriggerRef = useRef<HTMLDivElement | null>(null);
  const thematicTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileThematicRef = useRef<HTMLDivElement | null>(null);

  const thematicList = getFeaturedThematicPackages();
  const standardList = getPopularStandardPackages();
  const nextOpenTrips = getUpcomingOpenTrips(3);

  useEffect(() => {
    if (prefersReduced || !isDesktop) return;
    const triggerEl = thematicTriggerRef.current;
    const trackEl = thematicTrackRef.current;
    if (!triggerEl || !trackEl) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () => {
        const scrollWidth = trackEl.scrollWidth;
        const containerWidth = triggerEl.clientWidth;
        return Math.max(0, scrollWidth - containerWidth + 48);
      };

      gsap.to(trackEl, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top top+=72',
          end: () => `+=${Math.max(500, getScrollAmount() * 1.15)}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });
    }, thematicTriggerRef);

    return () => ctx.revert();
  }, [prefersReduced, isDesktop, thematicList.length]);

  // How It Works vertical scroll path line
  const howSectionRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: howProgress } = useScroll({
    target: howSectionRef,
    offset: ['start 75%', 'end 65%'],
  });
  const howLineScale = useTransform(howProgress, [0, 1], [0, 1]);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (qsDest !== 'all') params.set('country', qsDest);
    if (qsDuration !== 'all') params.set('duration', qsDuration);
    if (qsBudget !== 'all') params.set('budget', qsBudget);
    if (qsTravelers > 0) params.set('guests', String(qsTravelers));
    const q = params.toString();
    navigate(q ? `paket?${q}` : 'paket');
  };

  const scrollMobileThematic = (dir: 'left' | 'right') => {
    if (!mobileThematicRef.current) return;
    mobileThematicRef.current.scrollBy({
      left: dir === 'left' ? -330 : 330,
      behavior: 'smooth',
    });
  };

  const milestoneIcons = [MessageSquare, Compass, FileText, Plane];

  return (
    <div>
      {/* 1. FULL-BLEED CINEMATIC MAROON HERO */}
      <section className="relative overflow-hidden bg-[#2B0B08]">
        <div className="relative mx-auto min-h-[600px] max-w-[1800px] lg:min-h-[700px]">
          <img
            src={IMAGES.heroMilford}
            alt={
              lang === 'id'
                ? 'Pemandangan pagi hari di Milford Sound New Zealand dengan kabut tipis di atas air tenang'
                : 'Early morning mist over calm Milford Sound fjord in New Zealand'
            }
            loading="eager"
            referrerPolicy="no-referrer"
            className={`absolute inset-0 h-full w-full object-cover ${
              prefersReduced || saveData || tabHidden
                ? 'ken-burns-bg ken-burns-paused'
                : 'ken-burns-bg'
            }`}
          />

          {/* Maroon-tinted contrast overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: GRADIENTS.maroonHeroOverlay }}
          />

          {/* Soft atmospheric parallax glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#C82F1B]/35 blur-3xl"
          />

          {/* Animated SVG Flight Path from Indonesia across upper sky */}
          <svg
            viewBox="0 0 600 180"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-20 hidden w-[540px] opacity-80 lg:block"
          >
            <motion.path
              id="hero-flight-arc"
              d="M30 148 Q240 24 548 56"
              stroke="#E5B466"
              strokeWidth="1.75"
              strokeDasharray="6 7"
              strokeLinecap="round"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 1.5, delay: 0.35, ease: EASE_EDITORIAL }}
            />
            <circle cx="30" cy="148" r="4" fill="#FFF8F0" stroke="#E5B466" strokeWidth="1.5" />
            <text
              x="22"
              y="167"
              fill="#FCE8E0"
              fontSize="10"
              fontWeight="600"
              letterSpacing="1.6"
            >
              CGK / DPS
            </text>
            <circle cx="548" cy="56" r="4" fill="#E5B466" />
            {!prefersReduced && (
              <motion.g
                initial={{ offsetDistance: '0%', opacity: 0 }}
                animate={{ offsetDistance: '100%', opacity: [0, 1, 1, 0.9] }}
                transition={{ duration: 2.2, delay: 0.4, ease: EASE_EDITORIAL }}
                style={{
                  offsetPath: 'path("M30 148 Q240 24 548 56")',
                  offsetRotate: 'auto',
                }}
              >
                <path
                  d="M-7 -5 L9 0 L-7 5 L-3 0 Z"
                  fill="#FFF8F0"
                  stroke="#E5B466"
                  strokeWidth="1"
                />
              </motion.g>
            )}
          </svg>

          <div className="relative mx-auto flex min-h-[600px] max-w-6xl flex-col justify-end px-4 pb-20 pt-28 sm:px-6 lg:min-h-[700px] lg:pb-24 lg:pt-36">
            <EyebrowLabel tone="champagne">{dict.home.heroKicker}</EyebrowLabel>

            {/* Masked Line-by-line Headline Reveal with Rotating Destination */}
            <h1
              className="mt-3 max-w-4xl font-semibold leading-[1.04] text-[#FFF8F0]"
              style={{ fontSize: 'clamp(2.45rem, 5.6vw, 5.5rem)' }}
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  variants={maskedLineReveal}
                  initial={prefersReduced ? false : 'hidden'}
                  animate="visible"
                  custom={0.05}
                >
                  {lang === 'id' ? 'Rute personal ke' : 'Trips made for you to'}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="inline-flex flex-wrap items-baseline gap-x-3"
                  variants={maskedLineReveal}
                  initial={prefersReduced ? false : 'hidden'}
                  animate="visible"
                  custom={0.18}
                >
                  <span className="relative inline-block min-w-[200px] sm:min-w-[280px]">
                    <AnimatePresence mode="wait">
                      <motion.em
                        key={rotatingWords[wordIndex]}
                        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -18 }}
                        transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
                        className="inline-block font-normal italic text-[#E5B466]"
                      >
                        {rotatingWords[wordIndex]}
                      </motion.em>
                    </AnimatePresence>
                  </span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_EDITORIAL }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-[#FCE8E0]/92 sm:text-lg"
            >
              {dict.home.heroTitle} {dict.home.heroSubtitle}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: EASE_EDITORIAL }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href={toUrl('rancang-trip')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('rancang-trip');
                }}
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-xl border border-[#E5B466]/45 bg-[#C82F1B] px-6 py-3 text-base font-medium text-[#FFF8F0] shadow-lg transition-colors hover:bg-[#7C180D]"
              >
                <span>{dict.home.heroCtaPrimary}</span>
                <ArrowRight className="h-4 w-4 text-[#E5B466]" aria-hidden="true" />
              </MagneticButton>

              <a
                href={toUrl('paket')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('paket');
                }}
                className="inline-flex min-h-[50px] items-center rounded-xl border border-[#FFF8F0]/35 bg-[#2B0B08]/45 px-6 py-3 text-base font-medium text-[#FFF8F0] backdrop-blur-md transition-colors hover:border-[#E5B466]/60 hover:bg-[#7C180D]/60"
              >
                {dict.home.heroCtaSecondary}
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING GLASS QUICK SEARCH BAR */}
      <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 sm:px-6">
        <form
          onSubmit={handleQuickSearch}
          className="rounded-2xl border border-[#C82F1B]/15 bg-[#FFF8F0]/90 p-5 shadow-[0_20px_44px_-12px_rgba(43,11,8,0.18)] backdrop-blur-xl sm:p-6"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C82F1B]">
            {dict.home.quickSearchTitle}
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-3">
              <label htmlFor="qs-dest" className="mb-1.5 block text-xs font-medium text-[#6B5A55]">
                {dict.home.quickSearchDestination}
              </label>
              <select
                id="qs-dest"
                value={qsDest}
                onChange={(e) => setQsDest(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-[#C82F1B]/15 bg-white px-3.5 text-sm text-[#231917]"
              >
                <option value="all">{dict.home.quickSearchAllDest}</option>
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="qs-dur" className="mb-1.5 block text-xs font-medium text-[#6B5A55]">
                {dict.home.quickSearchDuration}
              </label>
              <select
                id="qs-dur"
                value={qsDuration}
                onChange={(e) => setQsDuration(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-[#C82F1B]/15 bg-white px-3.5 text-sm text-[#231917]"
              >
                <option value="all">{dict.home.quickSearchAllDuration}</option>
                <option value="5-6">{dict.tripsPage.dur5to6}</option>
                <option value="7-8">{dict.tripsPage.dur7to8}</option>
                <option value="9+">{dict.tripsPage.dur9plus}</option>
              </select>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="qs-budget" className="mb-1.5 block text-xs font-medium text-[#6B5A55]">
                {dict.home.quickSearchBudget}
              </label>
              <select
                id="qs-budget"
                value={qsBudget}
                onChange={(e) => setQsBudget(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-[#C82F1B]/15 bg-white px-3.5 text-sm text-[#231917]"
              >
                <option value="all">{dict.home.quickSearchAllBudget}</option>
                <option value="comfort">{dict.tripsPage.budgetComfort}</option>
                <option value="premium">{dict.tripsPage.budgetPremium}</option>
                <option value="luxury">{dict.tripsPage.budgetLuxury}</option>
              </select>
            </div>

            <div className="flex items-end gap-3 lg:col-span-3">
              <div className="flex-1">
                <span className="mb-1.5 block text-xs font-medium text-[#6B5A55]">
                  {dict.home.quickSearchTravelers}
                </span>
                <div className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#C82F1B]/15 bg-white px-2">
                  <button
                    type="button"
                    aria-label="Kurangi peserta"
                    onClick={() => setQsTravelers((n) => Math.max(1, n - 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#231917] hover:bg-[#FCE8E0]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="tabular-nums text-sm font-semibold text-[#231917]">
                    {qsTravelers}
                  </span>
                  <button
                    type="button"
                    aria-label="Tambah peserta"
                    onClick={() => setQsTravelers((n) => Math.min(16, n + 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#231917] hover:bg-[#FCE8E0]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn-shine inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C82F1B] px-5 py-3 text-sm font-medium text-[#FFF8F0] transition-colors hover:bg-[#7C180D]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>{dict.home.quickSearchButton}</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Marquee Ticker */}
      <div className="mt-10">
        <DestinationMarquee />
      </div>

      {/* 3. KENAPA TRAVAJOY + THREE WAYS + COUNT-UP STATS (Cream) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <RevealBlock className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <EyebrowLabel>
              {lang === 'id' ? 'Cara Kerja Travajoy' : 'Why Travajoy'}
            </EyebrowLabel>
            <h2
              className="mt-2 font-semibold text-[#231917]"
              style={{ fontSize: 'clamp(1.95rem, 3.6vw, 3.1rem)' }}
            >
              <EditorialHeadline
                text={dict.home.whyTitle}
                italicPart={lang === 'id' ? 'bukan paket massal' : 'not templates'}
              />
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[#6B5A55]">
              {dict.home.whySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 lg:col-span-5">
            <CountUpStat
              target={6}
              label={lang === 'id' ? 'Wilayah fokus' : 'Focus regions'}
            />
            <CountUpStat
              target={55}
              label={lang === 'id' ? 'Rute dasar' : 'Base itineraries'}
            />
            <CountUpStat
              target={16}
              label={lang === 'id' ? 'Maks. peserta open trip' : 'Max open-trip group'}
            />
          </div>
        </RevealBlock>

        <motion.div
          variants={staggerContainer}
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2"
        >
          {dict.home.whyPoints.map((pt) => (
            <motion.div
              key={pt.num}
              variants={staggerItem}
              className="border-t border-[#C82F1B]/20 pt-5"
            >
              <span className="font-editorial tabular-nums text-base font-semibold italic text-[#C82F1B]">
                {pt.num}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-[#231917]">{pt.title}</h3>
              <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-[#6B5A55]">
                {pt.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Three ways to travel */}
        <RevealBlock className="mt-16 rounded-2xl border border-[#C82F1B]/12 bg-[#FCE8E0]/80 p-6 sm:p-10">
          <EyebrowLabel>{lang === 'id' ? 'Tiga Format Perjalanan' : 'Three Formats'}</EyebrowLabel>
          <h2
            className="mt-2 font-semibold text-[#231917]"
            style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.3rem)' }}
          >
            {dict.home.waysTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {dict.home.ways.map((way, idx) => {
              const target =
                idx === 0
                  ? 'rancang-trip'
                  : idx === 1
                  ? 'paket?type=standard'
                  : 'paket?type=thematic';
              return (
                <motion.div
                  key={way.label}
                  whileHover={prefersReduced ? undefined : { y: -3 }}
                  transition={SPRING_INTERACTIVE}
                  className="flex flex-col justify-between rounded-2xl border border-[#C82F1B]/14 bg-[#FFF8F0] p-6 shadow-sm"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C82F1B]">
                      {way.label}
                    </span>
                    <h3 className="mt-2 text-xl font-semibold text-[#231917]">{way.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6B5A55]">{way.desc}</p>
                  </div>
                  <a
                    href={toUrl(target)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(target);
                    }}
                    className="editorial-link mt-6 w-fit text-sm font-semibold text-[#C82F1B]"
                  >
                    <span>{way.cta}</span>
                    <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </RevealBlock>
      </section>

      <SectionDivider variant="arch" topColor="#FFF8F0" bottomColor="#FCE8E0" />

      {/* 4. SIX DESTINATIONS — EXPANDING PANELS (DESKTOP) / SWIPEABLE STACK (MOBILE) */}
      <section className="bg-[#FCE8E0] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <EyebrowLabel>
                {lang === 'id' ? 'Peta Wilayah' : 'Regions'}
              </EyebrowLabel>
              <h2
                className="mt-2 font-semibold text-[#231917]"
                style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)' }}
              >
                {dict.home.destinationsTitle}
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#6B5A55]">
                {dict.home.destinationsSubtitle}
              </p>
            </div>
            <a
              href={toUrl('paket')}
              onClick={(e) => {
                e.preventDefault();
                navigate('paket');
              }}
              className="editorial-link min-h-[40px] w-fit text-sm font-semibold text-[#C82F1B]"
            >
              <span>{dict.common.viewAllTrips}</span>
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Desktop Expanding Accordion Panels */}
          <div className="mt-10 hidden h-[470px] gap-3 lg:flex">
            {DESTINATIONS.map((dest) => {
              const isExpanded = activePanel === dest.id;
              const sampleTrips = getPackagesByCountry(dest.id).slice(0, 2);
              return (
                <div
                  key={dest.id}
                  onMouseEnter={() => setActivePanel(dest.id)}
                  onFocus={() => setActivePanel(dest.id)}
                  onClick={() => navigate(`destinasi/${dest.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`destinasi/${dest.slug}`);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  data-cursor="view"
                  aria-label={dest.name[lang]}
                  className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#C82F1B]/20 bg-[#2B0B08] text-[#FFF8F0] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isExpanded ? 'flex-[2.8]' : 'flex-1'
                  }`}
                >
                  <img
                    src={dest.heroImage}
                    alt={dest.heroAlt[lang]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
                      isExpanded ? 'scale-105' : 'scale-100 opacity-75'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ background: GRADIENTS.maroonCardOverlay }}
                  />

                  {/* Top bar: Airport code + Country Line Art */}
                  <div className="relative z-10 flex items-start justify-between p-5">
                    <span className="font-mono text-xs font-semibold tracking-widest text-[#E5B466]">
                      {AIRPORT_CODES[dest.id]}
                    </span>
                    {isExpanded && (
                      <CountryLineArt
                        country={dest.id}
                        active={isExpanded}
                        strokeColor="#E5B466"
                        className="h-14 w-24 opacity-90"
                      />
                    )}
                  </div>

                  {/* Bottom content */}
                  <div className="relative z-10 p-5">
                    <h3
                      className={`font-semibold text-[#FFF8F0] transition-all duration-300 ${
                        isExpanded ? 'text-3xl' : 'text-xl'
                      }`}
                    >
                      {dest.name[lang]}
                    </h3>

                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        className="mt-2"
                      >
                        <p className="max-w-md text-sm leading-relaxed text-[#FCE8E0]/90">
                          {dest.tagline[lang]}
                        </p>
                        <div className="mt-4 space-y-1.5 border-t border-[#FFF8F0]/20 pt-3 text-xs">
                          {sampleTrips.map((t) => (
                            <div key={t.id} className="flex items-center justify-between gap-2 text-[#FCE8E0]">
                              <span className="truncate font-medium">{t.title[lang]}</span>
                              <span className="tabular-nums shrink-0 text-[#E5B466]">
                                {t.durationLabel[lang]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Swipeable Card Stack */}
          <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:hidden">
            {DESTINATIONS.map((dest) => (
              <a
                key={dest.id}
                href={toUrl(`destinasi/${dest.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`destinasi/${dest.slug}`);
                }}
                className="relative w-[82vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#C82F1B]/15 bg-[#2B0B08] shadow-md sm:w-[360px]"
              >
                <ImageWithFallback
                  src={dest.heroImage}
                  alt={dest.heroAlt[lang]}
                  aspectClass="aspect-[4/3]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ background: GRADIENTS.maroonCardOverlay }}
                />
                <div className="absolute right-4 top-4">
                  <CountryLineArt
                    country={dest.id}
                    active
                    strokeColor="#E5B466"
                    className="h-12 w-20 opacity-85"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-[#E5B466]">
                    CGK &gt; {AIRPORT_CODES[dest.id]}
                  </span>
                  <h3 className="mt-1 text-2xl font-semibold text-[#FFF8F0]">{dest.name[lang]}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-[#FCE8E0]/90">
                    {dest.tagline[lang]}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE WORLD MAP + NEXT OPEN TRIP DEPARTURES (Maroon-950 Dark Section) */}
      <WorldMapSection />

      <section
        className="border-t border-[#E5B466]/15 bg-[#2B0B08] pb-20 pt-6 text-[#FFF8F0]"
        style={{ backgroundImage: GRADIENTS.darkMesh }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-t border-[#FFF8F0]/10 pt-12 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <EyebrowLabel tone="champagne">
                {lang === 'id' ? 'Keberangkatan Terjadwal 2027' : 'Scheduled Departures 2027'}
              </EyebrowLabel>
              <h2
                className="mt-2 font-semibold text-[#FFF8F0]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                {dict.home.openTripSectionTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#FCE8E0]/80">
                {dict.home.openTripSectionSubtitle}
              </p>
              <p className="mt-2 text-sm font-medium text-[#E5B466]">
                {dict.home.openTripDiffNote}
              </p>
            </div>
            <a
              href={toUrl('open-trip')}
              onClick={(e) => {
                e.preventDefault();
                navigate('open-trip');
              }}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-[#E5B466]/50 bg-[#7C180D]/60 px-5 py-2.5 text-sm font-medium text-[#FFF8F0] transition-colors hover:bg-[#C82F1B]"
            >
              <span>{dict.home.openTripSeeAll}</span>
              <ArrowRight className="h-4 w-4 text-[#E5B466]" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {nextOpenTrips.map((ot) => (
              <OpenTripCard key={ot.id} trip={ot} />
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="ticket" topColor="#2B0B08" bottomColor="#FFF8F0" />

      {/* 6. FEATURED THEMED TRIPS — PINNED HORIZONTAL SCROLL (DESKTOP) / CAROUSEL (MOBILE) */}
      <section className="bg-[#FFF8F0]">
        {/* Desktop Pinned Horizontal Scroll */}
        {isDesktop && !prefersReduced ? (
          <div ref={thematicTriggerRef} className="overflow-hidden py-16">
            <div className="mx-auto max-w-6xl px-6">
              <div className="flex items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <EyebrowLabel>
                    {lang === 'id' ? 'Perjalanan Minat Khusus' : 'Special Interest Routes'}
                  </EyebrowLabel>
                  <h2
                    className="mt-2 font-semibold text-[#231917]"
                    style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)' }}
                  >
                    {dict.home.thematicTitle}
                  </h2>
                  <p className="mt-2 text-base text-[#6B5A55]">{dict.home.thematicSubtitle}</p>
                </div>
                <a
                  href={toUrl('paket?type=thematic')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('paket?type=thematic');
                  }}
                  className="editorial-link text-sm font-semibold text-[#C82F1B]"
                >
                  <span>{dict.common.viewAllTrips}</span>
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </a>
              </div>
            </div>

            <div
              ref={thematicTrackRef}
              data-cursor="drag"
              className="mt-10 flex w-max items-stretch gap-8 pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] pr-16"
            >
              {thematicList.map((pkg, idx) => (
                <article
                  key={pkg.id}
                  onClick={() => navigate(`paket/${pkg.slug}`)}
                  className="group relative flex w-[540px] shrink-0 cursor-pointer flex-col justify-between rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-6 shadow-[0_8px_24px_-6px_rgba(43,11,8,0.08)] transition-shadow hover:shadow-xl"
                >
                  <div className="grid grid-cols-12 items-center gap-6">
                    <div className="col-span-6">
                      <ImageWithFallback
                        src={pkg.images[0]?.src || ''}
                        alt={pkg.images[0]?.alt[lang] || pkg.title[lang]}
                        aspectClass="aspect-[3/4]"
                        maskVariant="arch"
                        imgClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="col-span-6 flex flex-col justify-between">
                      <span className="font-editorial outlined-numeral tabular-nums text-6xl font-bold leading-none">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="mt-4">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C82F1B]">
                          {pkg.themeTag?.[lang] || dict.tripsPage.thematic}
                        </span>
                        <h3 className="mt-1.5 text-2xl font-semibold leading-snug text-[#231917] group-hover:text-[#C82F1B]">
                          {pkg.title[lang]}
                        </h3>
                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#6B5A55]">
                          {pkg.summary[lang]}
                        </p>
                      </div>
                      <div className="mt-5 border-t border-dashed border-[#C82F1B]/20 pt-3">
                        <span className="tabular-nums block text-sm font-semibold text-[#C82F1B]">
                          {pkg.priceStart[lang]}
                        </span>
                        <span className="tabular-nums text-xs text-[#6B5A55]">
                          {pkg.durationLabel[lang]}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          /* Mobile & Reduced-Motion Clean Swipe Carousel */
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="flex items-end justify-between gap-4">
              <div className="max-w-2xl">
                <EyebrowLabel>
                  {lang === 'id' ? 'Perjalanan Minat Khusus' : 'Special Interest Routes'}
                </EyebrowLabel>
                <h2
                  className="mt-2 font-semibold text-[#231917]"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
                >
                  {dict.home.thematicTitle}
                </h2>
                <p className="mt-2 text-base text-[#6B5A55]">{dict.home.thematicSubtitle}</p>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  aria-label="Scroll left"
                  onClick={() => scrollMobileThematic('left')}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C82F1B]/20 bg-white text-[#C82F1B]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll right"
                  onClick={() => scrollMobileThematic('right')}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C82F1B]/20 bg-white text-[#C82F1B]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div
              ref={mobileThematicRef}
              className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
            >
              {thematicList.map((pkg, idx) => (
                <div key={pkg.id} className="w-[84vw] shrink-0 snap-start sm:w-[350px]">
                  <div className="mb-2 flex items-baseline justify-between px-1">
                    <span className="font-editorial outlined-numeral tabular-nums text-3xl font-bold">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-medium text-[#C82F1B]">
                      {pkg.themeTag?.[lang]}
                    </span>
                  </div>
                  <PackageCard pkg={pkg} />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <SectionDivider variant="arch" topColor="#FFF8F0" bottomColor="#FCE8E0" />

      {/* 7. HOW IT WORKS (SCROLL-DRAWING VERTICAL PATH) + POPULAR STANDARD PACKAGES (Rose-100) */}
      <section className="bg-[#FCE8E0] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* How It Works Vertical Path */}
          <div ref={howSectionRef} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <EyebrowLabel>{lang === 'id' ? 'Alur Penyusunan' : 'How We Work'}</EyebrowLabel>
              <h2
                className="mt-2 font-semibold text-[#231917]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                {dict.home.howTitle}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6B5A55]">
                {dict.home.howSubtitle}
              </p>
              <div className="mt-6">
                <a
                  href={toUrl('cara-kerja')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('cara-kerja');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#C82F1B] bg-[#FFF8F0] px-4 py-2 text-sm font-semibold text-[#C82F1B] transition-colors hover:bg-[#C82F1B] hover:text-[#FFF8F0]"
                >
                  <span>{dict.home.howCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="relative pl-10 sm:pl-12 lg:col-span-7">
              {/* Background dashed line */}
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-4 top-4 w-px border-l-2 border-dashed border-[#C82F1B]/25 sm:left-5"
              />
              {/* Animated scroll-drawn maroon route line */}
              <motion.div
                aria-hidden="true"
                style={{
                  scaleY: prefersReduced ? 1 : howLineScale,
                  transformOrigin: 'top',
                }}
                className="absolute bottom-4 left-[15px] top-4 w-[2.5px] bg-[#C82F1B] sm:left-[19px]"
              />

              <div className="space-y-6">
                {dict.home.howSteps.map((st, idx) => {
                  const Icon = milestoneIcons[idx % milestoneIcons.length];
                  return (
                    <motion.div
                      key={st.step}
                      initial={prefersReduced ? false : { opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                      className="relative rounded-2xl border border-[#C82F1B]/14 bg-[#FFF8F0] p-6 shadow-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-10 top-6 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#C82F1B] bg-[#FFF8F0] text-[#C82F1B] shadow-sm sm:-left-11"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-editorial tabular-nums text-sm font-semibold italic text-[#C82F1B]">
                        {st.step}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold text-[#231917]">{st.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#6B5A55]">{st.desc}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Popular Standard Packages */}
          <div className="mt-20 border-t border-[#C82F1B]/15 pt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <EyebrowLabel>
                  {lang === 'id' ? 'Rute Siap Berangkat' : 'Ready-to-Adjust Routes'}
                </EyebrowLabel>
                <h2
                  className="mt-2 font-semibold text-[#231917]"
                  style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
                >
                  {dict.home.popularStandardTitle}
                </h2>
                <p className="mt-2 text-base text-[#6B5A55]">{dict.home.popularStandardSubtitle}</p>
              </div>
              <a
                href={toUrl('paket?type=standard')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('paket?type=standard');
                }}
                className="editorial-link min-h-[40px] w-fit text-sm font-semibold text-[#C82F1B]"
              >
                <span>{dict.common.viewAllTrips}</span>
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <motion.div
              variants={staggerContainer}
              initial={prefersReduced ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {standardList.slice(0, 6).map((pkg) => (
                <motion.div key={pkg.id} variants={staggerItem}>
                  <PackageCard pkg={pkg} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <SectionDivider variant="arch" topColor="#FCE8E0" bottomColor="#2B0B08" />

      {/* 8. TESTIMONIALS SHOWCASE (Dark maroon-950 band after Popular Trips) */}
      <section
        className="bg-[#2B0B08] py-16 text-[#FFF8F0] lg:py-24"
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

      <SectionDivider variant="arch" topColor="#2B0B08" bottomColor="#FFF8F0" />

      {/* 8B. FAQ TEASER (Cream) */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="rounded-2xl border border-[#C82F1B]/14 bg-[#FCE8E0]/65 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h3 className="text-2xl font-semibold text-[#231917]">{dict.faq.title}</h3>
            <a
              href={toUrl('faq')}
              onClick={(e) => {
                e.preventDefault();
                navigate('faq');
              }}
              className="editorial-link w-fit text-sm font-semibold text-[#C82F1B]"
            >
              <span>{lang === 'id' ? 'Baca semua FAQ' : 'Read all FAQs'}</span>
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </a>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {dict.faq.generalItems.slice(0, 2).map((item, idx) => (
              <div key={idx}>
                <h4 className="font-sans text-base font-semibold text-[#231917]">{item.q}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B5A55]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FULL MAROON-600 CLOSING CTA */}
      <section
        className="relative overflow-hidden py-16 text-[#FFF8F0] lg:py-24"
        style={{ background: GRADIENTS.maroonSection }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 bottom-4 hidden opacity-20 md:block"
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
            className="mt-2 font-semibold text-[#FFF8F0]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)' }}
          >
            {dict.home.closingTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#FCE8E0]/90">
            {dict.home.closingBody}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              href={toUrl('rancang-trip')}
              onClick={(e) => {
                e.preventDefault();
                navigate('rancang-trip');
              }}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[#FFF8F0] px-6 py-3 text-base font-semibold text-[#C82F1B] shadow-md transition-colors hover:bg-[#FCE8E0]"
            >
              <span>{dict.home.closingCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <a
              href={buildWhatsAppUrl(getTopicWhatsAppMessage(lang, 'tailor'))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center rounded-xl border border-[#E5B466]/55 px-6 py-3 text-base font-medium text-[#FFF8F0] transition-colors hover:bg-[#2B0B08]/30"
            >
              {dict.home.closingSecondary}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
