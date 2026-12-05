import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  FileCheck,
  Headphones,
  MessageSquare,
  PhoneCall,
  RefreshCw,
  Users,
  Video,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import { IMAGES } from '../data/images';
import { SITE_CONFIG } from '../data/site.config';
import { GRADIENTS } from '../styles/tokens';
import { EASE_EDITORIAL, useMotionCapabilities } from '../motion/presets';
import { buildWhatsAppUrl, getTopicWhatsAppMessage } from '../utils/whatsapp';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  EyebrowLabel,
  MagneticButton,
  PassportStampSVG,
  SectionDivider,
} from '../components/Motifs';
import { CardNetworkBadges } from '../components/PaymentInfo';

const STEP_ICONS = [
  ClipboardList,
  PhoneCall,
  FileCheck,
  Video,
  RefreshCw,
  CreditCard,
  CheckCircle2,
  Users,
  Headphones,
];

function formatDateInputValue(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const HowWeWorkPage: React.FC = () => {
  const { lang, dict, navigate, toUrl, updateSeo } = useApp();
  const { prefersReduced } = useMotionCapabilities();

  useEffect(() => {
    updateSeo({
      title: `${dict.howWeWork.title} | TRAVAJOY`,
      description: dict.howWeWork.subtitle,
    });
  }, [dict.howWeWork.title, dict.howWeWork.subtitle, updateSeo]);

  // Vertical scroll-drawing timeline ref
  const stepsContainerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stepsContainerRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Payment Date Calculator state (default: 75 days from today)
  const [departureDateStr, setDepartureDateStr] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 75);
    return formatDateInputValue(d);
  });

  const calcResult = useMemo(() => {
    if (!departureDateStr) return null;
    const [y, m, d] = departureDateStr.split('-').map(Number);
    if (!y || !m || !d) return null;

    const departure = new Date(y, m - 1, d);
    const today = new Date();
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const diffDays = Math.round(
      (departure.getTime() - todayStart.getTime()) / (1000 * 60 * 60 * 24)
    );

    const finalPayDate = new Date(departure);
    finalPayDate.setDate(finalPayDate.getDate() - SITE_CONFIG.workflow.finalPaymentDaysBefore);

    const zoomStart = new Date(departure);
    zoomStart.setDate(zoomStart.getDate() - 14);
    const zoomEnd = new Date(departure);
    zoomEnd.setDate(zoomEnd.getDate() - 7);

    const fmtLocale = lang === 'id' ? 'id-ID' : 'en-US';
    const formatter = new Intl.DateTimeFormat(fmtLocale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    return {
      isPast: diffDays < 0,
      isUnder30Days: diffDays >= 0 && diffDays < 30,
      diffDays,
      finalPayFormatted: formatter.format(finalPayDate),
      zoomRangeFormatted: `${formatter.format(zoomStart)} - ${formatter.format(zoomEnd)}`,
    };
  }, [departureDateStr, lang]);

  const actorChipStyle = (actor: string) => {
    if (actor === 'you') {
      return {
        wrapper: 'border-[#CC2E18]/30 bg-[#F3F4F6] text-[#CC2E18]',
        dot: 'bg-[#CC2E18]',
        label: dict.howWeWork.actorLabels.you,
      };
    }
    if (actor === 'together') {
      return {
        wrapper: 'border-[#FF8A75]/55 bg-[#121316] text-[#FAFAFA]',
        dot: 'bg-[#FF8A75]',
        label: dict.howWeWork.actorLabels.together,
      };
    }
    return {
      wrapper: 'border-[#CC2E18] bg-[#CC2E18] text-[#FAFAFA]',
      dot: 'bg-[#FF8A75]',
      label: dict.howWeWork.actorLabels.us,
    };
  };

  const phaseGallery = [
    {
      num: '01 - 03',
      src: IMAGES.editorialDesk,
      title: lang === 'id' ? 'Brief & Kurasi Rute Nyata' : 'Brief & Real Route Research',
      caption:
        lang === 'id'
          ? 'Konsultan mengecek jarak stasiun, jam kereta, dan hotel sebelum menyusun draf.'
          : 'Your planner verifies station walks, rail times, and hotel pacing upfront.',
    },
    {
      num: '04 - 06',
      src: IMAGES.europe,
      title: lang === 'id' ? 'Presentasi Zoom & Kunci Booking' : 'Live Zoom Review & Lock',
      caption:
        lang === 'id'
          ? 'Rute dibahas baris demi baris lewat Zoom dan direvisi sampai mantap sebelum DP.'
          : 'We walk through every day live on Zoom and adjust freely before any deposit.',
    },
    {
      num: '07 - 09',
      src: IMAGES.campervanNz,
      title: lang === 'id' ? 'Pra-Berangkat & Tim Siaga' : 'Briefing & Standby Care',
      caption:
        lang === 'id'
          ? 'Pengecekan dokumen lengkap sebelum terbang plus bantuan WhatsApp selama trip.'
          : 'Final pre-flight document check plus responsive WhatsApp help while abroad.',
    },
  ];

  const stepPhotoMap: Record<string, { src: string; alt: { id: string; en: string } }> = {
    '01': {
      src: IMAGES.editorialDesk,
      alt: {
        id: 'Meja kerja konsultan Travajoy dengan peta dan rencana perjalanan',
        en: 'Travajoy consultant desk with route maps and itinerary notes',
      },
    },
    '04': {
      src: IMAGES.japan,
      alt: {
        id: 'Presentasi rute perjalanan kota dan jalur kereta di Jepang',
        en: 'City route and rail planning preview for Japan',
      },
    },
    '07': {
      src: IMAGES.southKorea,
      alt: {
        id: 'Persiapan akhir perjalanan dan verifikasi akomodasi di Korea Selatan',
        en: 'Final accommodation and schedule verification for South Korea',
      },
    },
    '09': {
      src: IMAGES.culinaryJapan,
      alt: {
        id: 'Pendampingan tim Travajoy selama tamu menikmati perjalanan di lapangan',
        en: 'Travajoy standby support while guests explore on the ground',
      },
    },
  };

  return (
    <div>
      {/* 1. PHOTOGRAPHIC EDITORIAL HERO (Zero dark hairline beneath arch) */}
      <section className="relative overflow-hidden bg-[#121316] text-[#FAFAFA]">
        <img
          src={IMAGES.editorialDesk}
          alt={
            lang === 'id'
              ? 'Meja kerja konsultan Travajoy menyusun peta dan itinerary'
              : 'Travajoy consultant planning table with maps and itinerary notes'
          }
          loading="eager"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: GRADIENTS.maroonHeroOverlay }}
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 lg:pb-14 lg:pt-32">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <EyebrowLabel tone="champagne">{dict.howWeWork.eyebrow}</EyebrowLabel>
              <h1
                className="mt-2 font-semibold leading-[1.06] text-[#FAFAFA]"
                style={{ fontSize: 'clamp(2.3rem, 4.4vw, 4rem)' }}
              >
                {dict.howWeWork.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3F4F6]/90 sm:text-lg">
                {dict.howWeWork.subtitle}
              </p>
            </div>

            <PassportStampSVG
              topText="01 TO 09"
              centerCode="TRAVAJOY"
              bottomText="CONSULTANT LED"
              tone="champagne"
              className="hidden shrink-0 opacity-85 lg:block"
            />
          </div>
        </div>

        <SectionDivider
          variant="arch"
          topColor="transparent"
          bottomColor="#FAFAFA"
          className="relative z-10"
        />
      </section>

      {/* 2. VISUAL 3-PHASE STRIP + 9-STEP SCROLL-DRAWING VERTICAL JOURNEY */}
      <section className="mx-auto max-w-5xl px-4 pb-12 pt-8 sm:px-6 lg:pb-16 lg:pt-10">
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {phaseGallery.map((phase) => (
            <div
              key={phase.num}
              className="overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#FFFFFF] shadow-sm"
            >
              <ImageWithFallback
                src={phase.src}
                alt={phase.title}
                aspectClass="aspect-[16/10]"
              />
              <div className="p-4">
                <span className="font-editorial tabular-nums text-xs font-semibold italic text-[#CC2E18]">
                  {phase.num}
                </span>
                <h2 className="mt-0.5 text-sm font-semibold text-[#111111]">{phase.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5A5F66]">{phase.caption}</p>
              </div>
            </div>
          ))}
        </div>

        <div ref={stepsContainerRef} className="relative pl-10 sm:pl-14">
          {/* Dashed background guide */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-4 top-6 w-px border-l-2 border-dashed border-[#CC2E18]/25 sm:left-6"
          />
          {/* Scroll-animated solid maroon route line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : lineScaleY,
              transformOrigin: 'top',
            }}
            className="absolute bottom-6 left-[15px] top-6 w-[2.5px] bg-[#CC2E18] sm:left-[23px]"
          />

          <ol className="space-y-6">
            {dict.howWeWork.steps.map((st, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              const actorChip = actorChipStyle(st.actor);
              const isPaymentStep = st.num === '06' || st.num === '07';
              const stepPhoto = stepPhotoMap[st.num];

              return (
                <motion.li
                  key={st.num}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                  className="relative rounded-2xl border border-[#CC2E18]/14 bg-[#FFFFFF] p-5 shadow-sm sm:p-7"
                >
                  {/* Animated milestone node with icon */}
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReduced ? false : { scale: 0.7 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="absolute -left-10 top-6 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#CC2E18] bg-[#FAFAFA] text-[#CC2E18] shadow-sm sm:-left-[50px] sm:h-10 sm:w-10"
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </motion.span>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CC2E18]/10 pb-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-editorial tabular-nums text-lg font-semibold italic text-[#CC2E18]">
                        {st.num}
                      </span>
                      <h2 className="text-xl font-semibold text-[#111111] sm:text-2xl">
                        {st.title}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* Two-tone actor chip (with text, never color alone) */}
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${actorChip.wrapper}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${actorChip.dot}`}
                        />
                        <span>{actorChip.label}</span>
                      </span>

                      <span className="tabular-nums text-xs font-medium text-[#5A5F66]">
                        {dict.howWeWork.timingLabel}: {st.timing}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`mt-4 grid grid-cols-1 gap-4 ${
                      stepPhoto ? 'lg:grid-cols-12 lg:items-stretch' : 'md:grid-cols-2'
                    }`}
                  >
                    <div
                      className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
                        stepPhoto ? 'lg:col-span-8' : 'md:col-span-2'
                      }`}
                    >
                      <div className="rounded-xl bg-[#F3F4F6]/55 p-4">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CC2E18]">
                          {dict.howWeWork.whatWeDoLabel}
                        </span>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#111111]">
                          {st.whatWeDo}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#CC2E18]/10 bg-[#FAFAFA] p-4">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5A5F66]">
                          {dict.howWeWork.whatYouDoLabel}
                        </span>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#111111]">
                          {st.whatYouDo}
                        </p>
                      </div>
                    </div>

                    {stepPhoto && (
                      <div className="overflow-hidden rounded-xl lg:col-span-4">
                        <ImageWithFallback
                          src={stepPhoto.src}
                          alt={stepPhoto.alt[lang]}
                          aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto"
                        />
                      </div>
                    )}
                  </div>

                  {/* Credit card info inside DP step */}
                  {st.num === '06' && (
                    <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#CC2E18]/15 bg-[#FAFAFA] p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="text-xs leading-relaxed text-[#5A5F66]">
                        <p className="font-semibold text-[#111111]">
                          {dict.payment.howYouPayIntro}
                        </p>
                        <p className="mt-1">{SITE_CONFIG.payment.securityCopy[lang]}</p>
                      </div>
                      <CardNetworkBadges />
                    </div>
                  )}

                  {/* Last-minute edge case callout on Final Payment step */}
                  {isPaymentStep && st.num === '07' && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#B7791F]/35 bg-[#FEF8EC] p-3.5 text-xs leading-relaxed text-[#111111]">
                      <AlertTriangle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B7791F]"
                        aria-hidden="true"
                      />
                      <span>{dict.howWeWork.lastMinuteAlert}</span>
                    </div>
                  )}
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 3. PAYMENT TIMELINE BAR & INTERACTIVE PAYMENT DATE CALCULATOR (Rose-100 Band) */}
      <SectionDivider variant="arch" topColor="#FAFAFA" bottomColor="#F3F4F6" />
      <section className="bg-[#F3F4F6] py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Payment Timeline Milestone Bar */}
          <div className="rounded-2xl border border-[#CC2E18]/15 bg-[#FFFFFF] p-6 shadow-sm sm:p-8">
            <EyebrowLabel>{dict.payment.stripTitle}</EyebrowLabel>
            <h2 className="mt-1.5 text-2xl font-semibold text-[#111111]">
              {dict.howWeWork.timelineTitle}
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-5">
              {dict.howWeWork.timelineMilestones.map((label, idx) => (
                <div
                  key={idx}
                  className="relative flex flex-col justify-between rounded-xl border border-[#CC2E18]/14 bg-[#FAFAFA] p-4"
                >
                  <span className="font-editorial tabular-nums text-xs font-semibold italic text-[#CC2E18]">
                    0{idx + 1}
                  </span>
                  <span className="mt-2 text-sm font-semibold text-[#111111]">{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-[#CC2E18]/12 pt-5 text-xs text-[#5A5F66] sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p>{SITE_CONFIG.payment.surchargeNote[lang]}</p>
                <p>{SITE_CONFIG.payment.installmentsNote[lang]}</p>
                <p>{SITE_CONFIG.payment.currencyNote[lang]}</p>
              </div>
              <CardNetworkBadges />
            </div>
          </div>

          {/* Interactive Payment Date Calculator */}
          <div className="mt-8 rounded-2xl border border-[#FF8A75]/30 bg-[#121316] p-6 text-[#FAFAFA] shadow-xl sm:p-8">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <EyebrowLabel tone="champagne">
                  {lang === 'id' ? 'Simulasi Tanggal' : 'Date Planner'}
                </EyebrowLabel>
                <h2 className="mt-2 text-2xl font-semibold text-[#FAFAFA]">
                  {dict.howWeWork.calculatorTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#F3F4F6]/80">
                  {dict.howWeWork.calculatorSubtitle}
                </p>

                <div className="mt-5">
                  <label
                    htmlFor="calc-departure-date"
                    className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF8A75]"
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{dict.howWeWork.calculatorDateLabel}</span>
                  </label>
                  <input
                    id="calc-departure-date"
                    type="date"
                    value={departureDateStr}
                    onChange={(e) => setDepartureDateStr(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-[#FF8A75]/40 bg-[#1B1E24] px-4 text-sm font-semibold text-[#FAFAFA]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                {calcResult && calcResult.isPast ? (
                  <div
                    role="status"
                    className="rounded-xl border border-[#B7791F]/50 bg-[#1B1E24]/70 p-6 text-sm text-[#F3F4F6]"
                  >
                    {dict.howWeWork.calculatorPastMsg}
                  </div>
                ) : calcResult && calcResult.isUnder30Days ? (
                  <div
                    role="status"
                    className="space-y-4 rounded-xl border border-[#FF8A75]/45 bg-[#1B1E24]/75 p-6"
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8A75]"
                        aria-hidden="true"
                      />
                      <p className="text-sm font-medium leading-relaxed text-[#FAFAFA]">
                        {dict.howWeWork.calculatorUrgentMsg}
                      </p>
                    </div>
                    <div className="border-t border-[#FAFAFA]/15 pt-4">
                      <span className="block text-xs uppercase tracking-wider text-[#FF8A75]">
                        {dict.howWeWork.calculatorZoomLabel}
                      </span>
                      <p className="tabular-nums mt-1 text-base font-semibold text-[#FAFAFA]">
                        {lang === 'id'
                          ? 'Segera dijadwalkan sebelum terbang'
                          : 'Scheduled immediately once bookings are confirmed'}
                      </p>
                    </div>
                  </div>
                ) : calcResult ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#FF8A75]/30 bg-[#1B1E24]/70 p-5">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#FF8A75]">
                        {dict.howWeWork.calculatorPaymentLabel}
                      </span>
                      <p className="tabular-nums mt-2 font-editorial text-2xl font-semibold text-[#FAFAFA]">
                        {calcResult.finalPayFormatted}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#FF8A75]/30 bg-[#1B1E24]/70 p-5">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#FF8A75]">
                        {dict.howWeWork.calculatorZoomLabel}
                      </span>
                      <p className="tabular-nums mt-2 font-editorial text-lg font-semibold leading-snug text-[#FAFAFA]">
                        {calcResult.zoomRangeFormatted}
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Closing CTA */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              href={toUrl('rancang-trip')}
              onClick={(e) => {
                e.preventDefault();
                navigate('rancang-trip');
              }}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[#CC2E18] px-6 py-3 text-base font-semibold text-[#FAFAFA] shadow-md hover:bg-[#1B1E24]"
            >
              <span>{dict.common.planMyTrip}</span>
              <ArrowRight className="h-4 w-4 text-[#FF8A75]" aria-hidden="true" />
            </MagneticButton>
            <a
              href={buildWhatsAppUrl(getTopicWhatsAppMessage(lang, 'tailor'))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center rounded-xl border border-[#CC2E18] bg-[#FFFFFF] px-6 py-3 text-base font-medium text-[#CC2E18] hover:bg-[#FAFAFA]"
            >
              {dict.common.chatWithUs}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
