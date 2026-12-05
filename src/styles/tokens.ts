export const COLORS = {
  brand500: '#E23D26', // Exact Travajoy logo vermilion
  brand600: '#CC2E18', // Accessible vibrant logo-red for buttons, links, & text on light (5.07:1 on #FAFAFA, 5.29:1 on #FFFFFF)
  brand700: '#A82313', // Hover & pressed vermilion-red
  brand800: '#1B1E24', // Deep slate charcoal surface
  brand950: '#121316', // Dark editorial obsidian background
  // Aliases kept for backwards compatibility across components
  maroon600: '#CC2E18',
  maroon700: '#A82313',
  maroon800: '#1B1E24',
  maroon950: '#121316',
  blush100: '#F3F4F6', // Clean neutral architectural gray surface
  blush200: '#E5E7EB', // Subtle hairline divider gray
  rose100: '#F3F4F6',
  rose200: '#E5E7EB',
  champagne: '#FF8A75', // Crisp coral-vermilion accent for dark backgrounds & borders
  gold: '#FF8A75',
  logoVermilion: '#E23D26',
  logoCream: '#FEEDD6',
  cream: '#FAFAFA', // Primary clean off-white canvas
  ink: '#111111', // Primary obsidian-black typography & solid CTAs
  stone: '#5A5F66', // Secondary cool-neutral slate text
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
  flat: '0 1px 2px rgba(17, 18, 20, 0.04)',
  card: '0 8px 24px -8px rgba(17, 18, 20, 0.08), 0 2px 6px -1px rgba(17, 18, 20, 0.04)',
  floating: '0 20px 44px -12px rgba(17, 18, 20, 0.16), 0 4px 12px -2px rgba(17, 18, 20, 0.06)',
} as const;

export const GRADIENTS = {
  maroonHeroOverlay:
    'linear-gradient(180deg, rgba(17, 18, 20, 0.44) 0%, rgba(17, 18, 20, 0.30) 45%, rgba(17, 18, 20, 0.84) 100%)',
  maroonCardOverlay:
    'linear-gradient(180deg, rgba(17, 18, 20, 0.04) 0%, rgba(17, 18, 20, 0.28) 55%, rgba(17, 18, 20, 0.88) 100%)',
  maroonSection:
    'linear-gradient(135deg, #16181D 0%, #121316 58%, #38120E 100%)',
  darkMesh:
    'radial-gradient(ellipse at 18% 15%, rgba(226, 61, 38, 0.20) 0%, transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(255, 138, 117, 0.10) 0%, transparent 50%)',
} as const;
