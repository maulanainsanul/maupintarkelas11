import type { Subject } from '../types';

export const pabpSubject: Subject = {
  id: 'pabp-11',
  code: 'PAI-11',
  name: 'Pendidikan Agama Islam & Budi Pekerti',
  shortName: 'PAI & BP',
  category: 'Wajib',
  audioLang: 'id-ID',
  texture: 'mc-tex-emerald',
  accentHex: '#2f7a24',
  bookRef: 'Abd. Rahman & Hery Nugroho (Kemendikbudristek, Kelas XI)',
  description:
    'Membahas berpikir kritis dan semangat IPTEK (Q.S. Ali Imran: 190-191 & Ar-Rahman: 33), akhlak mulia (menepati janji, syukur, menjaga lisan, menjauhi kenakalan remaja), dakwah-tablig, serta peradaban Islam masa modern.',
  chapters: [
    {
      id: 'pabp-bab-1',
      number: 1,
      title: 'Berpikir Kritis & Semangat Mencintai IPTEK',
      illustrationId: 'pai-tajwid-iptek',
      summary:
        'Islam memandang penciptaan langit, bumi, dan pergantian siang-malam sebagai tanda kebesaran Allah SWT bagi ulul albab—yakni orang yang berdzikir sekaligus berpikir kritis mengembangkan ilmu pengetahuan dan teknologi.',
      readingPassage: {
        title: 'Teks Pokok: Q.S. Ali Imran: 190–191 & Q.S. Ar-Rahman: 33',
        source: 'Buku Paket PAI & Budi Pekerti Kelas XI Kemendikbudristek & Qur’an Kemenag RI',
        excerpt:
          '"Sesungguhnya dalam penciptaan langit dan bumi, serta pergantian malam dan siang terdapat tanda-tanda (kebesaran Allah) bagi orang yang berakal (Ulul Albab), yaitu orang-orang yang mengingat Allah sambil berdiri, duduk, atau dalam keadaan berbaring, dan memikirkan penciptaan langit dan bumi..." (Q.S. Ali Imran: 190–191).\n"Wahai golongan jin dan manusia! Jika kamu sanggup menembus penjuru langit dan bumi, maka tembuslah. Kamu tidak akan mampu menembusnya kecuali dengan kekuatan (sulthan)." (Q.S. Ar-Rahman: 33).',
      },
      numberedPoints: [
        {
          heading: 'Makna Ulul Albab dalam Q.S. Ali Imran: 190-191',
          detail:
            'Ulul albab adalah orang berakal sehat dan berhati bersih yang selalu berdzikir kepada Allah SWT dalam keadaan berdiri, duduk, maupun berbaring, serta memikirkan penciptaan langit dan bumi sehingga menyimpulkan tidak ada ciptaan Allah yang sia-sia.',
        },
        {
          heading: 'Motivasi Penguasaan IPTEK pada Q.S. Ar-Rahman: 33',
          detail:
            'Allah SWT menantang golongan jin dan manusia untuk menembus penjuru langit dan bumi dengan syarat memiliki "sulthan" (kekuatan akal, ilmu pengetahuan, dan teknologi) yang dianugerahkan Allah SWT.',
        },
        {
          heading: 'Kaidah Tajwid Mad Thabi’i, Idgham, dan Qalqalah',
          detail:
            'Dalam membaca Q.S. Ali Imran: 190-191 dan Ar-Rahman: 33 wajib memperhatikan hukum nun sukun/tanwin (Idzhar Halqi, Idgham Bighunnah, Idgham Bilaghunnah, Iqlab, Ikhfa Haqiqi), hukum mim sukun, serta Mad Thabi’i (2 harakat) dan Qalqalah Sughra/Kubra pada huruf ba, jim, dal, tha, qaf.',
        },
        {
          heading: 'Etika Ilmiah Pelajar Muslim di Era Digital',
          detail:
            'Berpikir kritis bukan berarti meragukan kekuasaan Tuhan, melainkan melakukan tabayyun (cek fakta), meneliti hukum alam (sunnatullah), menghindari hoaks, dan memanfaatkan teknologi untuk kemaslahatan umat.',
        },
        {
          heading: 'Keseimbangan Dzikir dan Pikir (Imtaq & Iptek)',
          detail:
            'Kemajuan teknologi tanpa iman (dzikir) berpotensi merusak lingkungan dan kemanusiaan, sedangkan ibadah tanpa ilmu membuat umat tertinggal. Keduanya harus berjalan serasi.',
        },
        {
          heading: 'Hukum Mim Sukun (Syafawi) & Mad Wajib/Mad Jaiz',
          detail:
            'Mim sukun bertemu ba = Ikhfa Syafawi (dengung samar di bibir); mim sukun bertemu mim = Idgham Mimi/Mutamatsilain; mim sukun bertemu selain ba dan mim = Idzhar Syafawi (jelas). Sementara Mad Thabi’i bertemu hamzah dalam satu kata = Mad Wajib Muttashil (4–5 harakat), dan di lain kata = Mad Jaiz Munfashil.',
        },
        {
          heading: 'Kompetisi dalam Kebaikan (Q.S. Al-Maidah: 48) & Etos Kerja (Q.S. At-Taubah: 105)',
          detail:
            'Dalam kisi-kisi PAI SMA Semester Ganjil, Q.S. Al-Maidah: 48 menyeru umat Islam berlomba-lomba dalam kebaikan (fastabiqul khairat), sementara Q.S. At-Taubah: 105 memerintahkan bekerja keras dan berkarya nyata karena setiap amal dinilai oleh Allah, Rasul-Nya, dan orang beriman.',
        },
      ],
      companionNotes: [
        'Bekal LKS MGMP PAI SMA Sidoarjo: Pahami hukum Mad Thabi’i (2 harakat), Ghunnah pada nun tasydid, Idzhar Halqi, Ikhfa Haqiqi, serta perbedaan Qalqalah Sughra (tengah lafal) dan Qalqalah Kubra (waqaf di akhir ayat 190).',
        'Integrasi IPTEK lokal Sidoarjo: Pelajar SMA di wilayah Delta Brantas didorong meneliti teknologi filtrasi air sungai, biopori anti-banjir, dan pengolahan limbah tambak secara amanah sebagai wujud syukur Ulul Albab.',
      ],
      visualTables: [
        {
          title: 'Identifikasi Hukum Tajwid Pilihan Q.S. Ali Imran: 190-191 & Ar-Rahman: 33',
          headers: ['Lafal (Transliterasi)', 'Hukum Bacaan', 'Alasan Kaidah', 'Cara Membaca'],
          rows: [
            ['Inna fii khalqis-samaawaati', 'Ghunnah Musyaddadah', 'Nun bertasydid pada Inna', 'Dengung ditahan 2 harakat'],
            ['In istatha’tum an tanfudzuu', 'Ikhfa Haqiqi', 'Nun sukun bertemu huruf ta', 'Samar menuju makhraj ta'],
            ['Min aqthaaris-samaawaati', 'Idzhar Halqi & Qalqalah Sughra', 'Nun sukun bertemu hamzah; qaf sukun di tengah kata', 'Jelas tanpa dengung; qaf memantul ringan'],
            ['Wa yaa ulil-albaab', 'Mad Aridh Lissukun / Qalqalah Kubra', 'Huruf ba waqaf di akhir ayat 190', 'Panjang 2-6 harakat, ba memantul kuat'],
          ],
        },
      ],
      examples: [
        {
          title: 'Verifikasi Berita di Media Sosial (Tabayyun)',
          caseText:
            'Siswa kelas XI menerima pesan berantai tentang jadwal libur sekolah mendadak tanpa surat resmi kepala sekolah.',
          sasKey:
            'Penerapan berpikir kritis Islami adalah melakukan tabayyun ke situs resmi sekolah atau wali kelas sebelum meneruskan informasi.',
        },
        {
          title: 'Riset Energi Terbarukan oleh Pelajar',
          caseText:
            'Tim karya ilmiah remaja meneliti panel surya sebagai implementasi memahami tanda kekuasaan Allah di alam semesta.',
          sasKey:
            'Ini mencerminkan perpaduan dzikir dan pikir (ulul albab) serta penguasaan "sulthan" pada Q.S. Ar-Rahman: 33.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Ulul Albab = Dzikir (ingat Allah dalam setiap posisi) + Pikir (riset alam & IPTEK). Sulthan = kekuatan ilmu dan teknologi.',
    },
    {
      id: 'pabp-bab-2',
      number: 2,
      title: 'Akhlak Mulia & Menjauhi Perbuatan Tercela',
      illustrationId: 'pai-akhlak-remaja',
      summary:
        'Pembentukan karakter pelajar SMA meliputi komitmen menepati janji, bersyukur atas nikmat Allah, memelihara lisan dan menutup aib sesama, serta membentengi diri dari perkelahian pelajar, minuman keras (khamr), dan narkoba.',
      readingPassage: {
        title: 'Teks Acuan Dalil Akhlak: Q.S. Al-Isra: 34, Ibrahim: 7 & Al-Maidah: 90',
        source: 'Buku Paket PAI & Budi Pekerti Kelas XI Kemendikbudristek',
        excerpt:
          '"Dan penuhilah janji, karena janji itu pasti diminta pertanggungjawabannya." (Q.S. Al-Isra: 34).\n"Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah (nikmat) kepadamu..." (Q.S. Ibrahim: 7).\n"Wahai orang-orang yang beriman! Sesungguhnya minuman keras, berjudi, berkorban untuk berhala, dan mengundi nasib dengan anak panah adalah perbuatan keji dan termasuk perbuatan setan. Maka jauhilah..." (Q.S. Al-Maidah: 90).',
      },
      numberedPoints: [
        {
          heading: 'Memenuhi Janji (Al-Wafa bil-Ahdi)',
          detail:
            'Menurut Q.S. Al-Isra: 34, setiap janji pasti akan dimintai pertanggungjawaban di akhirat. Janji meliputi janji kepada Allah (syahadat/ibadah), janji kepada sesama manusia, dan janji terhadap diri sendiri.',
        },
        {
          heading: 'Mensyukuri Nikmat Allah (Syukur)',
          detail:
            'Syukur diwujudkan melalui tiga dimensi: syukur dengan hati (mengakui nikmat berasal dari Allah), syukur dengan lisan (mengucapkan Alhamdulillah), dan syukur dengan perbuatan (memanfaatkan nikmat untuk ketaatan).',
        },
        {
          heading: 'Memelihara Lisan & Menutupi Aib Orang Lain',
          detail:
            'Rasulullah SAW menegaskan barang siapa beriman kepada Allah dan hari akhir hendaklah berkata baik atau diam. Menyebarkan aib orang lain (ghibah/fitnah/cyberbullying) dilarang keras karena Allah akan menutupi aib siapa yang menjaga kehormatan saudaranya.',
        },
        {
          heading: 'Bahaya Perkelahian Antarpelajar (Tawuran)',
          detail:
            'Kekerasan dan tawuran merusak ukhuwah, melanggar hukum positif serta ajaran Islam yang menyeru perdamaian (ishlah). Pengendalian amarah (kadhzmul ghaizh) menjadi kunci menjaga kerukunan sekolah.',
        },
        {
          heading: 'Pengharaman Miras (Khamr) dan Narkoba',
          detail:
            'Khamr adalah segala sesuatu yang memabukkan dan merusak akal (Q.S. Al-Maidah: 90), dikategorikan sebagai rijs (kotor/keji) dan perbuatan setan. Narkotika diqiyaskan haram karena sama-sama merusak akal (hifzhul aql) dan jiwa (hifzhun nafs).',
        },
        {
          heading: 'Iman kepada Kitab-Kitab Allah SWT (Akidah)',
          detail:
            'Umat Islam wajib meyakini empat kitab samawi beserta penerimanya: Taurat (Nabi Musa AS), Zabur (Nabi Daud AS), Injil (Nabi Isa AS), dan Al-Qur’an (Nabi Muhammad SAW), serta suhuf Nabi Ibrahim AS dan Musa AS. Al-Qur’an berfungsi sebagai Muhaimin (penjaga, pembenar, dan penyempurna kitab terdahulu).',
        },
      ],
      companionNotes: [
        'Pembinaan Karakter Sekolah Aman Sidoarjo: Menolak tawuran antarpelajar, tidak menyebarkan tangkapan layar aib teman di grup obrolan, serta aktif mendukung program anti-narkoba BNN Kabupaten Sidoarjo.',
        'Hafalkan 3 pilar syukur (hati, lisan, perbuatan) dan Maqashid Syariah menjaga akal (hifzhul aql) sebagai kunci utama menjawab soal cerita kasus.',
      ],
      visualTables: [
        {
          title: 'Matriks Pilar Akhlak Terpuji & Pencegahan Kenakalan Remaja',
          headers: ['Nilai / Larangan', 'Dalil Utama', 'Dimensi Praktik', 'Dampak Sosial'],
          rows: [
            ['Menepati Janji', 'Q.S. Al-Isra: 34', 'Hadir tepat waktu, amanah tugas', 'Menumbuhkan kepercayaan publik'],
            ['Mensyukuri Nikmat', 'Q.S. Ibrahim: 7', 'Hati, lisan, amal saleh', 'Nikmat ditambah dan hati tenang'],
            ['Menjaga Lisan', 'H.R. Bukhari & Muslim', 'Berkata santun atau diam', 'Mencegah fitnah dan perundungan'],
            ['Menjauhi Khamr & Narkoba', 'Q.S. Al-Maidah: 90', 'Menjaga akal (hifzhul aql)', 'Generasi sehat, cerdas, berprestasi'],
          ],
        },
      ],
      examples: [
        {
          title: 'Etika Komentar di Ruang Digital',
          caseText:
            'Saat melihat teman membuat kekeliruan di media sosial, seorang siswa memilih menegur lewat pesan pribadi ketimbang mempermalukannya di kolom komentar publik.',
          sasKey:
            'Tindakan ini merupakan wujud nyata memelihara lisan dan menutupi aib saudara sesama Muslim.',
        },
        {
          title: 'Menolak Ajakan Minuman Keras',
          caseText:
            'Di lingkungan pergaulan, teman menawarkan minuman beralkohol dengan alasan solidaritas pertemanan.',
          sasKey:
            'Menolak secara tegas merupakan pelaksanaan Maqashid Syariah menjaga akal (hifzhul aql) sesuai Q.S. Al-Maidah: 90.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Syukur = Hati + Lisan + Perbuatan. Khamr & Narkoba haram mutlak karena merusak akal (hifzhul aql) dan membahayakan jiwa.',
    },
    {
      id: 'pabp-bab-3',
      number: 3,
      title: 'Dakwah, Khutbah, Tablig & Peradaban Islam Modern',
      illustrationId: 'pai-dakwah-modern',
      summary:
        'Penyampaian ajaran Islam melalui khutbah, tablig, dan dakwah mengikuti kaidah hikmah dan keteladanan. Pada masa modern (1800 M–sekarang), muncul tokoh pembaru yang membangkitkan semangat keilmuan dan kemerdekaan umat Islam.',
      readingPassage: {
        title: 'Teks Pokok Dakwah & Semangat Pembaruan Islam Jawa Timur',
        source: 'Buku Paket PAI & Budi Pekerti Kelas XI Kemendikbudristek (Q.S. An-Nahl: 125)',
        excerpt:
          '"Serulah (manusia) kepada jalan Tuhanmu dengan hikmah dan pengajaran yang baik, dan berdebatlah dengan mereka dengan cara yang baik." (Q.S. An-Nahl: 125).\nDi Indonesia, semangat tajdid masa modern tampak nyata melalui gerakan pendidikan K.H. Ahmad Dahlan dan penguatan pesantren serta kebangsaan oleh K.H. Hasyim Asy’ari di Jawa Timur.',
      },
      numberedPoints: [
        {
          heading: 'Perbedaan Khutbah, Tablig, dan Dakwah',
          detail:
            'Khutbah terikat syarat dan rukun ibadah tertentu (seperti khutbah Jumat, Idulfitri) dengan mimbar dan waktu khusus; Tablig berarti menyampaikan ajaran Islam kepada khalayak secara lisan/tulisan tanpa syarat rukun khutbah; Dakwah mencakup ajakan menyeluruh menuju kebaikan baik bil-lisan, bil-hal (perbuatan nyata), maupun bil-qalam (tulisan/media).',
        },
        {
          heading: 'Metode Dakwah dalam Q.S. An-Nahl: 125',
          detail:
            'Tiga metode dakwah Al-Qur’an: (1) Bil-hikmah (bijaksana sesuai tingkat pemahaman audiens), (2) Mau’idzah hasanah (nasihat yang lembut dan menyentuh), dan (3) Mujadalah billati hiya ahsan (diskusi santun berbasis argumen kuat).',
        },
        {
          heading: 'Rukun Khutbah Jumat',
          detail:
            'Rukun khutbah meliputi membaca hamdalah, membaca shalawat kepada Nabi Muhammad SAW, berwasiat ketakwaan, membaca ayat Al-Qur’an pada salah satu khutbah, serta mendoakan kaum mukminin pada khutbah kedua.',
        },
        {
          heading: 'Periodisasi Peradaban Islam Masa Modern (1800 M–Sekarang)',
          detail:
            'Setelah mengalami kemunduran pada abad pertengahan akhir, kesadaran umat Islam bangkit pada masa modern lewat gerakan tajdid (pembaruan) pemikiran, pendidikan, dan perjuangan melawan kolonialisme.',
        },
        {
          heading: 'Tokoh Pembaru Islam Masa Modern & Kontribusinya',
          detail:
            'Muhammad Abduh dan Jamaluddin Al-Afghani (Mesir/Pan-Islamisme & rasionalitas pendidikan), Rifa’ah Al-Tahtawi (penerjemahan ilmu modern), Sayyid Ahmad Khan (Aligarh College India), serta di Indonesia melalui K.H. Ahmad Dahlan (Muhammadiyah) dan K.H. Hasyim Asy’ari (Nahdlatul Ulama).',
        },
        {
          heading: 'Penyelenggaraan Jenazah (Fardhu Kifayah)',
          detail:
            'Kewajiban kolektif umat Islam terhadap jenazah meliputi 4 tahap: memandikan, mengkafani (sunnah 3 lapis kain putih untuk laki-laki dan 5 lapis untuk perempuan), menshalatkan (4 takbir tanpa rukuk dan sujud: Takbir 1 Al-Fatihah, Takbir 2 Shalawat, Takbir 3 Doa jenazah, Takbir 4 Doa penutup + Salam), lalu menguburkan menghadap kiblat.',
        },
      ],
      companionNotes: [
        'Bekal Konteks Jawa Timur & Sidoarjo: Tradisi pesantren di Sidoarjo dan Jombang mewarisi semangat K.H. Hasyim Asy’ari (Resolusi Jihad & cinta tanah air), memadukan dakwah bil-hal dan pendalaman ilmu umum.',
        'Bedakan dengan cermat: Khutbah Jumat memiliki syarat dan rukun ibadah (2 khutbah, duduk di antara keduanya, wasiat takwa); Tablig menyampaikan pesan tanpa rukun khutbah.',
      ],
      visualTables: [
        {
          title: 'Perbandingan Khutbah, Tablig, dan Dakwah serta Tokoh Pembaru',
          headers: ['Aspek', 'Karakteristik Utama', 'Ketentuan / Tokoh', 'Contoh Nyata'],
          rows: [
            ['Khutbah', 'Bagian dari ritual ibadah', 'Ada syarat & rukun (suci, 2 khutbah, duduk di antara 2 khutbah)', 'Khutbah Jumat & Khutbah Iduladha'],
            ['Tablig', 'Menyampaikan pesan Islam secara luas', 'Tidak terikat rukun shalat Jumat, komunikatif', 'Ceramah pengajian akbar atau siaran kajian'],
            ['Dakwah', 'Mengajak ke jalan Allah secara komprehensif', 'Bil-lisan, bil-hal, bil-qalam (Q.S. An-Nahl: 125)', 'Bakti sosial masjid & konten literasi digital'],
            ['Pembaruan Modern', 'Kebangkitan rasionalitas & pendidikan', 'Jamaluddin Al-Afghani, Muhammad Abduh, Ahmad Dahlan', 'Integrasi ilmu agama dan sains di sekolah'],
          ],
        },
      ],
      examples: [
        {
          title: 'Dakwah Bil-Hal Pelajar SMA',
          caseText:
            'Pengurus Rohis menggalang donasi buku bacaan dan sembako untuk panti asuhan saat bulan Ramadhan.',
          sasKey:
            'Aksi sosial nyata tanpa ceramah panjang merupakan bentuk dakwah bil-hal.',
        },
        {
          title: 'Semangat Tajdid di Indonesia',
          caseText:
            'Pendirian sekolah-sekolah modern yang memadukan kurikulum agama Islam dengan matematika, sains, dan keterampilan hidup oleh K.H. Ahmad Dahlan.',
          sasKey:
            'Menunjukkan pengaruh gagasan pembaruan Islam masa modern dalam bidang pendidikan.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Khutbah punya rukun ibadah; Tablig bersifat penyampaian pesan; Dakwah mencakup lisan, tulisan (bil-qalam), dan aksi sosial (bil-hal).',
    },
  ],
  quickReviewPoints: [
    'Ulul Albab dalam Q.S. Ali Imran: 190-191 menggabungkan dzikir (setiap kondisi) dan berpikir kritis meneliti alam semesta.',
    'Q.S. Ar-Rahman: 33 menekankan perlunya sulthan (ilmu pengetahuan & teknologi) untuk menembus penjuru langit dan bumi.',
    'Janji yang diucapkan wajib dipenuhi karena akan dimintai pertanggungjawaban (Q.S. Al-Isra: 34).',
    'Khamr dan narkoba diharamkan karena merusak akal (hifzhul aql) dan memicu permusuhan (Q.S. Al-Maidah: 90).',
    'Tiga metode dakwah (Q.S. An-Nahl: 125): Bil-Hikmah, Mau’idzah Hasanah, dan Mujadalah yang santun.',
    'Tokoh pembaru modern dunia: Jamaluddin Al-Afghani, Muhammad Abduh, Sayyid Ahmad Khan; Nusantara: K.H. Ahmad Dahlan & K.H. Hasyim Asy’ari.',
  ],
  coreRules: [
    { title: 'Q.S. Ali Imran: 190-191', formula: 'Tanda kebesaran Allah + Ciri Ulul Albab (Dzikir & Pikir)' },
    { title: 'Q.S. Ar-Rahman: 33', formula: 'Menembus langit/bumi wajib dengan Sulthan (Ilmu & Teknologi)' },
    { title: 'Tiga Pilar Syukur', formula: 'Mengakui dengan Hati + Mengucap Hamdalah + Beramal Saleh' },
    { title: 'Metode Dakwah', formula: 'Hikmah (bijak) + Mau’idzah Hasanah (lembut) + Mujadalah (santun)' },
  ],
  sasTips: [
    'Bedakan pertanyaan tentang tajwid berdasarkan huruf setelah nun sukun/tanwin atau mim sukun secara teliti.',
    'Untuk soal studi kasus akhlak remaja, pilih jawaban yang mengutamakan tabayyun, pengendalian diri, dan kemaslahatan umum.',
    'Bedakan khutbah (terikat rukun & waktu ibadah) dengan tablig dan dakwah bil-hal.',
    'Cocokkan nama tokoh pembaru Islam modern dengan wilayah serta gagasan utamanya (misalnya Al-Afghani dengan Pan-Islamisme).',
  ],
  officialSources: [
    {
      title: 'Pendidikan Agama Islam dan Budi Pekerti SMA/SMK Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen RI (Abd. Rahman & Hery Nugroho)',
      description: 'Buku teks utama Kurikulum Merdeka resmi untuk Kelas XI SMA/SMK yang digunakan di Sidoarjo.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Qur’an Kemenag RI - Teks, Terjemah, dan Tafsir Resmi',
      publisher: 'Lajnah Pentashihan Mushaf Al-Qur’an Kemenag RI',
      description: 'Rujukan verifikasi teks, terjemahan, dan tafsir Q.S. Ali Imran: 190-191, Ar-Rahman: 33, dan Al-Maidah: 48.',
      url: 'https://quran.kemenag.go.id',
    },
    {
      title: 'Ruang GTK — Modul Ajar & Perangkat PAI Fase F',
      publisher: 'Kemendikdasmen RI',
      description: 'Portal resmi modul ajar guru PAI SMA dan latihan tajwid serta fikih terstandar nasional.',
      url: 'https://guru.kemendikdasmen.go.id',
    },
    {
      title: 'Ruangguru — Rangkuman Materi & Prediksi Soal SAS PAI Kelas 11',
      publisher: 'Ruangguru Indonesia',
      description: 'Artikel penjelasan mudah dipahami disertai bank prediksi soal SAS PAI Semester 1.',
      url: 'https://www.ruangguru.com',
    },
  ],
  questions: [
    {
      id: 'pabp-q1',
      chapterId: 'pabp-bab-1',
      chapterTitle: 'Berpikir Kritis & Semangat Mencintai IPTEK',
      prompt: 'Menurut Q.S. Ali Imran ayat 190, tanda-tanda kebesaran Allah SWT di alam semesta berupa penciptaan langit dan bumi serta pergantian malam dan siang diperuntukkan bagi golongan ....',
      options: ['Ulul Albab', 'Ashabul Kahfi', 'Ahli Kitab', 'Bani Israil'],
      correctIndex: 0,
      explanation: 'Akhir Q.S. Ali Imran: 190 berbunyi "la-aayaatil li-ulil albaab", artinya tanda-tanda kebesaran Allah tersebut menjadi pelajaran berharga bagi orang-orang berakal sehat (Ulul Albab).',
    },
    {
      id: 'pabp-q2',
      chapterId: 'pabp-bab-1',
      chapterTitle: 'Berpikir Kritis & Semangat Mencintai IPTEK',
      prompt: 'Dua aktivitas utama yang melekat pada pribadi Ulul Albab sebagaimana dijelaskan dalam Q.S. Ali Imran ayat 191 adalah ....',
      options: [
        'Berdagang jujur dan menimbun harta',
        'Berdzikir dan memikirkan ciptaan Allah',
        'Berdebat keras dan menolak sains modern',
        'Menghafal syair dan berdiam di gua',
      ],
      correctIndex: 1,
      explanation: 'Ayat 191 menyebut Ulul Albab senantiasa mengingat Allah (berdzikir) saat berdiri, duduk, dan berbaring, serta memikirkan (bertafakkur) penciptaan langit dan bumi.',
    },
    {
      id: 'pabp-q3',
      chapterId: 'pabp-bab-1',
      chapterTitle: 'Berpikir Kritis & Semangat Mencintai IPTEK',
      prompt: 'Makna kata "sulthan" dalam Q.S. Ar-Rahman ayat 33 yang menjadi syarat bagi manusia untuk menembus penjuru langit dan bumi adalah ....',
      options: [
        'Kekayaan emas yang melimpah',
        'Pasukan perang yang sangat besar',
        'Kekuatan ilmu pengetahuan dan teknologi',
        'Gelar bangsawan kerajaan masa lalu',
      ],
      correctIndex: 2,
      explanation: 'Para mufasir menjelaskan kata sulthan pada Q.S. Ar-Rahman: 33 bermakna kekuatan ilmu pengetahuan, akal budi, dan teknologi yang dianugerahkan Allah SWT.',
    },
    {
      id: 'pabp-q4',
      chapterId: 'pabp-bab-1',
      chapterTitle: 'Berpikir Kritis & Semangat Mencintai IPTEK',
      prompt: 'Perhatikan tabel potongan lafal berikut agar analisis hukum tajwidnya tepat.',
      questionTable: {
        title: 'Tabel Identifikasi Tajwid Q.S. Ar-Rahman: 33',
        headers: ['Nomor', 'Potongan Lafal', 'Huruf Bertemu'],
        rows: [
          ['1', 'In istatha’tum', 'Nun sukun + hamzah washal'],
          ['2', 'An tanfudzuu', 'Nun sukun + ta'],
          ['3', 'Min aqthaari', 'Nun sukun + hamzah qatha’'],
          ['4', 'Faa-nfudzuu', 'Nun sukun + fa'],
        ],
      },
      options: [
        'Nomor 1 adalah Idgham Bilaghunnah',
        'Nomor 2 adalah Iqlab penuh',
        'Nomor 4 adalah Idzhar Halqi',
        'Nomor 3 adalah Idzhar Halqi',
      ],
      correctIndex: 3,
      explanation: 'Pada "Min aqthaari", nun sukun bertemu hamzah (huruf tenggorokan/halqi), sehingga dibaca jelas (Idzhar Halqi). Nomor 2 dan 4 termasuk Ikhfa Haqiqi.',
    },
    {
      id: 'pabp-q5',
      chapterId: 'pabp-bab-1',
      chapterTitle: 'Berpikir Kritis & Semangat Mencintai IPTEK',
      prompt: 'Ketika membaca lafal "ulil-albaab" secara waqaf di akhir Q.S. Ali Imran ayat 190, huruf ba pada akhir kata dibaca memantul kuat dengan hukum ....',
      options: ['Qalqalah Kubra', 'Qalqalah Sughra', 'Mad Wajib Muttashil', 'Idgham Mutaqaribain'],
      correctIndex: 0,
      explanation: 'Huruf ba termasuk huruf qalqalah. Karena berada di akhir kalimat dan diwaqafkan (dimatikan karena berhenti), bacaannya memantul tebal disebut Qalqalah Kubra.',
    },
    {
      id: 'pabp-q6',
      chapterId: 'pabp-bab-1',
      chapterTitle: 'Berpikir Kritis & Semangat Mencintai IPTEK',
      prompt: 'Raka menerima unggahan viral yang mengklaim air rebusan tertentu menyembuhkan semua penyakit kronis tanpa bukti medis. Sikap berpikir kritis sesuai ajaran Islam adalah ....',
      options: [
        'Langsung membagikan ke grup keluarga',
        'Melakukan tabayyun ke sumber ilmiah terpercaya',
        'Memaksa teman kelas mempercayai unggahan tersebut',
        'Menghapus akun media sosial seluruh teman',
      ],
      correctIndex: 1,
      explanation: 'Tabayyun (klarifikasi/verifikasi fakta) merupakan perwujudan berpikir kritis dan etika ilmiah agar tidak menyebarkan kabar palsu.',
    },
    {
      id: 'pabp-q7',
      chapterId: 'pabp-bab-1',
      chapterTitle: 'Berpikir Kritis & Semangat Mencintai IPTEK',
      prompt: 'Kesimpulan lisan yang diucapkan oleh kaum Ulul Albab setelah merenungkan penciptaan langit dan bumi pada Q.S. Ali Imran ayat 191 berbunyi ....',
      options: [
        'Alam semesta muncul secara kebetulan',
        'Manusia bebas mengeksploitasi alam tanpa batas',
        'Tuhan tidak menciptakan semua ini dengan sia-sia',
        'Ilmu pengetahuan terpisah dari nilai ketuhanan',
      ],
      correctIndex: 2,
      explanation: 'Ucapan mereka dalam ayat 191 adalah "Rabbanaa maa khalaqta haadzaa baathilan", artinya Ya Tuhan kami, tidaklah Engkau menciptakan semua ini sia-sia.',
    },
    {
      id: 'pabp-q8',
      chapterId: 'pabp-bab-1',
      chapterTitle: 'Berpikir Kritis & Semangat Mencintai IPTEK',
      prompt: 'Pelajar Muslim mengembangkan aplikasi pengingat jadwal shalat dan penyaring berita hoaks. Perilaku ini menunjukkan bahwa kemajuan IPTEK harus diarahkan untuk ....',
      options: [
        'Mencari popularitas sesaat di internet',
        'Menyaingi karya siswa sekolah lain secara paksa',
        'Menggantikan seluruh ibadah wajib harian',
        'Kemaslahatan manusia dan pengabdian kepada Allah',
      ],
      correctIndex: 3,
      explanation: 'Dalam Islam, pengembangan ilmu pengetahuan dan teknologi wajib berlandaskan nilai tauhid dan ditujukan bagi kemaslahatan umat manusia.',
    },
    {
      id: 'pabp-q9',
      chapterId: 'pabp-bab-1',
      chapterTitle: 'Berpikir Kritis & Semangat Mencintai IPTEK',
      prompt: 'Pada lafal "khalqis-samaawaati" terdapat alif lam yang bertemu huruf sin sehingga alif lam tidak dibaca jelas, melainkan dilebur ke huruf sin. Hukum tajwidnya adalah ....',
      options: ['Alif Lam Syamsiyah', 'Alif Lam Qamariyah', 'Mad Jaiz Munfashil', 'Ikhfa Syafawi'],
      correctIndex: 0,
      explanation: 'Huruf sin termasuk 14 huruf Syamsiyah, sehingga alif lam ta’rif dilebur (idgham) ke dalam huruf sin dan dinamakan Alif Lam Syamsiyah.',
    },
    {
      id: 'pabp-q10',
      chapterId: 'pabp-bab-1',
      chapterTitle: 'Berpikir Kritis & Semangat Mencintai IPTEK',
      prompt: 'Siti dan teman-teman kelas XI IPS bersepakat mengikuti kompetisi karya tulis ilmiah secara jujur serta saling berbagi catatan belajar agar seluruh kelas berprestasi. Sikap berlomba dalam kebaikan ini sesuai dengan perintah ....',
      options: [
        'Fastabiqul khairat dalam Q.S. Al-Maidah: 48',
        'Kadhzmul ghaizh dalam hadis menahan amarah',
        'Idzhar syafawi pada bacaan mim sukun',
        'Qalqalah kubra pada huruf waqaf di akhir ayat',
      ],
      correctIndex: 0,
      explanation: 'Q.S. Al-Maidah: 48 memerintahkan umat Islam untuk fastabiqul khairat (berlomba-lomba berbuat kebaikan) dengan sportivitas dan kejujuran.',
    },
    {
      id: 'pabp-q11',
      chapterId: 'pabp-bab-2',
      chapterTitle: 'Akhlak Mulia & Menjauhi Perbuatan Tercela',
      prompt: 'Berdasarkan Q.S. Al-Isra ayat 34, alasan utama umat Islam wajib memenuhi setiap janji yang telah diucapkan adalah karena ....',
      options: [
        'Janji selalu dicatat oleh aparat desa setempat',
        'Pelanggar janji otomatis dikeluarkan dari sekolah',
        'Setiap janji pasti akan dimintai pertanggungjawaban',
        'Janji hanya berlaku dalam transaksi jual beli',
      ],
      correctIndex: 2,
      explanation: 'Q.S. Al-Isra: 34 menegaskan "innal-‘ahda kaana mas-uulaa" yang berarti sesungguhnya janji itu pasti dimintai pertanggungjawabannya di hadapan Allah SWT.',
    },
    {
      id: 'pabp-q12',
      chapterId: 'pabp-bab-2',
      chapterTitle: 'Akhlak Mulia & Menjauhi Perbuatan Tercela',
      prompt: 'Perhatikan tabel perilaku siswa berikut untuk menentukan wujud syukur yang lengkap.',
      questionTable: {
        title: 'Dimensi Syukur Pelajar Kelas XI',
        headers: ['Siswa', 'Sikap Hati', 'Ucapan Lisan', 'Tindakan Nyata'],
        rows: [
          ['Fajar', 'Yakin nilai berasal dari usaha sendiri', 'Tidak mengucap hamdalah', 'Berbagi catatan ke teman'],
          ['Nadia', 'Mengakui rezeki dari Allah', 'Mengucapkan Alhamdulillah', 'Memakai uang jajan untuk sedekah'],
          ['Bima', 'Merasa kurang terus-menerus', 'Mengeluh setiap hari', 'Menabung seluruh uang'],
          ['Sinta', 'Mengakui nikmat dari Allah', 'Sering membanggakan diri', 'Membeli barang mewah'],
        ],
      },
      options: [
        'Fajar karena langsung berbagi catatan kelas',
        'Bima karena rajin menabung uang saku',
        'Sinta karena mengakui nikmat dari Allah',
        'Nadia karena memenuhi syukur hati, lisan, dan amal',
      ],
      correctIndex: 3,
      explanation: 'Syukur yang sempurna mencakup tiga dimensi sekaligus: meyakini nikmat dari Allah (hati), memuji-Nya (lisan), dan menggunakannya untuk ketaatan (perbuatan).',
    },
    {
      id: 'pabp-q13',
      chapterId: 'pabp-bab-2',
      chapterTitle: 'Akhlak Mulia & Menjauhi Perbuatan Tercela',
      prompt: 'Hadis riwayat Bukhari dan Muslim mengajarkan bahwa tanda seseorang beriman kepada Allah dan hari akhir dalam berinteraksi sosial adalah ....',
      options: [
        'Berkata yang baik atau memilih diam',
        'Berbicara panjang lebar agar disegani',
        'Membongkar kesalahan teman di forum kelas',
        'Membalas ejekan dengan kalimat lebih pedas',
      ],
      correctIndex: 0,
      explanation: 'Sabda Nabi SAW: "Man kaana yu’minu billaahi wal-yaumil aakhiri falyaqul khairan au liyashmut" (berkata baik atau diam).',
    },
    {
      id: 'pabp-q14',
      chapterId: 'pabp-bab-2',
      chapterTitle: 'Akhlak Mulia & Menjauhi Perbuatan Tercela',
      prompt: 'Seseorang yang mengetahui kesalahan pribadi temannya lalu memilih menasihati secara empat mata tanpa menyebarkannya di media sosial berarti telah mengamalkan akhlak ....',
      options: [
        'Berfoya-foya demi kehormatan teman',
        'Menutupi aib saudara dan menjaga lisan',
        'Membiarkan kemungkaran demi popularitas',
        'Menghindari tanggung jawab sebagai sahabat',
      ],
      correctIndex: 1,
      explanation: 'Menutup aib saudara bukan berarti membenarkan dosa, melainkan menasihati secara terhormat agar tidak mempermalukannya di depan umum.',
    },
    {
      id: 'pabp-q15',
      chapterId: 'pabp-bab-2',
      chapterTitle: 'Akhlak Mulia & Menjauhi Perbuatan Tercela',
      prompt: 'Dalam Q.S. Al-Maidah ayat 90, khamr (minuman keras), berjudi, berkorban untuk berhala, dan mengundi nasib dengan anak panah disebut sebagai ....',
      options: [
        'Tradisi yang boleh ditoleransi saat pesta',
        'Perbuatan makruh yang ringan hukumnya',
        'Perbuatan keji dan termasuk perbuatan setan',
        'Ujian keberanian bagi pemuda masa kini',
      ],
      correctIndex: 2,
      explanation: 'Q.S. Al-Maidah: 90 menyebut keempat hal tersebut "rijsun min ‘amalisy-syaithaan" (perbuatan keji dan termasuk perbuatan setan) sehingga wajib dijauhi.',
    },
    {
      id: 'pabp-q16',
      chapterId: 'pabp-bab-2',
      chapterTitle: 'Akhlak Mulia & Menjauhi Perbuatan Tercela',
      prompt: 'Pengharaman narkotika dan obat-obatan terlarang dalam hukum Islam disamakan dengan khamr karena sama-sama merusak salah satu tujuan syariat (Maqashid Syariah), yaitu ....',
      options: [
        'Menjaga keturunan dari kemiskinan ekonomi',
        'Menjaga harta benda dari pencurian jalanan',
        'Menjaga kehormatan gelar keluarga besar',
        'Menjaga akal sehat dan keselamatan jiwa',
      ],
      correctIndex: 3,
      explanation: 'Narkoba menghilangkan kesadaran akal (hifzhul aql) dan mengancam nyawa (hifzhun nafs), sehingga hukumnya haram sebagaimana khamr.',
    },
    {
      id: 'pabp-q17',
      chapterId: 'pabp-bab-2',
      chapterTitle: 'Akhlak Mulia & Menjauhi Perbuatan Tercela',
      prompt: 'Langkah preventif paling bijak yang dilakukan pengurus OSIS untuk mencegah perkelahian antarpelajar akibat provokasi di media sosial adalah ....',
      options: [
        'Mengadakan dialog damai dan literasi anti-hoaks',
        'Menutup seluruh kegiatan ekstrakurikuler olahraga',
        'Membalas komentar provokatif secara beramai-ramai',
        'Melarang siswa membawa ponsel ke lingkungan rumah',
      ],
      correctIndex: 0,
      explanation: 'Membangun ukhuwah lewat dialog damai (ishlah) dan edukasi tabayyun memutus akar provokasi pemicu tawuran pelajar.',
    },
    {
      id: 'pabp-q18',
      chapterId: 'pabp-bab-2',
      chapterTitle: 'Akhlak Mulia & Menjauhi Perbuatan Tercela',
      prompt: 'Menurut Q.S. Ibrahim ayat 7, balasan yang dijanjikan Allah SWT bagi hamba-Nya yang senantiasa bersyukur atas nikmat yang diterima adalah ....',
      options: [
        'Dibebaskan dari kewajiban bekerja keras',
        'Ditambah nikmat-Nya secara berlipat ganda',
        'Diberi kekuasaan atas seluruh negeri tetangga',
        'Dijauhkan dari segala bentuk ujian hidup',
      ],
      correctIndex: 1,
      explanation: 'Q.S. Ibrahim: 7 menegaskan: "La-in syakartum la-aziidannakum" (Jika kamu bersyukur, pasti Aku akan menambah nikmat kepadamu).',
    },
    {
      id: 'pabp-q19',
      chapterId: 'pabp-bab-2',
      chapterTitle: 'Akhlak Mulia & Menjauhi Perbuatan Tercela',
      prompt: 'Janji seorang siswa untuk mengikuti ujian secara jujur tanpa menyontek termasuk kategori janji yang mengikat dengan ....',
      options: [
        'Panitia lomba antarsekolah saja',
        'Pengurus perpustakaan daerah saja',
        'Allah SWT, diri sendiri, dan sesama',
        'Petugas keamanan gerbang sekolah saja',
      ],
      correctIndex: 2,
      explanation: 'Ikrar kejujuran mengikat hubungan pertanggungjawaban kepada Allah SWT (hablum minallah), sesama/guru (hablum minannas), dan integritas diri sendiri.',
    },
    {
      id: 'pabp-q20',
      chapterId: 'pabp-bab-2',
      chapterTitle: 'Akhlak Mulia & Menjauhi Perbuatan Tercela',
      prompt: 'Mengonsumsi minuman beralkohol meski dalam takaran sangat sedikit tetap dilarang dalam ajaran Islam karena kaidah fikih menyatakan bahwa ....',
      options: [
        'Harganya selalu mahal dan memberatkan pelajar',
        'Rasanya pahit dan tidak disukai anak muda',
        'Warnanya menyerupai minuman khas kerajaan kuno',
        'Sesuatu yang banyaknya memabukkan, sedikitnya pun haram',
      ],
      correctIndex: 3,
      explanation: 'Hadis Nabi SAW menyatakan: "Maa askara katsiiruhu faqaliiluhu haraam" (Apa yang banyaknya memabukkan, maka sedikitnya tetap haram).',
    },
    {
      id: 'pabp-q21',
      chapterId: 'pabp-bab-3',
      chapterTitle: 'Dakwah, Khutbah, Tablig & Peradaban Islam Modern',
      prompt: 'Perbedaan mendasar antara khutbah Jumat dengan tablig akbar terletak pada ....',
      options: [
        'Keterikatan syarat, rukun, dan waktu ibadah',
        'Kewajiban menggunakan bahasa Arab seluruhnya',
        'Jumlah peserta yang wajib hadir di masjid',
        'Larangan menyampaikan pesan akhlak sosial',
      ],
      correctIndex: 0,
      explanation: 'Khutbah Jumat merupakan bagian integral dari rangkaian shalat Jumat yang memiliki syarat, rukun, dan waktu tertentu, sedangkan tablig bersifat lebih fleksibel.',
    },
    {
      id: 'pabp-q22',
      chapterId: 'pabp-bab-3',
      chapterTitle: 'Dakwah, Khutbah, Tablig & Peradaban Islam Modern',
      prompt: 'Seorang pendakwah menyampaikan ajaran Islam melalui program pelatihan keterampilan wirausaha dan santunan dhuafa. Pendekatan tersebut dikenal sebagai ....',
      options: ['Dakwah bil-qalam', 'Dakwah bil-hal', 'Khutbah muqayyad', 'Mujadalah syafawi'],
      correctIndex: 1,
      explanation: 'Dakwah bil-hal adalah dakwah melalui perbuatan nyata atau pemberdayaan sosial yang langsung dirasakan manfaatnya oleh masyarakat.',
    },
    {
      id: 'pabp-q23',
      chapterId: 'pabp-bab-3',
      chapterTitle: 'Dakwah, Khutbah, Tablig & Peradaban Islam Modern',
      prompt: 'Perhatikan tabel aktivitas keagamaan berikut ini untuk membedakan konsepnya.',
      questionTable: {
        title: 'Klasifikasi Praktik Penyampaian Ajaran Islam',
        headers: ['Aktivitas', 'Media / Tempat', 'Ciri Pelaksanaan'],
        rows: [
          ['A', 'Mimbar Jumat sebelum shalat', 'Membaca hamdalah, shalawat, wasiat takwa, ayat Al-Qur’an, doa'],
          ['B', 'Aula sekolah tanpa rukun khusus', 'Ceramah interaktif tentang etika pergaulan remaja'],
          ['C', 'Portal artikel daring', 'Menulis esai islami bernapas toleransi dan kedamaian'],
          ['D', 'Banjir bandang di desa', 'Mendirikan dapur umum dan layanan kesehatan gratis'],
        ],
      },
      options: [
        'Aktivitas B termasuk Khutbah Jumat',
        'Aktivitas D termasuk Dakwah bil-qalam',
        'Aktivitas A memenuhi rukun Khutbah',
        'Aktivitas C termasuk Tablig mimbar',
      ],
      correctIndex: 2,
      explanation: 'Aktivitas A memuat kelima rukun khutbah Jumat (hamdalah, shalawat, wasiat takwa, ayat Al-Qur’an, dan doa kaum mukminin). C adalah bil-qalam, D adalah bil-hal.',
    },
    {
      id: 'pabp-q24',
      chapterId: 'pabp-bab-3',
      chapterTitle: 'Dakwah, Khutbah, Tablig & Peradaban Islam Modern',
      prompt: 'Dalam Q.S. An-Nahl ayat 125, istilah "mujadalah billati hiya ahsan" bermakna berdakwah dengan cara ....',
      options: [
        'Menghindar dari dialog dengan kelompok berbeda',
        'Menuntut audiens menghafal seluruh kitab tafsir',
        'Menyerang kepribadian lawan bicara secara terbuka',
        'Berdiskusi secara santun memakai argumen terbaik',
      ],
      correctIndex: 3,
      explanation: 'Mujadalah billati hiya ahsan berarti bertukar pikiran atau berdebat dengan cara yang paling baik, santun, rasional, dan saling menghargai.',
    },
    {
      id: 'pabp-q25',
      chapterId: 'pabp-bab-3',
      chapterTitle: 'Dakwah, Khutbah, Tablig & Peradaban Islam Modern',
      prompt: 'Dalam tata cara khutbah Jumat, sikap yang wajib dilakukan khatib di antara khutbah pertama dan khutbah kedua adalah ....',
      options: [
        'Duduk sejenak dengan tuma’ninah',
        'Turun dari mimbar untuk berwudhu ulang',
        'Mengajak jamaah berdiskusi tanya jawab',
        'Membagikan lembaran materi kepada jamaah',
      ],
      correctIndex: 0,
      explanation: 'Salah satu syarat sah dua khutbah Jumat menurut jumhur ulama adalah duduk sebentar dengan tuma’ninah di antara khutbah pertama dan khutbah kedua.',
    },
    {
      id: 'pabp-q26',
      chapterId: 'pabp-bab-3',
      chapterTitle: 'Dakwah, Khutbah, Tablig & Peradaban Islam Modern',
      prompt: 'Saat seorang warga muslim meninggal dunia di kampung, warga bergotong royong memandikan, mengkafani, menyalatkan empat takbir tanpa rukuk, hingga memakamkannya. Kewajiban kolektif ini disebut ....',
      options: [
        'Sunnah muakkad yang boleh ditinggalkan',
        'Fardhu kifayah yang gugur bila terlaksana',
        'Fardhu ain yang wajib bagi setiap balita',
        'Syarat sah khutbah Jumat di atas mimbar',
      ],
      correctIndex: 1,
      explanation: 'Penyelenggaraan jenazah berhukum fardhu kifayah: apabila sebagian umat Islam di wilayah tersebut sudah melaksanakannya, kewajiban bagi warga lainnya gugur.',
    },
    {
      id: 'pabp-q27',
      chapterId: 'pabp-bab-3',
      chapterTitle: 'Dakwah, Khutbah, Tablig & Peradaban Islam Modern',
      prompt: 'Tokoh pembaru Islam asal Mesir yang memelopori pembaruan sistem pendidikan Universitas Al-Azhar serta menekankan keterbukaan pintu ijtihad adalah ....',
      options: [
        'Ibnu Khaldun Al-Maghribi',
        'Sultan Sulaiman Al-Qanuni',
        'Syekh Muhammad Abduh',
        'Al-Kindi Sang Filosof',
      ],
      correctIndex: 2,
      explanation: 'Syekh Muhammad Abduh (1849-1905) dikenal sebagai tokoh pembaru dari Mesir yang menggagas modernisasi kurikulum Al-Azhar dan penguatan rasionalitas beragama.',
    },
    {
      id: 'pabp-q28',
      chapterId: 'pabp-bab-3',
      chapterTitle: 'Dakwah, Khutbah, Tablig & Peradaban Islam Modern',
      prompt: 'Perhatikan tabel tokoh pembaru Islam masa modern dan gagasannya berikut ini.',
      questionTable: {
        title: 'Pemetaan Tokoh Pembaru Islam Masa Modern',
        headers: ['Tokoh', 'Wilayah', 'Gagasan / Karya Utama'],
        rows: [
          ['Jamaluddin Al-Afghani', 'Timur Tengah', 'Pan-Islamisme & perlawanan kolonialisme'],
          ['Sayyid Ahmad Khan', 'India', 'Pendirian Muhammadan Anglo-Oriental College (Aligarh)'],
          ['K.H. Ahmad Dahlan', 'Indonesia', 'Pendirian Muhammadiyah & sekolah Islam modern'],
          ['K.H. Hasyim Asy’ari', 'Indonesia', 'Pendirian Nahdlatul Ulama & penguatan pesantren'],
        ],
      },
      options: [
        'Sayyid Ahmad Khan memimpin gerakan Pan-Islamisme di Turki',
        'K.H. Ahmad Dahlan mendirikan Aligarh College di India',
        'Jamaluddin Al-Afghani fokus menutup seluruh pesantren',
        'K.H. Hasyim Asy’ari memajukan pesantren dan mendirikan NU',
      ],
      correctIndex: 3,
      explanation: 'Berdasarkan data sejarah dan tabel, K.H. Hasyim Asy’ari mendirikan Nahdlatul Ulama (1926) serta memperkuat pendidikan pesantren dan semangat kebangsaan.',
    },
    {
      id: 'pabp-q29',
      chapterId: 'pabp-bab-3',
      chapterTitle: 'Dakwah, Khutbah, Tablig & Peradaban Islam Modern',
      prompt: 'Dampak positif gerakan pembaruan Islam masa modern terhadap perjuangan kemerdekaan Indonesia pada awal abad ke-20 adalah ....',
      options: [
        'Lahirnya organisasi Islam modern yang mencerdaskan bangsa',
        'Terhentinya seluruh pengiriman pelajar ke luar negeri',
        'Berakhirnya pengajaran ilmu umum di sekolah dasar',
        'Menghilangnya tradisi musyawarah di lingkungan desa',
      ],
      correctIndex: 0,
      explanation: 'Pembaruan Islam mendorong berdirinya organisasi sosial-keagamaan dan pendidikan modern (seperti Muhammadiyah, NU, Sarekat Islam) yang menggerakkan kesadaran kemerdekaan.',
    },
    {
      id: 'pabp-q30',
      chapterId: 'pabp-bab-3',
      chapterTitle: 'Dakwah, Khutbah, Tablig & Peradaban Islam Modern',
      prompt: 'Nilai utama yang dapat diteladani siswa kelas XI IPS dari tokoh pembaru Islam masa modern untuk menghadapi era globalisasi saat ini adalah ....',
      options: [
        'Menolak seluruh teknologi baru dari luar negeri',
        'Menguasai ilmu modern sambil teguh menjaga iman',
        'Meninggalkan budaya lokal demi gaya hidup asing',
        'Mengutamakan perdebatan cabang tanpa aksi nyata',
      ],
      correctIndex: 1,
      explanation: 'Semangat pembaru modern mengajarkan sikap terbuka menyerap ilmu pengetahuan dan teknologi bermanfaat sambil tetap berpegang teguh pada nilai keimanan Islam.',
    },
  ],
};
