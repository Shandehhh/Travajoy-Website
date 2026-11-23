import React, { useEffect, useState } from 'react';
import { ArrowRight, Compass, Info } from 'lucide-react';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import { CountryId } from '../types/travel';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { EyebrowLabel, MagneticButton } from '../components/Motifs';

interface GeneratedIdea {
  title: string;
  overview: string;
  bestMonthsNote: string;
  practicalTip: string;
  days: { day: number; location: string; summary: string }[];
}

export const TripIdeasPage: React.FC = () => {
  const { lang, dict, navigate, updateSeo } = useApp();

  const [destination, setDestination] = useState<CountryId>('japan');
  const [days, setDays] = useState<number>(7);
  const [budget, setBudget] = useState<string>(
    lang === 'id' ? 'Rp 30 - 45 juta / orang' : 'IDR 30 - 45M / person'
  );
  const [companions, setCompanions] = useState<string>(
    lang === 'id' ? 'Pasangan' : 'Couple'
  );
  const [pace, setPace] = useState<string>('balanced');
  const [interests, setInterests] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [idea, setIdea] = useState<GeneratedIdea | null>(null);

  useEffect(() => {
    updateSeo({
      title: lang === 'id' ? 'Ide Trip Cepat | TRAVAJOY' : 'Quick Trip Ideas | TRAVAJOY',
      description: dict.tripIdeas.subtitle,
    });
  }, [lang, dict.tripIdeas.subtitle, updateSeo]);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setIdea(null);

    const countryName = DESTINATIONS.find((d) => d.id === destination)?.name[lang] || destination;

    try {
      const res = await fetch('/api/trip-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: countryName,
          days,
          budget,
          interests,
          pace,
          companions,
          lang,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          data.message ||
            (lang === 'id'
              ? 'Belum berhasil membuat draf ide saat ini.'
              : 'Could not generate a draft right now.')
        );
      } else {
        setIdea(data.idea);
      }
    } catch {
      setErrorMsg(
        lang === 'id'
          ? 'Koneksi terganggu. Coba lagi sebentar lagi atau hubungi konsultan kami langsung lewat WhatsApp.'
          : 'Connection issue. Try again shortly or message our consultant directly on WhatsApp.'
      );
    } finally {
      setLoading(false);
    }
  };

  const carryIntoCustomForm = () => {
    try {
      localStorage.setItem(
        'travajoy_idea_prefill',
        JSON.stringify({
          destination,
          days,
          budget,
          pace,
          interests,
        })
      );
    } catch {
      // ignore
    }
    navigate('rancang-trip');
  };

  const destLabel = DESTINATIONS.find((d) => d.id === destination)?.name[lang] || destination;
  const waMessage =
    lang === 'id'
      ? `Halo Travajoy, saya baru mencoba fitur Ide Trip untuk ${destLabel} (${days} hari, budget ${budget}). Boleh bantu buatkan proposal pastinya?`
      : `Hi Travajoy, I tried the Quick Trip Idea tool for ${destLabel} (${days} days, budget ${budget}). Could we refine this into a proper proposal?`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="max-w-2xl">
        <EyebrowLabel>{lang === 'id' ? 'Draf Awal' : 'Quick Sketch'}</EyebrowLabel>
        <h1
          className="mt-2 font-semibold text-[#231917]"
          style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3rem)' }}
        >
          {dict.tripIdeas.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#6B5A55]">{dict.tripIdeas.subtitle}</p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleGenerate}
          className="space-y-5 rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-6 shadow-sm lg:col-span-5"
        >
          <div>
            <label htmlFor="idea-dest" className="mb-1.5 block text-sm font-medium text-[#231917]">
              {dict.tripIdeas.destLabel}
            </label>
            <select
              id="idea-dest"
              value={destination}
              onChange={(e) => setDestination(e.target.value as CountryId)}
              className="min-h-[48px] w-full rounded-xl border border-[#C82F1B]/15 bg-[#FFF8F0] px-3.5 text-sm"
            >
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="idea-days" className="text-sm font-medium text-[#231917]">
                {dict.tripIdeas.daysLabel}
              </label>
              <span className="tabular-nums text-sm font-semibold text-[#C82F1B]">
                {days} {dict.common.days}
              </span>
            </div>
            <input
              id="idea-days"
              type="range"
              min={5}
              max={12}
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="mt-2 h-2 w-full accent-[#C82F1B]"
            />
          </div>

          <div>
            <label htmlFor="idea-budget" className="mb-1.5 block text-sm font-medium text-[#231917]">
              {dict.tripIdeas.budgetLabel}
            </label>
            <select
              id="idea-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-[#C82F1B]/15 bg-[#FFF8F0] px-3.5 text-sm"
            >
              <option value={lang === 'id' ? 'Rp 20 - 30 juta / orang' : 'IDR 20 - 30M / person'}>
                {lang === 'id' ? 'Rp 20 - 30 juta / orang' : 'IDR 20 - 30M / person'}
              </option>
              <option value={lang === 'id' ? 'Rp 30 - 45 juta / orang' : 'IDR 30 - 45M / person'}>
                {lang === 'id' ? 'Rp 30 - 45 juta / orang' : 'IDR 30 - 45M / person'}
              </option>
              <option value={lang === 'id' ? 'Rp 46 - 65 juta / orang' : 'IDR 46 - 65M / person'}>
                {lang === 'id' ? 'Rp 46 - 65 juta / orang' : 'IDR 46 - 65M / person'}
              </option>
              <option value={lang === 'id' ? 'Di atas Rp 65 juta / orang' : 'Above IDR 65M / person'}>
                {lang === 'id' ? 'Di atas Rp 65 juta / orang' : 'Above IDR 65M / person'}
              </option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="idea-comp" className="mb-1.5 block text-xs font-medium text-[#6B5A55]">
                {dict.tripIdeas.companionsLabel}
              </label>
              <select
                id="idea-comp"
                value={companions}
                onChange={(e) => setCompanions(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#C82F1B]/15 bg-[#FFF8F0] px-3 text-sm"
              >
                <option value={lang === 'id' ? 'Solo' : 'Solo'}>Solo</option>
                <option value={lang === 'id' ? 'Pasangan' : 'Couple'}>
                  {lang === 'id' ? 'Pasangan' : 'Couple'}
                </option>
                <option value={lang === 'id' ? 'Keluarga dengan anak' : 'Family with kids'}>
                  {lang === 'id' ? 'Keluarga' : 'Family'}
                </option>
                <option value={lang === 'id' ? 'Orang tua / lansia' : 'With older parents'}>
                  {lang === 'id' ? 'Dengan orang tua' : 'With parents'}
                </option>
              </select>
            </div>
            <div>
              <label htmlFor="idea-pace" className="mb-1.5 block text-xs font-medium text-[#6B5A55]">
                {dict.tripIdeas.paceLabel}
              </label>
              <select
                id="idea-pace"
                value={pace}
                onChange={(e) => setPace(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#C82F1B]/15 bg-[#FFF8F0] px-3 text-sm"
              >
                {dict.customForm.paces.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-medium text-[#6B5A55]">
              {dict.tripIdeas.interestsLabel}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {dict.customForm.interestOptions.slice(0, 6).map((opt) => {
                const active = interests.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleInterest(opt)}
                    className={`min-h-[36px] rounded-lg border px-2.5 py-1 text-xs font-medium ${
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

          <MagneticButton
            type="submit"
            disabled={loading}
            className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#C82F1B] px-5 py-3 text-sm font-medium text-[#FFF8F0] shadow-sm hover:bg-[#7C180D] disabled:opacity-60"
          >
            {loading ? dict.tripIdeas.generating : dict.tripIdeas.generateBtn}
          </MagneticButton>
        </form>

        <div className="lg:col-span-7">
          {loading && (
            <div className="space-y-4 rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-6">
              <div className="h-6 w-2/3 rounded bg-[#FCE8E0]" />
              <div className="h-4 w-full rounded bg-[#FCE8E0]" />
              <div className="h-4 w-5/6 rounded bg-[#FCE8E0]" />
              <div className="h-24 w-full rounded bg-[#FCE8E0]" />
            </div>
          )}

          {errorMsg && (
            <div className="rounded-2xl border border-[#C82F1B]/25 bg-[#FFFDFB] p-6">
              <p className="text-sm font-medium text-[#C82F1B]">{errorMsg}</p>
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#C82F1B] px-4 py-2 text-sm font-medium text-[#FFF8F0]"
              >
                {dict.tripIdeas.talkConsultant}
              </a>
            </div>
          )}

          {!loading && !errorMsg && !idea && (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#C82F1B]/25 bg-[#FCE8E0]/45 p-8 text-center">
              <Compass className="h-8 w-8 text-[#C82F1B]/70" strokeWidth={1.5} />
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6B5A55]">
                {dict.tripIdeas.disclaimer}
              </p>
            </div>
          )}

          {idea && (
            <div className="rounded-2xl border border-[#C82F1B]/15 bg-[#FFFDFB] p-6 shadow-sm sm:p-8">
              <div className="flex items-start gap-2.5 rounded-xl bg-[#FCE8E0] p-3.5 text-xs font-medium text-[#231917]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C82F1B]" />
                <span>{dict.tripIdeas.disclaimer}</span>
              </div>

              <h2 className="mt-5 text-2xl font-semibold text-[#231917]">{idea.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5A55]">{idea.overview}</p>

              <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl bg-[#FFF8F0] p-4 text-xs sm:grid-cols-2">
                <div>
                  <span className="font-semibold text-[#C82F1B]">
                    {lang === 'id' ? 'Catatan musim' : 'Seasonal note'}
                  </span>
                  <p className="mt-1 text-[#6B5A55]">{idea.bestMonthsNote}</p>
                </div>
                <div>
                  <span className="font-semibold text-[#C82F1B]">
                    {lang === 'id' ? 'Detail praktis' : 'Practical tip'}
                  </span>
                  <p className="mt-1 text-[#6B5A55]">{idea.practicalTip}</p>
                </div>
              </div>

              <ol className="mt-6 space-y-3">
                {idea.days.map((d) => (
                  <li
                    key={d.day}
                    className="rounded-xl border border-[#C82F1B]/12 bg-[#FFF8F0]/65 p-4"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#C82F1B]">
                      <span className="tabular-nums">
                        {dict.common.day} {d.day}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{d.location}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#231917]">{d.summary}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#C82F1B]/12 pt-5">
                <MagneticButton
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center rounded-xl bg-[#C82F1B] px-5 py-2.5 text-sm font-medium text-[#FFF8F0] hover:bg-[#7C180D]"
                >
                  {dict.tripIdeas.talkConsultant}
                </MagneticButton>
                <button
                  type="button"
                  onClick={carryIntoCustomForm}
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-[#C82F1B] px-4 py-2.5 text-sm font-medium text-[#C82F1B]"
                >
                  <span>{dict.tripIdeas.turnIntoCustom}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
