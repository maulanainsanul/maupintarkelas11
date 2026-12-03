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
  bookRef: 'Abd. Rahman & Hery Nugroho — PAI & Budi Pekerti SMA/SMK Kelas XI (Kemendikdasmen & Kemenag RI · TA 2026–2027)',
  description:
    'Membahas berpikir kritis, IPTEK, & musyawarah (Q.S. Ali Imran: 190–191, 159 & Ar-Rahman: 33), akidah (kitab Allah, cinta Allah, khauf, raja’, tawakal), akhlak mulia, fikih muamalah, dakwah-tablig, serta peradaban Islam modern.',
  chapters: [
    {
      id: 'pabp-bab-1',
      number: 1,
      title: 'Berpikir Kritis, Semangat IPTEK & Demokrasi Musyawarah',
      illustrationId: 'pai-tajwid-iptek',
      summary:
        'Islam memadukan dzikir dan pikir (Ulul Albab), penguasaan IPTEK (Sulthan), etos kerja, serta sikap lemah lembut dan bermusyawarah.',
      readingPassage: {
        title: 'Dalil Inti: Q.S. Ali Imran: 190–191, Q.S. Ar-Rahman: 33 & Ali Imran: 159',
        source: 'Buku Paket PAI & BP Kelas XI Kemendikdasmen & Qur’an Kemenag RI (TA 2026–2027)',
        excerpt:
          '"Sesungguhnya dalam penciptaan langit dan bumi serta pergantian malam dan siang terdapat tanda-tanda bagi Ulul Albab..." (Q.S. Ali Imran: 190–191).\n"Wahai golongan jin dan manusia! Kamu tidak mampu menembusnya kecuali dengan kekuatan (sulthan)." (Q.S. Ar-Rahman: 33).\n"Maka berkat rahmat Allah engkau (Muhammad) berlaku lemah lembut terhadap mereka... dan bermusyawarahlah dengan mereka dalam urusan itu, lalu bertawakallah kepada Allah." (Q.S. Ali Imran: 159).',
      },
      visualTables: [
        {
          title: 'Matriks Hafalan Inti Bab 1 (Pengertian, Ciri-ciri & Kunci Ulangan)',
          headers: ['Konsep / Dalil', 'Pengertian & Ciri-ciri Terstruktur', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Ulul Albab\n(Q.S. Ali Imran: 190–191)',
              'Pengertian:\nOrang berakal sehat yang memadukan dzikir dan pikir.\nCiri-ciri:\n1. Mengingat Allah saat berdiri, duduk, dan berbaring\n2. Meneliti langit-bumi dan sadar tidak ada ciptaan sia-sia',
              'Aplikasi:\nRiset ekologi sungai sekaligus bertasbih atas kebesaran Allah.',
            ],
            [
              'Sulthan / IPTEK\n(Q.S. Ar-Rahman: 33)',
              'Pengertian:\nKekuatan ilmu pengetahuan dan teknologi anugerah Allah.\nSyarat Menguasainya:\n1. Niat mencari rida Allah\n2. Tekun meneliti sunnatullah\n3. Bermanfaat bagi manusia dan alam',
              'Aplikasi:\nRiset satelit, panel surya, dan alat filtrasi air tambak.',
            ],
            [
              'Musyawarah & Lemah Lembut\n(Q.S. Ali Imran: 159)',
              'Pengertian:\nPengambilan keputusan bersama secara demokratis dan santun.\nCiri-ciri:\n1. Bersikap lemah lembut (tidak keras hati)\n2. Saling memaafkan dan memohonkan ampun\n3. Membulatkan tekad lalu bertawakal',
              'Aplikasi:\nRapat OSIS menghargai pendapat berbeda tanpa memaksakan kehendak.',
            ],
            [
              'Tabayyun & Fastabiqul Khairat',
              'Perbedaan:\n1. Tabayyun: memeriksa kebenaran berita sebelum menyebarkannya\n2. Fastabiqul Khairat (Al-Maidah: 48): berlomba dalam kebaikan\n3. Etos Kerja (At-Taubah: 105): bekerja tekun dan bertanggung jawab',
              'Aplikasi:\nCek sumber resmi sebelum meneruskan info libur sekolah.',
            ],
          ],
        },
        {
          title: 'Tabel Kaidah Tajwid Wajib Hafal (Ali Imran: 190–191, 159 & Ar-Rahman: 33)',
          headers: ['Hukum Bacaan', 'Huruf / Syarat & Cara Baca', 'Contoh Lafal Ayat'],
          rows: [
            [
              'Ghunnah Musyaddadah',
              'Huruf:\nNun bertasydid (نّ) atau Mim bertasydid (مّ)\nCara Baca:\nDengung ditahan jelas 2 harakat',
              'Inna fii khalqi (إِنَّ)',
            ],
            [
              'Idzhar Halqi vs Ikhfa Haqiqi',
              'Perbedaan:\n1. Idzhar Halqi: Nun sukun/tanwin + أ هـ ع ح غ خ (baca jelas tanpa dengung)\n2. Ikhfa Haqiqi: Nun sukun/tanwin + 15 huruf ikhfa (baca samar berdengung 2 harakat)',
              'Idzhar: Min aqthaari\nIkhfa: An tanfudzuu',
            ],
            [
              'Hukum Mim Sukun (3 Jenis)',
              'Perbedaan:\n1. Ikhfa Syafawi: Mim sukun + ب (samar berdengung)\n2. Idgham Mimi: Mim sukun + م (melebur berdengung)\n3. Idzhar Syafawi: Mim sukun + huruf selain ب dan م (jelas tanpa dengung)',
              'Ikhfa Syafawi: Ya’tashim billaah\nIdzhar Syafawi: Istatha’tum an',
            ],
            [
              'Mad Wajib vs Mad Jaiz',
              'Perbedaan:\n1. Mad Wajib Muttashil: Mad Thabi’i + hamzah dalam 1 kata (4–5 harakat)\n2. Mad Jaiz Munfashil: Mad Thabi’i + hamzah di kata berbeda (2–5 harakat)',
              'Wajib: As-samaa’\nJaiz: Yaa ayyuha',
            ],
            [
              'Qalqalah Sughra vs Kubra',
              'Huruf:\nب ج د ط ق (Baju Di Toko)\nPerbedaan:\n1. Sughra: sukun asli di tengah kata (pantulan ringan)\n2. Kubra: waqaf di akhir ayat/kalimat (pantulan kuat)',
              'Sughra: Aqthaar\nKubra: Ulil-Albaab',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Dzikir & Pikir (Ulul Albab)',
          detail:
            'Pengertian:\nOrang berakal sehat yang menyeimbangkan dzikir dan pikir (Q.S. Ali Imran: 190–191).\nCiri-ciri:\n1. Selalu ingat Allah saat berdiri, duduk, maupun berbaring\n2. Meneliti alam semesta hingga sadar tiada ciptaan Allah yang sia-sia',
        },
        {
          heading: 'Penguasaan IPTEK (Sulthan)',
          detail:
            'Pengertian:\nSulthan pada Q.S. Ar-Rahman: 33 bermakna kekuatan ilmu pengetahuan dan teknologi.\nSyarat:\n1. Menguasai sains modern berlandaskan iman\n2. Menggunakannya untuk kemaslahatan manusia, bukan perusakan',
        },
        {
          heading: 'Musyawarah & Sikap Demokratis (Ali Imran: 159)',
          detail:
            'Prinsip Musyawarah Islami:\n1. Lemah lembut dan tidak bersikap kasar\n2. Saling memaafkan saat terjadi perbedaan pendapat\n3. Bulat tekad melaksanakan hasil keputusan lalu bertawakal kepada Allah',
        },
        {
          heading: 'Tabayyun, Fastabiqul Khairat & Etos Kerja',
          detail:
            'Perbedaan Fokus:\n1. Tabayyun: verifikasi fakta agar bebas hoaks\n2. Fastabiqul Khairat (Al-Maidah: 48): berlomba berbuat baik di tengah keragaman\n3. Etos Kerja (At-Taubah: 105): berkarya tekun karena amal dinilai Allah dan sesama',
        },
        {
          heading: 'Rumus Cepat Hukum Tajwid',
          detail:
            'Kunci Hafalan:\n1. Nun/Mim tasydid = Ghunnah\n2. Mim sukun + Ba = Ikhfa Syafawi\n3. Mim sukun + selain Ba/Mim = Idzhar Syafawi\n4. Qalqalah = Ba-Jim-Dal-Tha-Qaf (tengah = Sughra, akhir waqaf = Kubra)',
        },
      ],
      companionNotes: [
        'LKS MGMP PAI Sidoarjo: Kuasai beda Qalqalah Sughra vs Kubra serta nilai musyawarah pada Q.S. Ali Imran: 159.',
        'Konteks Delta Brantas: Pelajar mengembangkan filtrasi air sungai dan biopori anti-banjir sebagai wujud nyata Ulul Albab.',
      ],
      examples: [
        {
          title: 'Tabayyun Informasi Sekolah',
          caseText: 'Menerima pesan berantai libur mendadak tanpa surat resmi sekolah.',
          sasKey: 'Berpikir kritis Islami = cek ke situs/wali kelas sebelum menyebarkan pesan.',
        },
        {
          title: 'Riset Panel Surya & Musyawarah Tim',
          caseText: 'Tim KIR bermusyawarah secara santun merancang pengolah air tenaga surya untuk tambak pesisir.',
          sasKey: 'Memadukan Ulul Albab (Ali Imran: 190–191), Sulthan (Ar-Rahman: 33), dan musyawarah (Ali Imran: 159).',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 1',
      goldenRuleText: 'Ulul Albab = Dzikir + Pikir | Sulthan = IPTEK | Ali Imran 159 = Lemah Lembut + Musyawarah + Tawakal | Qalqalah = Ba-Jim-Dal-Tha-Qaf.',
    },
    {
      id: 'pabp-bab-2',
      number: 2,
      title: 'Akidah (Kitab, Cinta Allah, Khauf, Raja’, Tawakal) & Akhlak Mulia',
      illustrationId: 'pai-akhlak-remaja',
      summary:
        'Pelajar beriman kepada kitab-kitab Allah, menumbuhkan Mahabbah-Khauf-Raja’-Tawakal, menepati janji, bersyukur, menjaga lisan, serta menolak tawuran dan khamr/narkoba.',
      readingPassage: {
        title: 'Dalil Akhlak: Q.S. Al-Isra: 34, Ibrahim: 7 & Al-Maidah: 90',
        source: 'Buku Paket PAI & BP Kelas XI Kemendikdasmen & Kemenag RI',
        excerpt:
          '"Dan penuhilah janji, karena janji itu pasti diminta pertanggungjawabannya." (Q.S. Al-Isra: 34).\n"Jika kamu bersyukur, niscaya Aku akan menambah (nikmat) kepadamu..." (Q.S. Ibrahim: 7).\n"Sesungguhnya minuman keras, berjudi, berkorban untuk berhala, dan mengundi nasib adalah perbuatan keji dan termasuk perbuatan setan. Maka jauhilah..." (Q.S. Al-Maidah: 90).',
      },
      visualTables: [
        {
          title: 'Matriks Akhlak Mulia, Cabang Iman Hati & Pencegahan Kenakalan Remaja',
          headers: ['Nilai / Pilar', 'Pengertian, Ciri-ciri & Unsur Kunci', 'Dalil & Contoh Nyata'],
          rows: [
            [
              'Mencintai Allah, Khauf, Raja’ & Tawakal',
              'Pengertian:\nEmpat sikap batin penyeimbang keimanan.\nPerbedaan:\n1. Mahabbah (Cinta Allah): menaati perintah-Nya di atas segalanya\n2. Khauf: rasa takut atas siksa Allah sehingga menjauhi maksiat\n3. Raja’: berharap penuh atas rahmat dan ampunan Allah\n4. Tawakal: berserah diri kepada Allah setelah ikhtiar maksimal',
              'Kunci:\nKhauf mencegah sombong, Raja’ mencegah putus asa.',
            ],
            [
              'Menepati Janji & Mensyukuri Nikmat',
              'Perbedaan:\n1. Menepati Janji (Al-Wafa): memenuhi komitmen kepada Allah, sesama, dan diri sendiri\n2. Tiga Dimensi Syukur: hati (mengakui nikmat), lisan (mengucap Alhamdulillah), dan amal (berbagi & taat)',
              'Dalil:\nQ.S. Al-Isra: 34 (janji ditanya) & Q.S. Ibrahim: 7 (syukur ditambah nikmat).',
            ],
            [
              'Menjaga Lisan & Tutup Aib',
              'Pengertian:\nBerkata baik atau diam serta melindungi kehormatan sesama.\nLarangan Terkait:\n1. Ghibah: menggunjing keburukan orang\n2. Tajassus: mengintai/mencari-cari aib orang\n3. Fitnah: menuduh tanpa bukti benar',
              'Dalil:\nQ.S. Al-Hujurat: 12.\nContoh:\nTegur teman via pesan pribadi, bukan sebar tangkapan layar.',
            ],
            [
              'Anti-Tawuran, Khamr & Narkoba',
              'Ciri Penolakan:\n1. Menahan amarah (kadhmul ghaizh) & menempuh ishlah/dialog\n2. Menolak khamr & narkoba lewat qiyas illat: sama-sama merusak akal (hifzhul aql) dan jiwa (hifzhun nafs)',
              'Dalil:\nQ.S. Al-Maidah: 90 (rijs / perbuatan keji).',
            ],
          ],
        },
        {
          title: 'Tabel Akidah Iman kepada 4 Kitab Allah & Perbandingannya dengan Suhuf',
          headers: ['Kitab / Suhuf', 'Nabi Penerima & Bahasa', 'Isi Pokok & Kedudukan'],
          rows: [
            [
              'Kitab Taurat',
              'Nabi Musa AS (Bani Israil)\nBahasa: Ibrani (Abad 12 SM)',
              'Isi:\nSepuluh Perintah Tuhan (The Ten Commandments) dan syariat Bani Israil.',
            ],
            [
              'Kitab Zabur',
              'Nabi Daud AS (Bani Israil)\nBahasa: Qibti',
              'Isi:\nKumpulan zikir, doa, nasihat kebijaksanaan, dan pujian kepada Allah.',
            ],
            [
              'Kitab Injil',
              'Nabi Isa AS (Bani Israil)\nBahasa: Suryani',
              'Isi:\nAjakan tauhid, penyucian jiwa, dan kabar gembira datangnya nabi akhir zaman.',
            ],
            [
              'Kitab Al-Qur’an & Suhuf',
              'Nabi Muhammad SAW (Seluruh Umat)\nBahasa: Arab',
              'Kedudukan:\nMuhaimin (penjaga, pembenar, dan penyempurna kitab terdahulu).\nPerbedaan dengan Suhuf:\nSuhuf berupa lembaran wahyu singkat (Ibrahim AS & Musa AS); Kitab dibukukan utuh.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Mahabbah, Khauf, Raja’ & Tawakal',
          detail:
            'Keseimbangan Sikap Batin:\n1. Mahabbah: mencintai Allah melebihi makhluk\n2. Khauf: takut berbuat dosa\n3. Raja’: optimis akan rahmat Allah\n4. Tawakal: ikhtiar sungguh-sungguh lalu berserah pada ketetapan-Nya',
        },
        {
          heading: 'Tanggung Jawab Janji & 3 Dimensi Syukur',
          detail:
            'Kunci Amal:\n1. Janji kepada Allah, sesama, dan diri sendiri wajib ditunaikan (Q.S. Al-Isra: 34)\n2. Syukur (Ibrahim: 7) wajib mencakup hati (yakin), lisan (Alhamdulillah), dan perbuatan (berbagi & taat)',
        },
        {
          heading: 'Menjaga Lisan & Anti-Tajassus',
          detail:
            'Etika Pergaulan & Digital:\n1. Hindari ghibah (membuka keburukan) dan tajassus (mengintai aib)\n2. Menutup aib saudara berbuah perlindungan Allah di dunia dan akhirat',
        },
        {
          heading: 'Pengharaman Khamr & Qiyas Narkoba',
          detail:
            'Dasar Hukum:\n1. Khamr disebut rijs (keji) dalam Q.S. Al-Maidah: 90\n2. Narkoba haram secara qiyas karena illat-nya sama-sama memabukkan dan merusak akal (hifzhul aql)',
        },
        {
          heading: 'Iman Kitab & Suhuf Allah',
          detail:
            'Perbedaan:\n1. Empat Kitab: Taurat (Musa/Ibrani), Zabur (Daud/Qibti), Injil (Isa/Suryani), Al-Qur’an (Muhammad/Arab)\n2. Al-Qur’an berfungsi sebagai Muhaimin (penyempurna kitab sebelumnya)',
        },
      ],
      companionNotes: [
        'Karakter Siswa Sidoarjo: Tolak tawuran pelajar, jaga etika grup chat (anti-doxing/ghibah), dan dukung gerakan anti-narkoba BNN Sidoarjo.',
        'Kunci Qiyas: Al-Qur’an melarang khamr; narkoba haram lewat qiyas karena illat (sebab hukum)-nya sama: memabukkan/merusak akal.',
      ],
      examples: [
        {
          title: 'Keseimbangan Khauf, Raja’, dan Tawakal Saat Ujian',
          caseText: 'Siswa belajar keras sebelum SAS, berdoa agar lulus, dan tidak menyontek meski pengawas lengah.',
          sasKey: 'Belajar = ikhtiar; jujur karena diawasi Allah = khauf; berharap nilai terbaik = raja’ + tawakal.',
        },
        {
          title: 'Menjaga Aib & Menolak Zat Adiktif',
          caseText: 'Menegur teman secara pribadi atas kekeliruannya dan menolak ajakan pesta minuman keras.',
          sasKey: 'Menjalankan akhlak menutup aib dan Maqashid Syariah menjaga akal (hifzhul aql).',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 2',
      goldenRuleText: 'Khauf (takut maksiat) + Raja’ (harap rahmat) + Tawakal | Syukur = Hati + Lisan + Amal | Al-Qur’an = Muhaimin.',
    },
    {
      id: 'pabp-bab-3',
      number: 3,
      title: 'Dakwah, Fikih Jenazah, Muamalah Syariah & Peradaban Islam Modern',
      illustrationId: 'pai-dakwah-modern',
      summary:
        'Memahami beda khutbah-tablig-dakwah, tata cara jenazah, fikih ekonomi syariah (jual beli, riba, syirkah), serta peran ulama Nusantara dan pembaru modern.',
      readingPassage: {
        title: 'Dalil Dakwah & Kebangkitan Ulama Nusantara',
        source: 'Buku Paket PAI & BP Kelas XI Kemendikdasmen & Kemenag RI (Q.S. An-Nahl: 125)',
        excerpt:
          '"Serulah (manusia) kepada jalan Tuhanmu dengan hikmah dan pengajaran yang baik, dan berdebatlah dengan mereka dengan cara yang baik." (Q.S. An-Nahl: 125).\nUlama Nusantara seperti Syekh Nawawi al-Bantani dan Syekh Muhammad Arsyad al-Banjari telah menorehkan karya ilmiah mendunia, dilanjutkan K.H. Ahmad Dahlan dan K.H. Hasyim Asy’ari.',
      },
      visualTables: [
        {
          title: 'Matriks Khutbah, Tablig, Dakwah, Fikih Jenazah & Muamalah Syariah',
          headers: ['Topik Fikih', 'Pengertian & Perbedaan Kunci', 'Rukun / Syarat / Ketentuan'],
          rows: [
            [
              'Khutbah vs Tablig vs Dakwah',
              'Perbedaan:\n1. Khutbah: ceramah ibadah bersyarat-berukun resmi\n2. Tablig: menyampaikan ajaran Islam terbuka tanpa rukun khutbah\n3. Dakwah: mengajak ke jalan Allah lewat lisan, tulisan (bil-qalam), dan aksi (bil-hal)',
              '5 Rukun Khutbah:\n1. Hamdalah\n2. Shalawat Nabi\n3. Wasiat Takwa\n4. Baca ayat Al-Qur’an\n5. Doa untuk mukminin\n3 Metode Dakwah (An-Nahl: 125):\nBil-Hikmah, Mau’idzah Hasanah, Mujadalah.',
            ],
            [
              'Penyelenggaraan Jenazah\n(Fardhu Kifayah)',
              'Pengertian:\nKewajiban kolektif muslim atas jenazah sesama muslim.',
              '4 Tahap Wajib:\n1. Memandikan\n2. Mengkafani (laki-laki 3 lapis, perempuan 5 lapis)\n3. Menshalatkan (4 takbir tanpa rukuk & sujud)\n4. Menguburkan',
            ],
            [
              'Fikih Muamalah &\nEkonomi Syariah',
              'Pengertian:\nTransaksi ekonomi halal bebas gharar (ketidakjelasan), maysir (judi), dan riba.\nPerbedaan:\n1. Jual Beli (Al-Ba’i): tukar barang halal suka sama suka\n2. Riba: tambahan bunga/kelebihan tidak sah dalam utang/tukar sejenis\n3. Syirkah / Koperasi Syariah: kerja sama modal/keahlian bagi hasil adil (mudharabah/musyarakah)',
              'Syarat Sah Jual Beli:\nPenjual-pembeli berakal, barang halal & suci, milik sendiri, ijab-qabul jelas tanpa paksaan.',
            ],
          ],
        },
        {
          title: 'Tabel Ulama Nusantara Mendunia & Tokoh Pembaru Islam Modern (1800 M–Kini)',
          headers: ['Tokoh & Wilayah', 'Karya / Gerakan Utama', 'Peran Sejarah (Kunci SAS)'],
          rows: [
            [
              'Hamzah Fansuri & Abdus Samad al-Falimbani',
              'Aceh & Palembang (Abad 16–18):\nSastra tasawuf Melayu & Kitab Hidayatus Salikin',
              'Perintis tradisi tulis keilmuan Islam di Nusantara.',
            ],
            [
              'Syekh Nawawi al-Bantani',
              'Banten — Imam Masjidil Haram:\nTafsir Marah Labid (60+ kitab berbahasa Arab)',
              'Bergelar Sayyid Ulama al-Hijaz; rujukan dunia Islam.',
            ],
            [
              'Syekh M. Arsyad al-Banjari',
              'Kalimantan Selatan:\nKitab Sabilal Muhtadin',
              'Rujukan fikih bermazhab Syafi’i di Asia Tenggara.',
            ],
            [
              'Jamaluddin al-Afghani & Muhammad Abduh',
              'Timur Tengah / Mesir:\nPan-Islamisme & pembaruan rasionalitas pendidikan',
              'Pelopor kebangkitan umat Islam melawan kolonialisme.',
            ],
            [
              'Rifa’ah al-Tahtawi & Sayyid Ahmad Khan',
              'Mesir & India:\nPenerjemahan sains modern & Aligarh College',
              'Mendorong penguasaan IPTEK modern tanpa meninggalkan iman.',
            ],
            [
              'K.H. Ahmad Dahlan & K.H. Hasyim Asy’ari',
              'Indonesia:\nMuhammadiyah (1912) & Nahdlatul Ulama (1926)',
              'Pembaruan pendidikan modern, pesantren, dan Resolusi Jihad.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Beda Khutbah, Tablig & Dakwah',
          detail:
            'Perbedaan:\n1. Khutbah: terikat syarat-rukun ibadah resmi (seperti Jumat)\n2. Tablig: menyampaikan pesan Islam tanpa rukun khutbah\n3. Dakwah: ajakan menyeluruh lewat hikmah, nasihat baik (mau’idzah hasanah), dialog santun (mujadalah), tulisan (bil-qalam), dan aksi sosial (bil-hal)',
        },
        {
          heading: 'Lima Rukun Khutbah Jumat',
          detail:
            'Urutan Wajib:\n1. Membaca Hamdalah\n2. Membaca Shalawat Nabi\n3. Berwasiat Takwa\n4. Membaca ayat Al-Qur’an (minimal pada salah satu khutbah)\n5. Mendoakan kaum mukminin pada khutbah kedua',
        },
        {
          heading: 'Fikih Shalat & Kafan Jenazah',
          detail:
            'Ketentuan Inti:\n1. Kafan sunnah: laki-laki 3 lapis, perempuan 5 lapis\n2. Shalat jenazah 4 takbir tanpa rukuk/sujud:\n   - Takbir 1: Al-Fatihah\n   - Takbir 2: Shalawat\n   - Takbir 3: Doa jenazah\n   - Takbir 4: Doa penutup + Salam',
        },
        {
          heading: 'Ekonomi Syariah & Larangan Riba',
          detail:
            'Prinsip Muamalah:\n1. Jual beli sah harus jelas barangnya (bebas gharar/maysir)\n2. Riba (bunga berbunga/eksploitasi utang) hukumnya haram\n3. Koperasi syariah & syirkah memakai akad bagi hasil (mudharabah/musyarakah) dan jual beli margin jelas (murabahah)',
        },
        {
          heading: 'Ulama Nusantara & Pembaru Modern',
          detail:
            'Tokoh Kunci:\n1. Ulama Nusantara mendunia: Nawawi al-Bantani (Marah Labid), Arsyad al-Banjari (Sabilal Muhtadin)\n2. Pembaru dunia: Afghani, Abduh, Tahtawi, Sayyid Ahmad Khan\n3. Pembaru Indonesia: K.H. Ahmad Dahlan (Muhammadiyah) & K.H. Hasyim Asy’ari (NU)',
        },
      ],
      companionNotes: [
        'Jatim & Sidoarjo: Tradisi pesantren di Sidoarjo–Jombang mewarisi ajaran K.H. Hasyim Asy’ari (Hubbul Wathan minal Iman) dan dakwah bil-hal.',
        'Kunci Fikih Muamalah: Bedakan bagi hasil (mudharabah/syirkah) yang adil dengan riba (tambahan sepihak merugikan peminjam).',
      ],
      examples: [
        {
          title: 'Dakwah Bil-Hal Rohis SMA',
          caseText: 'Rohis sekolah menyalurkan paket buku dan sembako ke panti asuhan tanpa seremoni panjang.',
          sasKey: 'Teladan nyata lewat aksi sosial merupakan bentuk dakwah bil-hal.',
        },
        {
          title: 'Transaksi Kantin Syariah Bebas Gharar',
          caseText: 'Siswa menimbang berat dan menyebut harga kerupuk secara transparan sebelum akad jual beli.',
          sasKey: 'Memenuhi rukun jual beli halal dan menghindari unsur penipuan (gharar).',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 3',
      goldenRuleText: 'Khutbah = 5 Rukun | Dakwah = Hikmah-Mau’idzah-Mujadalah | Jenazah = Kafan 3L/5P, Shalat 4 Takbir | Muamalah = Anti Riba & Gharar.',
    },
  ],
  quickReviewPoints: [
    'Ulul Albab (Ali Imran: 190–191) = dzikir + pikir; Ali Imran: 159 = lemah lembut + musyawarah + tawakal; Ar-Rahman: 33 = Sulthan (IPTEK).',
    'Mim sukun: bertemu Ba = Ikhfa Syafawi, bertemu Mim = Idgham Mimi, selain keduanya = Idzhar Syafawi.',
    'Cabang iman hati: Mahabbah (cinta Allah), Khauf (takut dosa), Raja’ (harap rahmat), dan Tawakal (berserah setelah ikhtiar).',
    'Syukur (Ibrahim: 7) punya 3 dimensi (hati, lisan, amal); janji wajib ditepati (Al-Isra: 34); khamr & narkoba haram (Al-Maidah: 90).',
    'Khutbah punya 5 rukun; Jenazah fardhu kifayah (kafan L=3, P=5, shalat 4 takbir); Muamalah wajib bebas riba, gharar, dan maysir.',
    'Ulama Indonesia mendunia: Nawawi al-Bantani & Arsyad al-Banjari; pembaru modern: Afghani, Abduh, Ahmad Dahlan, Hasyim Asy’ari.',
  ],
  coreRules: [
    { title: 'Ali Imran 190–191, 159 & Ar-Rahman 33', formula: 'Ulul Albab + Musyawarah Lemah Lembut + Sulthan (IPTEK)' },
    { title: 'Iman Hati & 3 Pilar Syukur', formula: 'Mahabbah-Khauf-Raja’-Tawakal | Syukur = Hati + Lisan + Amal' },
    { title: 'Dakwah & Muamalah', formula: 'Hikmah-Mau’idzah-Mujadalah | Ekonomi Syariah = Halal, Bebas Riba/Gharar' },
    { title: 'Shalat Jenazah', formula: '4 Takbir: Fatihah -> Shalawat -> Doa Jenazah -> Doa + Salam' },
  ],
  sasTips: [
    'Soal tajwid: cek huruf tepat setelah nun sukun/tanwin atau mim sukun, lalu tentukan jelas/dengung/samar/pantulan.',
    'Soal akhlak remaja: pilih jawaban yang mengutamakan tabayyun, khauf-raja’, menutup aib, dan menjaga akal (anti-narkoba).',
    'Soal fikih: kuasai 5 rukun khutbah Jumat, urutan 4 takbir shalat jenazah, serta perbedaan riba vs bagi hasil syariah.',
    'Pasangkan ulama dengan karyanya: Nawawi al-Bantani (Marah Labid), Arsyad al-Banjari (Sabilal Muhtadin), Afghani (Pan-Islamisme).',
  ],
  officialSources: [
    {
      title: 'Pendidikan Agama Islam dan Budi Pekerti SMA/SMK Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen RI & Kemenag RI (Abd. Rahman & Hery Nugroho)',
      description: 'Buku teks utama Kurikulum Merdeka TA 2026–2027 untuk Kelas XI SMA/SMK yang digunakan di Sidoarjo.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Qur’an Kemenag RI - Teks, Terjemah, dan Tafsir Resmi',
      publisher: 'Lajnah Pentashihan Mushaf Al-Qur’an Kemenag RI',
      description: 'Rujukan verifikasi teks, terjemahan, dan tafsir Q.S. Ali Imran: 190-191, 159, Ar-Rahman: 33, dan Al-Maidah: 48.',
      url: 'https://quran.kemenag.go.id',
    },
    {
      title: 'Ruangguru — Rangkuman Materi & Prediksi Soal SAS PAI Kelas 11',
      publisher: 'Ruangguru Indonesia',
      description: 'Artikel penjelasan mudah dipahami disertai bank prediksi soal SAS PAI Semester 1.',
      url: 'https://www.ruangguru.com',
    },
    {
      title: 'Zenius & Ruang GTK — Modul CP/ATP PAI Fase F Kelas XI',
      publisher: 'Zenius Education & Kemendikdasmen RI',
      description: 'Pendalaman konsep tajwid, akidah khauf-raja’-tawakal, muamalah syariah, dan tokoh pembaruan Islam.',
      url: 'https://www.zenius.net',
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
