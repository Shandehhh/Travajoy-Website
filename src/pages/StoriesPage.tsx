import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { useApp } from '../i18n/LanguageContext';
import { IMAGES } from '../data/images';
import { DESTINATIONS } from '../data/destinations';
import { SITE_CONFIG } from '../data/site.config';
import { getPublishedTestimonials } from '../data/testimonials';
import { AIRPORT_CODES, GRADIENTS } from '../styles/tokens';
import { CountryId } from '../types/travel';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { EyebrowLabel, SectionDivider } from '../components/Motifs';
import { ShareStoryForm, TestimonialsShowcase } from '../components/TestimonialsSection';

export const StoriesPage: React.FC = () => {
  const { lang, dict, updateSeo } = useApp();
  const [countryFilter, setCountryFilter] = useState<CountryId | 'all'>('all');

  useEffect(() => {
    updateSeo({
      title:
        lang === 'id'
          ? 'Cerita Tamu | TRAVAJOY'
          : 'Traveler Stories | TRAVAJOY',
      description: dict.stories.subtitle,
    });
  }, [lang, dict.stories.subtitle, updateSeo]);

  const allPublished = getPublishedTestimonials();
  const visible =
    countryFilter === 'all'
      ? allPublished
      : allPublished.filter((t) => t.country === countryFilter);

  return (
    <div>
      {/* Photographic Editorial Hero (Zero dark hairline beneath arch) */}
      <section className="relative overflow-hidden bg-[#121316] text-[#FAFAFA]">
        <img
          src={IMAGES.heroMilford}
          alt={
            lang === 'id'
              ? 'Pemandangan perjalanan tamu Travajoy di Milford Sound New Zealand'
              : 'Traveler journey backdrop at Milford Sound, New Zealand'
          }
          loading="eager"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: GRADIENTS.maroonHeroOverlay }}
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 lg:pb-14 lg:pt-32">
          <EyebrowLabel tone="champagne">{dict.stories.eyebrow}</EyebrowLabel>
          <h1
            className="mt-2 max-w-3xl font-semibold leading-[1.08] text-[#FAFAFA]"
            style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.8rem)' }}
          >
            {dict.stories.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3F4F6]/90">
            {dict.stories.subtitle}
          </p>
        </div>

        <SectionDivider
          variant="arch"
          topColor="transparent"
          bottomColor="#FAFAFA"
          className="relative z-10"
        />
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 lg:pb-16 lg:pt-10">
        {/* Visual 6-Region Trip Photo Selector Strip */}
        <div className="mb-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#CC2E18]">
              {lang === 'id' ? 'Momen Perjalanan per Kawasan' : 'Journeys by Region'}
            </span>
            {countryFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setCountryFilter('all')}
                className="text-xs font-semibold text-[#CC2E18] hover:underline"
              >
                {dict.stories.filterAll}
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label={dict.tripsPage.filterDestination}
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          >
            {DESTINATIONS.map((d) => {
              const active = countryFilter === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setCountryFilter(active ? 'all' : d.id)}
                  aria-pressed={active}
                  className={`group overflow-hidden rounded-xl border text-left transition-all ${
                    active
                      ? 'border-[#CC2E18] ring-2 ring-[#CC2E18]/25'
                      : 'border-[#111111]/10 hover:border-[#CC2E18]/50'
                  }`}
                >
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={d.heroImage}
                      alt={d.heroAlt[lang]}
                      aspectClass="aspect-[16/10]"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent"
                    />
                    <span className="pointer-events-none absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[11px] font-semibold text-[#FAFAFA]">
                      <span className="truncate">{d.name[lang]}</span>
                      <span className="font-mono text-[10px] text-[#FF8A75]">
                        {AIRPORT_CODES[d.id]}
                      </span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Testimonials Showcase (all cards render their region/trip photos) */}
        <div className="mt-8">
          <TestimonialsShowcase
            testimonials={visible}
            dark={false}
            title={
              countryFilter === 'all'
                ? dict.home.testimonialsTitle
                : DESTINATIONS.find((d) => d.id === countryFilter)?.name[lang]
            }
            subtitle={dict.home.testimonialsNote}
            requireThreeForFullLayout={countryFilter === 'all'}
          />
        </div>

        {/* External Review Links (Placeholders) */}
        <section className="mt-14 rounded-2xl border border-[#CC2E18]/14 bg-[#FFFFFF] p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-[#111111]">
            {dict.stories.externalLinksTitle}
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.reviews.googleReviewsUrl}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#CC2E18]/20 bg-[#FAFAFA] px-4 py-2 text-sm font-medium text-[#CC2E18] hover:bg-[#F3F4F6]"
            >
              <span>Google Reviews</span>
              <span className="text-xs text-[#5A5F66]">
                {SITE_CONFIG.reviews.googleReviewsPlaceholderLabel[lang]}
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.reviews.instagramUrl}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#CC2E18]/20 bg-[#FAFAFA] px-4 py-2 text-sm font-medium text-[#CC2E18] hover:bg-[#F3F4F6]"
            >
              <span>Instagram {dict.contact.instagramValue}</span>
              <span className="text-xs text-[#5A5F66]">
                {SITE_CONFIG.reviews.instagramPlaceholderLabel[lang]}
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Share Your Story Form paired with editorial trip photograph */}
        <section className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#121316] lg:col-span-4">
            <div className="relative h-full min-h-[260px]">
              <ImageWithFallback
                src={IMAGES.culinaryJapan}
                alt={
                  lang === 'id'
                    ? 'Pengalaman wisata kuliner malam tamu Travajoy di Jepang'
                    : 'Guest evening culinary experience in Japan'
                }
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121316]/85 via-[#121316]/25 to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-5 bottom-5 text-[#FAFAFA]">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#FF8A75]">
                  {lang === 'id' ? 'Catatan Lapangan' : 'Field Notes'}
                </span>
                <p className="mt-1 text-sm leading-relaxed text-[#F3F4F6]">
                  {lang === 'id'
                    ? 'Cerita Anda membantu traveler lain memilih ritme rute dan hotel yang tepat.'
                    : 'Your notes help future guests pick the right daily pace and neighborhoods.'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ShareStoryForm />
          </div>
        </section>
      </div>
    </div>
  );
};
