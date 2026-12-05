import React, { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import {
  computeOpenTripSeatsLeft,
  formatTripDateRange,
  getOpenTripBySlug,
} from '../data/openTrips';
import { AIRPORT_CODES } from '../styles/tokens';
import { SPRING_INTERACTIVE, useMotionCapabilities } from '../motion/presets';
import { buildWhatsAppUrl, getOpenTripWhatsAppMessage } from '../utils/whatsapp';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MagneticButton, PassportStampSVG } from '../components/Motifs';

interface JoinDraft {
  adults: number;
  children: number;
  childAges: string;
  roomPref: 'twin' | 'single' | 'triple';
  passportName: string;
  whatsapp: string;
  email: string;
  depCity: string;
  notes: string;
}

export const OpenTripJoinPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, dict, navigate, updateSeo } = useApp();
  const { prefersReduced } = useMotionCapabilities();
  const trip = getOpenTripBySlug(slug);
  const storageKey = `travajoy_open_trip_join_${slug}`;

  const [draft, setDraft] = useState<JoinDraft>(() => {
    const defaultCity = trip?.departureCity[0] || 'Jakarta';
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      adults: 1,
      children: 0,
      childAges: '',
      roomPref: 'twin',
      passportName: '',
      whatsapp: '',
      email: '',
      depCity: defaultCity,
      notes: '',
    };
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(draft));
      } catch {
        // ignore
      }
    }
  }, [draft, storageKey, submitted]);

  useEffect(() => {
    if (!trip) return;
    updateSeo({
      title: `${dict.openTrips.join.title} - ${trip.title[lang]} | TRAVAJOY`,
      description: dict.openTrips.join.subtitle,
    });
  }, [trip, lang, dict.openTrips.join.title, dict.openTrips.join.subtitle, updateSeo]);

  if (!trip) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-3xl font-semibold text-[#111111]">
          {lang === 'id' ? 'Jadwal Open Trip tidak ditemukan' : 'Departure not found'}
        </h1>
        <button
          type="button"
          onClick={() => navigate('open-trip')}
          className="mt-6 rounded-xl bg-[#CC2E18] px-5 py-3 text-sm font-medium text-[#FAFAFA]"
        >
          {dict.home.openTripSeeAll}
        </button>
      </div>
    );
  }

  const dateRange = formatTripDateRange(trip.startDate, trip.endDate, lang);
  const seatsLeft = computeOpenTripSeatsLeft(trip);
  const totalSeats = draft.adults + draft.children;
  const destCode = AIRPORT_CODES[trip.country] || 'INT';

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (draft.passportName.trim().length < 2) {
      nextErrors.passportName =
        lang === 'id'
          ? 'Mohon isi nama lengkap sesuai paspor.'
          : 'Please enter the full name as shown on the passport.';
    }
    if (draft.whatsapp.replace(/\D/g, '').length < 8) {
      nextErrors.whatsapp =
        lang === 'id'
          ? 'Mohon masukkan nomor WhatsApp yang aktif.'
          : 'Please enter a valid WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
      nextErrors.email =
        lang === 'id' ? 'Format email belum valid.' : 'Please enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const roomLabel =
    draft.roomPref === 'twin'
      ? dict.openTrips.join.roomTwin
      : draft.roomPref === 'single'
      ? dict.openTrips.join.roomSingle
      : dict.openTrips.join.roomTriple;

  const waConfirmMessage =
    lang === 'id'
      ? `${getOpenTripWhatsAppMessage(lang, trip.title.id, dateRange)}\n- Nama (paspor): ${draft.passportName}\n- Jumlah kursi: ${draft.adults} dewasa, ${draft.children} anak\n- Kamar: ${roomLabel}\n- Berangkat dari: ${draft.depCity}`
      : `${getOpenTripWhatsAppMessage(lang, trip.title.en, dateRange)}\n- Lead guest: ${draft.passportName}\n- Seats: ${draft.adults} adults, ${draft.children} children\n- Room: ${roomLabel}\n- Departure city: ${draft.depCity}`;

  if (submitted) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="relative overflow-hidden rounded-2xl border border-[#CC2E18]/20 bg-[#FFFFFF] p-6 shadow-md sm:p-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div>
              <div className="flex items-center gap-3 text-[#2E7D5B]">
                <CheckCircle2 className="h-7 w-7 shrink-0" />
                <h1 className="text-2xl font-semibold text-[#111111] sm:text-3xl">
                  {dict.openTrips.join.successTitle}
                </h1>
              </div>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-[#5A5F66]">
                {dict.openTrips.join.successBody}
              </p>
            </div>
            <PassportStampSVG
              topText="TRAVAJOY SEAT"
              centerCode={destCode}
              bottomText="REQUEST LOGGED"
              tone="maroon"
              animated={!prefersReduced}
              className="shrink-0 opacity-85"
            />
          </div>

          <dl className="mt-6 divide-y divide-[#CC2E18]/12 rounded-xl bg-[#F3F4F6]/70 px-5 py-2 text-sm">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#5A5F66]">Trip</dt>
              <dd className="text-right font-semibold text-[#111111]">{trip.title[lang]}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#5A5F66]">{dict.openTrips.detail.dates}</dt>
              <dd className="tabular-nums text-right text-[#111111]">{dateRange}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#5A5F66]">{dict.openTrips.join.passportName}</dt>
              <dd className="text-right text-[#111111]">{draft.passportName}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#5A5F66]">{lang === 'id' ? 'Total kursi' : 'Total seats'}</dt>
              <dd className="tabular-nums text-right font-semibold text-[#111111]">
                {totalSeats} ({draft.adults} {dict.openTrips.join.adults}, {draft.children}{' '}
                {dict.openTrips.join.children})
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#5A5F66]">{dict.openTrips.join.roomPref}</dt>
              <dd className="text-right text-[#111111]">{roomLabel}</dd>
            </div>
          </dl>

          <div className="mt-8">
            <h2 className="text-xl font-semibold text-[#111111]">
              {dict.openTrips.join.nextStepsTitle}
            </h2>
            <ol className="mt-4 space-y-3">
              {dict.openTrips.join.nextSteps.map((step, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-[#CC2E18]/12 bg-[#FAFAFA] p-4"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#CC2E18]">
                    {step.time}
                  </span>
                  <p className="mt-1 text-sm text-[#111111]">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton
              href={buildWhatsAppUrl(waConfirmMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#CC2E18] px-6 py-3 text-base font-medium text-[#FAFAFA] shadow-sm hover:bg-[#1B1E24]"
            >
              {dict.openTrips.join.continueWa}
            </MagneticButton>
            <button
              type="button"
              onClick={() => navigate('open-trip')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#CC2E18] px-5 py-3 text-sm font-medium text-[#CC2E18]"
            >
              {dict.home.openTripSeeAll}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <Breadcrumbs
        items={[
          { label: dict.nav.openTrips, href: 'open-trip' },
          { label: trip.title[lang], href: `open-trip/${trip.slug}` },
          { label: dict.openTrips.join.title },
        ]}
      />

      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold text-[#111111] sm:text-4xl">
          {dict.openTrips.join.title}: {trip.title[lang]}
        </h1>
        <p className="mt-2 text-sm font-semibold text-[#CC2E18]">
          {dateRange} · {trip.priceDisplay[lang]} / {dict.common.perPerson}{' '}
          {seatsLeft > 0 ? `(${dict.openTrips.seatsLeftText.replace('{count}', String(seatsLeft))})` : ''}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#5A5F66]">{dict.openTrips.join.subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-8">
        {/* Section 1: Seats & room */}
        <section className="rounded-2xl border border-[#CC2E18]/14 bg-[#FFFFFF] p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[#111111]">{dict.openTrips.join.sec1Title}</h2>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <span className="mb-2 block text-sm font-medium text-[#111111]">
                {dict.openTrips.join.adults}
              </span>
              <div className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#CC2E18]/15 bg-[#FAFAFA] px-3">
                <button
                  type="button"
                  onClick={() => setDraft((d) => ({ ...d, adults: Math.max(1, d.adults - 1) }))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[#F3F4F6]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="tabular-nums text-base font-semibold">{draft.adults}</span>
                <button
                  type="button"
                  onClick={() => setDraft((d) => ({ ...d, adults: Math.min(12, d.adults + 1) }))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[#F3F4F6]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div>
              <span className="mb-2 block text-sm font-medium text-[#111111]">
                {dict.openTrips.join.children}
              </span>
              <div className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#CC2E18]/15 bg-[#FAFAFA] px-3">
                <button
                  type="button"
                  onClick={() => setDraft((d) => ({ ...d, children: Math.max(0, d.children - 1) }))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[#F3F4F6]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="tabular-nums text-base font-semibold">{draft.children}</span>
                <button
                  type="button"
                  onClick={() => setDraft((d) => ({ ...d, children: Math.min(8, d.children + 1) }))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[#F3F4F6]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {draft.children > 0 && (
            <div className="mt-4">
              <label htmlFor="join-child-ages" className="mb-1.5 block text-sm font-medium text-[#111111]">
                {dict.openTrips.join.childAges}
              </label>
              <input
                id="join-child-ages"
                type="text"
                value={draft.childAges}
                onChange={(e) => setDraft((d) => ({ ...d, childAges: e.target.value }))}
                className="min-h-[46px] w-full rounded-xl border border-[#CC2E18]/15 bg-white px-4 text-sm"
              />
            </div>
          )}

          <div className="mt-6">
            <span className="mb-2.5 block text-sm font-medium text-[#111111]">
              {dict.openTrips.join.roomPref}
            </span>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(
                [
                  { id: 'twin', label: dict.openTrips.join.roomTwin },
                  { id: 'single', label: dict.openTrips.join.roomSingle },
                  { id: 'triple', label: dict.openTrips.join.roomTriple },
                ] as const
              ).map((opt) => (
                <motion.button
                  key={opt.id}
                  type="button"
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={SPRING_INTERACTIVE}
                  onClick={() => setDraft((d) => ({ ...d, roomPref: opt.id }))}
                  className={`min-h-[54px] rounded-xl border p-3.5 text-left text-sm font-medium transition-colors ${
                    draft.roomPref === opt.id
                      ? 'border-[#CC2E18] bg-[#F3F4F6] text-[#CC2E18]'
                      : 'border-[#CC2E18]/15 bg-[#FAFAFA] text-[#111111]'
                  }`}
                >
                  {opt.label}
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Lead guest details */}
        <section className="rounded-2xl border border-[#CC2E18]/14 bg-[#FFFFFF] p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[#111111]">{dict.openTrips.join.sec2Title}</h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="join-name" className="mb-1.5 block text-sm font-medium text-[#111111]">
                {dict.openTrips.join.passportName} *
              </label>
              <input
                id="join-name"
                type="text"
                required
                value={draft.passportName}
                onChange={(e) => setDraft((d) => ({ ...d, passportName: e.target.value }))}
                className="min-h-[48px] w-full rounded-xl border border-[#CC2E18]/15 bg-white px-4 text-sm"
              />
              {errors.passportName && (
                <p className="mt-1 text-xs text-[#CC2E18]">{errors.passportName}</p>
              )}
            </div>

            <div>
              <label htmlFor="join-wa" className="mb-1.5 block text-sm font-medium text-[#111111]">
                {dict.openTrips.join.whatsapp} *
              </label>
              <input
                id="join-wa"
                type="tel"
                required
                placeholder="+62 812..."
                value={draft.whatsapp}
                onChange={(e) => setDraft((d) => ({ ...d, whatsapp: e.target.value }))}
                className="min-h-[48px] w-full rounded-xl border border-[#CC2E18]/15 bg-white px-4 text-sm"
              />
              {errors.whatsapp && <p className="mt-1 text-xs text-[#CC2E18]">{errors.whatsapp}</p>}
            </div>

            <div>
              <label htmlFor="join-email" className="mb-1.5 block text-sm font-medium text-[#111111]">
                {dict.openTrips.join.email} *
              </label>
              <input
                id="join-email"
                type="email"
                required
                value={draft.email}
                onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
                className="min-h-[48px] w-full rounded-xl border border-[#CC2E18]/15 bg-white px-4 text-sm"
              />
              {errors.email && <p className="mt-1 text-xs text-[#CC2E18]">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="join-city" className="mb-1.5 block text-sm font-medium text-[#111111]">
                {dict.openTrips.join.depCity}
              </label>
              <select
                id="join-city"
                value={draft.depCity}
                onChange={(e) => setDraft((d) => ({ ...d, depCity: e.target.value }))}
                className="min-h-[48px] w-full rounded-xl border border-[#CC2E18]/15 bg-white px-4 text-sm"
              >
                {trip.departureCity.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Section 3: Notes */}
        <section className="rounded-2xl border border-[#CC2E18]/14 bg-[#FFFFFF] p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[#111111]">{dict.openTrips.join.sec3Title}</h2>
          <label htmlFor="join-notes" className="mt-3 block text-sm text-[#5A5F66]">
            {dict.openTrips.join.notes}
          </label>
          <textarea
            id="join-notes"
            rows={3}
            value={draft.notes}
            onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value }))}
            className="mt-2 w-full rounded-xl border border-[#CC2E18]/15 bg-white p-3.5 text-sm"
          />
        </section>

        {/* Section 4: Review & Submit */}
        <section className="rounded-2xl border border-[#CC2E18]/20 bg-[#F3F4F6]/80 p-6">
          <h2 className="text-xl font-semibold text-[#111111]">{dict.openTrips.join.sec4Title}</h2>
          <p className="mt-2 text-sm text-[#5A5F66]">{dict.openTrips.join.reviewNotice}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#111111]">
            <span>
              <strong>{trip.title[lang]}</strong> ({dateRange})
            </span>
            <span className="tabular-nums">
              {totalSeats} {dict.common.people}
            </span>
            <span>{roomLabel}</span>
            <span>{draft.depCity}</span>
          </div>
          <p className="mt-3 text-xs text-[#5A5F66]">{dict.openTrips.join.autosaved}</p>
          <MagneticButton
            type="submit"
            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#CC2E18] px-6 py-3 text-base font-medium text-[#FAFAFA] shadow-sm hover:bg-[#1B1E24]"
          >
            {dict.openTrips.join.submitBtn}
          </MagneticButton>
        </section>
      </form>
    </div>
  );
};
