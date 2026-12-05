import { DestinationInfo } from '../types/travel';
import { IMAGES } from './images';

export const DESTINATIONS: DestinationInfo[] = [
  {
    id: 'new-zealand',
    slug: 'new-zealand',
    name: { id: 'New Zealand', en: 'New Zealand' },
    tagline: {
      id: 'Jalan panjang, danau glasial, dan jarak tempuh yang jangan diremehkan.',
      en: 'Long alpine highways, glacial lakes, and driving times you should never rush.',
    },
    intro: {
      id: 'New Zealand paling pas dijalani dengan ritme yang tenang. Jalanannya berkelok di pegunungan, jadi jarak 200 km di peta bisa memakan waktu 3,5 jam karena Anda akan sering berhenti di tepi danau.',
      en: 'New Zealand works best at a steady pace. Mountain roads wind constantly, so 200 km on a map often takes 3.5 hours once you add photo stops and scenic pullovers.',
    },
    quickFacts: {
      flightTime: { id: '9 - 11 jam (langsung atau 1 transit)', en: '9 - 11h (nonstop or 1 stop)' },
      timeDiff: { id: '+5 jam (musim dingin) / +6 jam (Okt - Mar)', en: '+5h WIB (+6h Oct - Mar)' },
      currency: { id: 'NZD (Dolar Selandia Baru)', en: 'NZD (New Zealand Dollar)' },
      plugType: { id: 'Tipe I (3 pin miring)', en: 'Type I (angled 3-pin)' },
      language: { id: 'Inggris & Te Reo Maori', en: 'English & Te Reo Maori' },
      idealDuration: { id: '8 - 12 hari (South Island fokus)', en: '8 - 12 days (South Island focus)' },
      bestMonthsSummary: { id: 'Mar - Mei & Okt - Nov', en: 'Mar - May & Oct - Nov' },
    },
    mapBounds: { minLon: 165.6, maxLon: 179.0, minLat: -47.4, maxLat: -34.2 },
    featuredSpots: [
      {
        id: 'auckland',
        name: { id: 'Auckland & Waiheke', en: 'Auckland & Waiheke' },
        areaLabel: { id: 'North Island', en: 'North Island' },
        lonLat: [174.7633, -36.8485],
        recommendedNights: { id: '1 - 2 malam', en: '1 - 2 nights' },
        bestFor: { id: 'Pintu masuk & pemulihan jet lag', en: 'Arrival gateway & ferry island day' },
        summary: {
          id: 'Pelabuhan dengan deretan kafe waterfront, Mt Eden untuk pemandangan 360 derajat, dan feri 40 menit ke Pulau Waiheke.',
          en: 'Harbor city with easy waterfront dining, Mt Eden crater views, and a 40-minute ferry to Waiheke Island.',
        },
        accessNote: {
          id: 'Bandara internasional utama (AKL), 35 menit ke pusat kota.',
          en: 'Primary international gateway (AKL), 35 min drive to CBD.',
        },
      },
      {
        id: 'rotorua',
        name: { id: 'Rotorua & Hobbiton', en: 'Rotorua & Hobbiton' },
        areaLabel: { id: 'North Island', en: 'North Island' },
        lonLat: [176.2497, -38.1368],
        recommendedNights: { id: '1 - 2 malam', en: '1 - 2 nights' },
        bestFor: { id: 'Keluarga, geotermal & budaya Maori', en: 'Families, geothermal parks & Maori heritage' },
        summary: {
          id: 'Geyser alami, kolam lumpur panas, hutan Redwoods dengan jalur gantung, dan mudah digabung dengan tur set film Hobbiton di Matamata.',
          en: 'Steaming thermal valleys, Redwoods canopy walks, and effortless pairing with the Hobbiton film set in Matamata.',
        },
        accessNote: {
          id: 'Sekitar 2 jam 45 menit berkendara ke selatan dari Auckland.',
          en: 'Around 2h 45m driving south from Auckland.',
        },
      },
      {
        id: 'tekapo',
        name: { id: 'Lake Tekapo & Aoraki / Mt Cook', en: 'Lake Tekapo & Aoraki / Mt Cook' },
        areaLabel: { id: 'South Island Tengah', en: 'Central South Island' },
        lonLat: [170.4783, -44.0047],
        recommendedNights: { id: '1 - 2 malam', en: '1 - 2 nights' },
        bestFor: { id: 'Stargazing & jalan santai di lembah gletser', en: 'Dark-sky stargazing & glacier trails' },
        summary: {
          id: 'Danau biru susu yang tenang, cagar langit gelap terbaik di belahan selatan, serta jalur datar Hooker Valley di kaki gunung tertinggi NZ.',
          en: 'Milky-turquoise waters inside a dark-sky reserve, paired with flat alpine boardwalks toward Aoraki/Mt Cook.',
        },
        accessNote: {
          id: '3 jam nyetir ke selatan dari Christchurch melewati dataran Canterbury.',
          en: '3h drive south from Christchurch across the Canterbury Plains.',
        },
      },
      {
        id: 'wanaka',
        name: { id: 'Wanaka', en: 'Wanaka' },
        areaLabel: { id: 'Otago Lakes', en: 'Otago Lakes' },
        lonLat: [169.1321, -44.7032],
        recommendedNights: { id: '1 - 2 malam', en: '1 - 2 nights' },
        bestFor: { id: 'Suasana danau lebih tenang & foto pohon ikonik', en: 'Relaxed lakeside base without crowds' },
        summary: {
          id: 'Kota tepi danau yang jauh lebih kalem daripada Queenstown, cocok untuk bersepeda di tepi air dan menikmati kopi pagi tanpa antrean.',
          en: 'A noticeably calmer lakeside town than Queenstown, ideal for morning coffee walks and gentle lakeside cycling.',
        },
        accessNote: {
          id: '1 jam lewat jalur pegunungan Crown Range dari Queenstown (hati-hati musim dingin).',
          en: '1h over the scenic Crown Range pass from Queenstown.',
        },
      },
      {
        id: 'queenstown',
        name: { id: 'Queenstown & Arrowtown', en: 'Queenstown & Arrowtown' },
        areaLabel: { id: 'Southern Alps', en: 'Southern Alps' },
        lonLat: [168.6626, -45.0312],
        recommendedNights: { id: '3 malam', en: '3 nights' },
        bestFor: { id: 'Basis utama petualangan, gondola & kuliner', en: 'Main hub for gondola, day cruises & winter ski' },
        summary: {
          id: 'Dikelilingi Danau Wakatipu dan pegunungan The Remarkables; dekat ke kota tambang tua Arrowtown yang paling cantik saat musim gugur.',
          en: 'Framed by Lake Wakatipu and The Remarkables, with historic Arrowtown just 20 minutes away for autumn foliage.',
        },
        accessNote: {
          id: 'Bandara ZQN terhubung langsung ke Auckland, Sydney, dan Melbourne.',
          en: 'ZQN airport connects smoothly to Auckland, Sydney, and Melbourne.',
        },
      },
      {
        id: 'milford',
        name: { id: 'Milford Sound (Fiordland)', en: 'Milford Sound (Fiordland)' },
        areaLabel: { id: 'Fiordland National Park', en: 'Fiordland National Park' },
        lonLat: [167.9256, -44.6716],
        recommendedNights: { id: 'Day trip / menginap di Te Anau', en: 'Day trip or Te Anau stay' },
        bestFor: { id: 'Cruise 2 jam di antara tebing air terjun', en: '2-hour fjord cruise beneath steep waterfalls' },
        summary: {
          id: 'Tebing granit setinggi lebih dari 1.000 meter langsung jatuh ke laut. Paling dramatis justru saat hujan karena puluhan air terjun dadakan muncul.',
          en: 'Sheer granite walls drop into deep water; rainfall creates dozens of temporary cascades during the 2-hour boat cruise.',
        },
        accessNote: {
          id: '2 jam nyetir dari Te Anau atau 4 jam sekali jalan dari Queenstown (lebih aman pakai bus tur/pelatih lokal).',
          en: '2h drive from Te Anau or 4h each way from Queenstown; coach tours save driver fatigue.',
        },
      },
    ],
    whyGo: [
      {
        title: { id: 'Pemandangan berubah cepat dalam satu hari', en: 'Landscapes shift every couple of hours' },
        detail: {
          id: 'Pagi bisa sarapan di padang rumput Canterbury, siang menyusuri tepi Danau Tekapo, sore sudah di kaki gunung es Aoraki/Mt Cook.',
          en: 'Start the morning across Canterbury plains, lunch by Lake Tekapo, and reach the base of Aoraki/Mt Cook by late afternoon.',
        },
      },
      {
        title: { id: 'Cocok untuk self-drive maupun campervan', en: 'Built for self-drive and campervans' },
        detail: {
          id: 'Holiday park lengkap dengan listrik, dapur bersih, dan pancuran air panas tersebar hampir di tiap kota kecil.',
          en: 'Well-equipped holiday parks with powered sites, clean kitchens, and hot showers are spaced evenly through almost every small town.',
        },
      },
      {
        title: { id: 'Ramah keluarga dan pencinta aktivitas luar ruang', en: 'Easy for families and outdoor travelers' },
        detail: {
          id: 'Banyak jalur jalan kaki singkat 30-60 menit dengan jalan setapak rata yang bisa diakses anak maupun orang tua.',
          en: 'Many scenic tracks are flat 30 to 60 minute walks suitable for both kids and older parents.',
        },
      },
    ],
    monthlyCalendar: [
      { monthIndex: 0, rating: 'good', note: { id: 'Panas puncak & liburan sekolah NZ; pesan jauh hari', en: 'Peak summer crowds & NZ school holidays; book early' } },
      { monthIndex: 1, rating: 'ideal', note: { id: 'Siang panjang & hangat setelah liburan sekolah usai', en: 'Warm long days right after domestic school break ends' } },
      { monthIndex: 2, rating: 'ideal', note: { id: 'Awal musim gugur, udara sejuk & jalan mulai lengang', en: 'Early autumn color, crisp mornings, calmer roads' } },
      { monthIndex: 3, rating: 'ideal', note: { id: 'Puncak daun kuning Arrowtown & Wanaka, sangat stabil', en: 'Peak golden foliage in Arrowtown & Wanaka; clear days' } },
      { monthIndex: 4, rating: 'good', note: { id: 'Dingin mulai terasa, tarif campervan lebih hemat', en: 'Chilly mornings, much friendlier campervan rates' } },
      { monthIndex: 5, rating: 'caution', note: { id: 'Awal musim dingin, gelap jam 17.15, es di jalur gunung', en: 'Early winter, sunset at 5:15 PM, alpine pass frost' } },
      { monthIndex: 6, rating: 'good', note: { id: 'Musim ski di Queenstown & Wanaka; tidak cocok untuk pemula campervan', en: 'Peak ski season; cold nights if campervanning' } },
      { monthIndex: 7, rating: 'caution', note: { id: 'Masih bersalju dan berangin di selatan; cek status jalan', en: 'Snow and winter storms possible in alpine passes' } },
      { monthIndex: 8, rating: 'good', note: { id: 'Transisi semi, bunga bermekaran, gunung masih bersalju', en: 'Spring thaw, snow-capped peaks with lengthening daylight' } },
      { monthIndex: 9, rating: 'ideal', note: { id: 'Udara segar, tarif bahu musim, cocok untuk road trip', en: 'Fresh air, shoulder rates, comfortable driving conditions' } },
      { monthIndex: 10, rating: 'ideal', note: { id: 'Lupin mulai mekar di Tekapo & siang makin panjang', en: 'Lupin flowers bloom around Tekapo with long daylight' } },
      { monthIndex: 11, rating: 'good', note: { id: 'Musim panas tiba, harga akomodasi naik menjelang Natal', en: 'Summer warmth arrives; rates climb before Christmas' } },
    ],
    seasons: [
      {
        season: { id: 'Musim Semi', en: 'Spring' },
        months: { id: 'Sep - Nov', en: 'Sep - Nov' },
        weather: { id: '8 - 18 C, angin sejuk, bunga lupin mulai mekar pertengahan Nov', en: '8 - 18 C, brisk breeze, lupins bloom from mid-November' },
        verdict: { id: 'Lebih sepi turis, harga akomodasi masih wajar', en: 'Quieter roads, reasonable accommodation rates' },
      },
      {
        season: { id: 'Musim Panas', en: 'Summer' },
        months: { id: 'Des - Feb', en: 'Dec - Feb' },
        weather: { id: '15 - 26 C, matahari terbenam sekitar jam 21.00', en: '15 - 26 C, sunset around 9:00 PM' },
        verdict: { id: 'Paling ramai, pesan campervan dan Queenstown minimal 4 bulan sebelumnya', en: 'Peak crowds, book campervans and Queenstown 4+ months ahead' },
      },
      {
        season: { id: 'Musim Gugur', en: 'Autumn' },
        months: { id: 'Mar - Mei', en: 'Mar - May' },
        weather: { id: '7 - 17 C, dedaunan kuning keemasan di Arrowtown dan Wanaka', en: '7 - 17 C, golden foliage around Arrowtown and Wanaka' },
        verdict: { id: 'Favorit kami untuk fotografi dan jalanan lebih tenang', en: 'Our favorite window for photography and calmer highways' },
      },
      {
        season: { id: 'Musim Dingin', en: 'Winter' },
        months: { id: 'Jun - Agu', en: 'Jun - Aug' },
        weather: { id: '0 - 10 C, salju di pegunungan selatan, siang lebih pendek', en: '0 - 10 C, snow in southern ranges, shorter daylight' },
        verdict: { id: 'Pas untuk main ski di Queenstown; perlu rantai ban di beberapa jalur', en: 'Ideal for Queenstown ski fields; snow chains may be required on passes' },
      },
    ],
    practicalTips: {
      visa: {
        id: 'WNI wajib mengurus Visitor Visa New Zealand (pengajuan online, proses rata-rata 3-5 minggu). Paspor harus berlaku minimal 3 bulan setelah tanggal kepulangan.',
        en: 'Indonesian passport holders require a New Zealand Visitor Visa (online application, typically 3-5 weeks processing). Ensure 3+ months passport validity past return.',
      },
      weather: {
        id: 'Cuaca cepat berubah, terutama di Milford Sound yang rata-rata hujan lebih dari 180 hari setahun. Bawa jaket tahan air, lapisan fleece, dan krim tabir surya karena indeks UV di NZ tinggi.',
        en: 'Weather turns quickly, especially in Milford Sound which gets rain over 180 days a year. Pack a waterproof shell, warm mid-layers, and high-SPF sunscreen due to intense UV.',
      },
      transport: {
        id: 'Antar pulau ditempuh pesawat domestik (Auckland - Christchurch/Queenstown sekitar 1,5 jam) atau kapal feri Interislander antara Wellington dan Picton.',
        en: 'Cross between islands via domestic flights (1.5 hrs Auckland to Christchurch/Queenstown) or the 3.5 hr Interislander ferry from Wellington to Picton.',
      },
      foodAndHalal: {
        id: 'Opsi halal bersertifikat tersedia di Auckland, Christchurch, dan Queenstown (restoran India, Turki, Melayu, serta lamb khas NZ). Di kota kecil seperti Tekapo/Franz Josef, pilihan ikan segar, vegetarian, dan dapur masak sendiri di apartemen/campervan jauh lebih praktis. Air keran aman diminum.',
        en: 'Certified halal spots are easy to find in Auckland, Christchurch, and Queenstown (Indian, Turkish, Malaysian). In tiny towns like Tekapo or Franz Josef, fresh seafood or self-catering in campervans/apartments works best. Tap water is safe to drink.',
      },
      moneyAndTipping: {
        id: 'Hampir semua transaksi dari parkir hingga warung kopi memakai kartu (Visa/Mastercard PayWave) dan tidak ada budaya wajib memberi tip di restoran. Perhatikan saja biaya tambahan kartu sekitar 1,5% - 2% di beberapa kafe kecil.',
        en: 'Tap-to-pay Visa/Mastercard works virtually everywhere, and tipping is neither expected nor customary. Small cafes sometimes add a 1.5% - 2% card surcharge.',
      },
      bookingAndMistake: {
        id: 'Kesalahan tersering: mencoba menggabungkan North dan South Island hanya dalam 7 hari sambil menyetir sendiri. Untuk 7-9 hari, pilih satu pulau saja (umumnya South Island) supaya waktu tidak habis di perjalanan.',
        en: 'Most common mistake: squeezing both North and South Islands into 7 days of driving. For trips under 10 days, stick to the South Island alone so days stay relaxed.',
      },
      drivingOrSeasonNote: {
        id: 'Setir kanan (jalur kiri) seperti Indonesia. Untuk sewa mobil, campervan, atau Harley-Davidson, wajib punya SIM asli (A atau C) yang masih aktif minimal 1 tahun ditambah terjemahan resmi atau IDP (International Driving Permit), usia pengemudi umumnya minimal 21 tahun (25 tahun untuk beberapa motor besar).',
        en: 'Left-hand traffic (right-hand drive). Car, campervan, and Harley rentals require a valid driver license held for at least 1 year plus an official English translation or International Driving Permit (IDP). Minimum driver age is typically 21 (25 for heavyweight motorcycles).',
      },
    },
    heroImage: IMAGES.newZealand,
    heroAlt: {
      id: 'Danau Tekapo berwarna biru pirus dengan deretan pegunungan bersalju Southern Alps di New Zealand',
      en: 'Turquoise waters of Lake Tekapo with snow-dusted Southern Alps in New Zealand',
    },
  },
  {
    id: 'japan',
    slug: 'japan',
    name: { id: 'Jepang', en: 'Japan' },
    tagline: {
      id: 'Kereta tepat waktu, gang kecil bersejarah, dan kuliner yang serius dari pasar pagi sampai izakaya.',
      en: 'Punctual trains, quiet side streets, and serious food from morning fish markets to late izakayas.',
    },
    intro: {
      id: 'Berlibur ke Jepang terasa jauh lebih ringan kalau Anda tidak memaksakan pindah kota tiap malam dan tidak membawa koper raksasa naik turun tangga stasiun saat jam sibuk.',
      en: 'Japan feels effortless once you stop changing hotels every night and avoid hauling oversized suitcases up subway stairs during rush hour.',
    },
    quickFacts: {
      flightTime: { id: '7 jam 15 mnt langsung (CGK - HND/NRT)', en: '7h 15m nonstop (CGK - HND/NRT)' },
      timeDiff: { id: '+2 jam dari WIB', en: '+2h ahead of WIB' },
      currency: { id: 'JPY (Yen Jepang)', en: 'JPY (Japanese Yen)' },
      plugType: { id: 'Tipe A (2 pin pipih tanpa arde)', en: 'Type A (2 flat prongs)' },
      language: { id: 'Jepang (Inggris dasar di stasiun utama)', en: 'Japanese (basic English in hubs)' },
      idealDuration: { id: '7 - 11 hari', en: '7 - 11 days' },
      bestMonthsSummary: { id: 'Okt - Nov & Akhir Mar - Apr', en: 'Oct - Nov & Late Mar - Apr' },
    },
    mapBounds: { minLon: 129.0, maxLon: 146.0, minLat: 30.8, maxLat: 45.6 },
    featuredSpots: [
      {
        id: 'tokyo',
        name: { id: 'Tokyo', en: 'Tokyo' },
        areaLabel: { id: 'Kanto', en: 'Kanto' },
        lonLat: [139.6917, 35.6895],
        recommendedNights: { id: '3 - 4 malam', en: '3 - 4 nights' },
        bestFor: { id: 'Kuliner pasar, museum modern, belanja & Ningen Dock', en: 'Neighborhood food, design museums & Ningen Dock' },
        summary: {
          id: 'Setiap distrik terasa seperti kota berbeda: Yanaka dan Asakusa yang tua, Omotesando yang tenang, sampai pasar pagi Tsukiji dan Toyosu.',
          en: 'Every ward acts like its own city: old-town Yanaka, design lanes in Omotesando, Tsukiji street stalls, and leading hospitals.',
        },
        accessNote: {
          id: 'Terhubung kereta cepat Keikyu/Monorail dari Haneda (25 mnt) atau Narita Express (60 mnt).',
          en: 'Reached via Haneda Airport (25 min to central Tokyo) or Narita Express (60 min).',
        },
      },
      {
        id: 'fuji-hakone',
        name: { id: 'Hakone & Kawaguchiko', en: 'Hakone & Kawaguchiko' },
        areaLabel: { id: 'Fuji Foothills', en: 'Fuji Foothills' },
        lonLat: [138.7636, 35.5021],
        recommendedNights: { id: '1 - 2 malam', en: '1 - 2 nights' },
        bestFor: { id: 'Menginap ryokan onsen & pemandangan Gunung Fuji', en: 'Onsen ryokan stays & Mt Fuji views' },
        summary: {
          id: 'Udara pegunungan, makan malam kaiseki di penginapan tatami, serta pemandian air panas alami dengan opsi private onsen keluarga.',
          en: 'Crisp mountain air, multi-course kaiseki dinners on tatami, and private family-bookable hot spring baths.',
        },
        accessNote: {
          id: '85 - 110 menit kereta langsung dari Stasiun Shinjuku; Fuji paling jelas terlihat pagi sebelum jam 10.',
          en: '85 - 110 min direct rail/coach from Shinjuku; Mt Fuji is clearest before 10 AM.',
        },
      },
      {
        id: 'kyoto',
        name: { id: 'Kyoto', en: 'Kyoto' },
        areaLabel: { id: 'Kansai', en: 'Kansai' },
        lonLat: [135.7681, 35.0116],
        recommendedNights: { id: '2 - 3 malam', en: '2 - 3 nights' },
        bestFor: { id: 'Gang bersejarah, kuil pagi buta & teh matcha Uji', en: 'Historic machiya lanes, quiet morning shrines & Uji matcha' },
        summary: {
          id: 'Sengaja berangkat jam 7 pagi ke Fushimi Inari atau Arashiyama sebelum bus wisata tiba, lalu habiskan siang di gang pengrajin dan kebun teh Uji.',
          en: 'Visit Fushimi Inari or Arashiyama early around 7 AM ahead of tour crowds, leaving afternoons for quiet machiya crafts and Uji tea.',
        },
        accessNote: {
          id: '2 jam 15 menit dengan Shinkansen Nozomi dari Tokyo; 15 menit kereta ke Osaka.',
          en: '2h 15m via Nozomi Shinkansen from Tokyo; 15 min commuter rail to Osaka.',
        },
      },
      {
        id: 'osaka',
        name: { id: 'Osaka', en: 'Osaka' },
        areaLabel: { id: 'Kansai', en: 'Kansai' },
        lonLat: [135.5023, 34.6937],
        recommendedNights: { id: '2 - 3 malam', en: '2 - 3 nights' },
        bestFor: { id: 'Kuliner kaki lima, USJ & basis ke Nara/Kobe', en: 'Street food, USJ & easy base for Nara/Kobe' },
        summary: {
          id: 'Suasana lebih santai dan hangat dibandingkan Tokyo, unggul di jajanan Kuromon/Shinsekai, wagyu Kobe, serta Universal Studios Japan.',
          en: 'Warmer, unpretentious food capital with easy 40-minute day trips to Nara deer park and Kobe beef districts.',
        },
        accessNote: {
          id: 'Penerbangan pulang nyaman langsung dari Bandara Kansai (KIX).',
          en: 'Convenient departure airport directly out of Kansai International (KIX).',
        },
      },
      {
        id: 'kanazawa',
        name: { id: 'Kanazawa & Shirakawa-go', en: 'Kanazawa & Shirakawa-go' },
        areaLabel: { id: 'Jalur Alpen Hokuriku', en: 'Japanese Alps' },
        lonLat: [136.6562, 36.5613],
        recommendedNights: { id: '1 - 2 malam', en: '1 - 2 nights' },
        bestFor: { id: 'Distrik samurai & desa atap jerami salju', en: 'Preserved samurai quarters & alpine thatched village' },
        summary: {
          id: 'Jauh lebih tenang dari Kyoto dengan salah satu taman terindah di Jepang (Kenrokuen) dan rumah tradisional beratap tebal di Shirakawa-go.',
          en: 'Noticeably less crowded than Kyoto, pairing Kenrokuen landscape garden with mountain village architecture at Shirakawa-go.',
        },
        accessNote: {
          id: '2,5 jam Hokuriku Shinkansen dari Tokyo, lanjut bus 75 mnt ke Shirakawa-go.',
          en: '2.5h Hokuriku Shinkansen from Tokyo, plus a 75m highway bus to Shirakawa-go.',
        },
      },
      {
        id: 'hokkaido',
        name: { id: 'Sapporo, Otaru & Furano', en: 'Sapporo, Otaru & Furano' },
        areaLabel: { id: 'Hokkaido (Utara)', en: 'Hokkaido (North)' },
        lonLat: [141.3545, 43.0618],
        recommendedNights: { id: '3 - 5 malam', en: '3 - 5 nights' },
        bestFor: { id: 'Salju bubuk musim dingin atau ladang lavender Juli', en: 'Winter powder snow or July lavender fields' },
        summary: {
          id: 'Wilayah yang rasanya sama sekali beda dari Honshu: seafood kepiting/uni segar, kota kanal Otaru, salju tebal Januari-Februari, dan bunga Furano di Juli.',
          en: 'Wide northern spaces famous for winter powder skiing, Otaru canal walks, fresh Hokkaido crab, and summer Furano flower hills.',
        },
        accessNote: {
          id: '1 jam 35 menit penerbangan domestik dari Tokyo Haneda ke New Chitose (CTS).',
          en: '1h 35m domestic flight from Tokyo Haneda to New Chitose (CTS).',
        },
      },
    ],
    whyGo: [
      {
        title: { id: 'Transportasi publik yang sangat bisa diandalkan', en: 'Reliable rail links between regions' },
        detail: {
          id: 'Shinkansen menghubungkan Tokyo, Kyoto, dan Osaka dalam hitungan 2 sampai 2,5 jam, sementara koper besar bisa dikirim lewat layanan kurir Takkyubin langsung ke hotel berikutnya.',
          en: 'Shinkansen trains link Tokyo, Kyoto, and Osaka in 2 to 2.5 hours, while Takkyubin luggage forwarding sends heavy bags ahead to your next hotel.',
        },
      },
      {
        title: { id: 'Pilihan tema perjalanan yang sangat beragam', en: 'Deep options for specific interests' },
        detail: {
          id: 'Dari tur ramen dan kelas masak di Tokyo, onsen ryokan di Hakone atau Kinosaki, hingga pemeriksaan Ningen Dock dengan standar medis Jepang.',
          en: 'From Tsukiji and Osaka market food walks to quiet onsen ryokans or scheduled Ningen Dock medical check-ups in Tokyo and Osaka.',
        },
      },
      {
        title: { id: 'Aman dan bersih untuk anak maupun lansia', en: 'Clean, safe, and easy with kids or seniors' },
        detail: {
          id: 'Toilet umum bersih di hampir tiap stasiun dan tersedia banyak opsi hotel dengan akses lift yang nyaman.',
          en: 'Spotless station facilities and well-connected hotels make multi-generational trips straightforward.',
        },
      },
    ],
    monthlyCalendar: [
      { monthIndex: 0, rating: 'good', note: { id: 'Sangat dingin, terbaik untuk salju Hokkaido & Tokyo cerah kering', en: 'Crisp dry Tokyo skies & peak powder snow in Hokkaido' } },
      { monthIndex: 1, rating: 'good', note: { id: 'Festival Salju Sapporo awal Feb & tarif hotel Tokyo masih ramah', en: 'Sapporo Snow Festival & lower hotel rates in Honshu' } },
      { monthIndex: 2, rating: 'ideal', note: { id: 'Sakura mulai mekar akhir Maret; pesan hotel minimal 5 bulan awal', en: 'Cherry blossoms start late March; reserve 5+ months out' } },
      { monthIndex: 3, rating: 'ideal', note: { id: 'Puncak sakura awal April & taman bunga pertengahan April', en: 'Peak sakura early April; pleasant jacket weather' } },
      { monthIndex: 4, rating: 'good', note: { id: 'Hindari Golden Week minggu ke-1; pertengahan Mei hijau & sejuk', en: 'Avoid early-May Golden Week crowds; mid-May is calm & green' } },
      { monthIndex: 5, rating: 'caution', note: { id: 'Musim hujan tsuyu di Honshu, kecuali Hokkaido yang justru cerah', en: 'Rainy tsuyu weeks in Tokyo/Kyoto; Hokkaido stays dry' } },
      { monthIndex: 6, rating: 'good', note: { id: 'Panas terik di kota besar; sangat pas untuk ladang bunga Hokkaido', en: 'Hot & humid in Tokyo/Kyoto; prime Furano flower season' } },
      { monthIndex: 7, rating: 'caution', note: { id: 'Sangat panas & lembap, serta liburan Obon pertengahan Agustus', en: 'High summer heat/humidity plus mid-August Obon travel' } },
      { monthIndex: 8, rating: 'good', note: { id: 'Mulai sejuk akhir Sep, waspada sesekali taifun di awal bulan', en: 'Cooling late September after occasional early typhoons' } },
      { monthIndex: 9, rating: 'ideal', note: { id: 'Cuaca jalan kaki paling nyaman, festival musim gugur dimulai', en: 'Crisp walking weather and early foliage in Hokkaido/Alps' } },
      { monthIndex: 10, rating: 'ideal', note: { id: 'Puncak daun merah momiji di Kyoto, Hakone & Tokyo; sangat fotogenik', en: 'Peak autumn momiji leaves across Kyoto, Hakone & Tokyo' } },
      { monthIndex: 11, rating: 'good', note: { id: 'Iluminasi musim dingin & awal musim ski; ramai akhir tahun', en: 'Winter illuminations & early ski slopes; busy year-end' } },
    ],
    seasons: [
      {
        season: { id: 'Musim Semi (Sakura)', en: 'Spring (Sakura)' },
        months: { id: 'Akhir Mar - Apr', en: 'Late Mar - Apr' },
        weather: { id: '10 - 19 C, sejuk, sesekali gerimis', en: '10 - 19 C, crisp mornings, occasional light rain' },
        verdict: { id: 'Paling padat dan harga hotel naik signifikan; pesan minimal 5 bulan sebelumnya', en: 'Busiest weeks with steep hotel rates; book 5+ months ahead' },
      },
      {
        season: { id: 'Musim Panas', en: 'Summer' },
        months: { id: 'Jun - Agu', en: 'Jun - Aug' },
        weather: { id: '26 - 35 C dan lembap di Tokyo/Kyoto; lebih sejuk di Hokkaido', en: '26 - 35 C and humid in Honshu; much cooler in Hokkaido' },
        verdict: { id: 'Bulan terbaik ke Furano & Biei untuk ladang bunga Hokkaido', en: 'Best window for Hokkaido flower fields in Furano and Biei' },
      },
      {
        season: { id: 'Musim Gugur (Momiji)', en: 'Autumn (Momiji)' },
        months: { id: 'Nov - Awal Des', en: 'Nov - Early Dec' },
        weather: { id: '8 - 17 C, udara kering dan cerah', en: '8 - 17 C, dry crisp air' },
        verdict: { id: 'Kenyamanan jalan kaki paling enak sepanjang tahun', en: 'Most comfortable walking weather of the year' },
      },
      {
        season: { id: 'Musim Dingin', en: 'Winter' },
        months: { id: 'Des - Feb', en: 'Dec - Feb' },
        weather: { id: '-8 - 5 C di Hokkaido, 2 - 10 C di Tokyo', en: '-8 - 5 C in Hokkaido, 2 - 10 C in Tokyo' },
        verdict: { id: 'Hokkaido bulan Januari cantik sekali tapi dingin. Siapkan pakaian termal dan sepatu anti-selip.', en: 'Hokkaido in January is gorgeous and bitterly cold. Pack thermal layers and proper winter boots.' },
      },
    ],
    practicalTips: {
      visa: {
        id: 'Pemegang e-paspor Indonesia dapat mendaftar bebas visa (Visa Waiver) secara online lewat sistem JAVES sebelum berangkat. Paspor biasa wajib mengajukan visa stiker lewat VFS.',
        en: 'Indonesian e-passport holders can register online for a Visa Waiver via JAVES prior to departure. Standard non-IC passports require a sticker visa application.',
      },
      weather: {
        id: 'Juni adalah musim hujan (tsuyu) sebelum panas puncak Juli-Agustus. Januari-Februari di Tokyo jarang turun salju tapi berangin dingin. Pemanas ruangan di dalam kereta/mal bisa cukup pengap saat musim dingin, pakai lapisan baju yang mudah dilepas.',
        en: 'June brings rainy tsuyu weeks before peak July-August heat. Indoor heating in winter is warm, so wear layers you can peel off easily on trains.',
      },
      transport: {
        id: 'Gunakan kartu IC (Suica/Pasmo digital di Apple Wallet atau Welcome Suica fisik) untuk kereta dalam kota. Tiket Shinkansen antar kota kami siapkan terpisah karena JR Pass kini sering lebih mahal daripada tiket satuan. Manfaatkan kirim koper Takkyubin agar tangan bebas.',
        en: 'Use digital Suica/Pasmo on your phone or a physical Welcome Suica for subways. We price point-to-point Shinkansen tickets against JR Passes honestly since nationwide pass rates increased, and use Takkyubin forwarding for big bags.',
      },
      foodAndHalal: {
        id: 'Kaldu dashi ikan/rumput laut dipakai luas, tapi banyak restoran memakai mirin atau kaldu babi di ramen. Tokyo, Kyoto, dan Osaka kini punya banyak pilihan ramen halal, yakiniku wagyu halal, dan sajian seafood murni. Siapkan daftar alergi/pantangan tertulis dalam huruf Jepang.',
        en: 'Halal-certified wagyu, ramen, and seafood restaurants are well established across Tokyo, Kyoto, and Osaka. Always carry a Japanese dietary card if avoiding pork/alcohol-based sauces like mirin.',
      },
      moneyAndTipping: {
        id: 'Tidak ada budaya tip sama sekali (memberi tip justru bisa membuat staf bingung atau mengejar Anda untuk mengembalikan uang). Kartu kredit diterima luas di kota besar, tapi tetap siapkan uang tunai Yen untuk kuil, mesin jajan kecil, atau kedai tradisional. Belanja di atas 5.000 JPY bisa tax-free dengan paspor asli.',
        en: 'Tipping does not exist in Japan and can confuse staff. Cards work in major shops, yet keeping Yen cash is essential for shrines, vending kiosks, and small diners. Carry your physical passport for tax-free shopping over 5,000 JPY.',
      },
      bookingAndMistake: {
        id: 'Jangan memaksakan membeli JR Pass nasional untuk rute standar Tokyo-Kyoto-Osaka (selisihnya kini jauh lebih mahal daripada tiket satuan). Selain itu, hindari mengangkut koper 28 inci saat jam sibuk stasiun pagi 08.00-09.00.',
        en: 'Avoid buying a nationwide JR Pass blindly for the classic Tokyo-Kyoto-Osaka route (point-to-point Shinkansen tickets usually cost much less). Also avoid hauling 28-inch suitcases during 8-9 AM commuter rush.',
      },
      drivingOrSeasonNote: {
        id: 'Catatan Sakura & Ski: mekarnya sakura bisa maju atau mundur 1 minggu tergantung suhu Februari-Maret. Untuk ski di Hokkaido atau Nagano, Januari sampai pertengahan Februari adalah kondisi salju paling tebal.',
        en: 'Sakura & Ski note: cherry blossom dates can shift by a full week depending on late winter temperatures. For powder snow in Hokkaido or Nagano, mid-January through February is most reliable.',
      },
    },
    heroImage: IMAGES.japan,
    heroAlt: {
      id: 'Gang berbatu di Kyoto Jepang saat senja dengan rumah kayu tradisional dan lentera hangat',
      en: 'Quiet stone-paved machiya alley in Kyoto Japan at twilight with warm paper lanterns',
    },
  },
  {
    id: 'south-korea',
    slug: 'south-korea',
    name: { id: 'Korea Selatan', en: 'South Korea' },
    tagline: {
      id: 'Dari pasar malam Seoul dan istana Joseon sampai angin pantai Busan serta Jeju.',
      en: 'From late-night Seoul markets and Joseon palaces to coastal walks in Busan and Jeju.',
    },
    intro: {
      id: 'Korea Selatan memadukan kota super modern yang buka sampai larut malam dengan ritme desa tradisional dan alam pulau vulkanik Jeju yang hanya berjarak 1 jam terbang.',
      en: 'South Korea pairs energetic neighborhoods that stay open late with quiet hanok quarters and volcanic Jeju Island just an hour away by air.',
    },
    quickFacts: {
      flightTime: { id: '7 jam langsung (CGK - ICN)', en: '7h nonstop (CGK - ICN)' },
      timeDiff: { id: '+2 jam dari WIB', en: '+2h ahead of WIB' },
      currency: { id: 'KRW (Won Korea Selatan)', en: 'KRW (South Korean Won)' },
      plugType: { id: 'Tipe C / F (2 pin bulat sama seperti Indonesia)', en: 'Type C / F (2 round pins)' },
      language: { id: 'Korea (penunjuk Inggris di subway & kafe)', en: 'Korean (English signs in transit)' },
      idealDuration: { id: '6 - 9 hari', en: '6 - 9 days' },
      bestMonthsSummary: { id: 'Okt - Nov & Apr - Mei', en: 'Oct - Nov & Apr - May' },
    },
    mapBounds: { minLon: 124.5, maxLon: 130.5, minLat: 33.0, maxLat: 38.8 },
    featuredSpots: [
      {
        id: 'seoul',
        name: { id: 'Seoul (Bukchon, Myeongdong, Seongsu)', en: 'Seoul (Bukchon, Myeongdong, Seongsu)' },
        areaLabel: { id: 'Seoul Capital', en: 'Capital Region' },
        lonLat: [126.978, 37.5665],
        recommendedNights: { id: '3 - 4 malam', en: '3 - 4 nights' },
        bestFor: { id: 'Istana, pasar kuliner, belanja & klinik K-Beauty', en: 'Palaces, street markets, cafes & licensed K-Beauty' },
        summary: {
          id: 'Istana Joseon di pagi hari, kopi sore di kawasan butik Seongsu-dong atau Ikseon-dong, serta makan malam pasar Gwangjang hingga Myeongdong.',
          en: 'Morning Joseon palaces, afternoon coffee in converted warehouses at Seongsu-dong, and evening market bites at Gwangjang.',
        },
        accessNote: {
          id: '45 - 60 menit dari Bandara Incheon (ICN) lewat AREX Express atau Airport Limousine Bus.',
          en: '45 - 60 min from Incheon (ICN) via AREX Express train or Airport Limousine Bus.',
        },
      },
      {
        id: 'nami',
        name: { id: 'Nami Island & Gapyeong', en: 'Nami Island & Gapyeong' },
        areaLabel: { id: 'Gyeonggi / Gangwon', en: 'Gangwon Border' },
        lonLat: [127.5256, 37.7915],
        recommendedNights: { id: 'Day trip dari Seoul', en: 'Day trip from Seoul' },
        bestFor: { id: 'Jalan santai di lorong ginkgo & keluarga', en: 'Ginkgo tree avenues & relaxed family strolls' },
        summary: {
          id: 'Pulau kecil bebas mobil yang datar dan nyaman untuk anak maupun orang tua, paling memukau akhir Oktober hingga pertengahan November.',
          en: 'Flat, car-free river island easily walkable for kids and grandparents, glowing yellow with ginkgo leaves every October-November.',
        },
        accessNote: {
          id: 'Sekitar 1 jam 15 menit dari Seoul lewat kereta ITX atau kendaraan sewaan.',
          en: 'About 75 min from Seoul by ITX rail or private van.',
        },
      },
      {
        id: 'seoraksan',
        name: { id: 'Seoraksan & Pyeongchang', en: 'Seoraksan & Pyeongchang' },
        areaLabel: { id: 'Pesisir Timur / Pegunungan', en: 'East Mountains' },
        lonLat: [128.4655, 38.1195],
        recommendedNights: { id: '1 - 2 malam', en: '1 - 2 nights' },
        bestFor: { id: 'Kereta gantung musim gugur & ski musim dingin', en: 'Autumn cable car & winter ski slopes' },
        summary: {
          id: 'Taman nasional pegunungan granit dengan cable car ramah keluarga di musim gugur, serta resor ski utama Korsel dari Desember hingga Februari.',
          en: 'Granite mountain views accessible by cable car in October foliage, shifting to Korea’s cleanest ski slopes in Dec-Feb.',
        },
        accessNote: {
          id: '2 - 2,5 jam ke timur dari Seoul lewat jalan tol.',
          en: '2 - 2.5h east of Seoul by highway coach or private car.',
        },
      },
      {
        id: 'gyeongju',
        name: { id: 'Gyeongju', en: 'Gyeongju' },
        areaLabel: { id: 'Gyeongsang Utara', en: 'Historic Southeast' },
        lonLat: [129.2247, 35.8562],
        recommendedNights: { id: '1 malam', en: '1 night' },
        bestFor: { id: 'Kota tua hanok & jalan kaki sore', en: 'Slow hanok alleys & royal garden night lights' },
        summary: {
          id: 'Ibu kota kuno Dinasti Silla yang penuh kafe hanok rendah dan taman istana Donggung yang memantul indah di kolam saat malam.',
          en: 'Ancient Silla capital dotted with low-rise hanok cafes and Donggung Palace reflections after dusk.',
        },
        accessNote: {
          id: '2 jam dengan kereta cepat KTX dari Seoul, atau 35 menit dari Busan.',
          en: '2h via KTX high-speed rail from Seoul, or 35m from Busan.',
        },
      },
      {
        id: 'busan',
        name: { id: 'Busan', en: 'Busan' },
        areaLabel: { id: 'Pesisir Selatan', en: 'South Coast' },
        lonLat: [129.0756, 35.1796],
        recommendedNights: { id: '2 malam', en: '2 nights' },
        bestFor: { id: 'Pasar ikan Jagalchi, pantai Haeundae & Gamcheon', en: 'Jagalchi seafood market, Haeundae coast & Sky Capsule' },
        summary: {
          id: 'Kota pelabuhan santai dengan kereta pesisir Haeundae Sky Capsule, desa warna-warni Gamcheon, dan seafood segar yang bisa dipilih langsung.',
          en: 'Laid-back port city home to coastal Sky Capsule rides, colorful hillside alleys in Gamcheon, and harbor seafood halls.',
        },
        accessNote: {
          id: '2 jam 40 menit naik KTX langsung dari Seoul Station.',
          en: '2h 40m nonstop KTX bullet train from Seoul Station.',
        },
      },
      {
        id: 'jeju',
        name: { id: 'Pulau Jeju', en: 'Jeju Island' },
        areaLabel: { id: 'Pulau Vulkanik Selatan', en: 'Volcanic South Island' },
        lonLat: [126.5312, 33.4996],
        recommendedNights: { id: '2 - 3 malam', en: '2 - 3 nights' },
        bestFor: { id: 'Tebing vulkanik, kafe tepi laut & kebun jeruk', en: 'Basalt cliffs, seaside cafes & calm nature' },
        summary: {
          id: 'Pemandangan pantai batu basalt hitam, kawah Seongsan Ilchulbong, museum teh hijau Osulloc, dan kuliner babi hitam lokal atau seafood abalon.',
          en: 'Black basalt coastlines, Seongsan sunrise crater, green tea terraces, and relaxed scenic drives away from city rush.',
        },
        accessNote: {
          id: '1 jam terbang dari Seoul Gimpo (GMP) atau Busan (PUS); disarankan pakai sopir lokal.',
          en: '1h flight from Seoul Gimpo (GMP) or Busan; best explored with a private driver-guide.',
        },
      },
    ],
    whyGo: [
      {
        title: { id: 'KTX memangkas waktu tempuh lintas kota', en: 'KTX high-speed rail links north to south' },
        detail: {
          id: 'Perjalanan Seoul ke Busan hanya 2 jam 40 menit dengan kereta cepat KTX, nyaman dan langsung turun di tengah kota.',
          en: 'Seoul to Busan takes just 2 hours 40 minutes on the KTX, dropping you right into the city center.',
        },
      },
      {
        title: { id: 'Klinik K-Beauty, kuliner pasar, dan budaya pop', en: 'K-Beauty, street markets, and pop culture' },
        detail: {
          id: 'Kami bantu atur jadwal konsultasi klinik berizin resmi, tur Pasar Gwangjang dan Jagalchi, sampai lokasi syuting drama tanpa berdesakan.',
          en: 'We schedule licensed skin clinic consultations, Gwangjang and Jagalchi food tours, and drama locations without rushing.',
        },
      },
      {
        title: { id: 'Musim gugur dan dingin yang jelas karakternya', en: 'Distinct autumn foliage and winter ski' },
        detail: {
          id: 'Oktober membawa pohon ginkgo kuning keemasan di seluruh kota, sedangkan Desember-Februari pas untuk resor ski Pyeongchang atau Vivaldi.',
          en: 'October brings bright yellow ginkgo avenues, while December to February opens accessible ski resorts near Seoul.',
        },
      },
    ],
    monthlyCalendar: [
      { monthIndex: 0, rating: 'good', note: { id: 'Dingin menusuk di Seoul, terbaik untuk ski & suasana bersalju', en: 'Crisp sub-zero Seoul air; prime ski resort season' } },
      { monthIndex: 1, rating: 'good', note: { id: 'Masih dingin; cek tanggal liburan Seollal karena banyak toko tutup', en: 'Cold winter air; check Lunar New Year (Seollal) closures' } },
      { monthIndex: 2, rating: 'good', note: { id: 'Udara mulai melunak, sakura awal di selatan akhir Maret', en: 'Transition to spring, early southern blossoms late March' } },
      { monthIndex: 3, rating: 'ideal', note: { id: 'Sakura Seoul minggu 1-2 April, suhu nyaman jalan kaki', en: 'Seoul cherry blossoms early April, comfortable temperatures' } },
      { monthIndex: 4, rating: 'ideal', note: { id: 'Cerah sebelum musim panas, taman & kafe terbuka penuh', en: 'Clear skies before summer humidity, vibrant city parks' } },
      { monthIndex: 5, rating: 'good', note: { id: 'Hangat menuju awal hujan akhir bulan; enak untuk wisata kafe', en: 'Warm early month, occasional rain late June' } },
      { monthIndex: 6, rating: 'caution', note: { id: 'Puncak musim hujan (jangma) & panas lembap; utamakan agenda indoor', en: 'Monsoon rains and humidity; stick to indoor & cafe itineraries' } },
      { monthIndex: 7, rating: 'caution', note: { id: 'Panas terik & lembap di seluruh kota; pantai Jeju lebih berangin', en: 'Hot and muggy; breezy coastal Jeju or Busan feels better' } },
      { monthIndex: 8, rating: 'ideal', note: { id: 'Udara kembali kering cerah; cek libur Chuseok di pertengahan bulan', en: 'Dry, bright days return; check Chuseok holiday dates' } },
      { monthIndex: 9, rating: 'ideal', note: { id: 'Waktu terbaik sepanjang tahun untuk warna gugur & langit biru', en: 'Peak blue skies and bright autumn foliage countrywide' } },
      { monthIndex: 10, rating: 'ideal', note: { id: 'Awal Nov masih banyak daun gugur ginkgo kuning di Seoul & Nami', en: 'Early Nov still glows with golden ginkgos across Seoul & Nami' } },
      { monthIndex: 11, rating: 'good', note: { id: 'Lampu Natal di mal Seoul & awal salju di arena ski', en: 'Festive department store displays & early snow on slopes' } },
    ],
    seasons: [
      {
        season: { id: 'Musim Semi', en: 'Spring' },
        months: { id: 'Apr - Mei', en: 'Apr - May' },
        weather: { id: '10 - 22 C, bunga sakura di Yeouido dan Jinhae awal April', en: '10 - 22 C, cherry blossoms in Yeouido and Jinhae in early April' },
        verdict: { id: 'Udara nyaman, kadang ada debu halus (fine dust) di bulan April', en: 'Pleasant temperatures, occasional spring fine dust days' },
      },
      {
        season: { id: 'Musim Panas', en: 'Summer' },
        months: { id: 'Jun - Agu', en: 'Jun - Aug' },
        weather: { id: '25 - 34 C, musim hujan sekitar Juli', en: '25 - 34 C, monsoon rains peak around July' },
        verdict: { id: 'Enak untuk aktivitas dalam ruangan, kafe, dan pantai Busan', en: 'Best kept to indoor museums, cafe hopping, and Busan beaches' },
      },
      {
        season: { id: 'Musim Gugur', en: 'Autumn' },
        months: { id: 'Okt - Nov', en: 'Oct - Nov' },
        weather: { id: '8 - 20 C, langit biru cerah dan minim hujan', en: '8 - 20 C, clear blue skies and low rainfall' },
        verdict: { id: 'Bulan terbaik ke Nami Island, Seoraksan, dan Gyeongju', en: 'Peak season for Nami Island, Gyeongju, and autumn parks' },
      },
      {
        season: { id: 'Musim Dingin', en: 'Winter' },
        months: { id: 'Des - Feb', en: 'Dec - Feb' },
        weather: { id: '-8 - 4 C, kering dan angin tajam', en: '-8 - 4 C, dry air with biting wind' },
        verdict: { id: 'Wajib mantel tebal dan sarung tangan; pas untuk trip ski', en: 'Requires down coat and gloves; great for ski trips' },
      },
    ],
    practicalTips: {
      visa: {
        id: 'WNI wajib mengajukan Visa Korea Selatan melalui KVAC Jakarta (pemrosesan umumnya 7-14 hari kerja). Pastikan rekening koran dan surat keterangan kerja rapi. Catatan: kunjungan langsung ke Pulau Jeju bisa bebas visa dalam syarat penerbangan langsung internasional tertentu, tapi rute lewat Seoul wajib punya visa.',
        en: 'Indonesian citizens require a South Korean tourist visa via KVAC (typically 7-14 working days). Flights transiting via Seoul require a standard Korean visa even when visiting Jeju.',
      },
      weather: {
        id: 'Musim dingin Seoul terasa lebih menusuk karena angin kering; bawa heat pack tempel dan pelembap bibir. Saat musim semi (Mar-Apr), pasang aplikasi indeks debu halus (fine dust).',
        en: 'Seoul winter wind feels colder than the thermometer reads; pack heat packs and lip balm. In spring, keep an eye on daily air-quality alerts.',
      },
      transport: {
        id: 'Google Maps tidak memberi rute jalan kaki maupun transportasi umum di Korea Selatan. Wajib unduh Naver Map atau KakaoMap sebelum berangkat, serta siapkan kartu T-money (atau WOWPASS) untuk subway, bus, dan taksi.',
        en: 'Google Maps walking and transit routing do not work reliably in South Korea. Download Naver Map or KakaoMap beforehand, and grab a T-money or WOWPASS card for transit.',
      },
      foodAndHalal: {
        id: 'Restoran halal bersertifikat banyak terpusat di Itaewon, Myeongdong (halal-friendly/seafood), dan Busan; di restoran lokal umum, pastikan menu sup tidak memakai kaldu babi (contoh: galbitang sapi aman vs gukbap babi). Beberapa kafe kini menerapkan transaksi non-tunai 100%.',
        en: 'Muslim-friendly and halal spots cluster around Itaewon, Myeongdong, and coastal Busan seafood halls. Always verify broth bases at local diners. Many cafes are now 100% cashless.',
      },
      moneyAndTipping: {
        id: 'Tidak ada budaya tip di restoran atau taksi. Kartu kredit (Visa/Mastercard) dan Apple Pay/WOWPASS diterima di hampir semua tempat. Tax refund instan tersedia langsung di kasir toko seperti Olive Young atau department store dengan paspor asli.',
        en: 'Tipping is not practiced. Credit cards work almost everywhere, and instant tax refunds are processed right at major store checkouts when you present your passport.',
      },
      bookingAndMistake: {
        id: 'Banyak hotel dan toko tradisional tutup saat liburan Seollal (Imlek) dan Chuseok (Sep/Okt), sementara tiket KTX saat dua liburan itu habis beberapa minggu sebelumnya. Konfirmasikan tanggal libur nasional Korea sebelum memesan tiket.',
        en: 'Watch out for Seollal (Lunar New Year) and Chuseok dates when domestic KTX tickets sell out weeks ahead and smaller family eateries close for 2-3 days.',
      },
      drivingOrSeasonNote: {
        id: 'Di Pulau Jeju, rute paling praktis adalah menyewa mobil dengan sopir lokal berbahasa Inggris atau sewa mobil sendiri (wajib punya IDP konvensi 1949; pastikan versi IDP Indonesia sesuai ketentuan rental lokal). Untuk trip ski, resor terbaik buka pertengahan Desember sampai akhir Februari.',
        en: 'In Jeju, hiring a private driver-guide avoids strict 1949-IDP rental rules. Ski slopes typically run with full snow coverage from mid-December through late February.',
      },
    },
    heroImage: IMAGES.southKorea,
    heroAlt: {
      id: 'Atap tradisional Bukchon Hanok Village di Seoul Korea Selatan dengan pohon ginkgo musim gugur',
      en: 'Traditional curved roofs of Bukchon Hanok Village in Seoul framed by autumn ginkgo trees',
    },
  },
  {
    id: 'europe',
    slug: 'europe',
    name: { id: 'Eropa', en: 'Europe' },
    tagline: {
      id: 'Kereta pegunungan Swiss, kota tua Italia, dan ritme santai antar negara tanpa pindah koper tiap hari.',
      en: 'Alpine rail lines in Switzerland, historic Italian quarters, and cross-border routes without constant unpacking.',
    },
    intro: {
      id: 'Kesalahan paling umum saat ke Eropa adalah mengejar 6 negara dalam 10 hari. Kami merancang rute dengan maksimal 2 sampai 3 basis kota agar Anda benar-benar merasakan suasananya.',
      en: 'The biggest mistake on a first Europe trip is cramming six countries into ten days. We build routes around two or three solid bases so you spend time exploring, not checking out of hotels.',
    },
    quickFacts: {
      flightTime: { id: '15 - 17 jam (1 transit)', en: '15 - 17h (1 stop)' },
      timeDiff: { id: '-6 jam WIB (-5 jam saat musim panas)', en: '-6h WIB (-5h Apr - Oct)' },
      currency: { id: 'EUR (Euro) & CHF (Franc Swiss)', en: 'EUR (Euro) & CHF (Swiss Franc)' },
      plugType: { id: 'Tipe C / J (Swiss butuh adaptor tipis)', en: 'Type C / J (Switzerland uses narrow 3-pin)' },
      language: { id: 'Inggris luas di kota wisata & stasiun', en: 'English widely spoken in tourist centers' },
      idealDuration: { id: '9 - 14 hari (maksimal 2-3 basis kota)', en: '9 - 14 days (2-3 hub bases)' },
      bestMonthsSummary: { id: 'Mei - Jun & Sep - Okt', en: 'May - Jun & Sep - Oct' },
    },
    mapBounds: { minLon: -8.0, maxLon: 25.0, minLat: 36.5, maxLat: 70.8 },
    featuredSpots: [
      {
        id: 'paris',
        name: { id: 'Paris', en: 'Paris' },
        areaLabel: { id: 'Prancis', en: 'France' },
        lonLat: [2.3522, 48.8566],
        recommendedNights: { id: '3 malam', en: '3 nights' },
        bestFor: { id: 'Museum, arsitektur & kawasan jalan kaki ramah keluarga', en: 'Museums, Seine walks & historic quarters' },
        summary: {
          id: 'Kami pilihkan hotel di distrik aman dekat stasiun metro atau TGV supaya sore hari bisa berjalan kaki santai tanpa macet.',
          en: 'Stay in well-lit central arrondissements near metro and TGV rail links so evenings stay walkable without taxi delays.',
        },
        accessNote: {
          id: 'Bandara CDG atau kereta cepat TGV Lyria 4 jam langsung ke Swiss.',
          en: 'CDG international hub, or 4h direct TGV Lyria rail to Switzerland.',
        },
      },
      {
        id: 'amsterdam',
        name: { id: 'Amsterdam & Keukenhof', en: 'Amsterdam & Keukenhof' },
        areaLabel: { id: 'Belanda', en: 'Netherlands' },
        lonLat: [4.9041, 52.3676],
        recommendedNights: { id: '2 - 3 malam', en: '2 - 3 nights' },
        bestFor: { id: 'Kanal kota datar & kebun tulip musim semi', en: 'Flat canal streets & April tulip fields' },
        summary: {
          id: 'Kota yang ramah pejalan kaki dan lansia karena jalannya rata, dekat dengan desa kincir angin Zaanse Schans dan taman tulip Keukenhof.',
          en: 'Step-free flat streets ideal for families and grandparents, pairing canal walks with spring Keukenhof gardens.',
        },
        accessNote: {
          id: 'Schiphol (AMS) salah satu bandara paling rapi untuk masuk Eropa dari Jakarta.',
          en: 'Schiphol (AMS) offers seamless direct/1-stop connections from Indonesia.',
        },
      },
      {
        id: 'lucerne-interlaken',
        name: { id: 'Lucerne & Interlaken', en: 'Lucerne & Interlaken' },
        areaLabel: { id: 'Jantung Alpen Swiss', en: 'Swiss Alps' },
        lonLat: [8.3093, 47.0502],
        recommendedNights: { id: '3 - 4 malam', en: '3 - 4 nights' },
        bestFor: { id: 'Kereta panorama, kapal danau & puncak gunung bersalju', en: 'Scenic Swiss rail, lake steamers & mountain peaks' },
        summary: {
          id: 'Menginap di tepi danau Lucerne atau lembah Interlaken sebagai basis ke Mt Titlis, Grindelwald, Lauterbrunnen, dan Jungfraujoch.',
          en: 'Sleep beside Lake Lucerne or Interlaken as an unhurried rail base for Grindelwald, Lauterbrunnen, and Jungfraujoch.',
        },
        accessNote: {
          id: '1 jam kereta tepat waktu dari Bandara Zurich (ZRH) langsung ke Lucerne.',
          en: 'Direct 1h train straight from inside Zurich Airport (ZRH) to Lucerne.',
        },
      },
      {
        id: 'zermatt',
        name: { id: 'Zermatt (Matterhorn)', en: 'Zermatt (Matterhorn)' },
        areaLabel: { id: 'Valais, Swiss', en: 'Valais, Switzerland' },
        lonLat: [7.7491, 46.0207],
        recommendedNights: { id: '1 - 2 malam', en: '1 - 2 nights' },
        bestFor: { id: 'Desa bebas mobil & kereta Gornergrat', en: 'Car-free alpine village & Gornergrat cogwheel rail' },
        summary: {
          id: 'Desa kayu yang tenang tanpa kendaraan bensin; naik kereta roda gigi Gornergrat di pagi cerah untuk melihat Matterhorn tanpa mendaki.',
          en: 'Quiet car-free mountain village where Gornergrat cogwheel trains bring you face-to-face with the Matterhorn with zero climbing.',
        },
        accessNote: {
          id: '2 jam kereta dari Visp / Spiez, atau titik awal/akhir Glacier Express.',
          en: 'Reached by mountain train from Visp, or via the scenic Glacier Express.',
        },
      },
      {
        id: 'florence-rome',
        name: { id: 'Milan, Florence & Roma', en: 'Milan, Florence & Rome' },
        areaLabel: { id: 'Italia', en: 'Italy' },
        lonLat: [11.2558, 43.7696],
        recommendedNights: { id: '4 - 5 malam', en: '4 - 5 nights' },
        bestFor: { id: 'Sejarah, pasta segar Tuscany & belanja', en: 'Renaissance squares, Tuscan kitchens & design' },
        summary: {
          id: 'Terhubung kereta cepat Frecciarossa hanya 1,5 - 1,7 jam antar kota. Fokus ke kuliner lingkungan lokal, bukit Tuscany, dan situs bersejarah dengan tiket skip-the-line.',
          en: 'High-speed Frecciarossa trains connect Milan, Florence, and Rome in under two hours with pre-booked timed museum entry.',
        },
        accessNote: {
          id: 'Bandara masuk/keluar praktis di Milan (MXP) dan Roma Fiumicino (FCO).',
          en: 'Open-jaw flight friendly via Milan (MXP) and Rome Fiumicino (FCO).',
        },
      },
      {
        id: 'tromso',
        name: { id: 'Tromso / Lapland', en: 'Tromso / Lapland' },
        areaLabel: { id: 'Arktik Utara', en: 'Arctic Circle' },
        lonLat: [18.9553, 69.6492],
        recommendedNights: { id: '3 malam', en: '3 nights' },
        bestFor: { id: 'Berburu Aurora Borealis & fjord bersalju', en: 'Northern Lights chasing & Arctic fjords' },
        summary: {
          id: 'Terletak di dalam sabuk Aurora Borealis dengan fasilitas kota modern, tur pemburu cahaya malam menggunakan minibus kecil, serta kereta luncur anjing.',
          en: 'Positioned directly under the Auroral Oval with reliable hotels, small-van Aurora chases, and crisp fjord scenery.',
        },
        accessNote: {
          id: '1 jam 50 menit penerbangan dari Oslo (OSL) atau Helsinki (HEL) ke Rovaniemi.',
          en: '1h 50m flight from Oslo (OSL) to Tromso, or Helsinki (HEL) to Rovaniemi.',
        },
      },
    ],
    whyGo: [
      {
        title: { id: 'Jaringan kereta cepat dan panorama Swiss', en: 'Scenic Swiss rail and fast intercity trains' },
        detail: {
          id: 'Swiss Travel Pass memudahkan naik kereta panorama, kapal danau di Lucerne, sampai kereta gunung menuju Zermatt dan Jungfraujoch.',
          en: 'A Swiss Travel Pass covers mountain trains, Lake Lucerne boats, and connections up to Zermatt and Interlaken.',
        },
      },
      {
        title: { id: 'Pengalaman musiman yang sangat kuat', en: 'Strong seasonal highlights' },
        detail: {
          id: 'Pasar Natal di Austria dan Jerman tiap Desember, cahaya Aurora Borealis di Tromso atau Lapland saat musim dingin, hingga musim panas pulau Yunani.',
          en: 'December Christmas markets in Austria and Germany, winter Aurora hunting in Tromso or Lapland, and summer Greek island ferries.',
        },
      },
      {
        title: { id: 'Kuliner regional yang tidak cukup dicicipi sekali', en: 'Regional food worth slowing down for' },
        detail: {
          id: 'Kelas masak pasta di Tuscany, mencicipi keju dan cokelat di desa Swiss, atau tapas malam di Seville.',
          en: 'Tuscany pasta workshops, alpine dairy tastings, or late tapas crawls in Seville and Madrid.',
        },
      },
    ],
    monthlyCalendar: [
      { monthIndex: 0, rating: 'good', note: { id: 'Dingin di kota, tapi musim utama Aurora Arktik & resor ski Swiss', en: 'Cold city days; peak Arctic Aurora & Swiss ski season' } },
      { monthIndex: 1, rating: 'good', note: { id: 'Tarif hotel Eropa Barat ramah & malam panjang untuk Aurora', en: 'Value West Europe rates & long dark skies up North' } },
      { monthIndex: 2, rating: 'good', note: { id: 'Awal semi di selatan (Italia/Spanyol), Keukenhof buka akhir Mar', en: 'Spring wakes up in Italy/Spain; Keukenhof opens late Mar' } },
      { monthIndex: 3, rating: 'ideal', note: { id: 'Puncak tulip Belanda & udara sejuk menyenangkan di Italia', en: 'Peak Dutch tulip bloom & pleasant spring weather in Italy' } },
      { monthIndex: 4, rating: 'ideal', note: { id: 'Bulan terbaik Eropa Tengah & Swiss sebelum keramaian musim panas', en: 'Sweet spot across Switzerland, France & Italy before crowds' } },
      { monthIndex: 5, rating: 'ideal', note: { id: 'Siang panjang sampai jam 21.30, seluruh jalur gunung Swiss buka', en: 'Long daylight to 9:30 PM; all high alpine trails & passes open' } },
      { monthIndex: 6, rating: 'caution', note: { id: 'Puncak antrean turis & suhu Italia/Prancis bisa di atas 35 C', en: 'Peak crowds & 35 C+ heat in Italy/Paris; great for Swiss peaks' } },
      { monthIndex: 7, rating: 'caution', note: { id: 'Liburan warga lokal Eropa (Ferragosto), toko keluarga banyak tutup', en: 'Local August holidays & peak queues; book timed tickets early' } },
      { monthIndex: 8, rating: 'ideal', note: { id: 'Panas mereda, musim panen anggur, dan awal Aurora utara', en: 'Heat eases, harvest season begins, early Aurora returns' } },
      { monthIndex: 9, rating: 'ideal', note: { id: 'Musim gugur Swiss & Italia terasa tenang, harga mulai bersahabat', en: 'Calm autumn walks and crisp mountain views' } },
      { monthIndex: 10, rating: 'caution', note: { id: 'Hari pendek, banyak lift gunung Swiss tutup perawatan sementara', en: 'Grey skies, shorter days; many Swiss gondolas do maintenance' } },
      { monthIndex: 11, rating: 'good', note: { id: 'Pasar Natal di Jerman/Austria/Prancis hingga 23 Des & Aurora Arktik', en: 'Christmas markets through Dec 23 plus Arctic winter snow' } },
    ],
    seasons: [
      {
        season: { id: 'Musim Semi', en: 'Spring' },
        months: { id: 'Apr - Jun', en: 'Apr - Jun' },
        weather: { id: '12 - 23 C, taman tulip Keukenhof di Belanda buka akhir Mar - pertengahan Mei', en: '12 - 23 C, Keukenhof tulips bloom late Mar - mid May' },
        verdict: { id: 'Waktu paling seimbang sebelum panas dan antrean musim panas', en: 'Balanced temperatures before July-August peak crowds' },
      },
      {
        season: { id: 'Musim Panas', en: 'Summer' },
        months: { id: 'Jul - Agu', en: 'Jul - Aug' },
        weather: { id: '22 - 36 C (Italia dan Yunani bisa sangat terik)', en: '22 - 36 C (Italy and Greece can get hot midday)' },
        verdict: { id: 'Terbaik untuk hiking di Alpen Swiss dan pulau Yunani; museum wajib pesan tiket jauh hari', en: 'Best for Swiss alpine lakes and Greek islands; book museum slots early' },
      },
      {
        season: { id: 'Musim Gugur', en: 'Autumn' },
        months: { id: 'Sep - Okt', en: 'Sep - Oct' },
        weather: { id: '10 - 21 C, musim panen anggur di Italia dan Prancis', en: '10 - 21 C, harvest season in Italy and France' },
        verdict: { id: 'Hotel sedikit lebih tenang dengan cuaca jalan kaki yang nyaman', en: 'Calmer city squares and comfortable walking temperatures' },
      },
      {
        season: { id: 'Musim Dingin', en: 'Winter' },
        months: { id: 'Nov - Mar', en: 'Nov - Mar' },
        weather: { id: '-12 - 8 C, sangat dingin di Skandinavia utara', en: '-12 - 8 C, sub-zero in northern Scandinavia' },
        verdict: { id: 'Pasar Natal buka akhir Nov - 23 Des; Aurora terbaik Sep - Mar', en: 'Christmas markets run late Nov - Dec 23; Aurora peaks Sep - Mar' },
      },
    ],
    practicalTips: {
      visa: {
        id: 'WNI memerlukan Visa Schengen (pengajuan melalui kedutaan negara dengan masa tinggal terlama atau pintu masuk pertama, maksimal 6 bulan dan minimal 15 hari sebelum berangkat). Catatan: Swiss ikut Schengen, sedangkan Inggris (UK) memakai visa terpisah. Siapkan janji temu biometrik 2-3 bulan awal.',
        en: 'Indonesian travelers need a Schengen Visa (apply via the embassy of your longest stay; Switzerland is inside Schengen, while the UK requires a separate visa). Book biometrics 2-3 months early.',
      },
      weather: {
        id: 'Banyak hotel bersejarah di pusat kota Italia dan Prancis memiliki kamar yang lebih kecil dan AC standar Eropa; kami selalu pilihkan hotel dengan lift dan AC yang memadai bila berangkat musim panas. Untuk Arktik (Tromso/Lapland), sewa overall termal atau siapkan lapis wol merino.',
        en: 'Historic city hotels in Italy and France often have compact rooms; we prioritize properties with elevators and reliable AC for summer. For Tromso/Lapland, wear wool base layers and windproof outer shells.',
      },
      transport: {
        id: 'Antar kota utama paling nyaman dengan kereta cepat (TGV, Eurostar, Frecciarossa, SBB) daripada penerbangan pendek yang memakan waktu check-in di bandara luar kota. Tiket masuk museum besar seperti Louvre, Vatikan, dan Uffizi wajib dipesan 1-2 bulan sebelum hari-H.',
        en: 'High-speed rail (Eurostar, TGV, Frecciarossa, SBB) beats short-haul flights once you count airport transfers. Major museums (Louvre, Vatican, Uffizi) sell out weeks in advance.',
      },
      foodAndHalal: {
        id: 'Makanan halal sangat mudah ditemukan di Paris, London, dan Amsterdam; di Swiss dan Italia pedesaan, menu vegetarian (pizza margherita, pasta keju/seafood) serta cokelat dan keju Swiss aman dinikmati. Di restoran Eropa, mintalah "tap water / carafe d eau" bila tidak ingin membayar air mineral botol mahal.',
        en: 'Halal eateries are plentiful across Paris, London, and Amsterdam; in alpine Switzerland and Italy, fresh pasta, seafood, and artisanal cheeses are abundant. Always specify your dietary preference regarding wine-based sauces.',
      },
      moneyAndTipping: {
        id: 'Visa dan Mastercard diterima hampir di seluruh stasiun, kafe, dan restoran; siapkan sedikit uang tunai Euro/CHF untuk toilet stasiun (0,50-1 EUR) atau pasar kecil. Tip bukan kewajiban mutlak (pembulatan 5-10% sudah diapresiasi bila pelayanan sangat baik). Tax refund Global Blue/Planet berlaku per negara keluar terakhir dari Uni Eropa (Swiss punya stempel bea cukai sendiri karena bukan anggota EU!).',
        en: 'Contactless Visa/Mastercard works everywhere, though keeping coins for station restrooms (0.50-1 EUR) helps. Important: Switzerland is NOT in the EU customs union, so claim Swiss VAT stamps before exiting Switzerland separately from EU purchases.',
      },
      bookingAndMistake: {
        id: 'Kesalahan terbesar: membeli paket "8 negara 10 hari" sehingga 70% waktu habis duduk di bus dan antre check-in hotel, serta lupa mengamankan tiket museum atau jadwal janji visa Schengen jauh sebelum musim libur sekolah.',
        en: 'Biggest mistake: rushing through 6-8 countries in 10 days or leaving Schengen visa appointments and Vatican/Eiffel Tower tickets until the last month.',
      },
      drivingOrSeasonNote: {
        id: 'Catatan Aurora: Aurora Borealis adalah fenomena alam yang bergantung pada aktivitas matahari dan langit cerah (tidak ada jaminan 100%). Menginap minimal 3 malam di Tromso atau Lapland jauh memperbesar peluang melihatnya.',
        en: 'Aurora note: Northern Lights depend on solar activity and clear skies (never guaranteed). Staying at least 3 nights in Tromso or Finnish Lapland significantly improves your odds.',
      },
    },
    heroImage: IMAGES.europe,
    heroAlt: {
      id: 'Kereta merah Swiss melintasi jembatan batu di lembah pegunungan Alpen yang hijau',
      en: 'Classic red Swiss train crossing an arched stone viaduct in an alpine pine valley',
    },
  },
  {
    id: 'australia',
    slug: 'australia',
    name: { id: 'Australia', en: 'Australia' },
    tagline: {
      id: 'Pantai bersih, jalan pesisir Great Ocean Road, dan kota-kota santai yang mudah dijangkau dari Indonesia.',
      en: 'Clean beaches, coastal drives along the Great Ocean Road, and laid-back cities within easy flight reach.',
    },
    intro: {
      id: 'Hanya 6 sampai 7 jam terbang dari Jakarta atau Bali dengan selisih waktu yang tipis, Australia cocok untuk liburan keluarga singkat maupun road trip panjang tanpa jet lag berat.',
      en: 'Only 6 to 7 hours from Jakarta or Bali with minimal time difference, Australia works equally well for a 6-day break or a 10-day coastal road trip without heavy jet lag.',
    },
    quickFacts: {
      flightTime: { id: '4,5 jam (Perth) / 6 - 7 jam (Sydney/Melbourne)', en: '4.5h (Perth) / 6 - 7h (Sydney/Melbourne)' },
      timeDiff: { id: '+1 jam (Perth) / +3 jam WIB (Sydney/Melb, +4 saat DST)', en: '+1h (Perth) / +3h WIB (+4h Oct - Mar)' },
      currency: { id: 'AUD (Dolar Australia)', en: 'AUD (Australian Dollar)' },
      plugType: { id: 'Tipe I (3 pin miring)', en: 'Type I (angled 3-pin)' },
      language: { id: 'Inggris', en: 'English' },
      idealDuration: { id: '6 - 10 hari per wilayah', en: '6 - 10 days per state/region' },
      bestMonthsSummary: { id: 'Sep - Nov & Mar - Mei (Jun - Agu untuk Cairns/Uluru)', en: 'Sep - Nov & Mar - May (Jun - Aug for Reef/Uluru)' },
    },
    mapBounds: { minLon: 112.0, maxLon: 155.0, minLat: -44.0, maxLat: -10.5 },
    featuredSpots: [
      {
        id: 'sydney',
        name: { id: 'Sydney & Blue Mountains', en: 'Sydney & Blue Mountains' },
        areaLabel: { id: 'New South Wales', en: 'New South Wales' },
        lonLat: [151.2093, -33.8688],
        recommendedNights: { id: '3 - 4 malam', en: '3 - 4 nights' },
        bestFor: { id: 'Feri pelabuhan, pantai Bondi & alam pegunungan', en: 'Harbor ferries, coastal walks & Blue Mountains' },
        summary: {
          id: 'Naik feri umum ke Manly saat matahari sore, jalan kaki tepi tebing Bondi ke Coogee, dan sehari menghirup udara eukaliptus di Blue Mountains.',
          en: 'Ride public harbor ferries past the Opera House, walk the Bondi-to-Coogee cliff path, and take a relaxed day in the Blue Mountains.',
        },
        accessNote: {
          id: 'Bandara Sydney (SYD) hanya 20 menit naik kereta bandara atau taksi ke CBD.',
          en: 'Sydney Airport (SYD) sits just 20 min from downtown hotels.',
        },
      },
      {
        id: 'melbourne',
        name: { id: 'Melbourne & Great Ocean Road', en: 'Melbourne & Great Ocean Road' },
        areaLabel: { id: 'Victoria', en: 'Victoria' },
        lonLat: [144.9631, -37.8136],
        recommendedNights: { id: '3 - 4 malam', en: '3 - 4 nights' },
        bestFor: { id: 'Kopi, pasar Queen Victoria, penguin & 12 Apostles', en: 'Coffee lanes, wildlife & Great Ocean Road' },
        summary: {
          id: 'Pusat kopi dan kuliner multikultural Australia, lengkap dengan perjalanan pesisir ikonik Great Ocean Road hingga parade penguin di Phillip Island.',
          en: 'Australia’s espresso and market capital, pairing effortlessly with the dramatic 12 Apostles coast and Phillip Island penguin parade.',
        },
        accessNote: {
          id: '1,5 jam penerbangan dari Sydney; hindari menyetir 9 jam antar kedua kota.',
          en: '1.5h flight from Sydney (avoid the 9h inland highway drive).',
        },
      },
      {
        id: 'gold-coast',
        name: { id: 'Gold Coast & Brisbane', en: 'Gold Coast & Brisbane' },
        areaLabel: { id: 'Queensland Tenggara', en: 'Southeast Queensland' },
        lonLat: [153.4, -28.0167],
        recommendedNights: { id: '2 - 3 malam', en: '2 - 3 nights' },
        bestFor: { id: 'Keluarga anak, taman tema & kebun koala', en: 'Kids, theme parks & wildlife sanctuaries' },
        summary: {
          id: 'Pantai luas yang cerah hampir sepanjang tahun, taman tema Movie World dan Sea World, serta kesempatan berinteraksi dekat dengan koala di Lone Pine atau Currumbin.',
          en: 'Wide sunny beaches, major theme parks, and gentle wildlife sanctuaries ideal for families with young kids.',
        },
        accessNote: {
          id: '1 jam 15 menit terbang dari Sydney ke Brisbane (BNE) atau Coolangatta (OOL).',
          en: '1h 15m flight from Sydney to Brisbane (BNE) or Gold Coast (OOL).',
        },
      },
      {
        id: 'cairns',
        name: { id: 'Cairns & Great Barrier Reef', en: 'Cairns & Great Barrier Reef' },
        areaLabel: { id: 'Queensland Utara', en: 'Tropical North Queensland' },
        lonLat: [145.7781, -16.9186],
        recommendedNights: { id: '2 - 3 malam', en: '2 - 3 nights' },
        bestFor: { id: 'Snorkeling karang & hutan hujan Kuranda', en: 'Outer reef snorkeling & Daintree rainforest' },
        summary: {
          id: 'Gerbang menuju terumbu karang terbesar di dunia; paling jernih dan nyaman pada Mei hingga Oktober saat musim kemarau tropis.',
          en: 'Gateway to the Outer Great Barrier Reef and ancient Daintree rainforest, cleanest and driest from May through October.',
        },
        accessNote: {
          id: '3 jam penerbangan domestik dari Sydney atau 2 jam 15 menit dari Brisbane.',
          en: '3h domestic flight from Sydney or 2h 15m from Brisbane.',
        },
      },
      {
        id: 'uluru',
        name: { id: 'Uluru (Red Centre)', en: 'Uluru (Red Centre)' },
        areaLabel: { id: 'Northern Territory', en: 'Northern Territory' },
        lonLat: [131.0369, -25.3444],
        recommendedNights: { id: '2 malam', en: '2 nights' },
        bestFor: { id: 'Matahari terbit gurun & instalasi seni cahaya', en: 'Desert sunrise & Field of Light' },
        summary: {
          id: 'Batu monolit suci di tengah pedalaman merah Australia yang berubah warna dramatis saat fajar dan senja, plus langit malam tanpa polusi cahaya.',
          en: 'Iconic desert monolith glowing crimson at dawn and sunset under pitch-black Outback skies.',
        },
        accessNote: {
          id: '3,5 jam penerbangan langsung dari Sydney atau Melbourne ke Bandara Ayers Rock (AYQ).',
          en: '3.5h direct flight from Sydney or Melbourne into Ayers Rock Airport (AYQ).',
        },
      },
      {
        id: 'perth',
        name: { id: 'Perth & Margaret River', en: 'Perth & Margaret River' },
        areaLabel: { id: 'Australia Barat', en: 'Western Australia' },
        lonLat: [115.8613, -31.9523],
        recommendedNights: { id: '3 - 5 malam', en: '3 - 5 nights' },
        bestFor: { id: 'Liburan singkat tanpa jet lag & quokka Rottnest', en: 'Short flight from Jakarta/Bali, Rottnest quokkas & coast' },
        summary: {
          id: 'Hanya 4,5 jam terbang dari Jakarta dan satu zona waktu dengan Bali! Cocok bertemu quokka di Pulau Rottnest, pantai tenang, hingga gua dan kebun di Margaret River.',
          en: 'Just 4.5 hours from Jakarta with zero time difference from Bali! Meet quokkas on Rottnest Island or road-trip south to Margaret River.',
        },
        accessNote: {
          id: 'Penerbangan langsung harian dari Jakarta (CGK) dan Bali (DPS) ke Perth (PER).',
          en: 'Daily nonstop flights from Jakarta (CGK) and Bali (DPS) to Perth (PER).',
        },
      },
    ],
    whyGo: [
      {
        title: { id: 'Mudah untuk liburan anak dan keluarga', en: 'Easy logistics for families with kids' },
        detail: {
          id: 'Supermarket lengkap, banyak taman kota gratis, kebun binatang terbuka, dan kuliner ramah anak di Sydney, Melbourne, serta Gold Coast.',
          en: 'Well-stocked supermarkets, free city parks, wildlife sanctuaries, and easy dining across Sydney, Melbourne, and the Gold Coast.',
        },
      },
      {
        title: { id: 'Rute self-drive dan campervan yang tertata', en: 'Well-marked self-drive and campervan routes' },
        detail: {
          id: 'Mulai dari Great Ocean Road, pedalaman merah Uluru, sampai pesisir timur Brisbane menuju Cairns.',
          en: 'From Victoria’s Great Ocean Road to Uluru’s red center or a campervan stretch up the East Coast.',
        },
      },
      {
        title: { id: 'Alam liar yang masih terjaga dekat kota', en: 'Wildlife close to major cities' },
        detail: {
          id: 'Kangaroo Island, Phillip Island, dan Great Barrier Reef menawarkan pengalaman alam tanpa perlu ekspedisi rumit.',
          en: 'Kangaroo Island, Phillip Island, and the Great Barrier Reef put wildlife within comfortable reach.',
        },
      },
    ],
    monthlyCalendar: [
      { monthIndex: 0, rating: 'good', note: { id: 'Panas di Sydney/Melb/Perth; hindari Cairns karena musim hujan & ubur-ubur', en: 'Warm beach days down south; skip Cairns monsoon/stinger season' } },
      { monthIndex: 1, rating: 'good', note: { id: 'Pantai selatan hangat setelah libur sekolah usai', en: 'Warm southern coasts after domestic school breaks finish' } },
      { monthIndex: 2, rating: 'ideal', note: { id: 'Udara nyaman di hampir seluruh negara bagian & tarif mulai turun', en: 'Balanced sunny weather across Sydney, Melbourne & Perth' } },
      { monthIndex: 3, rating: 'ideal', note: { id: 'Cuaca paling enak untuk kota, Great Ocean Road & margasatwa', en: 'Crisp sunny autumn days ideal for cities and coastal drives' } },
      { monthIndex: 4, rating: 'ideal', note: { id: 'Daun gugur kuning di Melbourne & musim kering dimulai di Cairns/Uluru', en: 'Melbourne autumn parks & dry reef season opening in Cairns' } },
      { monthIndex: 5, rating: 'good', note: { id: 'Melbourne mulai dingin berangin, tapi Cairns & Uluru sedang terbaik', en: 'Chilly in Melbourne; absolute peak weather for Reef & Uluru' } },
      { monthIndex: 6, rating: 'good', note: { id: 'Waktu terbaik Great Barrier Reef, Gold Coast & paus di Sydney', en: 'Best dry visibility in Cairns & whale watching off Sydney' } },
      { monthIndex: 7, rating: 'good', note: { id: 'Cerah kering di Queensland & Outback; siapkan jaket di Melbourne', en: 'Dry sunny Queensland & Red Centre; cool evenings down south' } },
      { monthIndex: 8, rating: 'ideal', note: { id: 'Bunga liar mekar di Perth, udara segar di Sydney & Melbourne', en: 'Wildflower season in WA and bright mild spring in Sydney' } },
      { monthIndex: 9, rating: 'ideal', note: { id: 'Salah satu bulan terbaik untuk menggabungkan pantai, kota & reef', en: 'One of the best months for combining cities and coastlines' } },
      { monthIndex: 10, rating: 'ideal', note: { id: 'Hangat tanpa terlalu terik, lampu kota & acara sore ramah keluarga', en: 'Pleasant warmth before December peak rates' } },
      { monthIndex: 11, rating: 'good', note: { id: 'Suasana Natal musim panas & kembang api Sydney (pesan 5+ bln awal)', en: 'Warm festive season & New Year harbor events; book early' } },
    ],
    seasons: [
      {
        season: { id: 'Musim Semi', en: 'Spring' },
        months: { id: 'Sep - Nov', en: 'Sep - Nov' },
        weather: { id: '13 - 24 C, cerah dan nyaman di hampir semua wilayah', en: '13 - 24 C, sunny and mild across most states' },
        verdict: { id: 'Waktu ideal untuk Sydney, Melbourne, dan Outback Uluru sebelum terik', en: 'Ideal balance for Sydney, Melbourne, and Uluru before summer heat' },
      },
      {
        season: { id: 'Musim Panas', en: 'Summer' },
        months: { id: 'Des - Feb', en: 'Dec - Feb' },
        weather: { id: '20 - 35 C di selatan; musim hujan dan ubur-ubur di Cairns utara', en: '20 - 35 C in the south; tropical wet & stinger season in Cairns' },
        verdict: { id: 'Bagus untuk pantai selatan dan Tasmania; kurang pas untuk Cairns', en: 'Great for southern beaches and Tasmania; skip Cairns wet months' },
      },
      {
        season: { id: 'Musim Gugur', en: 'Autumn' },
        months: { id: 'Mar - Mei', en: 'Mar - May' },
        weather: { id: '12 - 23 C, angin tenang', en: '12 - 23 C, calm winds' },
        verdict: { id: 'Musim terbaik di lembah anggur Barossa & Yarra Valley', en: 'Harvest season in Barossa and Yarra Valley' },
      },
      {
        season: { id: 'Musim Dingin', en: 'Winter' },
        months: { id: 'Jun - Agu', en: 'Jun - Aug' },
        weather: { id: '6 - 16 C di Melbourne/Sydney; 20 - 26 C kering di Cairns & Uluru', en: '6 - 16 C in Melbourne/Sydney; dry 20 - 26 C in Cairns & Uluru' },
        verdict: { id: 'Bulan terbaik menyelam di Great Barrier Reef dan jalan ke Uluru', en: 'Best dry weather for Great Barrier Reef and Outback Uluru' },
      },
    ],
    practicalTips: {
      visa: {
        id: 'WNI membutuhkan Visitor Visa Australia (subclass 600) yang diajukan online melalui ImmiAccount dengan rekam biometrik di VFS. Ajukan minimal 4-6 minggu sebelumnya, dan ingat aturan ketat bea cukai Australia soal makanan/biji-bijian yang wajib dideklarasikan.',
        en: 'Indonesian citizens need an Australian Visitor Visa (subclass 600) lodged online with biometrics at VFS. Apply 4-6 weeks early, and declare all packed snacks/wooden goods at biosecurity.',
      },
      weather: {
        id: 'Melbourne terkenal dengan empat musim dalam satu hari; selalu bawa jaket ringan meski pagi terlihat cerah. Di Cairns Juni-Oktober kering dan paling jernih untuk snorkeling.',
        en: 'Melbourne weather changes hourly; keep a light jacket handy. Cairns is clearest and driest from June to October.',
      },
      transport: {
        id: 'Jarak antar kota di Australia sangat jauh (Sydney ke Melbourne 9 jam nyetir, lebih efisien terbang 1,5 jam). Di dalam Sydney dan Melbourne cukup pakai kartu kredit contactless di Opal/tram; untuk pesisir seperti Great Ocean Road, sewa mobil jauh lebih fleksibel.',
        en: 'Interstate distances are vast (fly 1.5 hrs between Sydney and Melbourne rather than driving 9 hrs). Tap a contactless card for Sydney ferries/trains, and rent a car specifically for the Great Ocean Road or Margaret River.',
      },
      foodAndHalal: {
        id: 'Restoran halal bersertifikat serta daging sapi/domba halal sangat mudah dijumpai di Sydney (Lakemba, CBD), Melbourne, dan Perth. Di kawasan pesisir seperti Great Ocean Road, pilihan ikan segar, kopi, dan makanan vegetarian juga sangat baik.',
        en: 'Certified halal restaurants and halal-cut meats are widely available across Sydney, Melbourne, and Perth. Regional coastal towns offer crisp fresh seafood and great bakeries.',
      },
      moneyAndTipping: {
        id: 'Hampir semua tempat menerima kartu debit/kredit contactless; ada beberapa toko yang menerapkan biaya kartu kecil (1-1,5%) serta tambahan harga (surcharge 10-15%) di hari libur nasional. Tipping tidak wajib. Klaim refund GST (TRS) bisa dilakukan di bandara untuk belanja di atas AUD 300 dalam satu nota toko.',
        en: 'Contactless card payments work everywhere; note occasional 10-15% public holiday surcharges at cafes. Tipping is optional. Tourist Refund Scheme (TRS) rebates 10% GST at the airport on receipts of AUD 300+ per store.',
      },
      bookingAndMistake: {
        id: 'Kesalahan umum: membawa makanan olahan/buah/bumbu dari Indonesia tanpa mengisi formulir deklarasi kedatangan (denda biosecurity Australia sangat besar) serta meremehkan jauhnya jarak antar negara bagian.',
        en: 'Most common mistake: failing to declare packaged snacks/spices at airport biosecurity (steep instant fines), or trying to drive between Sydney, Melbourne, and Cairns without domestic flights.',
      },
      drivingOrSeasonNote: {
        id: 'Aturan menyetir: setir kanan (jalur kiri) seperti Indonesia. Untuk sewa mobil dan campervan, wajib membawa SIM A asli yang masih berlaku minimal 1 tahun ditambah IDP atau terjemahan NAATI resmi, usia minimal pengemudi 21 tahun.',
        en: 'Driving rules: left-hand traffic. Car and campervan rentals require a valid full license held for 1+ year plus an IDP or NAATI-certified translation; minimum age 21.',
      },
    },
    heroImage: IMAGES.australia,
    heroAlt: {
      id: 'Tebing batu kapur Great Ocean Road dan jalan pesisir Australia saat matahari sore',
      en: 'Limestone sea stacks and coastal highway along Australia’s Great Ocean Road at golden hour',
    },
  },
  {
    id: 'usa',
    slug: 'usa',
    name: { id: 'Amerika Serikat', en: 'United States' },
    tagline: {
      id: 'Dari panggung Broadway dan museum New York sampai jalan raya terbuka melintasi taman nasional barat.',
      en: 'From Broadway theaters and New York neighborhoods to open desert highways linking western national parks.',
    },
    intro: {
      id: 'Amerika Serikat sangat luas; perbedaan karakter antara Pantai Timur dan Pantai Barat terasa seperti dua negara yang berbeda. Kami menyusun rute per wilayah agar waktu Anda tidak habis di bandara domestik.',
      en: 'The US is continent-sized, and East Coast cities feel worlds apart from West Coast highways. We plan region by region so you don’t lose half your trip at domestic terminals.',
    },
    quickFacts: {
      flightTime: { id: '19 - 22 jam (1 transit via Asia/Timur Tengah)', en: '19 - 22h (1 stop)' },
      timeDiff: { id: '-12 jam (New York) / -15 jam WIB (LA/SF)', en: '-12h (NYC) / -15h WIB (West Coast)' },
      currency: { id: 'USD (Dolar Amerika Serikat)', en: 'USD (US Dollar)' },
      plugType: { id: 'Tipe A / B (voltase 110V; charger HP aman)', en: 'Type A / B (110V)' },
      language: { id: 'Inggris', en: 'English' },
      idealDuration: { id: '9 - 14 hari per pantai (Timur atau Barat)', en: '9 - 14 days per coast' },
      bestMonthsSummary: { id: 'Apr - Jun & Sep - Okt', en: 'Apr - Jun & Sep - Oct' },
    },
    mapBounds: { minLon: -125.5, maxLon: -67.0, minLat: 24.5, maxLat: 49.2 },
    featuredSpots: [
      {
        id: 'nyc',
        name: { id: 'New York City', en: 'New York City' },
        areaLabel: { id: 'Pantai Timur', en: 'East Coast' },
        lonLat: [-74.006, 40.7128],
        recommendedNights: { id: '4 - 5 malam', en: '4 - 5 nights' },
        bestFor: { id: 'Broadway, museum kelas dunia & kawasan jalan kaki', en: 'Broadway, world-class museums & neighborhood food' },
        summary: {
          id: 'Pagi jalan santai di Central Park atau High Line, siang mengunjungi MET atau MoMA, lalu menutup malam dengan musikal Broadway di Midtown.',
          en: 'Morning walks through Central Park and the High Line, afternoon museums, and iconic Broadway theater evenings without needing a car.',
        },
        accessNote: {
          id: 'Bandara JFK dan Newark (EWR); transportasi dalam kota terbaik pakai Subway & jalan kaki.',
          en: 'Arrive via JFK or EWR; explore Manhattan strictly via subway and walking.',
        },
      },
      {
        id: 'san-francisco',
        name: { id: 'San Francisco', en: 'San Francisco' },
        areaLabel: { id: 'California Utara', en: 'Northern California' },
        lonLat: [-122.4194, 37.7749],
        recommendedNights: { id: '2 - 3 malam', en: '2 - 3 nights' },
        bestFor: { id: 'Golden Gate, cable car & awal rute Highway 1', en: 'Golden Gate, bay neighborhoods & Highway 1 start' },
        summary: {
          id: 'Kota berbukit berangin sejuk sepanjang tahun; cocok untuk memulai road trip ke selatan lewat Big Sur atau ke timur menuju Yosemite.',
          en: 'Breezy bay city ideal as the starting line for Big Sur coastal drives south or Yosemite mountain loops east.',
        },
        accessNote: {
          id: 'Bandara SFO 30 menit ke kota; bawa jaket tahan angin meski bulan Juli.',
          en: 'SFO airport sits 30 min from downtown; pack a windbreaker even in July.',
        },
      },
      {
        id: 'yosemite',
        name: { id: 'Yosemite National Park', en: 'Yosemite National Park' },
        areaLabel: { id: 'Pegunungan Sierra Nevada', en: 'Sierra Nevada' },
        lonLat: [-119.5383, 37.8651],
        recommendedNights: { id: '2 malam', en: '2 nights' },
        bestFor: { id: 'Tebing granit raksasa, air terjun & pohon sequoia', en: 'Granite cliffs, valley meadows & giant sequoias' },
        summary: {
          id: 'Lembah pegunungan yang datar dan mudah dinikmati dari balik jendela mobil maupun jalan kaki ringan di antara air terjun dan pohon purba.',
          en: 'Flat granite valley floor framed by towering cliffs and giant sequoia groves, far better with two unhurried nights.',
        },
        accessNote: {
          id: '4 jam nyetir dari San Francisco; masuk musim puncak wajib reservasi izin masuk kendaraan.',
          en: '4h drive from San Francisco; summer entry reservations required in advance.',
        },
      },
      {
        id: 'los-angeles',
        name: { id: 'Los Angeles & Anaheim', en: 'Los Angeles & Anaheim' },
        areaLabel: { id: 'California Selatan', en: 'Southern California' },
        lonLat: [-118.2437, 34.0522],
        recommendedNights: { id: '3 - 4 malam', en: '3 - 4 nights' },
        bestFor: { id: 'Pantai Santa Monica, studio film & Disneyland', en: 'Coastal piers, movie studios & Disneyland Resort' },
        summary: {
          id: 'Pisahkan basis menginap kalau ingin fokus di taman tema Anaheim dan kawasan pantai/Beverly Hills supaya waktu Anda tidak habis di macet jalan tol.',
          en: 'Split bases thoughtfully between coastal/Westside LA and Anaheim if Disneyland is on the list, avoiding crosstown freeway gridlock.',
        },
        accessNote: {
          id: 'Bandara LAX terhubung langsung atau 1 transit dari Asia; wajib sewa mobil atau driver.',
          en: 'LAX hub connects globally; a rental car or private driver is essential.',
        },
      },
      {
        id: 'vegas-canyon',
        name: { id: 'Las Vegas & Grand Canyon', en: 'Las Vegas & Grand Canyon' },
        areaLabel: { id: 'Southwest Canyons', en: 'Southwest Canyons' },
        lonLat: [-115.1398, 36.1699],
        recommendedNights: { id: '3 - 4 malam', en: '3 - 4 nights' },
        bestFor: { id: 'Lingkaran Taman Nasional Zion, Bryce & Grand Canyon', en: 'Gateway to Grand Canyon, Zion, Bryce & Antelope Canyon' },
        summary: {
          id: 'Las Vegas menjadi pintu masuk paling efisien untuk mengitari ngarai merah Barat Daya, pertunjukan Cirque du Soleil, atau awal/akhir rute Route 66.',
          en: 'The smartest hub for red-rock road loops linking Grand Canyon South Rim, Antelope Canyon, Bryce, and Zion.',
        },
        accessNote: {
          id: '4,5 jam nyetir dari LA atau 1 jam terbang; tersedia juga tur helikopter/pesawat kecil ke ngarai.',
          en: '4.5h drive from LA or 1h short flight; gateway for scenic Grand Canyon loops.',
        },
      },
      {
        id: 'orlando',
        name: { id: 'Orlando', en: 'Orlando' },
        areaLabel: { id: 'Florida', en: 'Florida' },
        lonLat: [-81.3792, 28.5383],
        recommendedNights: { id: '4 - 5 malam', en: '4 - 5 nights' },
        bestFor: { id: 'Walt Disney World & Universal Orlando keluarga', en: 'Multi-park Walt Disney World & Universal family holidays' },
        summary: {
          id: 'Destinasi taman tema terbesar di dunia; paling nyaman dijalani dengan ritme 1 taman per hari plus 1 hari jeda berenang dan belanja outlet.',
          en: 'World theme park capital best enjoyed at one park per day with built-in pool and outlet rest days.',
        },
        accessNote: {
          id: 'Bandara MCO terhubung mudah dari New York (2 jam 45 mnt) atau hub AS lainnya.',
          en: '2h 45m domestic flight south from New York into Orlando (MCO).',
        },
      },
    ],
    whyGo: [
      {
        title: { id: 'Taman nasional kelas dunia di Pantai Barat', en: 'Monumental national parks out West' },
        detail: {
          id: 'Grand Canyon, Zion, Bryce Canyon, Monument Valley, dan Yosemite terhubung dalam satu lingkaran road trip yang logis dari Las Vegas atau San Francisco.',
          en: 'Zion, Bryce Canyon, Monument Valley, Grand Canyon, and Yosemite connect naturally into a loop from Las Vegas or San Francisco.',
        },
      },
      {
        title: { id: 'Kota ikonik untuk budaya, pertunjukan, dan keluarga', en: 'Iconic city culture and family parks' },
        detail: {
          id: 'Pertunjukan Broadway di New York, studio film di Los Angeles, hingga taman tema Orlando atau Anaheim.',
          en: 'Broadway evenings in Manhattan, neighborhood diners, or multi-day theme park bases in Orlando and Anaheim.',
        },
      },
      {
        title: { id: 'Rute motor dan road trip legendaris', en: 'Classic American road and motorcycle routes' },
        detail: {
          id: 'Pacific Coast Highway dari San Francisco ke Los Angeles serta penggal bersejarah Route 66 dengan Harley-Davidson sewaan.',
          en: 'Highway 1 along Big Sur and historic stretches of Route 66 on rented touring Harleys.',
        },
      },
    ],
    monthlyCalendar: [
      { monthIndex: 0, rating: 'caution', note: { id: 'Sangat dingin bersalju di NYC & jalur pegunungan barat; nyaman di Hawaii/Florida', en: 'Freezing in NYC & closed high mountain passes; mild in Florida/SoCal' } },
      { monthIndex: 1, rating: 'caution', note: { id: 'Dingin di Timur, harga hotel NYC lebih rendah, pas untuk Orlando', en: 'Quiet low-rate month in NYC winter; pleasant Orlando parks' } },
      { monthIndex: 2, rating: 'good', note: { id: 'Transisi semi, tapi waspada keramaian Spring Break di taman tema', en: 'Early spring warmth, watch US college Spring Break crowds' } },
      { monthIndex: 3, rating: 'ideal', note: { id: 'Cuaca segar di gurun Barat Daya, NYC, dan mekarnya sakura Washington DC', en: 'Mild canyon temperatures & spring blooms in East Coast cities' } },
      { monthIndex: 4, rating: 'ideal', note: { id: 'Salah satu bulan terbaik untuk road trip California, ngarai & New York', en: 'Prime month for both coastal drives, desert parks & New York' } },
      { monthIndex: 5, rating: 'ideal', note: { id: 'Yosemite air terjun penuh & jalur pegunungan Tioga mulai dibuka', en: 'Roaring Yosemite waterfalls and high mountain passes opening' } },
      { monthIndex: 6, rating: 'caution', note: { id: 'Sangat panas di Vegas/Grand Canyon (40 C+) & antrean puncak taman tema', en: 'Extreme desert heat (40 C+) and heavy theme park queues' } },
      { monthIndex: 7, rating: 'caution', note: { id: 'Gurun tetap menyengat & Florida lembap; paling enak di San Francisco/Alaska', en: 'Peak desert heat and Florida humidity; cool in San Francisco' } },
      { monthIndex: 8, rating: 'ideal', note: { id: 'Panas mereda setelah Labor Day, langit bening di taman nasional barat', en: 'Crowds drop after Labor Day with crisp skies in western parks' } },
      { monthIndex: 9, rating: 'ideal', note: { id: 'Daun gugur Central Park & cuaca nyetir paling nyaman di Pantai Barat', en: 'Autumn color in Central Park & ideal West Coast driving weather' } },
      { monthIndex: 10, rating: 'good', note: { id: 'Suasana Thanksgiving & lampu liburan akhir Nov; hari lebih pendek', en: 'Festive late-Nov holiday lights in NYC; crisp autumn chill' } },
      { monthIndex: 11, rating: 'good', note: { id: 'Pohon Natal Rockefeller & belanja akhir tahun; pesan jauh hari', en: 'Classic holiday window displays in NYC; steep year-end hotel rates' } },
    ],
    seasons: [
      {
        season: { id: 'Musim Semi', en: 'Spring' },
        months: { id: 'Apr - Jun', en: 'Apr - Jun' },
        weather: { id: '14 - 25 C di kota dan gurun barat', en: '14 - 25 C across cities and desert canyons' },
        verdict: { id: 'Waktu paling nyaman untuk New York dan National Parks sebelum panas Juli', en: 'Best window for NYC walking and desert parks before summer heat' },
      },
      {
        season: { id: 'Musim Panas', en: 'Summer' },
        months: { id: 'Jul - Agu', en: 'Jul - Aug' },
        weather: { id: '25 - 42 C (Las Vegas dan gurun bisa sangat panas); Yosemite dan Tioga Pass terbuka penuh', en: '25 - 42 C (desert valleys get extreme); high mountain passes like Tioga open' },
        verdict: { id: 'Bagus untuk Pacific Coast dan pegunungan tinggi; siap-siap antrean panjang di taman tema', en: 'Good for coastal drives and high passes; expect heavy theme park queues' },
      },
      {
        season: { id: 'Musim Gugur', en: 'Autumn' },
        months: { id: 'Sep - Okt', en: 'Sep - Oct' },
        weather: { id: '12 - 23 C, udara kering dan warna gugur di Central Park', en: '12 - 23 C, crisp days and autumn leaves in Central Park' },
        verdict: { id: 'Musim favorit kami untuk road trip Pantai Barat dan New York', en: 'Our favorite season for both West Coast driving and NYC' },
      },
      {
        season: { id: 'Musim Dingin', en: 'Winter' },
        months: { id: 'Nov - Mar', en: 'Nov - Mar' },
        weather: { id: '-5 - 8 C di New York; 18 - 25 C sejuk di Hawaii dan California selatan', en: '-5 - 8 C in NYC; mild 18 - 25 C in Hawaii and Southern California' },
        verdict: { id: 'Pas untuk Hawaii atau Natal di NYC; jalan tinggi Yosemite banyak yang tutup salju', en: 'Great for Hawaii or NYC winter lights; high Yosemite passes close for snow' },
      },
    ],
    practicalTips: {
      visa: {
        id: 'Pengingat Visa & ESTA: WNI wajib memiliki Visa AS B1/B2 (melalui wawancara Kedutaan/Konsulat AS; antrean janji temu sering 1-3 bulan lebih awal). Pemegang paspor negara peserta Visa Waiver Program wajib mengurus ESTA online minimal 72 jam sebelum terbang.',
        en: 'Visa & ESTA reminder: Indonesian passport holders require a US B1/B2 Visitor Visa (in-person embassy interview; book 2-3 months early). Travelers holding Visa Waiver passports must obtain an approved ESTA online at least 72 hours before departure.',
      },
      weather: {
        id: 'Suhu gurun seperti Grand Canyon dan Bryce Canyon bisa turun drastis di malam hari meski siangnya terik. Bawa jaket tipis berlapis, pelembap kulit untuk udara kering gurun, dan botol minum isi ulang.',
        en: 'High desert parks like Bryce and Grand Canyon drop sharply after sunset even in summer. Pack warm evening layers and refillable water bottles.',
      },
      transport: {
        id: 'Di New York tidak perlu menyewa mobil karena subway jauh lebih cepat dan parkir bisa mencapai USD 60+/hari. Sebaliknya di Pantai Barat dan National Parks, mobil sewaan adalah keharusan.',
        en: 'Skip car rentals in Manhattan where subways beat traffic and parking exceeds USD 60/day. Out West, a rental car is essential.',
      },
      foodAndHalal: {
        id: 'Di New York, LA, dan San Francisco pilihan makanan halal (halal food cart, Timur Tengah, Indo/Melayu, hingga burger halal) sangat melimpah. Saat melintasi rute taman nasional terpencil, siapkan bekal buah, kacang, atau makan siang di kotak pendingin mobil.',
        en: 'Halal carts and halal-certified restaurants are abundant across NYC, LA, and San Francisco. On remote national park highways, packing snacks and cooler lunches saves time.',
      },
      moneyAndTipping: {
        id: 'Wajib diingat: harga yang tertulis di menu restoran dan rak toko di AS belum termasuk pajak daerah (sales tax 6-10%) DAN budaya tip di restoran duduk umumnya 18% - 20% (serta tip untuk sopir tur/porter). Hampir semua tempat mengutamakan kartu kredit.',
        en: 'Crucial budget detail: US shelf prices and menus exclude sales tax (6-10%) AND expected sit-down restaurant tipping of 18% - 20%. Credit cards are accepted practically everywhere.',
      },
      bookingAndMistake: {
        id: 'Kesalahan paling sering: menggabungkan Pantai Timur (NYC) dan Pantai Barat (LA/SF/Vegas) hanya dalam 9 hari (penerbangan saja memakan 6 jam belum termasuk selisih waktu 3 jam), atau baru mengurus antrean wawancara visa AS satu bulan sebelum berangkat.',
        en: 'Biggest mistake: cramming East and West Coasts into a 9-day itinerary (a 6h flight plus 3h time shift eats an entire day), or waiting too late for US visa interview slots.',
      },
      drivingOrSeasonNote: {
        id: 'Aturan berkendara AS: setir kiri (jalur kanan). Sewa mobil dan Harley-Davidson di Route 66 atau Highway 1 memerlukan paspor, SIM asli aktif (SIM C untuk motor besar) plus IDP, kartu kredit atas nama pengemudi utama untuk deposit, dan usia minimal umumnya 21 tahun (25 tahun bebas biaya pengemudi muda).',
        en: 'US driving note: right-hand traffic (left-hand drive). Car and Route 66 Harley rentals require your passport, valid home license (motorcycle endorsement for Harleys), IDP, a credit card in the main driver’s name, and minimum age 21 (25+ avoids young-driver fees).',
      },
    },
    heroImage: IMAGES.usa,
    heroAlt: {
      id: 'Jalan raya gurun terbuka mengarah ke tebing batu merah Monument Valley Amerika Serikat saat senja',
      en: 'Open desert road winding toward red sandstone mesas in the American Southwest at sunset',
    },
  },
];

export function getDestinationBySlug(slug: string): DestinationInfo | undefined {
  return DESTINATIONS.find((d) => d.slug === slug || d.id === slug);
}
