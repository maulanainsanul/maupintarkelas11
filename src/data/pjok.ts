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
  bookRef: 'Anggara Aditya Kurniawan & Damar Pamungkas — PJOK untuk SMA/MA/SMK Kelas XI (Kemendikdasmen · TA 2026–2027)',
  description:
    'Mempelajari Pengoptimalan Keterampilan Gerak, Konsep Biomekanika & Strategi Taktis Permainan Invasi/Net/Lapangan & Pencak Silat, Atletik (Estafet 4×100 m, Jarak Menengah, Lompat Jauh) & Senam Lantai, Fair Play, serta Kebugaran Jasmani (FITT, DNM, VO2Max), Cedera PRICE, Gizi Seimbang & Pencegahan NAPZA.',
  chapters: [
    {
      id: 'pjok-bab-1',
      number: 1,
      title: 'Keterampilan Gerak Permainan Invasi, Net, dan Lapangan',
      illustrationId: 'pjok-permainan-bola',
      summary:
        'Pengoptimalan keterampilan gerak, biomekanika, taktik, dan fair play permainan invasi (basket, sepak bola), permainan net (voli, bulu tangkis, tenis meja), lapangan (sofbol), serta pencak silat.',
      readingPassage: {
        title: 'Strategi Penyerangan dan Pertahanan Permainan Invasi serta Net',
        source: 'Adaptasi Buku PJOK SMA/MA/SMK Kelas XI (Anggara Aditya Kurniawan & Damar Pamungkas, Kemendikdasmen TA 2026–2027)',
        excerpt:
          'Pada fase F (Kelas XI), siswa tidak hanya mempraktikkan gerak dasar, melainkan merancang strategi permainan. Dalam bola basket, variasi chest pass dan bounce pass membantu menembus penjagaan zone defense. Dalam permainan net seperti bulu tangkis dan bola voli, pengaturan posisi siap (stance), kerja kaki (footwork), serta kombinasi lob jauh dan dropshot tipis dekat net memaksa lawan keluar dari posisi tengah.',
      },
      visualTables: [
        {
          title: 'Matriks Permainan Invasi & Net: Basket, Sepak Bola, Voli & Bulu Tangkis',
          headers: ['Cabang & Kategori', 'Teknik Dasar & Taktik Inti', 'Kunci Peraturan / Ulangan'],
          rows: [
            [
              'Bola Basket\n(Permainan Invasi)',
              'Teknik & Taktik:\n1. Chest pass (operan dada), Bounce pass (pantul lewati bek tinggi)\n2. Pivot: berputar bertumpu 1 kaki poros menjaga bola\n3. Lay-up: 2 langkah lalu tolak 1 kaki ke ring\n4. Pertahanan: Man-to-man vs Zone Defense',
              'Kunci:\nBounce pass efektif melewati penjaga berpostur tinggi.',
            ],
            [
              'Sepak Bola\n(Permainan Invasi)',
              'Teknik & Taktik:\n1. Passing akurat kaki bagian dalam & kontrol bola\n2. Dribbling & pressing ketat wilayah tengah\n3. Formasi menyerang/bertahan: 4-4-2 atau 4-3-3',
              'Aturan Offside:\nPenyerang di depan bek ke-2 terakhir saat bola diumpan rekan.',
            ],
            [
              'Bola Voli &\nBulu Tangkis (Net)',
              'Teknik Spesifik:\n1. Voli: Passing bawah (terima servis), Passing atas (tosser), Smash, Block\n2. Bulu Tangkis: Lob (belakang), Dropshot (tipis depan net), Smash tajam',
              'Kunci:\nVoli memakai rally point 25 poin; Dropshot menipu lawan garis belakang.',
            ],
          ],
        },
        {
          title: 'Permainan Lapangan (Sofbol), Tenis Meja, Pencak Silat & Fair Play',
          headers: ['Cabang / Konsep', 'Teknik Pegangan / Gerak Kunci', 'Tujuan Taktis / Kunci Ulangan'],
          rows: [
            [
              'Sofbol (Lapangan) &\nTenis Meja (Net Kecil)',
              'Teknik Kunci:\n1. Sofbol: Pitching (lempar), Catching (glove), Batting (pukul), Lari 4 base & Sliding\n2. Tenis Meja: Shakehand Grip (seperti bersalaman) & Penhold Grip (seperti pena)',
              'Kunci:\nShakehand Grip paling fleksibel untuk pukulan forehand & backhand.',
            ],
            [
              'Pencak Silat\n(Bela Diri Tradisi)',
              'Gerak Dasar:\n1. Kuda-kuda (depan, tengah, samping) sebagai pondasi keseimbangan\n2. Pola langkah terarah, pukulan & tendangan\n3. Tangkisan (membendung dengan kontak) vs Elakan (menghindar tanpa kontak)',
              'Pembeda:\nElakan = menghindar tanpa sentuhan; Tangkisan = kontak menahan serangan.',
            ],
            [
              'Biomekanika Gerak &\nFair Play (CP Fase F)',
              'Prinsip:\n1. Biomekanika: tumpuan kaki, sudut tolakan & pusat gravitasi stabilkan gerak\n2. Fair Play: taat aturan wasit, hormati lawan, dan kepemimpinan tim',
              'Kunci:\nFair play menjaga sportivitas dan keamanan seluruh pemain.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Bola Basket: Passing, Pivot, Lay-up & Defense',
          detail:
            'Teknik & Strategi:\n1. Operan: Chest pass (dada) & Bounce pass (pantul lantai lewati bek tinggi)\n2. Pivot: berputar dengan satu kaki poros tetap menapak\n3. Lay-up: tembakan melayang 2 langkah bertolak 1 kaki\n4. Pertahanan: Man-to-man (jaga individu) vs Zone Defense (jaga area)',
        },
        {
          heading: 'Sepak Bola: Passing, Formasi & Offside',
          detail:
            'Taktik Tim:\n1. Passing akurat memakai kaki bagian dalam\n2. Formasi populer: 4-4-2 dan 4-3-3\n3. Pelanggaran Offside: penyerang berada di belakang bek kedua terakhir saat bola diumpan rekan',
        },
        {
          heading: 'Bola Voli & Bulu Tangkis (Permainan Net)',
          detail:
            'Teknik Net:\n1. Voli (sistem rally point 25 poin): Passing bawah, Passing atas, Smash, dan Block\n2. Bulu Tangkis: Lob tinggi ke belakang, Smash tajam, dan Dropshot tipis dekat net',
        },
        {
          heading: 'Permainan Lapangan (Sofbol) & Tenis Meja',
          detail:
            'Keterampilan Bola Kecil:\n1. Sofbol: Pitching, Catching, Batting, Sliding, dan lari menyentuh 4 base\n2. Tenis Meja: Shakehand Grip (pegangan jabat tangan) dan Penhold Grip (pegangan pena)',
        },
        {
          heading: 'Pencak Silat, Biomekanika & Kepemimpinan Fair Play',
          detail:
            'Prinsip Gerak & Etika:\n1. Pencak silat: Kuda-kuda kokoh, tangkisan (kontak), dan elakan (tanpa kontak)\n2. Biomekanika & Fair Play: efisiensi sudut/pusat gravitasi serta sportivitas tim',
        },
      ],
      companionNotes: [
        'Konteks Sidoarjo: Pembinaan POPDA di GOR Delta Sidoarjo menekankan penguasaan teknik spesifik dan sportivitas (fair play) di setiap cabang.',
        'Tips Cepat: Penjaga basket tinggi -> Bounce pass; Lawan bulu tangkis jauh di belakang -> Dropshot; Kaki tumpu tidak bergeser -> Pivot.',
      ],
      examples: [
        {
          title: 'Memilih Operan Bola Basket',
          caseText: 'Point guard dihadang bek berpostur tinggi yang mengangkat tangan di depan dada.',
          sasKey: 'Gunakan Bounce Pass (operan pantul lantai) agar lolos melewati bawah jangkauan tangan lawan.',
        },
        {
          title: 'Taktik Dropshot Bulu Tangkis',
          caseText: 'Pemain mengayun raket seperti akan smash keras tetapi hanya menyentuh pelan kok hingga jatuh di depan net.',
          sasKey: 'Pukulan mengecoh menjatuhkan shuttlecock tipis di depan net disebut Dropshot.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 1',
      goldenRuleText:
        'Invasi = Basket/Sepak Bola | Net = Voli/Bulu Tangkis/Tenis Meja | Lapangan = Sofbol | Shakehand = bersalaman | Elakan = tanpa kontak.',
    },
    {
      id: 'pjok-bab-2',
      number: 2,
      title: 'Atletik: Lari Jarak Menengah, Estafet 4×100 m & Lompat Jauh',
      illustrationId: 'pjok-atletik-lintasan',
      summary:
        'Atletik melatih kecepatan, pergantian tongkat estafet 4×100 m (non-visual), pacing lari jarak menengah, empat fase lompat jauh yang sah, serta gerak senam lantai.',
      readingPassage: {
        title: 'Mekanika Lari Estafet 4×100 m dan Keabsahan Pendaratan Lompat Jauh',
        source: 'Adaptasi Buku PJOK SMA/MA/SMK Kelas XI (Anggara Aditya Kurniawan & Damar Pamungkas, Kemendikdasmen)',
        excerpt:
          'Keberhasilan tim estafet 4×100 meter ditentukan oleh kehalusan pergantian tongkat secara non-visual di dalam zona pergantian (changeover zone) sehingga kecepatan puncak pelari penerima tetap terjaga. Sementara pada lompat jauh, jarak lompatan diukur tegak lurus dari tepi papan tumpu menuju bekas bagian tubuh pelompat yang paling dekat dengan papan tumpu—termasuk jika tangan atau badan terjatuh ke belakang saat mendarat.',
      },
      visualTables: [
        {
          title: 'Matriks Nomor Atletik Lintasan & Lapangan (Estafet, Jarak Menengah, Lompat Jauh)',
          headers: ['Nomor Atletik', 'Start, Fase & Teknik Inti', 'Aturan Sah / Kunci Ulangan'],
          rows: [
            [
              'Lari Estafet\n4×100 m',
              'Start & Operan:\n1. Pelari 1: Start Jongkok sambil pegang tongkat\n2. Pelari 2–4: Start Melayang di zona pergantian\n3. Operan Non-Visual (tanpa menoleh): teknik upsweep atau downsweep',
              'Diskualifikasi Jika:\nTongkat jatuh atau perpindahan terjadi di luar changeover zone.',
            ],
            [
              'Lari Jarak Menengah\n(800 m & 1.500 m)',
              'Start & Strategi:\n1. Memakai Start Berdiri (Standing Start)\n2. Atur ritme napas, panjang langkah hemat energi (pacing) & kick finis',
              'Aturan Lomba:\nDilarang memotong masuk lintasan dalam sebelum melewati breakline.',
            ],
            [
              'Lompat Jauh\n(4 Fase Gerak)',
              'Urutan Fase:\n1. Awalan lari akselerasi maksimal\n2. Tolakan kuat dengan 1 kaki di papan tumpu\n3. Melayang (Gaya Jongkok / Menggantung / Berjalan di Udara)\n4. Mendarat dengan 2 kaki badan condong ke depan',
              'Aturan Pengukuran:\nInjak plastisin atau berjalan mundur melewati bak = tidak sah.',
            ],
          ],
        },
        {
          title: 'Tabel Senam Lantai: Guling Depan/Belakang, Kayang, Meroda & Handstand',
          headers: ['Gerak Senam Lantai', 'Tumpuan & Posisi Tubuh Kunci', 'Kesalahan Umum yang Dihindari'],
          rows: [
            [
              'Guling Depan &\nGuling Belakang',
              'Teknik Aman:\n1. Guling Depan: bertumpu pada TENGKUK dengan dagu menempel dada\n2. Guling Belakang: tolak kedua telapak tangan cepat di samping telinga',
              'Kesalahan Fatal:\nBertumpu ubun-ubun/dahi berisiko mencederai tulang leher.',
            ],
            [
              'Kayang &\nHandstand',
              'Tumpuan & Posisi:\n1. Kayang: badan membusur lentur bertumpu telapak tangan dan kaki\n2. Handstand: berdiri lurus vertikal bertumpu kedua telapak tangan',
              'Kunci:\nLatih kekuatan otot lengan, bahu & perut sebelum handstand mandiri.',
            ],
            [
              'Meroda\n(Cartwheel)',
              'Gerak Menyamping:\nMemutar tubuh menyamping seperti roda dengan tumpuan kedua tangan dan kaki bergantian.',
              'Kesalahan Umum:\nLutut tertekuk saat melayang merusak garis lurus tubuh.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Estafet 4×100 m: Start & Zona Tukar',
          detail:
            'Pembagian Pelari:\n1. Pelari 1: memakai Start Jongkok\n2. Pelari 2–4: memakai Start Melayang di dalam zona pergantian (changeover zone) sepanjang 20–30 m',
        },
        {
          heading: 'Operan Visual vs Non-Visual',
          detail:
            'Perbedaan Teknik:\n1. Non-Visual (4×100 m): penerima TIDAK menoleh agar kecepatan sprint tetap maksimal (upsweep/downsweep)\n2. Visual (4×400 m): penerima boleh menoleh melihat tongkat karena lari lebih lambat',
        },
        {
          heading: 'Lari Jarak Menengah (800 m & 1.500 m)',
          detail:
            'Kunci Lomba:\nMemakai Start Berdiri (Standing Start) dengan manajemen napas, konsistensi tempo langkah (pacing), serta akselerasi sprint menjelang finis.',
        },
        {
          heading: 'Empat Fase Lompat Jauh & Aturan Pengukuran',
          detail:
            'Urutan & Aturan:\n1. Awalan cepat -> Tolakan 1 kaki -> Melayang (jongkok, menggantung/hang, berjalan di udara) -> Mendarat 2 kaki condong ke depan\n2. Jarak diukur dari papan tumpu ke bekas bagian tubuh terdekat; jangan injak plastisin atau berjalan mundur',
        },
        {
          heading: 'Senam Lantai: Guling, Kayang, Meroda & Handstand',
          detail:
            'Tumpuan Benar:\n1. Guling Depan bertumpu tengkuk (dagu ke dada)\n2. Guling Belakang didorong cepat kedua tangan\n3. Kayang membusur lentur\n4. Meroda berputar menyamping bertumpu tangan bergantian; Handstand bertumpu kedua tangan lurus',
        },
      ],
      companionNotes: [
        'Konteks Atletik Sidoarjo: Stadion Gelora Delta Sidoarjo rutin menggelar estafet 4×100 m dan lompat jauh tingkat pelajar Jatim.',
        'Jebakan Lompat Jauh: Bekas tangan jatuh ke belakang mengurangi jarak sah; berjalan mundur ke arah papan tumpu berujung diskualifikasi.',
      ],
      examples: [
        {
          title: 'Keabsahan Pendaratan Lompat Jauh',
          caseText: 'Pelompat mendarat di 5,80 m lalu tangannya menyentuh pasir di belakang tumit dan ia berjalan mundur.',
          sasKey: 'Jarak diukur dari bekas tangan (terdekat papan), dan berjalan mundur melewati bak mengakibatkan diskualifikasi.',
        },
        {
          title: 'Alasan Non-Visual pada 4×100 m',
          caseText: 'Mengapa pelari ke-2, 3, 4 dilarang menoleh ke belakang saat terima tongkat 4×100 m?',
          sasKey: 'Menoleh memperlambat laju sprint dan mengganggu keseimbangan di lintasan pendek.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 2',
      goldenRuleText:
        'Estafet 4×100 m = Pelari 1 Jongkok, 2–4 Melayang + Non-Visual | Lompat Jauh = Tolak 1 kaki, Mendarat 2 kaki condong ke depan | Guling Depan = Tengkuk.',
    },
    {
      id: 'pjok-bab-3',
      number: 3,
      title: 'Kebugaran Jasmani (FITT & VO2Max), Cedera PRICE & Pola Hidup Sehat',
      illustrationId: 'pjok-kebugaran-vo2max',
      summary:
        'Kebugaran jasmani mencakup 10 komponen yang diukur lewat tes VO2Max dan baterai tes fisik berpedoman prinsip FITT–DNM, pertolongan cedera akut PRICE, gizi seimbang "Isi Piringku", serta pencegahan IMS–HIV dan NAPZA.',
      readingPassage: {
        title: 'Merancang Program Kebugaran FITT dan Penanganan Cedera Akut PRICE',
        source: 'Adaptasi Buku PJOK Kelas XI Kemendikdasmen (Bab 5–6 Kebugaran & Gaya Hidup Aktif) & GERMAS Kemenkes RI',
        excerpt:
          'Latihan kebugaran jasmani yang efektif bagi remaja berpedoman pada prinsip FITT dengan intensitas aerobik berada pada kisaran 60%–85% Denyut Nadi Maksimal (220 dikurangi usia). Jika terjadi cedera terkilir akut di lapangan, hindari memijat keras atau memberi kompres panas karena dapat memperparah pembengkakan; lakukan prosedur PRICE (Protection, Rest, Ice, Compression, Elevation) selama 24–48 jam pertama.',
      },
      visualTables: [
        {
          title: '10 Komponen Kebugaran Jasmani & Instrumen Tes Pengukurannya',
          headers: ['Komponen Kebugaran', 'Pengertian & Bentuk Tes Baku', 'Kunci Hafalan Ulangan'],
          rows: [
            [
              'Daya Tahan Jantung-Paru\n(VO2Max)',
              'Pengertian:\nVolume oksigen maksimal tubuh saat aktivitas aerobik intens (ml/kgBB/menit).\nTes Baku:\nBleep Test (MFT) dan Cooper Test (lari 2,4 km / 12 menit).',
              'Kunci:\nMenilai kebugaran kardiorespirasi jangka panjang.',
            ],
            [
              'Kelincahan (Agility),\nKecepatan & Reaksi',
              'Perbedaan & Tes:\n1. Kelincahan: ubah arah cepat tanpa jatuh -> Shuttle Run & Zig-zag Run\n2. Kecepatan (Speed): tempuh jarak sesingkat mungkin -> Sprint 50–60 m\n3. Reaksi, Keseimbangan (Stork Stand) & Koordinasi',
              'Kunci:\nShuttle Run = lari bolak-balik cepat mengukur kelincahan.',
            ],
            [
              'Kekuatan (Strength),\nPower & Kelenturan',
              'Perbedaan & Tes:\n1. Kekuatan: tahan/angkat beban -> Push-up, Sit-up, Pull-up 60 detik\n2. Daya Ledak (Power = Gaya × Kecepatan) -> Vertical Jump & Standing Broad Jump\n3. Kelenturan (Flexibility) -> Sit and Reach & Kayang',
              'Kunci:\n10 Komponen lengkap: 4 terkait kesehatan + 6 terkait keterampilan.',
            ],
          ],
        },
        {
          title: 'Prinsip FITT–DNM, Pertolongan Cedera PRICE, Gizi & NAPZA (UU 35/2009)',
          headers: ['Konsep Kesehatan', 'Rumus, Komponen & Klasifikasi', 'Larangan / Kunci Ulangan'],
          rows: [
            [
              'Prinsip FITT &\nRumus DNM',
              'Empat Unsur FITT:\n1. Frequency: 3–5 kali/minggu\n2. Intensity: 60%–85% DNM (DNM = 220 - Usia)\n3. Time: 30–60 menit per sesi\n4. Type: jenis latihan (joging, renang, bersepeda)',
              'Hitung Cepat:\nSiswa 17 tahun: DNM = 203 bpm; zona aerobik 122–173 bpm.',
            ],
            [
              'Pertolongan Cedera\nPRICE (24–48 Jam Awal)',
              'Urutan Langkah:\n1. Protection: lindungi sendi cedera\n2. Rest: istirahatkan aktivitas\n3. Ice: kompres es terbungkus kain 15–20 menit\n4. Compression: balut elastis\n5. Elevation: angkat lebih tinggi dari jantung',
              'Larangan Keras:\nDILARANG memijat keras atau mengompres panas pada fase bengkak akut.',
            ],
            [
              'Gizi "Isi Piringku" &\nBahaya NAPZA (UU 35/2009)',
              'Klasifikasi:\n1. Isi Piringku: karbohidrat, protein, sayur, buah + 8 gelas air\n2. Narkotika (Gol I ganja/heroin, Gol II morfin, Gol III kodein)\n3. Psikotropika (ekstasi, sabu) & Zat Adiktif (alkohol, nikotin, lem)',
              'Catatan HIV/IMS:\nHIV tidak menular lewat jabat tangan, pelukan, atau duduk sebangku.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: '10 Komponen Kebugaran Jasmani & VO2Max',
          detail:
            'Komponen & Tes:\n1. Kesehatan: Daya Tahan VO2Max (Bleep/Cooper Test), Kekuatan (Push-up/Sit-up), Daya Tahan Otot, Kelenturan (Sit and Reach), Komposisi Tubuh\n2. Keterampilan: Kelincahan (Shuttle Run), Daya Ledak/Power (Vertical Jump), Kecepatan (Sprint), Keseimbangan, Koordinasi, Reaksi',
        },
        {
          heading: 'Prinsip Latihan FITT & Rumus DNM',
          detail:
            'Rumus & Komponen:\n1. Frequency (3–5×/minggu), Intensity (60%–85% DNM), Time (30–60 menit), Type (jenis olahraga)\n2. DNM (Denyut Nadi Maksimal) = 220 - Usia',
        },
        {
          heading: 'Penanganan Cedera Akut PRICE',
          detail:
            'Lima Langkah & Larangan:\n1. Protection (lindungi), Rest (istirahatkan), Ice (kompres es berbalut kain), Compression (balut tekan elastis), Elevation (tinggikan dari jantung)\n2. Hindari pijat keras atau kompres panas dalam 48 jam pertama cedera terkilir',
        },
        {
          heading: 'Gizi Seimbang "Isi Piringku" & Kesehatan Reproduksi',
          detail:
            'Pola Hidup Sehat:\n1. Porsi seimbang makanan pokok, lauk berprotein, sayur, dan buah\n2. Pencegahan IMS/HIV lewat perilaku positif, menjaga kebersihan, serta menolak stigma keliru (HIV tidak menular via jabat tangan)',
        },
        {
          heading: 'Klasifikasi & Pencegahan NAPZA (UU No. 35/2009)',
          detail:
            'Tiga Golongan:\n1. Narkotika: Gol I (ganja, heroin — terlarang terapi), Gol II (morfin), Gol III (kodein)\n2. Psikotropika: mengubah susunan saraf pusat (ekstasi, amfetamin/sabu)\n3. Zat Adiktif: alkohol, nikotin rokok, dan inhalan lem',
        },
      ],
      companionNotes: [
        'Konteks Sidoarjo: Lari pagi di Alun-alun Sidoarjo dan konsumsi ikan bandeng kaya omega-3 dalam porsi "Isi Piringku" menunjang VO2Max remaja.',
        'Hitung kilat DNM: Usia 17 thn -> 220 - 17 = 203 denyut/menit.',
      ],
      examples: [
        {
          title: 'Menghitung Zona Latihan DNM',
          caseText: 'Siswa usia 17 tahun berlatih aerobik dengan target intensitas 70%–80% DNM.',
          sasKey: 'DNM = 220 - 17 = 203. Target = 70%×203 (~142) s.d. 80%×203 (~162 denyut/menit).',
        },
        {
          title: 'Pertolongan Pertama Kaki Terkilir',
          caseText: 'Pergelangan kaki pemain basket terkilir dan mulai bengkak saat bertanding.',
          sasKey: 'Lakukan PRICE: istirahatkan, kompres es dibalut kain (jangan dipijat keras!), balut tekan elastis, lalu tinggikan.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 3',
      goldenRuleText:
        'DNM = 220 - Usia | VO2Max = Bleep/Cooper | Lincah = Shuttle Run | Cedera Akut = PRICE (JANGAN PIJAT) | NAPZA = UU 35/2009.',
    },
  ],
  quickReviewPoints: [
    'Basket: Chest pass, Bounce pass (lewati bek tinggi), Pivot, Lay-up; Sepak bola: formasi & offside; Sofbol: lempar-tangkap-batting-base.',
    'Voli memakai sistem rally point 25; Bulu tangkis memadukan lob & dropshot; Tenis meja memakai Shakehand atau Penhold Grip; Pencak Silat: tangkisan vs elakan.',
    'Estafet 4×100 m memakai start jongkok (pelari 1) dan start melayang + operan non-visual (pelari 2–4).',
    'Lompat jauh: awalan -> tolak 1 kaki -> melayang -> mendarat 2 kaki condong ke depan; guling depan bertumpu tengkuk.',
    'VO2Max diuji dengan Bleep/Cooper Test; kelincahan Shuttle Run; kelenturan Sit and Reach; kekuatan Push-up/Sit-up; power Vertical Jump.',
    'DNM = 220 - Usia; FITT = Frequency, Intensity, Time, Type; cedera akut ditangani PRICE tanpa pijat atau kompres panas.',
  ],
  coreRules: [
    { title: 'Denyut Nadi Maksimal', formula: 'DNM = 220 - Usia (Zona Aerobik: 60%–85% DNM)' },
    { title: 'Prinsip FITT & Tes', formula: 'FITT | VO2Max (Bleep/Cooper) | Lincah (Shuttle) | Lentur (Sit & Reach)' },
    { title: 'Pertolongan Cedera', formula: 'PRICE = Protection, Rest, Ice, Compression, Elevation' },
    { title: 'Estafet 4×100 m', formula: 'Pelari 1 (Jongkok) + Pelari 2–4 (Melayang & Non-Visual)' },
  ],
  sasTips: [
    'Hafal pasangan tes kebugaran: Daya tahan = Bleep/Cooper; Kelincahan = Shuttle Run; Kelenturan = Sit and Reach; Power = Vertical Jump.',
    'Pada soal cedera terkilir akut, tolak opsi pijat keras atau kompres air hangat — pilih PRICE dengan kompres es (Ice).',
    'Saat mendarat lompat jauh, badan condong ke depan agar tangan tidak jatuh ke belakang mengurangi jarak ukur.',
    'Selalu hitung DNM = 220 - Usia lebih dulu sebelum mengalikan persentase intensitas.',
  ],
  officialSources: [
    {
      title: 'Pendidikan Jasmani, Olahraga, dan Kesehatan untuk SMA/MA/SMK/MAK Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Anggara Aditya Kurniawan & Damar Pamungkas)',
      description: 'Buku siswa resmi Kurikulum Merdeka terbaru (TA 2026–2027) mencakup Pengoptimalan Gerak, Taktik, Biomekanika, Fair Play, Kebugaran Jasmani, dan Gaya Hidup Aktif.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Portal Gerakan Masyarakat Hidup Sehat (GERMAS) & Isi Piringku',
      publisher: 'Kementerian Kesehatan Republik Indonesia',
      description: 'Panduan resmi aktivitas fisik remaja, perhitungan DNM/VO2Max, gizi seimbang, dan pencegahan penyakit menular.',
      url: 'https://ayosehat.kemkes.go.id',
    },
    {
      title: 'Zenius & Ruang GTK — Modul PJOK Fase F',
      publisher: 'Zenius.net & Kemendikdasmen RI',
      description: 'Referensi modul pembelajaran guru PJOK SMA beserta ringkasan komponen kebugaran jasmani, FITT, PRICE, dan atletik.',
      url: 'https://www.zenius.net',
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
