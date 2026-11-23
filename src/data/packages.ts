import { NZ_JP_KR_PACKAGES } from './packages_nz_jp_kr';
import { EU_AU_US_PACKAGES } from './packages_eu_au_us';
import { CountryId, TravelPackage } from '../types/travel';

// Combined catalog of all 55 standard and thematic travel packages.
// Edit regional lists in packages_nz_jp_kr.ts or packages_eu_au_us.ts to adjust prices, nights, or itineraries.
export const PACKAGES: TravelPackage[] = [
  ...NZ_JP_KR_PACKAGES,
  ...EU_AU_US_PACKAGES,
];

export function getPackageBySlug(slug: string): TravelPackage | undefined {
  return PACKAGES.find((p) => p.slug === slug || p.id === slug);
}

export function getPackagesByCountry(country: CountryId): TravelPackage[] {
  return PACKAGES.filter((p) => p.country === country);
}

export function getFeaturedThematicPackages(): TravelPackage[] {
  return PACKAGES.filter((p) => p.type === 'thematic' && p.isFeatured);
}

export function getPopularStandardPackages(): TravelPackage[] {
  return PACKAGES.filter((p) => p.type === 'standard' && p.isFeatured);
}
