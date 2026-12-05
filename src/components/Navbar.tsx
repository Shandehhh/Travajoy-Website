import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import { DESTINATIONS } from '../data/destinations';
import { AIRPORT_CODES } from '../styles/tokens';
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
          ? 'text-[#FF8A75]'
          : 'text-[#FAFAFA] hover:text-[#FF8A75]'
        : active
        ? 'text-[#CC2E18] font-semibold'
        : 'text-[#111111] hover:text-[#CC2E18]'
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
            ? 'bg-gradient-to-b from-[#111111]/65 via-[#111111]/28 to-transparent py-4'
            : 'border-b border-[#111111]/10 bg-[#FAFAFA]/92 py-2.5 shadow-[0_6px_24px_-8px_rgba(17,18,20,0.10)] backdrop-blur-lg'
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
                      ? 'text-[#FF8A75]'
                      : 'text-[#FAFAFA] hover:text-[#FF8A75]'
                    : isActive(['destinasi', 'destinations'])
                    ? 'text-[#CC2E18] font-semibold'
                    : 'text-[#111111] hover:text-[#CC2E18]'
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
                    <div className="w-72 rounded-2xl border border-[#CC2E18]/15 bg-[#FAFAFA]/95 p-2 shadow-xl backdrop-blur-lg">
                      {DESTINATIONS.map((d) => (
                        <a
                          key={d.id}
                          href={toUrl(`destinasi/${d.slug}`)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`destinasi/${d.slug}`);
                          }}
                          className="group block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F3F4F6]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-[#111111] group-hover:text-[#CC2E18]">
                              {d.name[lang]}
                            </span>
                            <span className="font-mono text-[10px] font-semibold tracking-widest text-[#CC2E18]/80">
                              {AIRPORT_CODES[d.id]}
                            </span>
                          </div>
                          <p className="mt-0.5 line-clamp-1 text-[11px] text-[#5A5F66]">
                            {d.tagline[lang]}
                          </p>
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
                  ? 'border-[#FAFAFA]/25 bg-[#121316]/45 backdrop-blur-sm'
                  : 'border-[#CC2E18]/15 bg-[#F3F4F6]'
              }`}
            >
              <button
                type="button"
                onClick={() => switchLang('id')}
                aria-pressed={lang === 'id'}
                className={`min-h-[34px] min-w-[34px] rounded-md px-2.5 py-1 transition-colors ${
                  lang === 'id'
                    ? isTransparent
                      ? 'bg-[#FAFAFA] text-[#CC2E18]'
                      : 'bg-[#CC2E18] text-[#FAFAFA]'
                    : isTransparent
                    ? 'text-[#FAFAFA]/85 hover:text-[#FAFAFA]'
                    : 'text-[#111111] hover:text-[#CC2E18]'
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
                      ? 'bg-[#FAFAFA] text-[#CC2E18]'
                      : 'bg-[#CC2E18] text-[#FAFAFA]'
                    : isTransparent
                    ? 'text-[#FAFAFA]/85 hover:text-[#FAFAFA]'
                    : 'text-[#111111] hover:text-[#CC2E18]'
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
                  ? 'border border-[#FF8A75]/50 bg-[#CC2E18] text-[#FAFAFA] hover:bg-[#1B1E24]'
                  : 'bg-[#CC2E18] text-[#FAFAFA] hover:bg-[#1B1E24]'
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
                  ? 'border-[#FAFAFA]/25 bg-[#121316]/40 text-[#FAFAFA]'
                  : 'border-[#CC2E18]/15 text-[#111111] hover:bg-[#F3F4F6]'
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
            className="fixed inset-0 z-50 flex flex-col bg-[#FAFAFA] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#CC2E18]/15 px-4 py-4">
              <TravajoyWordmark variant="maroon" />
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-lg border border-[#CC2E18]/15 bg-[#F3F4F6] p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => switchLang('id')}
                    className={`min-h-[38px] min-w-[40px] rounded-md px-2.5 ${
                      lang === 'id' ? 'bg-[#CC2E18] text-[#FAFAFA]' : 'text-[#111111]'
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => switchLang('en')}
                    className={`min-h-[38px] min-w-[40px] rounded-md px-2.5 ${
                      lang === 'en' ? 'bg-[#CC2E18] text-[#FAFAFA]' : 'text-[#111111]'
                    }`}
                  >
                    EN
                  </button>
                </div>
                <button
                  type="button"
                  aria-label={dict.nav.closeMenu}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#CC2E18]/15 text-[#111111]"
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
                    className="flex min-h-[48px] items-center rounded-xl px-3 text-lg font-medium text-[#111111] hover:bg-[#F3F4F6] hover:text-[#CC2E18]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="mt-6 border-t border-[#CC2E18]/15 pt-6">
                <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#CC2E18]">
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
                      className="flex min-h-[44px] items-center rounded-xl bg-[#F3F4F6]/80 px-3 py-2 text-sm font-medium text-[#111111] hover:bg-[#E5E7EB]"
                    >
                      {d.name[lang]}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#CC2E18]/15 p-4">
              <a
                href={toUrl('rancang-trip')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('rancang-trip');
                }}
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#CC2E18] px-5 py-3 text-base font-medium text-[#FAFAFA] shadow-sm"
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
