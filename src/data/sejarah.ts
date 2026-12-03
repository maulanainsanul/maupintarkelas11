import type { Subject } from '../types';

export const sejarahSubject: Subject = {
  id: 'sejarah-11',
  code: 'SEJ-11',
  name: 'Sejarah',
  shortName: 'Sejarah',
  category: 'Wajib',
  audioLang: 'id-ID',
  texture: 'mc-tex-oak',
  accentHex: '#7d5832',
  bookRef: 'Martina Safitry, Indah Wahyu Puji Utami & Wahyu Djoko Sulistyo — Sejarah SMA/MA/SMK Kelas XI (Edisi Revisi Kemendikdasmen · TA 2026–2027)',
  description:
    'Menguasai keterampilan berpikir sejarah (kronologis, diakronik, sinkronik, kausalitas), masuknya kolonialisme Eropa, VOC, Tanam Paksa, Politik Etis, perlawanan daerah, kebangkitan pergerakan nasional, hingga pendudukan Jepang menuju Proklamasi.',
  chapters: [
    {
      id: 'sej-bab-1',
      number: 1,
      title: 'Berpikir Sejarah, Kolonialisme Eropa & Perlawanan Daerah',
      illustrationId: 'sej-kolonialisme-perlawanan',
      summary:
        'Kajian sejarah memadukan cara berpikir diakronik-sinkronik-kausalitas terhadap motif 3G pasca-1453, VOC, Daendels–Raffles, Tanam Paksa, UU Agraria 1870, Politik Etis, dan perlawanan daerah.',
      readingPassage: {
        title: 'Bacaan Konteks: "Max Havelaar & Perang Besar Abad XIX"',
        source: 'Buku Paket Sejarah Kelas XI Edisi Revisi Kemendikdasmen (Martina Safitry dkk., TA 2026–2027)',
        excerpt:
          'Eduard Douwes Dekker (Multatuli) lewat "Max Havelaar" (1860) membongkar kekejaman Sistem Tanam Paksa yang menyimpang jauh dari aturan. Sebelumnya, Perang Jawa (1825–1830) dan Perang Padri (1821–1837) menguras kas Belanda hingga mendorong pencetusan Cultuurstelsel.',
      },
      visualTables: [
        {
          title: 'Matriks Berpikir Sejarah & Kebijakan Kolonial Eropa (1602–1901)',
          headers: ['Konsep / Kebijakan', 'Pengertian, Tokoh & Ciri-ciri', 'Dampak / Kunci Ulangan'],
          rows: [
            [
              'Konsep Berpikir Sejarah\n(CP Keterampilan)',
              'Perbedaan:\n1. Diakronik (Kronologis): memanjang dalam waktu, menyempit dalam ruang (mengurutkan tahun peristiwa)\n2. Sinkronik: meluas dalam ruang, menyempit dalam waktu (mengkaji struktur sosial-ekonomi 1 era)\n3. Kausalitas, Perubahan & Keberlanjutan: sebab-akibat antarzaman',
              'Kunci:\nKronologi mencegah anakronisme (kesalahan urutan waktu sejarah).',
            ],
            [
              'Motif 3G & VOC\n(1453 & 1602–1799)',
              'Pemicu & Praktik:\n1. Jatuhnya Konstantinopel (1453) memutus rute rempah Eropa -> misi Gold, Glory, Gospel (3G)\n2. VOC (J.P. Coen) memegang Hak Oktroi: monopoli, cetak uang, tentara, Pelayaran Hongi, Ekstirpasi Maluku',
              'Akhir VOC:\nBangkrut dan bubar 31 Desember 1799 akibat korupsi pegawai dan biaya perang.',
            ],
            [
              'Daendels (1808–1811) &\nRaffles (1811–1816)',
              'Perbedaan Kebijakan:\n1. Daendels: kerja rodi membangun Jalan Raya Pos Anyer–Panarukan untuk pertahanan Jawa\n2. Raffles: sistem Sewa Tanah (Landrent), petani dianggap penyewa tanah pemerintah',
              'Dampak:\nRaffles memperkenalkan ekonomi uang pajak tanah dan menulis History of Java.',
            ],
            [
              'Tanam Paksa (1830–1870),\nUU Agraria 1870 & Politik Etis',
              'Urutan Kebijakan:\n1. Cultuurstelsel (Van den Bosch): wajib tanam ekspor; disimpangkan -> dikritik Multatuli (Max Havelaar)\n2. Pintu Terbuka (UU Agraria 1870): modal swasta asing menyewa tanah perkebunan\n3. Politik Etis 1901 (Van Deventer): Irigasi, Migrasi, Edukasi',
              'Dampak Positif Tak Terduga:\nEdukasi melahirkan kaum terpelajar penggerak 1908.',
            ],
          ],
        },
        {
          title: 'Tabel Perlawanan Kedaerahan Nusantara Abad XVII–XIX',
          headers: ['Perang & Tahun', 'Wilayah & Pemimpin', 'Taktik & Ciri Khas'],
          rows: [
            [
              'Perlawanan Pattimura\n(1817)',
              'Saparua, Maluku:\nThomas Matulessy & Christina Martha Tiahahu',
              'Taktik:\nMerebut Benteng Duurstede menolak monopoli dan kerja wajib Belanda.',
            ],
            [
              'Perang Padri\n(1821–1837)',
              'Sumatra Barat:\nTuanku Imam Bonjol',
              'Titik Balik:\nKaum Padri dan Kaum Adat bersatu lewat Plakat Panjang melawan Belanda.',
            ],
            [
              'Perang Jawa / Diponegoro\n(1825–1830)',
              'Jawa Tengah–Timur:\nPangeran Diponegoro',
              'Ciri:\nPerang paling menguras kas Belanda; dipatahkan siasat Benteng Stelsel.',
            ],
            [
              'Puputan Bali (1846–1849) &\nPerang Banjar (1859)',
              'Bali: I Gusti Ketut Jelantik\nBanjar: Pangeran Antasari',
              'Ciri:\nPerang habis-habisan (Puputan) mempertahankan Hak Tawan Karang di Bali.',
            ],
            [
              'Perang Aceh\n(1873–1904)',
              'Aceh:\nCut Nyak Dien, Teuku Umar, Panglima Polim',
              'Ciri:\nPerlawanan terlama; Belanda menugaskan Snouck Hurgronje mengkaji strategi.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Berpikir Diakronik, Sinkronik & Kronologis',
          detail:
            'Perbedaan:\n1. Diakronik (kronologis): menelusuri perkembangan memanjang dalam waktu\n2. Sinkronik: membedah aspek sosial-ekonomi meluas pada satu kurun waktu\n3. Kausalitas: melacak sebab-akibat peristiwa',
        },
        {
          heading: 'Konstantinopel (1453), 3G & Hak Oktroi VOC',
          detail:
            'Poin Inti:\n1. Jatuhnya Konstantinopel memicu pelayaran 3G (Gold, Glory, Gospel)\n2. VOC menguasai monopoli lewat Hak Oktroi (Hongi & Ekstirpasi) hingga bubar 31 Desember 1799',
        },
        {
          heading: 'Daendels, Raffles, Tanam Paksa & UU Agraria',
          detail:
            'Kronologi Kebijakan:\n1. Daendels (Jalan Pos Anyer–Panarukan)\n2. Raffles (Sewa Tanah / Landrent)\n3. Tanam Paksa 1830–1870 (dikritik Max Havelaar)\n4. UU Agraria 1870 (liberalisme swasta)',
        },
        {
          heading: 'Trilogi Politik Etis (1901)',
          detail:
            'Tiga Program Van Deventer:\n1. Irigasi (pengairan)\n2. Migrasi (pemindahan penduduk)\n3. Edukasi (pendidikan — melahirkan kaum terpelajar 1908)',
        },
        {
          heading: 'Kelemahan Perlawanan Pra-1908',
          detail:
            'Ciri Umum:\n1. Bersifat lokal/kedaerahan\n2. Mengandalkan perlawanan fisik bersenjata\n3. Bergantung pada satu tokoh karismatik sehingga mudah dipecah belah (devide et impera)',
        },
      ],
      companionNotes: [
        'Jejak Kolonial Sidoarjo: Pada era Tanam Paksa dan UU Agraria 1870, berdiri pabrik gula tua di Delta Sidoarjo (Candi, Tulangan, Krembung, Wonoayu).',
        'Beda dua Douwes Dekker: Eduard Douwes Dekker (Multatuli) = penulis Max Havelaar; Ernest Douwes Dekker (Setiabudi) = pendiri Indische Partij.',
      ],
      examples: [
        {
          title: 'Dampak Edukasi Politik Etis',
          caseText: 'Belanda mendirikan STOVIA dan HIS untuk mencetak pegawai negeri rendahan.',
          sasKey: 'Lulusannya seperti dr. Soetomo justru mendirikan Budi Utomo sebagai pergerakan modern.',
        },
        {
          title: 'Mengapa Perlawanan Abad XIX Gagal?',
          caseText: 'Perang Diponegoro, Padri, dan Aceh terjadi terpisah dan padam setelah pemimpinnya tertangkap.',
          sasKey: 'Sifat kedaerahan dan ketergantungan pada satu tokoh karismatik memudahkan devide et impera.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 1',
      goldenRuleText: 'Diakronik = Waktu | Sinkronik = Ruang | Pra-1908 = Lokal & Tokoh | Etis = Irigasi-Migrasi-Edukasi | Multatuli = kritik Tanam Paksa.',
    },
    {
      id: 'sej-bab-2',
      number: 2,
      title: 'Pergerakan Kebangsaan Indonesia (1908–1942)',
      illustrationId: 'sej-pergerakan-1928',
      summary:
        'Sejak 1908 perjuangan berubah menjadi organisasi modern, melintasi masa awal, masa radikal non-kooperatif, masa moderat-kultural, gerakan perempuan, hingga Sumpah Pemuda 1928.',
      readingPassage: {
        title: 'Naskah Autentik: "Putusan Kongres Pemuda Indonesia II (28 Oktober 1928)"',
        source: 'Museum Sumpah Pemuda & Buku Sejarah Kelas XI Edisi Revisi Kemendikdasmen',
        excerpt:
          'Pertama: Kami poetra dan poetri Indonesia, mengakoe bertoempah darah jang satoe, tanah Indonesia.\nKedoea: Kami poetra dan poetri Indonesia, mengakoe berbangsa jang satoe, bangsa Indonesia.\nKetiga: Kami poetra dan poetri Indonesia, mendjoendjoeng bahasa persatoean, bahasa Indonesia.',
      },
      visualTables: [
        {
          title: 'Peta Organisasi Pergerakan Nasional: Awal, Radikal & Moderat',
          headers: ['Organisasi & Tahun', 'Pendiri / Tokoh & Corak Strategi', 'Warisan / Kunci Ulangan'],
          rows: [
            [
              'Budi Utomo\n(20 Mei 1908)',
              'Tokoh: dr. Soetomo (gagasan dr. Wahidin Sudirohusodo).\nCorak: Organisasi modern pertama berbasis pendidikan.',
              'Tonggak:\n20 Mei ditetapkan sebagai Hari Kebangkitan Nasional.',
            ],
            [
              'Sarekat Islam (1911/1912) &\nIndische Partij (1912)',
              'Perbedaan:\n1. SI (Samanhudi -> Tjokroaminoto): ekonomi-politik rakyat Islam beranggota massa luas\n2. IP (Tiga Serangkai: Setiabudi, Tjipto, Suwardi): partai politik nasionalis inklusif pertama',
              'Kunci:\nArtikel Suwardi "Als ik eens Nederlander was" memicu pengasingan Tiga Serangkai.',
            ],
            [
              'PI (1922/25) & PNI (1927)\n(Masa Radikal)',
              'Tokoh:\nMoh. Hatta (Perhimpunan Indonesia) & Ir. Soekarno (PNI).\nStrategi:\nRadikal Non-Kooperatif (menolak duduk di Volksraad, berjuang mandiri).',
              'Warisan:\nMempopulerkan nama "Indonesia" di kancah dunia dan Marhaenisme.',
            ],
            [
              'Taman Siswa (1922),\nPetisi Sutarjo & GAPI (1939)',
              'Tokoh: Ki Hadjar Dewantara, Sutarjo, M.H. Thamrin.\nStrategi:\nMasa Moderat/Bertahan (kooperatif lewat parlemen dan pendidikan nasional).',
              'Semboyan:\nIng Ngarsa Sung Tuladha; GAPI menuntut "Indonesia Berparlemen".',
            ],
          ],
        },
        {
          title: 'Tabel Faktor Kebangkitan, Keagamaan, Perempuan & Sumpah Pemuda',
          headers: ['Kategori / Peristiwa', 'Tahun, Tokoh & Faktor Inti', 'Makna Kebangsaan'],
          rows: [
            [
              'Faktor Internal &\nFaktor Eksternal (1908)',
              'Faktor Internal:\n1. Penderitaan rakyat akibat kolonialisme\n2. Lahirnya kaum terpelajar (Politik Etis)\n3. Kenangan kejayaan Sriwijaya–Majapahit\nFaktor Eksternal:\n1. Kemenangan Jepang atas Rusia (1905)\n2. Kebangkitan nasionalisme Asia (India, Tiongkok, Turki)',
              'Dampak:\nMembuka kesadaran bangsa terjajah bahwa Asia mampu mengalahkan bangsa Eropa.',
            ],
            [
              'Muhammadiyah (1912) &\nNahdlatul Ulama (1926)',
              'Tokoh:\nK.H. Ahmad Dahlan (Muhammadiyah) & K.H. Hasyim Asy’ari (NU).',
              'Peran:\nPembaruan sekolah Islam modern dan jaringan pesantren kebangsaan.',
            ],
            [
              'Sumpah Pemuda (28 Okt 1928) &\nKongres Perempuan I (22 Des 1928)',
              'Tokoh Sumpah Pemuda:\nSugondo Djojopuspito, M. Yamin, W.R. Supratman (lagu Indonesia Raya).\nKongres Perempuan I:\nYogyakarta (22 Des 1928) menyatukan organisasi perempuan.',
              'Warisan:\n1 Tanah Air, 1 Bangsa, Menjunjung Bahasa Indonesia; 22 Des = Hari Ibu Nasional.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Faktor Internal & Eksternal Kebangkitan',
          detail:
            'Dua Faktor:\n1. Internal: derita penjajahan, lahirnya kaum terpelajar, kenangan kejayaan masa lalu\n2. Eksternal: kemenangan Jepang atas Rusia (1905) dan nasionalisme Asia',
        },
        {
          heading: 'Tonggak Organisasi 1908–1912',
          detail:
            'Tiga Pelopor:\n1. Budi Utomo (20 Mei 1908): organisasi modern pertama\n2. Sarekat Islam: organisasi massa ekonomi-politik\n3. Indische Partij (Tiga Serangkai): partai politik pertama',
        },
        {
          heading: 'Radikal Non-Kooperatif vs Moderat',
          detail:
            'Perbedaan Strategi:\n1. Radikal Non-Kooperatif (PI & PNI): menolak bekerja sama dengan Belanda\n2. Moderat Kooperatif (GAPI & Petisi Sutarjo): berjuang lewat Volksraad (parlemen)',
        },
        {
          heading: 'Keagamaan, Pendidikan & Perempuan',
          detail:
            'Pilar Masyarakat:\n1. Muhammadiyah (1912) & NU (1926)\n2. Taman Siswa (1922, Ki Hadjar Dewantara)\n3. Kongres Perempuan I (22 Desember 1928 -> Hari Ibu Nasional)',
        },
        {
          heading: 'Sumpah Pemuda (28 Oktober 1928)',
          detail:
            'Tiga Ikrar:\n1. Bertumpah darah satu, tanah Indonesia\n2. Berbangsa satu, bangsa Indonesia\n3. Menjunjung bahasa persatuan, bahasa Indonesia (tetap menghormati bahasa daerah)',
        },
      ],
      companionNotes: [
        'Tokoh Jatim: dr. Soetomo, H.O.S. Tjokroaminoto, dan K.H. Hasyim Asy’ari berperan besar menggerakkan pers dan serikat buruh di koridor Surabaya–Sidoarjo.',
        'Perhatikan kata ikrar ketiga: "menjunjung bahasa persatuan" bukan "berbahasa satu".',
      ],
      examples: [
        {
          title: 'Artikel "Als ik eens Nederlander was"',
          caseText: 'Suwardi Suryaningrat menyindir perayaan kemerdekaan Belanda di tanah jajahan (1913).',
          sasKey: 'Tiga Serangkai Indische Partij diasingkan -> bukti sikap politik radikal non-kooperatif.',
        },
        {
          title: 'Makna "Menjunjung Bahasa Persatuan"',
          caseText: 'Kongres Pemuda II memakai frasa "menjunjung", bukan "satu bahasa".',
          sasKey: 'Mengangkat bahasa Indonesia sebagai pemersatu sambil menghormati bahasa daerah.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 2',
      goldenRuleText: '20 Mei 1908: Budi Utomo | 28 Okt 1928: Sumpah Pemuda | 22 Des 1928: Kongres Perempuan I | Radikal = Non-kooperatif (PI/PNI).',
    },
    {
      id: 'sej-bab-3',
      number: 3,
      title: 'Pendudukan Jepang & Akar Kebangsaan Menuju Proklamasi 1945',
      illustrationId: 'sej-pendudukan-jepang',
      summary:
        'Pendudukan Jepang (1942–1945) memicu derita romusha dan perlawanan rakyat, sekaligus membentuk pelatihan militer PETA, memajukan bahasa Indonesia, hingga BPUPKI/PPKI dan Proklamasi.',
      readingPassage: {
        title: 'Bacaan Konteks: "Kapitulasi Kalijati hingga Pemberontakan PETA Blitar"',
        source: 'Buku Paket Sejarah Kelas XI Edisi Revisi Kemendikdasmen',
        excerpt:
          'Pada 8 Maret 1942 di Kalijati, Subang, Letjen Ter Poorten menyerah tanpa syarat kepada Jenderal Hitoshi Imamura. Penjajahan Jepang dengan romusha memicu perlawanan rakyat, termasuk pemberontakan tentara PETA Blitar (14 Februari 1945) dipimpin Shodancho Supriyadi.',
      },
      visualTables: [
        {
          title: 'Matriks Organisasi Bentukan Jepang: Sosial-Politik vs Semi-Militer/Militer',
          headers: ['Organisasi / Lembaga', 'Kategori, Pimpinan & Tujuan Resmi', 'Dampak bagi Indonesia'],
          rows: [
            [
              'Gerakan 3A (1942) &\nPutera (1943)',
              'Kategori: Sosial-Politik.\nPimpinan Putera (Empat Serangkai):\nSoekarno, Moh. Hatta, Ki Hadjar Dewantara, K.H. Mas Mansyur.\nTujuan Jepang: Propaganda Saudara Tua.',
              'Dampak:\nPutera dimanfaatkan tokoh nasional menanam semangat merdeka lewat radio.',
            ],
            [
              'Jawa Hokokai (1944)',
              'Kategori: Himpunan Kebaktian Rakyat (kendali militer langsung).\nTujuan: Menggantikan Putera untuk mobilisasi massa dan setoran padi.',
              'Dampak:\nMemperberat beban ekonomi dan logistik perang rakyat Jawa.',
            ],
            [
              'Semi-Militer vs\nMiliter (Heiho & PETA)',
              'Perbedaan:\n1. Semi-Militer: Seinendan (pemuda), Keibodan (pembantu polisi), Fujinkai (wanita)\n2. Militer Resmi: Heiho (pembantu prajurit Jepang) & PETA (Pembela Tanah Air — Supriyadi, Soedirman)',
              'Dampak:\nBekal latihan militer PETA kelak menjadi cikal bakal perwira BKR/TKR.',
            ],
          ],
        },
        {
          title: 'Tabel Kronologi Pendudukan Jepang & Jalan Menuju Proklamasi 1945',
          headers: ['Peristiwa / Kebijakan', 'Tanggal, Tokoh & Fakta Kunci', 'Peran Sejarah'],
          rows: [
            [
              'Kapitulasi Kalijati',
              '8 Maret 1942 (Subang, Jabar):\nLetjen Ter Poorten (Belanda) menyerah tanpa syarat kepada Jenderal Hitoshi Imamura (Jepang).',
              'Makna:\nBerakhirnya kekuasaan Hindia Belanda dan dimulainya pendudukan Jepang.',
            ],
            [
              'Romusha & Perlawanan',
              '1943–1945:\nKerja paksa romusha dan perampasan padi memicu perlawanan.\nTokoh:\nK.H. Zainal Mustafa (Singaparna 1944) & Shodancho Supriyadi (PETA Blitar, 14 Feb 1945).',
              'Makna:\nBukti penolakan rakyat dan prajurit PETA atas kekejaman militer Jepang.',
            ],
            [
              'Kebijakan Bahasa &\nBPUPKI / PPKI / Rengasdengklok',
              'Fakta Kunci:\n1. Bahasa Belanda dilarang -> Bahasa Indonesia dipakai resmi di sekolah & kantor\n2. BPUPKI (Radjiman) merumuskan dasar negara & UUD 1945\n3. Jepang menyerah 15 Agt 1945 -> Peristiwa Rengasdengklok (16 Agt) -> Proklamasi 17 Agustus 1945',
              'Makna:\nGolongan muda mendesak Proklamasi murni kekuatan bangsa Indonesia sendiri.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Kapitulasi Kalijati (8 Maret 1942)',
          detail:
            'Fakta Kunci:\nBelanda (Ter Poorten) menyerah tanpa syarat kepada Jepang (Hitoshi Imamura) di Kalijati, Subang; disambut propaganda Gerakan 3A.',
        },
        {
          heading: 'Empat Serangkai Putera vs PETA',
          detail:
            'Perbedaan Peran:\n1. Putera dipimpin Empat Serangkai (Soekarno, Hatta, KHD, Mas Mansyur) di bidang sosial-politik\n2. PETA & Heiho memberi pelatihan militer tempur kepada pemuda Indonesia',
        },
        {
          heading: 'Romusha & Perlawanan Bersenjata',
          detail:
            'Tokoh Perlawanan:\n1. K.H. Zainal Mustafa di Sukamanah, Singaparna (1944)\n2. Shodancho Supriyadi memimpin pemberontakan PETA Blitar (14 Februari 1945)',
        },
        {
          heading: 'Larangan Bahasa Belanda',
          detail:
            'Dampak Budaya:\nPelarangan bahasa Belanda di ruang publik justru mempercepat penyebaran dan pembakuan Bahasa Indonesia secara nasional.',
        },
        {
          heading: 'BPUPKI, Rengasdengklok & Proklamasi',
          detail:
            'Kronologi 1945:\n1. BPUPKI merancang Pancasila dan UUD 1945\n2. Pasca Jepang menyerah pada Sekutu (15 Agt), golongan muda membawa Soekarno-Hatta ke Rengasdengklok\n3. Proklamasi Kemerdekaan RI 17 Agustus 1945',
        },
      ],
      companionNotes: [
        'Jawa Timur: Pemberontakan PETA Blitar (14 Februari 1945) dipimpin Shodancho Supriyadi; alumni PETA Sidoarjo-Surabaya kelak memperkuat BKR/TKR.',
        'Hafal wajib: Empat Serangkai Putera = Soekarno, Hatta, Ki Hadjar Dewantara, K.H. Mas Mansyur.',
      ],
      examples: [
        {
          title: 'Pemicu Pemberontakan PETA Blitar',
          caseText: 'Shodancho Supriyadi memimpin prajurit PETA memberontak pada 14 Februari 1945.',
          sasKey: 'Dipicu kepedihan melihat derita rakyat dan pekerja romusha akibat kekejaman Jepang.',
        },
        {
          title: 'Taktik Kooperatif Putera',
          caseText: 'Soekarno–Hatta bersedia memimpin Putera di bawah pengawasan militer Jepang.',
          sasKey: 'Memanfaatkan fasilitas radio dan rapat resmi untuk menanamkan semangat kemerdekaan.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 3',
      goldenRuleText: '8 Mar 1942 = Kalijati | Putera = Empat Serangkai | Militer = Seinendan-Keibodan-Heiho-PETA | 14 Feb 1945 = PETA Blitar.',
    },
  ],
  quickReviewPoints: [
    'Berpikir Sejarah: Diakronik/Kronologis (memanjang dalam waktu), Sinkronik (meluas dalam ruang 1 zaman), serta Kausalitas.',
    'VOC (1602–1799) memegang Hak Oktroi; Daendels bangun Jalan Pos; Raffles terapkan Landrent; Tanam Paksa dikritik Multatuli; Politik Etis = Irigasi-Migrasi-Edukasi.',
    'Perlawanan pra-1908 (Pattimura, Padri, Diponegoro, Bali, Banjar, Aceh) masih kedaerahan dan bergantung tokoh.',
    'Budi Utomo (20 Mei 1908), Indische Partij (Tiga Serangkai), PI & PNI (non-kooperatif), serta GAPI (Indonesia Berparlemen).',
    'Sumpah Pemuda (28 Okt 1928) & Kongres Perempuan I (22 Des 1928) menyatukan gerakan pemuda dan perempuan.',
    '8 Maret 1942 Kapitulasi Kalijati; PETA/Heiho latih militer; Romusha picu PETA Blitar; BPUPKI/Rengasdengklok antar ke Proklamasi.',
  ],
  coreRules: [
    { title: 'Berpikir Sejarah & Politik Etis', formula: 'Diakronik (Waktu) | Sinkronik (Ruang) | Etis: Irigasi-Migrasi-Edukasi' },
    { title: 'Tiga vs Empat Serangkai', formula: '3S IP: Setiabudi-Tjipto-Suwardi | 4S Putera: Soekarno-Hatta-KHD-Mas Mansyur' },
    { title: 'Tanggal Kunci Pergerakan', formula: '20 Mei 1908 (BU) | 28 Okt 1928 (SP) | 22 Des 1928 (KPI I) | 8 Mar 1942 (Kalijati)' },
    { title: 'Organisasi Masa Jepang', formula: 'Politik: 3A-Putera-Hokokai | Militer: Seinendan-Keibodan-Fujinkai-Heiho-PETA' },
  ],
  sasTips: [
    'Bedakan "Eduard Douwes Dekker (Multatuli)" penulis Max Havelaar dengan "Ernest Douwes Dekker (Setiabudi)" pendiri Indische Partij.',
    'Bandingkan perjuangan Pra-1908 (fisik, lokal, tokoh karismatik) vs Pasca-1908 (organisasi modern, terpelajar, nasional).',
    'Cermati perbedaan organisasi semi-militer (Seinendan/Keibodan/Fujinkai) vs militer tempur resmi (Heiho/PETA).',
    'Hafalkan tahun & lokasi kunci: Kalijati Subang (1942), Singaparna (1944), PETA Blitar (Feb 1945), Rengasdengklok (Agt 1945).',
  ],
  officialSources: [
    {
      title: 'Sejarah untuk SMA/MA/SMK/MAK Kelas XI (Edisi Revisi)',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Martina Safitry, Indah Wahyu Puji Utami & Wahyu Djoko Sulistyo)',
      description: 'Buku siswa resmi Edisi Revisi Kurikulum Merdeka (TA 2026–2027) materi kolonialisme, pergerakan kebangsaan, hingga pendudukan Jepang.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Portal Arsip & Sejarah Nasional Indonesia',
      publisher: 'Arsip Nasional Republik Indonesia (ANRI)',
      description: 'Dokumentasi resmi sejarah pergerakan kebangsaan, Sumpah Pemuda 1928, dan naskah perjuangan bangsa.',
      url: 'https://anri.go.id',
    },
    {
      title: 'Skola Kompas — Rangkuman & Prediksi Soal Sejarah Kelas XI',
      publisher: 'Kompas.com Skola',
      description: 'Artikel pendamping terpercaya mengenai berpikir sejarah, VOC, Tanam Paksa, Politik Etis, Sumpah Pemuda, dan masa Jepang.',
      url: 'https://www.kompas.com/skola',
    },
    {
      title: 'Zenius & Ruangguru — Pendalaman CP/ATP Sejarah Fase F',
      publisher: 'Zenius Education & Ruangguru Indonesia',
      description: 'Materi ringkas kronologi pergerakan nasional, konsep diakronik-sinkronik, dan latihan soal evaluasi SAS.',
      url: 'https://www.zenius.net',
    },
  ],
  questions: [
    {
      id: 'sej-q1',
      chapterId: 'sej-bab-1',
      chapterTitle: 'Kolonialisme dan Perlawanan Bangsa Indonesia',
      prompt: 'Peristiwa sejarah di Eropa pada tahun 1453 yang mendorong bangsa Portugis dan Spanyol mencari jalur pelayaran langsung ke Nusantara adalah ....',
      options: [
        'Jatuhnya Konstantinopel ke tangan Turki Utsmani',
        'Terbukanya Terusan Suez di wilayah Mesir',
        'Berakhirnya Perang Dunia Pertama di Eropa',
        'Penandatanganan Perjanjian Giyanti di Jawa',
      ],
      correctIndex: 0,
      explanation: 'Dikuasainya Konstantinopel oleh Turki Utsmani tahun 1453 memutus jalur perdagangan rempah Eropa menuju Asia sehingga memicu penjelajahan samudra.',
    },
    {
      id: 'sej-q2',
      chapterId: 'sej-bab-1',
      chapterTitle: 'Kolonialisme dan Perlawanan Bangsa Indonesia',
      prompt: 'Tindakan VOC menebang tanaman cengkih dan pala milik rakyat Maluku secara paksa agar produksi terbatas dan harga rempah tetap tinggi disebut ....',
      options: ['Hak Oktroi', 'Hak Ekstirpasi', 'Kerja Rodi', 'Contingenten'],
      correctIndex: 1,
      explanation: 'Hak Ekstirpasi adalah kewenangan VOC memusnahkan tanaman rempah berlebih di Maluku untuk mempertahankan monopoli dan mengendalikan harga.',
    },
    {
      id: 'sej-q3',
      chapterId: 'sej-bab-1',
      chapterTitle: 'Kolonialisme dan Perlawanan Bangsa Indonesia',
      prompt: 'Faktor internal utama yang menyebabkan kebangkrutan dan pembubaran VOC pada tanggal 31 Desember 1799 adalah ....',
      options: [
        'Larangan perdagangan rempah di seluruh pasar Eropa',
        'Menurunnya minat masyarakat dunia terhadap lada Nusantara',
        'Meluasnya praktik korupsi pegawai dan beban biaya perang',
        'Seluruh kapal dagang VOC tenggelam akibat badai samudra',
      ],
      correctIndex: 2,
      explanation: 'VOC mengalami defisit keuangan parah akibat korupsi pejabatnya, pembagian dividen tidak wajar, serta biaya perang menghadapi perlawanan rakyat.',
    },
    {
      id: 'sej-q4',
      chapterId: 'sej-bab-1',
      chapterTitle: 'Kolonialisme dan Perlawanan Bangsa Indonesia',
      prompt: 'Perhatikan tabel tokoh dan perlawanan kedaerahan terhadap kolonial Belanda berikut ini.',
      questionTable: {
        title: 'Perbandingan Perlawanan Daerah Abad XIX',
        headers: ['Nama Perang', 'Tokoh Pemimpin', 'Taktik / Peristiwa Penting'],
        rows: [
          ['Perang Maluku (1817)', 'Pattimura & Martha Christina Tiahahu', 'Merebut Benteng Duurstede di Saparua'],
          ['Perang Padri (1821–1837)', 'Tuanku Imam Bonjol', 'Persatuan Kaum Padri dan Adat setelah Plakat Panjang'],
          ['Perang Jawa (1825–1830)', 'Pangeran Diponegoro', 'Perang gerilya dibendung taktik Benteng Stelsel'],
          ['Perang Aceh (1873–1904)', 'Teuku Umar & Cut Nyak Dien', 'Rekomendasi strategi Snouck Hurgronje bagi Belanda'],
        ],
      },
      options: [
        'Benteng Duurstede berhasil direbut pasukan Tuanku Imam Bonjol',
        'Snouck Hurgronje merancang taktik Belanda di Perang Maluku',
        'Plakat Panjang menjadi pemicu awal pecahnya Perang Jawa',
        'Benteng Stelsel dipakai Belanda mempersempit gerak Diponegoro',
      ],
      correctIndex: 3,
      explanation: 'Jenderal De Kock menerapkan taktik Benteng Stelsel (mendirikan benteng di tiap wilayah yang dikuasai) untuk mempersempit ruang gerilya Pangeran Diponegoro.',
    },
    {
      id: 'sej-q5',
      chapterId: 'sej-bab-1',
      chapterTitle: 'Kolonialisme dan Perlawanan Bangsa Indonesia',
      prompt: 'Latar belakang diterapkannya Sistem Tanam Paksa (Cultuurstelsel) oleh Gubernur Jenderal Johannes van den Bosch pada tahun 1830 adalah ....',
      options: [
        'Kas negara Belanda kosong akibat Perang Jawa dan Belgia',
        'Keinginan pemerintah kolonial menyejahterakan petani desa',
        'Permintaan raja-raja Nusantara untuk mengganti jenis tanaman',
        'Kelebihan anggaran pendapatan pemerintah Hindia Belanda',
      ],
      correctIndex: 0,
      explanation: 'Belanda terlilit utang berat akibat membiayai Perang Diponegoro (1825-1830) dan Perang Kemerdekaan Belgia sehingga mengeksploitasi Jawa lewat Tanam Paksa.',
    },
    {
      id: 'sej-q6',
      chapterId: 'sej-bab-1',
      chapterTitle: 'Kolonialisme dan Perlawanan Bangsa Indonesia',
      prompt: 'Karya sastra berjudul "Max Havelaar" yang membongkar penderitaan rakyat Lebak akibat penyimpangan Tanam Paksa dan kerja wajib ditulis oleh ....',
      options: [
        'Conrad Theodor van Deventer',
        'Eduard Douwes Dekker (Multatuli)',
        'Pieter Both van Amersfoort',
        'Herman Willem Daendels',
      ],
      correctIndex: 1,
      explanation: 'Eduard Douwes Dekker dengan nama pena Multatuli menulis novel Max Havelaar (1860) yang menggugah opini publik di Belanda terhadap kekejaman Cultuurstelsel.',
    },
    {
      id: 'sej-q7',
      chapterId: 'sej-bab-1',
      chapterTitle: 'Kolonialisme dan Perlawanan Bangsa Indonesia',
      prompt: 'Isi program Trilogi Van Deventer dalam Politik Etis (1901) yang kelak paling berperan mendorong lahirnya kesadaran pergerakan nasional adalah bidang ....',
      options: [
        'Irigasi pembangunan bendungan perkebunan',
        'Migrasi pemindahan tenaga kerja ke luar Jawa',
        'Edukasi yang melahirkan kaum terpelajar bumiputera',
        'Militerisasi seluruh pemuda desa menjadi prajurit',
      ],
      correctIndex: 2,
      explanation: 'Program Edukasi dalam Politik Etis membuka akses sekolah Barat bagi sebagian bumiputera yang melahirkan kaum intelektual pelopor kebangkitan nasional.',
    },
    {
      id: 'sej-q8',
      chapterId: 'sej-bab-1',
      chapterTitle: 'Kolonialisme dan Perlawanan Bangsa Indonesia',
      prompt: 'Mengapa sebagian besar perlawanan bersenjata bangsa Indonesia sebelum tahun 1908 mengalami kegagalan meski rakyat bertempur gagah berani?',
      options: [
        'Rakyat Indonesia menolak bekerja sama dengan ulama setempat',
        'Pasukan kolonial memiliki jumlah penduduk jauh lebih banyak',
        'Seluruh pemimpin daerah memilih berdamai tanpa syarat',
        'Perjuangan masih bersifat kedaerahan dan bergantung tokoh',
      ],
      correctIndex: 3,
      explanation: 'Perlawanan pra-1908 belum terkoordinasi secara nasional (bersifat lokal/kedaerahan) dan melemah ketika pemimpinnya tertangkap atau gugur.',
    },
    {
      id: 'sej-q9',
      chapterId: 'sej-bab-1',
      chapterTitle: 'Kolonialisme dan Perlawanan Bangsa Indonesia',
      prompt: 'Kebijakan pemerintah kolonial Belanda yang memungut pajak tanah rakyat serta menyewakan tanah kepada pihak swasta asing pasca-1870 menandai dimulainya era ....',
      options: [
        'Liberalisme ekonomi dan Undang-Undang Agraria 1870',
        'Monopoli dagang mutlak perusahaan VOC',
        'Penghapusan seluruh perkebunan ekspor di Sumatra',
        'Kembalinya sistem barter di seluruh pelabuhan Jawa',
      ],
      correctIndex: 0,
      explanation: 'Setelah Tanam Paksa dihapus, UU Agraria 1870 dan UU Gula membuka pintu bagi modal swasta asing (era Politik Pintu Terbuka / Liberal).',
    },
    {
      id: 'sej-q10',
      chapterId: 'sej-bab-1',
      chapterTitle: 'Kolonialisme dan Perlawanan Bangsa Indonesia',
      prompt: 'Dalam Perang Aceh, sarjana orientalis Belanda Dr. Snouck Hurgronje menyarankan taktik agar pemerintah kolonial ....',
      options: [
        'Mengirim seluruh pasukan tanpa berunding dengan pemimpin adat',
        'Merangkul kaum Uleebalang dan menindak keras kaum ulama',
        'Menyerahkan seluruh wilayah pesisir utara kepada Kesultanan Aceh',
        'Memindahkan ibu kota Hindia Belanda dari Batavia ke Banda Aceh',
      ],
      correctIndex: 1,
      explanation: 'Snouck Hurgronje dalam karyanya De Atjehers menyarankan memecah persatuan Aceh dengan mendekati bangsawan (Uleebalang) dan memerangi ulama militan.',
    },
    {
      id: 'sej-q11',
      chapterId: 'sej-bab-2',
      chapterTitle: 'Pergerakan Kebangsaan Indonesia (1908–1942)',
      prompt: 'Organisasi pergerakan modern pertama yang didirikan mahasiswa STOVIA pada 20 Mei 1908 dan diperingati sebagai Hari Kebangkitan Nasional adalah ....',
      options: ['Sarekat Islam', 'Indische Partij', 'Budi Utomo', 'Taman Siswa'],
      correctIndex: 2,
      explanation: 'Budi Utomo didirikan pada 20 Mei 1908 oleh dr. Soetomo dkk. atas gagasan dr. Wahidin Sudirohusodo sebagai organisasi modern pertama di Indonesia.',
    },
    {
      id: 'sej-q12',
      chapterId: 'sej-bab-2',
      chapterTitle: 'Pergerakan Kebangsaan Indonesia (1908–1942)',
      prompt: 'Tujuan utama Haji Samanhudi mendirikan Sarekat Dagang Islam (SDI) di Surakarta pada tahun 1911 sebelum berkembang menjadi Sarekat Islam adalah ....',
      options: [
        'Mendirikan pasukan tentara bersenjata di seluruh Jawa Tengah',
        'Menggantikan seluruh kurikulum pesantren dengan bahasa Belanda',
        'Menghapuskan pajak ekspor gula milik perusahaan swasta Eropa',
        'Menghimpun kekuatan pedagang batik pribumi agar mampu bersaing',
      ],
      correctIndex: 3,
      explanation: 'SDI lahir sebagai wadah solidaritas pedagang Islam pribumi (khususnya pengusaha batik di Solo) untuk memperkuat daya saing ekonomi terhadap pedagang Tionghoa dan monopoli kolonial.',
    },
    {
      id: 'sej-q13',
      chapterId: 'sej-bab-2',
      chapterTitle: 'Pergerakan Kebangsaan Indonesia (1908–1942)',
      prompt: 'Ciri khas utama Indische Partij yang didirikan Tiga Serangkai pada tahun 1912 dibandingkan organisasi pergerakan lainnya pada masa itu adalah ....',
      options: [
        'Partai politik pertama yang terang-terangan menuntut kemerdekaan',
        'Organisasi keagamaan yang hanya berfokus membangun rumah sakit',
        'Perkumpulan pelajar daerah yang menolak membahas soal politik',
        'Lembaga kesenian istana yang bekerja sama dengan Gubernur Jenderal',
      ],
      correctIndex: 0,
      explanation: 'Indische Partij merupakan organisasi politik murni pertama yang secara terbuka menuntut kemerdekaan Hindia ("Indie los van Holland") dan bersifat inklusif lintas ras.',
    },
    {
      id: 'sej-q14',
      chapterId: 'sej-bab-2',
      chapterTitle: 'Pergerakan Kebangsaan Indonesia (1908–1942)',
      prompt: 'Perhatikan tabel organisasi pergerakan nasional berikut untuk mengidentifikasi corak perjuangannya.',
      questionTable: {
        title: 'Klasifikasi Organisasi Pergerakan Kebangsaan',
        headers: ['Organisasi', 'Tokoh Penggerak', 'Asas / Bidang Gerak'],
        rows: [
          ['Perhimpunan Indonesia', 'Mohammad Hatta, Ali Sastroamidjojo', 'Non-kooperasi & diplomasi internasional'],
          ['Taman Siswa (1922)', 'Ki Hadjar Dewantara', 'Pendidikan kebangsaan ("Ing Ngarsa Sung Tulada")'],
          ['Muhammadiyah (1912)', 'K.H. Ahmad Dahlan', 'Pembaruan pendidikan, sosial & kesehatan'],
          ['Nahdlatul Ulama (1926)', 'K.H. Hasyim Asy’ari', 'Penguatan pesantren & keutuhan Ahlussunnah'],
        ],
      },
      options: [
        'Perhimpunan Indonesia bersikap kooperatif penuh terhadap Belanda',
        'Taman Siswa bergerak memajukan pendidikan nasional secara mandiri',
        'Muhammadiyah berfokus mendirikan partai militer bawah tanah',
        'Nahdlatul Ulama didirikan di Amsterdam pada tahun 1922',
      ],
      correctIndex: 1,
      explanation: 'Ki Hadjar Dewantara mendirikan Perguruan Nasional Taman Siswa pada 3 Juli 1922 di Yogyakarta untuk mendidik rakyat merdeka tanpa bergantung subsidi kolonial.',
    },
    {
      id: 'sej-q15',
      chapterId: 'sej-bab-2',
      chapterTitle: 'Pergerakan Kebangsaan Indonesia (1908–1942)',
      prompt: 'Alasan organisasi pergerakan seperti PNI dan Perhimpunan Indonesia memilih strategi non-kooperasi pada akhir dekade 1920-an adalah ....',
      options: [
        'Mereka dilarang menggunakan bahasa Indonesia dalam rapat anggota',
        'Jumlah kursi perwakilan rakyat di Belanda dinilai sudah terlalu banyak',
        'Mereka meyakini kemerdekaan hanya diraih lewat kekuatan sendiri',
        'Pemerintah kolonial sudah menjanjikan kemerdekaan tahun 1930',
      ],
      correctIndex: 2,
      explanation: 'Asas non-kooperasi menolak duduk dalam dewan bentukan kolonial (Volksraad) karena meyakini kemerdekaan harus diperjuangkan melalui kemandirian bangsa sendiri.',
    },
    {
      id: 'sej-q16',
      chapterId: 'sej-bab-2',
      chapterTitle: 'Pergerakan Kebangsaan Indonesia (1908–1942)',
      prompt: 'Tokoh yang memimpin jalannya Kongres Pemuda II tanggal 27–28 Oktober 1928 di Batavia sekaligus menjadi ketua rapat saat ikrar Sumpah Pemuda dibacakan adalah ....',
      options: [
        'Wage Rudolf Supratman',
        'Mohammad Yamin',
        'Dr. Wahidin Sudirohusodo',
        'Sugondo Djojopuspito',
      ],
      correctIndex: 3,
      explanation: 'Kongres Pemuda II diketuai oleh Sugondo Djojopuspito (dari PPPI), sekretarisnya Mohammad Yamin, sedangkan W.R. Supratman memperdengarkan lagu Indonesia Raya.',
    },
    {
      id: 'sej-q17',
      chapterId: 'sej-bab-2',
      chapterTitle: 'Pergerakan Kebangsaan Indonesia (1908–1942)',
      prompt: 'Peristiwa penting dalam bidang budaya dan kesetaraan gender yang berlangsung pada 22 Desember 1928 di Yogyakarta dan kemudian ditetapkan sebagai Hari Ibu Nasional adalah ....',
      options: [
        'Kongres Perempuan Indonesia I',
        'Kongres Bahasa Indonesia Pertama',
        'Pembentukan Partai Nasional Indonesia',
        'Peluncuran Surat Kabar Medan Prijaji',
      ],
      correctIndex: 0,
      explanation: 'Kongres Perempuan Indonesia I pada 22–25 Desember 1928 di Yogyakarta menyatukan berbagai organisasi perempuan dalam memperjuangkan pendidikan dan hak perempuan.',
    },
    {
      id: 'sej-q18',
      chapterId: 'sej-bab-2',
      chapterTitle: 'Pergerakan Kebangsaan Indonesia (1908–1942)',
      prompt: 'Pidato pembelaan berjudul "Indonesia Menggugat" disampaikan di hadapan Landraad Bandung pada tahun 1930 oleh ....',
      options: [
        'Mohammad Hatta',
        'Ir. Soekarno',
        'Sutan Sjahrir',
        'Tan Malaka',
      ],
      correctIndex: 1,
      explanation: 'Ketika ditangkap akibat aktivitas politik PNI, Ir. Soekarno membacakan pledoi monumental "Indonesia Menggugat" (Indonesië Klaagt Aan) di pengadilan Bandung, sedangkan Hatta membacakan "Indonesia Merdeka" di Den Haag.',
    },
    {
      id: 'sej-q19',
      chapterId: 'sej-bab-2',
      chapterTitle: 'Pergerakan Kebangsaan Indonesia (1908–1942)',
      prompt: 'Penggunaan pers oleh tokoh pergerakan seperti Tirto Adhi Soerjo melalui surat kabar "Medan Prijaji" berperan sangat vital karena ....',
      options: [
        'Menjadi tempat iklan produk perkebunan Belanda semata',
        'Membatasi informasi politik hanya untuk kalangan bangsawan',
        'Menyebarluaskan gagasan persatuan dan kritik terhadap penjajahan',
        'Menggantikan peran sekolah dasar di seluruh pedesaan Jawa',
      ],
      correctIndex: 2,
      explanation: 'Tirto Adhi Soerjo (Bapak Pers Nasional) menjadikan Medan Prijaji sebagai corong suara rakyat pribumi untuk membangun kesadaran kebangsaan dan mengkritik kesewenang-wenangan kolonial.',
    },
    {
      id: 'sej-q20',
      chapterId: 'sej-bab-2',
      chapterTitle: 'Pergerakan Kebangsaan Indonesia (1908–1942)',
      prompt: 'Setelah organisasi non-kooperatif banyak dibubarkan pada dekade 1930-an, gabungan partai-partai politik Indonesia membentuk GAPI (Gabungan Politik Indonesia, 1939) dengan tuntutan terkenal yaitu ....',
      options: [
        'Menghapus seluruh sistem pendidikan modern di kota besar',
        'Menyerahkan seluruh wilayah Kalimantan kepada Inggris',
        'Memperpanjang masa kerja Volksraad tanpa pemilihan',
        'Indonesia Berparlemen sebagai wujud pemerintahan sendiri',
      ],
      correctIndex: 3,
      explanation: 'GAPI yang diprakarsai oleh Mohammad Husni Thamrin dkk. melancarkan aksi "Indonesia Berparlemen" menuntut parlemen sejati yang bertanggung jawab kepada rakyat.',
    },
    {
      id: 'sej-q21',
      chapterId: 'sej-bab-3',
      chapterTitle: 'Pendudukan Jepang & Akar Kebangsaan Menuju Kemerdekaan',
      prompt: 'Berakhirnya kekuasaan kolonial Belanda di Indonesia dan dimulainya pendudukan militer Jepang secara resmi ditandai dengan penandatanganan ....',
      options: [
        'Kapitulasi Kalijati pada 8 Maret 1942',
        'Perjanjian Bongaya pada tahun 1667',
        'Perjanjian Renville di atas kapal perang',
        'Konferensi Meja Bundar di Den Haag',
      ],
      correctIndex: 0,
      explanation: 'Pada 8 Maret 1942 di Kalijati, Subang, Letjen Ter Poorten mewakili Belanda menyerah tanpa syarat kepada Panglima Tentara ke-16 Jepang Letjen Hitoshi Imamura.',
    },
    {
      id: 'sej-q22',
      chapterId: 'sej-bab-3',
      chapterTitle: 'Pendudukan Jepang & Akar Kebangsaan Menuju Kemerdekaan',
      prompt: 'Pada awal kedatangannya, Jepang berupaya menarik simpati rakyat Indonesia melalui semboyan Gerakan 3A yang berisi ....',
      options: [
        'Jepang Pelindung, Pembebas, dan Penjaga Tanah Air',
        'Jepang Pemimpin, Pelindung, dan Cahaya Asia',
        'Jepang Saudara, Guru, dan Sahabat Nusantara',
        'Jepang Raja, Pahlawan, dan Pembangun Asia',
      ],
      correctIndex: 1,
      explanation: 'Gerakan 3A mengusung propaganda Nippon Cahaya Asia, Nippon Pelindung Asia, dan Nippon Pemimpin Asia.',
    },
    {
      id: 'sej-q23',
      chapterId: 'sej-bab-3',
      chapterTitle: 'Pendudukan Jepang & Akar Kebangsaan Menuju Kemerdekaan',
      prompt: 'Perhatikan tabel dampak kebijakan Jepang berikut untuk menganalisis perubahan sosial budaya masyarakat.',
      questionTable: {
        title: 'Evaluasi Kebijakan Masa Pendudukan Jepang (1942–1945)',
        headers: ['Lembaga / Kebijakan', 'Tujuan Awal Jepang', 'Manfaat Balik bagi Indonesia'],
        rows: [
          ['Putera', 'Memobilisasi rakyat membantu perang Pasifik', 'Media propaganda kemerdekaan oleh Empat Serangkai'],
          ['PETA', 'Membentuk pasukan pembantu pertahanan Jawa', 'Kader prajurit & perwira cikal bakal TNI'],
          ['Pelarangan Bahasa Belanda', 'Menghapus pengaruh budaya kolonial Barat', 'Bahasa Indonesia meluas sebagai bahasa resmi'],
        ],
      },
      options: [
        'PETA dibubarkan rakyat sebelum melatih perwira lokal',
        'Putera dipimpin perwira militer Belanda di Jakarta',
        'Pelarangan bahasa Belanda memperkuat posisi bahasa Indonesia',
        'Kebijakan Jepang hanya berdampak negatif tanpa warisan institusi',
      ],
      correctIndex: 2,
      explanation: 'Dilarangnya bahasa Belanda membuat bahasa Indonesia dipakai luas di sekolah, kantor, dan surat kabar, mempercepat konsolidasi bahasa nasional.',
    },
    {
      id: 'sej-q24',
      chapterId: 'sej-bab-3',
      chapterTitle: 'Pendudukan Jepang & Akar Kebangsaan Menuju Kemerdekaan',
      prompt: 'Pemberontakan bersenjata tentara Pembela Tanah Air (PETA) di Blitar pada 14 Februari 1945 dipimpin oleh ....',
      options: [
        'K.H. Zainal Mustafa',
        'Tengku Abdul Jalil',
        'Jenderal Sudirman',
        'Shodancho Supriyadi',
      ],
      correctIndex: 3,
      explanation: 'Shodancho Supriyadi memimpin perlawanan PETA di Blitar karena tidak tega melihat penderitaan berat rakyat pekerja paksa (romusha).',
    },
    {
      id: 'sej-q25',
      chapterId: 'sej-bab-3',
      chapterTitle: 'Pendudukan Jepang & Akar Kebangsaan Menuju Kemerdekaan',
      prompt: 'Salah satu pemicu perlawanan ulama dan santri Sukamanah, Singaparna pimpinan K.H. Zainal Mustafa tahun 1944 terhadap tentara Jepang adalah ....',
      options: [
        'Penolakan terhadap kewajiban seikerei dan penindasan romusha',
        'Perselisihan mengenai penentuan jadwal panen kopi di Priangan',
        'Keinginan mengembalikan kekuasaan Gubernur Jenderal Belanda',
        'Pelarangan pembukaan lahan pertanian padi di seluruh Jawa Barat',
      ],
      correctIndex: 0,
      explanation: 'K.H. Zainal Mustafa menolak keras kewajiban seikerei (membungkuk ke arah matahari terbit menghormati Kaisar Jepang) yang bertentangan dengan akidah Islam serta menentang romusha.',
    },
    {
      id: 'sej-q26',
      chapterId: 'sej-bab-3',
      chapterTitle: 'Pendudukan Jepang & Akar Kebangsaan Menuju Kemerdekaan',
      prompt: 'Badan bentukan Jepang pada awal tahun 1945 yang bertugas menyelidiki dan mempersiapkan dasar negara serta rancangan konstitusi Indonesia merdeka adalah ....',
      options: [
        'Jawa Hokokai (Barisan Kebaktian)',
        'BPUPKI (Dokuritsu Junbi Cosakai)',
        'Chuo Sangi In (Dewan Pertimbangan)',
        'Kempeitai (Polisi Militer Jepang)',
      ],
      correctIndex: 1,
      explanation: 'BPUPKI (Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan Indonesia) dibentuk Maret 1945 dan diketuai dr. Radjiman Wedyodiningrat untuk merumuskan dasar negara & UUD.',
    },
    {
      id: 'sej-q27',
      chapterId: 'sej-bab-3',
      chapterTitle: 'Pendudukan Jepang & Akar Kebangsaan Menuju Kemerdekaan',
      prompt: 'Mengapa tokoh pergerakan nasional seperti Ir. Soekarno dan Drs. Mohammad Hatta memilih jalur kooperatif memimpin Putera pada masa pendudukan Jepang?',
      options: [
        'Karena mereka meyakini Jepang tidak akan kalah dalam perang',
        'Karena mereka dilarang berkomunikasi dengan masyarakat pedesaan',
        'Untuk memanfaatkan jaringan komunikasi membina kesadaran merdeka',
        'Untuk memperoleh hadiah jabatan permanen di Tokyo setelah perang',
      ],
      correctIndex: 2,
      explanation: 'Soekarno-Hatta memakai strategi kooperatif taktis agar tetap memiliki panggung legal dan akses radio untuk menumbuhkan nasionalisme rakyat.',
    },
    {
      id: 'sej-q28',
      chapterId: 'sej-bab-3',
      chapterTitle: 'Pendudukan Jepang & Akar Kebangsaan Menuju Kemerdekaan',
      prompt: 'Perbedaan mendasar antara kebijakan eksploitasi ekonomi pada masa Tanam Paksa Belanda dengan masa Pendudukan Jepang adalah ....',
      options: [
        'Belanda mewajibkan kerja paksa sedangkan Jepang melarang pajak hasil bumi',
        'Jepang hanya mengambil rempah Maluku sedangkan Belanda mengambil minyak bumi',
        'Belanda menyerahkan seluruh lahan kepada petani sedangkan Jepang membaginya',
        'Jepang memobilisasi total bahan pangan, besi, dan romusha untuk perang',
      ],
      correctIndex: 3,
      explanation: 'Ekonomi perang Jepang menerapkan mobilisasi total atas hasil bumi (setoran padi), logam, dan tenaga manusia (romusha) untuk menyokong Perang Asia Timur Raya.',
    },
    {
      id: 'sej-q29',
      chapterId: 'sej-bab-3',
      chapterTitle: 'Pendudukan Jepang & Akar Kebangsaan Menuju Kemerdekaan',
      prompt: 'Organisasi militer dan semi-militer bentukan Jepang seperti PETA, Heiho, Seinendan, dan Keibodan secara tidak langsung berkontribusi pada Revolusi Kemerdekaan 1945 karena ....',
      options: [
        'Melatih keterampilan tempur dan kepemimpinan bagi pemuda Indonesia',
        'Menyediakan pesawat tempur modern bagi seluruh desa di Nusantara',
        'Menjadikan tentara Belanda sekutu tetap bagi pasukan desa',
        'Menghapuskan peran diplomasi tokoh sipil dalam kabinet pertama',
      ],
      correctIndex: 0,
      explanation: 'Pelatihan militer di PETA dan organisasi pemuda memberi bekal keterampilan senjata, strategi komando, dan kepemimpinan bagi para pendiri TNI seperti Jenderal Sudirman.',
    },
    {
      id: 'sej-q30',
      chapterId: 'sej-bab-3',
      chapterTitle: 'Pendudukan Jepang & Akar Kebangsaan Menuju Kemerdekaan',
      prompt: 'Pelajaran paling berharga bagi generasi muda IPS Kelas XI dari rangkaian sejarah mulai masa VOC hingga pergerakan nasional 1908–1945 adalah ....',
      options: [
        'Kemajuan bangsa cukup mengandalkan kekayaan sumber daya alam',
        'Persatuan nasional dan pendidikan adalah kunci kedaulatan bangsa',
        'Perjuangan kedaerahan tanpa koordinasi selalu lebih efektif',
        'Ketergantungan terhadap kekuatan asing menjamin kemakmuran tetap',
      ],
      correctIndex: 1,
      explanation: 'Sejarah membuktikan Nusantara mudah dijajah saat terpecah-belah kedaerahan, lalu bangkit menuju kemerdekaan ketika kaum terpelajar dan rakyat bersatu secara nasional.',
    },
  ],
};
