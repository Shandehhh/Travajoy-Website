import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Minus, Plus, Plane } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import { CountryId } from '../types/travel';
import {
  SPRING_INTERACTIVE,
  stepSlideVariants,
  useMotionCapabilities,
} from '../motion/presets';
import { buildWhatsAppUrl, getCustomTripWhatsAppMessage } from '../utils/whatsapp';
import {
  EyebrowLabel,
  MagneticButton,
  PassportStampSVG,
} from '../components/Motifs';

interface CustomTripDraft {
  destinations: CountryId[];
  monthOrDate: string;
  days: number;
  adults: number;
  children: number;
  childAges: string;
  budget: string;
  pace: string;
  hotelTier: string;
  interests: string[];
  name: string;
  whatsapp: string;
  email: string;
  notes: string;
}

const STORAGE_KEY = 'travajoy_custom_trip_draft';
const PREFILL_KEY = 'travajoy_idea_prefill';

const BUDGET_OPTIONS_ID = [
  'Rp 20 - 30 juta / orang',
  'Rp 31 - 45 juta / orang',
  'Rp 46 - 65 juta / orang',
  'Di atas Rp 65 juta / orang',
];

const BUDGET_OPTIONS_EN = [
  'IDR 20 - 30M / person',
  'IDR 31 - 45M / person',
  'IDR 46 - 65M / person',
  'Above IDR 65M / person',
];

const MONTH_CHIPS_ID = [
  'Q1 (Jan - Mar 2027)',
  'Musim Semi (Apr - Mei 2027)',
  'Libur Sekolah (Jun - Jul 2027)',
  'Musim Gugur (Sep - Nov 2027)',
  'Akhir Tahun (Des 2027)',
  'Tanggal sudah pasti (tulis di bawah)',
];

const MONTH_CHIPS_EN = [
  'Q1 (Jan - Mar 2027)',
  'Spring (Apr - May 2027)',
  'School Holiday (Jun - Jul 2027)',
  'Autumn (Sep - Nov 2027)',
  'Year-End (Dec 2027)',
  'Exact dates in mind (type below)',
];

export const CustomTripPage: React.FC = () => {
  const { lang, dict, navigate, updateSeo } = useApp();
  const { prefersReduced } = useMotionCapabilities();

  const [step, setStep] = useState<number>(1); // 1..5, 6 = review
  const [direction, setDirection] = useState<number>(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [fieldError, setFieldError] = useState('');

  const [draft, setDraft] = useState<CustomTripDraft>(() => {
    const base: CustomTripDraft = {
      destinations: [],
      monthOrDate: '',
      days: 8,
      adults: 2,
      children: 0,
      childAges: '',
      budget: '',
      pace: 'balanced',
      hotelTier: 'comfort',
      interests: [],
      name: '',
      whatsapp: '',
      email: '',
      notes: '',
    };
    try {
      const prefillRaw = localStorage.getItem(PREFILL_KEY);
      if (prefillRaw) {
        const p = JSON.parse(prefillRaw);
        localStorage.removeItem(PREFILL_KEY);
        return {
          ...base,
          destinations: p.destination ? [p.destination] : [],
          days: p.days || 8,
          budget: p.budget || '',
          pace: p.pace || 'balanced',
          interests: Array.isArray(p.interests) ? p.interests : [],
        };
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...base, ...JSON.parse(saved) };
    } catch {
      // ignore
    }
    return base;
  });

  useEffect(() => {
    if (!submitted) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
      } catch {
        // ignore
      }
    }
  }, [draft, submitted]);

  useEffect(() => {
    updateSeo({
      title: lang === 'id' ? 'Rancang Trip Tailor-Made | TRAVAJOY' : 'Plan My Tailor-Made Trip | TRAVAJOY',
      description: dict.customForm.subtitle,
    });
  }, [lang, dict.customForm.subtitle, updateSeo]);

  const toggleDestination = (id: CountryId) => {
    setFieldError('');
    setDraft((prev) => ({
      ...prev,
      destinations: prev.destinations.includes(id)
        ? prev.destinations.filter((d) => d !== id)
        : [...prev.destinations, id],
    }));
  };

  const toggleInterest = (label: string) => {
    setDraft((prev) => ({
      ...prev,
      interests: prev.interests.includes(label)
        ? prev.interests.filter((x) => x !== label)
        : [...prev.interests, label],
    }));
  };

  const validateStep = (s: number): boolean => {
    setFieldError('');
    if (s === 1 && draft.destinations.length === 0) {
      setFieldError(
        lang === 'id'
          ? 'Pilih minimal satu negara tujuan untuk lanjut.'
          : 'Please pick at least one destination to continue.'
      );
      return false;
    }
    if (s === 2 && draft.monthOrDate.trim().length < 2) {
      setFieldError(
        lang === 'id'
          ? 'Pilih atau tulis perkiraan bulan keberangkatan Anda.'
          : 'Please select or enter an approximate month or date.'
      );
      return false;
    }
    if (s === 3 && !draft.budget) {
      setFieldError(
        lang === 'id'
          ? 'Pilih perkiraan rentang budget per orang agar rute kami realistis.'
          : 'Please choose an approximate budget range per person.'
      );
      return false;
    }
    if (s === 5) {
      if (draft.name.trim().length < 2) {
        setFieldError(
          lang === 'id' ? 'Mohon masukkan nama Anda.' : 'Please enter your name.'
        );
        return false;
      }
      if (draft.whatsapp.replace(/\D/g, '').length < 8) {
        setFieldError(
          lang === 'id'
            ? 'Mohon isi nomor WhatsApp yang aktif.'
            : 'Please enter a valid WhatsApp number.'
        );
        return false;
      }
    }
    return true;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setDirection(1);
    setStep((s) => Math.min(6, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setFieldError('');
    setDirection(-1);
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToStep = (targetStep: number) => {
    setFieldError('');
    setDirection(targetStep >= step ? 1 : -1);
    setStep(targetStep);
  };

  const handleFinalSubmit = async () => {
    setSubmitError('');
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setSubmitError(dict.customForm.errorMessage);
      return;
    }
    setSubmitted(true);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const destNames = draft.destinations.map(
    (id) => DESTINATIONS.find((d) => d.id === id)?.name[lang] || id
  );

  const waUrl = buildWhatsAppUrl(
    getCustomTripWhatsAppMessage(lang, {
      name: draft.name,
      destinations: destNames,
      month: draft.monthOrDate,
      days: draft.days,
      adults: draft.adults,
      children: draft.children,
      budget: draft.budget,
    })
  );

  if (submitted) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="relative overflow-hidden rounded-2xl border border-[#C82F1B]/20 bg-[#FFFDFB] p-6 shadow-md sm:p-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div>
              <div className="flex items-center gap-3 text-[#2E7D5B]">
                <CheckCircle2 className="h-7 w-7 shrink-0" />
                <h1 className="text-2xl font-semibold text-[#231917] sm:text-3xl">
                  {dict.customForm.successTitle}
                </h1>
              </div>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-[#6B5A55]">
                {dict.customForm.successMessage}
              </p>
            </div>

            <PassportStampSVG
              topText="TRAVAJOY BRIEF"
              centerCode="RECEIVED"
              bottomText="FIT CONSULTANT"
              tone="maroon"
              animated={!prefersReduced}
              className="shrink-0 opacity-85"
            />
          </div>

          <dl className="mt-6 divide-y divide-[#C82F1B]/12 rounded-xl bg-[#FCE8E0]/70 px-5 py-2 text-sm">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#6B5A55]">{dict.customForm.nameLabel}</dt>
              <dd className="text-right font-semibold text-[#231917]">{draft.name}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#6B5A55]">{dict.tripsPage.filterDestination}</dt>
              <dd className="text-right font-medium text-[#231917]">{destNames.join(', ')}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#6B5A55]">{dict.customForm.monthLabel}</dt>
              <dd className="tabular-nums text-right text-[#231917]">
                {draft.monthOrDate} ({draft.days} {dict.common.days})
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#6B5A55]">{dict.customForm.budgetLabel}</dt>
              <dd className="tabular-nums text-right font-semibold text-[#C82F1B]">{draft.budget}</dd>
            </div>
          </dl>

          <div className="mt-8">
            <h2 className="text-xl font-semibold text-[#231917]">
              {dict.openTrips.join.nextStepsTitle}
            </h2>
            <ol className="mt-4 space-y-3">
              {dict.customForm.nextSteps.map((st, idx) => (
                <li
                  key={idx}
                  className="rounded-xl border border-[#C82F1B]/12 bg-[#FFF8F0] p-4"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C82F1B]">
                    {st.time}
                  </span>
                  <h3 className="mt-0.5 font-sans text-sm font-semibold text-[#231917]">
                    {st.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#6B5A55]">{st.desc}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#C82F1B] px-6 py-3 text-base font-medium text-[#FFF8F0] shadow-sm hover:bg-[#7C180D]"
            >
              {dict.customForm.waCta}
            </MagneticButton>
            <button
              type="button"
              onClick={() => navigate('paket')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#C82F1B] px-5 py-3 text-sm font-medium text-[#C82F1B]"
            >
              {dict.common.viewAllTrips}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const budgetChoices = lang === 'id' ? BUDGET_OPTIONS_ID : BUDGET_OPTIONS_EN;
  const monthChips = lang === 'id' ? MONTH_CHIPS_ID : MONTH_CHIPS_EN;
  const planeProgressPct = Math.min(100, ((Math.min(step, 6) - 1) / 5) * 100);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <EyebrowLabel>Tailor-Made Brief</EyebrowLabel>
      <h1
        className="mt-2 font-semibold text-[#231917]"
        style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3rem)' }}
      >
        {dict.customForm.title}
      </h1>
      <p className="mt-2.5 text-base text-[#6B5A55]">{dict.customForm.subtitle}</p>

      {/* Dotted Flight Route Progress Bar with Moving Airplane */}
      <div className="mt-8">
        <div className="flex items-center justify-between text-xs font-semibold text-[#C82F1B]">
          <span className="tabular-nums">
            {step <= 5
              ? dict.customForm.stepOf
                  .replace('{current}', String(step))
                  .replace('{total}', '5')
              : dict.customForm.reviewTitle}
          </span>
          <span className="tabular-nums">{Math.round((Math.min(step, 5) / 5) * 100)}%</span>
        </div>

        <div className="relative mt-4 flex items-center justify-between">
          {/* Dotted track */}
          <div
            aria-hidden="true"
            className="absolute left-3 right-3 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-[#C82F1B]/25"
          />
          {/* Solid fill */}
          <div aria-hidden="true" className="absolute left-3 right-3 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden">
            <motion.div
              style={{ transformOrigin: 'left' }}
              initial={false}
              animate={{ scaleX: planeProgressPct / 100 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full bg-[#C82F1B]"
            />
          </div>

          {/* 6 Stops (Steps 1-5 + Review) */}
          {[1, 2, 3, 4, 5, 6].map((idx) => {
            const passed = idx < step;
            const current = idx === step;
            return (
              <div key={idx} className="relative z-10 flex flex-col items-center">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors ${
                    current
                      ? 'border-[#E5B466] bg-[#C82F1B] text-[#FFF8F0] shadow-md'
                      : passed
                      ? 'border-[#C82F1B] bg-[#C82F1B] text-[#FFF8F0]'
                      : 'border-[#C82F1B]/30 bg-[#FFF8F0] text-[#6B5A55]'
                  }`}
                >
                  {current ? (
                    <Plane className="h-3.5 w-3.5 text-[#E5B466]" aria-hidden="true" />
                  ) : passed ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    idx
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Direction-Aware Animated Step Container */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-[#C82F1B]/15 bg-[#FFFDFB] p-6 shadow-sm sm:p-8">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={prefersReduced ? undefined : stepSlideVariants}
            initial={prefersReduced ? false : 'enter'}
            animate="center"
            exit={prefersReduced ? undefined : 'exit'}
          >
            {/* STEP 1: Destinations */}
            {step === 1 && (
              <div>
                <h2 className="text-2xl font-semibold text-[#231917]">
                  {dict.customForm.step1Title}
                </h2>
                <p className="mt-1 text-sm text-[#6B5A55]">{dict.customForm.step1Hint}</p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {DESTINATIONS.map((d) => {
                    const selected = draft.destinations.includes(d.id);
                    return (
                      <motion.button
                        key={d.id}
                        type="button"
                        aria-pressed={selected}
                        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                        transition={SPRING_INTERACTIVE}
                        onClick={() => toggleDestination(d.id)}
                        className={`flex min-h-[78px] items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors ${
                          selected
                            ? 'border-[#C82F1B] bg-[#FCE8E0] text-[#C82F1B]'
                            : 'border-[#C82F1B]/15 bg-[#FFF8F0] text-[#231917] hover:bg-[#FCE8E0]/50'
                        }`}
                      >
                        <div>
                          <span className="block text-base font-semibold">{d.name[lang]}</span>
                          <span className="mt-0.5 block text-xs text-[#6B5A55]">
                            {d.tagline[lang]}
                          </span>
                        </div>
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-[#C82F1B] bg-[#C82F1B] text-[#FFF8F0]'
                              : 'border-[#C82F1B]/25 bg-white'
                          }`}
                        >
                          {selected && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: When & Duration */}
            {step === 2 && (
              <div>
                <h2 className="text-2xl font-semibold text-[#231917]">
                  {dict.customForm.step2Title}
                </h2>

                <div className="mt-6">
                  <span className="mb-2.5 block text-sm font-medium text-[#231917]">
                    {dict.customForm.monthLabel} *
                  </span>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {monthChips.map((chip) => {
                      const active = draft.monthOrDate === chip;
                      return (
                        <motion.button
                          key={chip}
                          type="button"
                          whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                          transition={SPRING_INTERACTIVE}
                          onClick={() => {
                            setFieldError('');
                            setDraft((d) => ({ ...d, monthOrDate: chip }));
                          }}
                          className={`min-h-[48px] rounded-xl border px-4 py-2.5 text-left text-sm font-medium ${
                            active
                              ? 'border-[#C82F1B] bg-[#FCE8E0] text-[#C82F1B]'
                              : 'border-[#C82F1B]/15 bg-[#FFF8F0] text-[#231917]'
                          }`}
                        >
                          {chip}
                        </motion.button>
                      );
                    })}
                  </div>

                  <label
                    htmlFor="custom-month-input"
                    className="mt-4 block text-xs font-medium text-[#6B5A55]"
                  >
                    {lang === 'id'
                      ? 'Atau tulis tanggal spesifik (misal: 10 - 18 Oktober 2027)'
                      : 'Or type specific dates (e.g. Oct 10 - 18, 2027)'}
                  </label>
                  <input
                    id="custom-month-input"
                    type="text"
                    value={draft.monthOrDate}
                    onChange={(e) => {
                      setFieldError('');
                      setDraft((d) => ({ ...d, monthOrDate: e.target.value }));
                    }}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#C82F1B]/15 bg-white px-4 text-sm"
                  />
                </div>

                <div className="mt-8">
                  <div className="flex items-center justify-between">
                    <label htmlFor="custom-days" className="text-sm font-medium text-[#231917]">
                      {dict.customForm.durationLabel}
                    </label>
                    <span className="tabular-nums text-lg font-semibold text-[#C82F1B]">
                      {draft.days} {dict.common.days}
                    </span>
                  </div>
                  <input
                    id="custom-days"
                    type="range"
                    min={5}
                    max={14}
                    value={draft.days}
                    onChange={(e) => setDraft((d) => ({ ...d, days: Number(e.target.value) }))}
                    className="mt-3 h-2 w-full accent-[#C82F1B]"
                  />
                  <div className="mt-1 flex justify-between text-xs text-[#6B5A55]">
                    <span>5 {dict.common.days}</span>
                    <span>10 {dict.common.days}</span>
                    <span>14 {dict.common.days}</span>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Travelers & Budget */}
            {step === 3 && (
              <div>
                <h2 className="text-2xl font-semibold text-[#231917]">
                  {dict.customForm.step3Title}
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <span className="mb-2 block text-sm font-medium text-[#231917]">
                      {dict.customForm.adultsLabel}
                    </span>
                    <div className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#C82F1B]/15 bg-[#FFF8F0] px-3">
                      <button
                        type="button"
                        onClick={() => setDraft((d) => ({ ...d, adults: Math.max(1, d.adults - 1) }))}
                        className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[#FCE8E0]"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="tabular-nums text-base font-semibold">{draft.adults}</span>
                      <button
                        type="button"
                        onClick={() => setDraft((d) => ({ ...d, adults: Math.min(20, d.adults + 1) }))}
                        className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[#FCE8E0]"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="mb-2 block text-sm font-medium text-[#231917]">
                      {dict.customForm.childrenLabel}
                    </span>
                    <div className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#C82F1B]/15 bg-[#FFF8F0] px-3">
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((d) => ({ ...d, children: Math.max(0, d.children - 1) }))
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[#FCE8E0]"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="tabular-nums text-base font-semibold">{draft.children}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((d) => ({ ...d, children: Math.min(10, d.children + 1) }))
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[#FCE8E0]"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {draft.children > 0 && (
                  <div className="mt-4">
                    <label
                      htmlFor="custom-child-ages"
                      className="mb-1.5 block text-sm font-medium text-[#231917]"
                    >
                      {dict.customForm.childAgesLabel}
                    </label>
                    <input
                      id="custom-child-ages"
                      type="text"
                      value={draft.childAges}
                      onChange={(e) => setDraft((d) => ({ ...d, childAges: e.target.value }))}
                      className="min-h-[46px] w-full rounded-xl border border-[#C82F1B]/15 bg-white px-4 text-sm"
                    />
                  </div>
                )}

                <div className="mt-7">
                  <span className="mb-2.5 block text-sm font-medium text-[#231917]">
                    {dict.customForm.budgetLabel} *
                  </span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {budgetChoices.map((b) => {
                      const active = draft.budget === b;
                      return (
                        <motion.button
                          key={b}
                          type="button"
                          whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                          transition={SPRING_INTERACTIVE}
                          onClick={() => {
                            setFieldError('');
                            setDraft((d) => ({ ...d, budget: b }));
                          }}
                          className={`tabular-nums min-h-[54px] rounded-xl border px-4 py-3 text-left text-sm font-medium ${
                            active
                              ? 'border-[#C82F1B] bg-[#FCE8E0] text-[#C82F1B]'
                              : 'border-[#C82F1B]/15 bg-[#FFF8F0] text-[#231917]'
                          }`}
                        >
                          {b}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: Style, Hotels & Interests */}
            {step === 4 && (
              <div className="space-y-7">
                <h2 className="text-2xl font-semibold text-[#231917]">
                  {dict.customForm.step4Title}
                </h2>

                <div>
                  <span className="mb-2.5 block text-sm font-medium text-[#231917]">
                    {dict.customForm.paceLabel}
                  </span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {dict.customForm.paces.map((p) => {
                      const active = draft.pace === p.id;
                      return (
                        <motion.button
                          key={p.id}
                          type="button"
                          whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                          transition={SPRING_INTERACTIVE}
                          onClick={() => setDraft((d) => ({ ...d, pace: p.id }))}
                          className={`rounded-xl border p-4 text-left ${
                            active
                              ? 'border-[#C82F1B] bg-[#FCE8E0] text-[#C82F1B]'
                              : 'border-[#C82F1B]/15 bg-[#FFF8F0] text-[#231917]'
                          }`}
                        >
                          <span className="block text-sm font-semibold">{p.label}</span>
                          <span className="mt-1 block text-xs leading-relaxed text-[#6B5A55]">
                            {p.desc}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="mb-2.5 block text-sm font-medium text-[#231917]">
                    {dict.customForm.hotelLabel}
                  </span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {dict.customForm.hotels.map((h) => {
                      const active = draft.hotelTier === h.id;
                      return (
                        <motion.button
                          key={h.id}
                          type="button"
                          whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                          transition={SPRING_INTERACTIVE}
                          onClick={() => setDraft((d) => ({ ...d, hotelTier: h.id }))}
                          className={`rounded-xl border p-4 text-left ${
                            active
                              ? 'border-[#C82F1B] bg-[#FCE8E0] text-[#C82F1B]'
                              : 'border-[#C82F1B]/15 bg-[#FFF8F0] text-[#231917]'
                          }`}
                        >
                          <span className="block text-sm font-semibold">{h.label}</span>
                          <span className="mt-1 block text-xs leading-relaxed text-[#6B5A55]">
                            {h.desc}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="mb-2.5 block text-sm font-medium text-[#231917]">
                    {dict.customForm.interestsLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {dict.customForm.interestOptions.map((opt) => {
                      const active = draft.interests.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => toggleInterest(opt)}
                          className={`min-h-[40px] rounded-xl border px-3.5 py-1.5 text-sm font-medium ${
                            active
                              ? 'border-[#C82F1B] bg-[#C82F1B] text-[#FFF8F0]'
                              : 'border-[#C82F1B]/15 bg-[#FFF8F0] text-[#231917]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: Contact & Notes */}
            {step === 5 && (
              <div className="space-y-5">
                <h2 className="text-2xl font-semibold text-[#231917]">
                  {dict.customForm.step5Title}
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-[#231917]">
                      {dict.customForm.nameLabel} *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={draft.name}
                      onChange={(e) => {
                        setFieldError('');
                        setDraft((d) => ({ ...d, name: e.target.value }));
                      }}
                      className="min-h-[48px] w-full rounded-xl border border-[#C82F1B]/15 bg-white px-4 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="c-wa" className="mb-1.5 block text-sm font-medium text-[#231917]">
                      {dict.customForm.waLabel} *
                    </label>
                    <input
                      id="c-wa"
                      type="tel"
                      required
                      placeholder="+62 812..."
                      value={draft.whatsapp}
                      onChange={(e) => {
                        setFieldError('');
                        setDraft((d) => ({ ...d, whatsapp: e.target.value }));
                      }}
                      className="min-h-[48px] w-full rounded-xl border border-[#C82F1B]/15 bg-white px-4 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium text-[#231917]">
                    {dict.customForm.emailLabel}
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={draft.email}
                    onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
                    className="min-h-[48px] w-full rounded-xl border border-[#C82F1B]/15 bg-white px-4 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="c-notes" className="mb-1.5 block text-sm font-medium text-[#231917]">
                    {dict.customForm.notesLabel}
                  </label>
                  <textarea
                    id="c-notes"
                    rows={3}
                    value={draft.notes}
                    onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value }))}
                    className="w-full rounded-xl border border-[#C82F1B]/15 bg-white p-3.5 text-sm"
                  />
                </div>
              </div>
            )}

            {/* STEP 6: Review Screen */}
            {step === 6 && (
              <div>
                <h2 className="text-2xl font-semibold text-[#231917]">
                  {dict.customForm.reviewTitle}
                </h2>

                <dl className="mt-6 divide-y divide-[#C82F1B]/12 text-sm">
                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <div>
                      <dt className="text-xs text-[#6B5A55]">{dict.tripsPage.filterDestination}</dt>
                      <dd className="mt-0.5 font-medium text-[#231917]">{destNames.join(', ')}</dd>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToStep(1)}
                      className="text-xs font-semibold text-[#C82F1B] underline"
                    >
                      {dict.customForm.editStep}
                    </button>
                  </div>

                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <div>
                      <dt className="text-xs text-[#6B5A55]">{dict.customForm.monthLabel}</dt>
                      <dd className="tabular-nums mt-0.5 font-medium text-[#231917]">
                        {draft.monthOrDate} · {draft.days} {dict.common.days}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToStep(2)}
                      className="text-xs font-semibold text-[#C82F1B] underline"
                    >
                      {dict.customForm.editStep}
                    </button>
                  </div>

                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <div>
                      <dt className="text-xs text-[#6B5A55]">{dict.customForm.budgetLabel}</dt>
                      <dd className="mt-0.5 font-medium text-[#231917]">
                        {draft.adults} {dict.customForm.adultsLabel}, {draft.children}{' '}
                        {dict.customForm.childrenLabel} · {draft.budget}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToStep(3)}
                      className="text-xs font-semibold text-[#C82F1B] underline"
                    >
                      {dict.customForm.editStep}
                    </button>
                  </div>

                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <div>
                      <dt className="text-xs text-[#6B5A55]">{dict.customForm.step4Title}</dt>
                      <dd className="mt-0.5 text-[#231917]">
                        {dict.customForm.paces.find((p) => p.id === draft.pace)?.label} ·{' '}
                        {dict.customForm.hotels.find((h) => h.id === draft.hotelTier)?.label}
                        {draft.interests.length > 0 ? ` · ${draft.interests.join(', ')}` : ''}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToStep(4)}
                      className="text-xs font-semibold text-[#C82F1B] underline"
                    >
                      {dict.customForm.editStep}
                    </button>
                  </div>

                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <div>
                      <dt className="text-xs text-[#6B5A55]">{dict.customForm.step5Title}</dt>
                      <dd className="mt-0.5 text-[#231917]">
                        {draft.name} ({draft.whatsapp})
                        {draft.notes ? ` · ${draft.notes}` : ''}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToStep(5)}
                      className="text-xs font-semibold text-[#C82F1B] underline"
                    >
                      {dict.customForm.editStep}
                    </button>
                  </div>
                </dl>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {fieldError && (
          <p role="alert" className="mt-5 text-sm font-medium text-[#C82F1B]">
            {fieldError}
          </p>
        )}
        {submitError && (
          <p role="alert" className="mt-5 text-sm font-medium text-[#C82F1B]">
            {submitError}
          </p>
        )}

        {/* Navigation buttons */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#C82F1B]/12 pt-5">
          {step > 1 ? (
            <button
              type="button"
              onClick={goBack}
              className="min-h-[46px] rounded-xl border border-[#C82F1B]/20 px-5 py-2.5 text-sm font-medium text-[#231917] hover:bg-[#FCE8E0]"
            >
              {dict.common.back}
            </button>
          ) : (
            <span />
          )}

          {step <= 5 ? (
            <button
              type="button"
              onClick={goNext}
              className="btn-shine min-h-[48px] rounded-xl bg-[#C82F1B] px-6 py-2.5 text-sm font-medium text-[#FFF8F0] hover:bg-[#7C180D]"
            >
              {dict.common.next}
            </button>
          ) : (
            <MagneticButton
              type="button"
              onClick={handleFinalSubmit}
              className="min-h-[48px] rounded-xl bg-[#C82F1B] px-6 py-3 text-base font-medium text-[#FFF8F0] shadow-sm hover:bg-[#7C180D]"
            >
              {dict.customForm.submitButton}
            </MagneticButton>
          )}
        </div>
      </div>
    </div>
  );
};
