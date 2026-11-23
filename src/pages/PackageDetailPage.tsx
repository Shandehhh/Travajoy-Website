import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Info,
  X,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import { getPackageBySlug, getPackagesByCountry } from '../data/packages';
import { getDestinationBySlug } from '../data/destinations';
import { formatTripDate, getNextOpenTripForPackage } from '../data/openTrips';
import { getTestimonialsForPackage } from '../data/testimonials';
import { AIRPORT_CODES } from '../styles/tokens';
import {
  EASE_EDITORIAL,
  staggerContainer,
  staggerItem,
  useMotionCapabilities,
} from '../motion/presets';
import { buildWhatsAppUrl, getPackageWhatsAppMessage } from '../utils/whatsapp';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PackageCard } from '../components/PackageCard';
import { HowYouPayCard } from '../components/PaymentInfo';
import { TestimonialsShowcase } from '../components/TestimonialsSection';
import {
  EyebrowLabel,
  MagneticButton,
  RouteCodePill,
} from '../components/Motifs';

export const PackageDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, dict, navigate, toUrl, updateSeo } = useApp();
  const { prefersReduced } = useMotionCapabilities();
  const pkg = getPackageBySlug(slug);

  const [activeSlide, setActiveSlide] = useState(0);
  const [openDays, setOpenDays] = useState<number[]>([1]);
  const touchStartX = useRef<number | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 70%'],
  });
  const timelineLineScale = useTransform(timelineProgress, [0, 1], [0, 1]);

  useEffect(() => {
    setActiveSlide(0);
    setOpenDays([1]);
  }, [slug]);

  const country = pkg ? getDestinationBySlug(pkg.country) : undefined;
  const nextOpenTrip = pkg ? getNextOpenTripForPackage(pkg.slug) : undefined;

  useEffect(() => {
    if (!pkg) return;
    updateSeo({
      title: `${pkg.title[lang]} | TRAVAJOY`,
      description: pkg.summary[lang].slice(0, 155),
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'TouristTrip',
        name: pkg.title[lang],
        description: pkg.summary[lang],
        touristType: pkg.type === 'thematic' ? pkg.themeTag?.[lang] : 'FIT / Small Group',
        offers: {
          '@type': 'Offer',
          price: pkg.priceValueMillionIdr * 1000000,
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock',
        },
      },
    });
  }, [pkg, lang, updateSeo]);

  if (!pkg || !country) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-3xl font-semibold text-[#231917]">
          {lang === 'id' ? 'Paket tidak ditemukan' : 'Package not found'}
        </h1>
        <button
          type="button"
          onClick={() => navigate('paket')}
          className="mt-6 rounded-xl bg-[#C82F1B] px-5 py-3 text-sm font-medium text-[#FFF8F0]"
        >
          {dict.common.viewAllTrips}
        </button>
      </div>
    );
  }

  const allDayNums = pkg.itinerary.map((d) => d.day);
  const allExpanded = openDays.length === allDayNums.length;

  const toggleDay = (day: number) => {
    setOpenDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const toggleAllDays = () => {
    setOpenDays(allExpanded ? [1] : allDayNums);
  };

  const related = getPackagesByCountry(pkg.country)
    .filter((p) => p.slug !== pkg.slug)
    .slice(0, 3);

  const waLink = buildWhatsAppUrl(
    getPackageWhatsAppMessage(lang, pkg.title[lang], country.name[lang])
  );

  const totalSlides = pkg.images.length;
  const destCode = AIRPORT_CODES[pkg.country] || 'INT';

  return (
    <div className="pb-24 lg:pb-16">
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:pt-12">
        <Breadcrumbs
          items={[
            { label: dict.nav.trips, href: 'paket' },
            { label: country.name[lang], href: `destinasi/${country.slug}` },
            { label: pkg.title[lang] },
          ]}
        />

        {/* Title & unboxed metadata */}
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C82F1B]">
            <RouteCodePill to={destCode} />
            <span aria-hidden="true">·</span>
            <span>{country.name[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{pkg.durationLabel[lang]}</span>
            {pkg.themeTag && (
              <>
                <span aria-hidden="true">·</span>
                <span>{pkg.themeTag[lang]}</span>
              </>
            )}
          </div>
          <h1
            className="mt-2.5 font-semibold text-[#231917]"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)' }}
          >
            {pkg.title[lang]}
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#6B5A55] sm:text-lg">
            {pkg.summary[lang]}
          </p>
        </div>

        {/* Upcoming Open Trip Banner if available */}
        {nextOpenTrip && (
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#C82F1B]/20 bg-[#FCE8E0] p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#C82F1B]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#C82F1B]">
                  {dict.packageDetail.openTripBoxTitle}
                </p>
                <p className="mt-0.5 text-sm text-[#231917]">
                  {dict.tripsPage.nextDepartureBadge}{' '}
                  <strong className="tabular-nums">
                    {formatTripDate(nextOpenTrip.startDate, lang)}
                  </strong>{' '}
                  ({nextOpenTrip.priceDisplay[lang]} / {dict.common.perPerson})
                </p>
              </div>
            </div>
            <a
              href={toUrl(`open-trip/${nextOpenTrip.slug}`)}
              onClick={(e) => {
                e.preventDefault();
                navigate(`open-trip/${nextOpenTrip.slug}`);
              }}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-[#C82F1B] px-4 py-2 text-sm font-medium text-[#FFF8F0] hover:bg-[#7C180D]"
            >
              {dict.packageDetail.openTripBoxBtn}
            </a>
          </div>
        )}

        {/* Top split: Sticky Gallery + At A Glance Boarding Card */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-24">
              <div
                className="relative overflow-hidden rounded-2xl border border-[#C82F1B]/14 shadow-md"
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0].clientX;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null || totalSlides <= 1) return;
                  const diff = e.changedTouches[0].clientX - touchStartX.current;
                  if (diff > 40) setActiveSlide((i) => (i - 1 + totalSlides) % totalSlides);
                  if (diff < -40) setActiveSlide((i) => (i + 1) % totalSlides);
                  touchStartX.current = null;
                }}
              >
                <ImageWithFallback
                  src={pkg.images[activeSlide]?.src || pkg.images[0]?.src || ''}
                  alt={pkg.images[activeSlide]?.alt[lang] || pkg.title[lang]}
                  aspectClass="aspect-[16/10]"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B0B08]/45 via-transparent to-transparent"
                />

                {totalSlides > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() => setActiveSlide((i) => (i - 1 + totalSlides) % totalSlides)}
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#2B0B08]/70 text-[#FFF8F0] hover:bg-[#C82F1B]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() => setActiveSlide((i) => (i + 1) % totalSlides)}
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#2B0B08]/70 text-[#FFF8F0] hover:bg-[#C82F1B]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                      {pkg.images.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          aria-label={`Photo ${idx + 1}`}
                          onClick={() => setActiveSlide(idx)}
                          className={`h-2 rounded-full transition-all ${
                            idx === activeSlide ? 'w-6 bg-[#E5B466]' : 'w-2 bg-[#FFF8F0]/60'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Highlights */}
              <div className="mt-8 rounded-2xl border border-[#C82F1B]/12 bg-[#FFFDFB] p-6">
                <EyebrowLabel>Highlights</EyebrowLabel>
                <ul className="mt-3 space-y-2.5 text-base text-[#231917]">
                  {pkg.highlights[lang].map((hl, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#C82F1B]" aria-hidden="true" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* At a glance card */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[#C82F1B]/18 bg-[#FCE8E0]/80 p-6 shadow-sm sm:p-7">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-[#231917]">
                  {dict.packageDetail.atAGlance}
                </h2>
                <RouteCodePill to={destCode} />
              </div>

              <dl className="mt-5 divide-y divide-[#C82F1B]/12 text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#6B5A55]">{dict.packageDetail.duration}</dt>
                  <dd className="tabular-nums text-right font-semibold text-[#231917]">
                    {pkg.durationLabel[lang]}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#6B5A55]">{dict.packageDetail.bestTime}</dt>
                  <dd className="text-right font-medium text-[#231917]">{pkg.bestTime[lang]}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#6B5A55]">{dict.packageDetail.activityLevel}</dt>
                  <dd className="text-right font-medium text-[#231917]">
                    {dict.packageDetail.activityLabels[pkg.activityLevel]}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#6B5A55]">{dict.packageDetail.accommodation}</dt>
                  <dd className="text-right font-medium text-[#231917]">
                    {pkg.accommodationStyle[lang]}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs text-[#6B5A55]">{dict.packageDetail.startingPrice}</dt>
                  <dd className="tabular-nums mt-1 text-2xl font-semibold text-[#C82F1B]">
                    {pkg.priceStart[lang]}
                  </dd>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B5A55]">
                    {pkg.priceNote[lang]}
                  </p>
                </div>
              </dl>

              <div className="mt-4 space-y-2.5">
                <MagneticButton
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#C82F1B] px-5 py-3 text-base font-medium text-[#FFF8F0] shadow-sm transition-colors hover:bg-[#7C180D]"
                >
                  {dict.common.askThisTrip}
                </MagneticButton>
                <a
                  href={toUrl('rancang-trip')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('rancang-trip');
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-xl border border-[#C82F1B] px-5 py-2.5 text-sm font-medium text-[#C82F1B] transition-colors hover:bg-[#C82F1B] hover:text-[#FFF8F0]"
                >
                  {lang === 'id' ? 'Sesuaikan paket ini' : 'Customize this trip'}
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Medical Disclaimer & Tiers if Medical package */}
        {pkg.isMedical && pkg.medicalMeta && (
          <section className="mt-12 rounded-2xl border border-[#C82F1B]/25 bg-[#FFFDFB] p-6 shadow-sm sm:p-8">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#B7791F]" aria-hidden="true" />
              <div>
                <h2 className="text-xl font-semibold text-[#231917]">
                  {dict.packageDetail.medicalTitle}
                </h2>
                <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-[#231917]">
                  {pkg.medicalMeta.disclaimer[lang]}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[#C82F1B]/12 pt-6">
              <h3 className="text-lg font-semibold text-[#231917]">
                {dict.packageDetail.medicalPackagesTitle}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#6B5A55]">
                {pkg.medicalMeta.packageTiers[lang].map((tier, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C82F1B]" />
                    <span>{tier}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#C82F1B]/12 pt-6">
              <h3 className="text-lg font-semibold text-[#231917]">
                {dict.packageDetail.medicalFaqTitle}
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                {pkg.medicalMeta.faq.map((f, i) => (
                  <div key={i}>
                    <h4 className="font-sans text-sm font-semibold text-[#231917]">
                      {f.question[lang]}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#6B5A55]">
                      {f.answer[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Day-by-day Itinerary Route Timeline with Scroll-Drawing Line */}
        <section className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <EyebrowLabel>{lang === 'id' ? 'Garis Rute Harian' : 'Daily Route'}</EyebrowLabel>
              <h2 className="mt-1 text-2xl font-semibold text-[#231917] sm:text-3xl">
                {dict.packageDetail.itineraryTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={toggleAllDays}
              className="min-h-[40px] rounded-xl border border-[#C82F1B]/20 bg-white px-4 py-1.5 text-sm font-medium text-[#C82F1B] hover:bg-[#FCE8E0]"
            >
              {allExpanded ? dict.common.collapseAll : dict.common.expandAll}
            </button>
          </div>

          <div ref={timelineRef} className="relative mt-8 space-y-3 pl-8 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-3 top-4 w-px border-l-2 border-dashed border-[#C82F1B]/25 sm:left-4"
            />
            <motion.div
              aria-hidden="true"
              style={{
                scaleY: prefersReduced ? 1 : timelineLineScale,
                transformOrigin: 'top',
              }}
              className="absolute bottom-4 left-[11px] top-4 w-[2.5px] bg-[#C82F1B] sm:left-[15px]"
            />

            {pkg.itinerary.map((item) => {
              const isOpen = openDays.includes(item.day);
              return (
                <motion.div
                  key={item.day}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className={`relative rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#C82F1B]/35 bg-[#FFFDFB] shadow-sm'
                      : 'border-[#C82F1B]/12 bg-white/80'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[27px] top-6 h-3.5 w-3.5 rounded-full border-2 transition-colors sm:-left-[31px] ${
                      isOpen
                        ? 'border-[#E5B466] bg-[#C82F1B]'
                        : 'border-[#C82F1B] bg-[#FFF8F0]'
                    }`}
                  />
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleDay(item.day)}
                    className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div>
                      <span className="tabular-nums text-xs font-semibold uppercase tracking-wider text-[#C82F1B]">
                        {dict.common.day} {item.day}
                      </span>
                      <h3 className="mt-0.5 font-sans text-base font-semibold text-[#231917]">
                        {item.title[lang]}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#6B5A55] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C82F1B]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#C82F1B]/10 px-5 py-4 text-sm leading-relaxed text-[#6B5A55]">
                      {item.description[lang]}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Included / Excluded Staggered */}
        <motion.section
          variants={staggerContainer}
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <motion.div
            variants={staggerItem}
            className="rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-6"
          >
            <h2 className="text-xl font-semibold text-[#231917]">{dict.common.included}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#231917]">
              {pkg.included[lang].map((line, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D5B]" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="rounded-2xl border border-[#C82F1B]/14 bg-[#FCE8E0]/65 p-6"
          >
            <h2 className="text-xl font-semibold text-[#231917]">{dict.common.excluded}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6B5A55]">
              {pkg.excluded[lang].map((line, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-[#B7791F]" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-[#C82F1B]/15 pt-3 text-xs text-[#6B5A55]">
              {dict.common.priceItineraryDisclaimer}
            </p>
          </motion.div>
        </motion.section>

        {/* Good to know */}
        <section className="mt-10 rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-6">
          <div className="flex items-center gap-2 text-[#C82F1B]">
            <Info className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-xl font-semibold text-[#231917]">{dict.common.goodToKnow}</h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#6B5A55]">
            <li>{country.practicalTips.visa[lang]}</li>
            <li>{country.practicalTips.weather[lang]}</li>
            {pkg.requirements?.[lang].map((req, idx) => (
              <li key={idx} className="font-semibold text-[#231917]">
                {req}
              </li>
            ))}
            {pkg.practicalNotes?.[lang].map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </section>

        {/* How you pay & Credit Card Info */}
        <HowYouPayCard variant="tailor" />

        {/* Testimonials for this trip or country, if any */}
        {getTestimonialsForPackage(pkg.slug, pkg.country).length > 0 && (
          <section className="mt-16 border-t border-[#C82F1B]/15 pt-14">
            <TestimonialsShowcase
              testimonials={getTestimonialsForPackage(pkg.slug, pkg.country)}
              title={
                lang === 'id'
                  ? `Catatan tamu untuk rute ${country.name.id}`
                  : `Traveler notes for ${country.name.en}`
              }
              showAllLink
              requireThreeForFullLayout={false}
            />
          </section>
        )}

        {/* Related trips */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-semibold text-[#231917]">{dict.common.relatedTrips}</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((r) => (
                <PackageCard key={r.id} pkg={r} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Bottom Bar (<= 15% viewport height) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#C82F1B]/15 bg-[#FFF8F0]/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block text-[11px] text-[#6B5A55]">
              {dict.packageDetail.startingPrice}
            </span>
            <span className="tabular-nums block truncate text-sm font-semibold text-[#C82F1B]">
              {pkg.priceStart[lang]}
            </span>
          </div>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-[#C82F1B] px-4 py-2 text-sm font-medium text-[#FFF8F0] shadow-sm"
          >
            {dict.packageDetail.stickyCta}
          </a>
        </div>
      </div>
    </div>
  );
};
