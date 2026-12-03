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
  bookRef: 'Dessy Rachma Waryanti dkk. (Kerajinan) & Muktiarni dkk. (Pengolahan) — PKWU SMA/MA Kelas XI (Kemendikdasmen · TA 2026–2027)',
  description:
    'Mempelajari 4 Elemen CP PKWU (Observasi, Desain/Proposal Usaha, Produksi/Prototipe, Refleksi/Evaluasi), Kerajinan Limbah Bangun Datar (2D) & Bangun Ruang (3D), 6M, Bygrave 10D, SWOT, HPP & BEP, Pengolahan Makanan Khas Daerah Modifikasi (P-IRT/BPOM/Halal), serta Business Plan, STP, 4P, Konsinyasi & R/C Ratio.',
  chapters: [
    {
      id: 'pkwu-bab-1',
      number: 1,
      title: 'Wirausaha Kerajinan Limbah Bangun Datar & Bangun Ruang',
      illustrationId: 'pkwu-kerajinan-bep',
      summary:
        'Mengubah limbah bangun datar dan bangun ruang menjadi kriya estetis-ergonomis melalui 4 elemen PKWU, sumber daya 6M, jiwa 10D Bygrave, SWOT, desain kemasan/prototipe, serta perhitungan HPP dan BEP.',
      readingPassage: {
        title: 'Perencanaan Usaha Kerajinan Limbah dan Analisis Titik Impas (BEP)',
        source: 'Adaptasi Buku PKWU Kerajinan SMA/MA Kelas XI (Dessy Rachma Waryanti dkk., Kemendikdasmen TA 2026–2027)',
        excerpt:
          'Pemanfaatan bahan limbah berbentuk bangun datar maupun bangun ruang membutuhkan desain yang memenuhi unsur estetika sekaligus ergonomi (kegunaan, kenyamanan, keluwesan, keamanan). Sebelum memulai produksi, wirausahawan muda menyusun analisis SWOT dan menghitung Break Even Point (BEP) agar mengetahui batas minimal unit atau omzet penjualan supaya usaha tidak mengalami kerugian.',
      },
      visualTables: [
        {
          title: 'Limbah 2D/3D, 4 Elemen PKWU, 6M, Bygrave 10D, Ergonomi & SWOT',
          headers: ['Konsep Kewirausahaan', 'Pengertian, Unsur & Klasifikasi Inti', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Limbah Bangun Datar (2D)\nvs Bangun Ruang (3D)',
              'Perbedaan:\n1. Bangun Datar (2D): berdimensi panjang × lebar (kain perca, koran, kulit jagung, sisik ikan)\n2. Bangun Ruang (3D): bervolume & berongga (botol, kaleng, batok kelapa)',
              'Contoh Sidoarjo:\nBros sisik bandeng Sedati = 2D\nLampu hias botol kaca = 3D.',
            ],
            [
              '4 Elemen CP PKWU &\nSumber Daya 6M',
              'Alur CP PKWU:\n1. Observasi -> 2. Desain/Proposal -> 3. Produksi/Prototipe -> 4. Refleksi/Evaluasi\nUnsur 6M:\nMan (SDM), Money (modal), Material (bahan), Machine (alat), Method (SOP), Market (pasar)',
              'Kunci:\nRiset peluang pasar termasuk tahap Observasi.',
            ],
            [
              'Bygrave 10D, 5 Ergonomi &\nAnalisis SWOT',
              'Karakter & Analisis:\n1. Bygrave 10D: Dream, Decisiveness, Doers, Determination, Dedication, Devotion, Details, Destiny, Dollars, Distribute\n2. 5 Ergonomi: Kegunaan, Kenyamanan, Keluwesan, Keamanan, Keindahan\n3. SWOT: Internal (Strength–Weakness) vs Eksternal (Opportunity–Threat)',
              'Kunci:\nTren belanja hijau = Opportunity; pesaing baru = Threat.',
            ],
          ],
        },
        {
          title: 'Tabel Rumus Biaya Produksi, HPP & Break Even Point (BEP)',
          headers: ['Komponen Keuangan', 'Rumus Matematis Baku & Makna', 'Contoh / Anti-Jebakan'],
          rows: [
            [
              'Total Biaya (TC) &\nHPP per Unit',
              'Rumus:\n1. TC = FC (Biaya Tetap) + VC (Biaya Variabel Total)\n2. HPP/unit = Total Biaya / Jumlah Unit (Q)\nPerbedaan:\nFC (sewa/gaji tetap) konstan walau Q = 0; VC (bahan/kemasan) ikut jumlah Q.',
              'Kunci:\nSewa tempat bulanan tetap dibayar meski produksi 0 = FC.',
            ],
            [
              'BEP (Unit)\nTitik Impas Unit',
              'Rumus:\nBEP (Unit) = FC / (Harga Jual P - VC_unit)\nMakna:\nBatas minimal unit terjual agar usaha balik modal (Laba = 0).',
              'Anti-Jebakan:\nKurangkan P dengan VC PER UNIT, bukan VC total.',
            ],
            [
              'BEP (Rupiah)\nTitik Impas Omzet',
              'Rumus:\nBEP (Rp) = BEP Unit × P\natau\nBEP (Rp) = FC / [1 - (VC_unit / P)]',
              'Contoh:\nFC Rp1,5 jt, P Rp55 rb, VC_unit Rp25 rb -> BEP = 50 unit (Rp2,75 jt).',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Limbah Bangun Datar (2D) vs Bangun Ruang (3D)',
          detail:
            'Perbedaan:\n1. Bangun Datar (2D): memiliki panjang & lebar (kain perca, koran, kulit jagung, sisik ikan)\n2. Bangun Ruang (3D): memiliki ruang/volume (botol kaca, kaleng, paralon, batok kelapa)',
        },
        {
          heading: '4 Elemen PKWU, Sumber Daya 6M & Karakter Bygrave 10D',
          detail:
            'Kerangka Wirausaha:\n1. 4 Elemen PKWU: Observasi, Desain/Perencanaan, Produksi/Prototipe, dan Refleksi/Evaluasi\n2. 6M: Man, Money, Material, Machine, Method, dan Market\n3. 10D Bygrave: Dream hingga Distribute',
        },
        {
          heading: 'Unsur Desain Estetis, Kemasan & 5 Aspek Ergonomis',
          detail:
            'Syarat Produk Layak Pakai:\n1. Utility (kegunaan)\n2. Comfortable (kenyamanan)\n3. Flexibility (keluwesan)\n4. Safety (keamanan — bebas ujung tajam)\n5. Estetika & kemasan pelindung produk',
        },
        {
          heading: 'Analisis SWOT (Internal vs Eksternal)',
          detail:
            'Pemetaan:\n1. Faktor Internal (dapat dikendalikan): Strength (kekuatan) & Weakness (kelemahan)\n2. Faktor Eksternal (di luar kendali): Opportunity (peluang pasar) & Threat (ancaman pesaing)',
        },
        {
          heading: 'Rumus HPP, BEP Unit & BEP Rupiah',
          detail:
            'Formula Wajib:\n1. HPP/unit = (FC + VC) / Q\n2. BEP (Unit) = FC / (P - VC_unit)\n3. BEP (Rupiah) = BEP Unit × P atau FC / [1 - (VC_unit / P)]',
        },
      ],
      companionNotes: [
        'Konteks Sidoarjo: Limbah sisik ikan bandeng Sedati dan kain perca Tanggulangin diolah menjadi bros serta totebag kriya bernilai ekspor.',
        'Jebakan Hitung BEP: Selalu bagi FC dengan (P - VC PER UNIT), jangan pernah pakai total VC.',
      ],
      examples: [
        {
          title: 'Hitung BEP Unit & BEP Rupiah',
          caseText: 'Biaya Tetap FC Rp1.500.000, Biaya Variabel per unit Rp25.000, dan Harga Jual P Rp55.000.',
          sasKey: 'BEP Unit = 1.500.000 / (55.000 - 25.000) = 50 unit -> BEP Rupiah = 50 × Rp55.000 = Rp2.750.000.',
        },
        {
          title: 'Aspek Ergonomis Tas Perca',
          caseText: 'Tali tas dilapisi busa empuk dan ujung kawat logam ditutup rapat agar tidak melukai.',
          sasKey: 'Memenuhi unsur Kenyamanan (comfortable) dan Keamanan (safety).',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 1',
      goldenRuleText:
        'BEP Unit = FC/(P - VC_unit) | BEP Rp = BEP Unit × P | SWOT: Internal (S-W), Eksternal (O-T) | 5 Ergonomi: Guna-Nyaman-Luwes-Aman-Indah.',
    },
    {
      id: 'pkwu-bab-2',
      number: 2,
      title: 'Pengolahan Makanan Khas Daerah yang Dimodifikasi',
      illustrationId: 'pkwu-pengolahan-makanan',
      summary:
        'Inovasi hidangan lauk-pauk dan pangan khas daerah berbahan nabati-hewani memadukan teknik panas basah/kering, pengawetan fisik-kimiawi-biologis, serta kemasan food grade berizin P-IRT/BPOM/Halal.',
      readingPassage: {
        title: 'Inovasi Pengolahan Pangan Khas Daerah dan Standar Kemasan Keamanan Pangan',
        source: 'Adaptasi Buku PKWU Pengolahan SMA/MA Kelas XI (Muktiarni dkk., Kemendikdasmen) & Pedoman P-IRT BPOM RI',
        excerpt:
          'Modifikasi makanan khas daerah bertujuan meningkatkan daya tahan simpan, nilai gizi, maupun daya tarik visual bagi konsumen lintas generasi tanpa menghilangkan identitas cita rasa aslinya. Pengemasan modern dengan teknik vakum kedap udara (vacuum pack) serta pelabelan wajib—mencakup komposisi, berat bersih, kode produksi, tanggal kedaluwarsa, dan nomor P-IRT/BPOM—menjadi kunci produk kuliner daerah menembus pasar antarpulau.',
      },
      visualTables: [
        {
          title: 'Modifikasi Pangan Daerah, Bahan Nabati/Hewani & Teknik Memasak',
          headers: ['Aspek Pengolahan', 'Pengertian & Pembagian Inti', 'Contoh Produk Daerah'],
          rows: [
            [
              'Modifikasi Pangan &\nBahan Nabati vs Hewani',
              'Tujuan Modifikasi:\nInovasi rasa, bahan, bentuk & kemasan agar tahan simpan tanpa hapus ciri khas.\nBahan Baku:\n1. Nabati (tumbuhan): ketan, nangka, tempe, rempah\n2. Hewani (hewan): daging, ikan bandeng, udang, telur',
              'Contoh:\nBandeng presto & telur asin (Hewani)\nMochi, klepon cake & gudeg kaleng (Nabati).',
            ],
            [
              'Teknik Panas Basah\n(Moist Heat)',
              'Pengertian:\nMemasak memakai perantara air, kaldu, uap, atau santan.\nJenis:\n1. Boiling (merebus)\n2. Steaming (mengukus)\n3. Braising / Presto (mengungkep bertekanan)',
              'Contoh:\nRendang, gudeg, dan bandeng presto lunak duri.',
            ],
            [
              'Teknik Panas Kering\n(Dry Heat)',
              'Pengertian:\nMemasak tanpa media air langsung memakai minyak atau udara panas.\nJenis:\n1. Frying (menggoreng)\n2. Baking (memanggang oven)\n3. Grilling (membakar bara)',
              'Contoh:\nOtak-otak panggang, sate ayam, dan telur asin asap.',
            ],
          ],
        },
        {
          title: 'Tabel 3 Metode Pengawetan Pangan & Syarat Kemasan Modern (P-IRT/BPOM/Halal)',
          headers: ['Metode / Standar', 'Pengertian & Contoh Teknologi/Agen', 'Fungsi / Kunci Ulangan'],
          rows: [
            [
              'Pengawetan Fisik',
              'Pengertian:\nMenghambat mikroba lewat suhu, pengurangan air, atau vakum udara.\nContoh:\nPembekuan (frozen), vacuum pack, pasteurisasi susu, retort pouch, pengeringan.',
              'Kunci:\nPempek beku vakum aman dikirim ke luar pulau 3 hari.',
            ],
            [
              'Pengawetan Kimiawi\n& Biologis',
              'Perbedaan:\n1. Kimiawi Alami: penggaraman (telur asin), gula pekat (manisan), asap (fenol), cuka — menurunkan kadar air bebas (Aw)\n2. Biologis: fermentasi mikroba baik — ragi tempe (Rhizopus) & Lactobacillus',
              'Kunci:\nFermentasi memberi cita rasa khas sekaligus pengawetan alami.',
            ],
            [
              'Kemasan Food Grade &\nSyarat Label Legal',
              'Wadah:\nVacuum pack / standing pouch foil aman pangan.\nKomponen Label Wajib:\nNama produk, komposisi, berat bersih (neto), kode produksi, kedaluwarsa, izin P-IRT/BPOM, dan Halal.',
              'Fungsi:\nMenjaga higienitas dan memenuhi regulasi BPOM RI.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Tujuan & Bentuk Modifikasi Hidangan Khas Daerah',
          detail:
            'Tujuan Utama:\n1. Memperpanjang daya tahan simpan produk kuliner\n2. Meningkatkan nilai gizi dan tampilan modern\n3. Memperluas jangkauan pasar tanpa menghilangkan cita rasa asli daerah',
        },
        {
          heading: 'Bahan Pangan Nabati vs Hewani',
          detail:
            'Sumber Bahan:\n1. Nabati (tumbuhan): ketan, singkong, nangka, kedelai, rempah\n2. Hewani (hewan): daging rendang, ikan bandeng, udang, dan telur',
        },
        {
          heading: 'Teknik Panas Basah vs Panas Kering',
          detail:
            'Perbedaan Teknik:\n1. Panas Basah (media cair/uap): boiling (rebus), steaming (kukus), braising/presto\n2. Panas Kering (tanpa air langsung): frying (goreng), baking (oven), grilling (bakar)',
        },
        {
          heading: 'Pengawetan Fisik, Kimiawi & Biologis',
          detail:
            'Tiga Metode:\n1. Fisik: pembekuan, vacuum pack, pasteurisasi, sterilisasi retort, pengeringan\n2. Kimiawi Alami: garam, gula tinggi, pengasapan, cuka\n3. Biologis: fermentasi memakai ragi atau bakteri asam laktat',
        },
        {
          heading: 'Kemasan Food Grade & Kelengkapan Label',
          detail:
            'Syarat Wajib Label:\n1. Nama produk & komposisi bahan\n2. Berat bersih (neto)\n3. Kode produksi & tanggal kedaluwarsa\n4. Nomor izin edar P-IRT/BPOM serta sertifikat Halal',
        },
      ],
      companionNotes: [
        'Konteks Kuliner Sidoarjo: Bandeng presto/otak-otak bandeng kemasan vakum sterilisasi (retort) serta kerupuk udang dan petis kupang Balongdowo kemasan modern.',
        'Hafal 3 Pengawetan: Fisik (vakum/suhu/kering), Kimiawi (garam/gula/asap/cuka), Biologis (fermentasi mikroba baik).',
      ],
      examples: [
        {
          title: 'Kemasan Pengiriman Jarak Jauh',
          caseText: 'Produsen pempek ingin mengirim paket ke luar pulau dalam waktu tempuh 3 hari.',
          sasKey: 'Dikemas beku kedap udara (frozen vacuum pack) untuk menghambat pertumbuhan bakteri pembusuk.',
        },
        {
          title: 'Kelengkapan Label Kemasan Pangan',
          caseText: 'UMKM mencetak komposisi, berat bersih, kode produksi, tanggal kedaluwarsa, P-IRT, dan logo Halal.',
          sasKey: 'Memenuhi standar keamanan pangan BPOM sekaligus menaikkan kepercayaan konsumen.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 2',
      goldenRuleText:
        'Panas Basah (boil-steam-braise) vs Kering (fry-bake-grill) | Awet: Fisik (vakum/beku), Kimiawi (garam/gula), Biologis (fermentasi) | Label = P-IRT & Kedaluwarsa.',
    },
    {
      id: 'pkwu-bab-3',
      number: 3,
      title: 'Proposal Usaha, Pemasaran 4P, Konsinyasi & Evaluasi Usaha',
      illustrationId: 'pkwu-pemasaran-4p',
      summary:
        'Tahap komersialisasi dan refleksi usaha mencakup penyusunan Business Plan/Proposal Usaha, strategi STP dan bauran 4P, saluran konsinyasi dan digital, harga cost-plus, Laporan Laba-Rugi, serta rasio kelayakan R/C.',
      readingPassage: {
        title: 'Strategi Bauran Pemasaran 4P, Sistem Konsinyasi, dan Evaluasi R/C Ratio',
        source: 'Adaptasi Buku PKWU SMA/MA Kelas XI Kemendikdasmen (Bab Pemasaran & Evaluasi Usaha)',
        excerpt:
          'Dalam menjalankan wirausaha pemula, pemilihan saluran distribusi (Place) seperti sistem konsinyasi (titip jual ke koperasi atau gerai oleh-oleh) sangat membantu menekan biaya sewa toko. Penetapan harga (Price) dengan metode cost-plus pricing menjamin HPP tertutup dengan margin terukur, sementara evaluasi akhir semester menggunakan rasio R/C (Total Penerimaan dibagi Total Biaya) untuk memastikan usaha layak dilanjutkan.',
      },
      visualTables: [
        {
          title: 'Business Plan (Proposal), Strategi STP, Bauran 4P & Sistem Konsinyasi',
          headers: ['Konsep Pemasaran', 'Pengertian, Komponen & Strategi Kunci', 'Contoh Praktis'],
          rows: [
            [
              'Business Plan &\nStrategi STP',
              'Proposal Usaha (CP Desain):\nMemuat latar belakang, visi-misi, analisis SWOT, 6M, rencana produksi & proyeksi BEP.\nStrategi STP:\n1. Segmenting (bagi pasar: demografis, geografis, psikografis)\n2. Targeting (pilih segmen utama)\n3. Positioning (tanamkan citra unik produk)',
              'Contoh:\nKriya perca diposisikan sebagai fesyen etnik ramah lingkungan.',
            ],
            [
              'Bauran 4P:\nProduct & Price',
              'Aspek:\n1. Product: kualitas, desain kemasan, merek & garansi\n2. Price: Cost-Plus Pricing = HPP + (% Margin × HPP) & harga psikologis (Rp19.900)',
              'Contoh Hitung:\nHPP Rp20.000 + margin 35% = Rp27.000/unit.',
            ],
            [
              'Bauran 4P:\nPlace (Konsinyasi) & Promotion',
              'Aspek:\n1. Place & Konsinyasi: titip jual ke toko/koperasi (bayar sebatas barang laku, sisa ditarik kembali)\n2. Promotion: video reels storytelling, sampel, bazar, testimoni jujur',
              'Keunggulan Konsinyasi:\nMenghemat biaya sewa ruko bagi wirausaha pemula.',
            ],
          ],
        },
        {
          title: 'Tabel Evaluasi Keuangan: Laporan Laba-Rugi & R/C Ratio Kelayakan',
          headers: ['Indikator Evaluasi', 'Rumus, Alur Hitung & Kriteria', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Total Penerimaan (TR)',
              'Rumus:\nTR (Total Revenue) = Harga Jual (P) × Jumlah Terjual (Q)\nMakna:\nPendapatan kotor sebelum dikurangi biaya produksi.',
              'Contoh:\nTerjual 100 unit × Rp30.000 = TR Rp3.000.000.',
            ],
            [
              'Laporan Laba-Rugi',
              'Alur Perhitungan:\n1. Penjualan - HPP = Laba Kotor\n2. Laba Kotor - Beban Operasional (listrik, promosi) = Laba Bersih',
              'Contoh:\nLaba kotor Rp1 jt - beban Rp200 rb = Laba Bersih Rp800 rb.',
            ],
            [
              'R/C Ratio\n(Kelayakan Usaha)',
              'Rumus:\nR/C = Total Penerimaan (TR) / Total Biaya (TC)\nKriteria:\n1. R/C > 1 : Untung / Layak dilanjutkan\n2. R/C = 1 : Impas (BEP)\n3. R/C < 1 : Rugi / Perlu evaluasi',
              'Contoh:\nTR Rp3.000.000 / TC Rp2.000.000 = 1,5 (Usaha Layak).',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Business Plan (Proposal Usaha) & Strategi STP (CP/ATP)',
          detail:
            'Perencanaan Usaha:\n1. Proposal Usaha merangkum profil, SWOT, rencana produksi 6M, strategi pemasaran, dan perhitungan BEP\n2. STP: Segmenting (mengelompokkan pasar), Targeting (memilih sasaran), dan Positioning (membangun citra pembeda)',
        },
        {
          heading: 'Bauran Pemasaran 4P (Product, Price, Place, Promotion)',
          detail:
            'Empat Pilar 4P:\n1. Product: mutu, fitur, kemasan & merek\n2. Price: Cost-Plus Pricing dan harga psikologis\n3. Place: saluran distribusi langsung, daring & titip jual\n4. Promotion: iklan digital, storytelling, diskon & sampel',
        },
        {
          heading: 'Sistem Konsinyasi vs Pemasaran Digital',
          detail:
            'Strategi Penjualan:\n1. Konsinyasi: titip jual di toko/koperasi dengan pembayaran hanya atas barang laku sehingga bebas risiko sewa kios\n2. Pemasaran Digital: foto katalog autentik, video pendek reels, dan lokapasar',
        },
        {
          heading: 'Laporan Laba-Rugi & Harga Cost-Plus Pricing',
          detail:
            'Rumus Keuangan:\n1. Harga Jual Cost-Plus = HPP + (% Margin × HPP)\n2. Laba Kotor = Penjualan - HPP\n3. Laba Bersih = Laba Kotor - Beban Usaha',
        },
        {
          heading: 'Rasio Kelayakan R/C Ratio & Etika Bisnis',
          detail:
            'Evaluasi Akhir:\n1. R/C = TR / TC -> layak dilanjutkan bila > 1,0\n2. Etika Bisnis: kejujuran takaran, foto sesuai kondisi asli, dan tindak lanjut umpan balik konsumen',
        },
      ],
      companionNotes: [
        'Konteks UMKM Sidoarjo: Perajin INTIAK Tanggulangin dan sentra oleh-oleh Sukodono memadukan konsinyasi gerai Bandara Juanda dengan promosi reels.',
        'Patokan R/C Ratio: > 1 = Untung/Layak; = 1 = Impas (BEP); < 1 = Rugi.',
      ],
      examples: [
        {
          title: 'Harga Jual Cost-Plus Pricing',
          caseText: 'HPP sekotak klepon modifikasi Rp10.000 dan target markup 40% dari HPP.',
          sasKey: 'Harga Jual = 10.000 + (40% × 10.000) = Rp14.000 per kotak.',
        },
        {
          title: 'Keuntungan Sistem Konsinyasi',
          caseText: 'Siswa menitipkan 30 keripik di koperasi sekolah; akhir pekan laku 24 dan 6 ditarik kembali.',
          sasKey: 'Koperasi membayar sebatas 24 unit terjual sehingga siswa bebas biaya sewa kios.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 3',
      goldenRuleText:
        'Proposal Usaha + STP (Segment-Target-Position) | 4P (Product-Price-Place-Promotion) | Konsinyasi = titip jual | R/C = TR/TC (>1 Layak).',
    },
  ],
  quickReviewPoints: [
    'Limbah bangun datar berdimensi 2D (perca, koran, kulit jagung, sisik); bangun ruang bervolume 3D (botol, kaleng, batok).',
    'Empat elemen PKWU (Observasi, Desain/Proposal, Produksi/Prototipe, Refleksi/Evaluasi), sumber daya 6M, jiwa 10D Bygrave, dan SWOT (S-W internal vs O-T eksternal).',
    'BEP Unit = FC / (P - VC_unit); BEP Rupiah = BEP Unit × P; pastikan mengurangi P dengan biaya variabel PER UNIT.',
    'Modifikasi lauk/pangan daerah memakai bahan nabati-hewani, teknik panas basah/kering, serta pengawetan fisik, kimiawi, dan biologis.',
    'Kemasan food grade wajib memuat komposisi, berat bersih, kode produksi, tanggal kedaluwarsa, P-IRT/BPOM, dan label Halal.',
    'Proposal Usaha + STP + Bauran 4P + Konsinyasi (titip jual) dievaluasi lewat Laporan Laba-Rugi dan R/C Ratio (TR/TC > 1 berarti layak).',
  ],
  coreRules: [
    { title: 'Rumus BEP Unit & Rupiah', formula: 'BEP(Unit) = FC/(P - VC_unit) | BEP(Rp) = BEP(Unit) × P' },
    { title: '6M & Unsur Ergonomis', formula: 'Man-Money-Material-Machine-Method-Market | Guna-Nyaman-Luwes-Aman-Indah' },
    { title: 'Harga Jual (Cost-Plus)', formula: 'Harga Jual = HPP + (% Margin × HPP)' },
    { title: 'R/C Ratio & Laba Bersih', formula: 'R/C = TR / TC (>1 Layak) | Laba Bersih = Laba Kotor - Beban' },
  ],
  sasTips: [
    'Pada hitungan BEP, bagi Biaya Tetap (FC) dengan selisih Harga Jual dan Biaya Variabel PER UNIT (bukan VC total).',
    'Pisahkan SWOT: kendali internal perusahaan = Strength/Weakness; tren atau pesaing dari luar = Opportunity/Threat.',
    'Metode pengawetan jarak jauh tanpa pengawet kimia paling tepat pada soal pangan daerah adalah frozen vacuum pack.',
    'Ingat arti Konsinyasi = titip jual bayar sesuai jumlah yang laku terjual.',
  ],
  officialSources: [
    {
      title: 'Prakarya dan Kewirausahaan: Kerajinan & Pengolahan SMA/MA Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Dessy Rachma Waryanti dkk. & Muktiarni dkk.)',
      description: 'Buku resmi Kurikulum Merdeka (TA 2026–2027) materi kerajinan bahan limbah, proposal usaha, analisis BEP, modifikasi pangan daerah, dan pemasaran.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Badan Pengawas Obat dan Makanan (BPOM RI) — Standar Keamanan Pangan Olahan & Pedoman P-IRT',
      publisher: 'BPOM Republik Indonesia',
      description: 'Pedoman resmi pengolahan pangan higienis, Cara Produksi Pangan yang Baik (CPPB), dan syarat label kemasan makanan.',
      url: 'https://www.pom.go.id',
    },
    {
      title: 'Zenius & Ruang GTK — Modul Ajar PKWU Fase F',
      publisher: 'Zenius.net & Kemendikdasmen RI',
      description: 'Kumpulan rangkuman dan modul ajar PKWU berisi latihan kasus BEP, SWOT, Business Plan, dan R/C Ratio.',
      url: 'https://www.zenius.net',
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
