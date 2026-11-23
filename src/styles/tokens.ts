export const COLORS = {
  brand500: '#E23D26', // Exact sampled vermilion-red from Travajoy logo
  brand600: '#C82F1B', // Accessible primary button/link crimson-vermilion (5.14:1 on cream)
  brand700: '#A82313', // Hover & pressed state
  brand800: '#7C180D', // Deep crimson surface
  brand950: '#2B0B08', // Dark editorial espresso-crimson background
  // Aliases kept for backwards compatibility
  maroon600: '#C82F1B',
  maroon700: '#A82313',
  maroon800: '#7C180D',
  maroon950: '#2B0B08',
  blush100: '#FCE8E0',
  blush200: '#F4CFC2',
  rose100: '#FCE8E0',
  rose200: '#F4CFC2',
  champagne: '#E5B466', // Warm sunlit gold for dark backgrounds, lines, stamps
  gold: '#E5B466',
  logoCream: '#FEEDD6', // Exact sampled warm cream from Travajoy logo lettering
  cream: '#FFF8F0', // Main page warm ivory-cream background
  ink: '#231917', // Primary espresso-black text
  stone: '#6B5A55', // Secondary warm taupe text
  success: '#2E7D5B',
  warning: '#B7791F',
} as const;

export const AIRPORT_CODES: Record<string, string> = {
  'new-zealand': 'AKL',
  japan: 'HND',
  'south-korea': 'ICN',
  europe: 'ZRH',
  australia: 'SYD',
  usa: 'LAX',
};

export const ELEVATION = {
  flat: '0 1px 2px rgba(35, 25, 23, 0.04)',
  card: '0 8px 24px -6px rgba(43, 11, 8, 0.09), 0 2px 6px -1px rgba(43, 11, 8, 0.04)',
  floating: '0 20px 44px -12px rgba(43, 11, 8, 0.17), 0 4px 12px -2px rgba(43, 11, 8, 0.06)',
} as const;

export const GRADIENTS = {
  maroonHeroOverlay:
    'linear-gradient(180deg, rgba(43, 11, 8, 0.42) 0%, rgba(43, 11, 8, 0.54) 45%, rgba(43, 11, 8, 0.90) 100%)',
  maroonCardOverlay:
    'linear-gradient(180deg, rgba(43, 11, 8, 0.05) 0%, rgba(43, 11, 8, 0.35) 55%, rgba(43, 11, 8, 0.92) 100%)',
  maroonSection:
    'linear-gradient(135deg, #D93822 0%, #B82716 55%, #7C180D 100%)',
  darkMesh:
    'radial-gradient(ellipse at 18% 15%, rgba(226, 61, 38, 0.34) 0%, transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(229, 180, 102, 0.14) 0%, transparent 50%)',
} as const;
