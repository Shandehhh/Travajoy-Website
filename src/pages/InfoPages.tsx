import React, { useEffect, useState } from 'react';
import { ArrowRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useApp } from '../i18n/LanguageContext';
import { IMAGES } from '../data/images';
import { BLOG_ARTICLES } from '../data/articles';
import { SITE_CONFIG } from '../data/site.config';
import { buildWhatsAppUrl, getTopicWhatsAppMessage } from '../utils/whatsapp';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PaymentMethodsStrip } from '../components/PaymentInfo';
import { EyebrowLabel, MagneticButton, RevealBlock } from '../components/Motifs';

// ================= ABOUT PAGE =================
export const AboutPage: React.FC = () => {
  const { lang, dict, navigate, toUrl, updateSeo } = useApp();

  useEffect(() => {
    updateSeo({
      title: `${dict.about.title} | TRAVAJOY`,
      description: dict.about.lead,
    });
  }, [dict.about.title, dict.about.lead, updateSeo]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <EyebrowLabel>{lang === 'id' ? 'Tentang Travajoy' : 'About Travajoy'}</EyebrowLabel>
          <h1
            className="mt-2 font-semibold text-[#231917]"
            style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.1rem)' }}
          >
            {dict.about.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#231917]">{dict.about.lead}</p>
          <p className="mt-4 text-base leading-relaxed text-[#6B5A55]">{dict.about.storyP1}</p>
          <p className="mt-3 text-base leading-relaxed text-[#6B5A55]">{dict.about.storyP2}</p>
        </div>
        <div className="lg:col-span-6">
          <ImageWithFallback
            src={IMAGES.editorialDesk}
            alt={
              lang === 'id'
                ? 'Meja kerja konsultan perjalanan Travajoy dengan peta dan catatan itinerary'
                : 'Travajoy consultant desk with paper maps and itinerary notebook'
            }
            aspectClass="aspect-[4/5]"
            maskVariant="arch"
            className="mx-auto max-w-md border border-[#C82F1B]/15 shadow-md"
            priority
          />
        </div>
      </div>

      {/* Pricing & Cancellation Transparency */}
      <RevealBlock className="mt-16 rounded-2xl border border-[#C82F1B]/14 bg-[#FCE8E0]/80 p-6 sm:p-10">
        <EyebrowLabel>{lang === 'id' ? 'Transparansi' : 'Transparency'}</EyebrowLabel>
        <h2 className="mt-2 text-2xl font-semibold text-[#231917] sm:text-3xl">
          {dict.about.transparencyTitle}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {dict.about.transparencyItems.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#C82F1B]/12 bg-[#FFF8F0] p-5"
            >
              <h3 className="font-sans text-base font-semibold text-[#C82F1B]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5A55]">{item.desc}</p>
            </div>
          ))}
        </div>
      </RevealBlock>

      {/* Team Section */}
      <section className="mt-16">
        <EyebrowLabel>{lang === 'id' ? 'Konsultan Kami' : 'Our Planners'}</EyebrowLabel>
        <h2 className="mt-2 text-2xl font-semibold text-[#231917] sm:text-3xl">
          {dict.about.teamTitle}
        </h2>
        <p className="mt-2 text-sm text-[#6B5A55]">{dict.about.teamSubtitle}</p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {dict.about.team.map((member, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] shadow-sm"
            >
              <div className="flex aspect-[4/3] items-center justify-center bg-[#FCE8E0] text-xs font-medium text-[#6B5A55]">
                {lang === 'id' ? '[Placeholder Foto Konsultan]' : '[Consultant Portrait Placeholder]'}
              </div>
              <div className="p-5">
                <h3 className="font-sans text-base font-semibold text-[#231917]">{member.name}</h3>
                <p className="mt-0.5 text-xs font-semibold text-[#C82F1B]">{member.role}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6B5A55]">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <MagneticButton
            href={toUrl('rancang-trip')}
            onClick={(e) => {
              e.preventDefault();
              navigate('rancang-trip');
            }}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#C82F1B] px-6 py-3 text-base font-medium text-[#FFF8F0] shadow-sm hover:bg-[#7C180D]"
          >
            <span>{dict.common.planMyTrip}</span>
            <ArrowRight className="h-4 w-4 text-[#E5B466]" />
          </MagneticButton>
        </div>
      </section>
    </div>
  );
};

// ================= CONTACT PAGE =================
export const ContactPage: React.FC = () => {
  const { lang, dict, updateSeo } = useApp();
  const [topic, setTopic] = useState<'tailor' | 'package' | 'openTrip' | 'medical'>('tailor');
  const [note, setNote] = useState('');

  useEffect(() => {
    updateSeo({
      title: `${dict.contact.title} | TRAVAJOY`,
      description: dict.contact.subtitle,
    });
  }, [dict.contact.title, dict.contact.subtitle, updateSeo]);

  const baseMessage = getTopicWhatsAppMessage(lang, topic);
  const fullMessage = note.trim() ? `${baseMessage}\n\n${note.trim()}` : baseMessage;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="max-w-2xl">
        <EyebrowLabel>{lang === 'id' ? 'Hubungi Kami' : 'Contact'}</EyebrowLabel>
        <h1
          className="mt-2 font-semibold text-[#231917]"
          style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3rem)' }}
        >
          {dict.contact.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#6B5A55]">{dict.contact.subtitle}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-5 shadow-sm">
            <div className="flex items-center gap-2 text-[#C82F1B]">
              <MessageCircle className="h-5 w-5" />
              <h2 className="font-sans text-sm font-semibold">{dict.contact.waTitle}</h2>
            </div>
            <p className="tabular-nums mt-2 text-lg font-semibold text-[#231917]">
              {dict.contact.waNumber}
            </p>
            <p className="mt-1 text-xs text-[#6B5A55]">{dict.contact.waHours}</p>
          </div>

          <div className="rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-5 shadow-sm">
            <div className="flex items-center gap-2 text-[#C82F1B]">
              <Mail className="h-5 w-5" />
              <h2 className="font-sans text-sm font-semibold">{dict.contact.emailTitle}</h2>
            </div>
            <p className="mt-2 text-base font-medium text-[#231917]">{dict.contact.emailValue}</p>
            <p className="mt-2 text-xs text-[#6B5A55]">
              {dict.contact.instagramTitle}: {dict.contact.instagramValue}
            </p>
          </div>

          <div className="rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-5 shadow-sm">
            <div className="flex items-center gap-2 text-[#C82F1B]">
              <MapPin className="h-5 w-5" />
              <h2 className="font-sans text-sm font-semibold">{dict.contact.addressTitle}</h2>
            </div>
            <p className="mt-2 text-sm text-[#6B5A55]">{dict.contact.addressValue}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#C82F1B]/15 bg-[#FCE8E0]/80 p-6 sm:p-8 lg:col-span-7">
          <h2 className="text-2xl font-semibold text-[#231917]">{dict.contact.waTopicTitle}</h2>

          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {(
              [
                { id: 'tailor', label: dict.contact.waTopics.tailor },
                { id: 'package', label: dict.contact.waTopics.package },
                { id: 'openTrip', label: dict.contact.waTopics.openTrip },
                { id: 'medical', label: dict.contact.waTopics.medical },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopic(t.id)}
                className={`min-h-[48px] rounded-xl border px-3.5 py-2 text-left text-sm font-medium transition-colors ${
                  topic === t.id
                    ? 'border-[#C82F1B] bg-[#C82F1B] text-[#FFF8F0]'
                    : 'border-[#C82F1B]/15 bg-[#FFF8F0] text-[#231917]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-5">
            <label htmlFor="contact-note" className="mb-1.5 block text-sm font-medium text-[#231917]">
              {lang === 'id'
                ? 'Tambahkan detail singkat (tujuan, bulan, jumlah orang)'
                : 'Add quick details (destination, month, group size)'}
            </label>
            <textarea
              id="contact-note"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-xl border border-[#C82F1B]/15 bg-white p-3.5 text-sm"
            />
          </div>

          <div className="mt-4 rounded-xl bg-white/85 p-3.5 text-xs text-[#6B5A55]">
            <span className="block font-semibold text-[#C82F1B]">
              {lang === 'id' ? 'Pratinjau pesan:' : 'Message preview:'}
            </span>
            <p className="mt-1 whitespace-pre-line">{fullMessage}</p>
          </div>

          <MagneticButton
            href={buildWhatsAppUrl(fullMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#C82F1B] px-6 py-3 text-base font-medium text-[#FFF8F0] shadow-sm hover:bg-[#7C180D]"
          >
            {dict.common.chatWithUs}
          </MagneticButton>
        </div>
      </div>

      <div className="mt-10">
        <PaymentMethodsStrip variant="light" />
      </div>
    </div>
  );
};

// ================= FAQ PAGE =================
export const FaqPage: React.FC = () => {
  const { lang, dict, updateSeo } = useApp();
  const [activeTab, setActiveTab] = useState<'general' | 'payment' | 'openTrip' | 'medical'>(
    'general'
  );

  useEffect(() => {
    updateSeo({
      title: `${dict.faq.title} | TRAVAJOY`,
      description: dict.faq.subtitle,
    });
  }, [dict.faq.title, dict.faq.subtitle, updateSeo]);

  const items =
    activeTab === 'general'
      ? dict.faq.generalItems
      : activeTab === 'payment'
      ? dict.faq.paymentItems
      : activeTab === 'openTrip'
      ? dict.faq.openTripItems
      : dict.faq.medicalItems;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <EyebrowLabel>FAQ</EyebrowLabel>
      <h1
        className="mt-2 font-semibold text-[#231917]"
        style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3rem)' }}
      >
        {dict.faq.title}
      </h1>
      <p className="mt-3 text-base text-[#6B5A55]">{dict.faq.subtitle}</p>

      <div className="mt-7 flex flex-wrap gap-2">
        {(
          [
            { id: 'general', label: dict.faq.categories.general },
            { id: 'payment', label: dict.faq.categories.payment },
            { id: 'openTrip', label: dict.faq.categories.openTrip },
            { id: 'medical', label: dict.faq.categories.medical },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-[#C82F1B] text-[#FFF8F0]'
                : 'border border-[#C82F1B]/15 bg-white text-[#231917] hover:bg-[#FCE8E0]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {items.map((item, idx) => (
          <div
            key={`${activeTab}-${idx}`}
            className="rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-6 shadow-sm"
          >
            <h2 className="font-sans text-lg font-semibold text-[#231917]">{item.q}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6B5A55]">{item.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-[#C82F1B]/14 bg-[#FCE8E0] p-6 text-center">
        <p className="text-sm text-[#231917]">
          {lang === 'id'
            ? 'Masih ada pertanyaan khusus soal rute atau visa?'
            : 'Still have a specific question about routes or visas?'}
        </p>
        <a
          href={buildWhatsAppUrl(getTopicWhatsAppMessage(lang, 'tailor'))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shine mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#C82F1B] px-5 py-2.5 text-sm font-medium text-[#FFF8F0]"
        >
          {dict.common.chatWithUs}
        </a>
      </div>
    </div>
  );
};

// ================= JOURNAL / BLOG PAGES =================
export const JournalPage: React.FC = () => {
  const { lang, dict, navigate, toUrl, updateSeo } = useApp();

  useEffect(() => {
    updateSeo({
      title: `${dict.nav.journal} | TRAVAJOY`,
      description:
        lang === 'id'
          ? 'Catatan praktis dari konsultan Travajoy soal jarak tempuh, musim, dan persiapan perjalanan.'
          : 'Practical field notes from Travajoy consultants on driving pacing, seasons, and trip prep.',
    });
  }, [lang, dict.nav.journal, updateSeo]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="max-w-2xl">
        <EyebrowLabel>{lang === 'id' ? 'Catatan Lapangan' : 'Field Notes'}</EyebrowLabel>
        <h1
          className="mt-2 font-semibold text-[#231917]"
          style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3rem)' }}
        >
          {dict.nav.journal}
        </h1>
        <p className="mt-3 text-base text-[#6B5A55]">
          {lang === 'id'
            ? 'Catatan perencanaan perjalanan yang kami tulis dari pertanyaan yang paling sering muncul di chat.'
            : 'Practical route notes drawn from the questions travelers ask us most often.'}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        {BLOG_ARTICLES.map((art) => (
          <article
            key={art.slug}
            data-cursor="view"
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] shadow-sm transition-shadow hover:shadow-md"
          >
            <a
              href={toUrl(`jurnal/${art.slug}`)}
              onClick={(e) => {
                e.preventDefault();
                navigate(`jurnal/${art.slug}`);
              }}
              className="overflow-hidden"
            >
              <ImageWithFallback
                src={art.image}
                alt={art.imageAlt[lang]}
                aspectClass="aspect-[16/10]"
                imgClassName="transition-transform duration-500 group-hover:scale-105"
              />
            </a>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6B5A55]">
                  <span className="font-semibold text-[#C82F1B]">{art.category[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {art.readMinutes} {lang === 'id' ? 'menit baca' : 'min read'}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-semibold leading-snug text-[#231917]">
                  <a
                    href={toUrl(`jurnal/${art.slug}`)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`jurnal/${art.slug}`);
                    }}
                    className="hover:text-[#C82F1B]"
                  >
                    {art.title[lang]}
                  </a>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6B5A55]">
                  {art.excerpt[lang]}
                </p>
              </div>
              <a
                href={toUrl(`jurnal/${art.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`jurnal/${art.slug}`);
                }}
                className="editorial-link mt-5 w-fit text-sm font-semibold text-[#C82F1B]"
              >
                <span>{lang === 'id' ? 'Baca catatan' : 'Read note'}</span>
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const JournalDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, dict, navigate, updateSeo } = useApp();
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  useEffect(() => {
    if (!article) return;
    updateSeo({
      title: `${article.title[lang]} | TRAVAJOY`,
      description: article.excerpt[lang],
    });
  }, [article, lang, updateSeo]);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-[#231917]">
          {lang === 'id' ? 'Artikel tidak ditemukan' : 'Article not found'}
        </h1>
        <button
          type="button"
          onClick={() => navigate('jurnal')}
          className="mt-4 rounded-xl bg-[#C82F1B] px-5 py-2.5 text-sm text-[#FFF8F0]"
        >
          {dict.nav.journal}
        </button>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <Breadcrumbs
        items={[
          { label: dict.nav.journal, href: 'jurnal' },
          { label: article.title[lang] },
        ]}
      />

      <div className="flex items-center gap-2 text-xs font-semibold text-[#C82F1B]">
        <span>{article.category[lang]}</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">{article.publishedDate}</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">
          {article.readMinutes} {lang === 'id' ? 'menit baca' : 'min read'}
        </span>
      </div>

      <h1
        className="mt-3 font-semibold text-[#231917]"
        style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)' }}
      >
        {article.title[lang]}
      </h1>

      <div className="mt-7 overflow-hidden rounded-2xl border border-[#C82F1B]/14 shadow-sm">
        <ImageWithFallback
          src={article.image}
          alt={article.imageAlt[lang]}
          aspectClass="aspect-[16/10]"
          priority
        />
      </div>

      <div className="mt-8 space-y-5 text-base leading-[1.78] text-[#231917] sm:text-lg">
        {article.paragraphs[lang].map((p, idx) => (
          <p key={idx} className="max-w-[65ch]">
            {p}
          </p>
        ))}
      </div>
    </article>
  );
};

// ================= LEGAL PAGES =================
export const PrivacyPage: React.FC = () => {
  const { lang, dict, updateSeo } = useApp();

  useEffect(() => {
    updateSeo({
      title: `${dict.footer.privacy} | TRAVAJOY`,
      description: dict.footer.privacy,
    });
  }, [dict.footer.privacy, updateSeo]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="text-3xl font-semibold text-[#231917]">{dict.footer.privacy}</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#6B5A55]">
        <p>
          {lang === 'id'
            ? '[Template Kebijakan Privasi]: Travajoy mengumpulkan data nama, nomor WhatsApp, alamat email, dan informasi rencana perjalanan yang Anda isi secara sukarela untuk menyusun proposal trip atau mendaftarkan kursi Open Trip.'
            : '[Privacy Policy Template]: Travajoy collects your name, WhatsApp number, email address, and trip details voluntarily submitted to prepare travel proposals or process Open Trip seat requests.'}
        </p>
        <p>
          {lang === 'id'
            ? 'Data draf formulir disimpan sementara secara lokal di browser Anda (localStorage) agar tidak hilang saat pengisian. Kami tidak menjual atau menyebarkan kontak Anda ke pihak ketiga di luar kebutuhan pemesanan hotel, transportasi, atau fasilitas kesehatan mitra yang Anda setujui.'
            : 'Form drafts are stored locally in your browser (localStorage) so your progress stays safe. We never sell your contact details to unrelated third parties outside approved hotel, transport, or clinic bookings.'}
        </p>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  const { lang, dict, updateSeo } = useApp();

  useEffect(() => {
    updateSeo({
      title: `${dict.footer.terms} | TRAVAJOY`,
      description: dict.footer.terms,
    });
  }, [dict.footer.terms, updateSeo]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="text-3xl font-semibold text-[#231917]">{dict.footer.terms}</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#6B5A55]">
        <p>
          {lang === 'id'
            ? '[Template Syarat & Ketentuan]: Seluruh harga yang ditampilkan di situs adalah estimasi awal berbasis twin-share di musim standar dan dapat berubah mengikuti kurs valuta asing, ketersediaan hotel, dan harga tiket penerbangan.'
            : '[Terms & Conditions Template]: All rates listed on this website are initial twin-share estimates for standard seasons and remain subject to currency exchange rates, hotel availability, and airfare shifts.'}
        </p>
        <p>
          {lang === 'id'
            ? `[Jadwal DP & Pelunasan]: DP sebesar ${SITE_CONFIG.workflow.dpPercentage} (atau nominal deposit pada jadwal Open Trip) dibayarkan saat Anda menyetujui proposal untuk mengunci pemesanan kamar hotel, transportasi darat/kereta, sewa kendaraan, dan kuota kursi. Pelunasan penuh jatuh tempo minimal ${SITE_CONFIG.workflow.finalPaymentDaysBefore} hari sebelum keberangkatan. ${SITE_CONFIG.workflow.lastMinuteRule.id}`
            : `[DP & Final Payment Schedule]: A down payment of ${SITE_CONFIG.workflow.dpPercentage} (or the stated deposit on Open Trip departures) is paid upon proposal approval to lock hotel rooms, rail/ground transport, vehicle rentals, and group seats. Full final payment is due at least ${SITE_CONFIG.workflow.finalPaymentDaysBefore} days before departure. ${SITE_CONFIG.workflow.lastMinuteRule.en}`}
        </p>
        <p>
          {SITE_CONFIG.workflow.cancellationSummary[lang]}{' '}
          {SITE_CONFIG.payment.refundPolicyNote[lang]}
        </p>
        <p>
          {lang === 'id'
            ? 'Untuk layanan koordinasi Medical Check-Up (Ningen Dock), Travajoy bertindak khusus sebagai penyelenggara perjalanan, penerjemahan, dan penjadwalan. Keputusan klinis dan biaya pemeriksaan medis adalah tanggung jawab fasilitas mitra.'
            : 'For Medical Check-Up (Ningen Dock) trips, Travajoy acts strictly as a travel, translation, and scheduling coordinator. All clinical decisions and medical fees remain directly with the partner healthcare facility.'}
        </p>
      </div>
    </div>
  );
};
