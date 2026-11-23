import { Lang } from '../types/travel';

// Placeholder WhatsApp number: replace digits with real company WhatsApp when launching
export const TRAVAJOY_WHATSAPP_NUMBER = '628110000000';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${TRAVAJOY_WHATSAPP_NUMBER}?text=${encoded}`;
}

export function getPackageWhatsAppMessage(lang: Lang, packageTitle: string, countryName: string): string {
  if (lang === 'en') {
    return `Hi Travajoy, I'd like to ask about the "${packageTitle}" (${countryName}) itinerary. We are planning around [month] for [number] travelers.`;
  }
  return `Halo Travajoy, saya ingin bertanya tentang paket "${packageTitle}" (${countryName}). Rencananya untuk bulan [bulan] dengan [jumlah] peserta.`;
}

export function getOpenTripWhatsAppMessage(
  lang: Lang,
  tripTitle: string,
  dateRange: string,
  seatsSummary?: string
): string {
  if (lang === 'en') {
    const seatsPart = seatsSummary ? ` (${seatsSummary})` : '';
    return `Hi Travajoy, I'd like to join / check seats for the Open Trip: "${tripTitle}" departing ${dateRange}${seatsPart}.`;
  }
  const seatsPart = seatsSummary ? ` (${seatsSummary})` : '';
  return `Halo Travajoy, saya ingin ikut / cek sisa kursi untuk Open Trip "${tripTitle}" keberangkatan ${dateRange}${seatsPart}.`;
}

export function getCustomTripWhatsAppMessage(lang: Lang, summary: {
  name?: string;
  destinations: string[];
  month: string;
  days: number;
  adults: number;
  children: number;
  budget: string;
}): string {
  const destText = summary.destinations.join(', ') || '-';
  if (lang === 'en') {
    return `Hi Travajoy, I just submitted a tailor-made trip brief${summary.name ? ` under ${summary.name}` : ''}:\n- Destinations: ${destText}\n- Timing: ${summary.month || 'Flexible'} (${summary.days} days)\n- Travelers: ${summary.adults} adults, ${summary.children} children\n- Est. budget: ${summary.budget}`;
  }
  return `Halo Travajoy, saya baru mengisi form rencana trip tailor-made${summary.name ? ` atas nama ${summary.name}` : ''}:\n- Destinasi: ${destText}\n- Perkiraan waktu: ${summary.month || 'Fleksibel'} (${summary.days} hari)\n- Peserta: ${summary.adults} dewasa, ${summary.children} anak\n- Perkiraan budget: ${summary.budget}`;
}

export function getTopicWhatsAppMessage(lang: Lang, topic: 'tailor' | 'package' | 'openTrip' | 'medical'): string {
  if (lang === 'en') {
    switch (topic) {
      case 'tailor':
        return 'Hi Travajoy, I would like to discuss planning a tailor-made trip.';
      case 'package':
        return 'Hi Travajoy, I have a question about one of your standard or thematic itineraries.';
      case 'openTrip':
        return 'Hi Travajoy, I would like information about your 2027 small-group Open Trip departures.';
      case 'medical':
        return 'Hi Travajoy, I would like to ask about travel coordination for a Ningen Dock / Medical Check-up trip.';
    }
  }
  switch (topic) {
    case 'tailor':
      return 'Halo Travajoy, saya ingin berdiskusi untuk merancang trip tailor-made.';
    case 'package':
      return 'Halo Travajoy, saya ingin bertanya tentang salah satu paket standar atau tematik.';
    case 'openTrip':
      return 'Halo Travajoy, saya ingin menanyakan jadwal keberangkatan Open Trip 2027.';
    case 'medical':
      return 'Halo Travajoy, saya ingin bertanya soal koordinasi perjalanan Medical Check-Up (Ningen Dock).';
  }
}
