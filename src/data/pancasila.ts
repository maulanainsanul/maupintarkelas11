import type { Subject } from '../types';

export const pancasilaSubject: Subject = {
  id: 'pancasila-11',
  code: 'PP-11',
  name: 'Pendidikan Pancasila',
  shortName: 'Pancasila',
  category: 'Wajib',
  audioLang: 'id-ID',
  texture: 'mc-tex-redstone',
  accentHex: '#8f221d',
  bookRef: 'Sri Cahyati, Siti Nurjanah & Ali Usman (Kemendikbudristek, Kelas XI)',
  description:
    'Mempelajari Pancasila sebagai ideologi terbuka dan kedudukannya dalam kehidupan bernegara, pelaksanaan demokrasi berdasarkan UUD NRI Tahun 1945, serta harmoni keberagaman dan budaya taat hukum.',
  chapters: [
    {
      id: 'pancasila-bab-1',
      number: 1,
      title: 'Menjiwai Pancasila sebagai Ideologi Terbuka',
      illustrationId: 'pancasila-ideologi-terbuka',
      summary:
        'Pancasila merupakan dasar negara, pandangan hidup bangsa, sekaligus ideologi terbuka yang mampu berinteraksi dengan perkembangan zaman tanpa mengubah nilai dasarnya.',
      readingPassage: {
        title: 'Teks Pokok: Alinea IV Pembukaan UUD NRI Tahun 1945 & Dimensi Ideologi',
        source: 'Buku Paket Pendidikan Pancasila Kelas XI Kemendikbudristek & BPIP',
        excerpt:
          '"...maka disusunlah Kemerdekaan Kebangsaan Indonesia itu dalam suatu Undang-Undang Dasar Negara Indonesia, yang terbentuk dalam suatu susunan Negara Republik Indonesia yang berkedaulatan rakyat dengan berdasar kepada Ketuhanan Yang Maha Esa, Kemanusiaan yang adil dan beradab, Persatuan Indonesia, dan Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan, serta dengan mewujudkan suatu keadilan sosial bagi seluruh rakyat Indonesia."',
      },
      numberedPoints: [
        {
          heading: 'Keterkaitan Antarsila dalam Pancasila',
          detail:
            'Kelima sila Pancasila bersifat hierarkis piramidal dan saling menjiwai: sila pertama menjiwai sila kedua hingga kelima, sehingga tidak boleh dipahami secara terpisah-pisah.',
        },
        {
          heading: 'Tiga Dimensi Nilai Ideologi Terbuka (Alfian & Moerdiono)',
          detail:
            'Pancasila mengandung nilai dasar (hakikat sila yang tetap dan tidak berubah), nilai instrumental (penjabaran dalam UUD, undang-undang, dan lembaga negara), serta nilai praksis (perwujudan nyata dalam perilaku masyarakat sehari-hari).',
        },
        {
          heading: 'Tiga Dimensi Ideologi Menurut Alfian',
          detail:
            'Ideologi terbuka memiliki dimensi realitas (berakar dari nilai nyata masyarakat Indonesia), dimensi idealisme (memberi cita-cita masa depan), dan dimensi fleksibilitas/pengembangan (membuka pemikiran baru tanpa mengorbankan nilai dasar).',
        },
        {
          heading: 'Pancasila vs Ideologi Tertutup',
          detail:
            'Berbeda dari ideologi tertutup yang bersifat dogmatis, kaku, dan dipaksakan oleh kelompok elite, Pancasila lahir dari konsensus bangsa dan menjunjung tinggi hak asasi serta musyawarah.',
        },
        {
          heading: 'Batas Keterbukaan Ideologi Pancasila',
          detail:
            'Keterbukaan Pancasila bukan kebebasan mutlak; pembaruan tidak boleh bertentangan dengan stabilitas nasional yang dinamis, larangan terhadap komunisme/Marxisme-Leninisme (TAP MPRS No. XXV/MPRS/1966), serta larangan separatisme dan radikalisme.',
        },
        {
          heading: 'Lima Kedudukan Utama Pancasila dalam Bernegara',
          detail:
            'Selain sebagai ideologi terbuka, Pancasila berkedudukan sebagai: (1) Dasar Negara (staatfundamentalnorm), (2) Pandangan Hidup Bangsa (way of life), (3) Sumber dari Segala Sumber Hukum Negara (Pasal 2 UU No. 12/2011), (4) Kepribadian Bangsa, dan (5) Perjanjian Luhur pendiri bangsa.',
        },
      ],
      companionNotes: [
        'Bekal Modul Pendamping SMA Sidoarjo: Nilai Instrumental Pancasila di tingkat daerah diwujudkan melalui Peraturan Daerah (Perda) Kabupaten Sidoarjo, seperti Perda Penyelenggaraan Pendidikan dan Perda Perlindungan Lahan Pertanian Pangan Berkelanjutan.',
        'Ingat pembeda di soal SAS: Nilai Dasar/Instrumental/Praksis adalah tingkatan operasional nilai, sedangkan Realitas/Idealisme/Fleksibilitas adalah tiga dimensi keterbukaan ideologi menurut Alfian.',
      ],
      visualTables: [
        {
          title: 'Tingkatan Nilai Pancasila sebagai Ideologi Terbuka',
          headers: ['Tingkatan Nilai', 'Sifat', 'Bentuk Konkret', 'Contoh Penerapan'],
          rows: [
            ['Nilai Dasar', 'Abstrak, tetap, universal', 'Ketuhanan, Kemanusiaan, Persatuan, Kerakyatan, Keadilan', 'Sila 1–5 Pembukaan UUD NRI 1945'],
            ['Nilai Instrumental', 'Kontekstual, dapat disesuaikan', 'Pasal UUD NRI 1945, UU, PP, Perda', 'UU Sistem Pendidikan Nasional & UU Perlindungan Anak'],
            ['Nilai Praksis', 'Nyata, dinamis dalam kehidupan', 'Sikap dan perbuatan warga negara', 'Gotong royong, toleransi beragama, musyawarah kelas'],
          ],
        },
      ],
      examples: [
        {
          title: 'Adaptasi Teknologi Digital dalam Demokrasi',
          caseText:
            'Pemerintah daerah menggunakan aplikasi pengaduan publik daring agar warga bisa menyampaikan aspirasi pembangunan secara cepat.',
          sasKey:
            'Ini mencerminkan dimensi fleksibilitas sekaligus penjabaran nilai instrumental dan praksis sila ke-4.',
        },
        {
          title: 'Menolak Paham Anti-Pancasila',
          caseText:
            'Masyarakat menolak organisasi yang berniat mengganti dasar negara dengan sistem otoriter yang melanggar hak warga.',
          sasKey:
            'Sesuai prinsip batas keterbukaan ideologi Pancasila bahwa nilai dasar tidak dapat diubah.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        '3 Nilai Pancasila = Dasar (tetap) + Instrumental (aturan hukum) + Praksis (perilaku). 3 Dimensi Alfian = Realitas + Idealisme + Fleksibilitas.',
    },
    {
      id: 'pancasila-bab-2',
      number: 2,
      title: 'Demokrasi Berdasarkan UUD NRI Tahun 1945',
      illustrationId: 'pancasila-demokrasi-uud',
      summary:
        'Indonesia menganut demokrasi konstitusional (Demokrasi Pancasila) yang berlandaskan kedaulatan rakyat menurut UUD NRI Tahun 1945 melalui mekanisme pemilu langsung, umum, bebas, rahasia, jujur, dan adil.',
      readingPassage: {
        title: 'Kutipan Pasal Konstitusional: Pasal 1(2)-(3), Pasal 22E(1) & Pasal 28E(3) UUD 1945',
        source: 'Naskah UUD NRI Tahun 1945 (JDIH Setneg & Buku Pendidikan Pancasila XI)',
        excerpt:
          'Pasal 1 ayat (2): "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar."\nPasal 1 ayat (3): "Negara Indonesia adalah negara hukum."\nPasal 22E ayat (1): "Pemilihan umum dilaksanakan secara langsung, umum, bebas, rahasia, jujur, dan adil setiap lima tahun sekali."\nPasal 28E ayat (3): "Setiap orang berhak atas kebebasan berserikat, berkumpul, dan mengeluarkan pendapat."',
      },
      numberedPoints: [
        {
          heading: 'Hakikat Kedaulatan Rakyat (Pasal 1 Ayat 2 UUD NRI 1945)',
          detail:
            'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar, menegaskan bahwa demokrasi Indonesia berjalan di atas koridor konstitusi dan negara hukum (Pasal 1 ayat 3).',
        },
        {
          heading: 'Periodisasi Perkembangan Demokrasi di Indonesia',
          detail:
            'Indonesia mengalami Demokrasi Parlementer (1945-1959), Demokrasi Terpimpin (1959-1965), Demokrasi Pancasila Orde Baru (1966-1998), dan Demokrasi Pancasila Era Reformasi (1998-sekarang) yang menguatkan pemilu langsung serta kebebasan pers yang bertanggung jawab.',
        },
        {
          heading: 'Asas Pemilu Luber Jurdil (Pasal 22E Ayat 1)',
          detail:
            'Pemilihan umum dilaksanakan setiap lima tahun sekali secara Langsung, Umum, Bebas, Rahasia, Jujur, dan Adil untuk memilih anggota DPR, DPD, Presiden/Wakil Presiden, dan DPRD.',
        },
        {
          heading: 'Kebebasan Berpendapat yang Bertanggung Jawab (UU No. 9 Tahun 1998)',
          detail:
            'Pasal 28E ayat (3) UUD NRI 1945 menjamin kemerdekaan berserikat, berkumpul, dan mengeluarkan pendapat, dengan kewajiban menghormati hak orang lain, ketertiban umum, dan etika bermedia digital.',
        },
        {
          heading: 'Peran Lembaga Negara dalam Sistem Presidensial',
          detail:
            'Kekuasaan terdistribusi melalui mekanisme checks and balances antara Presiden (eksekutif), DPR & DPD (legislatif), serta MA & MK (yudikatif), disertai peran KPU sebagai penyelenggara pemilu mandiri.',
        },
        {
          heading: 'Hak & Kewajiban Warga Negara (Pasal 27–34 UUD NRI 1945) & 10 Pilar Demokrasi',
          detail:
            'Hak dan kewajiban warga negara mencakup kesamaan hukum dan pemerintahan (Pasal 27 ayat 1), penghidupan layak (Pasal 27 ayat 2), bela negara (Pasal 27 ayat 3 & Pasal 30), pendidikan (Pasal 31), serta jaminan sosial (Pasal 34). Menurut Ahmad Sanusi, Demokrasi Pancasila berdiri di atas 10 pilar termasuk berketuhanan, berkecerdasan, berkedaulatan rakyat, rule of law, dan pemisahan kekuasaan.',
        },
      ],
      companionNotes: [
        'Praktik Demokrasi Sekolah & Daerah Sidoarjo: Siswa SMA usia 17 tahun di Sidoarjo berpartisipasi sebagai pemilih pemula pada Pilkada Bupati/Gubernur dengan prinsip LUBER JURDIL serta musyawarah forum OSIS/MPK.',
        'Bedakan kewenangan Yudikatif: Mahkamah Konstitusi (MK) menguji Undang-Undang terhadap UUD 1945 dan sengketa pemilu; Mahkamah Agung (MA) menguji peraturan di bawah UU (seperti PP/Perpres/Perda) terhadap UU.',
      ],
      visualTables: [
        {
          title: 'Perbandingan Periodisasi Demokrasi di Indonesia',
          headers: ['Periode', 'Sistem / Nama', 'Ciri Utama', 'Evaluasi Konstitusional'],
          rows: [
            ['1945–1959', 'Demokrasi Parlementer', 'Kabinet jatuh bangun akibat mosi tidak percaya', 'Stabilitas pemerintahan rendah'],
            ['1959–1965', 'Demokrasi Terpimpin', 'Kekuasaan terpusat pada Presiden (Dekrit 5 Juli 1959)', 'Penyimpangan pengangkatan presiden seumur hidup'],
            ['1966–1998', 'Demokrasi Pancasila Orba', 'Stabilitas pembangunan ekonomi kuat', 'Rotasi kekuasaan eksekutif dan kebebasan pers terbatas'],
            ['1998–Kini', 'Demokrasi Era Reformasi', 'Pemilu langsung, otonomi daerah, lahirnya MK', 'Penguatan hak konstitusional dan partisipasi publik'],
          ],
        },
      ],
      examples: [
        {
          title: 'Pemilihan Ketua OSIS secara Demokratis',
          caseText:
            'OSIS menyelenggarakan debat kandidat terbuka dan pemungutan suara rahasia bagi seluruh siswa tanpa intimidasi.',
          sasKey:
            'Praktik ini mencerminkan asas Luber Jurdil dan budaya demokrasi Pancasila di lingkungan sekolah.',
        },
        {
          title: 'Uji Materi Undang-Undang ke Mahkamah Konstitusi',
          caseText:
            'Warga negara yang merasa hak konstitusionalnya dirugikan oleh suatu pasal undang-undang mengajukan judicial review ke MK.',
          sasKey:
            'Ini merupakan saluran demokrasi konstitusional yang sah tanpa tindakan anarkis.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Pasal 1(2) = Kedaulatan rakyat menurut UUD; Pasal 1(3) = Negara hukum; Pasal 22E = Pemilu Luber Jurdil; Pasal 28E(3) = Kebebasan berpendapat.',
    },
    {
      id: 'pancasila-bab-3',
      number: 3,
      title: 'Harmoni dalam Keberagaman & Budaya Taat Hukum',
      illustrationId: 'pancasila-harmoni-hukum',
      summary:
        'Keberagaman suku, agama, ras, dan antargolongan (SARA) di Indonesia diikat oleh semboyan Bhinneka Tunggal Ika serta ditegakkan melalui kesadaran dan kepatuhan warga terhadap norma hukum yang adil.',
      readingPassage: {
        title: 'Kutipan Pasal 7 UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022',
        source: 'Buku Paket Pendidikan Pancasila Kelas XI Kemendikbudristek',
        excerpt:
          'Jenis dan hierarki Peraturan Perundang-undangan terdiri atas: (1) Undang-Undang Dasar Negara Republik Indonesia Tahun 1945, (2) Ketetapan Majelis Permusyawaratan Rakyat, (3) Undang-Undang / Peraturan Pemerintah Pengganti Undang-Undang, (4) Peraturan Pemerintah, (5) Peraturan Presiden, (6) Peraturan Daerah Provinsi, dan (7) Peraturan Daerah Kabupaten/Kota.',
      },
      numberedPoints: [
        {
          heading: 'Makna Harmoni dalam Keberagaman',
          detail:
            'Harmoni berarti keselarasan dan saling menghormati di tengah perbedaan SARA maupun perbedaan pendapat, mencegah sikap etnosentrisme, stereotip negatif, dan diskriminasi.',
        },
        {
          heading: 'Potensi Konflik & Strategi Resolusi Damai',
          detail:
            'Konflik sosial dipicu oleh kesenjangan komunikasi, hoaks bermuatan kebencian, dan sikap eksklusif. Resolusi dilakukan melalui dialog lintas kelompok, mediasi, dan penguatan gotong royong.',
        },
        {
          heading: 'Hakikat Kesadaran dan Kepatuhan Hukum',
          detail:
            'Kesadaran hukum tumbuh dari pemahaman dan kesediaan hati menerima manfaat aturan, sedangkan kepatuhan hukum adalah perilaku nyata menaati norma hukum tanpa harus diawasi aparat.',
        },
        {
          heading: 'Tata Urutan Peraturan Perundang-undangan (UU No. 12 Tahun 2011)',
          detail:
            'Hierarki aturan di Indonesia dari tertinggi ke terendah: UUD NRI 1945, Ketetapan MPR, UU/Perppu, Peraturan Pemerintah (PP), Peraturan Presiden (Perpres), Perda Provinsi, dan Perda Kabupaten/Kota.',
        },
        {
          heading: 'Perilaku Taat Hukum di Sekolah, Masyarakat, dan Negara',
          detail:
            'Diwujudkan dengan mematuhi tata tertib sekolah, menaati aturan lalu lintas, membayar pajak tepat waktu, menjaga fasilitas umum, serta menolak praktik suap atau perundungan.',
        },
        {
          heading: 'Sistem Peradilan RI & Strategi Menghadapi ATHG Ipoleksosbudhankam',
          detail:
            'Kekuasaan kehakiman dilaksanakan oleh Mahkamah Agung beserta 4 lingkungan peradilan di bawahnya (Peradilan Umum, Agama, Militer, Tata Usaha Negara/PTUN) serta Mahkamah Konstitusi. Untuk menjaga NKRI, masyarakat mewaspadai Ancaman, Tantangan, Hambatan, dan Gangguan (ATHG) di bidang ideologi, politik, ekonomi, sosial budaya, dan pertahanan keamanan (Ipoleksosbudhankam).',
        },
      ],
      companionNotes: [
        'Bekal Konteks Sidoarjo: Masyarakat Kabupaten Sidoarjo bersifat heterogen (Jawa Arekan, Madura, pendatang industri & mahasiswa). Harmoni sosial terjaga melalui gotong royong kampung, forum kerukunan umat beragama, dan kepatuhan Perda ketertiban umum.',
        'Ingat prinsip hierarki: Perda Kabupaten Sidoarjo tidak boleh bertentangan dengan Perda Provinsi Jawa Timur maupun Undang-Undang Nasional.',
      ],
      visualTables: [
        {
          title: 'Hierarki Peraturan Perundang-undangan RI (Pasal 7 UU No. 12 Tahun 2011)',
          headers: ['Urutan', 'Jenis Peraturan', 'Lembaga Pembentuk / Penetap'],
          rows: [
            ['1 (Tertinggi)', 'UUD NRI Tahun 1945', 'Majelis Permusyawaratan Rakyat (MPR)'],
            ['2', 'Ketetapan MPR (Tap MPR)', 'Majelis Permusyawaratan Rakyat (MPR)'],
            ['3', 'Undang-Undang (UU) / Perppu', 'DPR bersama Presiden (Perppu oleh Presiden)'],
            ['4', 'Peraturan Pemerintah (PP)', 'Presiden (menjalankan UU)'],
            ['5', 'Peraturan Presiden (Perpres)', 'Presiden'],
            ['6 & 7', 'Perda Provinsi & Perda Kab/Kota', 'DPRD bersama Gubernur / Bupati / Wali Kota'],
          ],
        },
      ],
      examples: [
        {
          title: 'Asas Lex Superior Derogat Legi Inferiori',
          caseText:
            'Sebuah peraturan daerah melarang kebebasan beribadah warga secara sepihak sehingga bertentangan dengan UUD NRI Tahun 1945.',
          sasKey:
            'Berdasarkan hierarki hukum, aturan lebih rendah tidak boleh bertentangan dengan aturan di atasnya dan dapat dibatalkan.',
        },
        {
          title: 'Budaya Antre & Tertib Lalu Lintas',
          caseText:
            'Pengendara berhenti di belakang garis putih saat lampu merah menyala meskipun jalanan sedang sepi pada malam hari.',
          sasKey:
            'Menunjukkan tingkat kesadaran dan kepatuhan hukum internal tanpa bergantung pada kehadiran polisi.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Hierarki Hukum: UUD 1945 -> Tap MPR -> UU/Perppu -> PP -> Perpres -> Perda Prov -> Perda Kab/Kota. Aturan bawah tunduk pada aturan atas.',
    },
  ],
  quickReviewPoints: [
    'Tiga tingkatan nilai ideologi Pancasila: Nilai Dasar (tetap), Nilai Instrumental (UU/peraturan), dan Nilai Praksis (perbuatan nyata).',
    'Tiga dimensi ideologi terbuka menurut Alfian: Realitas, Idealisme, dan Fleksibilitas.',
    'Pasal 1 ayat (2) dan (3) UUD NRI 1945 menegaskan Indonesia adalah negara hukum berkedaulatan rakyat.',
    'Asas Pemilu berdasarkan Pasal 22E UUD NRI 1945 adalah LUBER JURDIL (Langsung, Umum, Bebas, Rahasia, Jujur, Adil).',
    'Hierarki peraturan perundang-undangan tertinggi di Indonesia adalah UUD NRI Tahun 1945 (UU No. 12 Tahun 2011).',
    'Harmoni keberagaman terwujud melalui dialog, penghapusan stereotip, dan kepatuhan hukum tanpa diskriminasi.',
  ],
  coreRules: [
    { title: '3 Nilai Pancasila', formula: 'Nilai Dasar -> Nilai Instrumental -> Nilai Praksis' },
    { title: 'Pasal 22E UUD 1945', formula: 'Pemilu 5 tahunan: Langsung, Umum, Bebas, Rahasia, Jujur, Adil' },
    { title: 'Asas Hierarki Hukum', formula: 'Lex Superior Derogat Legi Inferiori (Hukum tinggi kalahkan rendah)' },
    { title: 'Kebebasan Berpendapat', formula: 'Pasal 28E(3) UUD 1945 + UU No. 9 Tahun 1998' },
  ],
  sasTips: [
    'Jangan tertukar antara "Dimensi Ideologi" (Realitas, Idealisme, Fleksibilitas) dengan "Tingkatan Nilai" (Dasar, Instrumental, Praksis).',
    'Hafalkan urutan 7 peraturan perundang-undangan dalam Pasal 7 UU No. 12 Tahun 2011 secara runtut.',
    'Dalam soal kasus demokrasi, pilih penyelesaian melalui jalur konstitusional seperti musyawarah, pemilu, atau uji materi ke MK.',
    'Perhatikan kata kunci pasal UUD NRI 1945: Pasal 1 (bentuk & kedaulatan), Pasal 22E (pemilu), Pasal 28E (hak berpendapat).',
  ],
  officialSources: [
    {
      title: 'Pendidikan Pancasila untuk SMA/MA/SMK/MAK Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen & BPIP (Sri Cahyati, Siti Nurjanah, Ali Usman)',
      description: 'Buku teks resmi Kurikulum Merdeka materi Pancasila, UUD 1945, Demokrasi, dan Taat Hukum.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'JDIH Sekretariat Negara & Naskah Resmi UUD NRI Tahun 1945',
      publisher: 'Kementerian Sekretariat Negara RI',
      description: 'Referensi pasal UUD NRI 1945 dan UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan.',
      url: 'https://jdih.setneg.go.id',
    },
    {
      title: 'Kompas Skola — Materi & Latihan Soal Pendidikan Pancasila SMA',
      publisher: 'Kompas.com Edukasi',
      description: 'Artikel penjelasan populer tentang Pancasila ideologi terbuka, demokrasi konstitusional, dan peradilan RI.',
      url: 'https://www.kompas.com/skola',
    },
    {
      title: 'JDIH Kabupaten Sidoarjo — Produk Hukum & Perda Daerah',
      publisher: 'Pemerintah Kabupaten Sidoarjo',
      description: 'Contoh nyata penerapan Nilai Instrumental Pancasila melalui Perda Kabupaten Sidoarjo.',
      url: 'https://jdih.sidoarjokab.go.id',
    },
  ],
  questions: [
    {
      id: 'pp-q1',
      chapterId: 'pancasila-bab-1',
      chapterTitle: 'Menjiwai Pancasila sebagai Ideologi Terbuka',
      prompt: 'Makna utama Pancasila sebagai ideologi terbuka bagi bangsa Indonesia adalah ....',
      options: [
        'Nilai dasarnya tetap, namun penjabarannya dinamis mengikuti zaman',
        'Seluruh lima silanya boleh diganti sesuai hasil jajak pendapat',
        'Semua ideologi asing bebas menggantikan peran dasar negara',
        'Aturan hukum nasional cukup meniru tradisi negara lain',
      ],
      correctIndex: 0,
      explanation: 'Ideologi terbuka berarti nilai dasar (kelima sila) bersifat tetap, sedangkan nilai instrumental dan praksisnya dapat dikembangkan sesuai dinamika zaman.',
    },
    {
      id: 'pp-q2',
      chapterId: 'pancasila-bab-1',
      chapterTitle: 'Menjiwai Pancasila sebagai Ideologi Terbuka',
      prompt: 'Undang-undang, peraturan pemerintah, dan peraturan daerah yang disusun untuk menjabarkan nilai-nilai dasar Pancasila tergolong dalam tingkatan ....',
      options: ['Nilai praksis', 'Nilai instrumental', 'Nilai estetika', 'Nilai komparatif'],
      correctIndex: 1,
      explanation: 'Nilai instrumental merupakan penjabaran nilai dasar ke dalam bentuk norma hukum tertulis (UUD, UU, PP, Perda) dan struktur lembaga negara.',
    },
    {
      id: 'pp-q3',
      chapterId: 'pancasila-bab-1',
      chapterTitle: 'Menjiwai Pancasila sebagai Ideologi Terbuka',
      prompt: 'Menurut Alfian, Pancasila memiliki dimensi realitas yang artinya nilai-nilai Pancasila ....',
      options: [
        'Dibuat oleh tokoh filsafat Eropa abad pencerahan',
        'Hanya berlaku bagi penduduk yang tinggal di ibu kota',
        'Bersumber dari nilai luhur yang hidup di masyarakat Indonesia',
        'Dapat diubah sewaktu-waktu oleh keputusan pejabat daerah',
      ],
      correctIndex: 2,
      explanation: 'Dimensi realitas berarti nilai-nilai dasar Pancasila berakar dan benar-benar hidup dalam budaya serta keseharian masyarakat Indonesia.',
    },
    {
      id: 'pp-q4',
      chapterId: 'pancasila-bab-1',
      chapterTitle: 'Menjiwai Pancasila sebagai Ideologi Terbuka',
      prompt: 'Perhatikan tabel berikut untuk mengklasifikasikan wujud nilai Pancasila dengan tepat.',
      questionTable: {
        title: 'Tabel Klasifikasi Tingkatan Nilai Pancasila',
        headers: ['Kode', 'Bentuk Pernyataan / Tindakan', 'Konteks'],
        rows: [
          ['K1', 'Keadilan sosial bagi seluruh rakyat Indonesia', 'Pembukaan UUD 1945'],
          ['K2', 'UU Nomor 20 Tahun 2003 tentang Sisdiknas', 'Regulasi Nasional'],
          ['K3', 'Siswa menggalang dana untuk korban banjir', 'Kehidupan Sekolah'],
          ['K4', 'Peraturan Presiden tentang Perlindungan Anak', 'Kebijakan Eksekutif'],
        ],
      },
      options: [
        'K1 termasuk nilai praksis',
        'K2 termasuk nilai dasar',
        'K4 termasuk nilai dasar',
        'K3 termasuk nilai praksis',
      ],
      correctIndex: 3,
      explanation: 'K3 adalah perbuatan nyata warga/siswa dalam kehidupan sehari-hari sehingga disebut nilai praksis. K1 adalah nilai dasar, sedangkan K2 dan K4 adalah nilai instrumental.',
    },
    {
      id: 'pp-q5',
      chapterId: 'pancasila-bab-1',
      chapterTitle: 'Menjiwai Pancasila sebagai Ideologi Terbuka',
      prompt: 'Perbedaan mendasar antara Pancasila sebagai ideologi terbuka dengan ideologi tertutup terletak pada ....',
      options: [
        'Ideologi terbuka lahir dari konsensus rakyat bukan paksaan elite',
        'Ideologi terbuka melarang seluruh pertukaran budaya antarbangsa',
        'Ideologi tertutup selalu mengutamakan kebebasan individu mutlak',
        'Ideologi tertutup dapat diubah setiap pergantian ketua partai',
      ],
      correctIndex: 0,
      explanation: 'Ideologi terbuka merupakan hasil kesepakatan bersama bangsa dan menghargai pluralisme, sedangkan ideologi tertutup bersifat dogmatis dan dipaksakan penguasa.',
    },
    {
      id: 'pp-q6',
      chapterId: 'pancasila-bab-1',
      chapterTitle: 'Menjiwai Pancasila sebagai Ideologi Terbuka',
      prompt: 'Salah satu batas keterbukaan ideologi Pancasila dalam menjaga keutuhan Negara Kesatuan Republik Indonesia adalah ....',
      options: [
        'Menutup seluruh kerja sama perdagangan luar negeri',
        'Melarang penyebaran paham komunisme dan separatisme',
        'Melarang masyarakat mengikuti perkembangan ilmu pengetahuan',
        'Membatasi penggunaan bahasa daerah di ruang keluarga',
      ],
      correctIndex: 1,
      explanation: 'Keterbukaan Pancasila dibatasi oleh kepentingan menjaga stabilitas nasional, keutuhan NKRI, serta pelarangan paham komunisme/Marxisme-Leninisme dan separatisme.',
    },
    {
      id: 'pp-q7',
      chapterId: 'pancasila-bab-1',
      chapterTitle: 'Menjiwai Pancasila sebagai Ideologi Terbuka',
      prompt: 'Dimensi idealisme dalam ideologi Pancasila berfungsi memberikan harapan kepada bangsa Indonesia tentang masa depan yang adil dan makmur. Hal tersebut tampak pada cita-cita nasional di alinea ....',
      options: [
        'Pertama Pembukaan UUD NRI 1945',
        'Ketiga Pembukaan UUD NRI 1945',
        'Keempat Pembukaan UUD NRI 1945',
        'Penjelasan Tambahan UUD NRI 1945',
      ],
      correctIndex: 2,
      explanation: 'Alinea keempat Pembukaan UUD NRI Tahun 1945 memuat tujuan negara (melindungi segenap bangsa, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, ketertiban dunia) beserta rumusan Pancasila.',
    },
    {
      id: 'pp-q8',
      chapterId: 'pancasila-bab-1',
      chapterTitle: 'Menjiwai Pancasila sebagai Ideologi Terbuka',
      prompt: 'Penggunaan layanan pembayaran digital QRIS untuk menyalurkan dana bantuan sosial secara transparan menunjukkan dimensi ....',
      options: [
        'Eksklusivitas dan dogmatisme',
        'Sentralisasi mutlak dan otoriter',
        'Isolasi ekonomi dari dunia luar',
        'Fleksibilitas dan nilai praksis Pancasila',
      ],
      correctIndex: 3,
      explanation: 'Dimensi fleksibilitas memampukan Pancasila merespons inovasi teknologi digital untuk mewujudkan keadilan sosial secara nyata (nilai praksis).',
    },
    {
      id: 'pp-q9',
      chapterId: 'pancasila-bab-1',
      chapterTitle: 'Menjiwai Pancasila sebagai Ideologi Terbuka',
      prompt: 'Keterkaitan antarsila Pancasila yang bersifat hierarkis piramidal memiliki arti bahwa sila pertama Ketuhanan Yang Maha Esa ....',
      options: [
        'Meliputi dan menjiwai keempat sila berikutnya',
        'Hanya berlaku saat perayaan hari besar keagamaan',
        'Berdiri terpisah dari nilai persatuan Indonesia',
        'Mengabaikan nilai keadilan sosial dalam ekonomi',
      ],
      correctIndex: 0,
      explanation: 'Susunan hierarkis piramidal berarti Sila 1 menjiwai Sila 2, 3, 4, dan 5 secara berkesinambungan menjadi satu kesatuan utuh.',
    },
    {
      id: 'pp-q10',
      chapterId: 'pancasila-bab-1',
      chapterTitle: 'Menjiwai Pancasila sebagai Ideologi Terbuka',
      prompt: 'Ketika pelajar memilih menyelesaikan perbedaan jadwal kegiatan ekstrakurikuler melalui rapat bersama tanpa memaksakan kehendak, ia telah mengamalkan nilai praksis sila ....',
      options: ['Pertama', 'Keempat', 'Kelima', 'Kedua'],
      correctIndex: 1,
      explanation: 'Penyelesaian masalah bersama melalui musyawarah untuk mufakat merupakan perwujudan nilai praksis Sila ke-4 Pancasila.',
    },
    {
      id: 'pp-q11',
      chapterId: 'pancasila-bab-2',
      chapterTitle: 'Demokrasi Berdasarkan UUD NRI Tahun 1945',
      prompt: 'Bunyi Pasal 1 ayat (2) UUD NRI Tahun 1945 hasil amandemen menegaskan prinsip kedaulatan rakyat yang dilaksanakan ....',
      options: [
        'Secara penuh oleh ketua parlemen pusat',
        'Melalui ketetapan darurat kepala daerah',
        'Menurut ketentuan Undang-Undang Dasar',
        'Berdasarkan hak suara pemegang saham',
      ],
      correctIndex: 2,
      explanation: 'Pasal 1 ayat (2) UUD NRI 1945 berbunyi: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar."',
    },
    {
      id: 'pp-q12',
      chapterId: 'pancasila-bab-2',
      chapterTitle: 'Demokrasi Berdasarkan UUD NRI Tahun 1945',
      prompt: 'Asas "Rahasia" dalam penyelenggaraan Pemilihan Umum di Indonesia memiliki makna bahwa pemilih ....',
      options: [
        'Tidak perlu membawa kartu identitas saat datang ke TPS',
        'Wajib memberitahukan pilihannya kepada ketua RT',
        'Diperbolehkan memilih lebih dari satu kali secara diam-diam',
        'Dijamin pilihannya tidak diketahui oleh pihak mana pun',
      ],
      correctIndex: 3,
      explanation: 'Asas Rahasia menjamin setiap warga memberikan suara di bilik suara secara tertutup sehingga pilihannya tidak diketahui orang lain demi mencegah tekanan.',
    },
    {
      id: 'pp-q13',
      chapterId: 'pancasila-bab-2',
      chapterTitle: 'Demokrasi Berdasarkan UUD NRI Tahun 1945',
      prompt: 'Perhatikan tabel periodisasi demokrasi di Indonesia berikut ini.',
      questionTable: {
        title: 'Dinamika Pelaksanaan Demokrasi Indonesia',
        headers: ['Periode', 'Bentuk Demokrasi', 'Karakteristik Utama'],
        rows: [
          ['1945–1959', 'Demokrasi Parlementer', 'Perdana menteri bertanggung jawab kepada parlemen'],
          ['1959–1965', 'Demokrasi Terpimpin', 'Dominasi kekuasaan presiden pasca Dekrit 5 Juli 1959'],
          ['1966–1998', 'Demokrasi Pancasila Orba', 'Pembangunan bertahap namun kebebasan politik dibatasi'],
          ['1998–Kini', 'Demokrasi Reformasi', 'Pemilu presiden langsung & pembatasan masa jabatan'],
        ],
      },
      options: [
        'Era Reformasi menghadirkan pemilihan presiden langsung dan pembatasan jabatan',
        'Era 1959-1965 melaksanakan pemilihan presiden langsung setiap lima tahun',
        'Era Orde Baru menerapkan sistem perdana menteri di parlemen',
        'Era 1945-1959 memiliki lembaga Mahkamah Konstitusi yang aktif',
      ],
      correctIndex: 0,
      explanation: 'Sesuai fakta sejarah dan tabel, Era Reformasi (1998–sekarang) membawa amandemen UUD NRI 1945 yang membatasi masa jabatan presiden (maksimal 2 periode) dan menyelenggarakan pilpres langsung.',
    },
    {
      id: 'pp-q14',
      chapterId: 'pancasila-bab-2',
      chapterTitle: 'Demokrasi Berdasarkan UUD NRI Tahun 1945',
      prompt: 'Contoh penggunaan hak menyampaikan pendapat di muka umum yang sesuai dengan UU Nomor 9 Tahun 1998 adalah ....',
      options: [
        'Memblokade jalan tol utama selama tiga hari penuh',
        'Memberitahukan rencana aksi damai ke pihak kepolisian',
        'Merusak fasilitas taman kota saat orasi berlangsung',
        'Menyebarkan identitas pribadi pejabat secara ilegal',
      ],
      correctIndex: 1,
      explanation: 'UU No. 9 Tahun 1998 mensyaratkan penyampaian pendapat di muka umum dilakukan secara damai, tertib, menghormati hak orang lain, serta menyampaikan pemberitahuan tertulis ke kepolisian.',
    },
    {
      id: 'pp-q15',
      chapterId: 'pancasila-bab-2',
      chapterTitle: 'Demokrasi Berdasarkan UUD NRI Tahun 1945',
      prompt: 'Mekanisme saling mengawasi dan mengimbangi (checks and balances) antarcabang kekuasaan eksekutif, legislatif, dan yudikatif bertujuan untuk ....',
      options: [
        'Menghilangkan peran warga negara dalam pemilu daerah',
        'Mempercepat pengangkatan kepala daerah tanpa pemilihan',
        'Mencegah penyalahgunaan kekuasaan yang absolut',
        'Menggabungkan seluruh fungsi pengadilan ke kementerian',
      ],
      correctIndex: 2,
      explanation: 'Prinsip checks and balances menjaga agar tidak ada satu lembaga pun yang memonopoli kekuasaan secara sewenang-wenang.',
    },
    {
      id: 'pp-q16',
      chapterId: 'pancasila-bab-2',
      chapterTitle: 'Demokrasi Berdasarkan UUD NRI Tahun 1945',
      prompt: 'Apabila warga negara menilai suatu pasal dalam undang-undang bertentangan dengan UUD NRI Tahun 1945, jalur demokratis yang ditempuh adalah mengajukan permohonan ke ....',
      options: [
        'Komisi Pemilihan Umum',
        'Majelis Permusyawaratan Rakyat',
        'Dewan Perwakilan Daerah',
        'Mahkamah Konstitusi',
      ],
      correctIndex: 3,
      explanation: 'Sesuai Pasal 24C ayat (1) UUD NRI 1945, Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir untuk menguji undang-undang terhadap UUD.',
    },
    {
      id: 'pp-q17',
      chapterId: 'pancasila-bab-2',
      chapterTitle: 'Demokrasi Berdasarkan UUD NRI Tahun 1945',
      prompt: 'Penyimpangan terhadap UUD 1945 yang terjadi pada masa Demokrasi Terpimpin (1959–1965) antara lain adalah ....',
      options: [
        'Pengangkatan presiden seumur hidup melalui Ketetapan MPRS',
        'Penyelenggaraan pemilihan presiden secara langsung oleh rakyat',
        'Pembentukan Dewan Perwakilan Daerah di setiap provinsi',
        'Pembatasan masa jabatan kepala daerah menjadi dua periode',
      ],
      correctIndex: 0,
      explanation: 'Pada masa Demokrasi Terpimpin terjadi penyimpangan konstitusional berupa pengangkatan Ir. Soekarno sebagai presiden seumur hidup lewat Tap MPRS No. III/MPRS/1963.',
    },
    {
      id: 'pp-q18',
      chapterId: 'pancasila-bab-2',
      chapterTitle: 'Demokrasi Berdasarkan UUD NRI Tahun 1945',
      prompt: 'Dalam sistem Demokrasi Pancasila, apabila musyawarah untuk mufakat sudah diupayakan sungguh-sungguh namun belum mencapai kesepakatan bulat, keputusan dapat diambil melalui ....',
      options: [
        'Keputusan sepihak ketua rapat tanpa anggota',
        'Pemungutan suara terbanyak secara jujur',
        'Pembatalan seluruh program kerja organisasi',
        'Undian tertutup di luar ruang sidang resmi',
      ],
      correctIndex: 1,
      explanation: 'Demokrasi Pancasila mengutamakan musyawarah mufakat, namun bila tidak tercapai, UUD NRI 1945 (Pasal 2 ayat 3) membenarkan pengambilan keputusan berdasarkan suara terbanyak (voting).',
    },
    {
      id: 'pp-q19',
      chapterId: 'pancasila-bab-2',
      chapterTitle: 'Demokrasi Berdasarkan UUD NRI Tahun 1945',
      prompt: 'Pasal 28E ayat (3) UUD NRI Tahun 1945 memberikan jaminan konstitusional kepada setiap warga negara atas kebebasan ....',
      options: [
        'Mengabaikan pembayaran pajak negara setiap tahun',
        'Mengubah batas wilayah administratif antarprovinsi',
        'Berserikat, berkumpul, dan mengeluarkan pendapat',
        'Menolak putusan pengadilan yang berkekuatan hukum tetap',
      ],
      correctIndex: 2,
      explanation: 'Pasal 28E ayat (3) berbunyi: "Setiap orang berhak atas kebebasan berserikat, berkumpul, dan mengeluarkan pendapat."',
    },
    {
      id: 'pp-q20',
      chapterId: 'pancasila-bab-2',
      chapterTitle: 'Demokrasi Berdasarkan UUD NRI Tahun 1945',
      prompt: 'Partisipasi aktif pelajar kelas XI yang sudah berusia 17 tahun dan memiliki KTP dalam menyukseskan pemilu yang berkualitas adalah ....',
      options: [
        'Menyebarkan kampanye hitam demi mendukung teman',
        'Menjual hak suara kepada calon tertentu',
        'Memboikot kotak suara di tingkat kelurahan',
        'Memeriksa rekam jejak calon lalu menggunakan hak pilih',
      ],
      correctIndex: 3,
      explanation: 'Pemilih pemula berperan penting dengan meneliti visi-misi dan rekam jejak calon secara objektif serta menggunakan hak pilihnya secara jujur.',
    },
    {
      id: 'pp-q21',
      chapterId: 'pancasila-bab-3',
      chapterTitle: 'Harmoni dalam Keberagaman & Budaya Taat Hukum',
      prompt: 'Sikap menganggap kebudayaan suku sendiri paling unggul dibandingkan kebudayaan suku lain yang dapat merusak harmoni masyarakat Indonesia disebut ....',
      options: ['Etnosentrisme', 'Nasionalisme', 'Patriotisme', 'Pluralisme'],
      correctIndex: 0,
      explanation: 'Etnosentrisme adalah penilaian terhadap kebudayaan lain menggunakan ukuran budaya sendiri disertai anggapan bahwa budayanya paling superior.',
    },
    {
      id: 'pp-q22',
      chapterId: 'pancasila-bab-3',
      chapterTitle: 'Harmoni dalam Keberagaman & Budaya Taat Hukum',
      prompt: 'Perhatikan tabel tata urutan peraturan perundang-undangan RI menurut UU No. 12 Tahun 2011 berikut ini.',
      questionTable: {
        title: 'Hierarki Peraturan Perundang-undangan Nasional',
        headers: ['Peringkat', 'Jenis Peraturan', 'Kedudukan'],
        rows: [
          ['1', 'UUD NRI Tahun 1945', 'Hukum dasar tertulis tertinggi'],
          ['2', 'Ketetapan MPR', 'Putusan MPR berkekuatan hukum'],
          ['3', 'Undang-Undang / Perppu', 'Dibentuk DPR + Presiden / Presiden'],
          ['4', '[ X ]', 'Menjalankan Undang-Undang sebagaimana mestinya'],
        ],
      },
      options: [
        'Peraturan Desa Adat',
        'Peraturan Pemerintah',
        'Peraturan Daerah Provinsi',
        'Peraturan Menteri Keuangan',
      ],
      correctIndex: 1,
      explanation: 'Dalam Pasal 7 ayat (1) UU No. 12 Tahun 2011, urutan keempat tepat di bawah Undang-Undang/Perppu adalah Peraturan Pemerintah (PP).',
    },
    {
      id: 'pp-q23',
      chapterId: 'pancasila-bab-3',
      chapterTitle: 'Harmoni dalam Keberagaman & Budaya Taat Hukum',
      prompt: 'Asas hukum "Lex Superior Derogat Legi Inferiori" dalam sistem hukum nasional Indonesia berarti ....',
      options: [
        'Aturan lama selalu mengalahkan aturan baru yang sejenis',
        'Aturan daerah lebih diutamakan daripada konstitusi negara',
        'Peraturan lebih tinggi mengesampingkan peraturan lebih rendah',
        'Hakim bebas memutus perkara tanpa melihat undang-undang',
      ],
      correctIndex: 2,
      explanation: 'Lex superior derogat legi inferiori berarti apabila terjadi pertentangan, peraturan yang kedudukannya lebih tinggi mengalahkan peraturan di bawahnya.',
    },
    {
      id: 'pp-q24',
      chapterId: 'pancasila-bab-3',
      chapterTitle: 'Harmoni dalam Keberagaman & Budaya Taat Hukum',
      prompt: 'Ketika terjadi ketegangan antarwarga akibat kesalahpahaman informasi di grup percakapan warga, langkah penyelesaian harmoni yang paling tepat adalah ....',
      options: [
        'Mengusir pihak yang berbeda pendapat dari lingkungan',
        'Membawa perselisihan menjadi bahan ejekan publik',
        'Memutus seluruh jaringan komunikasi lingkungan RT',
        'Menggelar mediasi terbuka dengan kepala dingin',
      ],
      correctIndex: 3,
      explanation: 'Mediasi dan dialog terbuka meluruskan kesalahpahaman sekaligus memulihkan kerukunan warga tanpa kekerasan.',
    },
    {
      id: 'pp-q25',
      chapterId: 'pancasila-bab-3',
      chapterTitle: 'Harmoni dalam Keberagaman & Budaya Taat Hukum',
      prompt: 'Perilaku berikut yang mencerminkan kesadaran hukum internal seorang pelajar SMA di jalan raya adalah ....',
      options: [
        'Memakai helm standar dan menaati rambu meski tanpa polisi',
        'Memakai helm hanya ketika melihat razia lalu lintas',
        'Menerobos lampu merah saat jalanan terasa agak lengang',
        'Menggunakan trotoar pejalan kaki agar cepat sampai sekolah',
      ],
      correctIndex: 0,
      explanation: 'Kesadaran hukum internal ditunjukkan dengan kepatuhan sukarela demi keselamatan bersama meskipun tidak ada aparat yang mengawasi.',
    },
    {
      id: 'pp-q26',
      chapterId: 'pancasila-bab-3',
      chapterTitle: 'Harmoni dalam Keberagaman & Budaya Taat Hukum',
      prompt: 'Pihak yang berwenang menetapkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu) dalam hal ihwal kegentingan yang memaksa menurut UUD NRI 1945 adalah ....',
      options: ['Mahkamah Agung', 'Presiden RI', 'Ketua DPR RI', 'Gubernur Daerah'],
      correctIndex: 1,
      explanation: 'Sesuai Pasal 22 ayat (1) UUD NRI 1945, Presiden berhak menetapkan Perppu dalam hal ihwal kegentingan yang memaksa, lalu diajukan ke DPR untuk mendapat persetujuan.',
    },
    {
      id: 'pp-q27',
      chapterId: 'pancasila-bab-3',
      chapterTitle: 'Harmoni dalam Keberagaman & Budaya Taat Hukum',
      prompt: 'Semboyan "Bhinneka Tunggal Ika" yang tercantum pada pita lambang negara Garuda Pancasila mengajarkan bahwa keberagaman suku dan budaya bangsa Indonesia harus ....',
      options: [
        'Diseragamkan menjadi satu bahasa daerah saja',
        'Dipisahkan ke dalam negara-negara bagian terpisah',
        'Dipandang sebagai kekayaan pemersatu dalam satu ikatan',
        'Dihapuskan demi mempercepat modernisasi kota',
      ],
      correctIndex: 2,
      explanation: 'Bhinneka Tunggal Ika (berbeda-beda tetapi tetap satu jua) menegaskan keberagaman merupakan modal persatuan, bukan sumber perpecahan.',
    },
    {
      id: 'pp-q28',
      chapterId: 'pancasila-bab-3',
      chapterTitle: 'Harmoni dalam Keberagaman & Budaya Taat Hukum',
      prompt: 'Perhatikan matriks kepatuhan hukum warga negara dalam tabel berikut.',
      questionTable: {
        title: 'Evaluasi Kepatuhan Hukum di Berbagai Lingkungan',
        headers: ['Lingkungan', 'Contoh Aturan', 'Dampak Jika Dilanggar'],
        rows: [
          ['Sekolah', 'Larangan perundungan dan plagiarisme', 'Kerugian psikis korban dan sanksi akademik'],
          ['Masyarakat', 'Wajib lapor tamu menginap & jaga ketertiban', 'Menurunnya rasa aman antarwarga'],
          ['Bernegara', 'Kewajiban membayar pajak & menaati aturan', 'Terganggunya pembiayaan fasilitas publik'],
        ],
      },
      options: [
        'Pelanggaran di sekolah tidak memengaruhi iklim belajar',
        'Aturan masyarakat hanya mengikat pendatang baru',
        'Pajak warga tidak berkaitan dengan fasilitas umum',
        'Ketaatan hukum menopang keamanan dan layanan publik',
      ],
      correctIndex: 3,
      explanation: 'Dari tabel terlihat bahwa ketaatan pada aturan sekolah, masyarakat, dan negara secara langsung menjaga rasa aman, iklim belajar, serta keberlanjutan fasilitas publik.',
    },
    {
      id: 'pp-q29',
      chapterId: 'pancasila-bab-3',
      chapterTitle: 'Harmoni dalam Keberagaman & Budaya Taat Hukum',
      prompt: 'Prinsip kesetaraan di hadapan hukum (equality before the law) yang termuat dalam Pasal 27 ayat (1) UUD NRI 1945 mengandung makna ....',
      options: [
        'Semua warga sama kedudukannya dalam hukum dan pemerintahan',
        'Pejabat negara mendapat pengecualian dari proses peradilan',
        'Hukum berlaku lebih ringan bagi warga berpenghasilan tinggi',
        'Warga baru tidak berhak memperoleh perlindungan hukum',
      ],
      correctIndex: 0,
      explanation: 'Pasal 27 ayat (1) UUD NRI 1945 menyatakan segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan serta wajib menjunjung hukum itu tanpa kecuali.',
    },
    {
      id: 'pp-q30',
      chapterId: 'pancasila-bab-3',
      chapterTitle: 'Harmoni dalam Keberagaman & Budaya Taat Hukum',
      prompt: 'Mengapa budaya anti-korupsi dan jujur sejak bangku SMA termasuk wujud nyata budaya taat hukum?',
      options: [
        'Karena koruptor hanya berasal dari kalangan pelajar',
        'Karena integritas pribadi mencegah penyalahgunaan wewenang',
        'Karena sekolah diwajibkan menyusun undang-undang pidana',
        'Karena hukuman penjara berlaku bagi siswa terlambat',
      ],
      correctIndex: 1,
      explanation: 'Membiasakan sikap jujur (tidak menyontek, transparan mengelola kas kelas/OSIS) membangun karakter antikorupsi sebagai pondasi budaya taat hukum.',
    },
  ],
};
