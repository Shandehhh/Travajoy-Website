import React from 'react';
import { motion } from 'motion/react';
import { EASE_EDITORIAL } from '../motion/presets';

export const TRAVAJOY_LOGO_SRC = '/assets/aistudio/logo_reserva_ig_3508676b.png';

interface BrandMarkProps {
  variant?: 'maroon' | 'brand' | 'cream';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
  animateStroke?: boolean;
}

const BADGE_SIZE_CLASS: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-9 w-9 sm:h-10 sm:w-10',
  md: 'h-11 w-11 sm:h-12 sm:w-12',
  lg: 'h-20 w-20 sm:h-24 sm:w-24',
};

const WORDMARK_SIZE_CLASS: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'text-xl sm:text-2xl',
  md: 'text-2xl sm:text-[1.75rem]',
  lg: 'text-3xl sm:text-4xl',
};

export const TravajoyLogoBadge: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  variant?: 'maroon' | 'brand' | 'cream';
  animateStroke?: boolean;
  className?: string;
}> = ({ size = 'sm', variant = 'brand', animateStroke = false, className = '' }) => {
  const ringClass =
    variant === 'cream'
      ? 'ring-2 ring-[#FEEDD6]/55 shadow-[0_8px_22px_-4px_rgba(43,11,8,0.45)]'
      : 'ring-1 ring-[#C82F1B]/25 shadow-[0_6px_18px_-4px_rgba(200,47,27,0.3)]';

  return (
    <motion.span
      initial={animateStroke ? { scale: 0.86, opacity: 0 } : false}
      animate={animateStroke ? { scale: 1, opacity: 1 } : undefined}
      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E23D26] ${BADGE_SIZE_CLASS[size]} ${ringClass} ${className}`}
    >
      <img
        src={TRAVAJOY_LOGO_SRC}
        alt="Travajoy"
        className="h-full w-full scale-[1.18] object-cover object-[50%_48.5%]"
      />
    </motion.span>
  );
};

export const TravajoyWordmark: React.FC<BrandMarkProps> = ({
  variant = 'brand',
  size = 'sm',
  showWordmark = true,
  className = '',
  animateStroke = false,
}) => {
  const textColor = variant === 'cream' ? '#FEEDD6' : '#C82F1B';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <TravajoyLogoBadge size={size} variant={variant} animateStroke={animateStroke} />
      {showWordmark && (
        <span
          className={`font-editorial font-semibold tracking-[-0.03em] ${WORDMARK_SIZE_CLASS[size]}`}
          style={{ color: textColor }}
        >
          Travajoy
        </span>
      )}
    </span>
  );
};
