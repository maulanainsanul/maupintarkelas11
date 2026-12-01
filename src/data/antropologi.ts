import type { Subject } from '../types';

export const antropologiSubject: Subject = {
  id: 'antropologi-11',
  code: 'ANT-11',
  name: 'Antropologi (Peminatan IPS)',
  shortName: 'Antropologi',
  category: 'Peminatan IPS',
  audioLang: 'id-ID',
  texture: 'mc-tex-terracotta',
  accentHex: '#8f4734',
  bookRef: 'Okta Hadi Nurcahyono — Antropologi untuk SMA Kelas XI (Kemendikbudristek)',
  description:
    'Mengenal Pengantar Ilmu Antropologi dan cabang-cabangnya (Antropologi Fisik & Budaya, Etnografi), Kebudayaan menurut Koentjaraningrat (3 wujud & 7 unsur universal), Dinamika Kebudayaan (difusi, akulturasi, asimilasi, inovasi), serta Sistem Sosial dan Etnografi Masyarakat Nusantara.',
  chapters: [
    {
      id: 'ant-bab-1',
      number: 1,
      title: 'Pengantar Ilmu Antropologi & Ruang Lingkupnya',
      illustrationId: 'ant-cabang-antropologi',
      summary:
        'Antropologi adalah ilmu holistik tentang manusia dan kebudayaannya (anthropos = manusia, logos = ilmu) yang memadukan kajian evolusi biologis, arkeologi, linguistik, dan etnografi sosial budaya.',
      readingPassage: {
        title: 'Teks Pengantar Etnografi: "Perspektif Emik & Penemuan Fosil Manusia Jawa Timur"',
        source: 'Buku Paket Antropologi Kelas XI Kemendikbudristek (Okta Hadi Nurcahyono)',
        excerpt:
          'Kajian antropologi mencakup dimensi ragawi sekaligus budaya. Di Jawa Timur, temuan arkeologis dan paleoantropologis di sepanjang aliran Bengawan Solo dan Brantas—seperti Homo mojokertensis serta peninggalan Kerajaan Jenggala di wilayah Delta Sidoarjo—membuktikan panjangnya sejarah adaptasi manusia Nusantara.',
      },
      numberedPoints: [
        {
          heading: 'Hakikat dan Objek Kajian Antropologi',
          detail:
            'Antropologi mempelajari keanekaragaman fisik manusia dan hasil cipta, rasa, serta karsa manusia sebagai makhluk berbudaya dari masa prasejarah hingga era digital modern.',
        },
        {
          heading: 'Cabang Utama: Antropologi Fisik (Biologis) & Antropologi Budaya',
          detail:
            'Antropologi Fisik meneliti evolusi manusia (paleoantropologi) dan variasi biologis/genetik (antropologi ragawi/somatologi). Antropologi Budaya meliputi Prehistori/Arkeologi, Etnolinguistik (bahasa suku bangsa), serta Etnologi (perbandingan kebudayaan).',
        },
        {
          heading: 'Metode Penelitian Khas: Etnografi & Observasi Partisipatif',
          detail:
            'Etnografi menuntut peneliti tinggal bersama masyarakat yang diteliti dalam waktu memadai melalui pengamatan terlibat (participant observation) dan wawancara mendalam untuk memahami sudut pandang warga asli (perspektif emik vs perspektif etik peneliti).',
        },
        {
          heading: 'Sikap Relativisme Budaya (Cultural Relativism) vs Etnosentrisme',
          detail:
            'Relativisme budaya mengajarkan bahwa suatu adat istiadat harus dipahami berdasarkan konteks nilai masyarakat pemiliknya sendiri, bukan dihakimi memakai ukuran budaya pengamat (etnosentrisme).',
        },
        {
          heading: 'Pendekatan Holistik & Manfaat Terapan Antropologi',
          detail:
            'Antropologi bersifat holistik—mengaitkan aspek ekonomi, kekerabatan, bahasa, dan religi dalam satu kesatuan utuh—sehingga bermanfaat bagi perancang kebijakan pembangunan yang peka terhadap hak masyarakat adat dan kerukunan multikultural.',
        },
      ],
      companionNotes: [
        'Bekal Konteks Sidoarjo: Dalam kajian Etnolinguistik Jawa Timur, dialek Arekan yang dituturkan warga Sidoarjo-Surabaya menunjukkan keterbukaan sosial, egalitarian, dan akulturasi kosakata pesisir.',
        'Kunci soal Bab 1: Emik = memahami budaya dari sudut pandang pelaku lokal; Etik = kerangka analisis objektif peneliti dari luar.',
      ],
      visualTables: [
        {
          title: 'Pembagian Subdisiplin Ilmu Antropologi & Fokus Kajiannya',
          headers: ['Rumpun Utama', 'Subdisiplin', 'Fokus Penelitian'],
          rows: [
            ['Antropologi Fisik', 'Paleoantropologi & Somatologi', 'Fosil manusia purba & variasi ciri biologis populasi'],
            ['Antropologi Budaya', 'Arkeologi / Prehistori', 'Artefak kebudayaan masa lampau sebelum mengenal tulisan'],
            ['Antropologi Budaya', 'Etnolinguistik', 'Bahasa lokal, kosa kata budaya, dan sejarah bahasa suku bangsa'],
            ['Antropologi Budaya', 'Etnologi & Etnografi', 'Deskripsi mendalam adat, sistem kekerabatan, dan religi suku'],
          ],
        },
      ],
      examples: [
        {
          title: 'Membedakan Perspektif Emik dan Etik',
          caseText:
            'Peneliti mencatat upacara adat panen padi berdasarkan penjelasan tetua adat setempat mengenai makna simboliknya, bukan sekadar hitungan kalori panen.',
          sasKey:
            'Pemahaman dari sudut pandang pelaku budaya asli disebut pendekatan Emik, sedangkan analisis kategori ilmiah luar disebut Etik.',
        },
        {
          title: 'Penerapan Relativisme Budaya',
          caseText:
            'Saat meneliti tradisi makan bersama memakai tangan tanpa sendok pada masyarakat tertentu, seorang antropolog tidak melabelinya "terbelakang".',
          sasKey:
            'Sikap memahami makna kebersamaan adat setempat tanpa menghakimi merupakan relativisme budaya.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Metode khas Antropologi = Etnografi (observasi partisipatif). Emik = sudut pandang warga lokal; Etik = sudut pandang ilmuwan. Tolak Etnosentrisme.',
    },
    {
      id: 'ant-bab-2',
      number: 2,
      title: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      illustrationId: 'ant-wujud-budaya',
      summary:
        'Menurut Koentjaraningrat, kebudayaan hadir dalam tiga wujud (gagasan, aktivitas, artefak) dan tujuh unsur universal, serta terus berubah melalui proses difusi, akulturasi, asimilasi, dan inovasi.',
      readingPassage: {
        title: 'Bacaan Tiga Wujud Budaya: "Dari Gagasan Filosofis hingga Artefak Batik Jetis Sidoarjo"',
        source: 'Adaptasi Buku Antropologi Kelas XI Kemendikbudristek & Konteks Budaya Sidoarjo',
        excerpt:
          'Menurut Prof. Koentjaraningrat, kebudayaan memiliki tiga wujud berkesinambungan. Pada tradisi membatik di Kampung Jetis Sidoarjo (sejak abad ke-17), doa ketekunan dan simbol kesuburan agraris-maritim adalah Wujud Gagasan; proses mencanting bersama dan ritual Nyadran nelayan Balongdowo adalah Wujud Aktivitas; sedangkan kain batik motif beras utah dan bandeng-udang adalah Wujud Artefak.',
      },
      numberedPoints: [
        {
          heading: 'Tiga Wujud Kebudayaan (Koentjaraningrat)',
          detail:
            '1) Sistem Budaya (wujud ideal): nilai, norma, gagasan, dan hukum adat yang abstrak di alam pikiran. 2) Sistem Sosial (aktivitas): pola tindakan dan interaksi manusia (upacara adat, gotong royong). 3) Kebudayaan Fisik (artefak): benda nyata hasil karya manusia (rumah gadang, keris, candi, aplikasi digital).',
        },
        {
          heading: 'Tujuh Unsur Kebudayaan Universal (C. Kluckhohn / Koentjaraningrat)',
          detail:
            'Setiap masyarakat di dunia memiliki tujuh unsur: (1) Bahasa, (2) Sistem Pengetahuan, (3) Organisasi Sosial / Kekerabatan, (4) Sistem Peralatan Hidup & Teknologi, (5) Sistem Mata Pencaharian Hidup, (6) Sistem Religi, dan (7) Kesenian.',
        },
        {
          heading: 'Difusi, Akulturasi, dan Asimilasi Budaya',
          detail:
            'Difusi adalah penyebaran unsur budaya dari satu tempat ke tempat lain. Akulturasi adalah perpaduan dua kebudayaan atau lebih yang menghasilkan bentuk baru tanpa menghilangkan ciri khas budaya asli (misalnya Masjid Menara Kudus). Asimilasi adalah peleburan dua budaya yang menghilangkan ciri khas lama menjadi budaya baru yang seragam.',
        },
        {
          heading: 'Inovasi (Discovery dan Invention) serta Enkulturasi',
          detail:
            'Discovery adalah penemuan unsur/fakta baru yang sudah ada di alam; Invention adalah penerapan discovery menjadi teknologi baru yang dipakai masyarakat. Enkulturasi (pembudayaan) adalah proses individu mempelajari dan menyesuaikan pikiran serta sikapnya terhadap norma budaya sejak kecil.',
        },
        {
          heading: 'Cultural Shock, Cultural Lag & Sinkretisme Budaya',
          detail:
            'Cultural Shock (gegar budaya) terjadi saat seseorang kaget memasuki lingkungan budaya baru yang berbeda drastis. Cultural Lag (ketertinggalan budaya, William F. Ogburn) terjadi saat teknologi/budaya material berubah jauh lebih cepat daripada kesiapan norma etika masyarakat. Sinkretisme adalah perpaduan dua tradisi kepercayaan secara harmonis.',
        },
      ],
      companionNotes: [
        'Contoh Akulturasi Lokal Jawa Timur–Sidoarjo: Ornamen pada Candi Pari (Porong, 1371 M peninggalan Majapahit) dan Masjid Agung/Menara berundak di Jawa Timur memadukan teknik bata terakota lokal dengan kosmologi Nusantara.',
        'Hafalkan 7 unsur kebudayaan universal Kluckhohn/Koentjaraningrat dan bedakan Discovery (temuan ide awal) vs Invention (produk jadi yang diakui masyarakat).',
      ],
      visualTables: [
        {
          title: 'Tiga Wujud Kebudayaan & Dinamika Perubahannya',
          headers: ['Konsep', 'Sifat / Mekanisme', 'Contoh Nyata di Nusantara'],
          rows: [
            ['Wujud Gagasan (Sistem Budaya)', 'Abstrak, nilai & norma pedoman hidup', 'Falsafah Tri Hita Karana di Bali'],
            ['Wujud Aktivitas (Sistem Sosial)', 'Perilaku berpola dan teramati', 'Tradisi Ngaben, Musyawarah Nagari, Gotong Royong'],
            ['Wujud Artefak (Kebudayaan Fisik)', 'Benda konkret yang dapat disentuh', 'Rumah Tongkonan Toraja, Batik Tulis, Kapal Pinisi'],
            ['Akulturasi', 'Paduan budaya tanpa hapus identitas lama', 'Arsitektur Masjid Menara Kudus (Hindu-Jawa + Islam)'],
            ['Asimilasi', 'Peleburan budaya menjadi satu entitas baru', 'Musik dangdut modern atau pembauran adat di perkotaan'],
          ],
        },
      ],
      examples: [
        {
          title: 'Membedakan Discovery dan Invention',
          caseText:
            'Ilmuwan menemukan sifat magnet bumi (discovery), lalu merancangnya menjadi kompas pelayaran bagi pelaut (invention).',
          sasKey:
            'Discovery = penemuan gagasan/alat awal; Invention = penyempurnaan/penerapan yang diakui dan dimanfaatkan masyarakat.',
        },
        {
          title: 'Akulturasi pada Seni Bangunan Nusantara',
          caseText:
            'Atap tumpang bersusun tiga pada masjid kuno di Demak dan Banten memadukan arsitektur meru tradisional Nusantara dengan fungsi rumah ibadah Islam.',
          sasKey:
            'Karena kedua unsur budaya lama tetap terlihat dalam bentuk baru, proses ini adalah Akulturasi.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        '3 Wujud Budaya: Gagasan (pikiran) -> Aktivitas (tindakan) -> Artefak (benda). Akulturasi = ciri lama masih tampak; Asimilasi = melebur jadi baru.',
    },
    {
      id: 'ant-bab-3',
      number: 3,
      title: 'Sistem Sosial, Kekerabatan & Etnografi Masyarakat Nusantara',
      illustrationId: 'ant-etnografi-nusantara',
      summary:
        'Masyarakat Nusantara memiliki kekayaan sistem kekerabatan (patrilineal, matrilineal, bilateral), pranata adat, kearifan lokal ekologi, serta strategi merawat integrasi budaya di tengah arus globalisasi.',
      readingPassage: {
        title: 'Bacaan Etnografi Lokal: "Tradisi Nyadran Nelayan Kupang Balongdowo & Kekerabatan Bilateral"',
        source: 'Modul Pendamping Antropologi SMA Sidoarjo & Kemendikbudristek',
        excerpt:
          'Setiap menjelang bulan Ruwah (Syaban), masyarakat pesisir Balongdowo dan Kupang di Sidoarjo menggelar tradisi Nyadran laut sebagai ungkapan syukur atas rezeki hasil laut serta pengingat menjaga kebersihan muara. Sebagaimana masyarakat Jawa umumnya, keluarga di Sidoarjo menarik garis keturunan secara Bilateral (Parental) dari pihak ayah maupun ibu secara sejajar.',
      },
      numberedPoints: [
        {
          heading: 'Sistem Kekerabatan: Patrilineal, Matrilineal, dan Bilateral',
          detail:
            'Patrilineal menarik garis keturunan ayah (misalnya suku Batak, Bali, Asmat). Matrilineal menarik garis keturunan ibu (misalnya suku Minangkabau). Bilateral/Parental menarik garis keturunan kedua orang tua secara seimbang (misalnya suku Jawa, Sunda, Bugis).',
        },
        {
          heading: 'Kearifan Lokal (Local Wisdom) dalam Pengelolaan Alam',
          detail:
            'Banyak masyarakat adat Indonesia menjaga kelestarian alam lewat pranata budaya seperti sistem irigasi Subak (Bali), larangan memetik hasil laut Sasi (Maluku-Papua), dan hutan larangan/adat di Kalimantan dan Baduy.',
        },
        {
          heading: 'Pranata Sosial & Pengendalian Adat',
          detail:
            'Setiap kebudayaan memiliki pranata keluarga, ekonomi, pendidikan, hukum adat, dan religi untuk memenuhi kebutuhan pokok warganya dan menjaga keteraturan sosial.',
        },
        {
          heading: 'Globalisasi, Hibriditas Budaya & Pelestarian Identitas',
          detail:
            'Arus globalisasi memicu glokalisasi (perpaduan nilai global dan lokal) serta ancaman lunturnya bahasa ibu. Revitalisasi budaya dilakukan lewat digitalisasi arsip etnografi, festival budaya, dan penggunaan bahasa daerah di keluarga.',
        },
        {
          heading: 'Falsafah Kekerabatan Nusantara & Laporan Etnografi',
          detail:
            'Contoh pranata kekerabatan Nusantara ialah Dalihan Na Tolu pada masyarakat Batak (keseimbangan peran Hula-hula, Dongan Tubu, dan Boru) serta adat Basandi Syarak di Minangkabau. Penulisan etnografi merangkum lokasi, bahasa, mata pencaharian, kekerabatan, dan religi secara autentik dan etis.',
        },
      ],
      companionNotes: [
        'Contoh Glokalisasi Kreatif Sidoarjo: Pelaku UMKM muda di Tanggulangin dan Jetis memadukan desain tas kulit modern serta busana kasual dengan motif Batik Tulis Jetis untuk dipasarkan lewat lokapasar digital.',
        'Hafalkan perbedaan garis keturunan pada SAS: Patrilineal (Batak, Bali), Matrilineal (Minangkabau), dan Bilateral (Jawa, Sunda, Bugis).',
      ],
      visualTables: [
        {
          title: 'Ragam Sistem Kekerabatan & Kearifan Lokal Etnografi Nusantara',
          headers: ['Masyarakat / Etnis', 'Sistem Kekerabatan', 'Kearifan Lokal / Pranata Khas'],
          rows: [
            ['Minangkabau (Sumbar)', 'Matrilineal (garis ibu)', 'Harta pusaka tinggi dikelola kaum ibu; prinsip Adat Basandi Syarak'],
            ['Batak (Sumut)', 'Patrilineal (garis ayah / marga)', 'Falsafah kekerabatan Dalihan Na Tolu'],
            ['Bali', 'Patrilineal', 'Sistem irigasi adat Subak & Tri Hita Karana'],
            ['Maluku & Papua', 'Patrilineal / Beragam', 'Tradisi Sasi (jeda waktu panen laut/hutan demi kelestarian)'],
            ['Jawa & Sunda', 'Bilateral / Parental', 'Sistem gotong royong sambatan & nilai tepa selira'],
          ],
        },
      ],
      examples: [
        {
          title: 'Konservasi Ekologi Melalui Tradisi Sasi di Maluku',
          caseText:
            'Masyarakat adat memasang tanda larangan mengambil teripang atau hasil kebun selama bulan-bulan tertentu hingga musim buka sasi.',
          sasKey:
            'Tradisi Sasi adalah kearifan lokal Nusantara yang secara nyata menjaga regenerasi sumber daya laut dan hutan.',
        },
        {
          title: 'Glokalisasi di Sektor Kreatif Remaja',
          caseText:
            'Desainer muda membuat jaket hoodie modern berpotongan streetwear menggunakan kain tenun ikat Sumba dan batik kontemporer.',
          sasKey:
            'Perpaduan selera mode global dengan warisan kriya lokal ini menunjukkan proses glokalisasi yang positif.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Patrilineal = ayah (Batak, Bali); Matrilineal = ibu (Minangkabau); Bilateral = ayah & ibu (Jawa, Sunda). Subak & Sasi = kearifan lokal ekologi.',
    },
  ],
  quickReviewPoints: [
    'Antropologi memiliki dua rumpun besar: Antropologi Fisik (biologis/evolusi) dan Antropologi Budaya (arkeologi, etnolinguistik, etnologi).',
    'Etnografi mengandalkan pengamatan terlibat (observasi partisipatif) dan memahami makna budaya dari sudut pandang pelaku lokal (emik).',
    'Tiga wujud kebudayaan menurut Koentjaraningrat: Gagasan (abstrak), Aktivitas (tindakan sosial), dan Artefak (hasil karya fisik).',
    'Tujuh unsur kebudayaan universal: Bahasa, Sistem Pengetahuan, Organisasi Sosial, Peralatan Hidup/Teknologi, Mata Pencaharian, Religi, dan Kesenian.',
    'Akulturasi memadukan budaya tanpa menghilangkan jati diri budaya asal, sedangkan Asimilasi meleburkannya menjadi budaya baru.',
    'Minangkabau menganut sistem kekerabatan Matrilineal; Batak & Bali Patrilineal; Jawa & Sunda Bilateral.',
  ],
  coreRules: [
    { title: '3 Wujud Budaya', formula: 'Ide/Gagasan (Sistem Budaya) + Aktivitas (Sistem Sosial) + Artefak (Fisik)' },
    { title: '7 Unsur Universal', formula: 'Bahasa, Pengetahuan, Sosial, Teknologi, Ekonomi, Religi, Kesenian' },
    { title: 'Emik vs Etik', formula: 'Emik = pandangan warga asli | Etik = analisis konsep peneliti' },
    { title: 'Garis Keturunan', formula: 'Patrilineal (ayah) | Matrilineal (ibu) | Bilateral (keduanya)' },
  ],
  sasTips: [
    'Untuk membedakan wujud kebudayaan dalam soal cerita, tanyakan: apakah berupa aturan/konsep (Gagasan), upacara/perilaku (Aktivitas), atau benda berwujud (Artefak).',
    'Ingat perbedaan kunci Akulturasi (unsur lama masih dikenali) vs Asimilasi (melebur menghilangkan batas budaya asal).',
    'Hafalkan contoh kearifan lokal ikonik: Subak (Bali - irigasi), Sasi (Maluku/Papua - konservasi panen), Dalihan Na Tolu (Batak).',
    'Pada soal etika penelitian etnografi, selalu pilih sikap relativisme budaya (memahami sesuai konteks) dan menolak etnosentrisme.',
  ],
  officialSources: [
    {
      title: 'Antropologi untuk SMA Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Okta Hadi Nurcahyono)',
      description: 'Buku siswa resmi Kurikulum Merdeka materi pengantar antropologi, etnografi, wujud dan unsur kebudayaan, serta dinamika budaya Nusantara.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Ruang GTK — Modul Ajar Antropologi Fase F',
      publisher: 'Kemendikdasmen RI',
      description: 'Modul ajar, lembar kerja observasi etnografi sekolah, dan latihan soal SAS Antropologi SMA.',
      url: 'https://guru.kemendikdasmen.go.id',
    },
    {
      title: 'Skola Kompas — Materi Antropologi Budaya & Etnografi',
      publisher: 'Kompas.com Skola',
      description: 'Artikel populer terpercaya mengenai wujud kebudayaan Koentjaraningrat, akulturasi, asimilasi, dan sistem kekerabatan.',
      url: 'https://www.kompas.com/skola',
    },
    {
      title: 'Gramedia Literasi — Rangkuman Antropologi & Budaya Nusantara',
      publisher: 'Gramedia Literasi',
      description: 'Referensi pendamping mudah dipahami untuk cultural lag, glokalisasi, etnografi, dan kearifan lokal Nusantara.',
      url: 'https://www.gramedia.com/literasi/',
    },
  ],
  questions: [
    {
      id: 'ant-q1',
      chapterId: 'ant-bab-1',
      chapterTitle: 'Pengantar Ilmu Antropologi & Ruang Lingkupnya',
      prompt: 'Cabang ilmu antropologi yang meneliti asal-usul dan evolusi biologis manusia purba melalui temuan fosil tengkorak dan kerangka adalah ....',
      options: ['Paleoantropologi', 'Etnolinguistik', 'Etnologi terapan', 'Sosiologi hukum'],
      correctIndex: 0,
      explanation: 'Paleoantropologi merupakan subdisiplin Antropologi Fisik/Biologis yang mempelajari evolusi manusia berdasarkan fosil-fosil manusia purba.',
    },
    {
      id: 'ant-q2',
      chapterId: 'ant-bab-1',
      chapterTitle: 'Pengantar Ilmu Antropologi & Ruang Lingkupnya',
      prompt: 'Ketika melakukan penelitian etnografi di sebuah desa nelayan, peneliti ikut berlayar, tinggal di rumah warga, dan mencatat makna tradisi lokal menurut penuturan nelayan itu sendiri. Pendekatan sudut pandang warga asli ini disebut ....',
      options: ['Perspektif etik', 'Perspektif emik', 'Perspektif deduktif', 'Perspektif komersial'],
      correctIndex: 1,
      explanation: 'Pendekatan emik menjelaskan fenomena budaya berdasarkan konsep, makna, dan pandangan masyarakat pelaku budaya tersebut sendiri.',
    },
    {
      id: 'ant-q3',
      chapterId: 'ant-bab-1',
      chapterTitle: 'Pengantar Ilmu Antropologi & Ruang Lingkupnya',
      prompt: 'Mengapa sikap relativisme budaya (cultural relativism) wajib dimiliki oleh seorang peneliti antropologi saat mengkaji kebudayaan suku bangsa lain?',
      options: [
        'Agar peneliti dapat memaksakan budayanya kepada masyarakat lokal',
        'Agar peneliti tidak perlu melakukan wawancara dengan tokoh adat',
        'Agar setiap tradisi dipahami secara adil sesuai konteks nilai pemiliknya',
        'Agar seluruh tradisi unik di daerah terpencil segera dihapuskan',
      ],
      correctIndex: 2,
      explanation: 'Relativisme budaya mencegah peneliti bersikap etnosentris (menghakimi budaya lain dengan tolok ukur budayanya sendiri) sehingga analisis lebih objektif.',
    },
    {
      id: 'ant-q4',
      chapterId: 'ant-bab-1',
      chapterTitle: 'Pengantar Ilmu Antropologi & Ruang Lingkupnya',
      prompt: 'Subdisiplin antropologi budaya yang mengkaji sejarah persebaran bahasa daerah, struktur kosakata kekerabatan, serta kaitan bahasa dengan cara pandang penuturnya disebut ....',
      options: ['Arkeologi prasejarah', 'Somatologi ragawi', 'Demografi kependudukan', 'Etnolinguistik'],
      correctIndex: 3,
      explanation: 'Etnolinguistik (antropologi linguistik) mempelajari bahasa-bahasa suku bangsa dan perannya dalam kehidupan sosial-budaya.',
    },
    {
      id: 'ant-q5',
      chapterId: 'ant-bab-1',
      chapterTitle: 'Pengantar Ilmu Antropologi & Ruang Lingkupnya',
      prompt: 'Perbedaan utama antara arkeologi (prehistori) dengan etnografi dalam kajian antropologi terletak pada ....',
      options: [
        'Arkeologi mengkaji peninggalan masa lalu, etnografi mengamati masyarakat hidup',
        'Arkeologi hanya meneliti bahasa lisan, etnografi meneliti fosil dinosaurus',
        'Etnografi melarang peneliti turun langsung ke lapangan penelitian',
        'Arkeologi tidak membutuhkan bukti fisik berupa artefak kebudayaan',
      ],
      correctIndex: 0,
      explanation: 'Arkeologi merekonstruksi kebudayaan masa lampau melalui peninggalan material (artefak/ekofak), sedangkan etnografi meneliti kelompok masyarakat yang masih hidup secara langsung.',
    },
    {
      id: 'ant-q6',
      chapterId: 'ant-bab-1',
      chapterTitle: 'Pengantar Ilmu Antropologi & Ruang Lingkupnya',
      prompt: 'Teknik pengumpulan data paling khas dalam penelitian etnografi di mana peneliti turut serta dalam kegiatan sehari-hari masyarakat yang diteliti disebut ....',
      options: [
        'Eksperimen laboratorium tertutup',
        'Observasi partisipatif',
        'Kuesioner daring anonim',
        'Uji statistik regresi tunggal',
      ],
      correctIndex: 1,
      explanation: 'Observasi partisipatif (participant observation) membuat etnografer merasakan dan mengamati langsung pola budaya dari dalam komunitas.',
    },
    {
      id: 'ant-q7',
      chapterId: 'ant-bab-1',
      chapterTitle: 'Pengantar Ilmu Antropologi & Ruang Lingkupnya',
      prompt: 'Sifat kajian antropologi yang memandang kebudayaan secara menyeluruh dengan mengaitkan unsur religi, ekonomi, kekerabatan, bahasa, dan lingkungan disebut pendekatan ....',
      options: ['Parsial', 'Atomistik', 'Holistik', 'Mekanistik'],
      correctIndex: 2,
      explanation: 'Pendekatan holistik (menyeluruh) memandang berbagai aspek kehidupan manusia saling berkaitan erat satu sama lain dalam satu kesatuan budaya.',
    },
    {
      id: 'ant-q8',
      chapterId: 'ant-bab-1',
      chapterTitle: 'Pengantar Ilmu Antropologi & Ruang Lingkupnya',
      prompt: 'Manfaat praktis penerapan ilmu antropologi bagi perancang kebijakan pembangunan daerah di wilayah multikultural Indonesia adalah ....',
      options: [
        'Menyamakan seluruh bentuk rumah adat menjadi gedung bertingkat',
        'Menghilangkan peran musyawarah tokoh adat dalam tata ruang desa',
        'Mengganti seluruh upacara panen daerah dengan festival impor',
        'Memastikan program pembangunan selaras dengan kebutuhan dan adat warga',
      ],
      correctIndex: 3,
      explanation: 'Pemahaman antropologis mencegah penolakan sosial dengan merancang program pembangunan yang sensitif terhadap nilai budaya dan struktur lokal.',
    },
    {
      id: 'ant-q9',
      chapterId: 'ant-bab-2',
      chapterTitle: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      prompt: 'Menurut Koentjaraningrat, nilai gotong royong, norma kesopanan, dan konsep hukum adat yang berada dalam alam pikiran masyarakat serta bersifat abstrak termasuk wujud kebudayaan berupa ....',
      options: [
        'Sistem budaya (gagasan/ideal)',
        'Sistem sosial (aktivitas)',
        'Kebudayaan fisik (artefak)',
        'Sistem teknologi material',
      ],
      correctIndex: 0,
      explanation: 'Wujud pertama kebudayaan menurut Koentjaraningrat adalah wujud ideal (sistem budaya) berupa ide, gagasan, nilai, dan norma yang bersifat abstrak.',
    },
    {
      id: 'ant-q10',
      chapterId: 'ant-bab-2',
      chapterTitle: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      prompt: 'Perhatikan tabel contoh kebudayaan berikut untuk mengklasifikasikan wujud kebudayaan menurut Koentjaraningrat.',
      questionTable: {
        title: 'Identifikasi Tiga Wujud Kebudayaan Nusantara',
        headers: ['Nomor', 'Contoh Fenomena Budaya'],
        rows: [
          ['1', 'Falsafah hidup "Memayu Hayuning Bawana"'],
          ['2', 'Prosesi upacara adat Seren Taun di Jawa Barat'],
          ['3', 'Bangunan Rumah Adat Tongkonan di Tana Toraja'],
          ['4', 'Kain Tenun Ikat dari Nusa Tenggara Timur'],
        ],
      },
      options: [
        'Nomor 1 adalah artefak dan Nomor 3 adalah gagasan',
        'Nomor 2 adalah aktivitas sosial dan Nomor 3 adalah artefak',
        'Nomor 3 adalah sistem sosial dan Nomor 4 adalah gagasan',
        'Nomor 1 dan 2 sama-sama tergolong kebudayaan fisik',
      ],
      correctIndex: 1,
      explanation: 'Prosesi upacara (2) adalah aktivitas berpola (sistem sosial); Tongkonan (3) dan kain tenun (4) adalah benda nyata (artefak); falsafah hidup (1) adalah wujud gagasan.',
    },
    {
      id: 'ant-q11',
      chapterId: 'ant-bab-2',
      chapterTitle: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      prompt: 'Dalam kerangka tujuh unsur kebudayaan universal menurut Koentjaraningrat, cara masyarakat bertani padi di terasering, melaut menangkap ikan, maupun berdagang di pasar termasuk unsur ....',
      options: [
        'Sistem religi dan upacara',
        'Sistem pengetahuan alam',
        'Sistem mata pencaharian hidup',
        'Sistem organisasi kemasyarakatan',
      ],
      correctIndex: 2,
      explanation: 'Segala aktivitas ekonomi masyarakat untuk memenuhi kebutuhan hidup (berburu, bertani, melaut, beternak, berdagang) masuk dalam unsur Sistem Mata Pencaharian Hidup.',
    },
    {
      id: 'ant-q12',
      chapterId: 'ant-bab-2',
      chapterTitle: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      prompt: 'Bangunan Masjid Agung Demak memadukan atap tumpang bersusun tiga khas arsitektur tradisional Nusantara dengan fungsi masjid sebagai tempat ibadah umat Islam tanpa menghilangkan ciri budaya lokalnya. Proses ini disebut ....',
      options: ['Asimilasi total', 'Invasi budaya', 'Enkulturasi dini', 'Akulturasi budaya'],
      correctIndex: 3,
      explanation: 'Akulturasi terjadi ketika dua unsur kebudayaan bertemu dan berpadu menghasilkan karya baru sementara ciri khas kedua budaya asal masih tampak jelas.',
    },
    {
      id: 'ant-q13',
      chapterId: 'ant-bab-2',
      chapterTitle: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      prompt: 'Proses penyebaran unsur-unsur kebudayaan seperti teknologi tulisan, resep kuliner, atau gaya berpakaian dari satu masyarakat ke masyarakat lain melalui jalur perdagangan dan migrasi disebut ....',
      options: ['Difusi budaya', 'Isolasi kultural', 'Etnosentrisme', 'Segregasi sosial'],
      correctIndex: 0,
      explanation: 'Difusi adalah proses penyebaran unsur-unsur kebudayaan dari satu individu atau kelompok masyarakat ke masyarakat lainnya.',
    },
    {
      id: 'ant-q14',
      chapterId: 'ant-bab-2',
      chapterTitle: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      prompt: 'Sejak usia balita, seorang anak diajarkan oleh keluarga cara menyapa orang yang lebih tua dengan bahasa santun sesuai adat daerahnya. Proses pembudayaan individu sejak kecil ini dalam antropologi disebut ....',
      options: ['Asimilasi', 'Enkulturasi', 'Akulturasi', 'Penetrasi'],
      correctIndex: 1,
      explanation: 'Enkulturasi (pembudayaan) adalah proses seorang individu mempelajari dan menyesuaikan alam pikiran serta sikapnya dengan adat, norma, dan peraturan budayanya.',
    },
    {
      id: 'ant-q15',
      chapterId: 'ant-bab-2',
      chapterTitle: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      prompt: 'Perbedaan antara proses Asimilasi dengan Akulturasi dalam dinamika kebudayaan adalah ....',
      options: [
        'Akulturasi selalu dipaksakan melalui peperangan antarsuku',
        'Asimilasi hanya terjadi pada unsur bahasa tanpa seni atau kuliner',
        'Asimilasi meleburkan budaya lama hingga batas asalnya memudar',
        'Akulturasi mengharuskan kedua budaya membuang seluruh tradisinya',
      ],
      correctIndex: 2,
      explanation: 'Pada asimilasi terjadi peleburan dua kebudayaan berbeda menjadi satu budaya baru sehingga ciri khas budaya asalnya lama-kelamaan hilang/memudar.',
    },
    {
      id: 'ant-q16',
      chapterId: 'ant-bab-2',
      chapterTitle: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      prompt: 'Penemuan konsep gelombang elektromagnetik oleh ilmuwan disebut discovery, sedangkan penciptaan ponsel pintar yang siap dipakai masyarakat luas merupakan tahap ....',
      options: ['Difusi pasif', 'Enkulturasi ulang', 'Internalisasi adat', 'Invention'],
      correctIndex: 3,
      explanation: 'Invention adalah tahap penerapan dan penyempurnaan discovery menjadi produk teknologi baru yang diterima dan digunakan secara nyata oleh masyarakat.',
    },
    {
      id: 'ant-q17',
      chapterId: 'ant-bab-2',
      chapterTitle: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      prompt: 'Perhatikan tabel proses dinamika perubahan budaya berikut untuk memilih pasangan definisi dan contoh yang tepat.',
      questionTable: {
        title: 'Matriks Dinamika Kebudayaan Masyarakat',
        headers: ['Proses', 'Mekanisme', 'Contoh'],
        rows: [
          ['Akulturasi', 'Perpaduan 2 budaya tanpa hilangkan ciri asal', 'Wayang kulit bertema kisah epos India berbahasa Jawa'],
          ['Asimilasi', 'Peleburan 2 budaya membentuk identitas baru', 'Pembauran perkawinan antaretnis membentuk budaya baru'],
          ['Difusi', 'Persebaran unsur budaya antardaerah', 'Penggunaan huruf dan teknologi kertas ke berbagai negeri'],
        ],
      },
      options: [
        'Ketiga contoh pada tabel sudah tepat menggambarkan konsepnya',
        'Wayang kulit berbahasa Jawa adalah contoh asimilasi total',
        'Persebaran teknologi kertas adalah contoh enkulturasi keluarga',
        'Pembauran antaretnis di kota termasuk difusi tanpa kontak',
      ],
      correctIndex: 0,
      explanation: 'Wayang (India+Jawa masih terlihat = akulturasi), pembauran antaretnis (lebur jadi identitas baru = asimilasi), dan penyebaran kertas (difusi) semuanya tepat.',
    },
    {
      id: 'ant-q18',
      chapterId: 'ant-bab-2',
      chapterTitle: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      prompt: 'Mengapa unsur sistem peralatan hidup dan teknologi sering mengalami perubahan paling cepat dibandingkan unsur religi atau sistem kekerabatan?',
      options: [
        'Karena sistem teknologi tidak pernah dipakai dalam kehidupan sehari-hari',
        'Karena manfaat praktis dan efisiensi alat baru langsung dirasakan warga',
        'Karena unsur religi dilarang berinteraksi dengan masyarakat luar',
        'Karena bahasa daerah lebih mudah diganti daripada penggunaan ponsel',
      ],
      correctIndex: 1,
      explanation: 'Unsur budaya kebendaan dan teknologi praktis cepat diterima masyarakat karena memberikan kemudahan dan efisiensi kerja yang langsung terbukti.',
    },
    {
      id: 'ant-q19',
      chapterId: 'ant-bab-2',
      chapterTitle: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      prompt: 'Situasi ketertinggalan budaya (cultural lag) di era digital saat ini terlihat pada contoh ....',
      options: [
        'Siswa memakai komputer untuk mengerjakan tugas pelajaran sekolah',
        'Petani memanfaatkan aplikasi prakiraan cuaca sebelum masa tanam',
        'Penggunaan gawai canggih yang tidak diimbangi etika sopan santun',
        'Perajin batik menjual karyanya ke pembeli di luar provinsi',
      ],
      correctIndex: 2,
      explanation: 'Cultural lag (William F. Ogburn) terjadi ketika perubahan budaya material/teknologi melaju lebih cepat daripada kesiapan norma dan etika nonmaterial masyarakat.',
    },
    {
      id: 'ant-q20',
      chapterId: 'ant-bab-2',
      chapterTitle: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      prompt: 'Manakah di bawah ini yang TIDAK termasuk dalam tujuh unsur kebudayaan universal menurut Koentjaraningrat?',
      options: [
        'Bahasa dan sistem pengetahuan',
        'Sistem peralatan hidup dan teknologi',
        'Kesenian dan sistem religi',
        'Bentuk iklim dan jenis tanah wilayah',
      ],
      correctIndex: 3,
      explanation: 'Iklim dan jenis tanah adalah kondisi geografis alam, bukan unsur kebudayaan hasil cipta manusia.',
    },
    {
      id: 'ant-q21',
      chapterId: 'ant-bab-3',
      chapterTitle: 'Sistem Sosial, Kekerabatan & Etnografi Masyarakat Nusantara',
      prompt: 'Masyarakat Minangkabau di Sumatra Barat menarik garis keturunan dan pewarisan harta pusaka tinggi berdasarkan garis keturunan ibu, yang disebut sistem kekerabatan ....',
      options: ['Matrilineal', 'Patrilineal', 'Bilateral', 'Unilateral ayah'],
      correctIndex: 0,
      explanation: 'Sistem matrilineal menarik garis keturunan melalui pihak ibu (suku/klan diwariskan dari ibu), seperti yang dianut masyarakat adat Minangkabau.',
    },
    {
      id: 'ant-q22',
      chapterId: 'ant-bab-3',
      chapterTitle: 'Sistem Sosial, Kekerabatan & Etnografi Masyarakat Nusantara',
      prompt: 'Dalam masyarakat adat Batak di Sumatra Utara, garis keturunan (marga) ditarik melalui pihak ayah sehingga menerapkan sistem kekerabatan ....',
      options: ['Matrilineal', 'Patrilineal', 'Parental seimbang', 'Matrilokal mutlak'],
      correctIndex: 1,
      explanation: 'Sistem patrilineal menarik garis keturunan secara sepihak melalui garis ayah, seperti pewarisan marga pada masyarakat Batak dan klan di Bali.',
    },
    {
      id: 'ant-q23',
      chapterId: 'ant-bab-3',
      chapterTitle: 'Sistem Sosial, Kekerabatan & Etnografi Masyarakat Nusantara',
      prompt: 'Sistem organisasi irigasi persawahan tradisional di Bali yang memadukan aspek teknis pembagian air, gotong royong petani, dan spiritualitas Tri Hita Karana adalah ....',
      options: ['Tradisi Sasi', 'Upacara Sekaten', 'Sistem Subak', 'Pranata Panglima Laot'],
      correctIndex: 2,
      explanation: 'Subak di Bali diakui UNESCO sebagai warisan budaya dunia karena memadukan keadilan pembagian air irigasi dengan filosofi harmoni Tri Hita Karana.',
    },
    {
      id: 'ant-q24',
      chapterId: 'ant-bab-3',
      chapterTitle: 'Sistem Sosial, Kekerabatan & Etnografi Masyarakat Nusantara',
      prompt: 'Perhatikan tabel kearifan lokal pengelolaan sumber daya alam di Nusantara berikut ini.',
      questionTable: {
        title: 'Etnografi Kearifan Lokal Ekologi Indonesia',
        headers: ['Tradisi Adat', 'Daerah Asal', 'Fungsi Ekologis'],
        rows: [
          ['Sasi', 'Maluku & Papua', 'Larangan sementara memanen hasil laut/hutan agar pulih'],
          ['Panglima Laot', 'Aceh', 'Mengatur tata tertib melaut & larangan merusak karang'],
          ['Lubuk Larangan', 'Sumatra Barat & Jambi', 'Melarang penangkapan ikan di sungai tertentu hingga panen bersama'],
        ],
      },
      options: [
        'Tradisi Sasi memperbolehkan penangkapan ikan memakai bahan peledak',
        'Panglima Laot bertugas memungut pajak kendaraan bermotor di kota',
        'Lubuk Larangan merupakan adat pembangunan gedung bertingkat di desa',
        'Ketiga tradisi adat tersebut berfungsi melestarikan ekosistem berkelanjutan',
      ],
      correctIndex: 3,
      explanation: 'Sasi, Panglima Laot, dan Lubuk Larangan merupakan contoh nyata kearifan lokal Nusantara yang mengatur jeda panen dan larangan eksploitasi berlebihan.',
    },
    {
      id: 'ant-q25',
      chapterId: 'ant-bab-3',
      chapterTitle: 'Sistem Sosial, Kekerabatan & Etnografi Masyarakat Nusantara',
      prompt: 'Sistem kekerabatan bilateral (parental) yang dianut oleh masyarakat Jawa dan Sunda berarti anak ....',
      options: [
        'Menarik garis keturunan seimbang dari ayah dan ibu',
        'Hanya memiliki hubungan hukum dengan keluarga nenek',
        'Wajib memakai nama marga tunggal dari pihak paman',
        'Tidak mewarisi hak kekerabatan dari kedua orang tua',
      ],
      correctIndex: 0,
      explanation: 'Sistem bilateral/parental menempatkan hubungan kekerabatan dengan keluarga pihak ayah dan pihak ibu secara sejajar dan seimbang.',
    },
    {
      id: 'ant-q26',
      chapterId: 'ant-bab-3',
      chapterTitle: 'Sistem Sosial, Kekerabatan & Etnografi Masyarakat Nusantara',
      prompt: 'Fenomena munculnya restoran cepat saji global yang menyesuaikan menu dengan cita rasa lokal Indonesia seperti sambal matah atau rendang merupakan contoh nyata proses ....',
      options: ['Etnosentrisme radikal', 'Glokalisasi budaya', 'Segregasi geografis', 'Punahnya budaya lokal'],
      correctIndex: 1,
      explanation: 'Glokalisasi adalah adaptasi produk atau gagasan global agar selaras dengan selera, norma, dan kekhasan budaya lokal setempat.',
    },
    {
      id: 'ant-q27',
      chapterId: 'ant-bab-3',
      chapterTitle: 'Sistem Sosial, Kekerabatan & Etnografi Masyarakat Nusantara',
      prompt: 'Falsafah kekerabatan "Dalihan Na Tolu" pada masyarakat Batak mengatur keseimbangan peran sosial antara tiga unsur penting, yaitu ....',
      options: [
        'Pedagang, nelayan, dan petani di wilayah pesisir danau',
        'Kepala desa, sekretaris kelurahan, dan pengawas pasar',
        'Hula-hula, Dongan Tubu, dan Boru dalam hubungan adat',
        'Suku asli, pendatang baru, dan wisatawan mancanegara',
      ],
      correctIndex: 2,
      explanation: 'Dalihan Na Tolu (tungku berkaki tiga) terdiri atas Dongan Tubu (semarga), Hula-hula (pihak pemberi istri), dan Boru (pihak penerima istri).',
    },
    {
      id: 'ant-q28',
      chapterId: 'ant-bab-3',
      chapterTitle: 'Sistem Sosial, Kekerabatan & Etnografi Masyarakat Nusantara',
      prompt: 'Salah satu tantangan utama pelestarian kebudayaan daerah pada generasi muda di era globalisasi saat ini adalah terancamnya kepunahan ....',
      options: [
        'Batas geografis antarkecamatan di pulau Jawa',
        'Cadangan air laut di perairan Nusantara bagian timur',
        'Peralatan elektronik modern buatan luar negeri',
        'Bahasa daerah akibat berkurangnya penutur muda di keluarga',
      ],
      correctIndex: 3,
      explanation: 'Globalisasi dan minimnya pewarisan bahasa ibu di lingkungan keluarga menyebabkan jumlah penutur muda bahasa daerah menyusut sehingga rawan punah.',
    },
    {
      id: 'ant-q29',
      chapterId: 'ant-bab-3',
      chapterTitle: 'Sistem Sosial, Kekerabatan & Etnografi Masyarakat Nusantara',
      prompt: 'Peran strategis pelajar SMA Kelas XI IPS dalam melestarikan kearifan lokal dan kesenian tradisional di era media digital adalah ....',
      options: [
        'Mendokumentasikan dan mempromosikan budaya daerah lewat konten kreatif',
        'Menyembunyikan arsip tarian tradisional agar tidak dikenal dunia luar',
        'Melarang teman sebaya mempelajari bahasa daerah yang berbeda suku',
        'Mengganti seluruh kegiatan ekstrakurikuler sekolah menjadi wisata asing',
      ],
      correctIndex: 0,
      explanation: 'Digitalisasi dan penciptaan konten kreatif (video dokumenter, podcast, ilustrasi batik/tenun) membuat warisan budaya lokal tetap relevan dan diminati generasi muda.',
    },
    {
      id: 'ant-q30',
      chapterId: 'ant-bab-3',
      chapterTitle: 'Sistem Sosial, Kekerabatan & Etnografi Masyarakat Nusantara',
      prompt: 'Mengapa pemahaman antropologi tentang keanekaragaman suku bangsa di Nusantara memperkokoh persatuan Indonesia?',
      options: [
        'Karena mengajarkan satu budaya daerah untuk menguasai wilayah lain',
        'Karena menumbuhkan empati, toleransi, dan penghargaan atas perbedaan',
        'Karena menghapus seluruh hukum adat yang berlaku di pedalaman',
        'Karena memisahkan permukiman penduduk berdasarkan kesamaan bahasa',
      ],
      correctIndex: 1,
      explanation: 'Antropologi melatih warga memahami latar belakang sejarah dan nilai unik setiap suku sehingga tumbuh sikap saling menghormati dalam bingkai Bhinneka Tunggal Ika.',
    },
  ],
};
