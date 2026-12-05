import React from 'react';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { TravelPackage } from '../types/travel';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import { formatTripDate, getNextOpenTripForPackage } from '../data/openTrips';
import { AIRPORT_CODES } from '../styles/tokens';
import { SPRING_INTERACTIVE, useMotionCapabilities } from '../motion/presets';
import { ImageWithFallback } from './ImageWithFallback';

export const PackageCard: React.FC<{ pkg: TravelPackage }> = ({ pkg }) => {
  const { lang, dict, navigate, toUrl } = useApp();
  const { prefersReduced, isTouch } = useMotionCapabilities();

  const country = DESTINATIONS.find((d) => d.id === pkg.country);
  const nextOpenTrip = getNextOpenTripForPackage(pkg.slug);
  const destCode = AIRPORT_CODES[pkg.country] || 'INT';

  const typeLabel =
    pkg.type === 'thematic' && pkg.themeTag
      ? pkg.themeTag[lang]
      : pkg.type === 'standard'
      ? dict.tripsPage.standard
      : dict.tripsPage.thematic;

  const budgetLabel =
    pkg.budgetTier === 'luxury'
      ? 'Luxury'
      : pkg.budgetTier === 'premium'
      ? 'Premium'
      : 'Comfort';

  return (
    <motion.article
      data-cursor="view"
      whileHover={prefersReduced || isTouch ? undefined : { y: -4 }}
      whileTap={prefersReduced ? undefined : { scale: 0.99 }}
      transition={SPRING_INTERACTIVE}
      className="group flex flex-col justify-between rounded-2xl border border-[#111111]/10 bg-[#FFFFFF] p-4 shadow-[0_6px_22px_-8px_rgba(17,18,20,0.07)] transition-all duration-300 hover:border-[#CC2E18]/35 hover:shadow-[0_18px_38px_-12px_rgba(17,18,20,0.15)] sm:p-5"
    >
      <div>
        {/* Top clean header: Title + Unboxed region/route metadata */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="line-clamp-1 font-editorial text-lg font-semibold leading-snug text-[#111111] transition-colors group-hover:text-[#CC2E18]">
              <a
                href={toUrl(`paket/${pkg.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`paket/${pkg.slug}`);
                }}
              >
                {pkg.title[lang]}
              </a>
            </h3>
            <p className="mt-0.5 truncate text-xs font-medium text-[#5A5F66]">
              {country?.name[lang]} · {typeLabel}
            </p>
          </div>
          <span className="shrink-0 font-mono text-[11px] font-semibold tracking-wider text-[#CC2E18]">
            CGK → {destCode}
          </span>
        </div>

        {/* Rounded Photo Window with dark in-photo price/meta scrim */}
        <a
          href={toUrl(`paket/${pkg.slug}`)}
          onClick={(e) => {
            e.preventDefault();
            navigate(`paket/${pkg.slug}`);
          }}
          className="relative mt-3.5 block overflow-hidden rounded-xl"
        >
          <ImageWithFallback
            src={pkg.images[0]?.src || ''}
            alt={pkg.images[0]?.alt[lang] || pkg.title[lang]}
            aspectClass="aspect-[16/10]"
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/20 to-transparent"
          />

          {nextOpenTrip && (
            <div className="pointer-events-none absolute right-2.5 top-2.5 rounded-md bg-[#111111]/70 px-2 py-1 text-[11px] font-medium text-[#FFFFFF] backdrop-blur-sm">
              Open Trip · {formatTripDate(nextOpenTrip.startDate, lang)}
            </div>
          )}

          {/* Bottom dark metadata bar inside photo */}
          <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2 rounded-lg bg-[#111111]/75 px-3 py-1.5 text-[11px] text-[#FAFAFA] backdrop-blur-md">
            <span className="tabular-nums font-semibold text-[#FFFFFF]">
              {pkg.priceStart[lang]}
            </span>
            <span className="text-[#FAFAFA]/50" aria-hidden="true">
              |
            </span>
            <span className="truncate font-medium text-[#FAFAFA]/90">
              {pkg.durationLabel[lang]}
            </span>
            <span className="hidden text-[#FAFAFA]/50 sm:inline" aria-hidden="true">
              |
            </span>
            <span className="hidden font-medium text-[#FF8A75] sm:inline">
              {pkg.type === 'standard'
                ? lang === 'id'
                  ? 'Custom FIT'
                  : 'Custom FIT'
                : typeLabel}
            </span>
          </div>
        </a>

        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#5A5F66]">
          {pkg.summary[lang]}
        </p>
      </div>

      {/* Bottom 3-column mini-specs + round expand arrow button */}
      <div className="mt-4 flex items-end justify-between gap-3 border-t border-[#111111]/8 pt-3.5">
        <div className="grid flex-1 grid-cols-3 gap-2 text-[11px]">
          <div className="min-w-0">
            <span className="block text-[#5A5F66]">
              {lang === 'id' ? 'Durasi' : 'Duration'}
            </span>
            <span className="tabular-nums block truncate font-semibold text-[#111111]">
              {pkg.durationDays} {lang === 'id' ? 'Hari' : 'Days'}
            </span>
          </div>
          <div className="min-w-0">
            <span className="block text-[#5A5F66]">
              {lang === 'id' ? 'Kelas' : 'Tier'}
            </span>
            <span className="block truncate font-semibold text-[#111111]">
              {budgetLabel}
            </span>
          </div>
          <div className="min-w-0">
            <span className="block text-[#5A5F66]">
              {lang === 'id' ? 'Format' : 'Style'}
            </span>
            <span className="block truncate font-semibold text-[#111111]">
              {pkg.type === 'standard' ? 'Standard' : 'Thematic'}
            </span>
          </div>
        </div>

        <a
          href={toUrl(`paket/${pkg.slug}`)}
          onClick={(e) => {
            e.preventDefault();
            navigate(`paket/${pkg.slug}`);
          }}
          aria-label={`${dict.common.seeDetails} - ${pkg.title[lang]}`}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#111111]/15 bg-[#FAFAFA] text-[#111111] transition-colors group-hover:border-[#CC2E18] group-hover:bg-[#CC2E18] group-hover:text-[#FAFAFA]"
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {nextOpenTrip && (
        <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-[#CC2E18]">
          <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {dict.tripsPage.nextDepartureBadge} {formatTripDate(nextOpenTrip.startDate, lang)}
          </span>
        </div>
      )}
    </motion.article>
  );
};
