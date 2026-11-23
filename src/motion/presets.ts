import { useEffect, useState } from 'react';

export const DURATIONS = {
  fast: 0.2,
  medium: 0.4,
  slow: 0.7,
} as const;

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const SPRING_INTERACTIVE = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 28,
  mass: 0.85,
};

export const STAGGER = {
  fast: 0.06,
  normal: 0.085,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
} as const;

export const revealUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATIONS.medium, ease: EASE_EDITORIAL },
  },
};

export const maskedLineReveal = {
  hidden: { opacity: 0, y: '105%' },
  visible: (delay = 0) => ({
    opacity: 1,
    y: '0%',
    transition: {
      duration: DURATIONS.slow,
      delay,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER.fast,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATIONS.medium, ease: EASE_EDITORIAL },
  },
};

export const stepSlideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 36 : -36,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: DURATIONS.medium, ease: EASE_EDITORIAL },
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -36 : 36,
    opacity: 0,
    transition: { duration: DURATIONS.fast, ease: EASE_EDITORIAL },
  }),
};

export const stampDropVariants = {
  hidden: { opacity: 0, scale: 1.55, rotate: -18 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: -7,
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 20,
      delay: 0.12,
    },
  },
};

export function useMotionCapabilities() {
  const [state, setState] = useState(() => ({
    prefersReduced:
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    isTouch:
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0),
    isDesktop:
      typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
    saveData:
      typeof navigator !== 'undefined' &&
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData),
    tabHidden: typeof document !== 'undefined' ? document.hidden : false,
  }));

  useEffect(() => {
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqTouch = window.matchMedia('(pointer: coarse)');
    const update = () => {
      setState({
        prefersReduced: mqReduce.matches,
        isTouch: mqTouch.matches || navigator.maxTouchPoints > 0,
        isDesktop: window.innerWidth >= 1024,
        saveData: Boolean(
          (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
        ),
        tabHidden: document.hidden,
      });
    };
    mqReduce.addEventListener('change', update);
    mqTouch.addEventListener('change', update);
    window.addEventListener('resize', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      mqReduce.removeEventListener('change', update);
      mqTouch.removeEventListener('change', update);
      window.removeEventListener('resize', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return state;
}
