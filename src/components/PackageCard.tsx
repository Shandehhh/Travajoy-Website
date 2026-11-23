import React from 'react';
import { Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { TravelPackage } from '../types/travel';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import { formatTripDate, getNextOpenTripForPackage } from '../data/openTrips';
import { AIRPORT_CODES } from '../styles/tokens';
import { SPRING_INTERACTIVE, useMotionCapabilities } from '../motion/presets';
import { DecorativeBarcode, RouteCodePill } from './Motifs';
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

  return (
    <motion.article
      data-cursor="view"
      whileHover={
        prefersReduced || isTouch ? undefined : { y: -4, rotate: -0.35 }
      }
      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
      transition={SPRING_INTERACTIVE}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] shadow-[0_8px_24px_-6px_rgba(43,11,8,0.08)] transition-shadow duration-300 hover:border-[#C82F1B]/30 hover:shadow-[0_18px_38px_-10px_rgba(43,11,8,0.16)]"
    >
      {/* Photo header with subtle maroon vignette */}
      <a
        href={toUrl(`paket/${pkg.slug}`)}
        onClick={(e) => {
          e.preventDefault();
          navigate(`paket/${pkg.slug}`);
        }}
        className="relative block overflow-hidden"
      >
        <ImageWithFallback
          src={pkg.images[0]?.src || ''}
          alt={pkg.images[0]?.alt[lang] || pkg.title[lang]}
          aspectClass="aspect-[16/10]"
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B0B08]/65 via-[#2B0B08]/10 to-transparent"
        />
        <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[#FFF8F0]">
          <span className="font-mono text-[11px] font-semibold tracking-widest text-[#FCE8E0]">
            CGK &gt; {destCode}
          </span>
          <span className="tabular-nums text-[11px] font-medium tracking-wide text-[#FFF8F0]/90">
            {pkg.durationLabel[lang]}
          </span>
        </div>
      </a>

      {/* Boarding-pass body */}
      <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {/* Clean unboxed metadata (zero-pill rule) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#6B5A55]">
            <span className="text-[#C82F1B]">{country?.name[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{typeLabel}</span>
          </div>

          <h3 className="mt-2 text-xl font-semibold leading-snug text-[#231917]">
            <a
              href={toUrl(`paket/${pkg.slug}`)}
              onClick={(e) => {
                e.preventDefault();
                navigate(`paket/${pkg.slug}`);
              }}
              className="transition-colors group-hover:text-[#C82F1B]"
            >
              {pkg.title[lang]}
            </a>
          </h3>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#6B5A55]">
            {pkg.summary[lang]}
          </p>

          {nextOpenTrip && (
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#FCE8E0]/80 px-3 py-2 text-xs font-medium text-[#C82F1B]">
              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {dict.tripsPage.nextDepartureBadge} {formatTripDate(nextOpenTrip.startDate, lang)}
              </span>
            </div>
          )}
        </div>

        {/* Perforated ticket stub divider with side notches */}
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

          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <RouteCodePill to={destCode} />
              </div>
              <span className="mt-0.5 block text-[11px] text-[#6B5A55]">
                {dict.common.fromPrice}
              </span>
              <span className="tabular-nums inline-block text-base font-semibold text-[#C82F1B] transition-transform duration-300 group-hover:translate-x-0.5">
                {pkg.priceStart[lang]}
              </span>
            </div>

            <div className="flex flex-col items-end gap-1.5">
              <DecorativeBarcode className="text-[#231917]" />
              <a
                href={toUrl(`paket/${pkg.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`paket/${pkg.slug}`);
                }}
                className="inline-flex min-h-[38px] items-center rounded-xl border border-[#C82F1B]/25 bg-[#FFF8F0] px-3.5 py-1.5 text-xs font-semibold text-[#C82F1B] transition-colors hover:bg-[#C82F1B] hover:text-[#FFF8F0]"
              >
                {dict.common.seeDetails}
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
