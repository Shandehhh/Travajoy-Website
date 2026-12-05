import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Compass, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import { PACKAGES } from '../data/packages';
import { IMAGES } from '../data/images';
import { AIRPORT_CODES, GRADIENTS } from '../styles/tokens';
import { BudgetTier, CountryId, TripCategory } from '../types/travel';
import {
  EASE_EDITORIAL,
  SPRING_INTERACTIVE,
  staggerContainer,
  staggerItem,
  useMotionCapabilities,
} from '../motion/presets';
import { PackageCard } from '../components/PackageCard';
import { CountryLineArt } from '../components/CountryLineArt';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  EyebrowLabel,
  MagneticButton,
  PassportStampSVG,
  SectionDivider,
} from '../components/Motifs';

export const TripsPage: React.FC = () => {
  const { lang, dict, search, navigate, toUrl, updateSeo } = useApp();
  const { prefersReduced } = useMotionCapabilities();

  const initialParams = new URLSearchParams(search);
  const [countryFilter, setCountryFilter] = useState<CountryId | 'all'>(
    (initialParams.get('country') as CountryId) || 'all'
  );
  const [typeFilter, setTypeFilter] = useState<TripCategory | 'all'>(
    (initialParams.get('type') as TripCategory) || 'all'
  );
  const [durationFilter, setDurationFilter] = useState<string>(
    initialParams.get('duration') || 'all'
  );
  const [budgetFilter, setBudgetFilter] = useState<BudgetTier | 'all'>(
    (initialParams.get('budget') as BudgetTier) || 'all'
  );
  const [sortBy, setSortBy] = useState<'recommended' | 'price-low' | 'duration-short'>('recommended');
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(search);
    if (p.get('country')) setCountryFilter(p.get('country') as CountryId);
    if (p.get('type')) setTypeFilter(p.get('type') as TripCategory);
    if (p.get('duration')) setDurationFilter(p.get('duration') || 'all');
    if (p.get('budget')) setBudgetFilter(p.get('budget') as BudgetTier);
  }, [search]);

  useEffect(() => {
    updateSeo({
      title: lang === 'id' ? 'Semua Paket Trip | TRAVAJOY' : 'All Trips | TRAVAJOY',
      description: dict.tripsPage.subtitle,
    });
  }, [lang, dict.tripsPage.subtitle, updateSeo]);

  const countryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const d of DESTINATIONS) {
      map[d.id] = PACKAGES.filter((p) => p.country === d.id).length;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const list = PACKAGES.filter((pkg) => {
      if (countryFilter !== 'all' && pkg.country !== countryFilter) return false;
      if (typeFilter !== 'all' && pkg.type !== typeFilter) return false;
      if (budgetFilter !== 'all' && pkg.budgetTier !== budgetFilter) return false;
      if (durationFilter === '5-6' && (pkg.durationDays < 5 || pkg.durationDays > 6)) return false;
      if (durationFilter === '7-8' && (pkg.durationDays < 7 || pkg.durationDays > 8)) return false;
      if (durationFilter === '9+' && pkg.durationDays < 9) return false;
      return true;
    });

    if (sortBy === 'price-low') {
      return [...list].sort((a, b) => a.priceValueMillionIdr - b.priceValueMillionIdr);
    }
    if (sortBy === 'duration-short') {
      return [...list].sort((a, b) => a.durationDays - b.durationDays);
    }
    return [...list].sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
  }, [countryFilter, typeFilter, durationFilter, budgetFilter, sortBy]);

  const activeFilters: { key: string; label: string; clear: () => void }[] = [];
  if (countryFilter !== 'all') {
    const c = DESTINATIONS.find((d) => d.id === countryFilter);
    activeFilters.push({
      key: 'country',
      label: c?.name[lang] || countryFilter,
      clear: () => setCountryFilter('all'),
    });
  }
  if (typeFilter !== 'all') {
    activeFilters.push({
      key: 'type',
      label: typeFilter === 'standard' ? dict.tripsPage.standard : dict.tripsPage.thematic,
      clear: () => setTypeFilter('all'),
    });
  }
  if (durationFilter !== 'all') {
    const labelMap: Record<string, string> = {
      '5-6': dict.tripsPage.dur5to6,
      '7-8': dict.tripsPage.dur7to8,
      '9+': dict.tripsPage.dur9plus,
    };
    activeFilters.push({
      key: 'duration',
      label: labelMap[durationFilter] || durationFilter,
      clear: () => setDurationFilter('all'),
    });
  }
  if (budgetFilter !== 'all') {
    const bMap: Record<string, string> = {
      comfort: dict.tripsPage.budgetComfort,
      premium: dict.tripsPage.budgetPremium,
      luxury: dict.tripsPage.budgetLuxury,
    };
    activeFilters.push({
      key: 'budget',
      label: bMap[budgetFilter] || budgetFilter,
      clear: () => setBudgetFilter('all'),
    });
  }

  const clearAll = () => {
    setCountryFilter('all');
    setTypeFilter('all');
    setDurationFilter('all');
    setBudgetFilter('all');
  };

  const selectedDest =
    countryFilter !== 'all' ? DESTINATIONS.find((d) => d.id === countryFilter) : undefined;
  const heroBg = selectedDest ? selectedDest.heroImage : IMAGES.heroMilford;
  const heroAlt = selectedDest
    ? selectedDest.heroAlt[lang]
    : lang === 'id'
    ? 'Pemandangan rute perjalanan Travajoy'
    : 'Scenic Travajoy curated travel landscape';
  const spotlightPkg = filtered[0] || PACKAGES[0];
  const spotlightCode = AIRPORT_CODES[spotlightPkg.country] || 'INT';

  const firstChunk = filtered.slice(0, 6);
  const restChunk = filtered.slice(6);

  const mobileChipClass = (active: boolean) =>
    `min-h-[42px] rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
      active
        ? 'bg-[#CC2E18] text-[#FAFAFA] shadow-sm'
        : 'border border-[#CC2E18]/15 bg-[#FFFFFF] text-[#111111] hover:bg-[#F3F4F6]'
    }`;

  return (
    <div>
      {/* 1. FULL-BLEED MAROON EDITORIAL CATALOG HERO */}
      <section className="relative overflow-hidden bg-[#121316] text-[#FAFAFA]">
        <AnimatePresence mode="wait">
          <motion.img
            key={heroBg}
            src={heroBg}
            alt={heroAlt}
            loading="eager"
            referrerPolicy="no-referrer"
            initial={prefersReduced ? false : { opacity: 0.45, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0.4 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        {/* Maroon scrim overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: GRADIENTS.maroonHeroOverlay }}
        />

        {/* Subtle warm ambient accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#CC2E18]/40 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 lg:pb-14 lg:pt-32">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            {/* Left Focal Headline */}
            <div className="lg:col-span-7">
              <EyebrowLabel tone="champagne">
                {selectedDest
                  ? `CGK > ${AIRPORT_CODES[selectedDest.id]} · ${selectedDest.name[lang]}`
                  : lang === 'id'
                  ? 'Katalog Rute · 6 Negara'
                  : 'Route Catalog · 6 Regions'}
              </EyebrowLabel>

              <h1
                className="mt-2.5 font-semibold leading-[1.05] text-[#FAFAFA]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 4.1rem)' }}
              >
                {selectedDest ? (
                  <>
                    {selectedDest.name[lang]}{' '}
                    <em className="font-normal italic text-[#FF8A75]">
                      {lang === 'id' ? 'rute pilihan' : 'itineraries'}
                    </em>
                  </>
                ) : (
                  <>
                    {dict.tripsPage.title}{' '}
                    <em className="font-normal italic text-[#FF8A75]">
                      {lang === 'id' ? 'siap disesuaikan' : 'built to adapt'}
                    </em>
                  </>
                )}
              </h1>

              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#F3F4F6]/90">
                {selectedDest ? selectedDest.tagline[lang] : dict.tripsPage.subtitle}
              </p>

              {/* Clean unboxed catalog figures (Zero-pill discipline) */}
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-[#F3F4F6]/80">
                <span className="tabular-nums font-semibold text-[#FAFAFA]">
                  {PACKAGES.length} {lang === 'id' ? 'rute terkurasi' : 'routes'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'id' ? 'Standar & Tematik' : 'Standard & Thematic'}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'id' ? 'Bisa ubah durasi & hotel' : 'Flexible dates & hotel tiers'}</span>
              </div>
            </div>

            {/* Right Spotlight Route Card (balances 1440px viewport without dead air) */}
            <div className="hidden lg:col-span-5 lg:block">
              <a
                href={toUrl(`paket/${spotlightPkg.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`paket/${spotlightPkg.slug}`);
                }}
                className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#FF8A75]/30 bg-[#121316]/75 p-4 shadow-2xl backdrop-blur-md transition-colors hover:border-[#FF8A75]/60 hover:bg-[#121316]/90"
              >
                <div className="w-24 shrink-0">
                  <ImageWithFallback
                    src={spotlightPkg.images[0]?.src || ''}
                    alt={spotlightPkg.title[lang]}
                    aspectClass="aspect-[3/4]"
                    maskVariant="arch"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0 flex-1 pr-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-widest text-[#FF8A75]">
                      CGK &gt; {spotlightCode}
                    </span>
                    <span className="tabular-nums text-[11px] text-[#F3F4F6]/75">
                      {spotlightPkg.durationLabel[lang]}
                    </span>
                  </div>
                  <h2 className="mt-1.5 line-clamp-2 font-editorial text-lg font-semibold leading-snug text-[#FAFAFA] transition-colors group-hover:text-[#FF8A75]">
                    {spotlightPkg.title[lang]}
                  </h2>
                  <p className="tabular-nums mt-1.5 text-sm font-semibold text-[#F3F4F6]">
                    {dict.common.fromPrice} {spotlightPkg.priceStart[lang]}
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8A75]">
                    <span>{dict.common.seeDetails}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {selectedDest && (
                  <CountryLineArt
                    country={selectedDest.id}
                    active
                    strokeColor="#FF8A75"
                    className="pointer-events-none absolute -bottom-2 -right-2 h-16 w-24 opacity-20"
                  />
                )}
              </a>
            </div>
          </div>
        </div>

        <SectionDivider variant="arch" topColor="transparent" bottomColor="#FAFAFA" className="relative z-10" />
      </section>

      {/* 2. INTERACTIVE VISUAL DESTINATION STRIP + COMPACT CATALOG TOOLBAR */}
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:pb-20">
        {/* Visual Destination Photo Tabs */}
        <div
          aria-label={dict.tripsPage.filterDestination}
          className="no-scrollbar flex gap-2.5 overflow-x-auto pb-2 lg:grid lg:grid-cols-7 lg:overflow-visible lg:pb-0"
        >
          {/* All Regions Visual Tile */}
          <motion.button
            type="button"
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            transition={SPRING_INTERACTIVE}
            onClick={() => setCountryFilter('all')}
            aria-pressed={countryFilter === 'all'}
            className={`group relative flex h-[82px] w-[132px] shrink-0 flex-col justify-between overflow-hidden rounded-xl border p-3 text-left transition-all lg:w-auto ${
              countryFilter === 'all'
                ? 'border-[#FF8A75] bg-[#CC2E18] text-[#FAFAFA] shadow-md'
                : 'border-[#CC2E18]/15 bg-[#F3F4F6]/75 text-[#111111] hover:border-[#CC2E18]/35 hover:bg-[#F3F4F6]'
            }`}
          >
            <div className="flex items-center justify-between">
              <Compass
                className={`h-4 w-4 ${
                  countryFilter === 'all' ? 'text-[#FF8A75]' : 'text-[#CC2E18]'
                }`}
                aria-hidden="true"
              />
              <span
                className={`tabular-nums font-mono text-[11px] font-semibold ${
                  countryFilter === 'all' ? 'text-[#F3F4F6]' : 'text-[#5A5F66]'
                }`}
              >
                {PACKAGES.length}
              </span>
            </div>
            <div>
              <span className="block truncate text-sm font-semibold">
                {dict.tripsPage.all}
              </span>
              <span
                className={`block truncate text-[11px] ${
                  countryFilter === 'all' ? 'text-[#F3F4F6]/80' : 'text-[#5A5F66]'
                }`}
              >
                {lang === 'id' ? '6 destinasi' : '6 regions'}
              </span>
            </div>
          </motion.button>

          {/* 6 Country Photo Tiles */}
          {DESTINATIONS.map((d) => {
            const active = countryFilter === d.id;
            const code = AIRPORT_CODES[d.id] || 'INT';
            return (
              <motion.button
                key={d.id}
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                transition={SPRING_INTERACTIVE}
                onClick={() => setCountryFilter(d.id)}
                aria-pressed={active}
                className={`group relative flex h-[82px] w-[150px] shrink-0 flex-col justify-between overflow-hidden rounded-xl border p-3 text-left transition-all lg:w-auto ${
                  active
                    ? 'border-[#CC2E18] ring-2 ring-[#CC2E18] ring-offset-2 ring-offset-[#FAFAFA] shadow-md'
                    : 'border-[#CC2E18]/15 opacity-90 hover:border-[#CC2E18]/40 hover:opacity-100'
                }`}
              >
                <img
                  src={d.heroImage}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-colors ${
                    active
                      ? 'bg-gradient-to-t from-[#121316]/90 via-[#1B1E24]/55 to-[#121316]/35'
                      : 'bg-gradient-to-t from-[#121316]/85 via-[#121316]/40 to-[#121316]/20 group-hover:from-[#1B1E24]/88'
                  }`}
                />

                <div className="relative z-10 flex items-center justify-between text-[10px] font-mono font-semibold tracking-widest">
                  <span className={active ? 'text-[#FF8A75]' : 'text-[#F3F4F6]/85'}>{code}</span>
                  <span className="tabular-nums text-[#FAFAFA]/80">{countryCounts[d.id]}</span>
                </div>

                <span className="relative z-10 truncate text-sm font-semibold text-[#FAFAFA]">
                  {d.name[lang]}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Sleek Single-Line Filter & Sort Bar (No bulky pink box, zero awkward wrapping) */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-[#CC2E18]/14 py-3.5">
          {/* Left: Segmented Trip Style + Desktop Selects */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Segmented Trip Style Switch */}
            <div
              role="group"
              aria-label={dict.tripsPage.filterType}
              className="inline-flex items-center rounded-xl border border-[#CC2E18]/14 bg-[#F3F4F6]/75 p-1"
            >
              {(
                [
                  { id: 'all', label: dict.tripsPage.all },
                  { id: 'standard', label: dict.tripsPage.standard },
                  { id: 'thematic', label: dict.tripsPage.thematic },
                ] as const
              ).map((opt) => {
                const active = typeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTypeFilter(opt.id as TripCategory | 'all')}
                    className={`relative whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      active ? 'text-[#FAFAFA]' : 'text-[#111111] hover:text-[#CC2E18]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="tripsTypePill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#CC2E18]"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Duration & Budget Compact Dropdowns */}
            <div className="hidden items-center gap-2.5 lg:flex">
              <div className="flex items-center gap-1.5">
                <label htmlFor="trips-duration" className="sr-only">
                  {dict.tripsPage.filterDuration}
                </label>
                <select
                  id="trips-duration"
                  value={durationFilter}
                  onChange={(e) => setDurationFilter(e.target.value)}
                  className={`min-h-[40px] cursor-pointer rounded-xl border px-3 text-sm font-medium transition-colors ${
                    durationFilter !== 'all'
                      ? 'border-[#CC2E18] bg-[#F3F4F6] text-[#CC2E18]'
                      : 'border-[#CC2E18]/15 bg-[#FFFFFF] text-[#111111] hover:border-[#CC2E18]/35'
                  }`}
                >
                  <option value="all">
                    {dict.tripsPage.filterDuration}: {dict.tripsPage.all}
                  </option>
                  <option value="5-6">{dict.tripsPage.dur5to6}</option>
                  <option value="7-8">{dict.tripsPage.dur7to8}</option>
                  <option value="9+">{dict.tripsPage.dur9plus}</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <label htmlFor="trips-budget" className="sr-only">
                  {dict.tripsPage.filterBudget}
                </label>
                <select
                  id="trips-budget"
                  value={budgetFilter}
                  onChange={(e) => setBudgetFilter(e.target.value as BudgetTier | 'all')}
                  className={`min-h-[40px] cursor-pointer rounded-xl border px-3 text-sm font-medium transition-colors ${
                    budgetFilter !== 'all'
                      ? 'border-[#CC2E18] bg-[#F3F4F6] text-[#CC2E18]'
                      : 'border-[#CC2E18]/15 bg-[#FFFFFF] text-[#111111] hover:border-[#CC2E18]/35'
                  }`}
                >
                  <option value="all">
                    {dict.tripsPage.filterBudget}: {dict.tripsPage.all}
                  </option>
                  <option value="comfort">{dict.tripsPage.budgetComfort}</option>
                  <option value="premium">{dict.tripsPage.budgetPremium}</option>
                  <option value="luxury">{dict.tripsPage.budgetLuxury}</option>
                </select>
              </div>
            </div>

            {/* Mobile Filter Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileSheetOpen(true)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#CC2E18]/20 bg-[#FFFFFF] px-3.5 py-2 text-sm font-medium text-[#111111] lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#CC2E18]" aria-hidden="true" />
              <span>{dict.tripsPage.openFilterSheet}</span>
              {activeFilters.length > 0 && (
                <span className="tabular-nums rounded bg-[#CC2E18] px-1.5 py-0.5 text-xs text-[#FAFAFA]">
                  {activeFilters.length}
                </span>
              )}
            </button>
          </div>

          {/* Right: Result Count + Sort */}
          <div className="flex items-center gap-4">
            <p className="tabular-nums text-sm font-semibold text-[#CC2E18]">
              {filtered.length} {dict.tripsPage.resultsCount}
            </p>

            <div className="flex items-center gap-2">
              <label htmlFor="trips-sort" className="hidden text-xs font-medium text-[#5A5F66] sm:inline">
                {dict.tripsPage.sortLabel}
              </label>
              <select
                id="trips-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="min-h-[40px] cursor-pointer rounded-xl border border-[#CC2E18]/15 bg-[#FFFFFF] px-3 text-sm font-medium text-[#111111]"
              >
                <option value="recommended">{dict.tripsPage.sortRecommended}</option>
                <option value="price-low">{dict.tripsPage.sortPriceLow}</option>
                <option value="duration-short">{dict.tripsPage.sortDurationShort}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active removable filters */}
        {activeFilters.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {activeFilters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={f.clear}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#CC2E18]/25 bg-[#F3F4F6] px-3 py-1 text-xs font-semibold text-[#CC2E18] transition-colors hover:bg-[#E5E7EB]"
              >
                <span>{f.label}</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={clearAll}
              className="min-h-[34px] px-2 text-xs font-medium text-[#5A5F66] underline hover:text-[#CC2E18]"
            >
              {dict.common.resetFilters}
            </button>
          </div>
        )}

        {/* 3. RESULTS GRID / EMPTY STATE */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#CC2E18]/15 bg-[#F3F4F6]/65 p-8 text-center sm:p-12">
            <p className="mx-auto max-w-lg text-base leading-relaxed text-[#111111]">
              {dict.tripsPage.emptyMessage}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={clearAll}
                className="min-h-[44px] rounded-xl border border-[#CC2E18] px-5 py-2.5 text-sm font-medium text-[#CC2E18]"
              >
                {dict.common.resetFilters}
              </button>
              <button
                type="button"
                onClick={() => navigate('rancang-trip')}
                className="btn-shine min-h-[44px] rounded-xl bg-[#CC2E18] px-5 py-2.5 text-sm font-medium text-[#FAFAFA] hover:bg-[#1B1E24]"
              >
                {dict.tripsPage.emptyCta}
              </button>
            </div>
          </div>
        ) : (
          <>
            <motion.div
              key={`${countryFilter}-${typeFilter}-${durationFilter}-${budgetFilter}-${sortBy}`}
              variants={staggerContainer}
              initial={prefersReduced ? false : 'hidden'}
              animate="visible"
              className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {firstChunk.map((pkg) => (
                <motion.div key={pkg.id} variants={staggerItem}>
                  <PackageCard pkg={pkg} />
                </motion.div>
              ))}
            </motion.div>

            {/* Editorial Tailor-Made Interlude when catalog spans > 6 cards */}
            {restChunk.length > 0 && (
              <div className="my-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#CC2E18]/16 bg-[#F3F4F6]/80 p-6 sm:flex-row sm:items-center sm:p-8">
                <div className="flex items-center gap-5">
                  <PassportStampSVG
                    topText="CUSTOM FIT"
                    centerCode="TRAVAJOY"
                    bottomText="FLEXIBLE PACE"
                    tone="maroon"
                    className="hidden shrink-0 sm:block"
                  />
                  <div>
                    <EyebrowLabel>
                      {lang === 'id' ? 'Atau susun dari nol' : 'Tailor-Made Option'}
                    </EyebrowLabel>
                    <h2 className="mt-1 font-editorial text-xl font-semibold text-[#111111] sm:text-2xl">
                      {lang === 'id'
                        ? 'Ingin gabung dua rute atau ubah jumlah harinya?'
                        : 'Want to combine two routes or adjust the pace?'}
                    </h2>
                    <p className="mt-1.5 max-w-xl text-sm text-[#5A5F66]">
                      {lang === 'id'
                        ? 'Setiap paket di atas bisa dipakai sebagai patokan awal. Kasih tahu jumlah hari dan orang yang ikut, kami hitungkan ulang.'
                        : 'Treat any itinerary here as a starting sketch. Share your dates and group size and we will rebuild it around you.'}
                    </p>
                  </div>
                </div>

                <MagneticButton
                  href={toUrl('rancang-trip')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('rancang-trip');
                  }}
                  className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl bg-[#CC2E18] px-5 py-2.5 text-sm font-medium text-[#FAFAFA] shadow-sm hover:bg-[#1B1E24]"
                >
                  <span>{dict.common.planMyTrip}</span>
                  <ArrowRight className="h-4 w-4 text-[#FF8A75]" aria-hidden="true" />
                </MagneticButton>
              </div>
            )}

            {restChunk.length > 0 && (
              <motion.div
                key={`rest-${countryFilter}-${typeFilter}-${durationFilter}-${budgetFilter}-${sortBy}`}
                variants={staggerContainer}
                initial={prefersReduced ? false : 'hidden'}
                animate="visible"
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {restChunk.map((pkg) => (
                  <motion.div key={pkg.id} variants={staggerItem}>
                    <PackageCard pkg={pkg} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </>
        )}
      </div>

      {/* Mobile Bottom Sheet Filter */}
      {mobileSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dict.tripsPage.openFilterSheet}
          className="fixed inset-0 z-50 flex flex-col justify-end bg-[#121316]/60 backdrop-blur-sm lg:hidden"
        >
          <div className="max-h-[85vh] overflow-y-auto rounded-t-2xl bg-[#FAFAFA] p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between border-b border-[#CC2E18]/15 pb-3">
              <h2 className="text-lg font-semibold text-[#111111]">
                {dict.tripsPage.openFilterSheet}
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setMobileSheetOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#CC2E18]/20 text-[#111111]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#CC2E18]">
                  {dict.tripsPage.filterDestination}
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setCountryFilter('all')}
                    className={mobileChipClass(countryFilter === 'all')}
                  >
                    {dict.tripsPage.all}
                  </button>
                  {DESTINATIONS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setCountryFilter(d.id)}
                      className={mobileChipClass(countryFilter === d.id)}
                    >
                      {d.name[lang]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#CC2E18]">
                  {dict.tripsPage.filterDuration}
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: dict.tripsPage.all },
                    { id: '5-6', label: dict.tripsPage.dur5to6 },
                    { id: '7-8', label: dict.tripsPage.dur7to8 },
                    { id: '9+', label: dict.tripsPage.dur9plus },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDurationFilter(opt.id)}
                      className={mobileChipClass(durationFilter === opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#CC2E18]">
                  {dict.tripsPage.filterBudget}
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: dict.tripsPage.all },
                    { id: 'comfort', label: dict.tripsPage.budgetComfort },
                    { id: 'premium', label: dict.tripsPage.budgetPremium },
                    { id: 'luxury', label: dict.tripsPage.budgetLuxury },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBudgetFilter(opt.id as BudgetTier | 'all')}
                      className={mobileChipClass(budgetFilter === opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3 border-t border-[#CC2E18]/15 pt-4">
              <button
                type="button"
                onClick={clearAll}
                className="min-h-[48px] flex-1 rounded-xl border border-[#CC2E18]/20 px-4 text-sm font-medium text-[#111111]"
              >
                {dict.common.resetFilters}
              </button>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="min-h-[48px] flex-1 rounded-xl bg-[#CC2E18] px-4 text-sm font-medium text-[#FAFAFA]"
              >
                {dict.tripsPage.applyFilters} ({filtered.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
