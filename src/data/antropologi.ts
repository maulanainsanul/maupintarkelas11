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
  bookRef: 'Tri Joko Sri Haryono, Suhariyanti & Rizky Sugianto Putri — Antropologi SMA/MA Kelas XI (Edisi Revisi Kemendikdasmen · TA 2026–2027)',
  description:
    'Mengenal Pengantar Ilmu Antropologi & Antropologi Ragawi (Paleoantropologi, Primatologi, Somatologi, Evolusi, Forensik), Evolusi Teknologi Prasejarah (Paleolitikum–Logam), Keanekaragaman Bahasa, Metode Etnografi (Emik–Etik), Kebudayaan (3 wujud & 7 unsur universal), serta Kekerabatan & Etnografi Nusantara.',
  chapters: [
    {
      id: 'ant-bab-1',
      number: 1,
      title: 'Pengantar Antropologi, Antropologi Ragawi & Prasejarah',
      illustrationId: 'ant-cabang-antropologi',
      summary:
        'Antropologi mengkaji manusia secara biologis-ragawi (Paleoantropologi, Primatologi, Somatologi, Evolusi & Forensik), evolusi teknologi prasejarah (Paleolitikum–Logam), keanekaragaman bahasa, serta empat fase perkembangan (Koentjaraningrat).',
      readingPassage: {
        title: 'Teks Pengantar Etnografi: "Perspektif Emik & Penemuan Fosil Manusia Jawa Timur"',
        source: 'Buku Paket Antropologi SMA/MA Kelas XI Edisi Revisi (Tri Joko Sri Haryono dkk., Kemendikdasmen TA 2026–2027)',
        excerpt:
          'Kajian antropologi mencakup dimensi ragawi sekaligus budaya. Di Jawa Timur, temuan arkeologis dan paleoantropologis di sepanjang aliran Bengawan Solo dan Brantas—seperti Homo mojokertensis serta peninggalan Kerajaan Jenggala di wilayah Delta Sidoarjo—membuktikan panjangnya sejarah adaptasi manusia Nusantara.',
      },
      visualTables: [
        {
          title: 'Subdisiplin Ilmu (Ragawi, Prasejarah, Bahasa, Budaya) & 4 Fase Sejarah',
          headers: ['Rumpun / Fase', 'Pengertian, Fokus Kajian & Ciri Zaman', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Antropologi Fisik /\nRagawi (CP/ATP Inti)',
              'Empat Fokus Kajian:\n1. Paleoantropologi: evolusi manusia via fosil purba\n2. Primatologi: perilaku & anatomi primata non-manusia\n3. Somatologi & Gene Pool: variasi ciri fisik, genetik & ras manusia\n4. Antropologi Forensik: identifikasi rangka/DNA korban hukum',
              'Contoh:\nFosil Homo mojokertensis & Pithecanthropus erectus di Jawa Timur.',
            ],
            [
              'Evolusi Teknologi\nPrasejarah (CP/ATP Inti)',
              'Urutan Zaman Batu & Logam:\n1. Paleolitikum: kapak genggam kasar, berburu meramu nomaden\n2. Mesolitikum: kjokkenmoddinger (sampah kerang) & abris sous roche\n3. Neolitikum: kapak persegi/lonjong halus, bercocok tanam menetap\n4. Zaman Logam (Perundagian): nekara perunggu & teknik a cire perdue',
              'Kunci:\nRevolusi Neolitikum mengubah hidup food gathering -> food producing.',
            ],
            [
              'Budaya, Bahasa &\n4 Fase Koentjaraningrat',
              'Fase Sejarah:\n1. Fase 1 (<1800): catatan etnografi musafir/penjelajah\n2. Fase 2 (Abad XIX): penyusunan teori evolusi budaya\n3. Fase 3 (Awal XX): ilmu bantu pemerintahan kolonial\n4. Fase 4 (Kini): ilmu akademik & terapan untuk masyarakat majemuk',
              'Cabang:\nArkeologi/Prehistori, Etnolinguistik (bahasa), dan Etnologi.',
            ],
          ],
        },
        {
          title: 'Tabel Metode Etnografi (Emik vs Etik), Relativisme & Multikulturalisme',
          headers: ['Konsep Antropologi', 'Pengertian & Ciri Inti', 'Penerapan / Kunci Ulangan'],
          rows: [
            [
              'Etnografi &\nObservasi Partisipatif',
              'Ciri-ciri:\n1. Peneliti tinggal bersama komunitas dalam waktu lama\n2. Memadukan pengamatan terlibat langsung & wawancara mendalam\n3. Pendekatan Holistik: melihat keterkaitan religi, ekonomi & adat',
              'Contoh:\nPeneliti ikut berlayar bersama nelayan berbulan-bulan.',
            ],
            [
              'Perspektif Emik\nvs Etik',
              'Perbedaan:\n1. Emik: sudut pandang & makna dari pelaku budaya asli (warga)\n2. Etik: sudut pandang & kategori analisis ilmiah peneliti luar',
              'Kunci:\nEmik = suara "M"asyarakat lokal; Etik = kerangka "T"eori peneliti.',
            ],
            [
              'Relativisme Budaya\nvs Etnosentrisme',
              'Perbedaan:\n1. Relativisme Budaya: memahami adat berdasar konteks pemiliknya\n2. Etnosentrisme: menilai budaya lain lebih rendah dari budayanya sendiri',
              'Kunci:\nTolak etnosentrisme saat menyusun laporan etnografi.',
            ],
            [
              'Multikulturalisme\nHorizontal vs Vertikal',
              'Perbedaan:\n1. Horizontal: keragaman setara suku, agama, bahasa daerah\n2. Vertikal: keragaman pelapisan sosial ekonomi & akses kekuasaan',
              'Contoh:\nDialog antaretnis & kebijakan afirmatif bagi kelompok rentan.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Hakikat & Empat Fase Perkembangan Antropologi (Koentjaraningrat)',
          detail:
            'Empat Fase:\n1. Fase 1: kumpulan catatan perjalanan musafir & penjelajah Eropa\n2. Fase 2: penyusunan karangan teori evolusi budaya bertingkat\n3. Fase 3: ilmu terapan untuk kepentingan pemerintah kolonial\n4. Fase 4: ilmu murni akademik dan terapan pembangunan modern',
        },
        {
          heading: 'Cabang Antropologi Ragawi/Fisik & Evolusi Manusia (CP/ATP)',
          detail:
            'Subdisiplin Fisik:\n1. Paleoantropologi: melacak evolusi manusia lewat fosil purba\n2. Primatologi: meneliti perilaku primata kerabat dekat manusia\n3. Somatologi & Genetika Populasi (Gene Pool): meneliti variasi ciri ragawi & genetik\n4. Antropologi Forensik: identifikasi rangka manusia untuk penyelidikan hukum',
        },
        {
          heading: 'Evolusi Teknologi Prasejarah & Etnolinguistik (CP/ATP)',
          detail:
            'Tahapan Prasejarah:\n1. Paleolitikum (berburu-meramu nomaden, kapak genggam)\n2. Mesolitikum (semi-menetap di gua & bukit kerang)\n3. Neolitikum (bercocok tanam menetap, kapak persegi)\n4. Zaman Logam/Perundagian (teknik cetak lilin a cire perdue)\nEtnolinguistik:\nMengkaji asal-usul, struktur, dan variasi bahasa suku bangsa.',
        },
        {
          heading: 'Metode Etnografi: Observasi Partisipatif, Emik & Etik',
          detail:
            'Prinsip Riset:\n1. Observasi Partisipatif: peneliti hidup bersama warga sasaran kajian\n2. Emik: memahami makna menurut penuturan warga asli\n3. Etik: menganalisis temuan memakai teori ilmiah antropolog',
        },
        {
          heading: 'Relativisme Budaya, Pendekatan Holistik & Multikulturalisme',
          detail:
            'Sikap Ilmiah:\n1. Relativisme Budaya: memahami tradisi berdasar konteks pemiliknya (anti-etnosentrisme)\n2. Holistik: mengaitkan seluruh unsur budaya secara utuh\n3. Multikulturalisme: mengakui keragaman horizontal (suku/bahasa) & keadilan vertikal (ekonomi)',
        },
      ],
      companionNotes: [
        'Konteks Sidoarjo: Dialek Arekan Sidoarjo–Surabaya dan temuan Homo mojokertensis mencerminkan kajian etnolinguistik serta paleoantropologi Jawa Timur.',
        'Kunci Emik vs Etik: Emik = suara warga "M"asyarakat; Etik = analisis "T"eori peneliti luar.',
      ],
      examples: [
        {
          title: 'Perspektif Emik dan Etik',
          caseText: 'Peneliti mencatat penjelasan tetua adat tentang makna simbolik selamatan panen, bukan sekadar menimbang hasil padi.',
          sasKey: 'Makna dari sudut pandang pelaku asli adalah Emik; analisis ilmiah luar adalah Etik.',
        },
        {
          title: 'Penerapan Relativisme Budaya',
          caseText: 'Antropolog tidak menganggap tradisi makan memakai tangan tanpa sendok sebagai hal terbelakang.',
          sasKey: 'Memahami makna kebersamaan sesuai konteks nilai warga setempat adalah Relativisme Budaya.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 1',
      goldenRuleText:
        '4 Fase Koentjaraningrat | Ragawi: Paleo-Primato-Somato-Forensik | Prasejarah: Paleo-Meso-Neo-Logam | Emik (warga) vs Etik (peneliti).',
    },
    {
      id: 'ant-bab-2',
      number: 2,
      title: 'Kebudayaan: Wujud, Unsur Universal & Dinamika Budaya',
      illustrationId: 'ant-wujud-budaya',
      summary:
        'Kebudayaan mencakup tiga wujud dan tujuh unsur universal (Koentjaraningrat), lalu bergerak melalui enkulturasi, difusi, akulturasi, asimilasi, inovasi, hingga cultural lag.',
      readingPassage: {
        title: 'Bacaan Tiga Wujud Budaya: "Dari Gagasan Filosofis hingga Artefak Batik Jetis Sidoarjo"',
        source: 'Adaptasi Buku Antropologi Kelas XI Edisi Revisi Kemendikdasmen & Konteks Budaya Sidoarjo',
        excerpt:
          'Menurut Prof. Koentjaraningrat, kebudayaan memiliki tiga wujud berkesinambungan. Pada tradisi membatik di Kampung Jetis Sidoarjo (sejak abad ke-17), doa ketekunan dan simbol kesuburan agraris-maritim adalah Wujud Gagasan; proses mencanting bersama dan ritual Nyadran nelayan Balongdowo adalah Wujud Aktivitas; sedangkan kain batik motif beras utah dan bandeng-udang adalah Wujud Artefak.',
      },
      visualTables: [
        {
          title: 'Tiga Wujud Budaya & Tujuh Unsur Kebudayaan Universal',
          headers: ['Konsep Koentjaraningrat', 'Pengertian & Ciri Rincian', 'Contoh Nusantara'],
          rows: [
            [
              '3 Wujud Kebudayaan\n(Koentjaraningrat)',
              'Urutan Abstrak -> Nyata:\n1. Gagasan (Sistem Budaya): ide, nilai & norma abstrak di pikiran\n2. Aktivitas (Sistem Sosial): tindakan berpola & upacara teramati\n3. Artefak (Kebudayaan Fisik): benda hasil karya yang dapat diraba',
              'Contoh:\nGagasan (Tri Hita Karana), Aktivitas (Nyadran), Artefak (Batik Jetis, Pinisi).',
            ],
            [
              '7 Unsur Budaya\nUniversal (Kluckhohn)',
              'Tujuh Unsur Inti:\n1. Bahasa\n2. Sistem Pengetahuan\n3. Organisasi Sosial / Kekerabatan\n4. Peralatan Hidup & Teknologi\n5. Mata Pencaharian / Ekonomi\n6. Sistem Religi\n7. Kesenian',
              'Contoh Paduan:\nIrigasi Subak Bali memadukan unsur Teknologi, Organisasi Sosial & Religi.',
            ],
          ],
        },
        {
          title: 'Tabel Dinamika Perubahan Budaya & Gejala Penyesuaiannya',
          headers: ['Proses / Gejala Budaya', 'Pengertian & Pembeda Kunci', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Difusi vs\nEnkulturasi',
              'Perbedaan:\n1. Difusi: penyebaran unsur budaya dari satu daerah ke daerah lain\n2. Enkulturasi: proses pembudayaan individu mempelajari nilai sejak kecil',
              'Contoh:\nPenyebaran batik ke mancanegara (Difusi) vs anak belajar bahasa ibu (Enkulturasi).',
            ],
            [
              'Akulturasi vs\nAsimilasi',
              'Perbedaan:\n1. Akulturasi: perpaduan dua budaya TANPA menghilangkan ciri asli\n2. Asimilasi: peleburan dua budaya hingga batas lama hilang membentuk budaya baru',
              'Contoh:\nMasjid Menara Kudus (Akulturasi) vs musik campuran etnis baru (Asimilasi).',
            ],
            [
              'Discovery vs\nInvention',
              'Perbedaan:\n1. Discovery: penemuan awal ide atau sifat alam yang belum dipakai massal\n2. Invention: penyempurnaan menjadi alat/produk siap pakai masyarakat',
              'Contoh:\nSifat magnet (Discovery) -> Kompas pelaut (Invention).',
            ],
            [
              'Cultural Shock,\nCultural Lag & Sinkretisme',
              'Perbedaan:\n1. Cultural Shock: guncangan mental menghadapi budaya asing baru\n2. Cultural Lag (Ogburn): etika/norma tertinggal dari kemajuan teknologi\n3. Sinkretisme: perpaduan dua tradisi/kepercayaan lama dan baru',
              'Contoh:\nGawai 5G canggih tetapi warga masih marak sebar hoaks = Cultural Lag.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Tiga Wujud Kebudayaan (Koentjaraningrat)',
          detail:
            'Tiga Wujud:\n1. Sistem Budaya (Gagasan): ide, nilai, dan aturan abstrak tidak kasat mata\n2. Sistem Sosial (Aktivitas): pola tindakan dan interaksi upacara warga\n3. Kebudayaan Fisik (Artefak): benda konkret hasil cipta karya manusia',
        },
        {
          heading: 'Tujuh Unsur Budaya Universal (Kluckhohn)',
          detail:
            'Tujuh Unsur:\n1. Bahasa\n2. Sistem Pengetahuan\n3. Organisasi Sosial\n4. Teknologi & Peralatan\n5. Ekonomi / Mata Pencaharian\n6. Sistem Religi\n7. Kesenian',
        },
        {
          heading: 'Difusi, Akulturasi & Asimilasi',
          detail:
            'Perbedaan:\n1. Difusi: persebaran unsur budaya antarmasyarakat\n2. Akulturasi: perpaduan budaya asing yang tetap menyisakan ciri khas asli\n3. Asimilasi: peleburan total budaya yang melahirkan wujud budaya baru',
        },
        {
          heading: 'Inovasi (Discovery & Invention) serta Enkulturasi',
          detail:
            'Perbedaan:\n1. Discovery: temuan awal fakta alam/gagasan\n2. Invention: pengembangan temuan menjadi produk nyata siap pakai\n3. Enkulturasi: pembudayaan norma sejak masa kanak-kanak',
        },
        {
          heading: 'Cultural Shock, Cultural Lag & Sinkretisme',
          detail:
            'Gejala Penyesuaian:\n1. Cultural Shock: kegagapan saat memasuki budaya asing\n2. Cultural Lag (Ogburn): ketertinggalan nilai/norma menghadapi laju teknologi\n3. Sinkretisme: paduan harmonis unsur tradisi kepercayaan berbeda',
        },
      ],
      companionNotes: [
        'Contoh Akulturasi Lokal: Candi Pari Porong (1371 M) dan atap tumpang masjid kuno memadukan teknik lokal Jawa dengan unsur budaya luar.',
        'Jebakan Discovery vs Invention: Magnet bumi = Discovery; Kompas jadi alat berlayar = Invention.',
      ],
      examples: [
        {
          title: 'Discovery vs Invention',
          caseText: 'Ilmuwan menemukan sifat magnet (discovery), lalu merakitnya menjadi kompas pelaut (invention).',
          sasKey: 'Discovery = penemuan awal; Invention = produk jadi yang dimanfaatkan masyarakat.',
        },
        {
          title: 'Akulturasi Arsitektur Nusantara',
          caseText: 'Atap tumpang bersusun tiga masjid Demak memadukan tradisi meru Nusantara dengan fungsi masjid.',
          sasKey: 'Karena kedua unsur asal tetap tampak, proses ini disebut Akulturasi.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 2',
      goldenRuleText:
        '3 Wujud: Gagasan -> Aktivitas -> Artefak | 7 Unsur Universal | Akulturasi (ciri lama ada) vs Asimilasi (lebur) | Lag = etika telat dari teknologi.',
    },
    {
      id: 'ant-bab-3',
      number: 3,
      title: 'Sistem Sosial, Kekerabatan & Etnografi Masyarakat Nusantara',
      illustrationId: 'ant-etnografi-nusantara',
      summary:
        'Masyarakat Nusantara kaya sistem kekerabatan (patrilineal, matrilineal, bilateral), pranata kearifan lokal ekologi (Subak, Sasi, Nyadran), serta strategi glokalisasi di era global.',
      readingPassage: {
        title: 'Bacaan Etnografi Lokal: "Tradisi Nyadran Nelayan Kupang Balongdowo & Kekerabatan Bilateral"',
        source: 'Modul Pendamping Antropologi SMA Sidoarjo & Kemendikdasmen TA 2026–2027',
        excerpt:
          'Setiap menjelang bulan Ruwah (Syaban), masyarakat pesisir Balongdowo dan Kupang di Sidoarjo menggelar tradisi Nyadran laut sebagai ungkapan syukur atas rezeki hasil laut serta pengingat menjaga kebersihan muara. Sebagaimana masyarakat Jawa umumnya, keluarga di Sidoarjo menarik garis keturunan secara Bilateral (Parental) dari pihak ayah maupun ibu secara sejajar.',
      },
      visualTables: [
        {
          title: 'Ragam Sistem Kekerabatan & Pranata Adat Etnografi Nusantara',
          headers: ['Sistem Kekerabatan', 'Garis Keturunan & Suku Penganut', 'Pranata Adat Khas & Kunci Ulangan'],
          rows: [
            [
              'Patrilineal\n(Garis Ayah)',
              'Pengertian:\nMenarik garis keturunan dan marga melalui pihak ayah.\nContoh Suku:\nBatak, Bali, Ambon, Asmat.',
              'Pranata:\nDalihan Na Tolu (Batak: Hula-hula, Dongan Tubu, Boru) & Subak (Bali).',
            ],
            [
              'Matrilineal\n(Garis Ibu)',
              'Pengertian:\nMenarik garis keturunan, suku & harta pusaka tinggi dari pihak ibu.\nContoh Suku:\nMinangkabau.',
              'Pranata:\nAdat Basandi Syarak, Syarak Basandi Kitabullah & Rumah Gadang.',
            ],
            [
              'Bilateral / Parental\n(Ayah & Ibu Seimbang)',
              'Pengertian:\nMenarik garis keturunan dan hak waris sejajar dari ayah maupun ibu.\nContoh Suku:\nJawa, Sunda, Bugis, Madura.',
              'Pranata:\nGotong royong sambatan, tepa selira & Nyadran pesisir Sidoarjo.',
            ],
          ],
        },
        {
          title: 'Tabel Kearifan Ekologi Nusantara, Glokalisasi & Laporan Etnografi',
          headers: ['Kearifan / Konsep', 'Pengertian & Fungsi Ekologi/Sosial', 'Contoh / Penerapan'],
          rows: [
            [
              'Tradisi Sasi &\nIrigasi Subak',
              'Perbedaan:\n1. Sasi (Maluku–Papua): larangan adat memetik hasil laut/hutan sementara agar alam pulih\n2. Subak (Bali): tata air sawah adil berdasar filosofi Tri Hita Karana',
              'Fungsi:\nMenjaga regenerasi sumber daya alam & mencegah konflik air.',
            ],
            [
              'Glokalisasi &\nRevitalisasi Budaya',
              'Pengertian:\nPerpaduan inovasi tren/teknologi global dengan identitas kriya dan bahasa lokal agar diminati generasi muda.',
              'Contoh:\nJaket streetwear berbahan tenun Sumba atau tas Batik Tulis Jetis.',
            ],
            [
              'Struktur Laporan\nEtnografi Autentik',
              'Unsur Laporan:\nLokasi geografis, bahasa, sistem ekonomi, kekerabatan, kesenian & religi.',
              'Prinsip:\nDitulis objektif berdasarkan perspektif emik tanpa etnosentrisme.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Sistem Kekerabatan: Patrilineal, Matrilineal, Bilateral',
          detail:
            'Tiga Sistem:\n1. Patrilineal: menarik garis keturunan ayah (Batak, Bali, Asmat)\n2. Matrilineal: menarik garis keturunan & pusaka ibu (Minangkabau)\n3. Bilateral (Parental): menarik garis keturunan ayah dan ibu sejajar (Jawa, Sunda, Bugis)',
        },
        {
          heading: 'Kearifan Lokal Pengelolaan Ekologi',
          detail:
            'Pranata Pelestarian:\n1. Subak (Bali): pengaturan irigasi sawah berbasis Tri Hita Karana\n2. Sasi (Maluku–Papua): masa larangan panen laut/kebun demi regenerasi alami\n3. Nyadran (pesisir Jawa/Sidoarjo): syukuran laut dan kepedulian lingkungan muara',
        },
        {
          heading: 'Pranata Sosial & Dalihan Na Tolu',
          detail:
            'Fungsi Pranata:\nPranata keluarga, ekonomi, hukum adat, dan religi menjaga harmoni sosial, seperti keseimbangan peran Hula-hula, Dongan Tubu, dan Boru dalam Dalihan Na Tolu Batak.',
        },
        {
          heading: 'Globalisasi, Glokalisasi & Revitalisasi Bahasa',
          detail:
            'Strategi Adaptasi:\n1. Glokalisasi memadukan desain modern global dengan warisan kriya lokal\n2. Revitalisasi digital melestarikan bahasa ibu dan arsip tradisi Nusantara',
        },
        {
          heading: 'Penulisan Laporan Etnografi Autentik',
          detail:
            'Komponen Wajib:\nMerangkum lokasi, bahasa, mata pencaharian, sistem kekerabatan, teknologi, dan religi secara etis menggunakan perspektif emik warga.',
        },
      ],
      companionNotes: [
        'Glokalisasi Sidoarjo: Perajin Tanggulangin dan Jetis memadukan model tas/hoodie modern dengan motif Batik Tulis Jetis untuk pasar lokapasar digital.',
        'Hafalkan pasangan suku: Minangkabau = Matrilineal; Batak & Bali = Patrilineal; Jawa & Sunda = Bilateral.',
      ],
      examples: [
        {
          title: 'Konservasi Tradisi Sasi Maluku',
          caseText: 'Warga adat memasang tanda larangan mengambil teripang selama beberapa bulan hingga musim buka sasi.',
          sasKey: 'Kearifan lokal pelestarian alam untuk menjamin regenerasi sumber daya laut.',
        },
        {
          title: 'Glokalisasi Mode Remaja',
          caseText: 'Desainer muda merancang jaket streetwear modern berbahan kain tenun ikat Sumba.',
          sasKey: 'Perpaduan gaya global dengan kriya lokal ini disebut Glokalisasi.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 3',
      goldenRuleText:
        'Patrilineal (Batak, Bali) | Matrilineal (Minang) | Bilateral (Jawa, Sunda) | Sasi & Subak = kearifan ekologi | Glokalisasi = global + lokal.',
    },
  ],
  quickReviewPoints: [
    'Empat fase antropologi (Koentjaraningrat): catatan musafir -> teori evolusi -> bantu kolonial -> ilmu terapan modern.',
    'Antropologi ragawi mengkaji Paleoantropologi, Primatologi, Somatologi, Evolusi & Forensik; Prasejarah mengkaji Paleolitikum–Mesolitikum–Neolitikum–Logam.',
    'Etnografi memakai observasi partisipatif (perspektif emik warga asli vs etik peneliti), relativisme budaya, dan multikulturalisme horizontal/vertikal.',
    'Tiga wujud kebudayaan (Koentjaraningrat): Gagasan (abstrak), Aktivitas (tindakan sosial), dan Artefak (benda fisik) beserta 7 unsur universal.',
    'Akulturasi memadukan budaya tanpa menghapus ciri lama; Asimilasi meleburkannya menjadi baru; Cultural Lag ialah etika tertinggal dari teknologi.',
    'Kekerabatan: Minangkabau (Matrilineal), Batak & Bali (Patrilineal), Jawa & Sunda (Bilateral); Subak & Sasi menjaga kelestarian alam.',
  ],
  coreRules: [
    { title: 'Ragawi & Prasejarah', formula: 'Paleo-Primato-Somato-Forensik | Paleo->Meso->Neo->Logam' },
    { title: '3 Wujud & 7 Unsur Budaya', formula: 'Gagasan + Aktivitas + Artefak | 7 Unsur Universal' },
    { title: 'Dinamika Budaya', formula: 'Akulturasi (ciri asli ada) vs Asimilasi (lebur) | Discovery -> Invention' },
    { title: 'Garis Keturunan', formula: 'Patrilineal (ayah) | Matrilineal (ibu) | Bilateral (keduanya)' },
  ],
  sasTips: [
    'Untuk membedakan wujud budaya dalam soal: aturan/konsep = Gagasan; upacara/gotong royong = Aktivitas; benda nyata = Artefak.',
    'Ingat perbedaan kunci Akulturasi (masih tampak ciri lama) vs Asimilasi (melebur membentuk entitas baru).',
    'Hafal kearifan lokal khas: Subak (Bali), Sasi (Maluku/Papua), Dalihan Na Tolu (Batak), Nyadran (pesisir Jawa).',
    'Dalam soal etika riset etnografi, pilih selalu sikap Relativisme Budaya dan tolak Etnosentrisme.',
  ],
  officialSources: [
    {
      title: 'Antropologi untuk SMA/MA Kelas XI (Edisi Revisi)',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Tri Joko Sri Haryono, Suhariyanti & Rizky Sugianto Putri)',
      description: 'Buku siswa resmi Edisi Revisi (TA 2026–2027) materi pengantar antropologi, antropologi ragawi, prasejarah, keanekaragaman bahasa, dan etnografi.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Zenius & Ruang GTK — Modul Antropologi Fase F',
      publisher: 'Zenius.net & Kemendikdasmen RI',
      description: 'Penjelasan antropologi ragawi, evolusi prasejarah, metode etnografi emik–etik, dan wujud kebudayaan.',
      url: 'https://www.zenius.net',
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
