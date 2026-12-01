import type { Subject } from '../types';

export const pkwuSubject: Subject = {
  id: 'pkwu-11',
  code: 'PKW-11',
  name: 'Prakarya & Kewirausahaan (PKWU)',
  shortName: 'PKWU',
  category: 'Pilihan / Vokasi',
  audioLang: 'id-ID',
  texture: 'mc-tex-obsidian',
  accentHex: '#3c2e59',
  bookRef: 'Buku Panduan Guru Prakarya & Kewirausahaan (Kerajinan & Pengolahan) SMA Kelas XI (Kemendikbudristek)',
  description:
    'Mempelajari Wirausaha Kerajinan dari Bahan Limbah Berbentuk Bangun Datar dan Bangun Ruang (analisis SWOT, desain ergonomis, dan perhitungan BEP / Titik Impas) serta Wirausaha Pengolahan Makanan Khas Daerah yang Dimodifikasi beserta strategi pemasaran digital.',
  chapters: [
    {
      id: 'pkwu-bab-1',
      number: 1,
      title: 'Wirausaha Kerajinan Limbah Bangun Datar & Bangun Ruang',
      illustrationId: 'pkwu-kerajinan-bep',
      summary:
        'Pemanfaatan bahan limbah berbentuk bangun datar (kain perca, kardus, kulit jagung, sisik ikan, daun kering) dan bangun ruang (botol kaca/plastik, kaleng, batok kelapa) menjadi produk kriya bernilai ekonomi tinggi melalui perencanaan usaha dan analisis BEP.',
      numberedPoints: [
        {
          heading: 'Klasifikasi Limbah Bangun Datar vs Bangun Ruang',
          detail:
            'Limbah bangun datar berdimensi dua (memiliki panjang dan lebar, tidak bervolume besar) seperti kertas koran, kain perca, plastik kemasan, dan kulit jagung. Limbah bangun ruang berdimensi tiga (memiliki ruang/volume) seperti botol plastik, kaleng susu, tempurung kelapa, dan kardus kemasan kotak.',
        },
        {
          heading: 'Sumber Daya Usaha 6M & Karakteristik Wirausahawan (Bygrave 10D)',
          detail:
            'Pengelolaan usaha kriya bertumpu pada 6M: Man (SDM terampil), Money (permodalan), Material (bahan baku limbah pilihan), Machine (peralatan bantu kerja), Method (SOP pembuatan & finishing), dan Market (konsumen sasaran). Karakteristik wirausahawan menurut William D. Bygrave (10D) mencakup Dream (visi masa depan), Decisiveness (kecepatan mengambil keputusan), Doers (tindakan nyata tanpa menunda), Determination (keteguhan hati pantang menyerah), Dedication (komitmen kerja total), Devotion (mencintai pekerjaan), Details (ketelitian faktor kritis), Destiny (keyakinan menentukan nasib sendiri), Dollars (uang sebagai tolok ukur sukses, bukan motif tunggal), dan Distribute (kesediaan membagi wewenang kepada tim kerja).',
        },
        {
          heading: 'Unsur Desain Produk Kerajinan (Estetis & Ergonomis)',
          detail:
            'Desain kerajinan berkualitas menggabungkan nilai estetis (keindahan bentuk, warna, tekstur) dengan aspek ergonomis: Kegunaan (utility), Kenyamanan (comfortable), Keluwesan (flexibility), Keamanan (safety), dan Keindahan.',
        },
        {
          heading: 'Analisis Peluang Usaha SWOT',
          detail:
            'SWOT memetakan faktor internal perusahaan: Strengths (Kekuatan) dan Weaknesses (Kelemahan), serta faktor eksternal: Opportunities (Peluang pasar) dan Threats (Ancaman pesaing/bahan baku).',
        },
        {
          heading: 'Perhitungan Harga Pokok Produksi (HPP) & Break Even Point (BEP)',
          detail:
            'Total Biaya (TC) = Biaya Tetap (FC) + Biaya Variabel Total (VC). HPP per unit = Total Biaya Produksi / Jumlah Unit. Titik Impas dalam Unit: BEP (Unit) = FC / (P - VC_unit), di mana P = harga jual per unit dan VC_unit = biaya variabel per unit. BEP Rupiah = FC / [1 - (VC_unit / P)].',
        },
      ],
      readingPassage: {
        title: 'Perencanaan Usaha Kerajinan Limbah dan Analisis Titik Impas (BEP)',
        source: 'Adaptasi Buku Panduan Guru Prakarya dan Kewirausahaan SMA Kelas XI (Kemendikbudristek)',
        excerpt:
          'Pemanfaatan bahan limbah berbentuk bangun datar maupun bangun ruang membutuhkan desain yang memenuhi unsur estetika sekaligus ergonomi (kegunaan, kenyamanan, keluwesan, keamanan). Sebelum memulai produksi, wirausahawan muda menyusun analisis SWOT dan menghitung Break Even Point (BEP) agar mengetahui batas minimal unit atau omzet penjualan supaya usaha tidak mengalami kerugian.',
      },
      companionNotes: [
        'Konteks Kriya UMKM Sidoarjo: Limbah sisik ikan bandeng pesisir Sedati–Buduran dan kain perca konveksi di Tanggulangin–Candi banyak diolah menjadi bros, aksesori fesyen, hingga totebag perca batik ramah lingkungan bernilai ekspor.',
        'Tips Hitung Cepat BEP: Selalu kurangkan Harga Jual per unit (P) dengan Biaya Variabel PER UNIT (VC_unit)—bukan total VC—sebelum membagi Biaya Tetap (FC).',
      ],
      visualTables: [
        {
          title: 'Panduan Rumus Biaya Usaha & Break Even Point (BEP)',
          headers: ['Komponen Keuangan', 'Rumus Matematis', 'Makna Bagi Wirausahawan'],
          rows: [
            ['Biaya Tetap (Fixed Cost / FC)', 'Sewa tempat + penyusutan alat + gaji tetap', 'Biaya yang jumlahnya tetap meski volume produksi berubah'],
            ['Biaya Variabel (VC)', 'VC_unit × Jumlah Produksi (Q)', 'Biaya bahan baku, kemasan, listrik per unit produk'],
            ['BEP (Unit)', 'FC / (Harga Jual P - VC_unit)', 'Jumlah minimal unit terjual agar balik modal (Laba = 0)'],
            ['BEP (Rupiah)', 'FC / (1 - VC_unit / P) atau BEP Unit × P', 'Omzet penjualan minimal agar tidak rugi maupun untung'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menghitung BEP Unit & BEP Rupiah Lampu Hias Botol',
          caseText:
            'Usaha kerajinan lampu hias dari botol bekas memiliki Biaya Tetap (FC) Rp1.500.000, Biaya Variabel per unit (VC) Rp25.000, dan Harga Jual (P) Rp55.000 per buah.',
          sasKey:
            'BEP Unit = 1.500.000 / (55.000 - 25.000) = 1.500.000 / 30.000 = 50 unit. BEP Rupiah = 50 × Rp55.000 = Rp2.750.000.',
        },
        {
          title: 'Menilai Aspek Ergonomis Kerajinan Tas Perca',
          caseText:
            'Tali tas dibuat lebar dan empuk agar tidak melukai bahu serta ritsleting tidak memiliki ujung logam tajam.',
          sasKey:
            'Mengutamakan aspek Kenyamanan (comfortable) dan Keamanan (safety) dalam unsur ergonomis.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'BEP Unit = FC / (P - VC_unit). BEP Rupiah = BEP Unit × Harga Jual (P). SWOT: Internal (Strength-Weakness), Eksternal (Opportunity-Threat). 6M = Man, Money, Material, Machine, Method, Market.',
    },
    {
      id: 'pkwu-bab-2',
      number: 2,
      title: 'Pengolahan Makanan Khas Daerah yang Dimodifikasi',
      illustrationId: 'pkwu-pengolahan-makanan',
      summary:
        'Inovasi makanan khas daerah melalui modifikasi bahan baku, rasa, teknik pengolahan, atau kemasan modern agar lebih tahan lama, higienis, dan diminati pasar lintas usia tanpa menghilangkan identitas cita rasa asli.',
      numberedPoints: [
        {
          heading: 'Tujuan dan Bentuk Modifikasi Makanan Khas Daerah',
          detail:
            'Modifikasi dilakukan untuk memperpanjang daya simpan, meningkatkan variasi rasa/tampilan, menambah nilai gizi, serta menyesuaikan tren pasar (contoh: rendang daging dikemas vakum siap saji, mochi isi matcha/keju, atau klepon cake).',
        },
        {
          heading: 'Klasifikasi Bahan Pangan Nabati vs Hewani',
          detail:
            'Bahan nabati berasal dari tumbuhan (beras ketan, singkong, kelapa, nangka muda, rempah), sedangkan bahan hewani berasal dari hewan (daging sapi rendang, ikan patin tempoyak, telur asin, udang pempek).',
        },
        {
          heading: 'Teknik Pengolahan Panas Basah (Moist Heat) vs Panas Kering (Dry Heat)',
          detail:
            'Panas Basah memakai air/uap/santan: merebus (boiling), mengukus (steaming), menyetup/mengungkep (braising seperti rendang dan gudeg). Panas Kering: menggoreng (frying), memanggang oven (baking), dan membakar (grilling seperti sate).',
        },
        {
          heading: 'Metode Pengawetan Makanan (Fisik, Kimiawi, dan Biologis)',
          detail:
            'Pengawetan bertujuan menghambat aktivitas mikroorganisme dan enzim pembusuk. Metode Fisik meliputi pendinginan/pembekuan, pemanasan (pasteurisasi pada susu & sterilisasi komersial/retort pouch pada rendang), pengeringan (menurunkan kadar air/Aw), serta pengemasan vakum. Metode Kimiawi memanfaatkan bahan pengawet alami seperti gula berkadar tinggi (pembuatan manisan/selai), garam (penggaraman telur asin/ikan peda), pengasapan (senyawa fenol & formaldehida alami), dan asam cuka. Metode Biologis melibatkan fermentasi terarah menggunakan mikroba menguntungkan (seperti ragi tempe Rhizopus oligosporus, bakteri asam laktat Lactobacillus pada dadih/yoghurt, dan fermentasi asam asetat).',
        },
        {
          heading: 'Higiene, Keamanan Pangan & Fungsi Kemasan Modern',
          detail:
            'Kemasan pangan wajib memenuhi syarat food grade (aman kontak makanan, tidak beracun), melindungi dari kontaminasi mikroba/kelembapan (misal vacuum sealer atau standing pouch alumunium foil), serta mencantumkan label lengkap (nama produk, komposisi, berat bersih, tanggal kedaluwarsa, izin P-IRT/BPOM, dan label Halal).',
        },
      ],
      readingPassage: {
        title: 'Inovasi Pengolahan Pangan Khas Daerah dan Standar Kemasan Keamanan Pangan',
        source: 'Adaptasi Buku Panduan Guru PKWU Pengolahan SMA Kelas XI & Pedoman P-IRT BPOM RI',
        excerpt:
          'Modifikasi makanan khas daerah bertujuan meningkatkan daya tahan simpan, nilai gizi, maupun daya tarik visual bagi konsumen lintas generasi tanpa menghilangkan identitas cita rasa aslinya. Pengemasan modern dengan teknik vakum kedap udara (vacuum pack) serta pelabelan wajib—mencakup komposisi, berat bersih, kode produksi, tanggal kedaluwarsa, dan nomor P-IRT/BPOM—menjadi kunci produk kuliner daerah menembus pasar antarpulau.',
      },
      companionNotes: [
        'Konteks Kuliner Khas Sidoarjo: Sentra oleh-oleh Sidoarjo memodifikasi bandeng presto dan otak-otak bandeng menggunakan kemasan vakum sterilisasi (retort pouch) agar awet berminggu-minggu tanpa pengawet kimia, serta inovasi kerupuk udang dan petis kupang Balongdowo kemasan higienis.',
        'Pembeda Materi: Panas Basah (boiling, steaming, braising seperti mengungkep/presto); Panas Kering (frying, baking, grilling).',
      ],
      visualTables: [
        {
          title: 'Contoh Modifikasi Makanan Khas Daerah & Teknologi Kemasannya',
          headers: ['Makanan Asli (Daerah)', 'Bentuk Modifikasi', 'Tujuan Inovasi & Kemasan'],
          rows: [
            ['Rendang (Sumatra Barat)', 'Rendang kemasan kaleng/vakum & bumbu instan', 'Tahan simpan berbulan-bulan, praktis untuk ekspor'],
            ['Pempek (Palembang)', 'Pempek beku (frozen) kemasan vakum + cuko botol', 'Memperluas pengiriman antarpulau tanpa basi'],
            ['Telur Asin (Brebes)', 'Telur asin asap & telur asin panggang aneka rasa', 'Mengurangi kadar air sehingga lebih awet & gurih'],
            ['Mochi / Klepon (Jawa)', 'Mochi isi cokelat/buah & klepon dessert box', 'Menarik selera generasi muda dengan tampilan modern'],
          ],
        },
      ],
      examples: [
        {
          title: 'Memilih Kemasan Pengiriman Jarak Jauh',
          caseText:
            'Produsen pempek Palembang ingin menjual produknya lewat toko daring ke luar pulau dengan waktu kirim 3 hari.',
          sasKey:
            'Produk direbus/divakum kedap udara dalam kondisi beku (frozen vacuum pack) agar menghambat pertumbuhan bakteri pembusuk.',
        },
        {
          title: 'Informasi Wajib Label Kemasan Pangan',
          caseText:
            'Pelaku UMKM melengkapi kemasan keripik tempe dengan komposisi bahan, berat bersih, kode produksi, dan tanggal kedaluwarsa.',
          sasKey:
            'Pencantuman informasi jelas meningkatkan kepercayaan konsumen serta memenuhi standar keamanan pangan P-IRT/BPOM.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Modifikasi Pangan Daerah = Inovasi rasa/bentuk/kemasan tanpa hilangkan ciri khas. Kemasan aman = Food Grade + Kedap + Label Lengkap (Kedaluwarsa & P-IRT). Pengawetan: Fisik, Kimiawi, Biologis.',
    },
    {
      id: 'pkwu-bab-3',
      number: 3,
      title: 'Pemasaran Digital, Bauran Pemasaran (4P) & Evaluasi Usaha',
      illustrationId: 'pkwu-pemasaran-4p',
      summary:
        'Keberhasilan wirausaha SMA Kelas XI bergantung pada strategi Bauran Pemasaran (Product, Price, Place, Promotion), pemanfaatan e-commerce dan media sosial, pelayanan pelanggan prima, serta evaluasi laporan laba-rugi.',
      numberedPoints: [
        {
          heading: 'Bauran Pemasaran 4P (Marketing Mix)',
          detail:
            'Product (mutu, desain, kemasan produk), Price (strategi penetapan harga berdasarkan HPP + margin atau harga bersaing), Place (saluran distribusi langsung, konsinyasi titip jual, maupun marketplace daring), dan Promotion (iklan, diskon, konten kreator, testimoni).',
        },
        {
          heading: 'Segmentasi Pasar STP (Segmenting, Targeting, Positioning) & Laporan Laba-Rugi',
          detail:
            'Strategi pemasaran diawali Segmenting (memetakan pasar berdasarkan demografis usia/pendapatan, geografis perkotaan/pedesaan, dan psikografis gaya hidup peduli lingkungan), Targeting (memilih segmen pasar spesifik yang paling prospektif, misal pelajar SMA dan pekerja kantoran muda), serta Positioning (menanamkan citra produk di benak pembeli, misal kriya perca etnik ramah lingkungan atau kuliner oleh-oleh sehat bebas pengawet). Laporan Laba-Rugi sederhana mencatat Penjualan Bersih dikurangi Harga Pokok Penjualan (HPP) menghasilkan Laba Kotor, kemudian dikurangi Beban Operasional (listrik, kemasan promosi, transportasi) menghasilkan Laba Bersih Usaha.',
        },
        {
          heading: 'Sistem Pemasaran Konsinyasi vs Penjualan Langsung & Daring',
          detail:
            'Konsinyasi adalah sistem titip jual produk ke toko/kantin dengan pembayaran sesuai barang yang laku terjual. Pemasaran digital memakai media sosial (foto produk estetik, video singkat storytelling) dan marketplace untuk menjangkau pasar luas berbiaya hemat.',
        },
        {
          heading: 'Menghitung Laba Bersih & Margin Keuntungan',
          detail:
            'Total Pendapatan (TR) = Harga Jual (P) × Unit Terjual (Q). Laba Kotor/Operasional = TR - Total Biaya (FC + VC). Harga Jual (cost-plus pricing) = HPP per unit + (% Margin × HPP).',
        },
        {
          heading: 'Analisis Kelayakan & Evaluasi Berkelanjutan',
          detail:
            'Wirausahawan mengevaluasi umpan balik pembeli, rasio keuntungan (R/C Ratio = Total Penerimaan / Total Biaya; layak jika R/C > 1), serta menjaga etika bisnis (kejujuran takaran, tidak menipu kualitas foto vs barang asli).',
        },
      ],
      readingPassage: {
        title: 'Strategi Bauran Pemasaran 4P, Sistem Konsinyasi, dan Evaluasi R/C Ratio',
        source: 'Adaptasi Buku Panduan Guru PKWU SMA Kelas XI (Kemendikbudristek, Bab Pemasaran & Evaluasi)',
        excerpt:
          'Dalam menjalankan wirausaha pemula, pemilihan saluran distribusi (Place) seperti sistem konsinyasi (titip jual ke koperasi atau gerai oleh-oleh) sangat membantu menekan biaya sewa toko. Penetapan harga (Price) dengan metode cost-plus pricing menjamin HPP tertutup dengan margin terukur, sementara evaluasi akhir semester menggunakan rasio R/C (Total Penerimaan dibagi Total Biaya) untuk memastikan usaha layak dilanjutkan.',
      },
      companionNotes: [
        'Konteks Pemasaran UMKM Sidoarjo: Sentra kerajinan kulit INTIAK Tanggulangin dan sentra makanan ringan Sukodono–Waru menggabungkan penjualan konsinyasi di gerai oleh-oleh bandara Juanda/pusat kota dengan promosi digital (foto katalog estetik & video reels) untuk menjangkau pembeli nasional.',
        'Rumus Kelayakan: Jika R/C Ratio > 1 berarti usaha untung dan layak; jika R/C = 1 berarti titik impas (BEP); jika R/C < 1 berarti rugi.',
      ],
      visualTables: [
        {
          title: 'Bauran Pemasaran 4P & Indikator Evaluasi Keuangan Wirausaha',
          headers: ['Elemen 4P / Rasio', 'Fokus Pengelolaan', 'Contoh Praktis Siswa SMA'],
          rows: [
            ['Product (Produk)', 'Kualitas, keunikan, keamanan, kemasan', 'Totebag perca batik dengan jahitan ganda rapi'],
            ['Price (Harga)', 'HPP + margin wajar, harga psikologis', 'HPP Rp20.000 + margin 35% = Harga Jual Rp27.000'],
            ['Place (Distribusi)', 'Kantin, bazar, konsinyasi, marketplace', 'Titip jual (konsinyasi) di 4 kedai oleh-oleh daerah'],
            ['Promotion (Promosi)', 'Storytelling, video reels, sampel gratis', 'Video proses daur ulang ramah lingkungan di media sosial'],
            ['R/C Ratio (Kelayakan)', 'TR / TC (> 1 berarti untung/layak)', 'Penerimaan Rp3.000.000 / Biaya Rp2.000.000 = 1,5 (Layak)'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menentukan Harga Jual dengan Cost-Plus Pricing',
          caseText:
            'HPP satu kotak klepon modifikasi Rp10.000 dan wirausaha menetapkan target laba (markup) 40% dari HPP.',
          sasKey:
            'Harga Jual = 10.000 + (40% × 10.000) = Rp14.000 per kotak.',
        },
        {
          title: 'Keuntungan Sistem Konsinyasi Bagi Pemula',
          caseText:
            'Siswa menitipkan 30 kemasan keripik pisang modifikasi di koperasi sekolah; akhir pekan laku 24 buah dan 6 buah ditarik kembali.',
          sasKey:
            'Pembayaran dilakukan untuk 24 unit yang terjual (mengurangi risiko sewa ruko mahal bagi wirausaha pemula).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        '4P = Product, Price, Place, Promotion. Usaha untung jika Total Penerimaan (TR) > Total Biaya (TC) atau R/C Ratio > 1.0. STP = Segmenting, Targeting, Positioning.',
    },
  ],
  quickReviewPoints: [
    'Limbah bangun datar berdimensi 2D (kertas, kain perca, kulit jagung); limbah bangun ruang berdimensi 3D bervolume (botol, kaleng, batok).',
    'Faktor internal analisis SWOT adalah Strength (kekuatan) dan Weakness (kelemahan); eksternal adalah Opportunity (peluang) dan Threat (ancaman).',
    'Titik impas BEP Unit = Biaya Tetap (FC) / (Harga Jual - Biaya Variabel per unit).',
    'Modifikasi makanan khas daerah bertujuan memperpanjang daya simpan, memperkaya varian rasa/kemasan, dan memperluas pasar.',
    'Kemasan makanan harus food grade, higienis, melindungi mutu, dan memuat label komposisi, berat bersih, P-IRT, halal, dan kedaluwarsa.',
    'Bauran Pemasaran 4P terdiri atas Product, Price, Place, dan Promotion; sistem titip jual disebut Konsinyasi.',
  ],
  coreRules: [
    { title: 'Rumus BEP Unit', formula: 'BEP (Unit) = Fixed Cost / (Harga Jual - Variable Cost/unit)' },
    { title: 'Rumus BEP Rupiah', formula: 'BEP (Rp) = BEP Unit × Harga Jual = FC / (1 - VC/P)' },
    { title: 'Harga Jual (Markup)', formula: 'Harga Jual = HPP + (% Margin × HPP)' },
    { title: 'R/C Ratio Kelayakan', formula: 'R/C = Total Revenue / Total Cost (Untung jika > 1)' },
  ],
  sasTips: [
    'Saat menghitung BEP Unit, pastikan mengurangi Harga Jual dengan Biaya Variabel PER UNIT (bukan total biaya variabel seluruh produksi).',
    'Bedakan kategori SWOT dengan cermat: hal yang bisa dikendalikan pemilik usaha (modal, kualitas tim) adalah Strength/Weakness; kondisi luar (tren pasar, kompetitor, cuaca) adalah Opportunity/Threat.',
    'Pada soal pengolahan makanan, perhatikan metode pengawetan modern paling tepat: pembekuan & pengemasan vakum menjaga kualitas tanpa pengawet kimia berlebih.',
    'Pahami arti kata Konsinyasi (titip jual) yang sering keluar dalam soal distribusi produk UMKM.',
  ],
  officialSources: [
    {
      title: 'Buku Panduan Guru Prakarya dan Kewirausahaan: Kerajinan & Pengolahan SMA Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen RI',
      description: 'Buku panduan resmi Kurikulum Merdeka materi kerajinan bahan limbah, analisis BEP, modifikasi pangan daerah, dan pemasaran.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Badan Pengawas Obat dan Makanan (BPOM RI) — Standar Keamanan Pangan Olahan & Pedoman P-IRT',
      publisher: 'BPOM Republik Indonesia',
      description: 'Pedoman resmi pengolahan pangan higienis, Cara Produksi Pangan yang Baik (CPPB), dan syarat label kemasan makanan.',
      url: 'https://www.pom.go.id',
    },
    {
      title: 'Platform Merdeka Mengajar & Ruang GTK — Modul Ajar PKWU Fase F',
      publisher: 'Kemendikdasmen RI',
      description: 'Kumpulan modul ajar guru SMA Sidoarjo/Jatim berisi latihan kasus BEP, analisis SWOT, dan R/C Ratio.',
      url: 'https://guru.kemendikdasmen.go.id',
    },
    {
      title: 'BPS Kabupaten Sidoarjo — Statistik UMKM & Industri Pengolahan Daerah',
      publisher: 'Badan Pusat Statistik Kab. Sidoarjo',
      description: 'Data resmi potensi industri kreatif dan kuliner daerah Sidoarjo sebagai bahan konteks kewirausahaan lokal.',
      url: 'https://sidoarjokab.bps.go.id',
    },
  ],
  questions: [
    {
      id: 'pkw-q1',
      chapterId: 'pkwu-bab-1',
      chapterTitle: 'Wirausaha Kerajinan Limbah Bangun Datar & Bangun Ruang',
      prompt: 'Kelompok bahan limbah berikut yang seluruhnya termasuk kategori limbah berbentuk bangun datar untuk bahan baku kerajinan adalah ....',
      options: [
        'Kain perca, kulit jagung, dan koran bekas',
        'Botol kaca, kaleng susu, dan batok kelapa',
        'Toples plastik, pipa paralon, dan ember retak',
        'Bambu tabung utuh, jeriken, dan gelas bekas',
      ],
      correctIndex: 0,
      explanation: 'Kain perca, kulit jagung kering, dan lembaran koran bekas memiliki dua dimensi utama (panjang dan lebar) tanpa ruang volume dalam, sehingga tergolong limbah bangun datar.',
    },
    {
      id: 'pkw-q2',
      chapterId: 'pkwu-bab-1',
      chapterTitle: 'Wirausaha Kerajinan Limbah Bangun Datar & Bangun Ruang',
      prompt: 'Seorang perajin tas dari limbah plastik kemasan menambahkan lapisan busa lembut di tali selempang dan memastikan tidak ada ujung kawat menonjol. Unsur ergonomis yang dipenuhi perajin tersebut adalah ....',
      options: [
        'Kelangkaan dan harga tinggi',
        'Kenyamanan dan keamanan',
        'Kemewahan dan warna gelap',
        'Kecepatan dan jumlah massal',
      ],
      correctIndex: 1,
      explanation: 'Lapisan lembut mencegah bahu sakit (kenyamanan/comfortable) dan penutupan ujung tajam mencegah luka pengguna (keamanan/safety).',
    },
    {
      id: 'pkw-q3',
      chapterId: 'pkwu-bab-1',
      chapterTitle: 'Wirausaha Kerajinan Limbah Bangun Datar & Bangun Ruang',
      prompt: 'Dalam analisis SWOT sebuah usaha kerajinan siswa SMA, munculnya tren gaya hidup ramah lingkungan (eco-lifestyle) di kalangan konsumen perkotaan termasuk faktor eksternal berupa ....',
      options: ['Strength (Kekuatan)', 'Weakness (Kelemahan)', 'Opportunity (Peluang)', 'Threat (Ancaman)'],
      correctIndex: 2,
      explanation: 'Tren pasar eksternal yang menguntungkan pertumbuhan penjualan produk daur ulang ramah lingkungan dikategorikan sebagai Peluang (Opportunity).',
    },
    {
      id: 'pkw-q4',
      chapterId: 'pkwu-bab-1',
      chapterTitle: 'Wirausaha Kerajinan Limbah Bangun Datar & Bangun Ruang',
      prompt: 'Sebuah bengkel kerajinan tempat pensil dari kaleng bekas mengeluarkan Biaya Tetap (FC) sebesar Rp1.200.000 per bulan, Biaya Variabel Rp10.000 per unit, dan menetapkan Harga Jual Rp30.000 per unit. Titik Impas (BEP Unit) usaha tersebut adalah ....',
      options: ['40 unit', '50 unit', '80 unit', '60 unit'],
      correctIndex: 3,
      explanation: 'BEP Unit = FC / (P - VC_unit) = 1.200.000 / (30.000 - 10.000) = 1.200.000 / 20.000 = 60 unit.',
    },
    {
      id: 'pkw-q5',
      chapterId: 'pkwu-bab-1',
      chapterTitle: 'Wirausaha Kerajinan Limbah Bangun Datar & Bangun Ruang',
      prompt: 'Perhatikan tabel rincian biaya produksi bulanan usaha kerajinan vas bunga dari botol kaca bekas berikut ini.',
      questionTable: {
        title: 'Struktur Biaya Usaha Vas Kaca Daur Ulang',
        headers: ['Komponen Biaya', 'Jenis Biaya', 'Nominal (Rp)'],
        rows: [
          ['Sewa kios & penyusutan mesin potong', 'Biaya Tetap (FC)', '2.400.000'],
          ['Cat kaca, tali rami, & kemasan per unit', 'Biaya Variabel (VC/unit)', '15.000'],
          ['Harga Jual ke konsumen per buah', 'Harga Jual (P)', '45.000'],
        ],
      },
      options: [
        'BEP Rupiah usaha tersebut sebesar Rp3.600.000',
        'BEP Unit usaha tersebut tercapai pada 53 unit',
        'BEP Rupiah usaha tersebut sebesar Rp2.400.000',
        'Jika terjual 70 unit, usaha sudah memperoleh laba bersih',
      ],
      correctIndex: 0,
      explanation: 'BEP Unit = 2.400.000 / (45.000 - 15.000) = 2.400.000 / 30.000 = 80 unit. BEP Rupiah = 80 × Rp45.000 = Rp3.600.000.',
    },
    {
      id: 'pkw-q6',
      chapterId: 'pkwu-bab-1',
      chapterTitle: 'Wirausaha Kerajinan Limbah Bangun Datar & Bangun Ruang',
      prompt: 'Alasan utama wirausahawan perlu menghitung Harga Pokok Produksi (HPP) secara akurat sebelum menentukan harga jual produk kerajinan adalah ....',
      options: [
        'Agar dapat meniru harga pesaing tanpa menghitung biaya bahan',
        'Agar harga jual menutup seluruh biaya produksi dan memberi laba',
        'Agar biaya tetap berubah mengikuti banyaknya bahan limbah',
        'Agar produk kerajinan tidak perlu menggunakan kemasan rapi',
      ],
      correctIndex: 1,
      explanation: 'HPP mencerminkan total modal rata-rata per unit produk sehingga menjadi acuan wajib agar harga jual tidak lebih rendah dari biaya produksi.',
    },
    {
      id: 'pkw-q7',
      chapterId: 'pkwu-bab-1',
      chapterTitle: 'Wirausaha Kerajinan Limbah Bangun Datar & Bangun Ruang',
      prompt: 'Manakah komponen berikut yang tergolong Biaya Tetap (Fixed Cost) dalam pengelolaan bengkel kerja kerajinan skala kecil?',
      options: [
        'Lem tembak dan kancing hias tiap unit tas',
        'Kotak kardus pembungkus tiap pengiriman barang',
        'Biaya sewa ruang kerja bulanan dan gaji tetap admin',
        'Cat pewarna dan kuas sekali pakai sesuai pesanan',
      ],
      correctIndex: 2,
      explanation: 'Biaya sewa tempat dan gaji tetap bulanan besarnya tidak berubah secara langsung oleh sedikit-banyaknya unit yang diproduksi pada bulan tersebut.',
    },
    {
      id: 'pkw-q8',
      chapterId: 'pkwu-bab-1',
      chapterTitle: 'Wirausaha Kerajinan Limbah Bangun Datar & Bangun Ruang',
      prompt: 'Dalam tahap perancangan produk kerajinan bangun ruang dari tempurung kelapa, kegiatan membuat sketsa beragam alternatif bentuk lalu memilih desain terbaik disebut tahap ....',
      options: [
        'Distribusi produk ke toko',
        'Evaluasi laba rugi akhir',
        'Pengemasan massal siap kirim',
        'Perencanaan ide dan pemilihan desain',
      ],
      correctIndex: 3,
      explanation: 'Proses kreatif diawali eksplorasi ide, pembuatan sketsa alternatif, dan seleksi desain final sebelum masuk tahap produksi serta pengemasan.',
    },
    {
      id: 'pkw-q9',
      chapterId: 'pkwu-bab-1',
      chapterTitle: 'Wirausaha Kerajinan Limbah Bangun Datar & Bangun Ruang',
      prompt: 'Suatu kelompok PKWU memproduksi 100 buah hiasan dinding dari stik es krim bekas dengan total biaya produksi Rp1.500.000. Jika mereka menginginkan keuntungan (margin) 30% dari HPP, harga jual per buah adalah ....',
      options: ['Rp19.500', 'Rp15.000', 'Rp21.000', 'Rp18.000'],
      correctIndex: 0,
      explanation: 'HPP = 1.500.000 / 100 = Rp15.000. Harga Jual = 15.000 + (30% × 15.000) = 15.000 + 4.500 = Rp19.500.',
    },
    {
      id: 'pkw-q10',
      chapterId: 'pkwu-bab-1',
      chapterTitle: 'Wirausaha Kerajinan Limbah Bangun Datar & Bangun Ruang',
      prompt: 'Kendala internal berupa keterbatasan jumlah tenaga terampil menjahit perca di kelompok usaha siswa termasuk unsur analisis SWOT kategori ....',
      options: ['Strength', 'Weakness', 'Opportunity', 'Threat'],
      correctIndex: 1,
      explanation: 'Keterbatasan kapasitas atau kekurangan yang berasal dari dalam tim usaha sendiri merupakan Kelemahan (Weakness).',
    },
    {
      id: 'pkw-q11',
      chapterId: 'pkwu-bab-2',
      chapterTitle: 'Pengolahan Makanan Khas Daerah yang Dimodifikasi',
      prompt: 'Tujuan utama pelaku UMKM melakukan modifikasi makanan khas daerah—seperti mengemas rendang dalam kemasan vakum tahan lama atau membuat klepon dessert box—adalah ....',
      options: [
        'Menghapus seluruh cita rasa rempah khas Nusantara',
        'Membuat harga makanan menjadi mustahil dibeli pelajar',
        'Memperpanjang daya simpan dan memperluas daya tarik pasar',
        'Menghilangkan kewajiban menjaga kebersihan bahan baku',
      ],
      correctIndex: 2,
      explanation: 'Modifikasi pangan daerah memadukan inovasi kemasan, varian rasa, atau tampilan modern guna meningkatkan keawetan dan memperluas segmen konsumen tanpa menghilangkan identitas asli.',
    },
    {
      id: 'pkw-q12',
      chapterId: 'pkwu-bab-2',
      chapterTitle: 'Pengolahan Makanan Khas Daerah yang Dimodifikasi',
      prompt: 'Pengolahan daging sapi dalam pembuatan rendang yang dimasak perlahan menggunakan santan dan aneka rempah hingga mengering dan meresap termasuk penerapan teknik dasar memasak ....',
      options: [
        'Deep frying dengan minyak panas',
        'Grilling di atas bara api terbuka',
        'Baking di dalam oven suhu tinggi',
        'Braising / menyetup dengan cairan santan',
      ],
      correctIndex: 3,
      explanation: 'Braising (menyetup/mengungkep perlahan dalam cairan berbumbu/santan dengan api kecil) membuat bumbu meresap sempurna sekaligus melunakkan daging.',
    },
    {
      id: 'pkw-q13',
      chapterId: 'pkwu-bab-2',
      chapterTitle: 'Pengolahan Makanan Khas Daerah yang Dimodifikasi',
      prompt: 'Mengapa kemasan makanan khas daerah beku (frozen food) seperti pempek atau otak-otak sebaiknya menggunakan plastik vakum (vacuum sealer) bertanda food grade?',
      options: [
        'Menghilangkan oksigen untuk menghambat bakteri dan aman bagi makanan',
        'Menjadikan warna makanan berubah mencolok tanpa bahan tambahan',
        'Mempercepat proses pembusukan agar produk cepat diganti baru',
        'Membuat kemasan mudah meleleh saat disimpan di dalam lemari pembeku',
      ],
      correctIndex: 0,
      explanation: 'Penyedotan udara (vakum) menghambat pertumbuhan mikroorganisme aerobik dan oksidasi lemak, sedangkan bahan food grade menjamin plastik tidak melepaskan zat kimia berbahaya.',
    },
    {
      id: 'pkw-q14',
      chapterId: 'pkwu-bab-2',
      chapterTitle: 'Pengolahan Makanan Khas Daerah yang Dimodifikasi',
      prompt: 'Perhatikan tabel rincian label kemasan produk makanan khas daerah yang dimodifikasi berikut ini.',
      questionTable: {
        title: 'Audit Kelengkapan Label Kemasan Produk Pangan UMKM',
        headers: ['Merek', 'Info Tercantum', 'Info yang Terlewat'],
        rows: [
          ['Mochi Nusantara', 'Nama produk, komposisi, halal, berat bersih', 'Tanggal kedaluwarsa & nomor P-IRT'],
          ['Rendang Vakum', 'Nama produk, komposisi, berat, kedaluwarsa, P-IRT, halal', 'Tidak ada yang terlewat'],
          ['Keripik Balado', 'Nama produk, logo merek, nomor HP', 'Komposisi, berat bersih, kedaluwarsa, izin edar'],
        ],
      },
      options: [
        'Mochi Nusantara sudah memenuhi seluruh syarat label edar',
        'Rendang Vakum memenuhi kelengkapan informasi wajib label pangan',
        'Keripik Balado cukup mencantumkan nomor ponsel pada kemasan',
        'Tanggal kedaluwarsa tidak diperlukan pada makanan olahan kemasan',
      ],
      correctIndex: 1,
      explanation: 'Label pangan aman wajib memuat nama produk, daftar bahan (komposisi), berat bersih, nama/alamat produsen, tanggal/kode produksi & kedaluwarsa, izin edar (P-IRT/BPOM), serta keterangan halal.',
    },
    {
      id: 'pkw-q15',
      chapterId: 'pkwu-bab-2',
      chapterTitle: 'Pengolahan Makanan Khas Daerah yang Dimodifikasi',
      prompt: 'Kelompok bahan baku makanan khas daerah berikut yang seluruhnya bersumber dari bahan pangan nabati adalah ....',
      options: [
        'Ikan tenggiri, telur bebek, dan daging ayam',
        'Udang windu, santan kelapa, dan daging sapi',
        'Beras ketan, tepung tapioka, dan gula aren',
        'Tepung terigu, keju cheddar, dan ikan patin',
      ],
      correctIndex: 2,
      explanation: 'Beras ketan (padi), tepung tapioka (singkong), dan gula aren (nira pohon aren) seluruhnya berasal dari sumber tumbuhan (nabati).',
    },
    {
      id: 'pkw-q16',
      chapterId: 'pkwu-bab-2',
      chapterTitle: 'Pengolahan Makanan Khas Daerah yang Dimodifikasi',
      prompt: 'Inovasi pada usaha telur asin khas Brebes dengan metode pengasapan menggunakan sabut kelapa dan bumbu rempah bertujuan untuk ....',
      options: [
        'Menghilangkan kandungan protein di dalam putih telur',
        'Membuat cangkang telur menjadi lunak seperti agar-agar',
        'Menurunkan harga jual di bawah biaya pembelian telur mentah',
        'Menambah aroma khas dan menurunkan kadar air agar lebih awet',
      ],
      correctIndex: 3,
      explanation: 'Pengasapan menurunkan kadar air pada telur asin sekaligus memberikan aroma asap gurih yang memperpanjang masa simpan secara alami.',
    },
    {
      id: 'pkw-q17',
      chapterId: 'pkwu-bab-2',
      chapterTitle: 'Pengolahan Makanan Khas Daerah yang Dimodifikasi',
      prompt: 'Dalam menjaga higiene sanitasi dapur pengolahan makanan kelas XI, penggunaan sarung tangan pangan, penutup kepala (hairnet), dan pemisahan talenan bahan mentah vs matang dilakukan untuk mencegah ....',
      options: [
        'Kontaminasi silang mikroba dan benda asing ke makanan',
        'Peningkatan kecepatan pemasakan di atas kompor gas',
        'Terlalu banyaknya variasi rasa pedas pada bumbu khas',
        'Kehilangan warna kemasan luar kardus pengiriman',
      ],
      correctIndex: 0,
      explanation: 'Pemisahan alat bahan mentah dan matang serta APD dapur mencegah kontaminasi silang bakteri (seperti Salmonella) dan rambut ke produk siap makan.',
    },
    {
      id: 'pkw-q18',
      chapterId: 'pkwu-bab-2',
      chapterTitle: 'Pengolahan Makanan Khas Daerah yang Dimodifikasi',
      prompt: 'Jenis izin edar resmi yang paling tepat diurus pertama kali oleh wirausaha pelajar/UMKM skala industri rumah tangga untuk produk pangan kering tahan lama (seperti keripik tempe sagu atau abon) melalui dinas kesehatan setempat adalah ....',
      options: [
        'Izin ekspor tambang mineral',
        'Sertifikat P-IRT (Pangan Industri Rumah Tangga)',
        'Hak paten perangkat lunak komputer',
        'Lisensi siaran televisi nasional',
      ],
      correctIndex: 1,
      explanation: 'Produk pangan olahan kering berdaya simpan lebih dari 7 hari yang diproduksi skala rumah tangga menggunakan Sertifikat Produksi Pangan Industri Rumah Tangga (SPP-IRT).',
    },
    {
      id: 'pkw-q19',
      chapterId: 'pkwu-bab-2',
      chapterTitle: 'Pengolahan Makanan Khas Daerah yang Dimodifikasi',
      prompt: 'Modifikasi bentuk penyajian kue tradisional "Kue Lumpur" menjadi versi mini dengan aneka topping kekinian (keju, cokelat leleh, pandan) tanpa mengubah adonan kentang dasarnya merupakan modifikasi aspek ....',
      options: [
        'Legalitas hukum dagang dan izin usaha',
        'Saluran pengiriman kargo jarak jauh',
        'Tampilan, ukuran porsi, dan variasi rasa',
        'Struktur pembukuan pajak penghasilan pusat',
      ],
      correctIndex: 2,
      explanation: 'Mengubah ukuran lebih praktis dan menambah variasi topping sesuai selera masa kini termasuk modifikasi tampilan dan varian rasa.',
    },
    {
      id: 'pkw-q20',
      chapterId: 'pkwu-bab-2',
      chapterTitle: 'Pengolahan Makanan Khas Daerah yang Dimodifikasi',
      prompt: 'Prinsip pengolahan makanan khas daerah yang bertanggung jawab terhadap kelestarian lingkungan sekitar area produksi adalah ....',
      options: [
        'Membuang minyak goreng bekas langsung ke saluran selokan umum',
        'Membungkus setiap potongan kue dengan lima lapis plastik tipis',
        'Membeli bahan baku dari luar negeri meski petani lokal panen raya',
        'Mengolah limbah organik kulit buah menjadi kompos atau pakan ternak',
      ],
      correctIndex: 3,
      explanation: 'Pengolahan ramah lingkungan mendaur ulang limbah organik dapur, menampung minyak jelantah untuk biodiesel, dan memberdayakan bahan baku petani lokal.',
    },
    {
      id: 'pkw-q21',
      chapterId: 'pkwu-bab-3',
      chapterTitle: 'Pemasaran Digital, Bauran Pemasaran (4P) & Evaluasi Usaha',
      prompt: 'Dalam konsep Bauran Pemasaran (Marketing Mix 4P), keputusan menentukan apakah produk dijual melalui sistem titip jual di koperasi sekolah, bazar, atau toko daring termasuk elemen ....',
      options: ['Place (Tempat/Distribusi)', 'Product (Produk)', 'Price (Harga)', 'Promotion (Promosi)'],
      correctIndex: 0,
      explanation: 'Place mencakup seluruh saluran distribusi dan lokasi penjualan agar produk mudah dijangkau oleh konsumen sasaran.',
    },
    {
      id: 'pkw-q22',
      chapterId: 'pkwu-bab-3',
      chapterTitle: 'Pemasaran Digital, Bauran Pemasaran (4P) & Evaluasi Usaha',
      prompt: 'Sistem kerja sama pemasaran di mana pemilik produk menitipkan barang dagangannya ke pemilik toko atau kantin, lalu pembayaran diselesaikan sesuai jumlah barang yang laku terjual disebut ....',
      options: ['Waralaba penuh', 'Konsinyasi', 'Leasing alat', 'Monopoli'],
      correctIndex: 1,
      explanation: 'Konsinyasi (titip jual) membantu wirausaha pemula memasarkan produk ke toko fisik tanpa menanggung biaya sewa toko penuh di awal.',
    },
    {
      id: 'pkw-q23',
      chapterId: 'pkwu-bab-3',
      chapterTitle: 'Pemasaran Digital, Bauran Pemasaran (4P) & Evaluasi Usaha',
      prompt: 'Mengapa teknik storytelling (bercerita tentang proses daur ulang atau warisan budaya kuliner di balik produk) sangat efektif dalam promosi digital produk PKWU?',
      options: [
        'Karena mengurangi kualitas fisik barang yang dikirim kepada pembeli',
        'Karena membuat pembeli tidak mengetahui harga asli barang',
        'Karena membangun kedekatan emosional dan nilai keunikan di mata pembeli',
        'Karena menghilangkan keharusan membalas pertanyaan pelanggan',
      ],
      correctIndex: 2,
      explanation: 'Storytelling membedakan produk UMKM dari barang pabrikan massal dengan menonjolkan nilai sejarah, ketulusan pengrajin, dan dampak sosial/lingkungan.',
    },
    {
      id: 'pkw-q24',
      chapterId: 'pkwu-bab-3',
      chapterTitle: 'Pemasaran Digital, Bauran Pemasaran (4P) & Evaluasi Usaha',
      prompt: 'Perhatikan tabel laporan hasil penjualan empat kelompok usaha siswa SMA berikut ini untuk menilai rasio kelayakan usahanya (R/C Ratio = Total Penerimaan / Total Biaya).',
      questionTable: {
        title: 'Evaluasi Keuangan Bazar Kewirausahaan Kelas XI',
        headers: ['Kelompok', 'Total Penerimaan (TR)', 'Total Biaya (TC)'],
        rows: [
          ['Karya A', 'Rp1.500.000', 'Rp1.250.000'],
          ['Karya B', 'Rp1.800.000', 'Rp1.800.000'],
          ['Karya C', 'Rp900.000', 'Rp1.000.000'],
          ['Karya D', 'Rp2.400.000', 'Rp1.600.000'],
        ],
      },
      options: [
        'Kelompok Karya B memperoleh laba tertinggi dengan R/C = 1,50',
        'Kelompok Karya C layak dilanjutkan karena nilai R/C di atas 1,0',
        'Kelompok Karya A mengalami kerugian karena biaya lebih besar',
        'Kelompok Karya D paling menguntungkan dengan R/C Ratio 1,50',
      ],
      correctIndex: 3,
      explanation: 'R/C Ratio Karya D = 2.400.000 / 1.600.000 = 1,50 (laba Rp800.000). Karya A = 1,20; Karya B = 1,00 (impas); Karya C = 0,90 (rugi).',
    },
    {
      id: 'pkw-q25',
      chapterId: 'pkwu-bab-3',
      chapterTitle: 'Pemasaran Digital, Bauran Pemasaran (4P) & Evaluasi Usaha',
      prompt: 'Etika promosi yang wajib dijaga oleh wirausahawan muda saat mengiklankan produk makanan maupun kerajinan di toko daring adalah ....',
      options: [
        'Menampilkan foto asli sesuai kualitas barang dan menimbang berat jujur',
        'Menggunakan foto karya orang lain dengan klaim buatan sendiri',
        'Menulis ulasan palsu memakai puluhan akun tiruan setiap malam',
        'Menjanjikan masa tahan makanan satu tahun meski tanpa pengawet',
      ],
      correctIndex: 0,
      explanation: 'Kejujuran visual foto, berat bersih, dan klaim komposisi membangun reputasi jangka panjang dan loyalitas pelanggan.',
    },
    {
      id: 'pkw-q26',
      chapterId: 'pkwu-bab-3',
      chapterTitle: 'Pemasaran Digital, Bauran Pemasaran (4P) & Evaluasi Usaha',
      prompt: 'Dalam strategi penetapan harga jual produk baru di toko daring, penetapan harga seperti Rp24.900 alih-alih Rp25.000 dikenal sebagai strategi ....',
      options: [
        'Harga monopoli pasar bebas',
        'Harga psikologis konsumen',
        'Harga dumping di bawah modal',
        'Harga lelang pasar terbuka',
      ],
      correctIndex: 1,
      explanation: 'Psychological pricing memanfaatkan persepsi angka awal lebih rendah (24 ribu dibanding 25 ribu) sehingga terasa lebih terjangkau bagi konsumen.',
    },
    {
      id: 'pkw-q27',
      chapterId: 'pkwu-bab-3',
      chapterTitle: 'Pemasaran Digital, Bauran Pemasaran (4P) & Evaluasi Usaha',
      prompt: 'Jika seorang pembeli memberikan ulasan bintang tiga disertai keluhan bahwa kemasan keripik sedikit remuk saat diterima melalui ekspedisi, tindak lanjut evaluasi terbaik adalah ....',
      options: [
        'Memblokir akun pembeli tersebut dari toko daring',
        'Menyalahkan pembeli karena membuka paket terlalu cepat',
        'Memperbaiki bantalan pelindung (bubble wrap/kardus tebal) pengiriman',
        'Menghapus seluruh fitur ulasan pelanggan di halaman toko',
      ],
      correctIndex: 2,
      explanation: 'Keluhan pelanggan adalah umpan balik berharga untuk perbaikan mutu kemasan sekunder (pelindung kirim) guna menjaga kepuasan pembeli berikutnya.',
    },
    {
      id: 'pkw-q28',
      chapterId: 'pkwu-bab-3',
      chapterTitle: 'Pemasaran Digital, Bauran Pemasaran (4P) & Evaluasi Usaha',
      prompt: 'Mengapa pemisahan rekening kas usaha dan uang saku pribadi wajib dibiasakan sejak memulai usaha skala siswa SMA?',
      options: [
        'Agar biaya belanja pribadi terlihat sebagai beban gaji karyawan',
        'Agar omzet penjualan harian tidak perlu dicatat di buku kas',
        'Agar seluruh modal usaha langsung habis dipakai keperluan jajan',
        'Agar arus kas usaha, laba riil, dan perputaran modal terpantau akurat',
      ],
      correctIndex: 3,
      explanation: 'Memisahkan keuangan pribadi dan kas usaha mencegah modal kerja terpakai tanpa sadar serta memastikan perhitungan laba-rugi akurat.',
    },
    {
      id: 'pkw-q29',
      chapterId: 'pkwu-bab-3',
      chapterTitle: 'Pemasaran Digital, Bauran Pemasaran (4P) & Evaluasi Usaha',
      prompt: 'Salah satu fungsi penting laporan evaluasi akhir kegiatan wirausaha setelah pameran atau bazar kelas berakhir adalah ....',
      options: [
        'Menilai efektivitas biaya, kepuasan pasar, dan perbaikan periode berikut',
        'Menghindari kerja sama tim dalam proyek kewirausahaan selanjutnya',
        'Menutup peluang inovasi kemasan pada produk unggulan sekolah',
        'Memastikan produk tidak pernah dijual lagi kepada konsumen luar',
      ],
      correctIndex: 0,
      explanation: 'Evaluasi menyeluruh meninjau aspek produksi, keuangan (BEP/laba), serta respons pasar sebagai dasar pengembangan usaha berkelanjutan.',
    },
    {
      id: 'pkw-q30',
      chapterId: 'pkwu-bab-3',
      chapterTitle: 'Pemasaran Digital, Bauran Pemasaran (4P) & Evaluasi Usaha',
      prompt: 'Karakter wirausahawan tangguh yang paling dibutuhkan ketika produk kerajinan atau makanan modifikasi perdana belum langsung laris pada minggu pertama adalah ....',
      options: [
        'Langsung menyerah dan membuang seluruh peralatan kerja',
        'Gigih mengevaluasi target pasar, kemasan, dan cara promosi',
        'Menurunkan mutu bahan baku menjadi bahan rusak atau basi',
        'Menutup komunikasi dengan seluruh rekan satu kelompok usaha',
      ],
      correctIndex: 1,
      explanation: 'Kegigihan (pantang menyerah) yang disertai evaluasi berbasis umpan balik konsumen adalah karakter kunci wirausaha sukses.',
    },
  ],
};
