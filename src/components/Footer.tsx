import React from 'react';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import { GRADIENTS } from '../styles/tokens';
import { TravajoyWordmark } from './BrandMark';
import { PassportStampSVG } from './Motifs';
import { PaymentMethodsStrip } from './PaymentInfo';

export const Footer: React.FC = () => {
  const { lang, dict, switchLang, navigate, toUrl } = useApp();

  return (
    <footer
      className="relative overflow-hidden border-t border-[#FF8A75]/20 bg-[#121316] text-[#FAFAFA]"
      style={{ backgroundImage: GRADIENTS.darkMesh }}
    >
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-8 hidden opacity-20 lg:block"
        >
          <PassportStampSVG
            topText="TRAVAJOY JAKARTA"
            centerCode="FIT · GROUP"
            bottomText="EST. TAILOR-MADE"
            tone="champagne"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <a
              href={toUrl('')}
              onClick={(e) => {
                e.preventDefault();
                navigate('');
              }}
              className="inline-block"
            >
              <TravajoyWordmark variant="cream" size="md" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F3F4F6]">
              {dict.brand.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#F3F4F6]/75">
              {dict.footer.aboutText}
            </p>
            <div className="mt-5 flex items-center gap-2">
              <span className="text-xs font-medium text-[#FF8A75]">
                {dict.footer.languageLabel}:
              </span>
              <button
                type="button"
                onClick={() => switchLang('id')}
                className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                  lang === 'id'
                    ? 'bg-[#FF8A75] text-[#121316]'
                    : 'border border-[#FAFAFA]/20 bg-[#1B1E24]/50 text-[#FAFAFA]'
                }`}
              >
                Bahasa Indonesia
              </button>
              <button
                type="button"
                onClick={() => switchLang('en')}
                className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                  lang === 'en'
                    ? 'bg-[#FF8A75] text-[#121316]'
                    : 'border border-[#FAFAFA]/20 bg-[#1B1E24]/50 text-[#FAFAFA]'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Destinations */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#FF8A75]">
              {dict.footer.colDestinations}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F3F4F6]/85">
              {DESTINATIONS.map((dest) => (
                <li key={dest.id}>
                  <a
                    href={toUrl(`destinasi/${dest.slug}`)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`destinasi/${dest.slug}`);
                    }}
                    className="editorial-link hover:text-[#FF8A75]"
                  >
                    {dest.name[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Ways to travel */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#FF8A75]">
              {dict.footer.colWays}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F3F4F6]/85">
              {[
                { path: 'rancang-trip', label: dict.footer.tailorMade },
                { path: 'paket?type=standard', label: dict.footer.standardTrips },
                { path: 'paket?type=thematic', label: dict.footer.thematicTrips },
                { path: 'open-trip', label: dict.footer.openTrips },
                { path: 'ide-trip', label: dict.footer.tripIdeas },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={toUrl(item.path)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="editorial-link hover:text-[#FF8A75]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#FF8A75]">
              {dict.footer.colCompany}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F3F4F6]/85">
              {[
                { path: 'cara-kerja', label: dict.footer.howWeWork },
                { path: 'cerita-tamu', label: dict.footer.stories },
                { path: 'tentang-kami', label: dict.nav.about },
                { path: 'jurnal', label: dict.nav.journal },
                { path: 'faq', label: dict.nav.faq },
                { path: 'kebijakan-privasi', label: dict.footer.privacy },
                { path: 'syarat-ketentuan', label: dict.footer.terms },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={toUrl(item.path)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="editorial-link hover:text-[#FF8A75]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#FF8A75]">
              {dict.footer.colContact}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F3F4F6]/85">
              <li>WhatsApp: {dict.contact.waNumber}</li>
              <li>Email: {dict.contact.emailValue}</li>
              <li>Instagram: {dict.contact.instagramValue}</li>
              <li>
                <a
                  href={toUrl('kontak')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('kontak');
                  }}
                  className="editorial-link font-semibold text-[#FF8A75]"
                >
                  {dict.nav.contact}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <PaymentMethodsStrip variant="dark" />

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#FAFAFA]/12 pt-6 text-xs text-[#F3F4F6]/70 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {dict.footer.copyright}
          </p>
          <p>{dict.common.priceItineraryDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
};
