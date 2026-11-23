import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import { TravajoyWordmark } from './BrandMark';
import { EASE_EDITORIAL, useMotionCapabilities } from '../motion/presets';

export const Navbar: React.FC = () => {
  const { lang, dict, switchLang, navigate, toUrl, segments } = useApp();
  const { prefersReduced } = useMotionCapabilities();

  const [scrolled, setScrolled] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);
  const lastScrollY = useRef(0);

  const currentRoot = segments[0] || '';
  const hasFullBleedHero =
    currentRoot === '' ||
    ((currentRoot === 'destinasi' || currentRoot === 'destinations') && Boolean(segments[1])) ||
    ((currentRoot === 'paket' || currentRoot === 'trips') && !segments[1]) ||
    currentRoot === 'cara-kerja' ||
    currentRoot === 'how-we-work' ||
    currentRoot === 'cerita-tamu' ||
    currentRoot === 'stories';

  const isTransparent = hasFullBleedHero && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      if (mobileOpen || destDropdownOpen) {
        setHiddenOnScroll(false);
        lastScrollY.current = y;
        return;
      }

      if (y > 140 && y > lastScrollY.current + 6) {
        setHiddenOnScroll(true);
      } else if (y < lastScrollY.current - 6 || y <= 80) {
        setHiddenOnScroll(false);
      }
      lastScrollY.current = y;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen, destDropdownOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setDestDropdownOpen(false);
    setHiddenOnScroll(false);
  }, [segments.join('/')]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (match: string[]) => match.includes(currentRoot);

  const navLinkClass = (active: boolean) =>
    `editorial-link whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors ${
      isTransparent
        ? active
          ? 'text-[#E5B466]'
          : 'text-[#FFF8F0] hover:text-[#E5B466]'
        : active
        ? 'text-[#C82F1B] font-semibold'
        : 'text-[#231917] hover:text-[#C82F1B]'
    }`;

  return (
    <>
      <header
        className={`${
          hasFullBleedHero ? 'fixed inset-x-0 top-0' : 'sticky top-0'
        } z-40 transition-all duration-300 ${
          hiddenOnScroll && !prefersReduced ? '-translate-y-full' : 'translate-y-0'
        } ${
          isTransparent
            ? 'border-b border-[#FFF8F0]/10 bg-transparent py-4'
            : 'border-b border-[#C82F1B]/12 bg-[#FFF8F0]/88 py-2.5 shadow-[0_6px_24px_-8px_rgba(43,11,8,0.12)] backdrop-blur-lg'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href={toUrl('')}
            onClick={(e) => {
              e.preventDefault();
              navigate('');
            }}
            className="shrink-0 whitespace-nowrap"
          >
            <TravajoyWordmark variant={isTransparent ? 'cream' : 'maroon'} />
          </a>

          {/* Zone 2: Concise single-line desktop nav links */}
          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setDestDropdownOpen(true)}
              onMouseLeave={() => setDestDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={destDropdownOpen}
                onClick={() => setDestDropdownOpen((v) => !v)}
                className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors ${
                  isTransparent
                    ? isActive(['destinasi', 'destinations'])
                      ? 'text-[#E5B466]'
                      : 'text-[#FFF8F0] hover:text-[#E5B466]'
                    : isActive(['destinasi', 'destinations'])
                    ? 'text-[#C82F1B] font-semibold'
                    : 'text-[#231917] hover:text-[#C82F1B]'
                }`}
              >
                <span>{dict.nav.destinations}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    destDropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence>
                {destDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                    className="absolute left-0 top-full w-60 pt-2.5"
                  >
                    <div className="rounded-2xl border border-[#C82F1B]/15 bg-[#FFF8F0]/95 p-2 shadow-xl backdrop-blur-lg">
                      {DESTINATIONS.map((d) => (
                        <a
                          key={d.id}
                          href={toUrl(`destinasi/${d.slug}`)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`destinasi/${d.slug}`);
                          }}
                          className="block rounded-xl px-3.5 py-2 text-sm font-medium text-[#231917] transition-colors hover:bg-[#FCE8E0] hover:text-[#C82F1B]"
                        >
                          {d.name[lang]}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href={toUrl('paket')}
              onClick={(e) => {
                e.preventDefault();
                navigate('paket');
              }}
              className={navLinkClass(isActive(['paket', 'trips']))}
            >
              {dict.nav.trips}
            </a>

            <a
              href={toUrl('open-trip')}
              onClick={(e) => {
                e.preventDefault();
                navigate('open-trip');
              }}
              className={navLinkClass(isActive(['open-trip', 'open-trips']))}
            >
              {dict.nav.openTrips}
            </a>

            <a
              href={toUrl('cara-kerja')}
              onClick={(e) => {
                e.preventDefault();
                navigate('cara-kerja');
              }}
              className={navLinkClass(isActive(['cara-kerja', 'how-we-work']))}
            >
              {dict.nav.howWeWork}
            </a>

            <a
              href={toUrl('cerita-tamu')}
              onClick={(e) => {
                e.preventDefault();
                navigate('cerita-tamu');
              }}
              className={navLinkClass(isActive(['cerita-tamu', 'stories']))}
            >
              {dict.nav.stories}
            </a>

            <a
              href={toUrl('tentang-kami')}
              onClick={(e) => {
                e.preventDefault();
                navigate('tentang-kami');
              }}
              className={navLinkClass(isActive(['tentang-kami', 'about']))}
            >
              {dict.nav.about}
            </a>
          </nav>

          {/* Zone 3: Language Switcher + Primary Action */}
          <div className="flex shrink-0 items-center gap-3">
            <div
              role="group"
              aria-label={dict.footer.languageLabel}
              className={`flex items-center rounded-lg border p-0.5 text-xs font-semibold transition-colors ${
                isTransparent
                  ? 'border-[#FFF8F0]/25 bg-[#2B0B08]/45 backdrop-blur-sm'
                  : 'border-[#C82F1B]/15 bg-[#FCE8E0]'
              }`}
            >
              <button
                type="button"
                onClick={() => switchLang('id')}
                aria-pressed={lang === 'id'}
                className={`min-h-[34px] min-w-[34px] rounded-md px-2.5 py-1 transition-colors ${
                  lang === 'id'
                    ? isTransparent
                      ? 'bg-[#FFF8F0] text-[#C82F1B]'
                      : 'bg-[#C82F1B] text-[#FFF8F0]'
                    : isTransparent
                    ? 'text-[#FFF8F0]/85 hover:text-[#FFF8F0]'
                    : 'text-[#231917] hover:text-[#C82F1B]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => switchLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[34px] min-w-[34px] rounded-md px-2.5 py-1 transition-colors ${
                  lang === 'en'
                    ? isTransparent
                      ? 'bg-[#FFF8F0] text-[#C82F1B]'
                      : 'bg-[#C82F1B] text-[#FFF8F0]'
                    : isTransparent
                    ? 'text-[#FFF8F0]/85 hover:text-[#FFF8F0]'
                    : 'text-[#231917] hover:text-[#C82F1B]'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={toUrl('rancang-trip')}
              onClick={(e) => {
                e.preventDefault();
                navigate('rancang-trip');
              }}
              className={`btn-shine hidden whitespace-nowrap shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium shadow-sm transition-colors sm:inline-flex ${
                isTransparent
                  ? 'border border-[#E5B466]/50 bg-[#C82F1B] text-[#FFF8F0] hover:bg-[#7C180D]'
                  : 'bg-[#C82F1B] text-[#FFF8F0] hover:bg-[#7C180D]'
              }`}
            >
              {dict.nav.planTrip}
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors lg:hidden ${
                isTransparent
                  ? 'border-[#FFF8F0]/25 bg-[#2B0B08]/40 text-[#FFF8F0]'
                  : 'border-[#C82F1B]/15 text-[#231917] hover:bg-[#FCE8E0]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            role="dialog"
            aria-modal="true"
            aria-label={dict.nav.openMenu}
            className="fixed inset-0 z-50 flex flex-col bg-[#FFF8F0] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#C82F1B]/15 px-4 py-4">
              <TravajoyWordmark variant="maroon" />
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-lg border border-[#C82F1B]/15 bg-[#FCE8E0] p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => switchLang('id')}
                    className={`min-h-[38px] min-w-[40px] rounded-md px-2.5 ${
                      lang === 'id' ? 'bg-[#C82F1B] text-[#FFF8F0]' : 'text-[#231917]'
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => switchLang('en')}
                    className={`min-h-[38px] min-w-[40px] rounded-md px-2.5 ${
                      lang === 'en' ? 'bg-[#C82F1B] text-[#FFF8F0]' : 'text-[#231917]'
                    }`}
                  >
                    EN
                  </button>
                </div>
                <button
                  type="button"
                  aria-label={dict.nav.closeMenu}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C82F1B]/15 text-[#231917]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6">
              <div className="space-y-1">
                {[
                  { path: 'paket', label: dict.nav.trips },
                  { path: 'open-trip', label: dict.nav.openTrips },
                  { path: 'cara-kerja', label: dict.nav.howWeWork },
                  { path: 'cerita-tamu', label: dict.nav.stories },
                  { path: 'ide-trip', label: dict.nav.tripIdeas },
                  { path: 'tentang-kami', label: dict.nav.about },
                  { path: 'jurnal', label: dict.nav.journal },
                  { path: 'faq', label: dict.nav.faq },
                  { path: 'kontak', label: dict.nav.contact },
                ].map((link) => (
                  <a
                    key={link.path}
                    href={toUrl(link.path)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.path);
                    }}
                    className="flex min-h-[48px] items-center rounded-xl px-3 text-lg font-medium text-[#231917] hover:bg-[#FCE8E0] hover:text-[#C82F1B]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="mt-6 border-t border-[#C82F1B]/15 pt-6">
                <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C82F1B]">
                  {dict.nav.destinations}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {DESTINATIONS.map((d) => (
                    <a
                      key={d.id}
                      href={toUrl(`destinasi/${d.slug}`)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`destinasi/${d.slug}`);
                      }}
                      className="flex min-h-[44px] items-center rounded-xl bg-[#FCE8E0]/80 px-3 py-2 text-sm font-medium text-[#231917] hover:bg-[#F4CFC2]"
                    >
                      {d.name[lang]}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#C82F1B]/15 p-4">
              <a
                href={toUrl('rancang-trip')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('rancang-trip');
                }}
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#C82F1B] px-5 py-3 text-base font-medium text-[#FFF8F0] shadow-sm"
              >
                {dict.nav.planTrip}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
