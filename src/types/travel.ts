export type Lang = 'id' | 'en';

export type CountryId =
  | 'new-zealand'
  | 'japan'
  | 'south-korea'
  | 'europe'
  | 'australia'
  | 'usa';

export type TripCategory = 'standard' | 'thematic';

export type ActivityLevel = 'relaxed' | 'moderate' | 'active';

export type BudgetTier = 'comfort' | 'premium' | 'luxury';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface LocalizedList {
  id: string[];
  en: string[];
}

export interface ItineraryDay {
  day: number;
  title: LocalizedText;
  description: LocalizedText;
  highlightPlace?: string;
}

export interface MedicalMeta {
  disclaimer: LocalizedText;
  faq: {
    question: LocalizedText;
    answer: LocalizedText;
  }[];
  packageTiers: LocalizedList;
}

export interface TravelPackage {
  id: string;
  slug: string;
  country: CountryId;
  title: LocalizedText;
  type: TripCategory;
  themeTag?: LocalizedText;
  durationDays: number;
  durationLabel: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedList;
  itinerary: ItineraryDay[];
  included: LocalizedList;
  excluded: LocalizedList;
  bestTime: LocalizedText;
  activityLevel: ActivityLevel;
  accommodationStyle: LocalizedText;
  priceStart: LocalizedText;
  priceValueMillionIdr: number; // for sorting and budget filter
  budgetTier: BudgetTier;
  priceNote: LocalizedText;
  images: {
    src: string;
    alt: LocalizedText;
  }[];
  requirements?: LocalizedList;
  practicalNotes?: LocalizedList;
  isFeatured?: boolean;
  isMedical?: boolean;
  medicalMeta?: MedicalMeta;
}

export interface DestinationQuickFacts {
  flightTime: LocalizedText;
  timeDiff: LocalizedText;
  currency: LocalizedText;
  plugType: LocalizedText;
  language: LocalizedText;
  idealDuration: LocalizedText;
  bestMonthsSummary: LocalizedText;
}

export interface DestinationSpot {
  id: string;
  name: LocalizedText;
  areaLabel: LocalizedText;
  lonLat: [number, number];
  recommendedNights: LocalizedText;
  bestFor: LocalizedText;
  summary: LocalizedText;
  accessNote: LocalizedText;
}

export type MonthRating = 'ideal' | 'good' | 'caution';

export interface MonthSuitability {
  monthIndex: number; // 0..11
  rating: MonthRating;
  note: LocalizedText;
}

export interface DestinationMapBounds {
  minLon: number;
  maxLon: number;
  minLat: number;
  maxLat: number;
}

export interface DestinationInfo {
  id: CountryId;
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  intro: LocalizedText;
  quickFacts: DestinationQuickFacts;
  mapBounds: DestinationMapBounds;
  featuredSpots: DestinationSpot[];
  whyGo: {
    title: LocalizedText;
    detail: LocalizedText;
  }[];
  monthlyCalendar: MonthSuitability[];
  seasons: {
    season: LocalizedText;
    months: LocalizedText;
    weather: LocalizedText;
    verdict: LocalizedText;
  }[];
  practicalTips: {
    visa: LocalizedText;
    weather: LocalizedText;
    transport: LocalizedText;
    foodAndHalal: LocalizedText;
    moneyAndTipping: LocalizedText;
    bookingAndMistake: LocalizedText;
    drivingOrSeasonNote?: LocalizedText;
  };
  heroImage: string;
  heroAlt: LocalizedText;
}

export type OpenTripRawStatus = 'open' | 'confirmed' | 'full' | 'coming_soon';
export type OpenTripComputedStatus = 'open' | 'few_seats' | 'confirmed' | 'full' | 'coming_soon';

export interface TourLeader {
  name: string;
  role: LocalizedText;
  bio: LocalizedText;
  languages: string;
  image: string;
}

export interface OpenTripDeparture {
  id: string;
  slug: string;
  packageSlug: string;
  country: CountryId;
  title: LocalizedText;
  dateWindowLabel: LocalizedText;
  startDate: string; // ISO YYYY-MM-DD
  endDate: string;   // ISO YYYY-MM-DD
  departureCity: string[];
  meetingPoint: LocalizedText;
  pricePerPax: number; // IDR
  priceDisplay: LocalizedText;
  singleSupplement: number;
  singleSupplementDisplay: LocalizedText;
  earlyBirdPrice?: number;
  earlyBirdDisplay?: LocalizedText;
  earlyBirdDeadline?: string; // ISO YYYY-MM-DD
  minPax: number;
  maxPax: number;
  seatsBooked: number;
  status: OpenTripRawStatus;
  tourLeader: TourLeader;
  depositAmount: LocalizedText;
  paymentDeadlineDays: number;
  visaDeadlineDays: number;
  flightsIncluded: boolean;
  notes: LocalizedText;
  licenseRequirement?: LocalizedText;
}

export interface BlogArticle {
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  readMinutes: number;
  publishedDate: string;
  excerpt: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  paragraphs: LocalizedList;
}
