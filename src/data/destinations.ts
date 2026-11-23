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
      en: 'New Zealand works best at a steady pace. Mountain roads wind constantly, so 200 km on a map often takes 3.5 hours once you add photo stops and sheep crossings.',
    },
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
        id: 'Cuaca cepat berubah, terutama di Milford Sound yang rata-rata hujan lebih dari 180 hari setahun. Bawa jaket tahan air dan lapisan fleece.',
        en: 'Weather turns quickly, especially in Milford Sound which gets rain over 180 days a year. Pack a waterproof shell and warm mid-layers.',
      },
      transport: {
        id: 'Antar pulau ditempuh pesawat domestik (Auckland - Christchurch/Queenstown sekitar 1,5 jam) atau kapal feri Interislander antara Wellington dan Picton.',
        en: 'Cross between islands via domestic flights (1.5 hrs Auckland to Christchurch/Queenstown) or the 3.5 hr Interislander ferry from Wellington to Picton.',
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
        id: 'Juni adalah musim hujan (tsuyu) sebelum panas puncak Juli-Agustus. Januari-Februari di Tokyo jarang turun salju tapi berangin dingin.',
        en: 'June brings rainy tsuyu weeks before peak July-August heat. Tokyo winters are dry and chilly; Hokkaido and Nagano get heavy snow.',
      },
      transport: {
        id: 'Gunakan kartu IC (Suica/Pasmo digital di Apple Wallet atau Welcome Suica fisik) untuk kereta dalam kota. Tiket Shinkansen antar kota kami siapkan terpisah karena JR Pass kini sering lebih mahal daripada tiket satuan.',
        en: 'Use digital Suica/Pasmo on your phone or a physical Welcome Suica for subways. We price point-to-point Shinkansen tickets against JR Passes honestly since nationwide pass rates increased.',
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
        id: 'WNI wajib mengajukan Visa Korea Selatan melalui KVAC Jakarta (pemrosesan umumnya 7-14 hari kerja). Pastikan rekening koran dan surat keterangan kerja rapi.',
        en: 'Indonesian citizens require a South Korean tourist visa via KVAC (typically 7-14 working days). Prepare clean bank statements and employment letters.',
      },
      weather: {
        id: 'Musim dingin Seoul terasa lebih menusuk karena angin kering; bawa heat pack tempel dan pelembap bibir.',
        en: 'Seoul winter wind feels colder than the thermometer reads; pack heat packs and moisturizer.',
      },
      transport: {
        id: 'Google Maps kurang akurat di Korea Selatan. Pakai Naver Map atau KakaoMap, dan siapkan kartu T-money untuk subway serta bus kota.',
        en: 'Google Maps walking directions do not work reliably in Korea. Use Naver Map or KakaoMap, plus a T-money card for transit.',
      },
      drivingOrSeasonNote: {
        id: 'Di Pulau Jeju, rute paling praktis adalah menyewa mobil dengan sopir lokal berbahasa Inggris atau sewa mobil sendiri (wajib punya IDP konvensi 1949). Untuk trip ski, resor terbaik buka pertengahan Desember sampai akhir Februari.',
        en: 'In Jeju, hiring a private driver-guide is much easier than self-driving, which requires a valid 1949-convention IDP. Ski slopes operate mid-December through late February.',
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
        id: 'WNI memerlukan Visa Schengen (pengajuan melalui kedutaan negara dengan masa tinggal terlama atau pintu masuk pertama, maksimal 6 bulan dan minimal 15 hari sebelum berangkat). Siapkan jadwal janji temu biometrik lebih awal saat musim liburan.',
        en: 'Indonesian travelers need a Schengen Visa (apply via the embassy of your main stay country). Book VFS/TLS biometric appointments early before peak holidays.',
      },
      weather: {
        id: 'Banyak hotel bersejarah di pusat kota Italia dan Prancis memiliki kamar yang lebih kecil dan AC standar Eropa; kami selalu pilihkan hotel dengan lift dan AC yang memadai bila berangkat musim panas.',
        en: 'Historic city hotels in Italy and France often have compact rooms; we prioritize properties with proper elevators and air conditioning for summer.',
      },
      transport: {
        id: 'Antar kota utama paling nyaman dengan kereta cepat (TGV, Eurostar, Frecciarossa, SBB) daripada penerbangan pendek yang memakan waktu check-in di bandara luar kota.',
        en: 'High-speed rail (Eurostar, TGV, Frecciarossa, SBB) beats short-haul flights once you count airport transfer and security queues.',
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
        id: 'WNI membutuhkan Visitor Visa Australia (subclass 600) yang diajukan online melalui ImmiAccount dengan rekam biometrik di VFS. Ajukan minimal 4-6 minggu sebelumnya.',
        en: 'Indonesian citizens need an Australian Visitor Visa (subclass 600) lodged online with biometrics at VFS. Apply 4-6 weeks before travel.',
      },
      weather: {
        id: 'Melbourne terkenal dengan empat musim dalam satu hari; selalu bawa jaket ringan meski pagi terlihat cerah. Di Cairns Juni-Oktober kering dan paling jernih untuk snorkeling.',
        en: 'Melbourne weather changes hourly; keep a light jacket handy. Cairns is clearest and driest from June to October.',
      },
      transport: {
        id: 'Jarak antar kota di Australia sangat jauh (Sydney ke Melbourne 9 jam nyetir, lebih efisien terbang 1,5 jam). Untuk pesisir lokal seperti Great Ocean Road, sewa mobil jauh lebih fleksibel.',
        en: 'Interstate distances are vast (fly 1.5 hrs between Sydney and Melbourne rather than driving 9 hrs). Rent a car specifically for regional stretches like the Great Ocean Road.',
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
        id: 'Suhu gurun seperti Grand Canyon dan Bryce Canyon bisa turun drastis di malam hari meski siangnya terik. Bawa jaket tipis berlapis.',
        en: 'High desert parks like Bryce and Grand Canyon drop sharply after sunset even in summer. Pack warm evening layers.',
      },
      transport: {
        id: 'Di New York tidak perlu menyewa mobil karena subway jauh lebih cepat dan parkir sangat mahal. Sebaliknya di Pantai Barat dan National Parks, mobil sewaan adalah keharusan.',
        en: 'Skip car rentals in Manhattan where subways beat traffic and parking costs a fortune. Out West, a rental car is essential.',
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
