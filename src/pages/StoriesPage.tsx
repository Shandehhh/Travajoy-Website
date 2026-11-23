import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import { SITE_CONFIG } from '../data/site.config';
import { getPublishedTestimonials } from '../data/testimonials';
import { GRADIENTS } from '../styles/tokens';
import { CountryId } from '../types/travel';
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
      {/* Dark Maroon Editorial Header */}
      <section
        className="bg-[#2B0B08] pb-12 pt-28 text-[#FFF8F0] lg:pb-16 lg:pt-32"
        style={{ backgroundImage: GRADIENTS.darkMesh }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <EyebrowLabel tone="champagne">{dict.stories.eyebrow}</EyebrowLabel>
          <h1
            className="mt-2 max-w-3xl font-semibold leading-[1.08] text-[#FFF8F0]"
            style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.8rem)' }}
          >
            {dict.stories.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FCE8E0]/88">
            {dict.stories.subtitle}
          </p>
        </div>
      </section>

      <SectionDivider variant="arch" topColor="#2B0B08" bottomColor="#FFF8F0" />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        {/* Country Filter Chips */}
        <div
          role="group"
          aria-label={dict.tripsPage.filterDestination}
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setCountryFilter('all')}
            aria-pressed={countryFilter === 'all'}
            className={`min-h-[40px] rounded-xl px-4 py-1.5 text-sm font-medium transition-colors ${
              countryFilter === 'all'
                ? 'bg-[#C82F1B] text-[#FFF8F0]'
                : 'border border-[#C82F1B]/15 bg-[#FFFDFB] text-[#231917] hover:bg-[#FCE8E0]'
            }`}
          >
            {dict.stories.filterAll}
          </button>
          {DESTINATIONS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setCountryFilter(d.id)}
              aria-pressed={countryFilter === d.id}
              className={`min-h-[40px] rounded-xl px-4 py-1.5 text-sm font-medium transition-colors ${
                countryFilter === d.id
                  ? 'bg-[#C82F1B] text-[#FFF8F0]'
                  : 'border border-[#C82F1B]/15 bg-[#FFFDFB] text-[#231917] hover:bg-[#FCE8E0]'
              }`}
            >
              {d.name[lang]}
            </button>
          ))}
        </div>

        {/* Testimonials Showcase */}
        <div className="mt-10">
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
        <section className="mt-14 rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-[#231917]">
            {dict.stories.externalLinksTitle}
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.reviews.googleReviewsUrl}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#C82F1B]/20 bg-[#FFF8F0] px-4 py-2 text-sm font-medium text-[#C82F1B] hover:bg-[#FCE8E0]"
            >
              <span>Google Reviews</span>
              <span className="text-xs text-[#6B5A55]">
                {SITE_CONFIG.reviews.googleReviewsPlaceholderLabel[lang]}
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.reviews.instagramUrl}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#C82F1B]/20 bg-[#FFF8F0] px-4 py-2 text-sm font-medium text-[#C82F1B] hover:bg-[#FCE8E0]"
            >
              <span>Instagram {dict.contact.instagramValue}</span>
              <span className="text-xs text-[#6B5A55]">
                {SITE_CONFIG.reviews.instagramPlaceholderLabel[lang]}
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Share Your Story Form (pending review only) */}
        <section className="mt-14">
          <ShareStoryForm />
        </section>
      </div>
    </div>
  );
};
