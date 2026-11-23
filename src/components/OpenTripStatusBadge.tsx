import React from 'react';
import { AlertCircle, CalendarClock, CheckCircle2, Clock, Users } from 'lucide-react';
import { OpenTripComputedStatus } from '../types/travel';
import { useApp } from '../i18n/LanguageContext';

export const OpenTripStatusBadge: React.FC<{
  status: OpenTripComputedStatus;
  seatsLeft?: number;
}> = ({ status, seatsLeft }) => {
  const { dict } = useApp();

  const label =
    status === 'few_seats' && typeof seatsLeft === 'number'
      ? dict.openTrips.seatsLeftText.replace('{count}', String(seatsLeft))
      : dict.openTrips.statusLabels[status];

  const styles: Record<OpenTripComputedStatus, string> = {
    confirmed: 'border-[#2E7D5B]/30 bg-[#E8F4EE] text-[#2E7D5B]',
    open: 'border-[#C82F1B]/20 bg-[#FCE8E0] text-[#C82F1B]',
    few_seats: 'border-[#B7791F]/35 bg-[#FDF5E6] text-[#925E12]',
    full: 'border-[#6B5A55]/30 bg-[#EFEAE7] text-[#4E4441]',
    coming_soon: 'border-[#231917]/15 bg-[#FFF8F0] text-[#6B5A55]',
  };

  const dotColors: Record<OpenTripComputedStatus, string> = {
    confirmed: '#2E7D5B',
    open: '#C82F1B',
    few_seats: '#B7791F',
    full: '#6B5A55',
    coming_soon: '#9CA3AF',
  };

  const Icon =
    status === 'confirmed'
      ? CheckCircle2
      : status === 'few_seats'
      ? AlertCircle
      : status === 'full'
      ? Users
      : status === 'coming_soon'
      ? CalendarClock
      : Clock;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${styles[status]}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: dotColors[status] }}
      />
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">{label}</span>
    </span>
  );
};
