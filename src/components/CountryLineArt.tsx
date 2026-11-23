import React from 'react';
import { motion } from 'motion/react';
import { CountryId } from '../types/travel';
import { EASE_EDITORIAL } from '../motion/presets';

interface CountryLineArtProps {
  country: CountryId;
  active?: boolean;
  className?: string;
  strokeColor?: string;
}

const COUNTRY_PATHS: Record<CountryId, string[]> = {
  // Southern Alps peaks + Milford reflection ridge
  'new-zealand': [
    'M8 82 L36 32 L54 58 L76 22 L106 72 L124 48 L152 82',
    'M22 88 H138',
    'M34 96 H120',
  ],
  // Mt Fuji silhouette + Torii gate
  japan: [
    'M12 86 C36 74 52 50 66 26 L94 26 C108 50 124 74 148 86',
    'M62 38 Q80 46 98 38',
    'M48 64 H112 M54 71 H106 M64 64 V92 M96 64 V92',
  ],
  // Korean Bukchon palace curved roofline + pillars
  'south-korea': [
    'M18 48 Q80 28 142 48',
    'M28 56 Q80 40 132 56',
    'M38 56 V88 M66 52 V88 M94 52 V88 M122 56 V88',
    'M24 88 H136',
  ],
  // Eiffel Tower + Alpine arc
  europe: [
    'M80 14 L74 44 L60 76 L46 92 M80 14 L86 44 L100 76 L114 92',
    'M64 62 H96 M69 44 H91',
    'M66 92 C72 80 88 80 94 92',
  ],
  // Sydney Opera House iconic shells
  australia: [
    'M16 86 H144',
    'M26 86 C28 54 46 32 68 24 C66 52 64 72 64 86',
    'M56 86 C60 56 76 34 98 28 C94 54 92 72 92 86',
    'M86 86 C92 64 106 48 124 44 C120 64 118 76 118 86',
  ],
  // Statue of Liberty crown & torch
  usa: [
    'M80 16 L80 28 M64 24 L70 34 M96 24 L90 34 M52 40 L64 46 M108 40 L96 46',
    'M62 50 C62 36 98 36 98 50 L102 88 H58 Z',
    'M40 28 L44 16 L48 28 M44 28 V88',
  ],
};

export const CountryLineArt: React.FC<CountryLineArtProps> = ({
  country,
  active = true,
  className = '',
  strokeColor = 'currentColor',
}) => {
  const paths = COUNTRY_PATHS[country] || COUNTRY_PATHS['new-zealand'];

  return (
    <svg
      viewBox="0 0 160 108"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {paths.map((d, idx) => (
        <motion.path
          key={`${country}-${idx}`}
          d={d}
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={
            active
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0.25, opacity: 0.35 }
          }
          transition={{
            duration: 0.85,
            delay: idx * 0.12,
            ease: EASE_EDITORIAL,
          }}
        />
      ))}
    </svg>
  );
};
