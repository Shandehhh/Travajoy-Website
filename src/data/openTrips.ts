import { OpenTripComputedStatus, OpenTripDeparture } from '../types/travel';
import { IMAGES } from './images';

const TOUR_LEADERS = {
  nadia: {
    name: '[Nadia Kusuma]',
    role: { id: 'Tour Leader - Jepang & Korea Selatan', en: 'Tour Leader - Japan & South Korea' },
    bio: {
      id: '[Berpengalaman mendampingi grup kecil sejak 2019, fasih berbahasa Jepang percakapan dan paham seluk-beluk kuliner halal serta rute stasiun Tokyo-Seoul.]',
      en: '[Leading small groups since 2019, conversational in Japanese, and experienced navigating Tokyo and Seoul rail hubs and halal dining.]',
    },
    languages: 'ID / EN / JP',
    image: IMAGES.editorialDesk,
  },
  bagas: {
    name: '[Bagas Pratama]',
    role: { id: 'Tour Leader - Road Trip & Campervan', en: 'Tour Leader - Road Trips & Campervans' },
    bio: {
      id: '[Spesialis rute self-drive di New Zealand, Australia, dan taman nasional AS. Menangani briefing berkendara kiri dan manajemen logistik grup kecil.]',
      en: '[Road-trip lead across New Zealand, Australia, and US National Parks. Runs driver briefings and keeps daily driving stretches calm.]',
    },
    languages: 'ID / EN',
    image: IMAGES.editorialDesk,
  },
  claire: {
    name: '[Claire Wijaya]',
    role: { id: 'Tour Leader - Eropa & Australia', en: 'Tour Leader - Europe & Australia' },
    bio: {
      id: '[Menguasai jalur kereta Swiss SBB dan rute kuliner Italia Utara. Mengatur perjalanan grup kecil dengan ritme santai.]',
      en: '[Specializes in Swiss SBB rail passes and Northern Italian food routes, keeping group logistics smooth without rushing.]',
    },
    languages: 'ID / EN / IT',
    image: IMAGES.editorialDesk,
  },
};

export const OPEN_TRIPS: OpenTripDeparture[] = [
  {
    id: 'ot-2027-01-kr',
    slug: 'jan-2027-winter-korea-ski',
    packageSlug: 'winter-korea-ski-6h5m',
    country: 'south-korea',
    title: {
      id: 'Winter Korea & Ski 6H5M',
      en: 'Winter Korea & Ski 6D5N',
    },
    dateWindowLabel: { id: 'Pertengahan / Akhir Januari 2027', en: 'Mid / Late Jan 2027' },
    startDate: '2027-01-18',
    endDate: '2027-01-23',
    departureCity: ['Jakarta', 'Bali', 'Surabaya'],
    meetingPoint: {
      id: '[Bandara Soekarno-Hatta Terminal 3 / ketibaan Incheon sesuai tiket]',
      en: '[Soekarno-Hatta Terminal 3 / Incheon arrival hall per flight]',
    },
    pricePerPax: 24500000,
    priceDisplay: { id: 'Rp [24,5 jt]', en: 'IDR [24.5M]' },
    singleSupplement: 5500000,
    singleSupplementDisplay: { id: 'Rp [5,5 jt]', en: 'IDR [5.5M]' },
    earlyBirdPrice: 23000000,
    earlyBirdDisplay: { id: 'Rp [23,0 jt]', en: 'IDR [23.0M]' },
    earlyBirdDeadline: '2026-10-31',
    minPax: 8,
    maxPax: 16,
    seatsBooked: 10,
    status: 'confirmed',
    tourLeader: TOUR_LEADERS.nadia,
    depositAmount: { id: 'Rp [5.000.000] / orang', en: 'IDR [5,000,000] / guest' },
    paymentDeadlineDays: 45,
    visaDeadlineDays: 40,
    flightsIncluded: false,
    notes: {
      id: 'Suhu Januari di Seoul dan resor ski berkisar -8 C sampai 2 C. Sewa pakaian ski lengkap kami masukkan agar koper Anda tidak penuh jaket tebal.',
      en: 'January temperatures in Seoul and the ski resort stay between -8 C and 2 C. Full ski wear rental is arranged so you pack lighter.',
    },
  },
  {
    id: 'ot-2027-02-nz',
    slug: 'feb-2027-nz-south-island',
    packageSlug: 'nz-south-island-highlights-8h7m',
    country: 'new-zealand',
    title: {
      id: 'South Island Highlights 8H7M',
      en: 'South Island Highlights 8D7N',
    },
    dateWindowLabel: { id: 'Februari 2027', en: 'February 2027' },
    startDate: '2027-02-12',
    endDate: '2027-02-19',
    departureCity: ['Jakarta', 'Bali', 'Surabaya'],
    meetingPoint: {
      id: '[Bandara Soekarno-Hatta Terminal 3 / Bandara Christchurch]',
      en: '[Soekarno-Hatta Terminal 3 / Christchurch Airport]',
    },
    pricePerPax: 41800000,
    priceDisplay: { id: 'Rp [41,8 jt]', en: 'IDR [41.8M]' },
    singleSupplement: 8900000,
    singleSupplementDisplay: { id: 'Rp [8,9 jt]', en: 'IDR [8.9M]' },
    earlyBirdPrice: 39800000,
    earlyBirdDisplay: { id: 'Rp [39,8 jt]', en: 'IDR [39.8M]' },
    earlyBirdDeadline: '2026-11-30',
    minPax: 8,
    maxPax: 16,
    seatsBooked: 13,
    status: 'open',
    tourLeader: TOUR_LEADERS.bagas,
    depositAmount: { id: 'Rp [8.000.000] / orang', en: 'IDR [8,000,000] / guest' },
    paymentDeadlineDays: 45,
    visaDeadlineDays: 50,
    flightsIncluded: false,
    notes: {
      id: 'Musim panas akhir dengan siang panjang sampai jam 9 malam. Termasuk kereta TranzAlpine dan cruise Milford Sound 2 jam.',
      en: 'Late summer daylight until nearly 9 PM. Includes the TranzAlpine scenic train and 2-hour Milford Sound cruise.',
    },
  },
  {
    id: 'ot-2027-03-au',
    slug: 'mar-2027-sydney-melbourne',
    packageSlug: 'au-sydney-melbourne-7h6m',
    country: 'australia',
    title: {
      id: 'Sydney & Melbourne 7H6M',
      en: 'Sydney & Melbourne 7D6N',
    },
    dateWindowLabel: { id: 'Maret 2027', en: 'March 2027' },
    startDate: '2027-03-15',
    endDate: '2027-03-21',
    departureCity: ['Jakarta', 'Bali', 'Surabaya'],
    meetingPoint: {
      id: '[Bandara Soekarno-Hatta / ketibaan Bandara Sydney]',
      en: '[Soekarno-Hatta / Sydney International Arrivals]',
    },
    pricePerPax: 29500000,
    priceDisplay: { id: 'Rp [29,5 jt]', en: 'IDR [29.5M]' },
    singleSupplement: 6200000,
    singleSupplementDisplay: { id: 'Rp [6,2 jt]', en: 'IDR [6.2M]' },
    earlyBirdPrice: 28000000,
    earlyBirdDisplay: { id: 'Rp [28,0 jt]', en: 'IDR [28.0M]' },
    earlyBirdDeadline: '2026-12-20',
    minPax: 8,
    maxPax: 16,
    seatsBooked: 6,
    status: 'open',
    tourLeader: TOUR_LEADERS.claire,
    depositAmount: { id: 'Rp [6.000.000] / orang', en: 'IDR [6,000,000] / guest' },
    paymentDeadlineDays: 45,
    visaDeadlineDays: 45,
    flightsIncluded: false,
    notes: {
      id: 'Awal musim gugur yang sejuk di Australia selatan, termasuk sehari penuh ke Great Ocean Road dari Melbourne.',
      en: 'Mild early autumn weather across southern Australia, including a full-day Great Ocean Road coastal excursion.',
    },
  },
  {
    id: 'ot-2027-04-jp',
    slug: 'apr-2027-sakura-chase',
    packageSlug: 'japan-sakura-momiji-8h7m',
    country: 'japan',
    title: {
      id: 'Sakura Chase Japan 8H7M',
      en: 'Sakura Chase Japan 8D7N',
    },
    dateWindowLabel: { id: 'Awal April 2027', en: 'Early April 2027' },
    startDate: '2027-04-02',
    endDate: '2027-04-09',
    departureCity: ['Jakarta', 'Bali', 'Surabaya'],
    meetingPoint: {
      id: '[Bandara Soekarno-Hatta Terminal 3 / Haneda Tokyo]',
      en: '[Soekarno-Hatta Terminal 3 / Tokyo Haneda]',
    },
    pricePerPax: 36900000,
    priceDisplay: { id: 'Rp [36,9 jt]', en: 'IDR [36.9M]' },
    singleSupplement: 7800000,
    singleSupplementDisplay: { id: 'Rp [7,8 jt]', en: 'IDR [7.8M]' },
    earlyBirdPrice: 35200000,
    earlyBirdDisplay: { id: 'Rp [35,2 jt]', en: 'IDR [35.2M]' },
    earlyBirdDeadline: '2026-12-31',
    minPax: 8,
    maxPax: 16,
    seatsBooked: 16,
    status: 'full',
    tourLeader: TOUR_LEADERS.nadia,
    depositAmount: { id: 'Rp [7.500.000] / orang', en: 'IDR [7,500,000] / guest' },
    paymentDeadlineDays: 45,
    visaDeadlineDays: 35,
    flightsIncluded: true,
    notes: {
      id: 'Keberangkatan puncak musim sakura dengan rute Tokyo, Kawaguchiko, Kyoto, dan Osaka. Jadwal ini sudah penuh; silakan daftar waitlist jika ada peserta yang batal.',
      en: 'Peak cherry blossom route across Tokyo, Kawaguchiko, Kyoto, and Osaka. Currently full; join the waitlist in case a seat opens.',
    },
  },
  {
    id: 'ot-2027-05-us',
    slug: 'may-2027-west-coast-highlights',
    packageSlug: 'usa-west-coast-highlights-8h7m',
    country: 'usa',
    title: {
      id: 'USA West Coast Highlights 8H7M',
      en: 'USA West Coast Highlights 8D7N',
    },
    dateWindowLabel: { id: 'Mei 2027', en: 'May 2027' },
    startDate: '2027-05-10',
    endDate: '2027-05-17',
    departureCity: ['Jakarta', 'Bali', 'Surabaya'],
    meetingPoint: {
      id: '[Bandara Los Angeles (LAX) ketibaan internasional]',
      en: '[Los Angeles International Airport (LAX) Arrivals]',
    },
    pricePerPax: 46500000,
    priceDisplay: { id: 'Rp [46,5 jt]', en: 'IDR [46.5M]' },
    singleSupplement: 9500000,
    singleSupplementDisplay: { id: 'Rp [9,5 jt]', en: 'IDR [9.5M]' },
    earlyBirdPrice: 44500000,
    earlyBirdDisplay: { id: 'Rp [44,5 jt]', en: 'IDR [44.5M]' },
    earlyBirdDeadline: '2027-01-31',
    minPax: 8,
    maxPax: 14,
    seatsBooked: 9,
    status: 'confirmed',
    tourLeader: TOUR_LEADERS.bagas,
    depositAmount: { id: 'Rp [9.000.000] / orang', en: 'IDR [9,000,000] / guest' },
    paymentDeadlineDays: 45,
    visaDeadlineDays: 60,
    flightsIncluded: false,
    notes: {
      id: 'Rute Los Angeles, Las Vegas, Grand Canyon South Rim, dan San Francisco dengan van berkapasitas lega. Wajib sudah memiliki visa AS atau mendaftar jauh hari.',
      en: 'Covers Los Angeles, Las Vegas, Grand Canyon South Rim, and San Francisco in a spacious touring van. Requires active US visa or early interview slot.',
    },
  },
  {
    id: 'ot-2027-06-eu',
    slug: 'jun-2027-swiss-scenic-rail',
    packageSlug: 'eu-swiss-scenic-rail-7h6m',
    country: 'europe',
    title: {
      id: 'Swiss Scenic Rail 7H6M',
      en: 'Swiss Scenic Rail 7D6N',
    },
    dateWindowLabel: { id: 'Juni 2027', en: 'June 2027' },
    startDate: '2027-06-14',
    endDate: '2027-06-20',
    departureCity: ['Jakarta', 'Bali', 'Surabaya'],
    meetingPoint: {
      id: '[Bandara Zurich (ZRH) / stasiun sentral Zurich]',
      en: '[Zurich Airport (ZRH) / Zurich HB Station]',
    },
    pricePerPax: 44200000,
    priceDisplay: { id: 'Rp [44,2 jt]', en: 'IDR [44.2M]' },
    singleSupplement: 9200000,
    singleSupplementDisplay: { id: 'Rp [9,2 jt]', en: 'IDR [9.2M]' },
    earlyBirdPrice: 42000000,
    earlyBirdDisplay: { id: 'Rp [42,0 jt]', en: 'IDR [42.0M]' },
    earlyBirdDeadline: '2027-02-28',
    minPax: 8,
    maxPax: 14,
    seatsBooked: 11,
    status: 'open',
    tourLeader: TOUR_LEADERS.claire,
    depositAmount: { id: 'Rp [9.000.000] / orang', en: 'IDR [9,000,000] / guest' },
    paymentDeadlineDays: 45,
    visaDeadlineDays: 60,
    flightsIncluded: false,
    notes: {
      id: 'Menggunakan Swiss Travel Pass kelas 2 untuk perjalanan dari Lucerne, Interlaken, Jungfraujoch, hingga Zermatt. Koper besar dikirim terpisah agar naik kereta tetap nyaman.',
      en: 'Uses 2nd-class Swiss Travel Pass from Lucerne to Interlaken, Jungfraujoch, and Zermatt, with station-to-hotel luggage transfer on main legs.',
    },
  },
  {
    id: 'ot-2027-07-au',
    slug: 'jul-2027-great-barrier-reef',
    packageSlug: 'au-great-barrier-reef-6h5m',
    country: 'australia',
    title: {
      id: 'Great Barrier Reef & Cairns 6H5M',
      en: 'Great Barrier Reef & Cairns 6D5N',
    },
    dateWindowLabel: { id: 'Juli 2027', en: 'July 2027' },
    startDate: '2027-07-12',
    endDate: '2027-07-17',
    departureCity: ['Jakarta', 'Bali', 'Surabaya'],
    meetingPoint: {
      id: '[Bandara Cairns (CNS) / lobi hotel Cairns]',
      en: '[Cairns Airport (CNS) / Cairns hotel lobby]',
    },
    pricePerPax: 26800000,
    priceDisplay: { id: 'Rp [26,8 jt]', en: 'IDR [26.8M]' },
    singleSupplement: 5400000,
    singleSupplementDisplay: { id: 'Rp [5,4 jt]', en: 'IDR [5.4M]' },
    earlyBirdPrice: 25500000,
    earlyBirdDisplay: { id: 'Rp [25,5 jt]', en: 'IDR [25.5M]' },
    earlyBirdDeadline: '2027-03-31',
    minPax: 8,
    maxPax: 16,
    seatsBooked: 5,
    status: 'open',
    tourLeader: TOUR_LEADERS.bagas,
    depositAmount: { id: 'Rp [5.000.000] / orang', en: 'IDR [5,000,000] / guest' },
    paymentDeadlineDays: 45,
    visaDeadlineDays: 45,
    flightsIncluded: false,
    notes: {
      id: 'Juli adalah musim kemarau paling cerah di Queensland utara tanpa ubur-ubur stinger. Cocok untuk keluarga saat libur sekolah.',
      en: 'July falls in North Queensland’s dry winter, offering clearest reef visibility with no marine stinger season.',
    },
  },
  {
    id: 'ot-2027-08-us',
    slug: 'aug-2027-national-parks-road-trip',
    packageSlug: 'usa-national-parks-10h9m',
    country: 'usa',
    title: {
      id: 'National Parks Road Trip 10H9M',
      en: 'National Parks Road Trip 10D9N',
    },
    dateWindowLabel: { id: 'Agustus 2027', en: 'August 2027' },
    startDate: '2027-08-09',
    endDate: '2027-08-18',
    departureCity: ['Jakarta', 'Bali', 'Surabaya'],
    meetingPoint: {
      id: '[Bandara Harry Reid Las Vegas (LAS)]',
      en: '[Harry Reid International Airport, Las Vegas (LAS)]',
    },
    pricePerPax: 54900000,
    priceDisplay: { id: 'Rp [54,9 jt]', en: 'IDR [54.9M]' },
    singleSupplement: 11200000,
    singleSupplementDisplay: { id: 'Rp [11,2 jt]', en: 'IDR [11.2M]' },
    minPax: 8,
    maxPax: 12,
    seatsBooked: 4,
    status: 'open',
    tourLeader: TOUR_LEADERS.bagas,
    depositAmount: { id: 'Rp [10.000.000] / orang', en: 'IDR [10,000,000] / guest' },
    paymentDeadlineDays: 45,
    visaDeadlineDays: 60,
    flightsIncluded: false,
    notes: {
      id: 'Meliputi Zion, Bryce Canyon, Monument Valley, Grand Canyon, dan Yosemite. Ada opsi ikut van tour leader atau menyetir mobil konvoi sendiri.',
      en: 'Covers Zion, Bryce Canyon, Monument Valley, Grand Canyon, and Yosemite. Ride in the lead touring van or join a self-drive convoy car.',
    },
    licenseRequirement: {
      id: 'Jika memilih menyetir mobil sendiri dalam konvoi: wajib SIM A aktif minimal 1 tahun, IDP, paspor, dan usia minimal 21 tahun (25+ tanpa biaya muda). Jika duduk di van tour leader, tidak perlu SIM.',
      en: 'If opting to self-drive a convoy car: valid full driver license (1+ yr), IDP, passport, and minimum age 21 (25+ avoids young-driver surcharge). Riding in the tour-leader van requires no license.',
    },
  },
  {
    id: 'ot-2027-09-eu',
    slug: 'sep-2027-italian-food-wine',
    packageSlug: 'eu-italian-food-wine-8h7m',
    country: 'europe',
    title: {
      id: 'Italian Food & Wine 8H7M',
      en: 'Italian Food & Wine 8D7N',
    },
    dateWindowLabel: { id: 'September 2027', en: 'September 2027' },
    startDate: '2027-09-13',
    endDate: '2027-09-20',
    departureCity: ['Jakarta', 'Bali', 'Surabaya'],
    meetingPoint: {
      id: '[Bandara Bologna / stasiun Florence Santa Maria Novella]',
      en: '[Bologna Airport / Florence Santa Maria Novella Station]',
    },
    pricePerPax: 46800000,
    priceDisplay: { id: 'Rp [46,8 jt]', en: 'IDR [46.8M]' },
    singleSupplement: 9400000,
    singleSupplementDisplay: { id: 'Rp [9,4 jt]', en: 'IDR [9.4M]' },
    minPax: 8,
    maxPax: 12,
    seatsBooked: 2,
    status: 'open',
    tourLeader: TOUR_LEADERS.claire,
    depositAmount: { id: 'Rp [9.000.000] / orang', en: 'IDR [9,000,000] / guest' },
    paymentDeadlineDays: 45,
    visaDeadlineDays: 60,
    flightsIncluded: false,
    notes: {
      id: 'September adalah masa panen anggur di Tuscany dan suhu tidak lagi menyengat seperti Agustus. Termasuk kunjungan produsen Parmigiano, balsamic Modena, dan kelas masak.',
      en: 'September marks grape harvest season in Tuscany with pleasant warmth after August peak heat. Includes Parmigiano, Modena balsamic, and pasta-making.',
    },
  },
  {
    id: 'ot-2027-10-kr',
    slug: 'oct-2027-korea-classic-autumn',
    packageSlug: 'kr-korea-classic-8h7m',
    country: 'south-korea',
    title: {
      id: 'Korea Classic 8H7M (Musim Gugur)',
      en: 'Korea Classic 8D7N (Autumn)',
    },
    dateWindowLabel: { id: 'Oktober 2027', en: 'October 2027' },
    startDate: '2027-10-18',
    endDate: '2027-10-25',
    departureCity: ['Jakarta', 'Bali', 'Surabaya'],
    meetingPoint: {
      id: '[Bandara Soekarno-Hatta Terminal 3 / Incheon]',
      en: '[Soekarno-Hatta Terminal 3 / Incheon Airport]',
    },
    pricePerPax: 28900000,
    priceDisplay: { id: 'Rp [28,9 jt]', en: 'IDR [28.9M]' },
    singleSupplement: 6200000,
    singleSupplementDisplay: { id: 'Rp [6,2 jt]', en: 'IDR [6.2M]' },
    minPax: 8,
    maxPax: 16,
    seatsBooked: 7,
    status: 'open',
    tourLeader: TOUR_LEADERS.nadia,
    depositAmount: { id: 'Rp [6.000.000] / orang', en: 'IDR [6,000,000] / guest' },
    paymentDeadlineDays: 45,
    visaDeadlineDays: 40,
    flightsIncluded: true,
    notes: {
      id: 'Rute Seoul, Nami Island, kota bersejarah Gyeongju, dan Busan naik KTX saat puncak warna daun musim gugur.',
      en: 'Seoul, Nami Island, historic Gyeongju, and Busan by KTX timed for crisp autumn foliage.',
    },
  },
  {
    id: 'ot-2027-11-jp',
    slug: 'nov-2027-autumn-leaves-japan',
    packageSlug: 'japan-sakura-momiji-8h7m',
    country: 'japan',
    title: {
      id: 'Autumn Leaves Chase 8H7M',
      en: 'Autumn Leaves Chase 8D7N',
    },
    dateWindowLabel: { id: 'Pertengahan / Akhir November 2027', en: 'Mid / Late Nov 2027' },
    startDate: '2027-11-18',
    endDate: '2027-11-25',
    departureCity: ['Jakarta', 'Bali', 'Surabaya'],
    meetingPoint: {
      id: '[Bandara Soekarno-Hatta Terminal 3 / Tokyo Narita atau Haneda]',
      en: '[Soekarno-Hatta Terminal 3 / Tokyo Narita or Haneda]',
    },
    pricePerPax: 35800000,
    priceDisplay: { id: 'Rp [35,8 jt]', en: 'IDR [35.8M]' },
    singleSupplement: 7500000,
    singleSupplementDisplay: { id: 'Rp [7,5 jt]', en: 'IDR [7.5M]' },
    minPax: 8,
    maxPax: 16,
    seatsBooked: 0,
    status: 'coming_soon',
    tourLeader: TOUR_LEADERS.nadia,
    depositAmount: { id: 'Rp [7.500.000] / orang', en: 'IDR [7,500,000] / guest' },
    paymentDeadlineDays: 45,
    visaDeadlineDays: 35,
    flightsIncluded: false,
    notes: {
      id: 'Dedaunan maple merah (momiji) di kuil Kyoto dan area Danau Kawaguchiko. Pendaftaran resmi dibuka awal tahun 2027.',
      en: 'Red maple foliage across Kyoto temples and Lake Kawaguchiko. Official seat sales open in early 2027.',
    },
  },
  {
    id: 'ot-2027-12-nz',
    slug: 'dec-2027-campervan-adventure-nz',
    packageSlug: 'nz-campervan-adventure-9h8m',
    country: 'new-zealand',
    title: {
      id: 'Campervan Adventure NZ 9H8M',
      en: 'Campervan Adventure NZ 9D8N',
    },
    dateWindowLabel: { id: 'Desember 2027', en: 'December 2027' },
    startDate: '2027-12-10',
    endDate: '2027-12-18',
    departureCity: ['Jakarta', 'Bali', 'Surabaya'],
    meetingPoint: {
      id: '[Bandara Christchurch (CHC)]',
      en: '[Christchurch Airport (CHC)]',
    },
    pricePerPax: 43500000,
    priceDisplay: { id: 'Rp [43,5 jt]', en: 'IDR [43.5M]' },
    singleSupplement: 9000000,
    singleSupplementDisplay: { id: 'Rp [9,0 jt]', en: 'IDR [9.0M]' },
    minPax: 8,
    maxPax: 14,
    seatsBooked: 0,
    status: 'coming_soon',
    tourLeader: TOUR_LEADERS.bagas,
    depositAmount: { id: 'Rp [8.500.000] / orang', en: 'IDR [8,500,000] / guest' },
    paymentDeadlineDays: 60,
    visaDeadlineDays: 60,
    flightsIncluded: false,
    notes: {
      id: 'Konvoi 3-4 campervan modern didampingi tour leader dari Christchurch ke Tekapo, Mt Cook, Wanaka, Queenstown, dan Fiordland. Pendaftaran dibuka kuartal pertama 2027.',
      en: 'Convoy of 3-4 modern motorhomes guided by our tour leader from Christchurch through Tekapo, Mt Cook, Wanaka, Queenstown, and Fiordland.',
    },
    licenseRequirement: {
      id: 'Wajib minimal 1 pengemudi per campervan dengan SIM A aktif minimal 1 tahun + IDP atau terjemahan resmi Inggris, usia minimal 21 tahun. Sudah termasuk briefing menyetir di jalur kiri sebelum keluar depot.',
      en: 'Requires at least 1 driver per campervan holding a valid license (1+ yr) plus an IDP or official English translation, minimum age 21. Left-side driving briefing included before pickup.',
    },
  },
];

export function computeOpenTripSeatsLeft(trip: OpenTripDeparture): number {
  return Math.max(0, trip.maxPax - trip.seatsBooked);
}

export function computeOpenTripStatus(trip: OpenTripDeparture): OpenTripComputedStatus {
  if (trip.status === 'coming_soon') return 'coming_soon';
  const left = computeOpenTripSeatsLeft(trip);
  if (trip.status === 'full' || left === 0) return 'full';
  if (left <= 4) return 'few_seats';
  if (trip.status === 'confirmed' || trip.seatsBooked >= trip.minPax) return 'confirmed';
  return 'open';
}

export function getSortedOpenTrips(): OpenTripDeparture[] {
  return [...OPEN_TRIPS].sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function isPastDeparture(trip: OpenTripDeparture, referenceDate = '2026-11-22'): boolean {
  return trip.startDate < referenceDate;
}

export function getUpcomingOpenTrips(limit?: number): OpenTripDeparture[] {
  const list = getSortedOpenTrips().filter((t) => !isPastDeparture(t));
  return typeof limit === 'number' ? list.slice(0, limit) : list;
}

export function getOpenTripsForCountry(country: string): OpenTripDeparture[] {
  return getUpcomingOpenTrips().filter((t) => t.country === country);
}

export function getNextOpenTripForPackage(packageSlug: string): OpenTripDeparture | undefined {
  return getUpcomingOpenTrips().find((t) => t.packageSlug === packageSlug);
}

export function getOpenTripBySlug(slug: string): OpenTripDeparture | undefined {
  return OPEN_TRIPS.find((t) => t.slug === slug || t.id === slug);
}

export function formatTripDate(isoDate: string, lang: 'id' | 'en'): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric',
    month: lang === 'id' ? 'short' : 'long',
    year: 'numeric',
  }).format(date);
}

export function formatTripDateRange(startIso: string, endIso: string, lang: 'id' | 'en'): string {
  return `${formatTripDate(startIso, lang)} - ${formatTripDate(endIso, lang)}`;
}
