import React, { useEffect } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { useApp } from '../i18n/LanguageContext';
import { getDestinationBySlug } from '../data/destinations';
import { getPackagesByCountry } from '../data/packages';
import { getOpenTripsForCountry } from '../data/openTrips';
import { getTestimonialsForCountry } from '../data/testimonials';
import { AIRPORT_CODES, GRADIENTS } from '../styles/tokens';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PackageCard } from '../components/PackageCard';
import { OpenTripCard } from '../components/OpenTripCard';
import { CountryLineArt } from '../components/CountryLineArt';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { TestimonialsShowcase } from '../components/TestimonialsSection';
import {
  EyebrowLabel,
  MagneticButton,
  RevealBlock,
  SectionDivider,
} from '../components/Motifs';

export const DestinationPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, dict, navigate, toUrl, updateSeo } = useApp();
  const dest = getDestinationBySlug(slug);

  useEffect(() => {
    if (!dest) return;
    updateSeo({
      title:
        lang === 'id'
          ? `${dest.name.id} | Paket & Rute Tailor-Made TRAVAJOY`
          : `${dest.name.en} | Tailor-Made Trips & Open Departures | TRAVAJOY`,
      description: dest.intro[lang].slice(0, 155),
    });
  }, [dest, lang, updateSeo]);

  if (!dest) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-3xl font-semibold text-[#231917]">
          {lang === 'id' ? 'Destinasi tidak ditemukan' : 'Destination not found'}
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

  const allCountryPackages = getPackagesByCountry(dest.id);
  const standardPackages = allCountryPackages.filter((p) => p.type === 'standard');
  const thematicPackages = allCountryPackages.filter((p) => p.type === 'thematic');
  const countryOpenTrips = getOpenTripsForCountry(dest.id);
  const airportCode = AIRPORT_CODES[dest.id] || 'INT';

  return (
    <div>
      {/* Full-bleed Hero with Maroon Gradient Overlay + Animated Country Line Art */}
      <section className="relative overflow-hidden bg-[#2B0B08]">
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
              <EyebrowLabel tone="champagne">CGK &gt; {airportCode}</EyebrowLabel>
              <h1
                className="mt-2 font-semibold text-[#FFF8F0]"
                style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4.25rem)' }}
              >
                {dest.name[lang]}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#FCE8E0]/90 sm:text-lg">
                {dest.tagline[lang]}
              </p>
            </div>
            <CountryLineArt
              country={dest.id}
              active
              strokeColor="#E5B466"
              className="hidden h-28 w-44 shrink-0 opacity-85 md:block"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs
          items={[
            { label: dict.nav.destinations, href: 'paket' },
            { label: dest.name[lang] },
          ]}
        />

        {/* Intro & Why go with Arch Image Mask */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <EyebrowLabel>{lang === 'id' ? 'Gambaran Rute' : 'Overview'}</EyebrowLabel>
            <h2 className="mt-2 text-2xl font-semibold text-[#231917] sm:text-3xl">
              {lang === 'id' ? `Kenapa ke ${dest.name.id}` : `Why travel to ${dest.name.en}`}
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#6B5A55]">
              {dest.intro[lang]}
            </p>
            <div className="mt-6">
              <MagneticButton
                href={toUrl('rancang-trip')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('rancang-trip');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#C82F1B] px-5 py-2.5 text-sm font-medium text-[#FFF8F0] shadow-sm hover:bg-[#7C180D]"
              >
                <span>{dict.common.planMyTrip}</span>
                <ArrowRight className="h-4 w-4 text-[#E5B466]" />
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
                className="rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-6 shadow-sm"
              >
                <span className="font-editorial tabular-nums text-sm font-semibold italic text-[#C82F1B]">
                  0{i + 1}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-[#231917]">{item.title[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B5A55]">{item.detail[lang]}</p>
              </RevealBlock>
            ))}
          </div>
        </section>

        {/* Seasons Table */}
        <section className="mt-16">
          <EyebrowLabel>{lang === 'id' ? 'Panduan Musim' : 'Seasons'}</EyebrowLabel>
          <h2 className="mt-2 text-2xl font-semibold text-[#231917] sm:text-3xl">
            {lang === 'id'
              ? `Waktu terbaik mengunjungi ${dest.name.id}`
              : `Best time to visit ${dest.name.en}`}
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-[#C82F1B]/15 bg-[#FFFDFB] shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#C82F1B]/15 bg-[#FCE8E0] text-[#231917]">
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
              <tbody className="divide-y divide-[#C82F1B]/10">
                {dest.seasons.map((s, idx) => (
                  <tr key={idx}>
                    <td className="px-5 py-4 font-semibold text-[#231917]">{s.season[lang]}</td>
                    <td className="tabular-nums px-5 py-4 font-semibold text-[#C82F1B]">
                      {s.months[lang]}
                    </td>
                    <td className="px-5 py-4 text-[#6B5A55]">{s.weather[lang]}</td>
                    <td className="px-5 py-4 text-[#6B5A55]">{s.verdict[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Upcoming Open Trips for this country (Rose-100 band) */}
      {countryOpenTrips.length > 0 && (
        <>
          <SectionDivider variant="arch" topColor="#FFF8F0" bottomColor="#FCE8E0" />
          <section className="bg-[#FCE8E0] py-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <EyebrowLabel>Open Trip 2027</EyebrowLabel>
                  <h2 className="mt-2 text-2xl font-semibold text-[#231917]">
                    {lang === 'id'
                      ? `Jadwal Open Trip berikutnya ke ${dest.name.id}`
                      : `Upcoming Open Trips to ${dest.name.en}`}
                  </h2>
                  <p className="mt-1 text-sm text-[#6B5A55]">{dict.home.openTripDiffNote}</p>
                </div>
                <a
                  href={toUrl('open-trip')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('open-trip');
                  }}
                  className="editorial-link w-fit text-sm font-semibold text-[#C82F1B]"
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
          <SectionDivider variant="arch" topColor="#FCE8E0" bottomColor="#FFF8F0" />
        </>
      )}

      {/* Standard & Thematic Packages */}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <section>
          <EyebrowLabel>{dict.tripsPage.standard}</EyebrowLabel>
          <h2 className="mt-2 text-2xl font-semibold text-[#231917] sm:text-3xl">
            {lang === 'id' ? `Paket Standar ${dest.name.id}` : `${dest.name.en} Standard Trips`}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {standardPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          <div className="mt-16 border-t border-[#C82F1B]/15 pt-14">
            <EyebrowLabel>{dict.tripsPage.thematic}</EyebrowLabel>
            <h2 className="mt-2 text-2xl font-semibold text-[#231917] sm:text-3xl">
              {lang === 'id' ? `Paket Tematik ${dest.name.id}` : `${dest.name.en} Thematic Trips`}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {thematicPackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </div>
        </section>

        {/* Practical Tips */}
        <section className="mt-16 rounded-2xl border border-[#C82F1B]/15 bg-[#FFFDFB] p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2 text-[#C82F1B]">
            <Info className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-2xl font-semibold text-[#231917]">
              {lang === 'id'
                ? `Tips praktis ke ${dest.name.id}`
                : `Practical notes for ${dest.name.en}`}
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C82F1B]">
                Visa
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5A55]">
                {dest.practicalTips.visa[lang]}
              </p>
            </div>
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C82F1B]">
                {lang === 'id' ? 'Cuaca & Pakaian' : 'Weather & Packing'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5A55]">
                {dest.practicalTips.weather[lang]}
              </p>
            </div>
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C82F1B]">
                {lang === 'id' ? 'Transportasi' : 'Getting Around'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5A55]">
                {dest.practicalTips.transport[lang]}
              </p>
            </div>
          </div>

          {dest.practicalTips.drivingOrSeasonNote && (
            <div className="mt-6 rounded-xl bg-[#FCE8E0]/75 p-4 text-sm leading-relaxed text-[#231917]">
              {dest.practicalTips.drivingOrSeasonNote[lang]}
            </div>
          )}
        </section>

        {/* Country-filtered Traveler Stories */}
        <section className="mt-16 border-t border-[#C82F1B]/15 pt-14">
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
