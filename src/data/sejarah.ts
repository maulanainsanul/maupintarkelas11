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
  bookRef: 'Martina Safitry, Indah Wahyu Puji Utami & Zein Ilyas — Sejarah untuk SMA/SMK Kelas XI (Kemendikbudristek)',
  description:
    'Mengulas masuknya kolonialisme Eropa, praktik VOC, Tanam Paksa, Politik Etis, perlawanan daerah (Perang Jawa, Padri, Aceh, Pattimura), serta kebangkitan pergerakan nasional Indonesia hingga Sumpah Pemuda 1928.',
  chapters: [
    {
      id: 'sej-bab-1',
      number: 1,
      title: 'Kolonialisme dan Perlawanan Bangsa Indonesia',
      illustrationId: 'sej-kolonialisme-perlawanan',
      summary:
        'Kedatangan bangsa Eropa ke Nusantara bertransformasi dari pencarian rempah-rempah menjadi monopoli VOC, sistem Tanam Paksa (Cultuurstelsel), dan Politik Etis, yang membangkitkan perlawanan heroik di berbagai daerah.',
      readingPassage: {
        title: 'Bacaan Kontekstual: "Kritik Multatuli terhadap Cultuurstelsel & Perang Besar Nusantara"',
        source: 'Buku Paket Sejarah Kelas XI Kemendikbudristek (Martina Safitry dkk.)',
        excerpt:
          'Dalam novel "Max Havelaar" (1860), Eduard Douwes Dekker (Multatuli) mengungkap penderitaan petani Jawa akibat penyimpangan Sistem Tanam Paksa yang melebihi seperlima lahan desa dan memicu kelaparan. Sebelumnya, Perang Jawa (1825–1830) pimpinan Pangeran Diponegoro dan Perang Padri (1821–1837) pimpinan Tuanku Imam Bonjol telah menguras kas pemerintah kolonial Belanda.',
      },
      numberedPoints: [
        {
          heading: 'Jatuhnya Konstantinopel (1453) dan Semboyan 3G',
          detail:
            'Jatuhnya Konstantinopel ke Turki Utsmani mendorong bangsa Eropa mencari jalur laut langsung ke Nusantara dengan motivasi Gold (kekayaan/rempah), Glory (kejayaan), dan Gospel (penyebaran agama).',
        },
        {
          heading: 'Hak Oktroi VOC (1602–1799) & Kebangkrutannya',
          detail:
            'VOC memiliki hak istimewa (Oktroi) seperti mencetak uang, membentuk tentara, dan memonopoli dagang (pelayaran Hongi & hak Ekstirpasi di Maluku). VOC bubar 31 Desember 1799 akibat korupsi internal dan beban utang.',
        },
        {
          heading: 'Sistem Tanam Paksa (Cultuurstelsel, 1830–1870)',
          detail:
            'Digagas Johannes van den Bosch untuk menutup kas kosong Belanda pasca Perang Jawa. Dalam pelaksanaannya terjadi penyimpangan berat (tanah dipakai melebihi 1/5, petani menanggung gagal panen, kerja melebihi 66 hari) hingga dikritik Eduard Douwes Dekker (Multatuli) lewat buku Max Havelaar.',
        },
        {
          heading: 'Politik Etis (Trilogi Van Deventer, 1901)',
          detail:
            'Usulan C.Th. van Deventer untuk membayar "utang budi" meliputi Irigasi, Migrasi (transmigrasi), dan Edukasi. Meski tetap ditujukan menopang industri kolonial, jalur Edukasi justru melahirkan kaum terpelajar penggerak kemerdekaan.',
        },
        {
          heading: 'Perlawanan Kedaerahan Abad XVII–XIX',
          detail:
            'Perlawanan bersifat kedaerahan dan dipimpin tokoh karismatik: Pattimura di Maluku (1817), Perang Padri pimpinan Tuanku Imam Bonjol (1821–1837), Perang Jawa/Diponegoro (1825–1830), Perang Puputan Bali (1846–1849), Perang Banjar (1859), serta Perang Aceh (1873–1904) pimpinan Cut Nyak Dien dan Teuku Umar.',
        },
        {
          heading: 'Masa Daendels, Raffles & Politik Pintu Terbuka (UU Agraria 1870)',
          detail:
            'Herman W. Daendels (1808–1811) membangun Jalan Raya Pos Anyer–Panarukan dengan kerja rodi, sedangkan Thomas Stamford Raffles (1811–1816) menerapkan sistem sewa tanah (Landrent). Pasca Tanam Paksa, UU Agraria & UU Gula 1870 membuka ekonomi liberal (modal swasta asing menyewa tanah perkebunan rakyat).',
        },
      ],
      companionNotes: [
        'Jejak Kolonialisme di Sidoarjo: Pada era Cultuurstelsel dan UU Agraria 1870, wilayah Delta Sidoarjo (seperti Pabrik Gula Candi, Tulangan, Krembung, Wonoayu, dan Buduran) menjadi pusat industri tebu dan gula ekspor utama Hindia Belanda berkat jaringan irigasi Sungai Brantas.',
        'Bedakan dua tokoh Douwes Dekker: Eduard Douwes Dekker (Multatuli) adalah penulis Belanda pengkritik Tanam Paksa, sedangkan Ernest Douwes Dekker (Danudirdja Setiabudi) adalah pendiri Indische Partij tahun 1912.',
      ],
      visualTables: [
        {
          title: 'Kronologi Kebijakan Kolonial & Perlawanan Besar Bangsa Indonesia',
          headers: ['Kebijakan / Perang', 'Tahun / Tokoh Kunci', 'Fakta Penting Sejarah'],
          rows: [
            ['VOC (Vereenigde Oostindische Compagnie)', '1602–1799 (J.P. Coen)', 'Hak Oktroi, Pelayaran Hongi, Ekstirpasi; bubar akibat korupsi'],
            ['Perang Jawa (Diponegoro)', '1825–1830 (P. Diponegoro)', 'Menguras kas Belanda hingga memicu sistem Tanam Paksa; taktik Benteng Stelsel'],
            ['Perang Padri (Sumatra Barat)', '1821–1837 (Tuanku Imam Bonjol)', 'Kaum Padri & Adat bersatu melawan Belanda lewat Plakat Panjang'],
            ['Cultuurstelsel (Tanam Paksa)', '1830–1870 (Van den Bosch)', 'Wajib tanam komoditas ekspor (kopi, tebu, nila); dikritik Multatuli'],
            ['Politik Etis', '1901 (C.Th. van Deventer)', 'Irigasi, Emigrasi/Migrasi, Edukasi; memunculkan golongan terpelajar'],
          ],
        },
      ],
      examples: [
        {
          title: 'Dampak Tak Terduga Politik Etis',
          caseText:
            'Pemerintah kolonial membuka sekolah STOVIA dan HIS untuk mencetak pegawai rendahan berupah murah.',
          sasKey:
            'Golongan terpelajar lulusan sekolah kolonial seperti dr. Soetomo justru mendirikan organisasi pergerakan nasional pertama (Budi Utomo).',
        },
        {
          title: 'Mengapa Perlawanan Abad XIX Mudah Dipatahkan?',
          caseText:
            'Perang Diponegoro, Perang Padri, dan Perang Aceh berlangsung heroik namun terpisah waktu dan wilayah.',
          sasKey:
            'Kelemahan perjuangan sebelum 1908 adalah bersifat kedaerahan, bergantung pada satu pemimpin karismatik, dan mudah dipecah belah (devide et impera).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Perjuangan sebelum 1908 bersifat fisik, lokal/kedaerahan, dan bergantung tokoh. Politik Etis (Edukasi) memicu lahirnya kaum terpelajar nasional.',
    },
    {
      id: 'sej-bab-2',
      number: 2,
      title: 'Pergerakan Kebangsaan Indonesia (1908–1942)',
      illustrationId: 'sej-pergerakan-1928',
      summary:
        'Sejak 1908 perjuangan berubah menjadi terorganisir melalui organisasi modern lintas suku, partai politik radikal non-kooperatif, organisasi keagamaan dan perempuan, hingga mencapai puncaknya pada Sumpah Pemuda 28 Oktober 1928.',
      readingPassage: {
        title: 'Naskah Autentik: "Putusan Kongres Pemuda Indonesia II (Sumpah Pemuda, 28 Oktober 1928)"',
        source: 'Museum Sumpah Pemuda & Buku Paket Sejarah Kelas XI Kemendikbudristek',
        excerpt:
          'Pertama: Kami poetra dan poetri Indonesia, mengakoe bertoempah darah jang satoe, tanah Indonesia.\nKedoea: Kami poetra dan poetri Indonesia, mengakoe berbangsa jang satoe, bangsa Indonesia.\nKetiga: Kami poetra dan poetri Indonesia, mendjoendjoeng bahasa persatoean, bahasa Indonesia.',
      },
      numberedPoints: [
        {
          heading: 'Budi Utomo (20 Mei 1908) sebagai Tonggak Kebangkitan Nasional',
          detail:
            'Digagas oleh dr. Wahidin Sudirohusodo dan didirikan mahasiswa STOVIA pimpinan Soetomo di Jakarta. Fokus awal pada bidang pendidikan dan kebudayaan Jawa-Madura, lalu tanggal berdirinya diperingati sebagai Hari Kebangkitan Nasional.',
        },
        {
          heading: 'Sarekat Islam (1911/1912) & Indische Partij (1912)',
          detail:
            'Sarekat Dagang Islam (H. Samanhudi) berubah menjadi Sarekat Islam (H.O.S. Tjokroaminoto) yang beranggotakan massa luas rakyat Indonesia. Indische Partij didirikan Tiga Serangkai (Douwes Dekker/Danudirdja Setiabudi, Tjipto Mangoenkoesoemo, Suwardi Suryaningrat) sebagai partai politik pertama yang menuntut kemerdekaan Hindia.',
        },
        {
          heading: 'Perhimpunan Indonesia & PNI (Kooperatif vs Non-Kooperatif)',
          detail:
            'Perhimpunan Indonesia di Belanda (Mohammad Hatta dkk.) mempopulerkan nama "Indonesia" dan asas non-kooperasi (kemandirian tanpa bekerja sama dengan pemerintah kolonial). PNI (1927, Ir. Soekarno) mengusung paham Marhaenisme dan kemerdekaan penuh.',
        },
        {
          heading: 'Organisasi Perempuan, Keagamaan & Pers Pergerakan',
          detail:
            'Muhammadiyah (1912, K.H. Ahmad Dahlan) dan Nahdlatul Ulama (1926, K.H. Hasyim Asy’ari) memajukan pendidikan serta kesadaran umat. Kongres Perempuan Indonesia I (22 Desember 1928 di Yogyakarta) menyatukan gerakan perempuan (Poetri Mardika, Aisyiyah, dll.) yang diperingati sebagai Hari Ibu.',
        },
        {
          heading: 'Kongres Pemuda II & Sumpah Pemuda (28 Oktober 1928)',
          detail:
            'Dipimpin Sugondo Djojopuspito dan dirumuskan oleh Mohammad Yamin; lagu "Indonesia Raya" ciptaan W.R. Supratman diperdengarkan pertama kali lewat biola. Menghasilkan ikrar Satu Tanah Air, Satu Bangsa, dan Menjunjung Bahasa Persatuan: Indonesia.',
        },
        {
          heading: 'Taman Siswa (1922), Petisi Sutarjo (1936) & Aksi GAPI (1939)',
          detail:
            'Ki Hadjar Dewantara mendirikan Perguruan Taman Siswa (1922) bersemboyan Ing Ngarsa Sung Tulada, Ing Madya Mangun Karsa, Tut Wuri Handayani. Saat partai radikal dibubarkan tahun 1930-an, tokoh moderat mengajukan Petisi Sutarjo dan membentuk GAPI pimpinan M.H. Thamrin dengan tuntutan "Indonesia Berparlemen".',
        },
      ],
      companionNotes: [
        'Jejak Tokoh Jawa Timur & Sidoarjo: Tokoh-tokoh kebangkitan nasional asal Jawa Timur seperti dr. Soetomo (pendiri Budi Utomo & PBI), H.O.S. Tjokroaminoto (Sarekat Islam), serta K.H. Hasyim Asy’ari (NU) banyak menggerakkan kesadaran pers dan buruh pabrik gula di kawasan Surabaya–Sidoarjo–Mojokerto.',
        'Perhatikan ikrar ketiga Sumpah Pemuda memakai kata "menjunjung bahasa persatuan", bukan "berbahasa yang satu", sebagai bentuk penghormatan terhadap bahasa daerah Nusantara.',
      ],
      visualTables: [
        {
          title: 'Peta Organisasi Pergerakan Nasional Indonesia',
          headers: ['Organisasi', 'Tahun & Pendiri', 'Corak / Strategi Perjuangan'],
          rows: [
            ['Budi Utomo', '1908 · dr. Soetomo (gagasan Wahidin S.)', 'Sosial-pendidikan; pelopor organisasi modern'],
            ['Sarekat Islam', '1911/1912 · Samanhudi & Tjokroaminoto', 'Ekonomi-politik Islam; organisasi massa terbesar awal abad XX'],
            ['Indische Partij', '1912 · Tiga Serangkai', 'Politik nasionalisme inklusif pertama ("Hindia untuk orang Hindia")'],
            ['Perhimpunan Indonesia', '1922/1925 · Moh. Hatta dkk.', 'Non-kooperatif di Belanda; pelopor istilah Indonesia merdeka'],
            ['PNI', '1927 · Ir. Soekarno', 'Non-kooperatif radikal menuntut Indonesia merdeka penuh'],
          ],
        },
      ],
      examples: [
        {
          title: 'Tulisan Kritis "Als ik eens Nederlander was"',
          caseText:
            'Pada tahun 1913 Suwardi Suryaningrat (Ki Hadjar Dewantara) menulis artikel menyindir perayaan 100 tahun kemerdekaan Belanda di tanah jajahan.',
          sasKey:
            'Akibatnya Tiga Serangkai diasingkan ke Belanda; ini menjadi bukti radikalisme politik Indische Partij.',
        },
        {
          title: 'Makna "Menjunjung Bahasa Persatuan"',
          caseText:
            'Kongres Pemuda II merumuskan ikrar ketiga dengan kata "menjunjung bahasa persatuan, bahasa Indonesia", bukan "satu bahasa".',
          sasKey:
            'Pilihan kata "menjunjung" menghormati bahasa-bahasa daerah di Nusantara sekaligus mengangkat bahasa Indonesia sebagai lingua franca pemersatu.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Pergeseran Pasca-1908: Diplomasi & organisasi modern, cakupan nasional, terstruktur lewat pers, kongres, pendidikan, hingga Sumpah Pemuda 1928.',
    },
    {
      id: 'sej-bab-3',
      number: 3,
      title: 'Pendudukan Jepang & Akar Kebangsaan Menuju Kemerdekaan',
      illustrationId: 'sej-pendudukan-jepang',
      summary:
        'Masa pendudukan militer Jepang (1942–1945) membawa penderitaan romusha namun sekaligus membuka ruang pelatihan militer pemuda dan pemakaian bahasa Indonesia sebelum Indonesia menyongsong proklamasi.',
      readingPassage: {
        title: 'Bacaan Konteks Sejarah: "Dari Kapitulasi Kalijati hingga Pemberontakan PETA Blitar"',
        source: 'Buku Paket Sejarah Kelas XI Kemendikbudristek',
        excerpt:
          'Pada 8 Maret 1942 di Kalijati, Subang, Letjen Ter Poorten menyerah tanpa syarat kepada Jenderal Hitoshi Imamura dari Jepang. Awalnya Jepang memikat rakyat lewat propaganda Gerakan 3A, namun eksploitasi hasil bumi dan pengerahan tenaga kerja paksa (romusha) memicu perlawanan rakyat termasuk pemberontakan tentara PETA di Blitar (14 Februari 1945) yang dipimpin Shodancho Supriyadi.',
      },
      numberedPoints: [
        {
          heading: 'Kapitulasi Kalijati (8 Maret 1942)',
          detail:
            'Belanda menyerah tanpa syarat kepada tentara ke-16 Jepang pimpinan Letjen Hitoshi Imamura di Kalijati, Subang, Jawa Barat. Jepang awalnya disambut sebagai "Saudara Tua" lewat propaganda Gerakan 3A.',
        },
        {
          heading: 'Organisasi Bentukan Jepang: Putera, Jawa Hokokai, PETA',
          detail:
            'Putera (Pusat Tenaga Rakyat) dipimpin Empat Serangkai (Soekarno, Hatta, Ki Hadjar Dewantara, K.H. Mas Mansyur) dimanfaatkan tokoh nasional untuk membangkitkan kesadaran merdeka rakyat. PETA (Pembela Tanah Air) melatih militer pemuda Indonesia seperti Soedirman.',
        },
        {
          heading: 'Eksploitasi Ekonomi, Romusha, dan Perlawanan Rakyat',
          detail:
            'Jepang mewajibkan penyerahan hasil padi serta kerja paksa (romusha). Penderitaan rakyat memicu pemberontakan bersenjata seperti perlawanan K.H. Zainal Mustafa di Singaparna (1944) dan pemberontakan PETA Blitar pimpinan Supriyadi (Februari 1945).',
        },
        {
          heading: 'Pelarangan Bahasa Belanda & Penguatan Bahasa Indonesia',
          detail:
            'Untuk menghapus pengaruh Barat, Jepang melarang penggunaan bahasa Belanda sehingga bahasa Indonesia resmi dipakai di sekolah, kantor pemerintahan, dan media massa.',
        },
        {
          heading: 'Pembentukan BPUPKI (Dokuritsu Junbi Cosakai)',
          detail:
            'Menjelang kekalahan Jepang di Perang Pasifik, dibentuk BPUPKI (diketuai dr. Radjiman Wedyodiningrat) yang menggelar sidang perumusan dasar negara Pancasila dan rancangan UUD 1945.',
        },
        {
          heading: 'Dari BPUPKI/PPKI ke Peristiwa Rengasdengklok & Proklamasi',
          detail:
            'Setelah bom atom Hiroshima–Nagasaki dan menyerahnya Jepang kepada Sekutu (15 Agustus 1945), golongan muda mengamankan Soekarno–Hatta ke Rengasdengklok agar segera memproklamasikan kemerdekaan tanpa campur tangan PPKI bentukan Jepang pada 17 Agustus 1945.',
        },
      ],
      companionNotes: [
        'Bekal Konteks Jawa Timur: Pemberontakan PETA Blitar (1945) menunjukkan bahwa tentara pribumi didikan Jepang berbalik membela rakyat tertindas; para alumni PETA dan Seinendan di wilayah Karesidenan Surabaya–Sidoarjo kelak menjadi tulang punggung BKR/TKR dalam pertempuran mempertahankan kemerdekaan.',
        'Hafalkan 4 anggota Empat Serangkai pemimpin Putera: Soekarno, Moh. Hatta, Ki Hadjar Dewantara, dan K.H. Mas Mansyur.',
      ],
      visualTables: [
        {
          title: 'Dampak Kebijakan Pendudukan Militer Jepang di Indonesia (1942–1945)',
          headers: ['Bidang', 'Kebijakan Jepang', 'Dampak bagi Bangsa Indonesia'],
          rows: [
            ['Militer & Pemuda', 'Pembentukan PETA, Heiho, Seinendan, Keibodan', 'Pemuda Indonesia menguasai taktik & disiplin militer untuk mempertahankan kemerdekaan'],
            ['Sosial-Ekonomi', 'Romusha & setoran wajib hasil panen', 'Kelaparan, kemiskinan meluas, memicu perlawanan Singaparna & PETA Blitar'],
            ['Budaya & Bahasa', 'Pelarangan bahasa Belanda & pendirian Keimin Bunka Shidosho', 'Bahasa Indonesia berkembang pesat menjadi bahasa resmi pemerintahan & pendidikan'],
            ['Politik Menuju Merdeka', 'Pembentukan Putera & BPUPKI (1945)', 'Sarana diplomasi Empat Serangkai dan perumusan dasar negara'],
          ],
        },
      ],
      examples: [
        {
          title: 'Pemberontakan PETA di Blitar (14 Februari 1945)',
          caseText:
            'Shodancho Supriyadi memimpin tentara PETA memberontak terhadap Jepang di Blitar.',
          sasKey:
            'Dipicu oleh rasa iba dan kemarahan melihat penderitaan pekerja romusha yang mati kelaparan di sekitar proyek militer Jepang.',
        },
        {
          title: 'Strategi Kooperatif Tokoh Nasional Masa Jepang',
          caseText:
            'Ir. Soekarno dan Moh. Hatta bersedia memimpin Putera meski berada di bawah pengawasan militer Jepang.',
          sasKey:
            'Merupakan taktik memanfaatkan saluran radio dan rapat resmi untuk menanamkan semangat kemerdekaan ke seluruh pelosok negeri.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        '8 Maret 1942: Kapitulasi Kalijati. PETA melahirkan cikal bakal TNI; Romusha memicu pemberontakan rakyat; BPUPKI merumuskan dasar negara.',
    },
  ],
  quickReviewPoints: [
    'VOC berdiri tahun 1602 dengan hak Oktroi dan dibubarkan tahun 1799 karena korupsi dan kerugian perang.',
    'Cultuurstelsel (Tanam Paksa, 1830) digagas Van den Bosch; penyimpangannya dikritik Multatuli dalam Max Havelaar.',
    'Politik Etis (Irigasi, Migrasi, Edukasi) digagas C.Th. van Deventer dan melahirkan kaum terpelajar Indonesia.',
    'Budi Utomo (20 Mei 1908) menjadi pelopor organisasi modern sehingga diperingati sebagai Hari Kebangkitan Nasional.',
    'Kongres Pemuda II menghasilkan Sumpah Pemuda (28 Oktober 1928) dan Kongres Perempuan I melahirkan Hari Ibu (22 Desember 1928).',
    'Belanda menyerah kepada Jepang pada 8 Maret 1942 melalui Perjanjian Kalijati.',
  ],
  coreRules: [
    { title: 'Motivasi Penjelajahan', formula: '3G: Gold (kekayaan), Glory (kejayaan), Gospel (agama)' },
    { title: 'Trilogi Van Deventer', formula: 'Politik Etis = Irigasi + Migrasi + Edukasi' },
    { title: 'Tiga Serangkai IP', formula: 'Douwes Dekker + Tjipto Mangoenkoesoemo + Suwardi Suryaningrat' },
    { title: 'Empat Serangkai Putera', formula: 'Soekarno + Moh. Hatta + Ki Hadjar Dewantara + K.H. Mas Mansyur' },
  ],
  sasTips: [
    'Bedakan "Eduard Douwes Dekker (Multatuli)" penulis Max Havelaar dengan "Ernest Douwes Dekker (Setiabudi)" pendiri Indische Partij.',
    'Bandingkan ciri perjuangan sebelum 1908 (bersenjata, lokal, tokoh karismatik) vs sesudah 1908 (organisasi modern, terpelajar, nasional).',
    'Hafalkan tanggal kunci: 20 Mei 1908 (Budi Utomo), 28 Okt 1928 (Sumpah Pemuda), 22 Des 1928 (Kongres Perempuan I), 8 Mar 1942 (Kalijati).',
    'Perhatikan peran taktik Benteng Stelsel Belanda dalam menjebak perlawanan Diponegoro dan Imam Bonjol.',
  ],
  officialSources: [
    {
      title: 'Sejarah untuk SMA/SMK Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Martina Safitry, Indah Wahyu Puji Utami, Zein Ilyas)',
      description: 'Buku siswa resmi Kurikulum Merdeka materi kolonialisme, pergerakan kebangsaan, hingga pendudukan Jepang.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Portal Arsip & Sejarah Nasional Indonesia',
      publisher: 'Arsip Nasional Republik Indonesia (ANRI)',
      description: 'Dokumentasi resmi sejarah pergerakan kebangsaan, Sumpah Pemuda 1928, dan naskah perjuangan bangsa.',
      url: 'https://anri.go.id',
    },
    {
      title: 'Rumah Pendidikan Kemendikdasmen — Materi Sejarah SMA',
      publisher: 'Kemendikdasmen RI',
      description: 'Modul pembelajaran digital dan latihan soal evaluasi sejarah periode kolonial hingga pergerakan nasional.',
      url: 'https://rumah.pendidikan.go.id',
    },
    {
      title: 'Skola Kompas — Rangkuman & Prediksi Soal Sejarah Kelas XI',
      publisher: 'Kompas.com Skola',
      description: 'Artikel pendamping terpercaya mengenai kebijakan VOC, Tanam Paksa, Politik Etis, Sumpah Pemuda, dan masa Jepang.',
      url: 'https://www.kompas.com/skola',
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
