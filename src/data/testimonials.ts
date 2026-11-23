import { CountryId, LocalizedText } from '../types/travel';
import { IMAGES } from './images';

export type TestimonialSource = 'Google review' | 'Instagram' | 'WhatsApp' | 'Email' | 'Video';
export type TestimonialCardVariant = 'quote' | 'whatsapp' | 'video';

export interface TestimonialItem {
  id: string;
  guestName: string;
  city: string;
  tripTitle: string;
  packageSlug?: string;
  country: CountryId;
  tripDate: string;
  quote: LocalizedText;
  rating?: number; // optional 1-5; aggregate rating stays hidden unless >= 10 real ratings exist
  photo?: string;
  source: TestimonialSource;
  variant: TestimonialCardVariant;
  hasConsent: boolean;
  featured: boolean;
}

/**
 * Honesty rule:
 * Replace these bracketed placeholders strictly with real, consented traveler stories.
 * Entries with `hasConsent: false` are automatically withheld from display.
 * Aggregate ratings remain hidden until at least 10 real numeric `rating` entries are present.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'story-nz-campervan',
    guestName: '[Nama Tamu - Keluarga NZ]',
    city: '[Jakarta]',
    tripTitle: 'Campervan Adventure South Island 9D8N',
    packageSlug: 'nz-campervan-south-island-9d8n',
    country: 'new-zealand',
    tripDate: '[Tanggal berangkat]',
    quote: {
      id: '[Kutipan placeholder: Cerita tamu tentang ritme menyetir campervan bersama dua anak dari Christchurch menuju Milford Sound dan tempat holiday park yang pas.]',
      en: '[Quote placeholder: Guest feedback on daily campervan driving pace with young children between Christchurch, Lake Tekapo, and Milford Sound.]',
    },
    photo: IMAGES.campervanNz,
    source: 'WhatsApp',
    variant: 'quote',
    hasConsent: true,
    featured: true,
  },
  {
    id: 'story-jp-medical',
    guestName: '[Nama Tamu - Ningen Dock]',
    city: '[Surabaya]',
    tripTitle: 'Tokyo Ningen Dock & Onsen 6D5N',
    packageSlug: 'japan-medical-tokyo-ningen-dock-6d5n',
    country: 'japan',
    tripDate: '[Tanggal berangkat]',
    quote: {
      id: '[Kutipan WhatsApp placeholder: Catatan pendampingan orang tua saat jadwal check-up rumah sakit di Tokyo, penerjemah medis, dan pilihan hotel dekat stasiun.]',
      en: '[WhatsApp quote placeholder: Note on taking parents to Tokyo for a scheduled Ningen Dock screening with medical interpreter and step-free hotel.]',
    },
    photo: IMAGES.medicalTokyo,
    source: 'WhatsApp',
    variant: 'whatsapp',
    hasConsent: true,
    featured: false,
  },
  {
    id: 'story-kr-autumn',
    guestName: '[Nama Tamu - Open Trip Korea]',
    city: '[Bandung]',
    tripTitle: 'Open Trip Korea Classic 8D7N',
    packageSlug: 'south-korea-classic-seoul-busan-7d6n',
    country: 'south-korea',
    tripDate: '[Tanggal berangkat]',
    quote: {
      id: '[Kutipan video placeholder: Kesan ikut grup kecil berdua belas ke Seoul dan Busan dengan waktu bebas sore hari tanpa terasa seperti rombongan bus besar.]',
      en: '[Video story placeholder: Sharing what traveling Seoul and Busan in a small group of twelve felt like with free evenings to dine independently.]',
    },
    photo: IMAGES.southKorea,
    source: 'Video',
    variant: 'video',
    hasConsent: true,
    featured: false,
  },
  {
    id: 'story-eu-swiss',
    guestName: '[Nama Tamu - Kereta Swiss]',
    city: '[Jakarta]',
    tripTitle: 'Swiss Alpine Rail & Lakes 9D8N',
    packageSlug: 'europe-swiss-scenic-rail-8d7n',
    country: 'europe',
    tripDate: '[Tanggal berangkat]',
    quote: {
      id: '[Kutipan placeholder: Catatan perjalanan naik kereta antara Lucerne, Interlaken, dan Zermatt dengan sistem kirim koper agar tidak repot di stasiun.]',
      en: '[Quote placeholder: Reflections on connecting Lucerne, Interlaken, and Zermatt by mountain rail without hauling large bags between platforms.]',
    },
    photo: IMAGES.europe,
    source: 'Email',
    variant: 'quote',
    hasConsent: true,
    featured: false,
  },
  {
    id: 'story-us-harley',
    guestName: '[Nama Tamu - Route 66]',
    city: '[Medan]',
    tripTitle: 'Route 66 & Southwest Harley Tour 10D9N',
    packageSlug: 'usa-harley-route-66-10d9n',
    country: 'usa',
    tripDate: '[Tanggal berangkat]',
    quote: {
      id: '[Kutipan placeholder: Pengalaman sewa motor touring di Amerika Barat, rute harian yang masuk akal, dan dukungan tim saat persiapan dokumen IDP.]',
      en: '[Quote placeholder: Notes on daily motorcycle distances across the American Southwest, IDP prep, and luggage support along Route 66.]',
    },
    photo: IMAGES.harleyTouring,
    source: 'Instagram',
    variant: 'quote',
    hasConsent: true,
    featured: false,
  },
  {
    id: 'story-au-coast',
    guestName: '[Nama Tamu - Great Ocean Road]',
    city: '[Tangerang]',
    tripTitle: 'Melbourne & Great Ocean Road 6D5N',
    packageSlug: 'australia-melbourne-great-ocean-road-6d5n',
    country: 'australia',
    tripDate: '[Tanggal berangkat]',
    quote: {
      id: '[Kutipan placeholder: Liburan keluarga 6 hari menyusuri pesisir Victoria dengan jeda istirahat santai untuk anak dan pengemudi.]',
      en: '[Quote placeholder: Six relaxed days driving Victoria’s coast with well-timed town stops for both kids and drivers.]',
    },
    photo: IMAGES.australia,
    source: 'Google review',
    variant: 'quote',
    hasConsent: true,
    featured: false,
  },
];

export function getPublishedTestimonials(): TestimonialItem[] {
  return TESTIMONIALS.filter((t) => t.hasConsent);
}

export function getTestimonialsForCountry(country: CountryId): TestimonialItem[] {
  return getPublishedTestimonials().filter((t) => t.country === country);
}

export function getTestimonialsForPackage(packageSlug: string, country: CountryId): TestimonialItem[] {
  const published = getPublishedTestimonials();
  const exact = published.filter((t) => t.packageSlug === packageSlug);
  if (exact.length > 0) return exact;
  return published.filter((t) => t.country === country);
}

/**
 * Only compute and expose an aggregate score when at least 10 verified numeric ratings exist.
 */
export function computeAggregateRating(
  items: TestimonialItem[]
): { average: number; count: number } | null {
  const rated = items.filter(
    (t) => t.hasConsent && typeof t.rating === 'number' && t.rating >= 1 && t.rating <= 5
  );
  if (rated.length < 10) return null;
  const sum = rated.reduce((acc, item) => acc + (item.rating || 0), 0);
  return {
    average: Math.round((sum / rated.length) * 10) / 10,
    count: rated.length,
  };
}
