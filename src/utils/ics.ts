import { OpenTripDeparture } from '../types/travel';

function formatIcsDate(isoDate: string): string {
  return isoDate.replace(/-/g, '');
}

function addOneDay(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10).replace(/-/g, '');
}

export function downloadOpenTripIcs(trip: OpenTripDeparture, lang: 'id' | 'en') {
  const title = trip.title[lang];
  const desc =
    lang === 'id'
      ? `Open Trip TRAVAJOY (${trip.dateWindowLabel.id}). Kota berangkat: ${trip.departureCity.join(', ')}. Catatan: ${trip.notes.id}`
      : `TRAVAJOY Open Trip (${trip.dateWindowLabel.en}). Departing from: ${trip.departureCity.join(', ')}. Note: ${trip.notes.en}`;

  const dtStart = formatIcsDate(trip.startDate);
  const dtEnd = addOneDay(trip.endDate);
  const uid = `${trip.id}@travajoy.com`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//TRAVAJOY//Open Trip Schedule//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:TRAVAJOY Open Trip - ${title}`,
    `DESCRIPTION:${desc.replace(/\n/g, '\\n')}`,
    `LOCATION:${trip.country.toUpperCase()}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `travajoy-${trip.slug}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
