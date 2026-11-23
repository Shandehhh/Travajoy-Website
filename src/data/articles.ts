import { BlogArticle } from '../types/travel';
import { IMAGES } from './images';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'menghitung-jarak-road-trip-new-zealand',
    title: {
      id: 'Cara menghitung jam nyetir yang masuk akal di South Island New Zealand',
      en: 'How to pace driving days realistically across New Zealand’s South Island',
    },
    category: { id: 'Perencanaan Rute', en: 'Route Planning' },
    readMinutes: 4,
    publishedDate: '2026-10-12',
    excerpt: {
      id: 'Google Maps bilang 2,5 jam, kenyataannya bisa 4 jam lebih. Ini patokan yang kami pakai saat menyusun rute self-drive dan campervan.',
      en: 'Maps might say 2.5 hours, yet the actual stretch often takes 4+. Here is the rule of thumb we use for self-drive and campervan routes.',
    },
    image: IMAGES.campervanNz,
    imageAlt: {
      id: 'Campervan putih terparkir di tepi danau tenang dengan pegunungan bersalju di New Zealand',
      en: 'Modern white campervan parked beside a misty alpine lake in New Zealand',
    },
    paragraphs: {
      id: [
        'Banyak tamu datang dengan daftar delapan kota di South Island untuk waktu tujuh hari. Di atas kertas terlihat memungkinkan karena jarak antar kotanya cuma 180 sampai 250 kilometer.',
        'Masalahnya, jalan di South Island hampir semuanya dua lajur berliku di pinggir gunung dan jembatan satu jalur. Kalau Anda membawa campervan besar atau baru pertama kali menyetir di luar negeri, kecepatan rata-rata jarang menyentuh 80 km/jam.',
        'Patokan yang selalu kami pakai di Travajoy: batasi jarak berkendara maksimal 220 kilometer atau sekitar 3 jam di peta per hari, dan usahakan tiba di holiday park atau hotel sebelum matahari terbenam. Di luar kota besar, lampu jalan sangat minim dan hewan liar sering menyeberang saat senja.',
        'Hasilnya, Anda masih punya waktu menyeduh kopi di pinggir Danau Pukaki atau berhenti mendadak di jalur Hooker Valley tanpa terburu-buru mengejar check-in.',
      ],
      en: [
        'Many guests arrive with an eight-town South Island checklist for a seven-day window. On paper it looks reasonable because each leg is only 180 to 250 kilometers.',
        'In reality, South Island highways are mostly winding two-lane mountain roads with frequent one-lane bridges. When driving a larger motorhome, average speeds rarely hold near 80 km/h.',
        'Our working rule at Travajoy: cap daily driving at roughly 220 km (around 3 map hours) and aim to reach your holiday park or lodge before dusk. Street lighting disappears outside towns, and wildlife crosses roads at twilight.',
        'Keeping days lighter leaves room for an unhurried coffee beside Lake Pukaki or an impromptu walk up Hooker Valley without stressing over late check-ins.',
      ],
    },
  },
  {
    slug: 'persiapan-ningen-dock-tokyo',
    title: {
      id: 'Yang perlu Anda ketahui sebelum menjadwalkan Ningen Dock di Tokyo',
      en: 'What to know before scheduling a Ningen Dock check-up in Tokyo',
    },
    category: { id: 'Koordinasi Medis', en: 'Medical Travel' },
    readMinutes: 5,
    publishedDate: '2026-09-28',
    excerpt: {
      id: 'Mengajak orang tua medical check-up ke Jepang butuh urutan hari yang tenang, puasa yang jelas, dan hotel dekat rumah sakit.',
      en: 'Taking parents to Japan for a comprehensive screening works best with calm spacing, clear fasting prep, and a hotel close to the clinic.',
    },
    image: IMAGES.medicalTokyo,
    imageAlt: {
      id: 'Ruang tunggu fasilitas kesehatan berinterior kayu hangat dan cahaya alami di Tokyo',
      en: 'Calm sunlit wellness lounge with oak wood paneling in Tokyo',
    },
    paragraphs: {
      id: [
        'Ningen Dock bukan pemeriksaan kilat yang diselipkan di tengah jadwal belanja. Untuk hasil yang akurat, tamu harus berpuasa sejak malam sebelumnya dan hadir sekitar pukul 08.00 pagi dalam kondisi cukup tidur.',
        'Karena itu, kami selalu menempatkan jadwal tes di hari kedua atau ketiga setelah tiba di Tokyo, bukan keesokan paginya setelah penerbangan malam dari Jakarta. Satu hari penuh untuk istirahat dan adaptasi suhu jauh membantu kestabilan tekanan darah maupun kondisi perut.',
        'Selama proses pemeriksaan, interpreter medis berbahasa Indonesia atau Inggris mendampingi alur registrasi hingga pembacaan instruksi alat. Setelah selesai tengah hari, sisa hari dibiarkan ringan: makan bubur hangat atau sup ringan, lalu istirahat di kamar hotel yang berjarak kurang dari 15 menit taksi.',
        'Penting untuk diingat bahwa Travajoy hanya menangani perjalanan, penjadwalan, dan penerjemahan. Seluruh keputusan klinis dan biaya pemeriksaan medis ditangani langsung oleh rumah sakit mitra.',
      ],
      en: [
        'A Ningen Dock screening is not an errand to squeeze between shopping stops. Accurate blood work and imaging require overnight fasting and arriving around 8:00 AM well rested.',
        'We always schedule the screening on day two or three in Tokyo rather than the morning right after an overnight flight from Jakarta. Giving your body one full day to settle helps stabilize blood pressure and digestion.',
        'On check-up morning, an Indonesian or English medical interpreter walks with you from intake through each station. Once midday tests wrap up, we keep the afternoon deliberately quiet: a gentle warm meal and a short taxi ride back to your hotel.',
        'As a travel coordinator, Travajoy handles flights, hotels, appointments, and translation, while all medical opinions and test fees are handled directly by the partner hospital.',
      ],
    },
  },
  {
    slug: 'open-trip-atau-tailor-made',
    title: {
      id: 'Kapan lebih masuk akal pilih Open Trip, kapan sebaiknya Tailor-Made?',
      en: 'When to pick an Open Trip, and when Tailor-Made makes more sense',
    },
    category: { id: 'Tips Memilih Trip', en: 'Trip Advice' },
    readMinutes: 3,
    publishedDate: '2026-09-10',
    excerpt: {
      id: 'Tidak semua orang butuh rute custom dari nol, dan tidak semua orang cocok ikut jadwal grup. Ini cara cepat memutuskannya.',
      en: 'Not every trip needs a blank-sheet custom route, and not every traveler enjoys fixed group dates. Here is a quick way to decide.',
    },
    image: IMAGES.editorialDesk,
    imageAlt: {
      id: 'Meja kerja konsultan travel dengan peta cetak, buku catatan rute, kompas, dan cangkir kopi',
      en: 'Travel consultant desk with printed maps, linen itinerary notebook, and coffee cup',
    },
    paragraphs: {
      id: [
        'Pertanyaan ini hampir selalu muncul saat chat pertama dengan klien baru. Jawabannya jarang soal mana yang lebih mewah, melainkan soal siapa yang ikut berangkat dan seberapa fleksibel tanggal cuti Anda.',
        'Open Trip Travajoy cocok jika Anda berangkat sendiri, berdua, atau bertiga dengan tanggal cuti yang bisa menyesuaikan jadwal bulanan kami. Karena biaya transportasi privat, pemandu, dan tour leader dibagi bersama maksimal 16 orang, harga per orangnya jauh lebih ringan dibanding menyewa mobil dan pemandu sendirian di Eropa atau Jepang.',
        'Sebaliknya, Tailor-Made adalah pilihan yang jauh lebih tenang kalau Anda bepergian bersama orang tua lansia, membawa balita, merayakan ulang tahun pernikahan, atau punya minat spesifik seperti kuliner halal ketat dan fotografi fajar yang tidak bisa mengikuti jam grup.',
        'Kalau masih ragu di antara keduanya, ceritakan saja jumlah peserta dan bulan rencana berangkat Anda lewat WhatsApp. Kami akan hitungkan perbandingan estimasi biayanya secara terbuka.',
      ],
      en: [
        'Almost every first chat starts with this question. The answer rarely comes down to luxury; it comes down to who is traveling and how flexible your leave dates are.',
        'Our monthly Open Trips work well if you are traveling solo, as a couple, or as two or three friends who can match fixed dates. Sharing private vans and a tour leader among 8 to 16 guests brings per-person costs down noticeably in expensive regions like Europe or New Zealand.',
        'Tailor-Made wins whenever you are traveling with elderly parents, toddlers, a multi-family group, or strict timing needs like dawn photography or specific halal dining that cannot follow a shared bus schedule.',
        'If you are on the fence, send us your headcount and target month on WhatsApp. We will give you an honest side-by-side estimate for both.',
      ],
    },
  },
];
