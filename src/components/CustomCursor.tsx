import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import { useMotionCapabilities } from '../motion/presets';

export const CustomCursor: React.FC = () => {
  const { lang } = useApp();
  const { prefersReduced, isTouch, isDesktop } = useMotionCapabilities();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<'default' | 'view' | 'drag'>('default');

  useEffect(() => {
    if (prefersReduced || isTouch || !isDesktop) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest('[data-cursor]') as HTMLElement | null;
      const attr = tagged?.getAttribute('data-cursor');
      if (attr === 'view') setMode('view');
      else if (attr === 'drag') setMode('drag');
      else setMode('default');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, isTouch, isDesktop]);

  if (prefersReduced || isTouch || !isDesktop || !visible || mode === 'default') {
    return null;
  }

  const label =
    mode === 'view'
      ? lang === 'id'
        ? 'Lihat'
        : 'View'
      : lang === 'id'
      ? 'Geser'
      : 'Drag';

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FF8A75]/60 bg-[#CC2E18]/90 text-[11px] font-semibold uppercase tracking-wider text-[#FAFAFA] shadow-lg backdrop-blur-sm"
      animate={{
        x: pos.x,
        y: pos.y,
        scale: 1,
        opacity: 1,
      }}
      transition={{
        type: 'spring',
        stiffness: 520,
        damping: 32,
        mass: 0.35,
      }}
    >
      {label}
    </motion.div>
  );
};
