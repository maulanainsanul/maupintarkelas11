import type { Subject } from '../types';

export const pjokSubject: Subject = {
  id: 'pjok-11',
  code: 'PJK-11',
  name: 'Pendidikan Jasmani, Olahraga & Kesehatan',
  shortName: 'PJOK',
  category: 'Wajib',
  audioLang: 'id-ID',
  texture: 'mc-tex-iron',
  accentHex: '#4f5761',
  bookRef: 'Muhajir, dkk. — Buku Panduan Guru PJOK SMA/SMK Kelas XI (Kemendikbudristek)',
  description:
    'Mempelajari Keterampilan Gerak Permainan Invasi, Net & Lapangan (bola basket, sepak bola, bola voli, bulu tangkis), Atletik (lari estafet 4×100 m & lompat jauh), serta Kebugaran Jasmani (VO2Max, komponen kelincahan/daya tahan) & Pola Hidup Sehat Remaja.',
  chapters: [
    {
      id: 'pjok-bab-1',
      number: 1,
      title: 'Keterampilan Gerak Permainan Invasi, Net, dan Lapangan',
      illustrationId: 'pjok-permainan-bola',
      summary:
        'Penguasaan taktik dan teknik gerak spesifik permainan invasi (bola basket & sepak bola), permainan net (bola voli & bulu tangkis), serta sportivitas dalam pertandingan beregu.',
      numberedPoints: [
        {
          heading: 'Permainan Invasi: Bola Basket (Passing, Dribbling, Lay-up, Rebound)',
          detail:
            'Operan dasar meliputi chest pass (setinggi dada), bounce pass (memantul lantai untuk melewati penjaga tinggi), dan overhead pass. Teknik menembak bergerak mendekati ring adalah lay-up shoot (dua langkah lalu tolakan satu kaki), sedangkan posisi bertahan mencakup man-to-man dan zone defense.',
        },
        {
          heading: 'Permainan Invasi: Sepak Bola (Kontrol, Passing, Formasi & Offside)',
          detail:
            'Passing akurat memakai kaki bagian dalam. Pengaturan taktik meliputi formasi seimbang seperti 4-4-2 atau 4-3-3. Pelanggaran offside terjadi jika penyerang berada lebih dekat ke garis gawang lawan daripada bola dan pemain bertahan kedua terakhir saat bola diumpan kepadanya.',
        },
        {
          heading: 'Permainan Net: Bola Voli (Passing, Smash, Block)',
          detail:
            'Passing bawah digunakan menerima servis atau bola rendah; passing atas untuk mengumpan (tosser) ke spiker/smasher. Servis atas dan jump serve menjadi serangan awal, sedangkan block (bendungan) di atas net membendung smash lawan.',
        },
        {
          heading: 'Permainan Net: Bulu Tangkis (Grip, Footwork, Pukulan)',
          detail:
            'Pegangan raket meliputi forehand grip dan backhand grip. Pukulan taktis terdiri atas lob (melambung ke belakang lapangan), dropshot (jatuh tipis dekat net), smash (tajam menukik cepat), dan netting.',
        },
        {
          heading: 'Permainan Bola Kecil (Tenis Meja) & Bela Diri Pencak Silat',
          detail:
            'Tenis meja dimainkan memakai bet dengan pegangan Shakehand Grip (seperti bersalaman, fleksibel pukulan dua sisi) atau Penhold Grip (seperti memegang pena). Bela diri pencak silat melatih kuda-kuda (depan, belakang, tengah, samping), pola langkah, pukulan, tangkisan luar/dalam, dan hindaran/elakan.',
        },
      ],
      readingPassage: {
        title: 'Strategi Penyerangan dan Pertahanan Permainan Invasi serta Net',
        source: 'Adaptasi Buku Panduan Guru PJOK SMA/SMK Kelas XI (Muhajir, dkk., Kemendikbudristek, Unit 1–2)',
        excerpt:
          'Pada fase F (Kelas XI), siswa tidak hanya mempraktikkan gerak dasar, melainkan merancang strategi permainan. Dalam bola basket, variasi chest pass dan bounce pass membantu menembus penjagaan zone defense. Dalam permainan net seperti bulu tangkis dan bola voli, pengaturan posisi siap (stance), kerja kaki (footwork), serta kombinasi lob jauh dan dropshot tipis dekat net memaksa lawan keluar dari posisi tengah.',
      },
      companionNotes: [
        'Konteks Pembinaan Olahraga Sidoarjo: GOR Delta Sidoarjo dan berbagai klub pelajar POPDA Jawa Timur di Sidoarjo menjadi pusat latihan cabang bola voli, basket, sepak bola, dan bulu tangkis yang menekankan disiplin taktik formasi serta fair play.',
        'Tips Soal Taktik: Jika pemain lawan bertahan dengan postur tinggi di depan dada -> pilih bounce pass; jika lawan jauh di garis belakang -> gunakan dropshot dekat net.',
      ],
      visualTables: [
        {
          title: 'Klasifikasi Permainan & Teknik Kunci PJOK Kelas XI',
          headers: ['Cabang / Kategori', 'Teknik Inti', 'Tujuan Taktis'],
          rows: [
            ['Bola Basket (Invasi)', 'Chest pass, bounce pass, pivot, lay-up', 'Menembus pertahanan dan mencetak angka 2/3 poin'],
            ['Sepak Bola (Invasi)', 'Passing kaki dalam, kontrol telapak, pressing', 'Menguasai ruang dan mencegah jebakan offside'],
            ['Bola Voli (Net)', 'Passing bawah/atas, servis atas, smash, block', 'Mematikan bola di bidang lawan (sistem rally point 25)'],
            ['Bulu Tangkis (Net)', 'Forehand/backhand grip, dropshot, lob, smash', 'Menguras stamina lawan lewat penempatan shuttlecock'],
          ],
        },
      ],
      examples: [
        {
          title: 'Memilih Operan Bola Basket Melewati Bek Tinggi',
          caseText:
            'Pemain point guard dihadang pemain bertahan berpostur sangat tinggi yang mengangkat kedua tangannya di depan dada.',
          sasKey:
            'Teknik paling efektif untuk mengalirkan bola ke rekan di dekat ring adalah Bounce Pass (operan pantul lantai).',
        },
        {
          title: 'Pukulan Menipu Dekat Net pada Bulu Tangkis',
          caseText:
            'Pemain mengayun raket seolah hendak memukul keras dari garis belakang, tetapi hanya menyentuh pelan shuttlecock agar jatuh tipis di depan net lawan.',
          sasKey:
            'Teknik pukulan cepat atau lambat yang menjatuhkan kok dekat net lapangan lawan tersebut disebut Dropshot.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Basket/Sepak Bola = Permainan Invasi (serang wilayah lawan). Voli/Bulu Tangkis = Permainan Net (dipisahkan jaring tanpa kontak fisik).',
    },
    {
      id: 'pjok-bab-2',
      number: 2,
      title: 'Atletik: Lari Jarak Menengah, Estafet 4×100 m & Lompat Jauh',
      illustrationId: 'pjok-atletik-lintasan',
      summary:
        'Cabang atletik mengembangkan kecepatan, koordinasi langkah, daya tahan aerobik, dan ketepatan pergantian tongkat pada lari estafet (zona pergantian 20–30 meter) serta teknik lompat jauh yang sah.',
      numberedPoints: [
        {
          heading: 'Lari Estafet (4×100 m): Start & Zona Pergantian Tongkat',
          detail:
            'Pelari ke-1 memakai start jongkok (crouch start) sambil memegang tongkat, sedangkan pelari ke-2, ke-3, dan ke-4 memakai start melayang (flying start). Pergantian tongkat wajib berlangsung di dalam zona tukar (changeover zone) tanpa menjatuhkan tongkat.',
        },
        {
          heading: 'Teknik Memberi & Menerima Tongkat Estafet',
          detail:
            'Teknik visual (melihat ke belakang, umum di 4×400 m) dan teknik non-visual (tanpa menoleh ke belakang, wajib di 4×100 m untuk menjaga kecepatan maksimal). Pergerakan tangan pemberi bisa dari atas ke bawah (downsweep) atau bawah ke atas (upsweep).',
        },
        {
          heading: 'Lari Jarak Menengah (800 m & 1.500 m)',
          detail:
            'Menggunakan start berdiri (standing start) dan menuntut pengaturan tempo napas serta distribusi energi (pacing) agar tidak kehabisan tenaga sebelum garis finis.',
        },
        {
          heading: 'Empat Fase Lompat Jauh & Pelanggaran Diskualifikasi',
          detail:
            'Meliputi fase: (1) Awalan lari cepat, (2) Tolakan satu kaki terkuat tepat di papan tumpu, (3) Melayang di udara (gaya jongkok, menggantung, atau berjalan di udara), dan (4) Mendarat dengan dua kaki serentak condong ke depan. Lompatan tidak sah jika ujung kaki melewati batas garis plastisin papan tumpu atau berjalan mundur keluar bak pasir.',
        },
        {
          heading: 'Senam Lantai: Guling Depan, Guling Belakang, Kayang & Meroda',
          detail:
            'Senam lantai melatih kelenturan dan kekuatan: Guling Depan (forward roll) dengan tengkuk mendarat terlebih dahulu (bukan dahi), Guling Belakang (backward roll) dengan dorongan tangan cepat, Kayang (membusur tumpuan tangan dan kaki), serta Meroda (cartwheel) dengan tumpuan tangan bergantian.',
        },
      ],
      readingPassage: {
        title: 'Mekanika Lari Estafet 4×100 m dan Keabsahan Pendaratan Lompat Jauh',
        source: 'Adaptasi Buku Panduan Guru PJOK SMA/SMK Kelas XI (Muhajir, dkk., Kemendikbudristek, Unit Atletik)',
        excerpt:
          'Keberhasilan tim estafet 4×100 meter ditentukan oleh kehalusan pergantian tongkat secara non-visual di dalam zona pergantian (changeover zone) sehingga kecepatan puncak pelari penerima tetap terjaga. Sementara pada lompat jauh, jarak lompatan diukur tegak lurus dari tepi papan tumpu menuju bekas bagian tubuh pelompat yang paling dekat dengan papan tumpu—termasuk jika tangan atau badan terjatuh ke belakang saat mendarat.',
      },
      companionNotes: [
        'Konteks Atletik Pelajar Sidoarjo: Kejuaraan atletik pelajar antar-SMA di Stadion Gelora Delta Sidoarjo rutin melombakan nomor estafet 4×100 m dan lompat jauh sebagai ajang seleksi O2SN dan Porprov Jatim.',
        'Ingat Kaidah Diskualifikasi: Menoleh saat terima tongkat memperlambat lari; melewati garis plastisin papan tumpu atau berjalan mundur melewati bak pasir membuat lompatan dinyatakan tidak sah (diskualifikasi).',
      ],
      visualTables: [
        {
          title: 'Perbandingan Nomor Atletik Lintasan dan Lapangan',
          headers: ['Nomor Atletik', 'Jenis Start', 'Kunci Penguasaan Teknik'],
          rows: [
            ['Lari Estafet 4×100 m', 'Pelari 1: Jongkok; Pelari 2–4: Melayang', 'Operan non-visual dalam zona pertukaran'],
            ['Lari Jarak Menengah (800/1500 m)', 'Start Berdiri (Standing Start)', 'Manajemen napas, irama langkah, dan sprint akhir'],
            ['Lompat Jauh', 'Awalan lari akselerasi penuh', 'Tolakan satu kaki di papan tumpu & mendarat ke depan'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menilai Sah Tidaknya Pendaratan Lompat Jauh',
          caseText:
            'Seorang pelompat mendarat jauh di 5,80 m, namun kehilangan keseimbangan sehingga tangannya menumpu pasir di belakang tumit lalu ia berjalan mundur melewati papan tumpu.',
          sasKey:
            'Pengukuran jarak diambil dari bekas anggota tubuh terdekat papan tumpu (bekas tangan), dan berjalan mundur di bak pasir setelah mendarat dapat menyebabkan diskualifikasi.',
        },
        {
          title: 'Alasan Non-Visual pada Estafet 4×100 m',
          caseText:
            'Pelatih mewajibkan pelari ke-2, 3, dan 4 tidak menoleh ke belakang saat menerima tongkat.',
          sasKey:
            'Menoleh ke belakang memperlambat kecepatan lari dan merusak keseimbangan langkah di nomor sprint 4×100 m.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Estafet 4×100 m: Pelari 1 start jongkok, Pelari 2–4 start melayang + teknik non-visual. Lompat Jauh: tolak 1 kaki, mendarat 2 kaki ke depan.',
    },
    {
      id: 'pjok-bab-3',
      number: 3,
      title: 'Kebugaran Jasmani (VO2Max) & Pola Hidup Sehat Remaja',
      illustrationId: 'pjok-kebugaran-vo2max',
      summary:
        'Kebugaran jasmani terukur melalui komponen kesehatan dan keterampilan (daya tahan kardiorespirasi/VO2Max, kekuatan, kelenturan, kelincahan, kecepatan) serta ditopang gizi seimbang, pencegahan cedera, dan kesehatan reproduksi remaja.',
      numberedPoints: [
        {
          heading: 'Daya Tahan Kardiorespirasi & Pengukuran VO2Max',
          detail:
            'VO2Max adalah volume maksimum oksigen (dalam ml/kgBB/menit) yang mampu diserap tubuh selama aktivitas intens. Diukur melalui tes lari 2,4 km (Cooper Test), lari 12 menit, atau Bleep Test (Multistage Fitness Test).',
        },
        {
          heading: 'Komponen Kelincahan (Agility), Kecepatan & Daya Ledak',
          detail:
            'Kelincahan (kemampuan mengubah arah cepat tanpa hilang keseimbangan) dilatih lewat shuttle run dan zig-zag run. Kecepatan dilatih lewat sprint 30–60 m, sedangkan daya ledak (power) lewat vertical jump atau squat jump.',
        },
        {
          heading: 'Prinsip Latihan FITT (Frequency, Intensity, Time, Type)',
          detail:
            'Program kebugaran aman mengikuti prinsip FITT: Frekuensi (3–5 kali/minggu), Intensitas (zona latihan 60%–85% Denyut Nadi Maksimal, dengan DNM = 220 - Usia), Time (durasi 30–60 menit), dan Type (jenis latihan aerobik/anaerobik sesuai tujuan).',
        },
        {
          heading: 'Pertolongan Pertama Cedera Olahraga (Metode RICE / PRICE)',
          detail:
            'Penanganan awal cedera otot/sendi (keseleo/terkilir): Protection (lindungi area cedera), Rest (istirahatkan), Ice (kompres es terbungkus kain 15–20 menit), Compression (balut tekan elastis), dan Elevation (angkat bagian cedera lebih tinggi dari jantung).',
        },
        {
          heading: 'Kesehatan Reproduksi, Gizi Seimbang & Pencegahan Bahaya Seks Bebas/NAPZA',
          detail:
            'Remaja wajib menjaga kebersihan organ reproduksi, memenuhi gizi seimbang ("Isi Piringku"), menghindari pergaulan bebas dan IMS/HIV-AIDS melalui pendidikan kesehatan, iman, dan aktivitas positif.',
        },
        {
          heading: 'Klasifikasi Bahaya NAPZA Menurut UU No. 35 Tahun 2009',
          detail:
            'NAPZA mencakup: Narkotika (zat alami/sintetis pemutus rasa nyeri dan ketergantungan: Golongan I seperti ganja/heroin untuk riset terbatas; Golongan II seperti morfin; Golongan III seperti kodein), Psikotropika (zat psikoaktif mempengaruhi susunan saraf pusat seperti ekstasi dan sabu), serta Zat Adiktif lainnya (alkohol, tembakau, dan inhalan).',
        },
      ],
      readingPassage: {
        title: 'Merancang Program Kebugaran FITT dan Penanganan Cedera Akut PRICE',
        source: 'Adaptasi Buku Panduan Guru PJOK SMA/SMK Kelas XI & Panduan GERMAS Kemenkes RI',
        excerpt:
          'Latihan kebugaran jasmani yang efektif bagi remaja berpedoman pada prinsip FITT dengan intensitas aerobik berada pada kisaran 60%–85% Denyut Nadi Maksimal (220 dikurangi usia). Jika terjadi cedera terkilir akut di lapangan, hindari memijat keras atau memberi kompres panas karena dapat memperparah pembengkakan; lakukan prosedur PRICE (Protection, Rest, Ice, Compression, Elevation) selama 24–48 jam pertama.',
      },
      companionNotes: [
        'Konteks Pola Hidup Sehat Siswa Sidoarjo: Pemanfaatan ruang terbuka hijau seperti Alun-alun Sidoarjo dan jalur lari pagi bersama asupan gizi seimbang "Isi Piringku" (berbasis pangan lokal bergizi seperti ikan bandeng kaya omega-3) mendukung daya tahan VO2Max pelajar.',
        'Cek Cepat Rumus: Usia 17 tahun -> DNM = 220 - 17 = 203 denyut/menit; Tes kelincahan = Shuttle Run; Tes VO2Max = Bleep Test / Lari 2,4 km.',
      ],
      visualTables: [
        {
          title: 'Daftar Komponen Kebugaran Jasmani & Instrumen Tes Pengukurannya',
          headers: ['Komponen Kebugaran', 'Definisi Singkat', 'Bentuk Tes Lapangan'],
          rows: [
            ['Daya Tahan Jantung-Paru', 'Kapasitas kerja aerobik jangka panjang (VO2Max)', 'Bleep Test / Lari 2,4 km (Cooper)'],
            ['Kelincahan (Agility)', 'Mengubah arah gerak cepat tanpa jatuh', 'Shuttle Run (lari bolak-balik) & Zig-zag'],
            ['Kekuatan Otot (Strength)', 'Kemampuan otot mengatasi beban tahanan', 'Push-up, Sit-up, Pull-up 60 detik'],
            ['Kelenturan (Flexibility)', 'Luas gerak persendian secara optimal', 'Sit and Reach (cium lutut duduk)'],
            ['Daya Ledak (Power)', 'Gabungan kekuatan dan kecepatan maksimal', 'Vertical Jump & Standing Broad Jump'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menghitung Zona Latihan Denyut Nadi Remaja',
          caseText:
            'Siswa kelas XI berusia 17 tahun berolahraga aerobik dengan target intensitas 70%–80% Denyut Nadi Maksimal (DNM).',
          sasKey:
            'DNM = 220 - 17 = 203 denyut/menit. Target zona latihan = 70%×203 (~142) hingga 80%×203 (~162 denyut/menit).',
        },
        {
          title: 'Penanganan Awal Pergelangan Kaki Terkilir',
          caseText:
            'Saat bermain basket, pergelangan kaki pemain terkilir ringan dan mulai membengkak.',
          sasKey:
            'Terapkan PRICE (istirahatkan, kompres es dibalut handuk—jangan dipijat keras saat masih bengkak akut, balut elastis, dan tinggikan kaki).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'DNM = 220 - Usia. Kelincahan = Shuttle Run. VO2Max = Bleep Test / Cooper. Cedera akut = PRICE (Rest, Ice, Compression, Elevation).',
    },
  ],
  quickReviewPoints: [
    'Chest pass (dada), bounce pass (pantul), dan lay-up shoot (langkah ganda menuju ring) adalah teknik inti bola basket.',
    'Dalam sepak bola, pemain terkena offside jika menerima umpan di area lawan di belakang pemain bertahan kedua terakhir saat bola dikirim.',
    'Estafet 4×100 m memakai start jongkok untuk pelari pertama dan start melayang dengan operan non-visual untuk pelari 2–4.',
    'Empat tahap lompat jauh yang sah: awalan lari cepat -> tolakan satu kaki di papan tumpu -> melayang -> mendarat dua kaki condong ke depan.',
    'Pengukuran VO2Max dilakukan lewat Bleep Test atau tes lari Cooper; kelincahan diukur dengan Shuttle Run.',
    'Denyut Nadi Maksimal (DNM) = 220 - Usia; penanganan awal keseleo akut memakai prinsip PRICE/RICE.',
  ],
  coreRules: [
    { title: 'Denyut Nadi Maksimal', formula: 'DNM = 220 - Usia (Zona Aerobik: 60%–85% DNM)' },
    { title: 'Prinsip Latihan', formula: 'FITT = Frequency, Intensity, Time, Type' },
    { title: 'Pertolongan Cedera', formula: 'PRICE = Protection, Rest, Ice, Compression, Elevation' },
    { title: 'Estafet 4×100 m', formula: 'Pelari 1 (Jongkok) + Pelari 2–4 (Melayang & Non-Visual)' },
  ],
  sasTips: [
    'Hafalkan pasangan komponen kebugaran dan tesnya: Daya tahan = Bleep/Lari 2,4 km; Kelincahan = Shuttle Run; Kelenturan = Sit and Reach.',
    'Saat menjawab soal cedera olahraga terkilir baru saja terjadi (fase akut), hindari opsi pemijatan keras atau kompres panas—pilih kompres es (Ice) dan elevasi.',
    'Perhatikan pertanyaan posisi badan saat mendarat lompat jauh: harus condong ke depan agar tidak jatuh ke belakang dan mengurangi jarak lompatan.',
    'Hitung cepat DNM terlebih dahulu (220 - umur siswa) sebelum mengalikan persentase intensitas latihan.',
  ],
  officialSources: [
    {
      title: 'Buku Panduan Guru PJOK untuk SMA/SMK Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Muhajir, dkk.)',
      description: 'Buku panduan resmi Kurikulum Merdeka materi permainan invasi, net, atletik, kebugaran jasmani, dan kesehatan.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Portal Gerakan Masyarakat Hidup Sehat (GERMAS) & Isi Piringku',
      publisher: 'Kementerian Kesehatan Republik Indonesia',
      description: 'Panduan resmi aktivitas fisik remaja, perhitungan DNM/VO2Max, gizi seimbang, dan pencegahan penyakit menular.',
      url: 'https://ayosehat.kemkes.go.id',
    },
    {
      title: 'Ruang GTK — Modul Ajar PJOK Fase F',
      publisher: 'Kemendikdasmen RI',
      description: 'Referensi modul pembelajaran guru PJOK SMA di Jawa Timur/Sidoarjo beserta rubrik praktik dan soal evaluasi teori.',
      url: 'https://guru.kemendikdasmen.go.id',
    },
    {
      title: 'Skola Kompas — Materi Kebugaran & Olahraga SMA Kelas XI',
      publisher: 'Kompas.com Skola',
      description: 'Artikel terpercaya mengenai taktik permainan bola besar/kecil, atletik estafet, lompat jauh, senam lantai, dan pertolongan pertama cedera.',
      url: 'https://www.kompas.com/skola',
    },
  ],
  questions: [
    {
      id: 'pjok-q1',
      chapterId: 'pjok-bab-1',
      chapterTitle: 'Keterampilan Gerak Permainan Invasi, Net, dan Lapangan',
      prompt: 'Dalam permainan bola basket, teknik mengoper bola dengan cara memantulkannya ke lantai sebelum diterima rekan satu tim agar terhindar dari jangkauan tangan pemain bertahan lawan yang tinggi adalah ....',
      options: ['Bounce pass', 'Chest pass', 'Overhead pass', 'Hook shoot'],
      correctIndex: 0,
      explanation: 'Bounce pass (operan pantul) mengarahkan bola ke lantai sekitar dua pertiga jarak menuju penerima agar melewati celah bawah pertahanan lawan.',
    },
    {
      id: 'pjok-q2',
      chapterId: 'pjok-bab-1',
      chapterTitle: 'Keterampilan Gerak Permainan Invasi, Net, dan Lapangan',
      prompt: 'Teknik gerakan memutar badan dengan bertumpu pada satu kaki sebagai poros (tanpa mengangkat kaki poros tersebut) sambil memegang bola basket untuk melindungi bola dari lawan disebut ....',
      options: ['Dribbling', 'Pivot', 'Rebound', 'Blocking'],
      correctIndex: 1,
      explanation: 'Pivot adalah gerakan berputar ke segala arah dengan salah satu kaki tetap menapak sebagai poros agar terhindar dari pelanggaran traveling.',
    },
    {
      id: 'pjok-q3',
      chapterId: 'pjok-bab-1',
      chapterTitle: 'Keterampilan Gerak Permainan Invasi, Net, dan Lapangan',
      prompt: 'Dalam pertandingan bola voli menggunakan sistem rally point, apabila bola hasil smash seorang pemain menyentuh net lalu jatuh masuk ke bidang lapangan lawan tanpa sempat disentuh pemain lawan, maka keputusan wasit adalah ....',
      options: [
        'Servis diulang kembali oleh tim yang sama',
        'Poin diberikan untuk tim bertahan lawan',
        'Poin sah diberikan kepada tim penyerang',
        'Pertandingan dihentikan sementara untuk undian',
      ],
      correctIndex: 2,
      explanation: 'Dalam aturan bola voli modern, bola yang menyentuh net saat rally maupun servis dan tetap menyeberang masuk ke area lawan adalah sah.',
    },
    {
      id: 'pjok-q4',
      chapterId: 'pjok-bab-1',
      chapterTitle: 'Keterampilan Gerak Permainan Invasi, Net, dan Lapangan',
      prompt: 'Perhatikan tabel analisis teknik permainan net (bulu tangkis dan bola voli) berikut ini.',
      questionTable: {
        title: 'Pemetaan Teknik Dasar Permainan Net',
        headers: ['Cabang', 'Nama Teknik', 'Fungsi dalam Permainan'],
        rows: [
          ['Bulu Tangkis', 'Pukulan Lob', 'Mengarahkan shuttlecock tinggi jauh ke garis belakang lawan'],
          ['Bulu Tangkis', 'Dropshot', 'Menjatuhkan shuttlecock tipis di depan net area lawan'],
          ['Bola Voli', 'Passing Bawah', 'Menerima bola servis atau smash rendah secara stabil'],
          ['Bola Voli', 'Block', 'Membendung serangan smash lawan tepat di atas net'],
        ],
      },
      options: [
        'Pukulan lob bertujuan menjatuhkan kok tepat di depan net',
        'Dropshot digunakan untuk menahan bola servis bawah bola voli',
        'Block pada bola voli dilakukan di garis belakang lapangan',
        'Seluruh teknik dan fungsi pada tabel sudah sesuai aturan',
      ],
      correctIndex: 3,
      explanation: 'Keempat baris pada tabel menjelaskan secara tepat fungsi teknik Lob, Dropshot, Passing Bawah, dan Block dalam permainan net.',
    },
    {
      id: 'pjok-q5',
      chapterId: 'pjok-bab-1',
      chapterTitle: 'Keterampilan Gerak Permainan Invasi, Net, dan Lapangan',
      prompt: 'Bagian kaki yang paling ideal digunakan untuk melakukan umpan pendek akurat (short passing) menyusur tanah dalam permainan sepak bola adalah ....',
      options: [
        'Kaki bagian dalam',
        'Ujung jari kaki depan',
        'Tumit kaki belakang',
        'Bagian betis bawah',
      ],
      correctIndex: 0,
      explanation: 'Permukaan kaki bagian dalam memiliki bidang sentuh paling luas dan stabil untuk mengarahkan umpan pendek dengan akurat.',
    },
    {
      id: 'pjok-q6',
      chapterId: 'pjok-bab-1',
      chapterTitle: 'Keterampilan Gerak Permainan Invasi, Net, dan Lapangan',
      prompt: 'Seorang penyerang sepak bola dinyatakan berada dalam posisi offside apabila pada saat rekan setimnya mengoper bola ke depan, ia berada di daerah lawan dan posisinya ....',
      options: [
        'Di belakang garis gawang sendiri saat lemparan ke dalam',
        'Lebih dekat ke gawang lawan dari bola dan bek kedua terakhir',
        'Sejajar dengan kiper timnya di tengah lingkaran lapangan',
        'Menerima bola langsung dari tendangan sudut atau lemparan luar',
      ],
      correctIndex: 1,
      explanation: 'Offside terjadi jika penyerang berada di area lawan, lebih dekat ke garis gawang lawan daripada bola dan pemain lawan kedua terakhir (biasanya 1 bek + kiper) saat bola disentuh rekan (kecuali lemparan ke dalam, tendangan sudut, dan tendangan gawang).',
    },
    {
      id: 'pjok-q7',
      chapterId: 'pjok-bab-1',
      chapterTitle: 'Keterampilan Gerak Permainan Invasi, Net, dan Lapangan',
      prompt: 'Tujuan utama seorang pemain bertahan dalam bola basket melakukan box-out tepat setelah lawan melepaskan tembakan ke arah ring adalah ....',
      options: [
        'Mempercepat jalannya bola keluar dari garis samping lapangan',
        'Meminta pergantian pemain cadangan kepada wasit meja',
        'Mengamankan posisi terbaik untuk merebut bola pantul (rebound)',
        'Mengganti strategi serangan balik tanpa melewati garis tengah',
      ],
      correctIndex: 2,
      explanation: 'Box-out menempatkan tubuh di antara pemain lawan dan ring agar tim bertahan leluasa menguasai bola pantul (defensive rebound).',
    },
    {
      id: 'pjok-q8',
      chapterId: 'pjok-bab-1',
      chapterTitle: 'Keterampilan Gerak Permainan Invasi, Net, dan Lapangan',
      prompt: 'Dalam bulu tangkis, gerak langkah kaki (footwork) yang lincah dari titik tengah lapangan menuju sudut-sudut lapangan lalu kembali ke titik tengah memiliki tujuan utama ....',
      options: [
        'Memperlambat laju pukulan agar wasit tidak melihat garis',
        'Menghabiskan tenaga di menit awal pertandingan berlangsung',
        'Menghindari penggunaan raket saat kok melambung tinggi',
        'Menjangkau setiap arah kok dengan keseimbangan tubuh terjaga',
      ],
      correctIndex: 3,
      explanation: 'Footwork yang efisien menjaga pemain selalu siap di posisi sentral (base) untuk menjangkau pukulan lawan dengan posisi tubuh seimbang.',
    },
    {
      id: 'pjok-q9',
      chapterId: 'pjok-bab-1',
      chapterTitle: 'Keterampilan Gerak Permainan Invasi, Net, dan Lapangan',
      prompt: 'Pada permainan bola voli, tugas utama pemain yang menempati posisi sebagai tosser (setter) dalam suatu skema penyerangan tim adalah ....',
      options: [
        'Mengatur arah dan ketinggian umpan kedua bagi smasher',
        'Menjaga garis paling belakang tanpa boleh menyentuh bola',
        'Melakukan blok tunggal di seluruh posisi sepanjang laga',
        'Menggantikan peran wasit garis dalam mengawasi bola masuk',
      ],
      correctIndex: 0,
      explanation: 'Setter/tosser bertindak sebagai pengatur serangan yang mengumpan bola (umumnya memakai passing atas) secara akurat kepada spiker/smasher.',
    },
    {
      id: 'pjok-q10',
      chapterId: 'pjok-bab-1',
      chapterTitle: 'Keterampilan Gerak Permainan Invasi, Net, dan Lapangan',
      prompt: 'Sikap sportivitas (fair play) paling tepat ketika seorang pemain basket tidak sengaja menyentuh tangan lawan saat melakukan blok hingga wasit meniup peluit pelanggaran adalah ....',
      options: [
        'Memprotes keras wasit dan memukul papan skor pertandingan',
        'Mengakui pelanggaran dengan mengangkat tangan secara tenang',
        'Meninggalkan lapangan pertandingan sebelum kuarter berakhir',
        'Menyalahkan rekan setim di depan penonton sepanjang laga',
      ],
      correctIndex: 1,
      explanation: 'Mengangkat tangan menerima keputusan wasit secara dewasa merupakan wujud sportivitas dan penghormatan terhadap aturan permainan.',
    },
    {
      id: 'pjok-q11',
      chapterId: 'pjok-bab-2',
      chapterTitle: 'Atletik: Lari Jarak Menengah, Estafet 4×100 m & Lompat Jauh',
      prompt: 'Dalam nomor lari estafet (sambung) 4×100 meter, jenis start yang digunakan oleh pelari pertama berbeda dengan pelari kedua, ketiga, dan keempat. Kombinasi yang benar adalah ....',
      options: [
        'Pelari 1 start berdiri; pelari 2–4 start jongkok',
        'Seluruh pelari 1–4 wajib memakai start melayang',
        'Pelari 1 start jongkok; pelari 2–4 start melayang',
        'Pelari 1–3 start berdiri; pelari 4 start jongkok',
      ],
      correctIndex: 2,
      explanation: 'Pelari pertama memulai lomba dari keadaan diam di garis start memakai start jongkok (dengan balok start), sedangkan pelari ke-2, 3, dan 4 sudah mulai berlari menyambut tongkat (start melayang).',
    },
    {
      id: 'pjok-q12',
      chapterId: 'pjok-bab-2',
      chapterTitle: 'Atletik: Lari Jarak Menengah, Estafet 4×100 m & Lompat Jauh',
      prompt: 'Mengapa pada nomor lari estafet cepat 4×100 meter, pelari penerima tongkat dianjurkan menggunakan teknik penerimaan non-visual (tanpa menoleh ke belakang)?',
      options: [
        'Karena lintasan lurus dilarang dilewati pelari ketiga',
        'Karena panjang tongkat estafet lebih dari satu meter',
        'Karena wasit akan mendiskualifikasi pelari yang berkedip',
        'Untuk mempertahankan kecepatan lari maksimum di zona tukar',
      ],
      correctIndex: 3,
      explanation: 'Menoleh ke belakang saat lari sprint memutus fokus, mengganggu ayunan lengan, dan menurunkan kecepatan sesaat di zona pergantian tongkat.',
    },
    {
      id: 'pjok-q13',
      chapterId: 'pjok-bab-2',
      chapterTitle: 'Atletik: Lari Jarak Menengah, Estafet 4×100 m & Lompat Jauh',
      prompt: 'Perhatikan urutan fase teknik lompat jauh dari awal hingga selesai berikut: (1) Mendarat di bak pasir; (2) Melakukan awalan lari cepat; (3) Melayang di udara; (4) Menolak dengan satu kaki kuat di papan tumpu. Urutan yang benar adalah ....',
      options: [
        '(2) - (4) - (3) - (1)',
        '(2) - (3) - (4) - (1)',
        '(4) - (2) - (3) - (1)',
        '(1) - (3) - (4) - (2)',
      ],
      correctIndex: 0,
      explanation: 'Empat fase berurutan lompat jauh adalah Awalan (2) -> Tolakan satu kaki (4) -> Sikap melayang di udara (3) -> Pendaratan dua kaki (1).',
    },
    {
      id: 'pjok-q14',
      chapterId: 'pjok-bab-2',
      chapterTitle: 'Atletik: Lari Jarak Menengah, Estafet 4×100 m & Lompat Jauh',
      prompt: 'Seorang peserta lomba lompat jauh berhasil mendarat jauh di bak pasir, tetapi pada saat melangkah menolak ia menginjak tepat di atas garis plastisin di depan papan tumpu hingga meninggalkan bekas lekukan sepatu. Keputusan juri lomba adalah ....',
      options: [
        'Jarak lompatan tetap dihitung dikurangi sepuluh sentimeter',
        'Lompatan dinyatakan tidak sah atau diskualifikasi (foul)',
        'Pelompat langsung diberi medali emas karena jarak terjauh',
        'Juri memindahkan papan tumpu ke belakang sebelum mengukur',
      ],
      correctIndex: 1,
      explanation: 'Ujung kaki yang melewati batas depan papan tumpu (menginjak papan plastisin penanda foul) menyebabkan percobaan lompatan tersebut dinyatakan tidak sah.',
    },
    {
      id: 'pjok-q15',
      chapterId: 'pjok-bab-2',
      chapterTitle: 'Atletik: Lari Jarak Menengah, Estafet 4×100 m & Lompat Jauh',
      prompt: 'Posisi badan yang tepat saat kedua kaki menyentuh pasir pada tahap akhir pendaratan lompat jauh agar jarak hasil lompatan maksimal dan tubuh tidak jatuh ke belakang adalah ....',
      options: [
        'Kedua kaki direnggangkan lebar dan badan direbahkan ke belakang',
        'Mendarat memakai satu kaki saja sambil menoleh ke arah juri',
        'Kedua tumit mendarat sejajar diikuti lutut mengeper condong ke depan',
        'Menjatuhkan kedua tangan lurus ke belakang tumit saat mendarat',
      ],
      correctIndex: 2,
      explanation: 'Jika badan jatuh ke belakang, bekas tangan atau pinggul menjadi titik ukur terdekat sehingga memangkas jarak lompatan. Pendaratan benar adalah kedua lutut mengeper dan badan didorong ke depan.',
    },
    {
      id: 'pjok-q16',
      chapterId: 'pjok-bab-2',
      chapterTitle: 'Atletik: Lari Jarak Menengah, Estafet 4×100 m & Lompat Jauh',
      prompt: 'Jenis start yang lazim digunakan pada nomor lari jarak menengah (800 meter dan 1.500 meter) ketika pelari bersiap di belakang garis lengkung start adalah ....',
      options: [
        'Start jongkok pendek (bunch start)',
        'Start melayang berkelompok',
        'Start duduk menghadap belakang',
        'Start berdiri (standing start)',
      ],
      correctIndex: 3,
      explanation: 'Lari jarak menengah dan jauh menggunakan start berdiri karena pelari mengutamakan efisiensi energi dan ritme napas sepanjang lintasan, bukan ledakan awal seperti sprint 100 m.',
    },
    {
      id: 'pjok-q17',
      chapterId: 'pjok-bab-2',
      chapterTitle: 'Atletik: Lari Jarak Menengah, Estafet 4×100 m & Lompat Jauh',
      prompt: 'Dalam lomba estafet, apabila tongkat terjatuh ke lintasan saat sedang dioperkan di dalam zona pergantian tongkat, aturan resmi menetapkan bahwa ....',
      options: [
        'Pelari yang menjatuhkan harus memungutnya tanpa mengganggu jalur lain',
        'Pelatih dari luar lapangan boleh berlari masuk memungutkan tongkat',
        'Pelari berikutnya wajib lari menyelesaikan putaran tanpa membawa tongkat',
        'Tim otomatis mendapat tambahan pengurangan waktu lima detik',
      ],
      correctIndex: 0,
      explanation: 'Menurut aturan World Athletics, jika tongkat jatuh saat pergantian, atlet yang menjatuhkan (pemberi/penerima tergantung momennya) wajib mengambilnya kembali tanpa keluar lintasan mengganggu tim lain.',
    },
    {
      id: 'pjok-q18',
      chapterId: 'pjok-bab-2',
      chapterTitle: 'Atletik: Lari Jarak Menengah, Estafet 4×100 m & Lompat Jauh',
      prompt: 'Perbedaan antara gaya menggantung (hang style) dan gaya berjalan di udara (walking in the air) pada fase melayang lompat jauh terletak pada ....',
      options: [
        'Jumlah kaki yang dipakai saat menginjak papan tumpu awal',
        'Gerakan tangan dan kaki selama tubuh melayang di atas udara',
        'Jenis lintasan lari yang digunakan sebelum memasuki bak pasir',
        'Aturan penentuan titik nol pengukuran oleh panitia lomba',
      ],
      correctIndex: 1,
      explanation: 'Semua gaya lompat jauh memiliki teknik awalan, tolakan satu kaki, dan pendaratan serupa; perbedaannya hanya pada posisi gerak lengan dan tungkai selama fase melayang di udara untuk menjaga keseimbangan.',
    },
    {
      id: 'pjok-q19',
      chapterId: 'pjok-bab-2',
      chapterTitle: 'Atletik: Lari Jarak Menengah, Estafet 4×100 m & Lompat Jauh',
      prompt: 'Strategi pengaturan kecepatan lari (pacing) yang baik pada nomor lari 1.500 meter agar pelari mampu melakukan sprint akhir (finishing kick) pada 200 meter terakhir adalah ....',
      options: [
        'Berlari sekuat tenaga maksimal sejak 50 meter pertama seperti 100 m',
        'Berjalan santai pada dua putaran pertama lalu berhenti di tikungan',
        'Menjaga ritme langkah stabil dan pernapasan teratur di putaran awal',
        'Menahan napas selama satu putaran penuh di lintasan luar',
      ],
      correctIndex: 2,
      explanation: 'Pacing yang konstan pada 2–3 putaran awal mencegah akumulasi asam laktat dini sehingga cadangan energi masih cukup untuk akselerasi menjelang finis.',
    },
    {
      id: 'pjok-q20',
      chapterId: 'pjok-bab-2',
      chapterTitle: 'Atletik: Lari Jarak Menengah, Estafet 4×100 m & Lompat Jauh',
      prompt: 'Pada saat melakukan teknik pemberian tongkat estafet dari bawah ke atas (upsweep), posisi telapak tangan pelari penerima yang tepat di belakang tubuhnya adalah ....',
      options: [
        'Tertutup rapat menggenggam jari di samping pinggul',
        'Menghadap ke atas sejajar bahu seperti menadah hujan',
        'Menyilang di depan dada sambil menoleh ke kanan',
        'Menghadap ke bawah dengan ibu jari dan jari membentuk huruf V',
      ],
      correctIndex: 3,
      explanation: 'Pada teknik upsweep (pemberi mengayun tongkat dari bawah ke atas), telapak tangan penerima terbuka menghadap ke bawah dengan ibu jari mengarah ke dalam membentuk huruf V terbalik.',
    },
    {
      id: 'pjok-q21',
      chapterId: 'pjok-bab-3',
      chapterTitle: 'Kebugaran Jasmani (VO2Max) & Pola Hidup Sehat Remaja',
      prompt: 'Pengertian kapasitas aerobik maksimum atau VO2Max dalam ilmu kebugaran jasmani adalah ....',
      options: [
        'Volume oksigen maksimum yang mampu digunakan tubuh per menit saat latihan',
        'Jumlah maksimum kalori lemak yang disimpan di dalam jaringan otot',
        'Tekanan darah sistolik tertinggi saat seseorang sedang tidur pulas',
        'Kecepatan maksimal lari jarak pendek 60 meter di lintasan lurus',
      ],
      correctIndex: 0,
      explanation: 'VO2Max (ml/kgBB/menit) merupakan indikator utama daya tahan jantung-paru (kardiorespirasi) yang mengukur seberapa efisien tubuh menyerap dan memakai oksigen saat beraktivitas berat.',
    },
    {
      id: 'pjok-q22',
      chapterId: 'pjok-bab-3',
      chapterTitle: 'Kebugaran Jasmani (VO2Max) & Pola Hidup Sehat Remaja',
      prompt: 'Perhatikan tabel hasil pengukuran tes kebugaran jasmani di SMA Kelas XI berikut untuk menentukan kesimpulan komponen kebugarannya.',
      questionTable: {
        title: 'Data Instrumen Tes Kebugaran Jasmani Siswa',
        headers: ['Nama Tes', 'Alat / Lintasan', 'Komponen yang Diukur'],
        rows: [
          ['Bleep Test (MSFT)', 'Audio irama & lintasan 20 meter', 'Daya tahan kardiorespirasi (VO2Max)'],
          ['Shuttle Run', 'Dua kerucut berjarak 5–10 meter', 'Kelincahan (Agility)'],
          ['Sit and Reach', 'Kotak pengukur kelenturan', 'Kelenturan (Flexibility) punggung & hamstring'],
          ['Vertical Jump', 'Papan skala dinding', 'Daya ledak (Power) otot tungkai'],
        ],
      },
      options: [
        'Shuttle Run dipakai untuk mengukur kapasitas paru-paru VO2Max',
        'Bleep Test mengukur daya tahan kardiorespirasi dan VO2Max',
        'Sit and Reach mengukur kekuatan maksimal otot lengan atas',
        'Vertical Jump dipakai untuk menguji kelenturan tulang belakang',
      ],
      correctIndex: 1,
      explanation: 'Bleep Test (Multistage Fitness Test) berlari bolak-balik 20 m mengikuti tempo bip yang makin cepat merupakan instrumen standar memperkirakan VO2Max.',
    },
    {
      id: 'pjok-q23',
      chapterId: 'pjok-bab-3',
      chapterTitle: 'Kebugaran Jasmani (VO2Max) & Pola Hidup Sehat Remaja',
      prompt: 'Seorang siswa kelas XI berusia 16 tahun ingin berlatih lari santai pada zona aerobik dengan intensitas 75% dari Denyut Nadi Maksimal (DNM = 220 - Usia). Target denyut nadi latihan siswa tersebut adalah sekitar ....',
      options: [
        '112 denyut per menit',
        '185 denyut per menit',
        '153 denyut per menit',
        '204 denyut per menit',
      ],
      correctIndex: 2,
      explanation: 'DNM = 220 - 16 = 204 denyut/menit. Target 75% × 204 = 153 denyut per menit.',
    },
    {
      id: 'pjok-q24',
      chapterId: 'pjok-bab-3',
      chapterTitle: 'Kebugaran Jasmani (VO2Max) & Pola Hidup Sehat Remaja',
      prompt: 'Prinsip FITT dalam merancang program latihan kebugaran jasmani merupakan singkatan dari ....',
      options: [
        'Force, Interval, Tempo, Target',
        'Flexion, Impact, Tension, Training',
        'Fitness, Injury, Testing, Timing',
        'Frequency, Intensity, Time, Type',
      ],
      correctIndex: 3,
      explanation: 'FITT memandu penyusunan program latihan efektif melalui pengaturan Frekuensi (berapa kali/minggu), Intensitas (berat ringannya), Time (durasi), dan Type (jenis latihan).',
    },
    {
      id: 'pjok-q25',
      chapterId: 'pjok-bab-3',
      chapterTitle: 'Kebugaran Jasmani (VO2Max) & Pola Hidup Sehat Remaja',
      prompt: 'Saat melakukan pendaratan setelah duel bola voli, pergelangan kaki Adi terkilir hingga mulai nyeri dan membengkak. Pertolongan pertama paling tepat sesuai prosedur PRICE adalah ....',
      options: [
        'Istirahatkan, kompres es terbungkus kain, balut elastis, dan tinggikan kaki',
        'Pijat keras area bengkak dan rendam dalam air panas mendidih',
        'Paksakan berlari mengelilingi lapangan agar sendi kembali lemas',
        'Tarik paksa ujung jari kaki hingga berbunyi lalu lanjutkan bertanding',
      ],
      correctIndex: 0,
      explanation: 'Cedera akut ditangani dengan Protection, Rest, Ice (untuk menekan pembengkakan dan perdarahan kapiler), Compression, dan Elevation—bukan dipijat keras atau diberi panas.',
    },
    {
      id: 'pjok-q26',
      chapterId: 'pjok-bab-3',
      chapterTitle: 'Kebugaran Jasmani (VO2Max) & Pola Hidup Sehat Remaja',
      prompt: 'Perhatikan tabel panduan porsi gizi seimbang "Isi Piringku" Kemenkes RI berikut ini.',
      questionTable: {
        title: 'Komposisi Sekali Makan Menurut Pedoman Isi Piringku',
        headers: ['Kelompok Pangan', 'Porsi dari Setengah Piring', 'Fungsi Utama bagi Remaja'],
        rows: [
          ['Makanan Pokok (Karbohidrat)', '2/3 dari setengah piring', 'Sumber energi aktivitas fisik dan otak'],
          ['Lauk-Pauk (Protein)', '1/3 dari setengah piring', 'Membangun otot, sel tubuh, dan hormon'],
          ['Sayuran', '2/3 dari setengah piring lainnya', 'Sumber serat, vitamin, dan mineral'],
          ['Buah-buahan', '1/3 dari setengah piring lainnya', 'Antioksidan, vitamin, dan pemulihan sel'],
        ],
      },
      options: [
        'Porsi makanan pokok lebih kecil daripada porsi buah segar',
        'Setengah piring diisi sayur dan buah; setengahnya makanan pokok dan lauk',
        'Lauk pauk berprotein wajib mengisi sembilan puluh persen piring',
        'Sayuran hanya dianjurkan dikonsumsi seminggu sekali setelah olahraga',
      ],
      correctIndex: 1,
      explanation: 'Pedoman Isi Piringku membagi piring menjadi separuh untuk sayur (2/3) + buah (1/3) dan separuh lagi untuk makanan pokok (2/3) + lauk pauk (1/3), ditambah minum air cukup dan aktivitas fisik.',
    },
    {
      id: 'pjok-q27',
      chapterId: 'pjok-bab-3',
      chapterTitle: 'Kebugaran Jasmani (VO2Max) & Pola Hidup Sehat Remaja',
      prompt: 'Mengapa fase pendinginan (cooling down) berupa jalan santai dan peregangan statis selama 5–10 menit penting dilakukan seusai olahraga berat?',
      options: [
        'Untuk menaikkan suhu otot setinggi mungkin menjelang istirahat',
        'Untuk menghentikan sirkulasi darah ke jantung secara mendadak',
        'Untuk menurunkan denyut nadi bertahap dan mencegah penumpukan laktat',
        'Untuk menguji batas kekuatan maksimum sendi lutut sebelum pulang',
      ],
      correctIndex: 2,
      explanation: 'Cooling down membantu mengembalikan detak jantung serta tekanan darah secara bertahap ke kondisi normal dan mengurangi kekakuan otot akibat penumpukan asam laktat.',
    },
    {
      id: 'pjok-q28',
      chapterId: 'pjok-bab-3',
      chapterTitle: 'Kebugaran Jasmani (VO2Max) & Pola Hidup Sehat Remaja',
      prompt: 'Salah satu risiko serius kesehatan dari perilaku seks bebas di luar nikah bagi remaja yang perlu dicegah melalui pendidikan kesehatan reproduksi dan pergaulan sehat adalah penularan ....',
      options: [
        'Rabun jauh akibat kurang vitamin A',
        'Asam urat akibat konsumsi bayam berlebih',
        'Flu musiman karena perubahan cuaca',
        'Infeksi Menular Seksual (IMS) dan HIV/AIDS',
      ],
      correctIndex: 3,
      explanation: 'Perilaku seks berisiko dan penggunaan jarum suntik narkoba merupakan jalur utama penularan Infeksi Menular Seksual (IMS) dan HIV/AIDS.',
    },
    {
      id: 'pjok-q29',
      chapterId: 'pjok-bab-3',
      chapterTitle: 'Kebugaran Jasmani (VO2Max) & Pola Hidup Sehat Remaja',
      prompt: 'Cara pencegahan primer yang paling efektif dan bertanggung jawab bagi pelajar SMA untuk melindungi diri dari bahaya HIV/AIDS dan penyalahgunaan NAPZA adalah ....',
      options: [
        'Menjauhi pergaulan bebas, tidak memakai narkoba, dan aktif berkarya',
        'Menghindari berjabat tangan atau belajar di kelas dengan teman sebaya',
        'Berhenti berolahraga di lapangan terbuka bersama tim sekolah',
        'Mengonsumsi suplemen penambah massa otot tanpa resep dokter',
      ],
      correctIndex: 0,
      explanation: 'HIV tidak menular lewat jabat tangan, alat makan, atau belajar bersama; pencegahannya dengan menjauhi seks bebas dan jarum suntik NAPZA serta menyalurkan energi ke kegiatan positif.',
    },
    {
      id: 'pjok-q30',
      chapterId: 'pjok-bab-3',
      chapterTitle: 'Kebugaran Jasmani (VO2Max) & Pola Hidup Sehat Remaja',
      prompt: 'Bentuk latihan kekuatan otot inti tubuh (core stability) yang paling mudah dilakukan tanpa peralatan gym untuk menunjang postur dan performa olahraga adalah ....',
      options: [
        'Berdiri diam sambil melihat ponsel selama dua jam',
        'Plank, sit-up terkontrol, dan back extension secara rutin',
        'Mengangkat beban melebihi batas kemampuan tanpa pemanasan',
        'Melakukan sprint penuh tepat setelah makan berat',
      ],
      correctIndex: 1,
      explanation: 'Plank, sit-up terkontrol, dan back extension melatih otot perut, punggung bawah, dan panggul (core) yang menopang postur tubuh serta keseimbangan gerak.',
    },
  ],
};
