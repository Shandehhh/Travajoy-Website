import React, { useState } from 'react';
import { CalendarPlus, Check, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { OpenTripDeparture } from '../types/travel';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import { getPackageBySlug } from '../data/packages';
import {
  computeOpenTripSeatsLeft,
  computeOpenTripStatus,
  formatTripDateRange,
} from '../data/openTrips';
import { AIRPORT_CODES } from '../styles/tokens';
import { SPRING_INTERACTIVE, useMotionCapabilities } from '../motion/presets';
import { downloadOpenTripIcs } from '../utils/ics';
import { OpenTripStatusBadge } from './OpenTripStatusBadge';
import { ImageWithFallback } from './ImageWithFallback';
import { DecorativeBarcode, RouteCodePill } from './Motifs';

export const OpenTripCard: React.FC<{ trip: OpenTripDeparture }> = ({ trip }) => {
  const { lang, dict, navigate, toUrl } = useApp();
  const { prefersReduced, isTouch } = useMotionCapabilities();
  const [copied, setCopied] = useState(false);

  const country = DESTINATIONS.find((d) => d.id === trip.country);
  const pkg = getPackageBySlug(trip.packageSlug);
  const seatsLeft = computeOpenTripSeatsLeft(trip);
  const status = computeOpenTripStatus(trip);
  const progressPct = Math.min(100, Math.round((trip.seatsBooked / trip.maxPax) * 100));
  const destCode = AIRPORT_CODES[trip.country] || 'INT';

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${toUrl(`open-trip/${trip.slug}`)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.article
      data-cursor="view"
      whileHover={prefersReduced || isTouch ? undefined : { y: -4, rotate: 0.25 }}
      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
      transition={SPRING_INTERACTIVE}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] shadow-[0_8px_24px_-6px_rgba(43,11,8,0.08)] transition-shadow duration-300 hover:border-[#C82F1B]/30 hover:shadow-[0_18px_38px_-10px_rgba(43,11,8,0.16)]"
    >
      <a
        href={toUrl(`open-trip/${trip.slug}`)}
        onClick={(e) => {
          e.preventDefault();
          navigate(`open-trip/${trip.slug}`);
        }}
        className="relative block overflow-hidden"
      >
        <ImageWithFallback
          src={pkg?.images[0]?.src || country?.heroImage || ''}
          alt={trip.title[lang]}
          aspectClass="aspect-[16/10]"
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B0B08]/70 via-[#2B0B08]/10 to-transparent"
        />
        <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[#FFF8F0]">
          <span className="font-mono text-[11px] font-semibold tracking-widest text-[#E5B466]">
            CGK &gt; {destCode}
          </span>
          <span className="tabular-nums text-[11px] font-medium text-[#FFF8F0]/90">
            {trip.dateWindowLabel[lang]}
          </span>
        </div>
      </a>

      <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#6B5A55]">
              <strong className="font-semibold text-[#C82F1B]">{country?.name[lang]}</strong> ·{' '}
              {pkg?.durationLabel[lang] || ''}
            </span>
            <OpenTripStatusBadge status={status} seatsLeft={seatsLeft} />
          </div>

          <h3 className="mt-2.5 text-xl font-semibold leading-snug text-[#231917]">
            <a
              href={toUrl(`open-trip/${trip.slug}`)}
              onClick={(e) => {
                e.preventDefault();
                navigate(`open-trip/${trip.slug}`);
              }}
              className="transition-colors group-hover:text-[#C82F1B]"
            >
              {trip.title[lang]}
            </a>
          </h3>

          <dl className="mt-3 space-y-1.5 text-sm text-[#6B5A55]">
            <div className="flex justify-between gap-2">
              <dt>{trip.dateWindowLabel[lang]}</dt>
              <dd className="tabular-nums text-right font-medium text-[#231917]">
                {formatTripDateRange(trip.startDate, trip.endDate, lang)}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>{dict.openTrips.departureCities}</dt>
              <dd className="text-right text-[#231917]">{trip.departureCity.join(' / ')}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>{dict.openTrips.tourLeader}</dt>
              <dd className="text-right text-[#231917]">{trip.tourLeader.name}</dd>
            </div>
          </dl>

          {/* Honest progress bar driven directly by data */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-[#6B5A55]">
              <span className="tabular-nums">
                {status === 'coming_soon'
                  ? dict.openTrips.minToGo.replace('{min}', String(trip.minPax))
                  : dict.openTrips.seatsBookedOf
                      .replace('{booked}', String(trip.seatsBooked))
                      .replace('{max}', String(trip.maxPax))}
              </span>
              {status !== 'coming_soon' && (
                <span className="tabular-nums font-semibold text-[#231917]">
                  {seatsLeft > 0
                    ? dict.openTrips.seatsLeftText.replace('{count}', String(seatsLeft))
                    : dict.openTrips.statusLabels.full}
                </span>
              )}
            </div>
            <div
              className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#FCE8E0]"
              role="progressbar"
              aria-valuenow={trip.seatsBooked}
              aria-valuemin={0}
              aria-valuemax={trip.maxPax}
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  status === 'full'
                    ? 'bg-[#6B5A55]'
                    : status === 'few_seats'
                    ? 'bg-[#B7791F]'
                    : status === 'confirmed'
                    ? 'bg-[#2E7D5B]'
                    : 'bg-[#C82F1B]'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Perforated ticket stub */}
        <div className="relative mt-5 pt-5">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 border-t border-dashed border-[#C82F1B]/25"
          />
          <span
            aria-hidden="true"
            className="absolute -left-7 -top-2.5 h-5 w-5 rounded-full border border-[#C82F1B]/20 bg-[#FCE8E0]"
          />
          <span
            aria-hidden="true"
            className="absolute -right-7 -top-2.5 h-5 w-5 rounded-full border border-[#C82F1B]/20 bg-[#FCE8E0]"
          />

          <div className="flex items-baseline justify-between gap-2">
            <div>
              <RouteCodePill to={destCode} />
              <span className="mt-0.5 block text-[11px] text-[#6B5A55]">
                {dict.common.fromPrice} ({dict.openTrips.twinShareLabel})
              </span>
              <p className="tabular-nums text-lg font-semibold text-[#C82F1B]">
                {trip.priceDisplay[lang]}{' '}
                <span className="text-xs font-normal text-[#6B5A55]">
                  / {dict.common.perPerson}
                </span>
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <DecorativeBarcode className="text-[#231917]" />
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => downloadOpenTripIcs(trip, lang)}
                  title={dict.openTrips.addToCalendar}
                  aria-label={dict.openTrips.addToCalendar}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C82F1B]/20 text-[#6B5A55] transition-colors hover:bg-[#FCE8E0] hover:text-[#C82F1B]"
                >
                  <CalendarPlus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  title={copied ? dict.openTrips.copiedLink : dict.openTrips.shareTrip}
                  aria-label={dict.openTrips.shareTrip}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C82F1B]/20 text-[#6B5A55] transition-colors hover:bg-[#FCE8E0] hover:text-[#C82F1B]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#2E7D5B]" />
                  ) : (
                    <Share2 className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={toUrl(`open-trip/${trip.slug}`)}
              onClick={(e) => {
                e.preventDefault();
                navigate(`open-trip/${trip.slug}`);
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#C82F1B]/25 px-3 py-2 text-sm font-medium text-[#C82F1B] transition-colors hover:bg-[#FCE8E0]"
            >
              {dict.common.seeDetails}
            </a>
            <a
              href={toUrl(`open-trip/${trip.slug}/daftar`)}
              onClick={(e) => {
                e.preventDefault();
                navigate(`open-trip/${trip.slug}/daftar`);
              }}
              className="btn-shine inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#C82F1B] px-3 py-2 text-sm font-medium text-[#FFF8F0] transition-colors hover:bg-[#7C180D]"
            >
              {status === 'full' ? dict.openTrips.joinWaitlist : dict.openTrips.joinThisTrip}
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
