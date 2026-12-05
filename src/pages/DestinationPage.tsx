import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Clock,
  Coins,
  Compass,
  FileCheck,
  Info,
  Languages,
  Plane,
  Plug,
  Sun,
  Train,
  Utensils,
  Wallet,
} from 'lucide-react';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS, getDestinationBySlug } from '../data/destinations';
import { getPackagesByCountry } from '../data/packages';
import { getOpenTripsForCountry } from '../data/openTrips';
import { getTestimonialsForCountry } from '../data/testimonials';
import { AIRPORT_CODES, GRADIENTS } from '../styles/tokens';
import { MonthRating } from '../types/travel';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PackageCard } from '../components/PackageCard';
import { OpenTripCard } from '../components/OpenTripCard';
import { CountryLineArt } from '../components/CountryLineArt';
import { DestinationDetailMap } from '../components/DestinationDetailMap';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { TestimonialsShowcase } from '../components/TestimonialsSection';
import {
  EyebrowLabel,
  MagneticButton,
  RevealBlock,
  SectionDivider,
} from '../components/Motifs';

const MONTH_NAMES = {
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

const RATING_STYLES: Record<
  MonthRating,
  { badge: string; dot: string; activeBorder: string; label: { id: string; en: string } }
> = {
  ideal: {
    badge: 'bg-[#FDECE8] text-[#CC2E18] border-[#CC2E18]/30',
    dot: 'bg-[#CC2E18]',
    activeBorder: 'ring-2 ring-[#CC2E18] bg-[#FDECE8]',
    label: { id: 'Waktu terbaik', en: 'Best window' },
  },
  good: {
    badge: 'bg-[#E9F5EF] text-[#2E7D5B] border-[#2E7D5B]/30',
    dot: 'bg-[#2E7D5B]',
    activeBorder: 'ring-2 ring-[#2E7D5B] bg-[#E9F5EF]',
    label: { id: 'Nyaman / Musiman', en: 'Good / Seasonal' },
  },
  caution: {
    badge: 'bg-[#F3F4F6] text-[#5A5F66] border-[#111111]/15',
    dot: 'bg-[#5A5F66]',
    activeBorder: 'ring-2 ring-[#111111]/40 bg-[#F3F4F6]',
    label: { id: 'Perlu catatan khusus', en: 'Peak crowds / Weather note' },
  },
};

export const DestinationPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, dict, navigate, toUrl, updateSeo } = useApp();
  const dest = getDestinationBySlug(slug);
  const [selectedMonth, setSelectedMonth] = useState<number>(0);

  useEffect(() => {
    if (!dest) return;
    const firstIdeal = dest.monthlyCalendar.find((m) => m.rating === 'ideal');
    setSelectedMonth(firstIdeal ? firstIdeal.monthIndex : 0);

    updateSeo({
      title:
        lang === 'id'
          ? `${dest.name.id} | Peta, Musim Terbaik & Rute Tailor-Made TRAVAJOY`
          : `${dest.name.en} | Interactive Map, Best Months & Tailor-Made Trips | TRAVAJOY`,
      description: dest.intro[lang].slice(0, 155),
    });
  }, [dest, lang, updateSeo]);

  if (!dest) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-3xl font-semibold text-[#111111]">
          {lang === 'id' ? 'Destinasi tidak ditemukan' : 'Destination not found'}
        </h1>
        <button
          type="button"
          onClick={() => navigate('paket')}
          className="mt-6 rounded-xl bg-[#CC2E18] px-5 py-3 text-sm font-medium text-[#FAFAFA]"
        >
          {dict.common.viewAllTrips}
        </button>
      </div>
    );
  }

  const allCountryPackages = getPackagesByCountry(dest.id);
  const standardPackages = allCountryPackages.filter((p) => p.type === 'standard');
  const thematicPackages = allCountryPackages.filter((p) => p.type === 'thematic');
  const countryOpenTrips = getOpenTripsForCountry(dest.id);
  const airportCode = AIRPORT_CODES[dest.id] || 'INT';
  const activeMonthItem =
    dest.monthlyCalendar.find((m) => m.monthIndex === selectedMonth) || dest.monthlyCalendar[0];

  const factItems = [
    {
      icon: Plane,
      label: lang === 'id' ? 'Estimasi Terbang' : 'Flight from Indonesia',
      value: dest.quickFacts.flightTime[lang],
    },
    {
      icon: Clock,
      label: lang === 'id' ? 'Selisih Waktu' : 'Time Difference',
      value: dest.quickFacts.timeDiff[lang],
    },
    {
      icon: Calendar,
      label: lang === 'id' ? 'Durasi Ideal' : 'Ideal Length',
      value: dest.quickFacts.idealDuration[lang],
    },
    {
      icon: Sun,
      label: lang === 'id' ? 'Waktu Terbaik' : 'Peak Months',
      value: dest.quickFacts.bestMonthsSummary[lang],
    },
    {
      icon: Coins,
      label: lang === 'id' ? 'Mata Uang' : 'Currency',
      value: dest.quickFacts.currency[lang],
    },
    {
      icon: Plug,
      label: lang === 'id' ? 'Tipe Colokan' : 'Power Plug',
      value: dest.quickFacts.plugType[lang],
    },
  ];

  const essentialCards = [
    {
      icon: FileCheck,
      title: lang === 'id' ? 'Visa & Paspor' : 'Visa & Entry',
      body: dest.practicalTips.visa[lang],
    },
    {
      icon: Sun,
      title: lang === 'id' ? 'Cuaca & Pakaian' : 'Weather & Packing',
      body: dest.practicalTips.weather[lang],
    },
    {
      icon: Train,
      title: lang === 'id' ? 'Transportasi & Aplikasi Lokal' : 'Getting Around & Local Apps',
      body: dest.practicalTips.transport[lang],
    },
    {
      icon: Utensils,
      title: lang === 'id' ? 'Makanan, Halal & Air Minum' : 'Food, Halal & Tap Water',
      body: dest.practicalTips.foodAndHalal[lang],
    },
    {
      icon: Wallet,
      title: lang === 'id' ? 'Pembayaran, Tip & Tax Refund' : 'Money, Tipping & Tax Refund',
      body: dest.practicalTips.moneyAndTipping[lang],
    },
    {
      icon: AlertTriangle,
      title: lang === 'id' ? 'Hal yang Sering Keliru' : 'Common Mistakes to Avoid',
      body: dest.practicalTips.bookingAndMistake[lang],
    },
  ];

  return (
    <div>
      {/* Full-bleed Hero */}
      <section className="relative overflow-hidden bg-[#121316]">
        <div className="relative mx-auto min-h-[440px] max-w-[1800px] lg:min-h-[520px]">
          <img
            src={dest.heroImage}
            alt={dest.heroAlt[lang]}
            loading="eager"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: GRADIENTS.maroonHeroOverlay }}
          />
          <div className="relative mx-auto flex min-h-[440px] max-w-6xl items-end justify-between gap-6 px-4 pb-12 pt-28 sm:px-6 lg:min-h-[520px]">
            <div className="max-w-2xl">
              <EyebrowLabel tone="champagne">
                CGK &gt; {airportCode} · {dest.quickFacts.flightTime[lang]}
              </EyebrowLabel>
              <h1
                className="mt-2 font-semibold text-[#FAFAFA]"
                style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4.25rem)' }}
              >
                {dest.name[lang]}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#F3F4F6]/90 sm:text-lg">
                {dest.tagline[lang]}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#FF8A75]">
                <span>{dest.quickFacts.idealDuration[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{dest.quickFacts.bestMonthsSummary[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {allCountryPackages.length}{' '}
                  {lang === 'id' ? 'rute siap disesuaikan' : 'customizable routes'}
                </span>
              </div>
            </div>
            <CountryLineArt
              country={dest.id}
              active
              strokeColor="#FF8A75"
              className="hidden h-28 w-44 shrink-0 opacity-85 md:block"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Breadcrumbs + Region Switcher */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#111111]/8 pb-5 md:flex-row md:items-center">
          <Breadcrumbs
            items={[
              { label: dict.nav.destinations, href: 'paket' },
              { label: dest.name[lang] },
            ]}
          />

          <div
            role="navigation"
            aria-label={lang === 'id' ? 'Pindah wilayah tujuan' : 'Switch destination'}
            className="flex flex-wrap gap-1.5"
          >
            {DESTINATIONS.map((d) => {
              const current = d.id === dest.id;
              return (
                <a
                  key={d.id}
                  href={toUrl(`destinasi/${d.slug}`)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`destinasi/${d.slug}`);
                  }}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    current
                      ? 'bg-[#CC2E18] text-[#FAFAFA]'
                      : 'border border-[#111111]/12 bg-[#FFFFFF] text-[#5A5F66] hover:border-[#CC2E18]/40 hover:text-[#CC2E18]'
                  }`}
                >
                  {d.name[lang]}
                </a>
              );
            })}
          </div>
        </div>

        {/* At-a-Glance Quick Facts Strip */}
        <section
          aria-label={lang === 'id' ? 'Ringkasan praktis destinasi' : 'Destination quick facts'}
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {factItems.map((fact, idx) => {
            const Icon = fact.icon;
            return (
              <div
                key={idx}
                className="rounded-xl border border-[#111111]/10 bg-[#FFFFFF] p-4 shadow-sm"
              >
                <div className="flex items-center gap-1.5 text-[#CC2E18]">
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-wider">
                    {fact.label}
                  </span>
                </div>
                <p className="tabular-nums mt-2 text-xs font-semibold leading-snug text-[#111111]">
                  {fact.value}
                </p>
              </div>
            );
          })}
        </section>

        {/* Overview & Why Go */}
        <section className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <EyebrowLabel>{lang === 'id' ? 'Gambaran Rute' : 'Overview'}</EyebrowLabel>
            <h2 className="mt-2 text-2xl font-semibold text-[#111111] sm:text-3xl">
              {lang === 'id' ? `Kenapa ke ${dest.name.id}` : `Why travel to ${dest.name.en}`}
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#5A5F66]">
              {dest.intro[lang]}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-[#5A5F66]">
              <Languages className="h-4 w-4 text-[#CC2E18]" aria-hidden="true" />
              <span>
                {lang === 'id' ? 'Bahasa utama: ' : 'Language: '}
                <strong className="text-[#111111]">{dest.quickFacts.language[lang]}</strong>
              </span>
            </div>
            <div className="mt-6">
              <MagneticButton
                href={toUrl(`rancang-trip?country=${dest.id}`)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`rancang-trip?country=${dest.id}`);
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#CC2E18] px-5 py-2.5 text-sm font-medium text-[#FAFAFA] shadow-sm hover:bg-[#1B1E24]"
              >
                <span>{dict.common.planMyTrip}</span>
                <ArrowRight className="h-4 w-4 text-[#FF8A75]" />
              </MagneticButton>
            </div>

            <div className="mt-8 hidden max-w-[260px] lg:block">
              <ImageWithFallback
                src={dest.heroImage}
                alt={dest.heroAlt[lang]}
                aspectClass="aspect-[3/4]"
                maskVariant="arch"
              />
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {dest.whyGo.map((item, i) => (
              <RevealBlock
                key={i}
                delay={i * 0.06}
                className="rounded-2xl border border-[#CC2E18]/14 bg-[#FFFFFF] p-6 shadow-sm"
              >
                <span className="font-editorial tabular-nums text-sm font-semibold italic text-[#CC2E18]">
                  0{i + 1}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-[#111111]">{item.title[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A5F66]">{item.detail[lang]}</p>
              </RevealBlock>
            ))}
          </div>
        </section>

        {/* INTERACTIVE REGIONAL MAP & FEATURED HUBS */}
        <section className="mt-16 border-t border-[#111111]/8 pt-14">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <EyebrowLabel>
                {lang === 'id' ? 'Peta & Destinasi Unggulan' : 'Map & Featured Hubs'}
              </EyebrowLabel>
              <h2 className="mt-2 text-2xl font-semibold text-[#111111] sm:text-3xl">
                {lang === 'id'
                  ? `Titik unggulan & alur rute di ${dest.name.id}`
                  : `Top hubs & realistic routing in ${dest.name.en}`}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#5A5F66]">
              {lang === 'id'
                ? 'Klik titik bernomor di peta untuk melihat lama menginap yang disarankan, karakter area, dan akses transportasi.'
                : 'Select any numbered marker on the map to inspect suggested stays, highlights, and transit links.'}
            </p>
          </div>

          <DestinationDetailMap destination={dest} />

          {/* Complete 6-Hub Overview Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {dest.featuredSpots.map((spot, idx) => (
              <article
                key={spot.id}
                className="flex flex-col justify-between rounded-2xl border border-[#111111]/10 bg-[#FFFFFF] p-5 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-[#CC2E18]">
                      {String(idx + 1).padStart(2, '0')} · {spot.areaLabel[lang]}
                    </span>
                    <span className="tabular-nums font-medium text-[#5A5F66]">
                      {spot.recommendedNights[lang]}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-semibold text-[#111111]">
                    {spot.name[lang]}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#CC2E18]">{spot.bestFor[lang]}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5F66]">
                    {spot.summary[lang]}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#111111]/8 pt-3 text-xs leading-relaxed text-[#5A5F66]">
                  <strong className="text-[#111111]">
                    {lang === 'id' ? 'Akses: ' : 'Access: '}
                  </strong>
                  {spot.accessNote[lang]}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* BEST TIME TO VISIT: 12-MONTH PLANNER + SEASONS TABLE */}
        <section className="mt-16 border-t border-[#111111]/8 pt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <EyebrowLabel>{lang === 'id' ? 'Kalender & Panduan Musim' : 'Best Time to Go'}</EyebrowLabel>
              <h2 className="mt-2 text-2xl font-semibold text-[#111111] sm:text-3xl">
                {lang === 'id'
                  ? `Waktu terbaik mengunjungi ${dest.name.id}`
                  : `Best time to visit ${dest.name.en}`}
              </h2>
            </div>

            {/* Compact color legend */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#5A5F66]">
              {(['ideal', 'good', 'caution'] as MonthRating[]).map((key) => (
                <div key={key} className="inline-flex items-center gap-1.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${RATING_STYLES[key].dot}`} />
                  <span>{RATING_STYLES[key].label[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 12-Month Grid */}
          <div className="mt-6 rounded-2xl border border-[#111111]/10 bg-[#FFFFFF] p-5 shadow-sm sm:p-6">
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
              {dest.monthlyCalendar.map((item) => {
                const isSelected = item.monthIndex === selectedMonth;
                const style = RATING_STYLES[item.rating];
                return (
                  <button
                    key={item.monthIndex}
                    type="button"
                    onClick={() => setSelectedMonth(item.monthIndex)}
                    aria-pressed={isSelected}
                    className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-xs font-semibold transition-all ${
                      style.badge
                    } ${isSelected ? style.activeBorder : 'hover:opacity-90'}`}
                  >
                    <span>{MONTH_NAMES[lang][item.monthIndex]}</span>
                    <span className={`mt-1.5 h-1.5 w-1.5 rounded-full ${style.dot}`} />
                  </button>
                );
              })}
            </div>

            {activeMonthItem && (
              <div className="mt-4 flex flex-col justify-between gap-2 rounded-xl bg-[#F3F4F6]/80 px-4 py-3 text-sm sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5">
                  <Compass className="h-4 w-4 shrink-0 text-[#CC2E18]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-[#111111]">
                      {MONTH_NAMES[lang][activeMonthItem.monthIndex]}:{' '}
                    </span>
                    <span className="text-[#5A5F66]">{activeMonthItem.note[lang]}</span>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-semibold text-[#CC2E18]">
                  {RATING_STYLES[activeMonthItem.rating].label[lang]}
                </span>
              </div>
            )}
          </div>

          {/* 4-Season Table */}
          <div className="mt-6 overflow-x-auto rounded-2xl border border-[#CC2E18]/15 bg-[#FFFFFF] shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#CC2E18]/15 bg-[#F3F4F6] text-[#111111]">
                  <th className="px-5 py-3.5 font-semibold">
                    {lang === 'id' ? 'Musim' : 'Season'}
                  </th>
                  <th className="px-5 py-3.5 font-semibold">
                    {lang === 'id' ? 'Bulan' : 'Months'}
                  </th>
                  <th className="px-5 py-3.5 font-semibold">
                    {lang === 'id' ? 'Cuaca' : 'Weather'}
                  </th>
                  <th className="px-5 py-3.5 font-semibold">
                    {lang === 'id' ? 'Catatan jujur' : 'Honest take'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CC2E18]/10">
                {dest.seasons.map((s, idx) => (
                  <tr key={idx}>
                    <td className="px-5 py-4 font-semibold text-[#111111]">{s.season[lang]}</td>
                    <td className="tabular-nums px-5 py-4 font-semibold text-[#CC2E18]">
                      {s.months[lang]}
                    </td>
                    <td className="px-5 py-4 text-[#5A5F66]">{s.weather[lang]}</td>
                    <td className="px-5 py-4 text-[#5A5F66]">{s.verdict[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ESSENTIAL PRACTICAL KNOWLEDGE (6 CARDS) */}
        <section className="mt-16 border-t border-[#111111]/8 pt-14">
          <div className="flex items-center gap-2 text-[#CC2E18]">
            <Info className="h-5 w-5" aria-hidden="true" />
            <EyebrowLabel>
              {lang === 'id' ? 'Persiapan & Etika Lokal' : 'Before You Fly'}
            </EyebrowLabel>
          </div>
          <h2 className="mt-2 text-2xl font-semibold text-[#111111] sm:text-3xl">
            {lang === 'id'
              ? `Yang penting diketahui sebelum ke ${dest.name.id}`
              : `Essential things to know before visiting ${dest.name.en}`}
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {essentialCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#111111]/10 bg-[#FFFFFF] p-6 shadow-sm"
                >
                  <div className="flex items-center gap-2.5 text-[#CC2E18]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDECE8]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-sans text-sm font-semibold text-[#111111]">{card.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A5F66]">{card.body}</p>
                </div>
              );
            })}
          </div>

          {dest.practicalTips.drivingOrSeasonNote && (
            <div className="mt-6 rounded-2xl border border-[#CC2E18]/20 bg-[#FDECE8]/45 p-5 text-sm leading-relaxed text-[#111111]">
              <strong className="mr-1.5 text-[#CC2E18]">
                {lang === 'id' ? 'Catatan Penting:' : 'Important Note:'}
              </strong>
              {dest.practicalTips.drivingOrSeasonNote[lang]}
            </div>
          )}
        </section>
      </div>

      {/* Upcoming Open Trips for this country */}
      {countryOpenTrips.length > 0 && (
        <>
          <SectionDivider variant="arch" topColor="#FAFAFA" bottomColor="#F3F4F6" />
          <section className="bg-[#F3F4F6] py-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <EyebrowLabel>Open Trip 2027</EyebrowLabel>
                  <h2 className="mt-2 text-2xl font-semibold text-[#111111]">
                    {lang === 'id'
                      ? `Jadwal Open Trip berikutnya ke ${dest.name.id}`
                      : `Upcoming Open Trips to ${dest.name.en}`}
                  </h2>
                  <p className="mt-1 text-sm text-[#5A5F66]">{dict.home.openTripDiffNote}</p>
                </div>
                <a
                  href={toUrl('open-trip')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('open-trip');
                  }}
                  className="editorial-link w-fit text-sm font-semibold text-[#CC2E18]"
                >
                  <span>{dict.home.openTripSeeAll}</span>
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </a>
              </div>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {countryOpenTrips.map((ot) => (
                  <OpenTripCard key={ot.id} trip={ot} />
                ))}
              </div>
            </div>
          </section>
          <SectionDivider variant="arch" topColor="#F3F4F6" bottomColor="#FAFAFA" />
        </>
      )}

      {/* Standard & Thematic Packages */}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <section>
          <EyebrowLabel>{dict.tripsPage.standard}</EyebrowLabel>
          <h2 className="mt-2 text-2xl font-semibold text-[#111111] sm:text-3xl">
            {lang === 'id' ? `Paket Standar ${dest.name.id}` : `${dest.name.en} Standard Trips`}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {standardPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          <div className="mt-16 border-t border-[#CC2E18]/15 pt-14">
            <EyebrowLabel>{dict.tripsPage.thematic}</EyebrowLabel>
            <h2 className="mt-2 text-2xl font-semibold text-[#111111] sm:text-3xl">
              {lang === 'id' ? `Paket Tematik ${dest.name.id}` : `${dest.name.en} Thematic Trips`}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {thematicPackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </div>
        </section>

        {/* Country-filtered Traveler Stories */}
        <section className="mt-16 border-t border-[#CC2E18]/15 pt-14">
          <TestimonialsShowcase
            testimonials={getTestimonialsForCountry(dest.id)}
            title={
              lang === 'id'
                ? `Cerita tamu di ${dest.name.id}`
                : `Traveler stories from ${dest.name.en}`
            }
            subtitle={dict.home.testimonialsNote}
            showAllLink
            requireThreeForFullLayout={false}
          />
        </section>
      </div>
    </div>
  );
};
