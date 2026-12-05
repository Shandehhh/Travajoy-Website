import React, { useState } from 'react';
import { ArrowUpRight, CalendarPlus, Check, Share2 } from 'lucide-react';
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
      whileHover={prefersReduced || isTouch ? undefined : { y: -4 }}
      whileTap={prefersReduced ? undefined : { scale: 0.99 }}
      transition={SPRING_INTERACTIVE}
      className="group flex flex-col justify-between rounded-2xl border border-[#111111]/10 bg-[#FFFFFF] p-4 shadow-[0_6px_22px_-8px_rgba(17,18,20,0.07)] transition-all duration-300 hover:border-[#CC2E18]/35 hover:shadow-[0_18px_38px_-12px_rgba(17,18,20,0.15)] sm:p-5"
    >
      <div>
        {/* Clean architectural top header */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="min-w-0">
            <h3 className="line-clamp-1 font-editorial text-lg font-semibold leading-snug text-[#111111] transition-colors group-hover:text-[#CC2E18]">
              <a
                href={toUrl(`open-trip/${trip.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`open-trip/${trip.slug}`);
                }}
              >
                {trip.title[lang]}
              </a>
            </h3>
            <p className="mt-0.5 truncate text-xs font-medium text-[#5A5F66]">
              {country?.name[lang]} · {pkg?.durationLabel[lang] || ''}
            </p>
          </div>
          <div className="shrink-0">
            <OpenTripStatusBadge status={status} seatsLeft={seatsLeft} />
          </div>
        </div>

        {/* Photo window with in-photo price & schedule dark bar */}
        <a
          href={toUrl(`open-trip/${trip.slug}`)}
          onClick={(e) => {
            e.preventDefault();
            navigate(`open-trip/${trip.slug}`);
          }}
          className="relative mt-3.5 block overflow-hidden rounded-xl"
        >
          <ImageWithFallback
            src={pkg?.images[0]?.src || country?.heroImage || ''}
            alt={trip.title[lang]}
            aspectClass="aspect-[16/10]"
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/20 to-transparent"
          />

          <div className="pointer-events-none absolute right-2.5 top-2.5 rounded-md bg-[#111111]/70 px-2 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#FF8A75] backdrop-blur-sm">
            CGK → {destCode}
          </div>

          <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2 rounded-lg bg-[#111111]/75 px-3 py-1.5 text-[11px] text-[#FAFAFA] backdrop-blur-md">
            <span className="tabular-nums font-semibold text-[#FFFFFF]">
              {trip.priceDisplay[lang]}
            </span>
            <span className="text-[#FAFAFA]/50" aria-hidden="true">
              |
            </span>
            <span className="tabular-nums truncate font-medium text-[#FAFAFA]/90">
              {formatTripDateRange(trip.startDate, trip.endDate, lang)}
            </span>
          </div>
        </a>

        {/* Honest seat quota meter */}
        <div className="mt-3.5">
          <div className="flex items-center justify-between text-[11px] text-[#5A5F66]">
            <span className="tabular-nums">
              {status === 'coming_soon'
                ? dict.openTrips.minToGo.replace('{min}', String(trip.minPax))
                : dict.openTrips.seatsBookedOf
                    .replace('{booked}', String(trip.seatsBooked))
                    .replace('{max}', String(trip.maxPax))}
            </span>
            {status !== 'coming_soon' && (
              <span className="tabular-nums font-semibold text-[#111111]">
                {seatsLeft > 0
                  ? dict.openTrips.seatsLeftText.replace('{count}', String(seatsLeft))
                  : dict.openTrips.statusLabels.full}
              </span>
            )}
          </div>
          <div
            className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F3F4F6]"
            role="progressbar"
            aria-valuenow={trip.seatsBooked}
            aria-valuemin={0}
            aria-valuemax={trip.maxPax}
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                status === 'full'
                  ? 'bg-[#5A5F66]'
                  : status === 'few_seats'
                  ? 'bg-[#B7791F]'
                  : status === 'confirmed'
                  ? 'bg-[#2E7D5B]'
                  : 'bg-[#CC2E18]'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom specs & actions */}
      <div className="mt-4 border-t border-[#111111]/8 pt-3.5">
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="min-w-0">
            <span className="block text-[#5A5F66]">{dict.openTrips.departureCities}</span>
            <span className="block truncate font-semibold text-[#111111]">
              {trip.departureCity.join(' / ')}
            </span>
          </div>
          <div className="min-w-0">
            <span className="block text-[#5A5F66]">{dict.openTrips.tourLeader}</span>
            <span className="block truncate font-semibold text-[#111111]">
              {trip.tourLeader.name}
            </span>
          </div>
        </div>

        <div className="mt-3.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => downloadOpenTripIcs(trip, lang)}
            title={dict.openTrips.addToCalendar}
            aria-label={dict.openTrips.addToCalendar}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#111111]/15 text-[#5A5F66] transition-colors hover:border-[#CC2E18]/30 hover:bg-[#F3F4F6] hover:text-[#CC2E18]"
          >
            <CalendarPlus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleShare}
            title={copied ? dict.openTrips.copiedLink : dict.openTrips.shareTrip}
            aria-label={dict.openTrips.shareTrip}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#111111]/15 text-[#5A5F66] transition-colors hover:border-[#CC2E18]/30 hover:bg-[#F3F4F6] hover:text-[#CC2E18]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[#2E7D5B]" />
            ) : (
              <Share2 className="h-4 w-4" />
            )}
          </button>
          <a
            href={toUrl(`open-trip/${trip.slug}`)}
            onClick={(e) => {
              e.preventDefault();
              navigate(`open-trip/${trip.slug}`);
            }}
            className="inline-flex min-h-[36px] flex-1 items-center justify-center rounded-lg border border-[#111111]/15 px-3 text-xs font-semibold text-[#111111] transition-colors hover:border-[#CC2E18]/40 hover:text-[#CC2E18]"
          >
            {dict.common.seeDetails}
          </a>
          <a
            href={toUrl(`open-trip/${trip.slug}/daftar`)}
            onClick={(e) => {
              e.preventDefault();
              navigate(`open-trip/${trip.slug}/daftar`);
            }}
            className="btn-shine inline-flex min-h-[36px] flex-1 items-center justify-center gap-1 rounded-lg bg-[#CC2E18] px-3 text-xs font-semibold text-[#FAFAFA] transition-colors hover:bg-[#1B1E24]"
          >
            <span>
              {status === 'full' ? dict.openTrips.joinWaitlist : dict.openTrips.joinThisTrip}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
};
