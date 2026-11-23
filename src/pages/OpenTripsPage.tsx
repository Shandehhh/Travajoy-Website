import React, { useEffect, useMemo, useState } from 'react';
import { Bell, Calendar as CalendarIcon, ChevronDown, List, Plane, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import {
  computeOpenTripSeatsLeft,
  computeOpenTripStatus,
  formatTripDate,
  getSortedOpenTrips,
  isPastDeparture,
} from '../data/openTrips';
import { AIRPORT_CODES, GRADIENTS } from '../styles/tokens';
import { EASE_EDITORIAL, useMotionCapabilities } from '../motion/presets';
import { CountryId, OpenTripComputedStatus } from '../types/travel';
import { OpenTripCard } from '../components/OpenTripCard';
import { OpenTripStatusBadge } from '../components/OpenTripStatusBadge';
import { EyebrowLabel } from '../components/Motifs';

const MONTHS_2027 = [
  { num: '01', id: 'Jan', en: 'Jan' },
  { num: '02', id: 'Feb', en: 'Feb' },
  { num: '03', id: 'Mar', en: 'Mar' },
  { num: '04', id: 'Apr', en: 'Apr' },
  { num: '05', id: 'Mei', en: 'May' },
  { num: '06', id: 'Jun', en: 'Jun' },
  { num: '07', id: 'Jul', en: 'Jul' },
  { num: '08', id: 'Agu', en: 'Aug' },
  { num: '09', id: 'Sep', en: 'Sep' },
  { num: '10', id: 'Okt', en: 'Oct' },
  { num: '11', id: 'Nov', en: 'Nov' },
  { num: '12', id: 'Des', en: 'Dec' },
];

const STATUS_DOT_COLORS: Record<OpenTripComputedStatus, string> = {
  open: '#E5B466',
  few_seats: '#F59E0B',
  confirmed: '#2E7D5B',
  full: '#9CA3AF',
  coming_soon: '#94A3B8',
};

export const OpenTripsPage: React.FC = () => {
  const { lang, dict, navigate, toUrl, updateSeo } = useApp();
  const { prefersReduced } = useMotionCapabilities();

  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [countryFilter, setCountryFilter] = useState<CountryId | 'all'>('all');
  const [monthFilter, setMonthFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<OpenTripComputedStatus | 'all'>('all');
  const [pastExpanded, setPastExpanded] = useState(false);

  // Notify me form state
  const [notifyCountry, setNotifyCountry] = useState<CountryId>('japan');
  const [notifyContact, setNotifyContact] = useState('');
  const [notifyError, setNotifyError] = useState('');
  const [notifySavedCountry, setNotifySavedCountry] = useState<string | null>(null);

  useEffect(() => {
    updateSeo({
      title: lang === 'id' ? 'Jadwal Open Trip 2027 | TRAVAJOY' : '2027 Open Trip Schedule | TRAVAJOY',
      description: dict.openTrips.intro,
    });
  }, [lang, dict.openTrips.intro, updateSeo]);

  const allSorted = useMemo(() => getSortedOpenTrips(), []);
  const upcomingTrips = useMemo(() => allSorted.filter((t) => !isPastDeparture(t)), [allSorted]);
  const pastTrips = useMemo(() => allSorted.filter((t) => isPastDeparture(t)), [allSorted]);

  const filteredTrips = useMemo(() => {
    return upcomingTrips.filter((t) => {
      if (countryFilter !== 'all' && t.country !== countryFilter) return false;
      const monthStr = t.startDate.slice(5, 7);
      if (monthFilter !== 'all' && monthStr !== monthFilter) return false;
      const compStatus = computeOpenTripStatus(t);
      if (statusFilter !== 'all' && compStatus !== statusFilter) return false;
      return true;
    });
  }, [upcomingTrips, countryFilter, monthFilter, statusFilter]);

  const activeFilters: { key: string; label: string; clear: () => void }[] = [];
  if (countryFilter !== 'all') {
    const c = DESTINATIONS.find((d) => d.id === countryFilter);
    activeFilters.push({
      key: 'country',
      label: c?.name[lang] || countryFilter,
      clear: () => setCountryFilter('all'),
    });
  }
  if (monthFilter !== 'all') {
    const m = MONTHS_2027.find((item) => item.num === monthFilter);
    activeFilters.push({
      key: 'month',
      label: `${m?.[lang] || monthFilter} 2027`,
      clear: () => setMonthFilter('all'),
    });
  }
  if (statusFilter !== 'all') {
    activeFilters.push({
      key: 'status',
      label: dict.openTrips.statusLabels[statusFilter],
      clear: () => setStatusFilter('all'),
    });
  }

  const clearAll = () => {
    setCountryFilter('all');
    setMonthFilter('all');
    setStatusFilter('all');
  };

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = notifyContact.trim();
    if (cleaned.length < 5) {
      setNotifyError(
        lang === 'id'
          ? 'Masukkan nomor WhatsApp atau email yang valid.'
          : 'Please enter a valid WhatsApp number or email.'
      );
      return;
    }
    setNotifyError('');
    try {
      const existing = JSON.parse(localStorage.getItem('travajoy_open_trip_notify') || '[]');
      existing.push({
        country: notifyCountry,
        contact: cleaned,
        lang,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('travajoy_open_trip_notify', JSON.stringify(existing));
    } catch {
      // ignore storage quota errors
    }
    const countryName = DESTINATIONS.find((d) => d.id === notifyCountry)?.name[lang] || notifyCountry;
    setNotifySavedCountry(countryName);
    setNotifyContact('');
  };

  const handleCalendarCellKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const cells = document.querySelectorAll<HTMLElement>('[data-calendar-cell="true"]');
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = Math.min(cells.length - 1, idx + 1);
    else if (e.key === 'ArrowLeft') nextIdx = Math.max(0, idx - 1);
    else if (e.key === 'ArrowDown') nextIdx = Math.min(cells.length - 1, idx + 4);
    else if (e.key === 'ArrowUp') nextIdx = Math.max(0, idx - 4);
    else return;
    e.preventDefault();
    cells[nextIdx]?.focus();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Header */}
      <div className="max-w-3xl">
        <EyebrowLabel>Open Trip 2027</EyebrowLabel>
        <h1
          className="mt-2 font-semibold text-[#231917]"
          style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.4rem)' }}
        >
          {dict.openTrips.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#6B5A55] sm:text-lg">
          {dict.openTrips.intro}
        </p>
        <p className="mt-2 text-xs text-[#6B5A55]">{dict.openTrips.scheduleNote}</p>
      </div>

      {/* Open trip vs Tailor-made note */}
      <div className="mt-7 rounded-2xl border border-[#C82F1B]/18 bg-[#FCE8E0]/80 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="font-sans text-sm font-semibold text-[#C82F1B]">
              {dict.openTrips.diffBannerTitle}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#231917]">
              {dict.openTrips.diffBannerBody}
            </p>
          </div>
          <a
            href={toUrl('rancang-trip')}
            onClick={(e) => {
              e.preventDefault();
              navigate('rancang-trip');
            }}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-xl border border-[#C82F1B] px-4 py-2 text-sm font-medium text-[#C82F1B] transition-colors hover:bg-[#C82F1B] hover:text-[#FFF8F0]"
          >
            {dict.common.planMyTrip}
          </a>
        </div>
      </div>

      {/* SIGNATURE MOMENT: AIRPORT DEPARTURE BOARD */}
      <section
        aria-label={lang === 'id' ? 'Papan Keberangkatan Open Trip' : 'Open Trip Departure Board'}
        className="mt-8 overflow-hidden rounded-2xl border border-[#E5B466]/30 bg-[#2B0B08] text-[#FFF8F0] shadow-xl"
        style={{ backgroundImage: GRADIENTS.darkMesh }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5B466]/20 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Plane className="h-4 w-4 text-[#E5B466]" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B466]">
              {lang === 'id' ? 'Papan Keberangkatan · 2027' : 'Departure Board · 2027'}
            </span>
          </div>
          <span className="font-mono tabular-nums text-xs text-[#FCE8E0]/75">
            {filteredTrips.length} {lang === 'id' ? 'JADWAL AKTIF' : 'ACTIVE FLIGHTS'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-[#FFF8F0]/10 text-[11px] uppercase tracking-wider text-[#E5B466]/85">
                <th className="px-5 py-3">{lang === 'id' ? 'Tanggal' : 'Date'}</th>
                <th className="px-4 py-3">{lang === 'id' ? 'Rute' : 'Route'}</th>
                <th className="px-4 py-3">{lang === 'id' ? 'Perjalanan' : 'Trip'}</th>
                <th className="px-4 py-3">{lang === 'id' ? 'Kuota' : 'Seats'}</th>
                <th className="px-5 py-3 text-right">{lang === 'id' ? 'Status' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FFF8F0]/10">
              {filteredTrips.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center font-sans text-sm text-[#FCE8E0]/75">
                    {dict.openTrips.emptyFilter}
                  </td>
                </tr>
              ) : (
                filteredTrips.map((t, idx) => {
                  const status = computeOpenTripStatus(t);
                  const seatsLeft = computeOpenTripSeatsLeft(t);
                  const destCode = AIRPORT_CODES[t.country] || 'INT';
                  const statusText =
                    status === 'few_seats'
                      ? dict.openTrips.seatsLeftText.replace('{count}', String(seatsLeft))
                      : dict.openTrips.statusLabels[status];

                  return (
                    <motion.tr
                      key={`${t.id}-${monthFilter}-${countryFilter}-${statusFilter}`}
                      initial={
                        prefersReduced
                          ? false
                          : { opacity: 0, rotateX: -72, y: -6 }
                      }
                      animate={{ opacity: 1, rotateX: 0, y: 0 }}
                      transition={{
                        duration: 0.42,
                        delay: Math.min(0.45, idx * 0.045),
                        ease: EASE_EDITORIAL,
                      }}
                      onClick={() => navigate(`open-trip/${t.slug}`)}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          navigate(`open-trip/${t.slug}`);
                        }
                      }}
                      style={{ transformPerspective: 800 }}
                      className="cursor-pointer transition-colors hover:bg-[#7C180D]/75 focus-visible:bg-[#7C180D]/75"
                    >
                      <td className="tabular-nums whitespace-nowrap px-5 py-3.5 text-[#FCE8E0]">
                        {formatTripDate(t.startDate, lang)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-[#E5B466]">
                        CGK &gt; {destCode}
                      </td>
                      <td className="px-4 py-3.5 font-sans text-sm font-medium text-[#FFF8F0]">
                        {t.title[lang]}
                      </td>
                      <td className="tabular-nums whitespace-nowrap px-4 py-3.5 text-[#FCE8E0]/80">
                        {t.seatsBooked}/{t.maxPax}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right">
                        <span className="inline-flex items-center gap-2 rounded-md border border-[#FFF8F0]/15 bg-[#7C180D]/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#FFF8F0]">
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: STATUS_DOT_COLORS[status] }}
                          />
                          <span>{statusText}</span>
                        </span>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* View toggle + Filters with sliding animated indicators */}
      <div className="mt-8 space-y-5 rounded-2xl border border-[#C82F1B]/15 bg-[#FFFDFB] p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C82F1B]/12 pb-4">
          <div
            role="tablist"
            aria-label="View mode"
            className="inline-flex rounded-xl border border-[#C82F1B]/15 bg-[#FCE8E0]/70 p-1"
          >
            {(
              [
                { id: 'list', label: dict.openTrips.viewList, Icon: List },
                { id: 'calendar', label: dict.openTrips.viewCalendar, Icon: CalendarIcon },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewMode(id)}
                  className={`relative inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
                    active ? 'text-[#FFF8F0]' : 'text-[#231917]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="openTripViewPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#C82F1B]"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          <p className="tabular-nums text-sm font-semibold text-[#C82F1B]">
            {filteredTrips.length} {lang === 'id' ? 'keberangkatan' : 'departures'}
          </p>
        </div>

        {/* Horizontal month scroller with sliding active indicator */}
        <div>
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C82F1B]">
            {dict.openTrips.filterMonth}
          </span>
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
            {[{ num: 'all', id: dict.openTrips.allMonths, en: dict.openTrips.allMonths }, ...MONTHS_2027].map(
              (m) => {
                const active = monthFilter === m.num;
                return (
                  <button
                    key={m.num}
                    type="button"
                    onClick={() => setMonthFilter(m.num)}
                    className={`relative min-h-[40px] shrink-0 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? 'text-[#FFF8F0]'
                        : 'border border-[#C82F1B]/15 bg-[#FFF8F0] text-[#231917] hover:bg-[#FCE8E0]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="openTripMonthPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#C82F1B]"
                      />
                    )}
                    <span className="relative z-10">{m[lang]}</span>
                  </button>
                );
              }
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C82F1B]">
              {dict.openTrips.filterCountry}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCountryFilter('all')}
                className={`min-h-[38px] rounded-lg px-3 py-1 text-xs font-medium ${
                  countryFilter === 'all'
                    ? 'bg-[#C82F1B] text-[#FFF8F0]'
                    : 'border border-[#C82F1B]/15 bg-[#FFF8F0] text-[#231917] hover:bg-[#FCE8E0]'
                }`}
              >
                {dict.tripsPage.all}
              </button>
              {DESTINATIONS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setCountryFilter(d.id)}
                  className={`min-h-[38px] rounded-lg px-3 py-1 text-xs font-medium ${
                    countryFilter === d.id
                      ? 'bg-[#C82F1B] text-[#FFF8F0]'
                      : 'border border-[#C82F1B]/15 bg-[#FFF8F0] text-[#231917] hover:bg-[#FCE8E0]'
                  }`}
                >
                  {d.name[lang]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C82F1B]">
              {dict.openTrips.filterStatus}
            </span>
            <div className="flex flex-wrap gap-2">
              {(
                ['all', 'open', 'few_seats', 'confirmed', 'full', 'coming_soon'] as const
              ).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`min-h-[38px] rounded-lg px-3 py-1 text-xs font-medium ${
                    statusFilter === st
                      ? 'bg-[#C82F1B] text-[#FFF8F0]'
                      : 'border border-[#C82F1B]/15 bg-[#FFF8F0] text-[#231917] hover:bg-[#FCE8E0]'
                  }`}
                >
                  {st === 'all' ? dict.openTrips.allStatuses : dict.openTrips.statusLabels[st]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active removable chips */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t border-[#C82F1B]/12 pt-3">
            {activeFilters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={f.clear}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#C82F1B]/25 bg-[#FCE8E0] px-3 py-1 text-xs font-semibold text-[#C82F1B]"
              >
                <span>{f.label}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            ))}
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-medium text-[#6B5A55] underline"
            >
              {dict.common.resetFilters}
            </button>
          </div>
        )}
      </div>

      {/* CALENDAR VIEW (12-Month Grid, keyboard navigable) */}
      {viewMode === 'calendar' ? (
        <section className="mt-8" aria-label={dict.openTrips.viewCalendar}>
          <div
            role="grid"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {MONTHS_2027.map((m, idx) => {
              const monthTrips = filteredTrips.filter((t) => t.startDate.slice(5, 7) === m.num);
              const firstTrip = monthTrips[0];
              const country = firstTrip
                ? DESTINATIONS.find((d) => d.id === firstTrip.country)
                : null;
              const status = firstTrip ? computeOpenTripStatus(firstTrip) : null;
              const seatsLeft = firstTrip ? computeOpenTripSeatsLeft(firstTrip) : 0;

              return (
                <div
                  key={m.num}
                  role="gridcell"
                  tabIndex={0}
                  data-calendar-cell="true"
                  onKeyDown={(e) => handleCalendarCellKeyDown(e, idx)}
                  onClick={() => {
                    if (firstTrip) navigate(`open-trip/${firstTrip.slug}`);
                  }}
                  className={`flex min-h-[180px] flex-col justify-between rounded-2xl border p-5 transition-all focus-visible:outline-2 focus-visible:outline-[#C82F1B] ${
                    firstTrip
                      ? 'cursor-pointer border-[#C82F1B]/15 bg-[#FFFDFB] hover:-translate-y-0.5 hover:border-[#C82F1B] hover:shadow-md'
                      : 'border-[#C82F1B]/10 bg-[#FCE8E0]/50 opacity-75'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="tabular-nums text-sm font-semibold text-[#C82F1B]">
                        {m[lang]} 2027
                      </span>
                      {status && <OpenTripStatusBadge status={status} seatsLeft={seatsLeft} />}
                    </div>

                    {firstTrip ? (
                      <>
                        <p className="mt-3 text-xs font-medium text-[#6B5A55]">
                          {country?.name[lang]}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold leading-snug text-[#231917]">
                          {firstTrip.title[lang]}
                        </h3>
                        <p className="tabular-nums mt-1.5 text-xs text-[#6B5A55]">
                          {formatTripDate(firstTrip.startDate, lang)}
                        </p>
                      </>
                    ) : (
                      <p className="mt-4 text-xs text-[#6B5A55]">
                        {lang === 'id' ? 'Tidak ada kecocokan filter' : 'No match for active filter'}
                      </p>
                    )}
                  </div>

                  {firstTrip && (
                    <div className="mt-4 flex items-center justify-between border-t border-dashed border-[#C82F1B]/20 pt-3 text-xs">
                      <span className="tabular-nums font-semibold text-[#C82F1B]">
                        {firstTrip.priceDisplay[lang]}
                      </span>
                      <span className="font-semibold text-[#231917] underline">
                        {dict.common.seeDetails}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        /* LIST VIEW */
        <section className="mt-8">
          {filteredTrips.length === 0 ? (
            <div className="rounded-2xl border border-[#C82F1B]/15 bg-[#FCE8E0]/65 p-8 text-center">
              <p className="mx-auto max-w-lg text-base text-[#231917]">
                {dict.openTrips.emptyFilter}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={clearAll}
                  className="min-h-[44px] rounded-xl border border-[#C82F1B] px-5 py-2 text-sm font-medium text-[#C82F1B]"
                >
                  {dict.common.resetFilters}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('rancang-trip')}
                  className="btn-shine min-h-[44px] rounded-xl bg-[#C82F1B] px-5 py-2 text-sm font-medium text-[#FFF8F0]"
                >
                  {dict.common.planMyTrip}
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredTrips.map((trip) => (
                <OpenTripCard key={trip.id} trip={trip} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Collapsed Past Trips */}
      {pastTrips.length > 0 && (
        <section className="mt-12">
          <button
            type="button"
            aria-expanded={pastExpanded}
            onClick={() => setPastExpanded((v) => !v)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#C82F1B]/15 bg-white px-4 py-2 text-sm font-medium text-[#6B5A55]"
          >
            <span>
              {dict.openTrips.pastTripsToggle} ({pastTrips.length})
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${pastExpanded ? 'rotate-180' : ''}`}
            />
          </button>
          {pastExpanded && (
            <div className="mt-4 grid grid-cols-1 gap-6 opacity-80 md:grid-cols-3">
              {pastTrips.map((t) => (
                <OpenTripCard key={t.id} trip={t} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* NOTIFY ME BOX */}
      <section
        className="mt-16 rounded-2xl p-6 text-[#FFF8F0] shadow-lg sm:p-10"
        style={{ background: GRADIENTS.maroonSection }}
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-[#E5B466]">
              <Bell className="h-5 w-5" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                Open Trip Alert
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold text-[#FFF8F0] sm:text-3xl">
              {dict.openTrips.notifyTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#FCE8E0]/90">
              {dict.openTrips.notifySubtitle}
            </p>
          </div>

          <form onSubmit={handleNotifySubmit} className="space-y-3 lg:col-span-6">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="notify-country" className="mb-1 block text-xs text-[#FCE8E0]">
                  {dict.openTrips.notifyCountryLabel}
                </label>
                <select
                  id="notify-country"
                  value={notifyCountry}
                  onChange={(e) => setNotifyCountry(e.target.value as CountryId)}
                  className="min-h-[46px] w-full rounded-xl bg-[#FFF8F0] px-3.5 text-sm text-[#231917]"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name[lang]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="notify-contact" className="mb-1 block text-xs text-[#FCE8E0]">
                  {dict.openTrips.notifyContactLabel}
                </label>
                <input
                  id="notify-contact"
                  type="text"
                  value={notifyContact}
                  onChange={(e) => setNotifyContact(e.target.value)}
                  placeholder="0812... / email@domain.com"
                  className="min-h-[46px] w-full rounded-xl bg-[#FFF8F0] px-3.5 text-sm text-[#231917]"
                />
              </div>
            </div>

            {notifyError && <p className="text-xs text-[#FDE68A]">{notifyError}</p>}
            {notifySavedCountry && (
              <p className="text-sm font-medium text-[#E5B466]">
                {dict.openTrips.notifySuccess.replace('{country}', notifySavedCountry)}
              </p>
            )}

            <button
              type="submit"
              className="btn-shine min-h-[46px] rounded-xl bg-[#FFF8F0] px-5 py-2.5 text-sm font-semibold text-[#C82F1B] transition-colors hover:bg-[#FCE8E0]"
            >
              {dict.openTrips.notifyButton}
            </button>
          </form>
        </div>
      </section>

      {/* DEDICATED OPEN TRIP FAQ */}
      <section className="mt-16">
        <EyebrowLabel>FAQ</EyebrowLabel>
        <h2 className="mt-2 text-2xl font-semibold text-[#231917] sm:text-3xl">
          {dict.faq.categories.openTrip}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {dict.faq.openTripItems.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-5 sm:p-6"
            >
              <h3 className="font-sans text-base font-semibold text-[#231917]">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5A55]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
