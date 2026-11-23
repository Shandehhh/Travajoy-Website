import { LocalizedText } from '../types/travel';

export interface CardNetworkConfig {
  id: 'visa' | 'mastercard' | 'jcb' | 'amex';
  name: string;
  confirmed: boolean;
  note?: LocalizedText;
}

export const SITE_CONFIG = {
  reviews: {
    googleReviewsUrl: '#google-reviews-placeholder',
    instagramUrl: '#instagram-reviews-placeholder',
    googleReviewsPlaceholderLabel: {
      id: '[Link Google Reviews akan diisi di site.config.ts]',
      en: '[Google Reviews link placeholder in site.config.ts]',
    },
    instagramPlaceholderLabel: {
      id: '[Link Instagram akan diisi di site.config.ts]',
      en: '[Instagram link placeholder in site.config.ts]',
    },
  },
  payment: {
    providerPlaceholder: {
      id: '[penyedia pembayaran resmi, mis. Midtrans / Xendit]',
      en: '[payment provider placeholder]',
    },
    cardNetworks: [
      { id: 'visa', name: 'Visa', confirmed: true },
      { id: 'mastercard', name: 'Mastercard', confirmed: true },
      {
        id: 'jcb',
        name: 'JCB',
        confirmed: false,
        note: { id: '[konfirmasi]', en: '[confirm]' },
      },
      {
        id: 'amex',
        name: 'American Express',
        confirmed: false,
        note: { id: '[konfirmasi]', en: '[confirm]' },
      },
    ] as CardNetworkConfig[],
    bankTransfers: {
      id: 'Transfer bank ([BCA / Mandiri, konfirmasi nama bank]) dan [metode lain, mis. Virtual Account]',
      en: 'Bank transfer ([bank names placeholder]) and [other methods placeholder]',
    },
    currencyNote: {
      id: 'Mata uang tagihan: IDR [atau mata uang lain, konfirmasi]. Bank penerbit kartu Anda mungkin mengenakan biaya konversi valuta asing sesuai kebijakannya.',
      en: 'Billing currency: IDR [or other, confirm]. Your card issuer may apply its own foreign-currency or cross-border fees.',
    },
    securityCopy: {
      id: 'Data kartu Anda dikirim langsung ke penyedia layanan pembayaran terenkripsi (3-D Secure bila didukung). Travajoy tidak pernah melihat atau menyimpan nomor kartu Anda. [konfirmasi]',
      en: 'Your card details go straight to the payment provider with 3-D Secure verification where supported. Travajoy never sees or stores your card number. [confirm]',
    },
    surchargeNote: {
      id: 'Biaya kartu: [biaya tambahan x% / tanpa biaya tambahan], selalu diinformasikan tertulis sebelum Anda melakukan pembayaran.',
      en: 'Card fee: [surcharge x% / no surcharge], stated clearly before you pay.',
    },
    installmentsNote: {
      id: 'Cicilan: [Cicilan 0% tersedia bersama bank mitra, konfirmasi ketersediaan, tenor, dan minimum transaksi].',
      en: 'Installments: [0% installment with partner banks, confirm availability, terms, and minimum amount].',
    },
    refundPolicyNote: {
      id: 'Pengembalian dana (refund) mengikuti ketentuan pembatalan paket terkait dan dikembalikan ke metode pembayaran awal Anda. [konfirmasi]',
      en: 'Refunds follow the applicable cancellation policy and are returned to your original payment method. [confirm]',
    },
  },
  workflow: {
    followUpTiming: { id: '[1 hari kerja]', en: '[1 working day]' },
    proposalTiming: { id: '[x hari kerja]', en: '[x working days]' },
    revisionRounds: {
      id: '[Jumlah revisi: sesuai kebutuhan hingga rute terasa pas]',
      en: '[Revision rounds: as many as needed until it feels right]',
    },
    dpPercentage: '[x%]',
    finalPaymentDaysBefore: 30,
    finalZoomWindowLabel: { id: '[7-14 hari sebelum berangkat]', en: '[7-14 days before departure]' },
    standbyHours: {
      id: '[Jam layanan WhatsApp selama perjalanan, mis. 07.00 - 22.00 WIB + kontak darurat]',
      en: '[Support hours placeholder, e.g. WhatsApp concierge hours + emergency contact]',
    },
    lastMinuteRule: {
      id: 'Berangkat kurang dari 30 hari? Pelunasan penuh dilakukan saat konfirmasi booking. [konfirmasi kebijakan]',
      en: 'Last-minute trip? Full payment is due at confirmation. [confirm policy]',
    },
    cancellationSummary: {
      id: '[Ringkasan kebijakan pembatalan: setelah DP dibayarkan, biaya yang sudah disetor ke maskapai, hotel, atau operator lokal mengikuti aturan masing-masing vendor. Skema persentase denda berdasarkan H-berapa hari sebelum berangkat: H-[x] sebesar [x%], H-[y] sebesar [y%], konfirmasi kebijakan resmi].',
      en: '[Cancellation summary placeholder: once DP is paid, non-refundable supplier deposits for flights, hotels, or local operators apply as charged. Tiered schedule example: [x+] days prior [x% fee], under [y] days [y% fee], confirm exact policy].',
    },
  },
} as const;
