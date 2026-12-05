import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useApp } from '../i18n/LanguageContext';
import {
  EASE_EDITORIAL,
  stampDropVariants,
  useMotionCapabilities,
} from '../motion/presets';
import { buildWhatsAppUrl, getTopicWhatsAppMessage } from '../utils/whatsapp';

export const EyebrowLabel: React.FC<{
  children: React.ReactNode;
  tone?: 'maroon' | 'champagne' | 'light';
  className?: string;
}> = ({ children, tone = 'maroon', className = '' }) => {
  const colorClass =
    tone === 'champagne'
      ? 'text-[#FF8A75]'
      : tone === 'light'
      ? 'text-[#F3F4F6]'
      : 'text-[#CC2E18]';

  return (
    <span
      className={`inline-block text-[11px] font-semibold uppercase tracking-[0.22em] ${colorClass} ${className}`}
    >
      {children}
    </span>
  );
};

export const FilmGrainOverlay: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-[60] opacity-[0.025] mix-blend-multiply"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
    }}
  />
);

export const SectionDivider: React.FC<{
  variant?: 'arch' | 'ticket';
  topColor?: string;
  bottomColor?: string;
  className?: string;
}> = ({
  variant = 'arch',
  topColor = '#FAFAFA',
  bottomColor = '#F3F4F6',
  className = '',
}) => {
  if (variant === 'ticket') {
    return (
      <div
        aria-hidden="true"
        className={`relative -my-px h-7 w-full overflow-hidden ${className}`}
        style={{ backgroundColor: bottomColor }}
      >
        <div
          className="h-3.5 w-full"
          style={{ backgroundColor: topColor }}
        />
        <svg
          viewBox="0 0 1200 24"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-1.5 h-5 w-full"
        >
          <path
            d="M0,12 L1200,12"
            stroke="rgba(226,61,38,0.22)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <circle cx="0" cy="12" r="10" fill={bottomColor} />
          <circle cx="1200" cy="12" r="10" fill={bottomColor} />
        </svg>
      </div>
    );
  }

  const archBg =
    topColor === 'transparent'
      ? 'transparent'
      : `linear-gradient(to bottom, ${topColor} 0%, ${topColor} 45%, ${bottomColor} 45%, ${bottomColor} 100%)`;

  return (
    <div
      aria-hidden="true"
      className={`relative -my-px w-full overflow-hidden leading-none ${className}`}
      style={{ background: archBg }}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="block h-8 w-full sm:h-12"
      >
        <path
          d="M-2,60 L-2,24 Q720,-18 1442,24 L1442,60 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
};

export const PassportStampSVG: React.FC<{
  topText?: string;
  centerCode?: string;
  bottomText?: string;
  tone?: 'maroon' | 'champagne';
  animated?: boolean;
  className?: string;
}> = ({
  topText = 'TRAVAJOY DISPATCH',
  centerCode = 'VERIFIED',
  bottomText = 'TAILOR-MADE',
  tone = 'maroon',
  animated = false,
  className = '',
}) => {
  const color = tone === 'champagne' ? '#FF8A75' : '#CC2E18';

  const svg = (
    <svg
      viewBox="0 0 140 140"
      className={`h-28 w-28 select-none ${className}`}
      aria-hidden="true"
    >
      <circle
        cx="70"
        cy="70"
        r="62"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray="5 3"
      />
      <circle
        cx="70"
        cy="70"
        r="52"
        fill="none"
        stroke={color}
        strokeWidth="1.25"
      />
      <line x1="22" y1="54" x2="118" y2="54" stroke={color} strokeWidth="1" />
      <line x1="22" y1="86" x2="118" y2="86" stroke={color} strokeWidth="1" />
      <text
        x="70"
        y="44"
        textAnchor="middle"
        fill={color}
        fontSize="8"
        fontWeight="700"
        letterSpacing="2"
      >
        {topText}
      </text>
      <text
        x="70"
        y="75"
        textAnchor="middle"
        fill={color}
        fontSize="14"
        fontWeight="700"
        letterSpacing="2.5"
      >
        {centerCode}
      </text>
      <text
        x="70"
        y="102"
        textAnchor="middle"
        fill={color}
        fontSize="7.5"
        fontWeight="600"
        letterSpacing="1.8"
      >
        {bottomText}
      </text>
    </svg>
  );

  if (!animated) return svg;

  return (
    <motion.div
      variants={stampDropVariants}
      initial="hidden"
      animate="visible"
      className="inline-block"
    >
      {svg}
    </motion.div>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  ariaLabel,
}) => {
  const { isTouch, prefersReduced } = useMotionCapabilities();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isTouch || prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-6, Math.min(6, dx * 0.14)),
      y: Math.max(-5, Math.min(5, dy * 0.14)),
    });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const inner = href ? (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`btn-shine ${className}`}
    >
      {children}
    </a>
  ) : (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`btn-shine ${className}`}
    >
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 380, damping: 24, mass: 0.5 }}
      className="inline-block"
    >
      {inner}
    </motion.div>
  );
};

export const CountUpStat: React.FC<{
  target: number;
  suffix?: string;
  prefix?: string;
  label: string;
}> = ({ target, suffix = '', prefix = '', label }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const { prefersReduced } = useMotionCapabilities();
  const [val, setVal] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      if (prefersReduced) setVal(target);
      return;
    }
    let start: number | null = null;
    const duration = 900;
    let rafId = 0;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, prefersReduced]);

  return (
    <div ref={ref} className="border-t border-[#CC2E18]/20 pt-4">
      <div className="font-editorial tabular-nums text-3xl font-semibold text-[#CC2E18] sm:text-4xl">
        {prefix}
        {val}
        {suffix}
      </div>
      <div className="mt-1 text-xs font-medium tracking-wide text-[#5A5F66]">{label}</div>
    </div>
  );
};

export const DestinationMarquee: React.FC = () => {
  const { lang } = useApp();
  const { prefersReduced, saveData, tabHidden } = useMotionCapabilities();

  const items =
    lang === 'id'
      ? [
          'New Zealand · Milford Sound',
          'Jepang · Tokyo & Kyoto',
          'Korea Selatan · Seoul & Jeju',
          'Eropa · Swiss, Italia, Prancis',
          'Australia · Melbourne & Tasmania',
          'Amerika Serikat · West & East Coast',
        ]
      : [
          'New Zealand · Milford Sound',
          'Japan · Tokyo & Kyoto',
          'South Korea · Seoul & Jeju',
          'Europe · Swiss Alps, Italy, France',
          'Australia · Melbourne & Tasmania',
          'United States · West & East Coast',
        ];

  const pause = prefersReduced || saveData || tabHidden;

  return (
    <div
      aria-label={lang === 'id' ? 'Daftar destinasi utama' : 'Featured destinations'}
      className="overflow-hidden border-y border-[#CC2E18]/15 bg-[#F3F4F6]/70 py-3.5"
    >
      <div
        className={`flex w-max items-center gap-8 whitespace-nowrap ${
          pause ? 'marquee-paused' : 'marquee-track'
        }`}
      >
        {[...items, ...items].map((label, idx) => (
          <div key={idx} className="flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#CC2E18]">
            <span>{label}</span>
            <span aria-hidden="true" className="text-[#FF8A75]">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const FloatingWhatsApp: React.FC = () => {
  const { lang, dict, segments } = useApp();
  const { prefersReduced } = useMotionCapabilities();
  const [root, second, third] = segments;

  // Lift above mobile sticky bars on package detail and open-trip detail views
  const hasStickyBottomBar =
    ((root === 'paket' || root === 'trips') && Boolean(second)) ||
    ((root === 'open-trip' || root === 'open-trips') && Boolean(second) && !third);

  return (
    <a
      href={buildWhatsAppUrl(getTopicWhatsAppMessage(lang, 'tailor'))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.common.chatWithUs}
      className={`fixed right-4 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-[#FF8A75]/40 bg-[#CC2E18] px-4 text-sm font-medium text-[#FAFAFA] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1B1E24] sm:right-6 lg:bottom-6 ${
        hasStickyBottomBar ? 'bottom-20 lg:bottom-6' : 'bottom-5'
      } ${prefersReduced ? '' : 'wa-pulse-calm'}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0 text-[#FF8A75]" aria-hidden="true" />
      <span className="hidden whitespace-nowrap sm:inline">{dict.common.chatWithUs}</span>
    </a>
  );
};

export const DecorativeBarcode: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 26"
    fill="none"
    aria-hidden="true"
    className={`h-6 w-24 opacity-55 ${className}`}
  >
    {[2, 6, 9, 14, 17, 23, 27, 30, 36, 40, 44, 50, 53, 59, 63, 68, 74, 77, 83, 88, 92, 98, 102, 108, 113].map(
      (x, i) => (
        <rect
          key={x}
          x={x}
          y="2"
          width={i % 3 === 0 ? 2.5 : 1.4}
          height="22"
          fill="currentColor"
        />
      )
    )}
  </svg>
);

export const RouteCodePill: React.FC<{
  from?: string;
  to: string;
  dark?: boolean;
}> = ({ from = 'CGK', to, dark = false }) => (
  <span
    className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider ${
      dark ? 'text-[#FF8A75]' : 'text-[#CC2E18]'
    }`}
  >
    <span>{from}</span>
    <span aria-hidden="true">→</span>
    <span>{to}</span>
  </span>
);

export const EditorialHeadline: React.FC<{
  text: string;
  italicPart?: string;
  className?: string;
  style?: React.CSSProperties;
}> = ({ text, italicPart, className = '', style }) => {
  if (!italicPart || !text.includes(italicPart)) {
    return (
      <span className={className} style={style}>
        {text}
      </span>
    );
  }
  const idx = text.indexOf(italicPart);
  const before = text.slice(0, idx);
  const after = text.slice(idx + italicPart.length);
  return (
    <span className={className} style={style}>
      {before}
      <em className="font-normal italic">{italicPart}</em>
      {after}
    </span>
  );
};

export const RevealBlock: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const { prefersReduced } = useMotionCapabilities();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
