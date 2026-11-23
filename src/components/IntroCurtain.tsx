import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_EDITORIAL, useMotionCapabilities } from '../motion/presets';
import { TravajoyWordmark } from './BrandMark';
import { useApp } from '../i18n/LanguageContext';

const SESSION_KEY = 'travajoy_intro_seen';

export const IntroCurtain: React.FC = () => {
  const { pathname, lang } = useApp();
  const { prefersReduced } = useMotionCapabilities();

  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  const [routeWipeKey, setRouteWipeKey] = useState<number>(0);
  const [prevPath, setPrevPath] = useState<string>(pathname);
  const [showRouteWipe, setShowRouteWipe] = useState(false);

  // First-load intro timer (< 1.35s, skippable)
  useEffect(() => {
    if (!showIntro) return;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    const timer = window.setTimeout(() => {
      setShowIntro(false);
    }, 1200);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowIntro(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [showIntro]);

  // Brief non-blocking curtain pulse on route transitions
  useEffect(() => {
    if (pathname === prevPath) return;
    setPrevPath(pathname);
    if (prefersReduced || showIntro) return;
    setRouteWipeKey((k) => k + 1);
    setShowRouteWipe(true);
    const t = window.setTimeout(() => setShowRouteWipe(false), 360);
    return () => window.clearTimeout(t);
  }, [pathname, prevPath, prefersReduced, showIntro]);

  return (
    <>
      {/* First-load once-per-session curtain */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="first-load-intro"
            initial={{ y: 0 }}
            animate={{ y: 0 }}
            exit={{
              y: '-100%',
              transition: { duration: 0.55, ease: EASE_EDITORIAL },
            }}
            onClick={() => setShowIntro(false)}
            role="presentation"
            className="fixed inset-0 z-[80] flex cursor-pointer flex-col items-center justify-center bg-gradient-to-br from-[#2B0B08] via-[#7C180D] to-[#C82F1B] px-6 text-[#FFF8F0]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="flex flex-col items-center text-center"
            >
              <TravajoyWordmark
                variant="cream"
                size="lg"
                showWordmark={false}
                animateStroke
                className="mb-4"
              />
              <span className="font-editorial text-3xl font-semibold tracking-[-0.03em] text-[#FEEDD6] sm:text-4xl">
                Travajoy
              </span>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 0.9, y: 0 }}
                transition={{ duration: 0.4, delay: 0.28, ease: EASE_EDITORIAL }}
                className="mt-3 text-xs uppercase tracking-[0.26em] text-[#E5B466]"
              >
                {lang === 'id' ? 'Perjalanan Tailor-Made & Grup Kecil' : 'Tailor-Made & Small-Group Travel'}
              </motion.p>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowIntro(false);
              }}
              className="mt-10 rounded-full border border-[#FEEDD6]/30 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#FEEDD6]/85 hover:bg-[#FEEDD6]/10"
            >
              {lang === 'id' ? 'Lewati' : 'Skip'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Short curtain wipe on navigation */}
      <AnimatePresence>
        {showRouteWipe && (
          <motion.div
            key={`route-wipe-${routeWipeKey}`}
            aria-hidden="true"
            initial={{ y: '0%' }}
            animate={{ y: '-100%' }}
            transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
            className="pointer-events-none fixed inset-0 z-[75] bg-gradient-to-b from-[#7C180D] to-[#C82F1B]"
          />
        )}
      </AnimatePresence>
    </>
  );
};
