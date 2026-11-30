import type { Subject } from '../types';

export const geografiSubject: Subject = {
  id: 'geografi-11',
  code: 'GEO-11',
  name: 'Geografi (Peminatan IPS)',
  shortName: 'Geografi',
  category: 'Peminatan IPS',
  audioLang: 'id-ID',
  texture: 'mc-tex-moss',
  accentHex: '#466925',
  bookRef: 'Budi Handoyo — Geografi untuk SMA Kelas XI (Kemendikbudristek)',
  description:
    'Mempelajari Posisi Strategis Indonesia (letak astronomis, geografis, geologis, dan Poros Maritim Dunia), Klasifikasi & Pengelolaan Sumber Daya Alam Berkelanjutan (UU Kehutanan, Pertambangan, Kelautan), serta Keragaman Hayati di Indonesia dan Dunia (Garis Wallace & Weber, Bioma Dunia, dan Konservasi).',
  chapters: [
    {
      id: 'geo-bab-1',
      number: 1,
      title: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      illustrationId: 'geo-posisi-maritim',
      summary:
        'Letak astronomis, geografis, dan geologis menjadikan Indonesia beriklim tropis, berada di persimpangan jalur pelayaran dunia (ALKI I, II, III), kaya sumber daya mineral-vulkanik, sekaligus menuntut tata kelola Poros Maritim Dunia.',
      numberedPoints: [
        {
          heading: 'Letak Astronomis (6° LU – 11° LS dan 95° BT – 141° BT)',
          detail:
            'Letak lintang 6° LU–11° LS menempatkan Indonesia beriklim tropis dengan penyinaran matahari sepanjang tahun dan curah hujan tinggi. Letak bujur 95° BT–141° BT membentang 46 derajat bujur sehingga Indonesia terbagi menjadi 3 zona waktu: WIB (105° BT), WITA (120° BT), dan WIT (135° BT).',
        },
        {
          heading: 'Letak Geografis & Jalur Perdagangan Dunia (ALKI)',
          detail:
            'Indonesia diapit Benua Asia dan Australia serta Samudra Hindia dan Pasifik. Posisi silang ini menjadikan perairan Indonesia dilalui tiga Alur Laut Kepulauan Indonesia (ALKI I Selat Sunda–Karimata, ALKI II Selat Lombok–Makassar, ALKI III Laut Banda–Maluku).',
        },
        {
          heading: 'Letak Geologis & Pertemuan Tiga Lempeng Tektonik',
          detail:
            'Indonesia berada pada pertemuan Lempeng Indo-Australia, Lempeng Eurasia, dan Lempeng Pasifik, serta dilalui Sirkum Pasifik dan Sirkum Mediterania. Dampaknya adalah tingginya kesuburan tanah vulkanik dan cadangan mineral, namun diiringi risiko gempa bumi, tsunami, dan erupsi gunung api.',
        },
        {
          heading: 'Batas Wilayah Laut (UNCLOS 1982)',
          detail:
            'Batas laut Indonesia meliputi Laut Teritorial (12 mil laut dari garis pangkal kepulauan), Zona Tambahan (24 mil laut), dan Zona Ekonomi Eksklusif / ZEE (200 mil laut, hak berdaulat pemanfaatan SDA hayati dan nonhayati).',
        },
        {
          heading: 'Lima Pilar Poros Maritim Dunia',
          detail:
            'Meliputi: (1) Pembangunan budaya maritim, (2) Pengelolaan dan penjagaan sumber daya laut, (3) Pengembangan infrastruktur & konektivitas maritim (tol laut), (4) Diplomasi maritim, dan (5) Pertahanan maritim untuk kedaulatan perairan Nusantara.',
        },
      ],
      visualTables: [
        {
          title: 'Pengaruh Tiga Dimensi Letak Indonesia Terhadap Kehidupan Nasional',
          headers: ['Jenis Letak', 'Koordinat / Posisi', 'Dampak Positif', 'Tantangan / Mitigasi'],
          rows: [
            ['Astronomis', '6° LU – 11° LS; 95° BT – 141° BT', 'Iklim tropis, fotosintesis tinggi, 3 zona waktu', 'Intensitas hujan ekstrem & siklon tropis lokal'],
            ['Geografis', 'Antara 2 Benua & 2 Samudra', 'Pusat perdagangan maritim (ALKI I, II, III)', 'Kerawanan pencurian ikan (illegal fishing) & penyelundupan'],
            ['Geologis', 'Pertemuan Lempeng Indo-Australia, Eurasia, Pasifik', 'Tanah vulkanik subur, energi panas bumi & tambang', 'Mitigasi gempa, tsunami, dan letusan gunung api'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menghitung Perbedaan Zona Waktu Indonesia',
          caseText:
            'Sebuah kapal barang berangkat dari Pelabuhan Tanjung Priok (WIB) pukul 08.00 WIB dan melakukan panggilan radio dengan kantor di Jayapura (WIT).',
          sasKey:
            'Selisih WIB (GMT+7) ke WIT (GMT+9) adalah +2 jam, sehingga waktu di Jayapura menunjukkan pukul 10.00 WIT.',
        },
        {
          title: 'Hak Indonesia di Zona Ekonomi Eksklusif (200 Mil)',
          caseText:
            'Kapal asing menangkap ikan tanpa izin pada jarak 150 mil laut dari garis pangkal kepulauan Natuna.',
          sasKey:
            'Masih berada di dalam ZEE Indonesia (200 mil laut), sehingga Indonesia memiliki hak berdaulat menindak pelanggaran sumber daya perikanan tersebut.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Astronomis = 6°LU–11°LS (tropis) & 95°–141°BT (WIB/WITA/WIT). Geologis = 3 Lempeng (Eurasia, Indo-Australia, Pasifik). ZEE = 200 mil laut.',
    },
    {
      id: 'geo-bab-2',
      number: 2,
      title: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      illustrationId: 'geo-sda-berkelanjutan',
      summary:
        'Sumber Daya Alam (SDA) diklasifikasikan berdasarkan pemulihan, sifat, dan kegunaan (termasuk Bahan Galian A, B, C), serta wajib dikelola dengan prinsip pembangunan berkelanjutan dan berwawasan lingkungan.',
      numberedPoints: [
        {
          heading: 'Klasifikasi SDA Berdasarkan Kelestarian & Sifat',
          detail:
            'SDA Terbarukan (Renewable) dapat pulih dalam waktu relatif cepat (hutan, air, angin, surya), sedangkan SDA Tak Terbarukan (Non-renewable) sangat lama pembentukannya (minyak bumi, batu bara, nikel, timah). Berdasarkan sifat: SDA Hayati (biotik) dan Nonhayati (abiotik).',
        },
        {
          heading: 'Potensi Kehutanan, Pertambangan, Kelautan, dan Pariwisata Indonesia',
          detail:
            'Hutan tropis Indonesia menjadi paru-paru dunia; sektor tambang meliputi batu bara (Kalimantan/Sumatra), nikel (Sulawesi/Maluku Utara), tembaga-emas (Papua), dan timah (Bangka Belitung); sektor kelautan mencakup perikanan tangkap, mangrove, dan terumbu karang.',
        },
        {
          heading: 'Analisis Mengenai Dampak Lingkungan (AMDAL)',
          detail:
            'Setiap usaha/proyek berdampak penting wajib menyusun AMDAL sebelum izin diterbitkan guna meminimalkan pencemaran air, tanah, dan udara serta melindungi hak ekologis masyarakat sekitar.',
        },
        {
          heading: 'Prinsip Pengelolaan SDA Berkelanjutan (Ekoefisiensi)',
          detail:
            'Pemanfaatan SDA masa kini tidak boleh mengorbankan kemampuan generasi mendatang melalui prinsip selektif, rehabilitasi/reklamasi pascatambang, daur ulang logam, serta transisi energi baru terbarukan (panas bumi/geotermal, surya, hidro).',
        },
      ],
      visualTables: [
        {
          title: 'Pemetaan Sebaran Potensi SDA Strategis di Indonesia',
          headers: ['Komoditas SDA', 'Sifat Pemulihan', 'Wilayah Persebaran Utama Indonesia'],
          rows: [
            ['Nikel & Bauksit', 'Tak Terbarukan', 'Sulawesi Tenggara, Maluku Utara, Halmahera, Bintan'],
            ['Batu Bara & Minyak Bumi', 'Tak Terbarukan', 'Kalimantan Timur, Sumatra Selatan, Riau, Blok Cepu'],
            ['Timah & Tembaga-Emas', 'Tak Terbarukan', 'Bangka Belitung (timah); Mimika Papua & Sumbawa (tembaga-emas)'],
            ['Energi Panas Bumi (Geotermal)', 'Terbarukan', 'Sepanjang jalur gunung api Sumatra, Jawa, Sulawesi Utara'],
          ],
        },
      ],
      examples: [
        {
          title: 'Reklamasi Lahan Pascatambang',
          caseText:
            'Perusahaan tambang batu bara di Kalimantan Timur menimbun kembali lubang galian, menebar lapisan tanah pucuk (topsoil), dan menanam vegetasi lokal.',
          sasKey:
            'Merupakan penerapan prinsip pengelolaan SDA berkelanjutan dan pemulihan fungsi ekosistem.',
        },
        {
          title: 'Keunggulan Geografis Indonesia untuk Energi Panas Bumi',
          caseText:
            'Indonesia memiliki sekitar 40% cadangan energi panas bumi dunia.',
          sasKey:
            'Disebabkan posisi geologis Indonesia di sepanjang Cincin Api Pasifik (Ring of Fire) dengan ratusan gunung api aktif.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Pengelolaan Berkelanjutan = Ekoefisiensi + AMDAL + Reklamasi + Transisi Energi Terbarukan (Geotermal, Surya, Air) tanpa merusak generasi mendatang.',
    },
    {
      id: 'geo-bab-3',
      number: 3,
      title: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      illustrationId: 'geo-wallace-weber',
      summary:
        'Persebaran flora dan fauna di Indonesia terbagi menjadi tiga wilayah zoogeografis oleh Garis Wallace dan Garis Weber, sementara di tingkat global terbentuk berbagai bioma daratan berdasarkan iklim, disertai upaya konservasi in-situ dan ex-situ.',
      numberedPoints: [
        {
          heading: 'Garis Wallace dan Garis Weber dalam Persebaran Fauna Indonesia',
          detail:
            'Garis Wallace memisahkan Fauna Asiatis (Indonesia Barat: Sumatra, Jawa, Kalimantan, Bali) dari Fauna Peralihan (Sulawesi, Nusa Tenggara, Maluku Barat). Garis Weber memisahkan Fauna Peralihan dari Fauna Australis (Papua dan Kepulauan Aru).',
        },
        {
          heading: 'Karakteristik Fauna Asiatis, Peralihan, dan Australis',
          detail:
            'Asiatis: mamalia besar dan primata (gajah sumatra, harimau sumatra, badak bercula satu, orangutan). Peralihan (endemik khas Nusantara): komodo, anoa, babirusa, burung maleo. Australis: mamalia berkantung dan burung berbulu cerah (kanguru pohon, cenderawasih, kasuari, kuskus).',
        },
        {
          heading: 'Persebaran Flora Indonesia (Barat, Tengah, Timur)',
          detail:
            'Flora Paparan Sunda (Barat): hutan hujan tropis lebat, meranti, rotan, Rafflesia arnoldii. Flora Peralihan (Tengah): sabana/stepa Nusa Tenggara, kayu cendana, lontar. Flora Paparan Sahul (Timur): kayu putih (eukaliptus), sagu, matoa, nipah.',
        },
        {
          heading: 'Bioma Utama di Dunia',
          detail:
            'Berdasarkan curah hujan dan suhu lintang: Hutan Hujan Tropis (ekuator, kanopi lebat), Sabana (padang rumput + pohon tersebar), Gurun (kering, kaktus), Hutan Gugur/Temperata (4 musim), Taiga/Konifer (hutan pinus sub-arktik), dan Tundra (tanpa pohon di wilayah kutub, lumut kerak).',
        },
        {
          heading: 'Konservasi In-Situ vs Ex-Situ',
          detail:
            'Konservasi In-Situ menjaga spesies di habitat aslinya (Taman Nasional Ujung Kulon, TN Komodo, Cagar Alam, Suaka Margasatwa). Konservasi Ex-Situ melestarikan spesies di luar habitat aslinya (Kebun Raya Bogor, Taman Safari, kebun binatang, bank benih).',
        },
      ],
      visualTables: [
        {
          title: 'Pembagian Wilayah Persebaran Fauna & Flora Indonesia',
          headers: ['Zona', 'Batas Geografis', 'Ciri Fauna Khas', 'Ciri Flora Khas'],
          rows: [
            ['Barat (Asiatis / Sunda)', 'Barat Garis Wallace', 'Mamalia besar: harimau, gajah, badak, orangutan', 'Hutan hujan tropis, meranti, Rafflesia'],
            ['Tengah (Peralihan / Wallacea)', 'Antara Garis Wallace & Weber', 'Satwa endemik: komodo, anoa, babirusa, maleo', 'Sabana, cendana, lontar, eboni'],
            ['Timur (Australis / Sahul)', 'Timur Garis Weber', 'Hewan berkantung & burung indah: kuskus, cenderawasih, kasuari', 'Matoa, sagu, eukaliptus (kayu putih)'],
          ],
        },
      ],
      examples: [
        {
          title: 'Mengklasifikasikan Taman Nasional Komodo & Kebun Raya Bogor',
          caseText:
            'Komodo dilindungi di Pulau Komodo NTT, sedangkan berbagai anggrek langka Kalimantan dibudidayakan di Kebun Raya Bogor.',
          sasKey:
            'TN Komodo adalah konservasi In-Situ (habitat asli); Kebun Raya Bogor adalah konservasi Ex-Situ (di luar habitat asli).',
        },
        {
          title: 'Membedakan Bioma Taiga dan Tundra',
          caseText:
            'Wilayah Rusia utara dan Kanada memiliki hutan pinus berdaun jarum yang lebat, sedangkan lingkar kutub utara hanya ditumbuhi lumut saat musim panas singkat.',
          sasKey:
            'Hutan berdaun jarum (konifer) adalah bioma Taiga; padang lumut beku tanpa pohon adalah bioma Tundra.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Wallace = pisahkan Barat & Tengah; Weber = pisahkan Tengah & Timur. In-Situ = di habitat asli (Taman Nasional); Ex-Situ = luar habitat (Kebun Raya).',
    },
  ],
  quickReviewPoints: [
    'Letak astronomis Indonesia 6° LU–11° LS (beriklim tropis) dan 95° BT–141° BT (terbagi menjadi WIB, WITA, WIT).',
    'Indonesia dilalui pertemuan tiga lempeng tektonik: Eurasia, Indo-Australia, dan Pasifik.',
    'Batas Zona Ekonomi Eksklusif (ZEE) Indonesia adalah 200 mil laut diukur dari garis pangkal kepulauan.',
    'Garis Wallace membatasi fauna Asiatis dengan Peralihan; Garis Weber membatasi fauna Peralihan dengan Australis.',
    'Fauna khas Zona Peralihan (Wallacea) antara lain komodo, anoa, babirusa, tarsius, dan burung maleo.',
    'Konservasi In-Situ dilakukan di habitat asli (Taman Nasional), sedangkan Ex-Situ di luar habitat asli (Kebun Raya/Penangkaran).',
  ],
  coreRules: [
    { title: 'Zona Waktu RI', formula: 'WIB (105° BT, +7) | WITA (120° BT, +8) | WIT (135° BT, +9)' },
    { title: 'Batas Laut UNCLOS', formula: 'Teritorial = 12 mil | Tambahan = 24 mil | ZEE = 200 mil' },
    { title: 'Zona Zoogeografi RI', formula: 'Asiatis | Wallace | Peralihan | Weber | Australis' },
    { title: 'Konservasi Hayati', formula: 'In-Situ (habitat asli) vs Ex-Situ (luar habitat asli)' },
  ],
  sasTips: [
    'Ingat urutan garis dari barat ke timur secara alfabetis terbalik: WAllace dulu (barat), baru WEber (timur).',
    'Jika soal menyebut satwa endemik Sulawesi/NTT (anoa, babirusa, komodo, maleo), pastikan menjawab Zona Peralihan (Wallacea).',
    'Pada soal perbedaan jam WIB-WITA-WIT, ingat tiap pindah 1 zona ke timur bertambah +1 jam, ke barat berkurang -1 jam.',
    'Bedakan letak geografis (persimpangan 2 benua & 2 samudra -> perdagangan ALKI) dengan letak geologis (pertemuan 3 lempeng -> vulkanik & gempa).',
  ],
  officialSources: [
    {
      title: 'Geografi untuk SMA Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikbudristek (Budi Handoyo)',
      description: 'Buku siswa resmi Kurikulum Merdeka materi Posisi Strategis, Sumber Daya Alam, dan Keragaman Hayati.',
      url: 'https://buku.kemdikbud.go.id',
    },
    {
      title: 'Badan Informasi Geospasial (BIG) — Rujukan Wilayah & Batas Maritim RI',
      publisher: 'BIG Republik Indonesia',
      description: 'Portal resmi data spasial kepulauan, zona waktu, dan batas laut Nusantara.',
      url: 'https://www.big.go.id',
    },
  ],
  questions: [
    {
      id: 'geo-q1',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Secara astronomis, wilayah Indonesia terletak pada posisi 6° LU – 11° LS dan 95° BT – 141° BT. Dampak langsung dari letak lintang tersebut bagi kondisi iklim Indonesia adalah ....',
      options: [
        'Beriklim tropis dengan penyinaran matahari sepanjang tahun',
        'Mengalami empat musim tetap termasuk musim dingin bersalju',
        'Memiliki suhu udara ekstrem di bawah nol derajat setiap malam',
        'Terbagi menjadi lima zona waktu berbeda di setiap pulau',
      ],
      correctIndex: 0,
      explanation: 'Rentang lintang 6° LU – 11° LS berada di sekitar garis khatulistiwa (zona tropis), sehingga Indonesia mendapat penyinaran matahari sepanjang tahun dan curah hujan tinggi.',
    },
    {
      id: 'geo-q2',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Pesawat terbang berangkat dari Makassar (WITA) pukul 09.00 WITA dan tiba di Jakarta (WIB) setelah menempuh penerbangan selama 2 jam 30 menit. Pukul berapakah pesawat tersebut mendarat menurut waktu Jakarta?',
      options: ['11.30 WIB', '10.30 WIB', '12.30 WIB', '09.30 WIB'],
      correctIndex: 1,
      explanation: '09.00 WITA sama dengan 08.00 WIB (selisih -1 jam). Ditambah durasi terbang 2 jam 30 menit, pesawat mendarat pada pukul 10.30 WIB.',
    },
    {
      id: 'geo-q3',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Berdasarkan letak geologisnya, Pulau Sumatra, Jawa, dan Nusa Tenggara memiliki deretan gunung api aktif serta tanah vulkanik yang subur karena berada pada jalur tumbukan lempeng ....',
      options: [
        'Lempeng Nazca dan Lempeng Amerika Selatan',
        'Lempeng Afrika dan Lempeng Antarktika',
        'Lempeng Indo-Australia dengan Lempeng Eurasia',
        'Lempeng Karibia dengan Lempeng Atlantik Utara',
      ],
      correctIndex: 2,
      explanation: 'Subduksi Lempeng Indo-Australia ke bawah Lempeng Eurasia di sepanjang selatan Sumatra–Jawa–Nusa Tenggara membentuk jalur busur vulkanik yang subur namun rawan gempa.',
    },
    {
      id: 'geo-q4',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Perhatikan tabel pembagian zona laut menurut Konvensi Hukum Laut PBB (UNCLOS 1982) berikut ini.',
      questionTable: {
        title: 'Klasifikasi Batas Wilayah Laut Indonesia',
        headers: ['Zona Laut', 'Lebar Maksimum', 'Hak Negara Pantai'],
        rows: [
          ['Laut Teritorial', '12 mil laut dari garis pangkal', 'Kedaulatan penuh atas air, dasar laut, dan ruang udara'],
          ['Zona Tambahan', '24 mil laut dari garis pangkal', 'Pengawasan bea cukai, fiskal, imigrasi, dan sanitasi'],
          ['Zona Ekonomi Eksklusif (ZEE)', '200 mil laut dari garis pangkal', 'Hak berdaulat eksplorasi & eksploitasi SDA laut'],
        ],
      },
      options: [
        'Kapal asing bebas mengebor minyak bumi di Laut Teritorial tanpa izin',
        'Batas ZEE Indonesia hanya diukur sejauh 24 mil laut dari garis pantai',
        'Ruang udara di atas ZEE mutlak tertutup bagi penerbangan sipil dunia',
        'Indonesia berhak menindak penangkapan ikan ilegal di dalam radius 200 mil laut',
      ],
      correctIndex: 3,
      explanation: 'Di Zona Ekonomi Eksklusif (200 mil laut), negara pantai memiliki hak berdaulat penuh atas pengelolaan dan penegakan hukum sumber daya hayati maupun nonhayati.',
    },
    {
      id: 'geo-q5',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Jalur pelayaran Alur Laut Kepulauan Indonesia I (ALKI I) yang menghubungkan Laut Tiongkok Selatan menuju Samudra Hindia melintasi perairan strategis yaitu ....',
      options: [
        'Selat Karimata dan Selat Sunda',
        'Selat Makassar dan Selat Lombok',
        'Laut Maluku dan Laut Halmahera',
        'Selat Torres dan Laut Arafuru',
      ],
      correctIndex: 0,
      explanation: 'ALKI I melewati Laut Natuna/Tiongkok Selatan -> Selat Karimata -> Laut Jawa -> Selat Sunda -> Samudra Hindia.',
    },
    {
      id: 'geo-q6',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Program Tol Laut yang menghubungkan pelabuhan-pelabuhan utama dari barat hingga timur Indonesia merupakan implementasi pilar Poros Maritim Dunia khususnya di bidang ....',
      options: [
        'Ekspor tenaga kerja kelautan',
        'Infrastruktur dan konektivitas maritim',
        'Pencegahan letusan gunung api bawah laut',
        'Peralihan sektor agraris menjadi gurun industri',
      ],
      correctIndex: 1,
      explanation: 'Tol Laut memperkuat konektivitas logistik antarpulau melalui pembangunan pelabuhan laut dalam dan jadwal pelayaran reguler untuk menekan disparitas harga barang.',
    },
    {
      id: 'geo-q7',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Keuntungan utama posisi geografis Indonesia yang terletak di antara Benua Asia dan Benua Australia serta Samudra Hindia dan Samudra Pasifik dalam sektor ekonomi adalah ....',
      options: [
        'Bebas dari seluruh ancaman perubahan musim angin monsun',
        'Memiliki cadangan es abadi di seluruh wilayah dataran rendah',
        'Menjadi simpul jalur perdagangan internasional yang strategis',
        'Terhindar sepenuhnya dari aktivitas gempa bumi tektonik',
      ],
      correctIndex: 2,
      explanation: 'Posisi silang geografis menjadikan perairan Indonesia jalur lalu lintas pelayaran dan perdagangan global yang ramai.',
    },
    {
      id: 'geo-q8',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Perubahan arah angin Monsun Barat yang bertiup dari Asia menuju Australia pada bulan Oktober hingga April pada umumnya membawa dampak bagi sebagian besar wilayah Indonesia berupa ....',
      options: [
        'Musim kemarau panjang di seluruh Sumatera dan Jawa',
        'Membekunya permukaan perairan Selat Malaka',
        'Terhentinya seluruh curah hujan di wilayah Kalimantan',
        'Musim penghujan karena angin membawa banyak uap air',
      ],
      correctIndex: 3,
      explanation: 'Angin Monsun Barat melewati perairan luas Samudra Pasifik/Tiongkok Selatan sehingga kaya uap air dan memicu musim penghujan di sebagian besar Indonesia.',
    },
    {
      id: 'geo-q9',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Upaya diplomasi maritim yang tepat dilakukan Indonesia dalam menjaga kedaulatan perairan Natuna Utara dari pelanggaran kapal penangkap ikan asing adalah ....',
      options: [
        'Mengutamakan hukum laut UNCLOS 1982 dan patroli terpadu',
        'Menutup seluruh pelabuhan ekspor bagi negara tetangga',
        'Membiarkan kapal asing beroperasi demi persahabatan regional',
        'Menyerahkan pengelolaan zona laut kepada perusahaan swasta',
      ],
      correctIndex: 0,
      explanation: 'Penegakan kedaulatan maritim berlandaskan hukum internasional UNCLOS 1982 diperkuat patroli Bakamla/TNI AL dan diplomasi damai.',
    },
    {
      id: 'geo-q10',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Selain menimbulkan risiko bencana geologis, keberadaan Indonesia di pertemuan tiga lempeng tektonik memberi keuntungan besar bagi sektor ketenagalistrikan terbarukan berupa ....',
      options: [
        'Cadangan salju pegunungan sepanjang garis khatulistiwa',
        'Potensi energi panas bumi (geotermal) terbesar di dunia',
        'Energi pasang surut es kutub di pesisir selatan Jawa',
        'Tambang batu bara muda di setiap kawah gunung berapi',
      ],
      correctIndex: 1,
      explanation: 'Aktivitas magmatik dan vulkanik di jalur pertemuan lempeng menghasilkan potensi energi panas bumi (geotermal) yang melimpah dan ramah lingkungan.',
    },
    {
      id: 'geo-q11',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Kelompok sumber daya alam berikut yang seluruhnya termasuk Sumber Daya Alam Tak Terbarukan (Non-renewable) adalah ....',
      options: [
        'Hutan jati, angin laut, dan energi surya',
        'Air sungai, ikan tuna, dan panas bumi',
        'Nikel, batu bara, dan minyak bumi',
        'Terumbu karang, biomassa, dan pasang surut',
      ],
      correctIndex: 2,
      explanation: 'Mineral logam (nikel) serta bahan bakar fosil (batu bara dan minyak bumi) membutuhkan jutaan tahun untuk terbentuk sehingga tergolong SDA tak terbarukan.',
    },
    {
      id: 'geo-q12',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Perhatikan tabel persebaran barang tambang utama di Indonesia berikut ini.',
      questionTable: {
        title: 'Pemetaan Daerah Penghasil Tambang Strategis',
        headers: ['Nomor', 'Jenis Tambang', 'Lokasi Utama di Indonesia'],
        rows: [
          ['1', 'Timah', 'Pulau Bangka, Belitung, dan Singkep'],
          ['2', 'Nikel', 'Sorowako (Sulsel), Morowali (Sulteng), Halmahera'],
          ['3', 'Tembaga & Emas', 'Grasberg / Tembagapura (Papua Tengah)'],
          ['4', 'Batu Bara', 'Kutai Kartanegara (Kaltim) & Tanjung Enim (Sumsel)'],
        ],
      },
      options: [
        'Penghasil utama timah nasional berada di wilayah Papua Tengah',
        'Tanjung Enim merupakan pusat pertambangan emas lepas pantai',
        'Sorowako dan Morowali merupakan sentra pengolahan gas alam cair',
        'Seluruh pasangan barang tambang dan lokasi pada tabel sudah tepat',
      ],
      correctIndex: 3,
      explanation: 'Keempat baris tabel menunjukkan sebaran resmi tambang strategis Indonesia: Timah (Babel), Nikel (Sulawesi & Halmahera), Tembaga-Emas (Papua), Batu Bara (Kaltim & Sumsel).',
    },
    {
      id: 'geo-q13',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Tujuan wajib disusunnya dokumen Analisis Mengenai Dampak Lingkungan (AMDAL) sebelum pembangunan pabrik atau kawasan tambang baru adalah ....',
      options: [
        'Mengkaji dampak penting lingkungan dan menyiapkan pencegahannya',
        'Memastikan proyek bebas dari seluruh kewajiban pajak daerah',
        'Mempercepat penebangan hutan lindung tanpa pengawasan publik',
        'Menghilangkan peran masyarakat sekitar dalam menjaga ekosistem',
      ],
      correctIndex: 0,
      explanation: 'AMDAL berfungsi sebagai instrumen pencegahan pencemaran dan kerusakan lingkungan sejak tahap perencanaan proyek.',
    },
    {
      id: 'geo-q14',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Prinsip pengelolaan sumber daya alam berprinsip ekoefisiensi dalam industri pertambangan dan manufaktur diwujudkan dengan cara ....',
      options: [
        'Meningkatkan jumlah limbah cair agar produksi makin cepat',
        'Menghemat bahan baku dan energi serta mendaur ulang limbah',
        'Memindahkan seluruh limbah pabrik ke sungai desa terdekat',
        'Mengabaikan reklamasi lahan setelah cadangan tambang habis',
      ],
      correctIndex: 1,
      explanation: 'Ekoefisiensi menekankan penggunaan sumber daya seminimal mungkin untuk menghasilkan nilai ekonomi maksimal sambil menekan limbah dan emisi.',
    },
    {
      id: 'geo-q15',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Fungsi ekologis hutan mangrove yang tumbuh subur di kawasan pesisir Indonesia antara lain adalah ....',
      options: [
        'Mempercepat pengikisan pantai akibat gelombang pasang',
        'Menurunkan kadar oksigen di sekitar perairan muara sungai',
        'Menahan abrasi gelombang laut dan tempat memijah biota laut',
        'Menggantikan seluruh fungsi lahan persawahan irigasi desa',
      ],
      correctIndex: 2,
      explanation: 'Akar mangrove yang rapat efektif meredam gelombang laut/tsunami kecil, mencegah abrasi dan intrusi air laut, serta menjadi habitat pemijahan ikan dan kepiting.',
    },
    {
      id: 'geo-q16',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Kegiatan menimbun kembali lubang bekas galian tambang terbuka lalu menanaminya dengan tanaman penutup tanah dan pohon lokal termasuk tahap ....',
      options: [
        'Eksplorasi awal geofisika',
        'Pengolahan smelter primer',
        'Eksploitasi bahan galian C',
        'Reklamasi dan revegetasi pascatambang',
      ],
      correctIndex: 3,
      explanation: 'Reklamasi dan revegetasi wajib dilakukan perusahaan tambang untuk memulihkan kondisi lahan dan mencegah lubang tambang menjadi ancaman ekologis.',
    },
    {
      id: 'geo-q17',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Pemanfaatan hutan produksi secara lestari menggunakan sistem Tebang Pilih Tanam Indonesia (TPTI) memiliki tujuan utama agar ....',
      options: [
        'Pohon dewasa saja yang ditebang sementara pohon muda tetap tumbuh',
        'Seluruh pepohonan di kawasan hutan lindung ditebang serentak',
        'Lahan hutan diubah seluruhnya menjadi kawasan permukiman padat',
        'Kayu berdiameter kecil habis dipanen sebelum mencapai usia matang',
      ],
      correctIndex: 0,
      explanation: 'TPTI menebang pohon yang memenuhi batas diameter panen tertentu sambil menanam kembali dan merawat pohon muda agar regenerasi hutan terjaga.',
    },
    {
      id: 'geo-q18',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Pembangunan berkelanjutan (sustainable development) dalam mengelola sumber daya alam Indonesia berarti memanfaatkan kekayaan alam dengan tetap ....',
      options: [
        'Menghabiskan seluruh cadangan tambang dalam satu dekade',
        'Mempertimbangkan kelestarian ekosistem bagi generasi mendatang',
        'Melarang seluruh pemanfaatan hasil laut oleh nelayan kecil',
        'Mengimpor semua bahan pangan meski lahan subur tersedia',
      ],
      correctIndex: 1,
      explanation: 'Pembangunan berkelanjutan menyeimbangkan pertumbuhan ekonomi, keadilan sosial, dan daya dukung lingkungan demi generasi kini dan masa depan.',
    },
    {
      id: 'geo-q19',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Pengolahan bijih nikel di dalam negeri melalui fasilitas pemurnian (smelter) sebelum diekspor termasuk strategi pengelolaan SDA yang disebut ....',
      options: [
        'Eksploitasi bahan mentah',
        'Deindustrialisasi sektor tambang',
        'Hilirisasi untuk meningkatkan nilai tambah',
        'Privatisasi tambang rakyat',
      ],
      correctIndex: 2,
      explanation: 'Hilirisasi mineral mengolah bahan mentah menjadi produk setengah jadi/jadi (seperti bahan baku baterai kendaraan listrik) agar nilai ekonomi dan lapangan kerja tumbuh di dalam negeri.',
    },
    {
      id: 'geo-q20',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Salah satu daya tarik unggulan wisata bahari Indonesia yang masuk dalam kawasan Segitiga Terumbu Karang Dunia (Coral Triangle) terdapat di perairan ....',
      options: [
        'Danau Toba dan Sungai Musi',
        'Pegunungan Jayawijaya dan Kawah Ijen',
        'Dataran Tinggi Dieng dan Gunung Bromo',
        'Raja Ampat, Bunaken, dan Wakatobi',
      ],
      correctIndex: 3,
      explanation: 'Raja Ampat (Papua Barat Daya), Taman Laut Bunaken (Sulut), dan Wakatobi (Sultra) merupakan pusat keanekaragaman terumbu karang dunia.',
    },
    {
      id: 'geo-q21',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Garis khayal yang membentang melalui Selat Makassar hingga Selat Lombok dan memisahkan wilayah persebaran fauna Asiatis dengan fauna Peralihan adalah ....',
      options: ['Garis Wallace', 'Garis Weber', 'Garis Khatulistiwa', 'Garis Lydekker'],
      correctIndex: 0,
      explanation: 'Alfred Russel Wallace menarik garis batas di Selat Makassar–Selat Lombok yang memisahkan fauna Paparan Sunda (Asiatis) dari zona Wallacea (Peralihan).',
    },
    {
      id: 'geo-q22',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Kelompok fauna endemik Indonesia yang menghuni zona Peralihan (Wallacea) antara Pulau Sulawesi, Kepulauan Nusa Tenggara, dan Maluku adalah ....',
      options: [
        'Orangutan, gajah sumatra, dan badak jawa',
        'Komodo, anoa, babirusa, dan burung maleo',
        'Kanguru pohon, kasuari, dan cenderawasih',
        'Harimau sumatra, tapir, dan bekantan',
      ],
      correctIndex: 1,
      explanation: 'Zona Peralihan (Wallacea) memiliki fauna endemik khas yang tidak ditemukan di Asia maupun Australia, seperti komodo (NTT), anoa, babirusa, dan maleo (Sulawesi).',
    },
    {
      id: 'geo-q23',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Perhatikan tabel karakteristik flora Indonesia berikut untuk mencocokkan wilayah persebarannya.',
      questionTable: {
        title: 'Perbandingan Karakteristik Flora Tiga Zona Indonesia',
        headers: ['Zona', 'Jenis Vegetasi Khas', 'Curah Hujan / Iklim'],
        rows: [
          ['Paparan Sunda (Barat)', 'Meranti, rotan, Rafflesia arnoldii, kantong semar', 'Curah hujan tinggi sepanjang tahun'],
          ['Peralihan (Tengah)', 'Cendana, lontar, padang sabana', 'Relatif lebih kering di Nusa Tenggara'],
          ['Paparan Sahul (Timur)', 'Matoa, sagu, eukaliptus (kayu putih)', 'Tropis basah hingga musim di Papua'],
        ],
      },
      options: [
        'Rafflesia arnoldii banyak tumbuh alami di padang sabana NTT',
        'Kayu cendana dan lontar mendominasi hutan lebat Kalimantan',
        'Matoa dan eukaliptus merupakan ciri flora zona Paparan Sahul',
        'Pohon meranti dan rotan termasuk vegetasi khas Pulau Komodo',
      ],
      correctIndex: 2,
      explanation: 'Sesuai tabel dan geografi tumbuhan Indonesia, matoa, sagu, dan eukaliptus merupakan flora khas zona timur (Paparan Sahul).',
    },
    {
      id: 'geo-q24',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Pada masa zaman es (Pleistosen), permukaan air laut surut drastis sehingga wilayah Sumatra, Jawa, dan Kalimantan menyatu dengan daratan Benua Asia membentuk ....',
      options: [
        'Paparan Sahul',
        'Palung Jawa Dalam',
        'Busur Laut Banda',
        'Paparan Sunda',
      ],
      correctIndex: 3,
      explanation: 'Paparan Sunda (Sundaland) menyatukan Indonesia bagian barat dengan daratan Asia, menjelaskan mengapa fauna seperti gajah dan harimau bermigrasi ke Indonesia barat.',
    },
    {
      id: 'geo-q25',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Bioma daratan di kawasan lintang tinggi dekat Lingkar Arktik yang tidak dapat ditumbuhi pepohonan tinggi karena lapisan tanah beku abadi (permafrost) dan hanya ditumbuhi lumut kerak serta semak kerdil disebut ....',
      options: ['Bioma Tundra', 'Bioma Sabana', 'Bioma Hutan Gugur', 'Bioma Stepa'],
      correctIndex: 0,
      explanation: 'Bioma Tundra terletak di sekitar kutub utara dengan musim dingin panjang dan permafrost sehingga tidak ada pohon tinggi, didominasi lumut (lichen) dan perdu pendek.',
    },
    {
      id: 'geo-q26',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Perhatikan ciri bioma berikut: curah hujan musiman sedang, didominasi padang rumput luas yang diselingi pohon akasia atau palem yang tersebar, cocok bagi herbivora besar seperti zebra atau rusa. Bioma tersebut adalah ....',
      options: ['Bioma Taiga', 'Bioma Sabana', 'Bioma Gurun', 'Bioma Hutan Hujan Tropis'],
      correctIndex: 1,
      explanation: 'Sabana adalah padang rumput yang diselingi pepohonan berkelompok/tersebar, ditemukan di Afrika Timur dan sebagian wilayah Nusa Tenggara Timur Indonesia.',
    },
    {
      id: 'geo-q27',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Penangkaran badak bercula satu di dalam kawasan Taman Nasional Ujung Kulon, Banten termasuk jenis pelestarian keanekaragaman hayati ....',
      options: [
        'Konservasi eksportasi',
        'Konservasi ex-situ',
        'Konservasi in-situ',
        'Konservasi sintetis',
      ],
      correctIndex: 2,
      explanation: 'Konservasi in-situ adalah pelestarian flora dan fauna langsung di dalam habitat alaminya, seperti Taman Nasional, Cagar Alam, dan Suaka Margasatwa.',
    },
    {
      id: 'geo-q28',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Contoh upaya pelestarian keanekaragaman hayati secara ex-situ di Indonesia adalah ....',
      options: [
        'Taman Nasional Gunung Leuser di Aceh',
        'Taman Nasional Lorentz di Papua',
        'Cagar Alam Pulau Sempu di Jawa Timur',
        'Kebun Raya Bogor dan Taman Safari',
      ],
      correctIndex: 3,
      explanation: 'Kebun Raya Bogor dan Taman Safari memelihara tumbuhan serta satwa langka di luar habitat asli alaminya sehingga tergolong konservasi ex-situ.',
    },
    {
      id: 'geo-q29',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Mengapa fauna di wilayah Papua dan Kepulauan Aru seperti kuskus, walabi, dan burung cenderawasih memiliki kemiripan kekerabatan dengan fauna Benua Australia?',
      options: [
        'Papua dahulu terhubung dengan Australia melalui Paparan Sahul',
        'Seluruh burung cenderawasih dibawa oleh pelaut Eropa abad ke-18',
        'Iklim Papua bersalju sama persis dengan gurun di Australia tengah',
        'Garis Wallace memisahkan Pulau Papua langsung dari Laut Maluku',
      ],
      correctIndex: 0,
      explanation: 'Pada zaman es Pleistosen, Papua dan Australia bersatu dalam daratan Paparan Sahul sehingga terjadi persebaran fauna berkantung dan burung khas Australis.',
    },
    {
      id: 'geo-q30',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Manfaat strategis pelestarian keanekaragaman hayati hutan tropis Indonesia bagi ketahanan pangan dan kesehatan masa depan adalah ....',
      options: [
        'Menghilangkan kebutuhan terhadap riset biologi dan obat modern',
        'Menyediakan sumber plasma nutfah pangan dan bahan baku obat',
        'Mengubah seluruh kawasan konservasi menjadi perkebunan tunggal',
        'Mempercepat laju kepunahan spesies lokal yang berumur panjang',
      ],
      correctIndex: 1,
      explanation: 'Keanekaragaman hayati menyimpan kekayaan genetik (plasma nutfah) untuk pemuliaan tanaman pangan tahan hama serta bahan aktif obat-obatan medis.',
    },
  ],
};
