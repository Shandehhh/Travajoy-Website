import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CalendarPlus,
  Check,
  ChevronDown,
  Info,
  Share2,
  X,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import {
  computeOpenTripSeatsLeft,
  computeOpenTripStatus,
  formatTripDate,
  formatTripDateRange,
  getOpenTripBySlug,
} from '../data/openTrips';
import { getPackageBySlug } from '../data/packages';
import { getDestinationBySlug } from '../data/destinations';
import { AIRPORT_CODES } from '../styles/tokens';
import { useMotionCapabilities } from '../motion/presets';
import { downloadOpenTripIcs } from '../utils/ics';
import { buildWhatsAppUrl, getOpenTripWhatsAppMessage } from '../utils/whatsapp';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { OpenTripStatusBadge } from '../components/OpenTripStatusBadge';
import { HowYouPayCard } from '../components/PaymentInfo';
import { MagneticButton, RouteCodePill } from '../components/Motifs';

export const OpenTripDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, dict, navigate, toUrl, updateSeo } = useApp();
  const { prefersReduced } = useMotionCapabilities();
  const trip = getOpenTripBySlug(slug);
  const pkg = trip ? getPackageBySlug(trip.packageSlug) : undefined;
  const country = trip ? getDestinationBySlug(trip.country) : undefined;

  const [openDays, setOpenDays] = useState<number[]>([1]);
  const [copied, setCopied] = useState(false);

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 70%'],
  });
  const timelineLineScale = useTransform(timelineProgress, [0, 1], [0, 1]);

  useEffect(() => {
    if (!trip) return;
    updateSeo({
      title: `${trip.title[lang]} (${trip.dateWindowLabel[lang]}) | Open Trip TRAVAJOY`,
      description: trip.notes[lang].slice(0, 155),
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'TouristTrip',
        name: `Open Trip: ${trip.title[lang]}`,
        description: trip.notes[lang],
        offers: {
          '@type': 'Offer',
          price: trip.pricePerPax,
          priceCurrency: 'IDR',
        },
      },
    });
  }, [trip, lang, updateSeo]);

  if (!trip || !country) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-3xl font-semibold text-[#111111]">
          {lang === 'id' ? 'Jadwal Open Trip tidak ditemukan' : 'Open Trip departure not found'}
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

  const seatsLeft = computeOpenTripSeatsLeft(trip);
  const status = computeOpenTripStatus(trip);
  const dateRange = formatTripDateRange(trip.startDate, trip.endDate, lang);
  const progressPct = Math.min(100, Math.round((trip.seatsBooked / trip.maxPax) * 100));
  const destCode = AIRPORT_CODES[trip.country] || 'INT';

  const itinerary = pkg?.itinerary || [];
  const allDayNums = itinerary.map((d) => d.day);
  const allExpanded = openDays.length === allDayNums.length && allDayNums.length > 0;

  const toggleDay = (day: number) => {
    setOpenDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const waLink = buildWhatsAppUrl(
    getOpenTripWhatsAppMessage(
      lang,
      trip.title[lang],
      dateRange,
      seatsLeft > 0 ? dict.openTrips.seatsLeftText.replace('{count}', String(seatsLeft)) : undefined
    )
  );

  return (
    <div className="pb-24 lg:pb-16">
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:pt-12">
        <Breadcrumbs
          items={[
            { label: dict.nav.openTrips, href: 'open-trip' },
            { label: trip.title[lang] },
          ]}
        />

        <div className="flex flex-wrap items-center gap-3">
          <RouteCodePill to={destCode} />
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#CC2E18]">
            {country.name[lang]} · {pkg?.durationLabel[lang]}
          </span>
          <OpenTripStatusBadge status={status} seatsLeft={seatsLeft} />
        </div>

        <h1
          className="mt-2.5 max-w-3xl font-semibold text-[#111111]"
          style={{ fontSize: 'clamp(2.1rem, 4vw, 3.4rem)' }}
        >
          {trip.title[lang]}
        </h1>
        <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[#5A5F66]">
          {trip.notes[lang]}
        </p>

        {/* Top Grid: Image + Departure Info Card */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#CC2E18]/14 shadow-md">
              <ImageWithFallback
                src={pkg?.images[0]?.src || country.heroImage}
                alt={trip.title[lang]}
                aspectClass="aspect-[16/10]"
                priority
              />
            </div>

            {trip.licenseRequirement || pkg?.requirements ? (
              <div className="rounded-2xl border border-[#B7791F]/35 bg-[#FDF5E6] p-5">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B7791F]" />
                  <div>
                    <h2 className="font-sans text-sm font-semibold text-[#925E12]">
                      {dict.openTrips.detail.driverReqTitle}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-[#111111]">
                      {trip.licenseRequirement?.[lang] || pkg?.requirements?.[lang].join(' ')}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Tour Leader Card */}
            <div className="rounded-2xl border border-[#CC2E18]/14 bg-[#FFFFFF] p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-[#111111]">
                {dict.openTrips.detail.leaderTitle}
              </h2>
              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-t-full rounded-b-xl border border-[#CC2E18]/15 bg-[#F3F4F6]">
                  <img
                    src={trip.tourLeader.image}
                    alt={trip.tourLeader.name}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="font-sans text-base font-semibold text-[#111111]">
                    {trip.tourLeader.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#CC2E18]">
                    {trip.tourLeader.role[lang]} · {trip.tourLeader.languages}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5F66]">
                    {trip.tourLeader.bio[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Departure Info Card */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[#CC2E18]/18 bg-[#F3F4F6]/80 p-6 shadow-sm sm:p-7">
              <h2 className="text-xl font-semibold text-[#111111]">
                {dict.openTrips.detail.departureInfoTitle}
              </h2>

              <div className="mt-4 rounded-xl border border-[#CC2E18]/10 bg-[#FAFAFA] p-4">
                <div className="flex items-center justify-between text-xs font-medium text-[#111111]">
                  <span className="tabular-nums">
                    {dict.openTrips.seatsBookedOf
                      .replace('{booked}', String(trip.seatsBooked))
                      .replace('{max}', String(trip.maxPax))}
                  </span>
                  <span className="tabular-nums font-semibold text-[#CC2E18]">
                    {status === 'coming_soon'
                      ? dict.openTrips.statusLabels.coming_soon
                      : seatsLeft > 0
                      ? dict.openTrips.seatsLeftText.replace('{count}', String(seatsLeft))
                      : dict.openTrips.statusLabels.full}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
                  <div
                    className="h-full rounded-full bg-[#CC2E18]"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="mt-1.5 text-xs text-[#5A5F66]">
                  {dict.openTrips.minToGo.replace('{min}', String(trip.minPax))}
                </p>
              </div>

              <dl className="mt-4 divide-y divide-[#CC2E18]/12 text-sm">
                <div className="py-3">
                  <dt className="text-xs text-[#5A5F66]">{dict.openTrips.detail.dates}</dt>
                  <dd className="tabular-nums mt-0.5 font-semibold text-[#111111]">{dateRange}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#5A5F66]">{dict.openTrips.detail.cities}</dt>
                  <dd className="mt-0.5 font-medium text-[#111111]">
                    {trip.departureCity.join(' / ')}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#5A5F66]">{dict.openTrips.detail.meetingPoint}</dt>
                  <dd className="mt-0.5 text-[#111111]">{trip.meetingPoint[lang]}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#5A5F66]">{dict.openTrips.detail.groupSize}</dt>
                  <dd className="tabular-nums mt-0.5 font-medium text-[#111111]">
                    Min {trip.minPax} / Max {trip.maxPax} {dict.common.people}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#5A5F66]">{dict.openTrips.detail.flights}</dt>
                  <dd className="mt-0.5 font-medium text-[#111111]">
                    {trip.flightsIncluded
                      ? dict.openTrips.detail.flightsYes
                      : dict.openTrips.detail.flightsNo}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#5A5F66]">{dict.openTrips.detail.priceTwin}</dt>
                  <dd className="tabular-nums mt-0.5 text-2xl font-semibold text-[#CC2E18]">
                    {trip.priceDisplay[lang]}
                  </dd>
                  {trip.earlyBirdDisplay && trip.earlyBirdDeadline && (
                    <p className="mt-1 text-xs font-semibold text-[#2E7D5B]">
                      {dict.openTrips.detail.earlyBird}: {trip.earlyBirdDisplay[lang]} (
                      {dict.openTrips.detail.earlyBirdUntil}{' '}
                      {formatTripDate(trip.earlyBirdDeadline, lang)})
                    </p>
                  )}
                  <p className="mt-1 text-xs text-[#5A5F66]">
                    {dict.openTrips.detail.singleSupplement}: {trip.singleSupplementDisplay[lang]}
                  </p>
                </div>
              </dl>

              <div className="mt-4 space-y-2.5">
                <MagneticButton
                  href={toUrl(`open-trip/${trip.slug}/daftar`)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`open-trip/${trip.slug}/daftar`);
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#CC2E18] px-5 py-3 text-base font-medium text-[#FAFAFA] shadow-sm hover:bg-[#1B1E24]"
                >
                  {status === 'full' ? dict.openTrips.joinWaitlist : dict.openTrips.joinThisTrip}
                </MagneticButton>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] w-full items-center justify-center rounded-xl border border-[#CC2E18] px-5 py-2.5 text-sm font-medium text-[#CC2E18] hover:bg-[#CC2E18] hover:text-[#FAFAFA]"
                >
                  {dict.common.chatWithUs}
                </a>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => downloadOpenTripIcs(trip, lang)}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#CC2E18]/15 bg-white px-3 text-xs font-medium text-[#111111]"
                  >
                    <CalendarPlus className="h-3.5 w-3.5 text-[#CC2E18]" />
                    <span>{dict.openTrips.addToCalendar}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#CC2E18]/15 bg-white px-3 text-xs font-medium text-[#111111]"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#2E7D5B]" />
                    ) : (
                      <Share2 className="h-3.5 w-3.5 text-[#CC2E18]" />
                    )}
                    <span>{copied ? dict.openTrips.copiedLink : dict.openTrips.shareTrip}</span>
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Payment & Minimum Quota Policy */}
        <section className="mt-12 rounded-2xl border border-[#CC2E18]/14 bg-[#FFFFFF] p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-semibold text-[#111111]">
            {dict.openTrips.detail.paymentTitle}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#CC2E18]">
                {dict.openTrips.detail.deposit}
              </span>
              <p className="tabular-nums mt-1 text-base font-semibold text-[#111111]">
                {trip.depositAmount[lang]}
              </p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#CC2E18]">
                {dict.openTrips.detail.finalPayment}
              </span>
              <p className="tabular-nums mt-1 text-base font-semibold text-[#111111]">
                {dict.openTrips.detail.daysBefore.replace('{days}', String(trip.paymentDeadlineDays))}
              </p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#CC2E18]">
                {dict.openTrips.detail.visaDeadline}
              </span>
              <p className="tabular-nums mt-1 text-base font-semibold text-[#111111]">
                {dict.openTrips.detail.daysBefore.replace('{days}', String(trip.visaDeadlineDays))}
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#F3F4F6]/75 p-4 text-sm leading-relaxed text-[#111111]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#CC2E18]" aria-hidden="true" />
            <p>
              {dict.openTrips.detail.minQuotaPolicy
                .replace('{days}', String(trip.paymentDeadlineDays))
                .replace('{min}', String(trip.minPax))}
            </p>
          </div>

          {/* Open Trip Shorter Booking Flow (consistent with per-trip data fields) */}
          <div className="mt-8 border-t border-[#CC2E18]/12 pt-6">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#CC2E18]">
              {lang === 'id' ? 'Alur Open Trip Grup Kecil' : 'How Joining This Open Trip Works'}
            </h3>
            <ol className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-7">
              {(lang === 'id'
                ? [
                    '1. Daftar kursi',
                    '2. Konfirmasi kuota',
                    `3. DP (${trip.depositAmount.id})`,
                    `4. Dokumen & visa (H-${trip.visaDeadlineDays})`,
                    `5. Pelunasan (H-${trip.paymentDeadlineDays})`,
                    '6. Briefing grup Zoom',
                    '7. Berangkat',
                  ]
                : [
                    '1. Join request',
                    '2. Seat confirmation',
                    `3. DP (${trip.depositAmount.en})`,
                    `4. Docs & visa (${trip.visaDeadlineDays}d out)`,
                    `5. Final payment (${trip.paymentDeadlineDays}d out)`,
                    '6. Group briefing on Zoom',
                    '7. Depart',
                  ]
              ).map((stepLabel) => (
                <li
                  key={stepLabel}
                  className="rounded-xl border border-[#CC2E18]/12 bg-[#FAFAFA] px-3 py-2.5 text-xs font-medium text-[#111111]"
                >
                  {stepLabel}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* How you pay & Credit Card Info */}
        <HowYouPayCard
          variant="openTrip"
          paymentDeadlineDays={trip.paymentDeadlineDays}
          depositAmount={trip.depositAmount[lang]}
        />

        {/* Scroll-Drawn Itinerary Timeline */}
        {itinerary.length > 0 && (
          <section className="mt-14">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-[#111111] sm:text-3xl">
                {dict.packageDetail.itineraryTitle}
              </h2>
              <button
                type="button"
                onClick={() => setOpenDays(allExpanded ? [1] : allDayNums)}
                className="min-h-[40px] rounded-xl border border-[#CC2E18]/20 bg-white px-4 py-1.5 text-sm font-medium text-[#CC2E18]"
              >
                {allExpanded ? dict.common.collapseAll : dict.common.expandAll}
              </button>
            </div>

            <div ref={timelineRef} className="relative mt-8 space-y-3 pl-8 sm:pl-10">
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-3 top-4 w-px border-l-2 border-dashed border-[#CC2E18]/25 sm:left-4"
              />
              <motion.div
                aria-hidden="true"
                style={{
                  scaleY: prefersReduced ? 1 : timelineLineScale,
                  transformOrigin: 'top',
                }}
                className="absolute bottom-4 left-[11px] top-4 w-[2.5px] bg-[#CC2E18] sm:left-[15px]"
              />

              {itinerary.map((item) => {
                const isOpen = openDays.includes(item.day);
                return (
                  <div
                    key={item.day}
                    className={`relative rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-[#CC2E18]/35 bg-[#FFFFFF] shadow-sm'
                        : 'border-[#CC2E18]/12 bg-white/80'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[27px] top-6 h-3.5 w-3.5 rounded-full border-2 sm:-left-[31px] ${
                        isOpen
                          ? 'border-[#FF8A75] bg-[#CC2E18]'
                          : 'border-[#CC2E18] bg-[#FAFAFA]'
                      }`}
                    />
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleDay(item.day)}
                      className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <div>
                        <span className="tabular-nums text-xs font-semibold uppercase tracking-wider text-[#CC2E18]">
                          {dict.common.day} {item.day}
                        </span>
                        <h3 className="mt-0.5 font-sans text-base font-semibold text-[#111111]">
                          {item.title[lang]}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#5A5F66] transition-transform ${
                          isOpen ? 'rotate-180 text-[#CC2E18]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#CC2E18]/10 px-5 py-4 text-sm leading-relaxed text-[#5A5F66]">
                        {item.description[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Inclusions / Exclusions */}
        {pkg && (
          <section className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#CC2E18]/14 bg-[#FFFFFF] p-6">
              <h2 className="text-xl font-semibold text-[#111111]">{dict.common.included}</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#111111]">
                <li>
                  <Check className="mr-2 inline h-4 w-4 text-[#2E7D5B]" />
                  {lang === 'id'
                    ? `Tour leader Travajoy (${trip.tourLeader.name}) mendampingi grup`
                    : `Travajoy tour leader (${trip.tourLeader.name}) throughout`}
                </li>
                {trip.flightsIncluded && (
                  <li>
                    <Check className="mr-2 inline h-4 w-4 text-[#2E7D5B]" />
                    {dict.openTrips.detail.flightsYes}
                  </li>
                )}
                {pkg.included[lang].map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D5B]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#CC2E18]/14 bg-[#F3F4F6]/65 p-6">
              <h2 className="text-xl font-semibold text-[#111111]">{dict.common.excluded}</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5A5F66]">
                {pkg.excluded[lang].map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-[#B7791F]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Join Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#CC2E18]/15 bg-[#FAFAFA]/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="tabular-nums block truncate text-sm font-semibold text-[#CC2E18]">
              {trip.priceDisplay[lang]}
            </span>
            <span className="tabular-nums block text-xs text-[#5A5F66]">
              {status === 'coming_soon'
                ? dict.openTrips.statusLabels.coming_soon
                : seatsLeft > 0
                ? dict.openTrips.seatsLeftText.replace('{count}', String(seatsLeft))
                : dict.openTrips.statusLabels.full}
            </span>
          </div>
          <a
            href={toUrl(`open-trip/${trip.slug}/daftar`)}
            onClick={(e) => {
              e.preventDefault();
              navigate(`open-trip/${trip.slug}/daftar`);
            }}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-[#CC2E18] px-4 py-2 text-sm font-medium text-[#FAFAFA] shadow-sm"
          >
            {status === 'full' ? dict.openTrips.joinWaitlist : dict.openTrips.detail.stickyJoin}
          </a>
        </div>
      </div>
    </div>
  );
};
