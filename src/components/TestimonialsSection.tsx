import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Play,
  Quote,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import { SITE_CONFIG } from '../data/site.config';
import {
  TestimonialItem,
  computeAggregateRating,
} from '../data/testimonials';
import { AIRPORT_CODES } from '../styles/tokens';
import { EASE_EDITORIAL, useMotionCapabilities } from '../motion/presets';
import { CountryId } from '../types/travel';
import { ImageWithFallback } from './ImageWithFallback';
import {
  EyebrowLabel,
  MagneticButton,
  PassportStampSVG,
} from './Motifs';

interface TestimonialsShowcaseProps {
  testimonials: TestimonialItem[];
  dark?: boolean;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  showAllLink?: boolean;
  /** If true, fewer than 3 testimonials triggers the warm empty state instead of rendering cards */
  requireThreeForFullLayout?: boolean;
}

export const TestimonialsShowcase: React.FC<TestimonialsShowcaseProps> = ({
  testimonials,
  dark = false,
  eyebrow,
  title,
  subtitle,
  showAllLink = false,
  requireThreeForFullLayout = true,
}) => {
  const { lang, dict, navigate, toUrl } = useApp();
  const { prefersReduced } = useMotionCapabilities();

  const consented = testimonials.filter((t) => t.hasConsent);
  const aggregate = computeAggregateRating(consented); // strictly null unless >= 10 numeric ratings

  const featuredItem = consented.find((t) => t.featured) || consented[0];
  const carouselItems = featuredItem
    ? consented.filter((t) => t.id !== featuredItem.id)
    : [];

  const [carouselIdx, setCarouselIdx] = useState(0);
  const [videoModalItem, setVideoModalItem] = useState<TestimonialItem | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const showEmptyState = requireThreeForFullLayout
    ? consented.length < 3
    : consented.length === 0;

  const countryNameFor = (id: CountryId) =>
    DESTINATIONS.find((d) => d.id === id)?.name[lang] || id;

  const maxIndex = Math.max(0, carouselItems.length - 1);
  const clampIdx = (next: number) => Math.max(0, Math.min(maxIndex, next));

  const handleCardStep = (delta: number) => {
    setCarouselIdx((prev) => clampIdx(prev + delta));
  };

  const progressPct =
    carouselItems.length <= 1
      ? 100
      : Math.round(((carouselIdx + 1) / carouselItems.length) * 100);

  return (
    <div className={dark ? 'text-[#FFF8F0]' : 'text-[#231917]'}>
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <EyebrowLabel tone={dark ? 'champagne' : 'maroon'}>
            {eyebrow || dict.stories.eyebrow}
          </EyebrowLabel>
          <h2
            className={`mt-2 font-semibold ${dark ? 'text-[#FFF8F0]' : 'text-[#231917]'}`}
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            {title || dict.home.testimonialsTitle}
          </h2>
          {subtitle && (
            <p
              className={`mt-2 text-sm leading-relaxed ${
                dark ? 'text-[#FCE8E0]/80' : 'text-[#6B5A55]'
              }`}
            >
              {subtitle}
            </p>
          )}

          {/* Aggregate Rating — strictly rendered ONLY when >= 10 real numeric ratings exist */}
          {aggregate && (
            <div className="mt-3 flex items-center gap-2 text-sm font-semibold">
              <Star
                className={`h-4 w-4 fill-current ${
                  dark ? 'text-[#E5B466]' : 'text-[#C82F1B]'
                }`}
                aria-hidden="true"
              />
              <span className="tabular-nums">
                {aggregate.average} / 5 ({aggregate.count}{' '}
                {lang === 'id' ? 'ulasan' : 'reviews'})
              </span>
            </div>
          )}
        </div>

        {showAllLink && (
          <a
            href={toUrl('cerita-tamu')}
            onClick={(e) => {
              e.preventDefault();
              navigate('cerita-tamu');
            }}
            className={`inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors ${
              dark
                ? 'border-[#E5B466]/50 bg-[#7C180D]/60 text-[#FFF8F0] hover:bg-[#C82F1B]'
                : 'border-[#C82F1B]/25 bg-[#FFFDFB] text-[#C82F1B] hover:bg-[#FCE8E0]'
            }`}
          >
            <span>{dict.home.testimonialsCta}</span>
            <ArrowRight
              className={`h-4 w-4 ${dark ? 'text-[#E5B466]' : 'text-[#C82F1B]'}`}
              aria-hidden="true"
            />
          </a>
        )}
      </div>

      {/* EMPTY STATE (< 3 on general showcase or 0 on country/package): Warm message, zero fake cards */}
      {showEmptyState ? (
        <div
          className={`mt-8 rounded-2xl border p-8 text-center sm:p-12 ${
            dark
              ? 'border-[#E5B466]/25 bg-[#7C180D]/40 text-[#FFF8F0]'
              : 'border-[#C82F1B]/15 bg-[#FCE8E0]/70 text-[#231917]'
          }`}
        >
          <p className="mx-auto max-w-xl font-editorial text-2xl italic">
            {dict.stories.emptyMessage}
          </p>
          <div className="mt-6 flex justify-center">
            <MagneticButton
              href={toUrl('rancang-trip')}
              onClick={(e) => {
                e.preventDefault();
                navigate('rancang-trip');
              }}
              className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold shadow-sm ${
                dark
                  ? 'bg-[#FFF8F0] text-[#C82F1B] hover:bg-[#FCE8E0]'
                  : 'bg-[#C82F1B] text-[#FFF8F0] hover:bg-[#7C180D]'
              }`}
            >
              <span>{dict.stories.emptyCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      ) : (
        <>
          {/* FEATURED TESTIMONIAL */}
          {featuredItem && (
            <article
              className={`relative mt-8 overflow-hidden rounded-2xl border p-6 sm:p-10 ${
                dark
                  ? 'border-[#E5B466]/25 bg-[#7C180D]/45 text-[#FFF8F0]'
                  : 'border-[#C82F1B]/15 bg-[#FFFDFB] text-[#231917] shadow-sm'
              }`}
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                {/* Guest Photo in Arch Mask */}
                {featuredItem.photo && (
                  <div className="mx-auto w-48 sm:w-56 lg:col-span-4 lg:w-full lg:max-w-[260px]">
                    <ImageWithFallback
                      src={featuredItem.photo}
                      alt={`${featuredItem.guestName} - ${featuredItem.tripTitle}`}
                      aspectClass="aspect-[3/4]"
                      maskVariant="arch"
                      className="border border-[#E5B466]/30 shadow-lg"
                    />
                  </div>
                )}

                <div className={featuredItem.photo ? 'lg:col-span-8' : 'lg:col-span-12'}>
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                    aria-hidden="true"
                  >
                    <Quote
                      className={`h-12 w-12 ${
                        dark ? 'text-[#E5B466]/65' : 'text-[#C82F1B]/30'
                      }`}
                    />
                  </motion.div>

                  {/* Quote text always remains immediately legible even without waiting for animation */}
                  <blockquote
                    className={`mt-3 font-editorial text-xl italic leading-relaxed sm:text-2xl lg:text-3xl ${
                      dark ? 'text-[#FFF8F0]' : 'text-[#231917]'
                    }`}
                  >
                    {featuredItem.quote[lang]}
                  </blockquote>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-[#E5B466]/30 pt-5">
                    <div>
                      <p className="text-base font-semibold">
                        {featuredItem.guestName}{' '}
                        <span
                          className={`font-normal ${
                            dark ? 'text-[#FCE8E0]/80' : 'text-[#6B5A55]'
                          }`}
                        >
                          · {featuredItem.city}
                        </span>
                      </p>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          dark ? 'text-[#E5B466]' : 'text-[#C82F1B]'
                        }`}
                      >
                        {featuredItem.tripTitle} · {featuredItem.tripDate} · {featuredItem.source}
                      </p>
                    </div>

                    <PassportStampSVG
                      topText={countryNameFor(featuredItem.country)}
                      centerCode={AIRPORT_CODES[featuredItem.country] || 'INT'}
                      bottomText={featuredItem.source}
                      tone={dark ? 'champagne' : 'maroon'}
                      className="shrink-0 opacity-85"
                    />
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* MANUAL DRAGGABLE CAROUSEL OF SMALLER CARDS (with WhatsApp & Video variants) */}
          {carouselItems.length > 0 && (
            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="flex flex-1 items-center gap-3">
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-32 overflow-hidden rounded-full ${
                      dark ? 'bg-[#FFF8F0]/15' : 'bg-[#C82F1B]/15'
                    }`}
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        dark ? 'bg-[#E5B466]' : 'bg-[#C82F1B]'
                      }`}
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <span
                    className={`tabular-nums text-xs font-medium ${
                      dark ? 'text-[#FCE8E0]/75' : 'text-[#6B5A55]'
                    }`}
                  >
                    {carouselIdx + 1} / {carouselItems.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={dict.stories.prevLabel}
                    onClick={() => handleCardStep(-1)}
                    disabled={carouselIdx === 0}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors disabled:opacity-40 ${
                      dark
                        ? 'border-[#E5B466]/40 bg-[#7C180D]/60 text-[#FFF8F0] hover:bg-[#C82F1B]'
                        : 'border-[#C82F1B]/20 bg-[#FFFDFB] text-[#C82F1B] hover:bg-[#FCE8E0]'
                    }`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={dict.stories.nextLabel}
                    onClick={() => handleCardStep(1)}
                    disabled={carouselIdx >= maxIndex}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors disabled:opacity-40 ${
                      dark
                        ? 'border-[#E5B466]/40 bg-[#7C180D]/60 text-[#FFF8F0] hover:bg-[#C82F1B]'
                        : 'border-[#C82F1B]/20 bg-[#FFFDFB] text-[#C82F1B] hover:bg-[#FCE8E0]'
                    }`}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div
                ref={trackRef}
                role="region"
                aria-label={dict.stories.eyebrow}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') handleCardStep(1);
                  if (e.key === 'ArrowLeft') handleCardStep(-1);
                }}
                className="overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B466]"
              >
                <motion.div
                  data-cursor="drag"
                  drag={prefersReduced ? false : 'x'}
                  dragConstraints={trackRef}
                  dragElastic={0.12}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) handleCardStep(1);
                    else if (info.offset.x > 60) handleCardStep(-1);
                  }}
                  animate={{ x: `calc(-${carouselIdx * 340}px)` }}
                  transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                  className="flex cursor-grab gap-5 active:cursor-grabbing"
                >
                  {carouselItems.map((item) => (
                    <article
                      key={item.id}
                      className={`flex w-[310px] shrink-0 flex-col justify-between rounded-2xl border p-5 sm:w-[340px] ${
                        dark
                          ? 'border-[#E5B466]/22 bg-[#7C180D]/45 text-[#FFF8F0]'
                          : 'border-[#C82F1B]/14 bg-[#FFFDFB] text-[#231917] shadow-sm'
                      }`}
                    >
                      {/* Variant: Video Story Card */}
                      {item.variant === 'video' ? (
                        <div>
                          <button
                            type="button"
                            onClick={() => setVideoModalItem(item)}
                            className="group relative block w-full overflow-hidden rounded-xl"
                            aria-label={`${dict.stories.videoPreviewTitle} - ${item.tripTitle}`}
                          >
                            <ImageWithFallback
                              src={item.photo || ''}
                              alt={item.tripTitle}
                              aspectClass="aspect-[16/10]"
                              imgClassName="transition-transform duration-500 group-hover:scale-105"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 flex items-center justify-center bg-[#2B0B08]/45 transition-colors group-hover:bg-[#2B0B08]/30"
                            >
                              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5B466] bg-[#C82F1B]/90 text-[#FFF8F0] shadow-md">
                                <Play className="ml-0.5 h-5 w-5" />
                              </span>
                            </div>
                          </button>
                          <p
                            className={`mt-3 text-sm leading-relaxed ${
                              dark ? 'text-[#FCE8E0]/90' : 'text-[#6B5A55]'
                            }`}
                          >
                            {item.quote[lang]}
                          </p>
                        </div>
                      ) : item.variant === 'whatsapp' ? (
                        /* Variant: WhatsApp Chat Bubble Layout (consented) */
                        <div>
                          <div className="mb-3 flex items-center justify-between text-xs">
                            <span
                              className={`inline-flex items-center gap-1.5 font-semibold ${
                                dark ? 'text-[#E5B466]' : 'text-[#2E7D5B]'
                              }`}
                            >
                              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>WhatsApp Chat (Consented)</span>
                            </span>
                            <span className={dark ? 'text-[#FCE8E0]/65' : 'text-[#6B5A55]'}>
                              {item.tripDate}
                            </span>
                          </div>
                          <div className="rounded-2xl rounded-tl-sm border border-[#2E7D5B]/25 bg-[#FFF8F0] p-4 text-sm leading-relaxed text-[#231917]">
                            {item.quote[lang]}
                          </div>
                        </div>
                      ) : (
                        /* Variant: Classic Editorial Quote */
                        <div>
                          <div
                            className={`text-xs font-medium ${
                              dark ? 'text-[#E5B466]' : 'text-[#C82F1B]'
                            }`}
                          >
                            {countryNameFor(item.country)} · {item.source}
                          </div>
                          <p className="mt-2.5 font-editorial text-base leading-relaxed">
                            &ldquo;{item.quote[lang]}&rdquo;
                          </p>
                        </div>
                      )}

                      <footer
                        className={`mt-5 flex items-center justify-between gap-2 border-t pt-3 text-xs ${
                          dark ? 'border-[#FFF8F0]/12' : 'border-[#C82F1B]/12'
                        }`}
                      >
                        <div>
                          <span className="block font-semibold">
                            {item.guestName} · {item.city}
                          </span>
                          <span className={dark ? 'text-[#FCE8E0]/75' : 'text-[#6B5A55]'}>
                            {item.tripTitle}
                          </span>
                        </div>
                      </footer>
                    </article>
                  ))}
                </motion.div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Video Lightbox Placeholder Modal */}
      <AnimatePresence>
        {videoModalItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={dict.stories.videoPreviewTitle}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B0B08]/85 p-4 backdrop-blur-sm"
            onClick={() => setVideoModalItem(null)}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E5B466]/30 bg-[#2B0B08] text-[#FFF8F0] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#FFF8F0]/10 px-5 py-3.5">
                <span className="text-sm font-semibold text-[#E5B466]">
                  {videoModalItem.tripTitle}
                </span>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setVideoModalItem(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FFF8F0]/20 hover:bg-[#7C180D]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6">
                <div className="relative overflow-hidden rounded-xl border border-[#E5B466]/20">
                  <ImageWithFallback
                    src={videoModalItem.photo || ''}
                    alt={videoModalItem.tripTitle}
                    aspectClass="aspect-[16/9]"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#2B0B08]/70 p-6 text-center">
                    <Play className="h-10 w-10 text-[#E5B466]" aria-hidden="true" />
                    <p className="mt-3 text-base font-semibold text-[#FFF8F0]">
                      {dict.stories.videoPreviewTitle}
                    </p>
                    <p className="mt-1 max-w-md text-xs leading-relaxed text-[#FCE8E0]/80">
                      {dict.stories.videoPreviewNote}
                    </p>
                  </div>
                </div>
                <p className="mt-4 font-editorial text-base italic text-[#FCE8E0]">
                  &ldquo;{videoModalItem.quote[lang]}&rdquo;
                </p>
                <p className="mt-2 text-xs text-[#E5B466]">
                  {videoModalItem.guestName} · {videoModalItem.city} · {videoModalItem.tripDate}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ================= SHARE YOUR STORY SUBMISSION FORM (Pending Review Only) =================
export const ShareStoryForm: React.FC = () => {
  const { lang, dict } = useApp();
  const [guestName, setGuestName] = useState('');
  const [tripTaken, setTripTaken] = useState('');
  const [country, setCountry] = useState<CountryId>('japan');
  const [storyText, setStoryText] = useState('');
  const [photoRef, setPhotoRef] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    guestName: string;
    tripTaken: string;
    status: 'pending review';
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (guestName.trim().length < 2 || storyText.trim().length < 15) {
      setError(
        lang === 'id'
          ? 'Mohon isi nama Anda dan cerita singkat minimal 15 karakter.'
          : 'Please fill in your name and a brief story (at least 15 characters).'
      );
      return;
    }
    if (!consent) {
      setError(
        lang === 'id'
          ? 'Centang kotak persetujuan agar konsultan kami dapat meninjau cerita Anda.'
          : 'Please tick the consent box so our team can review your submission.'
      );
      return;
    }

    const entry = {
      id: `pending-${Date.now()}`,
      guestName: guestName.trim(),
      tripTaken: tripTaken.trim() || country,
      country,
      story: storyText.trim(),
      photoRef: photoRef.trim() || null,
      consent: true,
      status: 'pending review' as const,
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('travajoy_submitted_stories') || '[]');
      existing.push(entry);
      localStorage.setItem('travajoy_submitted_stories', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }

    setSubmittedRecord({
      guestName: entry.guestName,
      tripTaken: entry.tripTaken,
      status: 'pending review',
    });
    setGuestName('');
    setTripTaken('');
    setStoryText('');
    setPhotoRef('');
    setConsent(false);
  };

  return (
    <div className="rounded-2xl border border-[#C82F1B]/15 bg-[#FCE8E0]/80 p-6 sm:p-8">
      <h2 className="text-2xl font-semibold text-[#231917]">{dict.stories.shareFormTitle}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B5A55]">
        {dict.stories.shareFormSubtitle}
      </p>

      {submittedRecord && (
        <div
          role="status"
          className="mt-6 rounded-xl border border-[#2E7D5B]/30 bg-[#FFFDFB] p-5 text-sm text-[#231917]"
        >
          <span className="inline-block rounded bg-[#FCE8E0] px-2.5 py-1 text-xs font-semibold text-[#C82F1B]">
            {dict.stories.pendingBadge}
          </span>
          <p className="mt-2 leading-relaxed">{dict.stories.pendingMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="story-name" className="mb-1.5 block text-xs font-semibold text-[#231917]">
              {dict.stories.fieldName} *
            </label>
            <input
              id="story-name"
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="min-h-[46px] w-full rounded-xl border border-[#C82F1B]/15 bg-white px-3.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="story-country" className="mb-1.5 block text-xs font-semibold text-[#231917]">
              {dict.tripsPage.filterDestination}
            </label>
            <select
              id="story-country"
              value={country}
              onChange={(e) => setCountry(e.target.value as CountryId)}
              className="min-h-[46px] w-full rounded-xl border border-[#C82F1B]/15 bg-white px-3.5 text-sm"
            >
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="story-trip" className="mb-1.5 block text-xs font-semibold text-[#231917]">
              {dict.stories.fieldTrip}
            </label>
            <input
              id="story-trip"
              type="text"
              value={tripTaken}
              onChange={(e) => setTripTaken(e.target.value)}
              className="min-h-[46px] w-full rounded-xl border border-[#C82F1B]/15 bg-white px-3.5 text-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor="story-body" className="mb-1.5 block text-xs font-semibold text-[#231917]">
            {dict.stories.fieldStory} *
          </label>
          <textarea
            id="story-body"
            rows={4}
            required
            value={storyText}
            onChange={(e) => setStoryText(e.target.value)}
            className="w-full rounded-xl border border-[#C82F1B]/15 bg-white p-3.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="story-photo" className="mb-1.5 block text-xs font-semibold text-[#231917]">
            {dict.stories.fieldPhoto}
          </label>
          <input
            id="story-photo"
            type="text"
            value={photoRef}
            onChange={(e) => setPhotoRef(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-[#C82F1B]/15 bg-white px-3.5 text-sm"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-3 text-sm text-[#231917]">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 accent-[#C82F1B]"
          />
          <span>{dict.stories.fieldConsent}</span>
        </label>

        {error && (
          <p role="alert" className="text-sm font-medium text-[#C82F1B]">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn-shine min-h-[48px] rounded-xl bg-[#C82F1B] px-6 py-2.5 text-sm font-semibold text-[#FFF8F0] hover:bg-[#7C180D]"
        >
          {dict.stories.submitButton}
        </button>
      </form>
    </div>
  );
};
