import React from 'react';
import { CreditCard, Info, Landmark, Lock, ShieldCheck } from 'lucide-react';
import { useApp } from '../i18n/LanguageContext';
import { SITE_CONFIG } from '../data/site.config';
import { EyebrowLabel } from './Motifs';

export const CardNetworkBadges: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const { lang } = useApp();

  const badgeStyle = dark
    ? 'border-[#FFF8F0]/20 bg-[#7C180D]/65 text-[#FFF8F0]'
    : 'border-[#C82F1B]/18 bg-[#FFFDFB] text-[#231917]';

  return (
    <div className="flex flex-wrap items-center gap-2">
      {SITE_CONFIG.payment.cardNetworks.map((card) => (
        <span
          key={card.id}
          className={`inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-xs font-semibold ${badgeStyle}`}
        >
          {card.id === 'visa' && (
            <svg viewBox="0 0 38 14" className="h-3.5 w-auto" aria-hidden="true">
              <text
                x="0"
                y="12"
                fill={dark ? '#FFF8F0' : '#1A1F71'}
                fontSize="12"
                fontWeight="800"
                fontStyle="italic"
                letterSpacing="0.5"
              >
                VISA
              </text>
            </svg>
          )}
          {card.id === 'mastercard' && (
            <svg viewBox="0 0 28 18" className="h-4 w-auto" aria-hidden="true">
              <circle cx="10" cy="9" r="7" fill="#EB001B" />
              <circle cx="18" cy="9" r="7" fill="#F79E1B" fillOpacity="0.88" />
            </svg>
          )}
          {card.id === 'jcb' && (
            <svg viewBox="0 0 24 16" className="h-3.5 w-auto" aria-hidden="true">
              <rect x="0" y="1" width="7" height="14" rx="2" fill="#0E4C96" />
              <rect x="8.5" y="1" width="7" height="14" rx="2" fill="#E30613" />
              <rect x="17" y="1" width="7" height="14" rx="2" fill="#007A3D" />
            </svg>
          )}
          {card.id === 'amex' && (
            <svg viewBox="0 0 22 16" className="h-3.5 w-auto" aria-hidden="true">
              <rect x="0" y="1" width="22" height="14" rx="2" fill="#2671B9" />
              <text x="3" y="11" fill="#FFFFFF" fontSize="6.5" fontWeight="700">
                AMEX
              </text>
            </svg>
          )}
          <span>{card.name}</span>
          {!card.confirmed && card.note && (
            <span
              className={`text-[10px] font-normal ${
                dark ? 'text-[#E5B466]' : 'text-[#6B5A55]'
              }`}
            >
              {card.note[lang]}
            </span>
          )}
        </span>
      ))}
    </div>
  );
};

export const PaymentMethodsStrip: React.FC<{ variant?: 'dark' | 'light' }> = ({
  variant = 'light',
}) => {
  const { lang, dict } = useApp();
  const dark = variant === 'dark';

  return (
    <div
      className={
        dark
          ? 'mt-10 rounded-2xl border border-[#E5B466]/20 bg-[#7C180D]/35 p-5'
          : 'rounded-2xl border border-[#C82F1B]/14 bg-[#FFFDFB] p-6 shadow-sm'
      }
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CreditCard
              className={`h-4 w-4 ${dark ? 'text-[#E5B466]' : 'text-[#C82F1B]'}`}
              aria-hidden="true"
            />
            <span
              className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                dark ? 'text-[#E5B466]' : 'text-[#C82F1B]'
              }`}
            >
              {dict.payment.stripTitle}
            </span>
          </div>
          <p
            className={`mt-1.5 text-xs leading-relaxed ${
              dark ? 'text-[#FCE8E0]/80' : 'text-[#6B5A55]'
            }`}
          >
            {SITE_CONFIG.payment.bankTransfers[lang]} · {SITE_CONFIG.payment.surchargeNote[lang]}
          </p>
        </div>

        <CardNetworkBadges dark={dark} />
      </div>

      <p
        className={`mt-3 border-t pt-3 text-[11px] leading-relaxed ${
          dark
            ? 'border-[#FFF8F0]/10 text-[#FCE8E0]/65'
            : 'border-[#C82F1B]/10 text-[#6B5A55]'
        }`}
      >
        {dict.payment.websiteNote}
      </p>
    </div>
  );
};

export const HowYouPayCard: React.FC<{
  variant: 'tailor' | 'openTrip';
  paymentDeadlineDays?: number;
  depositAmount?: string;
}> = ({ variant, paymentDeadlineDays = 30, depositAmount }) => {
  const { lang, dict, navigate, toUrl } = useApp();

  return (
    <section className="mt-10 rounded-2xl border border-[#C82F1B]/16 bg-[#FFFDFB] p-6 shadow-sm sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#C82F1B]/12 pb-5 sm:flex-row sm:items-end">
        <div>
          <EyebrowLabel>{dict.payment.stripTitle}</EyebrowLabel>
          <h2 className="mt-1.5 text-2xl font-semibold text-[#231917]">
            {dict.payment.howYouPayTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B5A55]">
            {dict.payment.howYouPayIntro}
          </p>
        </div>

        <a
          href={toUrl('cara-kerja')}
          onClick={(e) => {
            e.preventDefault();
            navigate('cara-kerja');
          }}
          className="editorial-link shrink-0 text-xs font-semibold text-[#C82F1B]"
        >
          {lang === 'id' ? 'Lihat alur pembayaran & kalkulator' : 'View full payment flow & calculator'}
        </a>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div>
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#C82F1B]">
              {dict.payment.acceptedCardsLabel}
            </span>
            <CardNetworkBadges />
          </div>

          <div className="space-y-2.5 text-sm leading-relaxed text-[#6B5A55]">
            <p className="flex items-start gap-2.5">
              <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-[#C82F1B]" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-[#231917]">
                  {dict.payment.otherMethodsLabel}:
                </strong>{' '}
                {SITE_CONFIG.payment.bankTransfers[lang]}
              </span>
            </p>
            <p className="flex items-start gap-2.5">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#C82F1B]" aria-hidden="true" />
              <span>
                {lang === 'id'
                  ? `Transaksi kartu dilakukan lewat link pembayaran aman dari ${SITE_CONFIG.payment.providerPlaceholder.id} setelah Anda menyetujui proposal.`
                  : `Card payments run through a secure link hosted by ${SITE_CONFIG.payment.providerPlaceholder.en} after you approve your proposal.`}
              </span>
            </p>
            <p className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D5B]" aria-hidden="true" />
              <span>{SITE_CONFIG.payment.securityCopy[lang]}</span>
            </p>
          </div>
        </div>

        <div className="space-y-3 rounded-xl bg-[#FCE8E0]/75 p-5 text-xs leading-relaxed text-[#231917] lg:col-span-5">
          <p className="font-semibold text-[#C82F1B]">
            {variant === 'openTrip'
              ? lang === 'id'
                ? `Jadwal DP (${depositAmount || '[nominal]'}) & Pelunasan H-${paymentDeadlineDays}`
                : `Deposit (${depositAmount || '[amount]'}) & Balance ${paymentDeadlineDays} Days Prior`
              : lang === 'id'
              ? `DP ${SITE_CONFIG.workflow.dpPercentage} & Pelunasan Minimal H-${SITE_CONFIG.workflow.finalPaymentDaysBefore}`
              : `Down Payment ${SITE_CONFIG.workflow.dpPercentage} & Balance ${SITE_CONFIG.workflow.finalPaymentDaysBefore}+ Days Prior`}
          </p>
          <p>{SITE_CONFIG.payment.surchargeNote[lang]}</p>
          <p>{SITE_CONFIG.payment.installmentsNote[lang]}</p>
          <p>{SITE_CONFIG.payment.currencyNote[lang]}</p>
          <p>{SITE_CONFIG.payment.refundPolicyNote[lang]}</p>
          <p className="flex items-start gap-1.5 border-t border-[#C82F1B]/15 pt-2.5 text-[#6B5A55]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C82F1B]" aria-hidden="true" />
            <span>{dict.payment.websiteNote}</span>
          </p>
        </div>
      </div>
    </section>
  );
};
