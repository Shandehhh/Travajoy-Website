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
import { SITE_CONFIG } from '../data/site.config';
import { GRADIENTS } from '../styles/tokens';
import { EASE_EDITORIAL, useMotionCapabilities } from '../motion/presets';
import { buildWhatsAppUrl, getTopicWhatsAppMessage } from '../utils/whatsapp';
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
        wrapper: 'border-[#C82F1B]/30 bg-[#FCE8E0] text-[#C82F1B]',
        dot: 'bg-[#C82F1B]',
        label: dict.howWeWork.actorLabels.you,
      };
    }
    if (actor === 'together') {
      return {
        wrapper: 'border-[#E5B466]/55 bg-[#2B0B08] text-[#FFF8F0]',
        dot: 'bg-[#E5B466]',
        label: dict.howWeWork.actorLabels.together,
      };
    }
    return {
      wrapper: 'border-[#C82F1B] bg-[#C82F1B] text-[#FFF8F0]',
      dot: 'bg-[#E5B466]',
      label: dict.howWeWork.actorLabels.us,
    };
  };

  return (
    <div>
      {/* 1. MAROON EDITORIAL HERO */}
      <section
        className="bg-[#2B0B08] pb-14 pt-28 text-[#FFF8F0] lg:pb-16 lg:pt-32"
        style={{ backgroundImage: GRADIENTS.darkMesh }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <EyebrowLabel tone="champagne">{dict.howWeWork.eyebrow}</EyebrowLabel>
              <h1
                className="mt-2 font-semibold leading-[1.06] text-[#FFF8F0]"
                style={{ fontSize: 'clamp(2.3rem, 4.4vw, 4rem)' }}
              >
                {dict.howWeWork.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FCE8E0]/88 sm:text-lg">
                {dict.howWeWork.subtitle}
              </p>
            </div>

            <PassportStampSVG
              topText="01 TO 09"
              centerCode="TRAVAJOY"
              bottomText="CONSULTANT LED"
              tone="champagne"
              className="hidden shrink-0 opacity-80 lg:block"
            />
          </div>
        </div>
      </section>

      <SectionDivider variant="arch" topColor="#2B0B08" bottomColor="#FFF8F0" />

      {/* 2. 9-STEP SCROLL-DRAWING VERTICAL JOURNEY */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
        <div ref={stepsContainerRef} className="relative pl-10 sm:pl-14">
          {/* Dashed background guide */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-4 top-6 w-px border-l-2 border-dashed border-[#C82F1B]/25 sm:left-6"
          />
          {/* Scroll-animated solid maroon route line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : lineScaleY,
              transformOrigin: 'top',
            }}
            className="absolute bottom-6 left-[15px] top-6 w-[2.5px] bg-[#C82F1B] sm:left-[23px]"
          />

          <ol className="space-y-6">
            {dict.howWeWork.steps.map((st, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              const actorChip = actorChipStyle(st.actor);
              const isPaymentStep = st.num === '06' || st.num === '07';

              return (
                <motion.li
                  key={st.num}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                  className="relative rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-5 shadow-sm sm:p-7"
                >
                  {/* Animated milestone node with icon */}
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReduced ? false : { scale: 0.7 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="absolute -left-10 top-6 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#C82F1B] bg-[#FFF8F0] text-[#C82F1B] shadow-sm sm:-left-[50px] sm:h-10 sm:w-10"
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </motion.span>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C82F1B]/10 pb-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-editorial tabular-nums text-lg font-semibold italic text-[#C82F1B]">
                        {st.num}
                      </span>
                      <h2 className="text-xl font-semibold text-[#231917] sm:text-2xl">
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

                      <span className="tabular-nums text-xs font-medium text-[#6B5A55]">
                        {dict.howWeWork.timingLabel}: {st.timing}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-xl bg-[#FCE8E0]/55 p-4">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C82F1B]">
                        {dict.howWeWork.whatWeDoLabel}
                      </span>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#231917]">
                        {st.whatWeDo}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#C82F1B]/10 bg-[#FFF8F0] p-4">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B5A55]">
                        {dict.howWeWork.whatYouDoLabel}
                      </span>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#231917]">
                        {st.whatYouDo}
                      </p>
                    </div>
                  </div>

                  {/* Credit card info inside DP step */}
                  {st.num === '06' && (
                    <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#C82F1B]/15 bg-[#FFF8F0] p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="text-xs leading-relaxed text-[#6B5A55]">
                        <p className="font-semibold text-[#231917]">
                          {dict.payment.howYouPayIntro}
                        </p>
                        <p className="mt-1">{SITE_CONFIG.payment.securityCopy[lang]}</p>
                      </div>
                      <CardNetworkBadges />
                    </div>
                  )}

                  {/* Last-minute edge case callout on Final Payment step */}
                  {isPaymentStep && st.num === '07' && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#B7791F]/35 bg-[#FEF8EC] p-3.5 text-xs leading-relaxed text-[#231917]">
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
      <SectionDivider variant="arch" topColor="#FFF8F0" bottomColor="#FCE8E0" />
      <section className="bg-[#FCE8E0] py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Payment Timeline Milestone Bar */}
          <div className="rounded-2xl border border-[#C82F1B]/15 bg-[#FFFDFB] p-6 shadow-sm sm:p-8">
            <EyebrowLabel>{dict.payment.stripTitle}</EyebrowLabel>
            <h2 className="mt-1.5 text-2xl font-semibold text-[#231917]">
              {dict.howWeWork.timelineTitle}
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-5">
              {dict.howWeWork.timelineMilestones.map((label, idx) => (
                <div
                  key={idx}
                  className="relative flex flex-col justify-between rounded-xl border border-[#C82F1B]/14 bg-[#FFF8F0] p-4"
                >
                  <span className="font-editorial tabular-nums text-xs font-semibold italic text-[#C82F1B]">
                    0{idx + 1}
                  </span>
                  <span className="mt-2 text-sm font-semibold text-[#231917]">{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-[#C82F1B]/12 pt-5 text-xs text-[#6B5A55] sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p>{SITE_CONFIG.payment.surchargeNote[lang]}</p>
                <p>{SITE_CONFIG.payment.installmentsNote[lang]}</p>
                <p>{SITE_CONFIG.payment.currencyNote[lang]}</p>
              </div>
              <CardNetworkBadges />
            </div>
          </div>

          {/* Interactive Payment Date Calculator */}
          <div className="mt-8 rounded-2xl border border-[#E5B466]/30 bg-[#2B0B08] p-6 text-[#FFF8F0] shadow-xl sm:p-8">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <EyebrowLabel tone="champagne">
                  {lang === 'id' ? 'Simulasi Tanggal' : 'Date Planner'}
                </EyebrowLabel>
                <h2 className="mt-2 text-2xl font-semibold text-[#FFF8F0]">
                  {dict.howWeWork.calculatorTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#FCE8E0]/80">
                  {dict.howWeWork.calculatorSubtitle}
                </p>

                <div className="mt-5">
                  <label
                    htmlFor="calc-departure-date"
                    className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E5B466]"
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{dict.howWeWork.calculatorDateLabel}</span>
                  </label>
                  <input
                    id="calc-departure-date"
                    type="date"
                    value={departureDateStr}
                    onChange={(e) => setDepartureDateStr(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-[#E5B466]/40 bg-[#7C180D] px-4 text-sm font-semibold text-[#FFF8F0]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                {calcResult && calcResult.isPast ? (
                  <div
                    role="status"
                    className="rounded-xl border border-[#B7791F]/50 bg-[#7C180D]/70 p-6 text-sm text-[#FCE8E0]"
                  >
                    {dict.howWeWork.calculatorPastMsg}
                  </div>
                ) : calcResult && calcResult.isUnder30Days ? (
                  <div
                    role="status"
                    className="space-y-4 rounded-xl border border-[#E5B466]/45 bg-[#7C180D]/75 p-6"
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#E5B466]"
                        aria-hidden="true"
                      />
                      <p className="text-sm font-medium leading-relaxed text-[#FFF8F0]">
                        {dict.howWeWork.calculatorUrgentMsg}
                      </p>
                    </div>
                    <div className="border-t border-[#FFF8F0]/15 pt-4">
                      <span className="block text-xs uppercase tracking-wider text-[#E5B466]">
                        {dict.howWeWork.calculatorZoomLabel}
                      </span>
                      <p className="tabular-nums mt-1 text-base font-semibold text-[#FFF8F0]">
                        {lang === 'id'
                          ? 'Segera dijadwalkan sebelum terbang'
                          : 'Scheduled immediately once bookings are confirmed'}
                      </p>
                    </div>
                  </div>
                ) : calcResult ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#E5B466]/30 bg-[#7C180D]/70 p-5">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#E5B466]">
                        {dict.howWeWork.calculatorPaymentLabel}
                      </span>
                      <p className="tabular-nums mt-2 font-editorial text-2xl font-semibold text-[#FFF8F0]">
                        {calcResult.finalPayFormatted}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#E5B466]/30 bg-[#7C180D]/70 p-5">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#E5B466]">
                        {dict.howWeWork.calculatorZoomLabel}
                      </span>
                      <p className="tabular-nums mt-2 font-editorial text-lg font-semibold leading-snug text-[#FFF8F0]">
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
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[#C82F1B] px-6 py-3 text-base font-semibold text-[#FFF8F0] shadow-md hover:bg-[#7C180D]"
            >
              <span>{dict.common.planMyTrip}</span>
              <ArrowRight className="h-4 w-4 text-[#E5B466]" aria-hidden="true" />
            </MagneticButton>
            <a
              href={buildWhatsAppUrl(getTopicWhatsAppMessage(lang, 'tailor'))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center rounded-xl border border-[#C82F1B] bg-[#FFFDFB] px-6 py-3 text-base font-medium text-[#C82F1B] hover:bg-[#FFF8F0]"
            >
              {dict.common.chatWithUs}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
