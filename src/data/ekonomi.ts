import type { Subject } from '../types';

export const ekonomiSubject: Subject = {
  id: 'ekonomi-11',
  code: 'EKO-11',
  name: 'Ekonomi (Peminatan IPS)',
  shortName: 'Ekonomi',
  category: 'Peminatan IPS',
  audioLang: 'id-ID',
  texture: 'mc-tex-gold',
  accentHex: '#b38010',
  bookRef: 'Yeni Fitriani & Aisyah Nurjanah — Ekonomi untuk SMA Kelas XI (Kemendikbudristek)',
  description:
    'Mempelajari Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS, Koperasi & perhitungan SHU), Pendapatan Nasional (PDB, PNB, NNP, NNI, PI, DI, 3 pendekatan perhitungan, pendapatan per kapita & Koefisien Gini), Ketenagakerjaan (TPAK, pengangguran, sistem upah), serta Teori Uang, Indeks Harga & Inflasi.',
  chapters: [
    {
      id: 'eko-bab-1',
      number: 1,
      title: 'Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS & Koperasi)',
      illustrationId: 'eko-badan-usaha-shu',
      summary:
        'Perekonomian Indonesia menggerakkan tiga pelaku utama (BUMN/BUMD, BUMS, dan Koperasi sebagai sokoguru perekonomian berdasar Pasal 33 UUD NRI 1945) beserta manajemen perusahaan dan perhitungan Sisa Hasil Usaha (SHU).',
      readingPassage: {
        title: 'Bacaan Kontekstual: "Koperasi Perajin Tas Tanggulangin & Peran BUMD Jawa Timur"',
        source: 'Adaptasi Buku Ekonomi Kelas XI Kemendikbudristek (Yeni Fitriani & Aisyah Nurjanah)',
        excerpt:
          'Di sentra kerajinan kulit Tanggulangin, Sidoarjo, banyak perajin menggabungkan kekuatan permodalan dan pemasaran melalui Koperasi Usaha Mikro agar memperoleh bahan baku kulit dengan harga terjangkau. Sesuai UU No. 25 Tahun 1992, pemegang kekuasaan tertinggi koperasi adalah Rapat Anggota dan keuntungan (SHU) dibagikan adil berdasar jasa modal serta jasa usaha anggota.',
      },
      numberedPoints: [
        {
          heading: 'BUMN (Perum dan Persero) serta BUMD',
          detail:
            'Menurut UU No. 19 Tahun 2003, BUMN terbagi menjadi Perusahaan Perseroan (Persero, modal terbagi atas saham minimal 51% milik negara dan berorientasi profit) dan Perusahaan Umum (Perum, seluruh modal milik negara tanpa saham, mengutamakan layanan publik seperti Perum Bulog). BUMD dikelola pemerintah daerah.',
        },
        {
          heading: 'BUMS: Firma, CV, dan Perseroan Terbatas (PT)',
          detail:
            'Badan Usaha Milik Swasta mencakup Perusahaan Perseorangan, Firma (persekutuan dengan tanggung jawab sekutu tak terbatas), CV (Comanditaire Vennootschap dengan sekutu aktif/komplementer dan sekutu pasif/komanditer), serta PT (modal saham, tanggung jawab terbatas pada modal disetor).',
        },
        {
          heading: 'Prinsip dan Perangkat Organisasi Koperasi (UU No. 25 Tahun 1992)',
          detail:
            'Perangkat organisasi koperasi terdiri atas Rapat Anggota (kekuasaan tertinggi), Pengurus, dan Pengawas. Prinsip koperasi meliputi keanggotaan sukarela-terbuka, pengelolaan demokratis (1 anggota 1 suara), pembagian SHU adil sesuai jasa usaha, serta kemandirian.',
        },
        {
          heading: 'Rumus Menghitung SHU Anggota Koperasi',
          detail:
            'SHU anggota = Jasa Modal (JMA) + Jasa Usaha/Anggota (JUA). JMA = (Simpanan Anggota / Total Simpanan Koperasi) × Bagian SHU Jasa Modal. JUA = (Transaksi/Pembelian Anggota / Total Transaksi Koperasi) × Bagian SHU Jasa Usaha.',
        },
        {
          heading: 'Fungsi Manajemen POAC (George R. Terry)',
          detail:
            'Pengelolaan badan usaha memerlukan Planning (perencanaan), Organizing (pengorganisasian), Actuating (penggerakan/pelaksanaan), dan Controlling (pengawasan).',
        },
        {
          heading: 'Unsur Manajemen (6M) & Tingkatan Manajemen',
          detail:
            'Operasional badan usaha menggerakkan 6M: Man (manusia), Money (uang), Material (bahan baku), Machine (mesin), Method (metode kerja), dan Market (pasar). Struktur manajer terbagi atas Top Management (Direksi/CEO penentu kebijakan strategis), Middle Management (Kepala Divisi), dan Lower/Supervisory Management (Mandor/Supervisor).',
        },
      ],
      companionNotes: [
        'Contoh Nyata di Sidoarjo: Perumda Delta Tirta Sidoarjo merupakan BUMD penyedia air bersih milik Pemkab Sidoarjo, sedangkan PT Kereta Api Indonesia (Persero) yang melayani jalur komuter Sidoarjo–Surabaya adalah BUMN Persero dengan modal saham.',
        'Pada soal hitungan SHU Koperasi, periksa dua komponen terpisah: Jasa Modal (proporsi simpanan anggota) + Jasa Usaha/Pembelian (proporsi transaksi anggota).',
      ],
      visualTables: [
        {
          title: 'Perbandingan Karakteristik BUMN, BUMS, dan Koperasi',
          headers: ['Bentuk Usaha', 'Kepemilikan Modal', 'Tujuan Utama', 'Tanggung Jawab'],
          rows: [
            ['BUMN Persero', 'Negara >= 51% (saham)', 'Layanan publik & mencari laba', 'Terbatas sebesar modal saham'],
            ['BUMN Perum', '100% milik negara', 'Kemanfaatan umum (public utility)', 'Oleh negara sebagai pemilik tunggal'],
            ['BUMS CV', 'Sekutu aktif & pasif', 'Keuntungan usaha swasta', 'Aktif: tak terbatas; Pasif: sebatas modal'],
            ['Koperasi', 'Simpanan Pokok & Wajib anggota', 'Kesejahteraan anggota & masyarakat', 'Demokratis via Rapat Anggota (RAP)'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menghitung SHU Anggota Koperasi',
          caseText:
            'Total SHU Koperasi Rp40.000.000 (Jasa Modal 25% = Rp10 jt; Jasa Pembelian 30% = Rp12 jt). Total simpanan koperasi Rp100 jt dan total penjualan Rp240 jt. Budi memiliki simpanan Rp2 jt dan berbelanja Rp6 jt.',
          sasKey:
            'JMA Budi = (2/100)×10 jt = Rp200.000. JUA Budi = (6/240)×12 jt = Rp300.000. Total SHU Budi = Rp500.000.',
        },
        {
          title: 'Membedakan Sekutu Komanditer dan Komplementer pada CV',
          caseText:
            'Dalam sebuah CV, Andi hanya menyetor dana Rp100 juta tanpa ikut mengurus operasional sehari-hari.',
          sasKey:
            'Andi berperan sebagai sekutu pasif (komanditer) yang tanggung jawabnya hanya sebatas modal Rp100 juta yang disetorkan.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Kekuasaan Tertinggi Koperasi = Rapat Anggota. SHU Anggota = (Simpanan/Total Simpanan × %Jasa Modal × SHU) + (Belanja/Total Omzet × %Jasa Usaha × SHU).',
    },
    {
      id: 'eko-bab-2',
      number: 2,
      title: 'Pendapatan Nasional & Kesenjangan Distribusi Pendapatan',
      illustrationId: 'eko-pendapatan-nasional',
      summary:
        'Pendapatan nasional mengukur kinerja ekonomi makro suatu negara melalui enam konsep turunan (PDB hingga DI), tiga pendekatan penghitungan, pendapatan per kapita, serta ketimpangan distribusi pendapatan (Kurva Lorenz & Koefisien Gini).',
      readingPassage: {
        title: 'Bacaan Ekonomi Makro: "Struktur Industri Pengolahan & PDRB Kabupaten Sidoarjo"',
        source: 'Adaptasi Buku Ekonomi Kelas XI & Data Makro BPS Kabupaten Sidoarjo',
        excerpt:
          'Sebagaimana Produk Domestik Bruto (PDB) di tingkat nasional, di tingkat kabupaten diukur Produk Domestik Regional Bruto (PDRB) berdasarkan nilai tambah seluruh sektor—di Kabupaten Sidoarjo didominasi industri pengolahan, perdagangan, serta perikanan tambak. Untuk menilai pemerataan hasilnya kepada masyarakat digunakan Indeks Gini dan Kurva Lorenz.',
      },
      numberedPoints: [
        {
          heading: 'Tiga Pendekatan Perhitungan Pendapatan Nasional',
          detail:
            '1) Pendekatan Produksi: Y = Sigma(P × Q) nilai tambah (value added) seluruh sektor untuk mencegah penghitungan ganda. 2) Pendekatan Pendapatan: Y = w (upah) + r (sewa) + i (bunga) + p (laba). 3) Pendekatan Pengeluaran: Y = C (konsumsi) + I (investasi) + G (belanja pemerintah) + (X - M) ekspor neto.',
        },
        {
          heading: 'Konsep PDB (GDP) vs PNB (GNP)',
          detail:
            'PDB (Produk Domestik Bruto) menghitung seluruh produksi barang/jasa di dalam batas wilayah negara (termasuk WNA di dalam negeri). PNB (Produk Nasional Bruto) menghitung produksi warga negara (WNI di dalam maupun luar negeri): PNB = PDB + Pendapatan Faktor Neto dari Luar Negeri (atau PDB - Pendapatan WNA di dalam negeri + Pendapatan WNI di luar negeri).',
        },
        {
          heading: 'Rantai Penurunan Konsep NNP -> NNI -> PI -> DI',
          detail:
            'NNP = PNB - Penyusutan (Depresiasi). NNI = NNP - Pajak Tidak Langsung + Subsidi. PI = NNI + Transfer Payment - (Laba Ditahan + Iuran Asuransi + Jaminan Sosial + Pajak Perseroan). DI (Disposable Income) = PI - Pajak Langsung (seperti PPh).',
        },
        {
          heading: 'Pendapatan Per Kapita (IPC)',
          detail:
            'IPC = PDB (atau PNB) / Jumlah Penduduk. Digunakan membandingkan tingkat kemakmuran rata-rata antarnegara, meskipun belum mencerminkan pemerataan pendapatan.',
        },
        {
          heading: 'Kurva Lorenz & Indeks/Koefisien Gini',
          detail:
            'Koefisien Gini (G) bernilai 0 hingga 1. G < 0,30 = ketimpangan rendah; 0,30 <= G <= 0,50 = ketimpangan sedang; G > 0,50 = ketimpangan tinggi. Semakin cembung Kurva Lorenz menjauhi garis diagonal, semakin timpang distribusi pendapatan.',
        },
        {
          heading: 'Kriteria Ketimpangan Pendapatan Bank Dunia',
          detail:
            'Bank Dunia mengukur ketimpangan dari porsi pendapatan nasional yang dinikmati oleh 40% kelompok penduduk termiskin: < 12% berarti ketimpangan TINGGI, 12%–17% berarti ketimpangan SEDANG, dan > 17% berarti ketimpangan RENDAH.',
        },
      ],
      companionNotes: [
        'Jebakan Soal PDB Pendekatan Produksi: Jangan pernah menjumlahkan harga barang setengah jadi dengan barang jadi sekaligus; gunakan hanya NILAI TAMBAH (value added) pada setiap tahap produksi untuk menghindari penghitungan ganda (double counting).',
        'Hafalkan batas Rasio Gini: < 0,30 (rendah/merata), 0,30–0,50 (sedang), > 0,50 (tinggi/timpang).',
      ],
      visualTables: [
        {
          title: 'Alur Formula Konsep Pendapatan Nasional',
          headers: ['Tahap Konsep', 'Formula Matematis Baku', 'Catatan Penting'],
          rows: [
            ['PNB (GNP)', 'PDB + Pendapatan Neto Luar Negeri', 'Berbasis kewarganegaraan (WNI)'],
            ['NNP', 'PNB - Penyusutan (Depresiasi)', 'Produk Nasional Neto'],
            ['NNI', 'NNP - Pajak Tidak Langsung + Subsidi', 'Pendapatan Nasional Neto'],
            ['PI', 'NNI + Transfer Payment - (Laba Ditahan + Iuran Sosial + Pajak Perseroan)', 'Pendapatan Perseorangan'],
            ['DI', 'PI - Pajak Langsung', 'Pendapatan siap dibelanjakan / ditabung'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menghitung Pendapatan Nasional Pendekatan Pengeluaran',
          caseText:
            'Konsumsi C = Rp1.200 T, Investasi I = Rp450 T, Belanja Pemerintah G = Rp350 T, Ekspor X = Rp280 T, Impor M = Rp230 T.',
          sasKey:
            'Y = C + I + G + (X - M) = 1.200 + 450 + 350 + (280 - 230) = Rp2.050 Triliun.',
        },
        {
          title: 'Menafsirkan Koefisien Gini',
          caseText:
            'Negara A memiliki Koefisien Gini 0,26 sedangkan Negara B memiliki Koefisien Gini 0,54.',
          sasKey:
            'Distribusi pendapatan Negara A jauh lebih merata (ketimpangan rendah < 0,30), sedangkan Negara B mengalami ketimpangan tinggi (> 0,50).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Pengeluaran: Y = C + I + G + (X-M). Urutan turunan: PDB -> PNB -> (-Depresiasi) NNP -> (-Pajak Tdk Lgsg) NNI -> (+Transfer - Potongan) PI -> (-Pajak Lgsg) DI.',
    },
    {
      id: 'eko-bab-3',
      number: 3,
      title: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      illustrationId: 'eko-inflasi-tenagakerja',
      summary:
        'Ketenagakerjaan membedakan angkatan kerja dan bukan angkatan kerja beserta jenis pengangguran, sedangkan kebijakan moneter menjaga nilai uang dan mengendalikan inflasi yang diukur melalui indeks harga (IHK, Laspeyres, Paasche).',
      readingPassage: {
        title: 'Bacaan Moneter & Tenaga Kerja: "Menjaga Daya Beli & Serapan Kerja Daerah Industri"',
        source: 'Buku Paket Ekonomi Kelas XI Kemendikbudristek & Edukasi Bank Indonesia',
        excerpt:
          'Kawasan industri Buduran, Waru, dan Gedangan di Sidoarjo menyerap puluhan ribu tenaga kerja terampil. Ketika otomasi pabrik menggantikan tenaga manual, pekerja tanpa keterampilan baru berisiko mengalami pengangguran struktural. Di sisi lain, kenaikan harga bahan pokok diukur lewat Indeks Harga Konsumen (IHK) untuk merumuskan kebijakan moneter Bank Indonesia.',
      },
      numberedPoints: [
        {
          heading: 'Struktur Penduduk Usia Kerja & TPAK',
          detail:
            'Penduduk usia kerja (15 tahun ke atas) terbagi menjadi Angkatan Kerja (bekerja + menganggur yang aktif mencari kerja) dan Bukan Angkatan Kerja (pelajar, mahasiswa, ibu rumah tangga, pensiunan). TPAK = (Angkatan Kerja / Penduduk Usia Kerja) × 100%. Tingkat Pengangguran = (Jumlah Penganggur / Angkatan Kerja) × 100%.',
        },
        {
          heading: 'Jenis-Jenis Pengangguran & Cara Mengatasinya',
          detail:
            'Pengangguran Struktural (perubahan struktur ekonomi/teknologi), Siklikal/Konjungtur (resesi ekonomi), Friksional (kesenjangan informasi/pencarian kerja baru), dan Musiman (jeda musim tanam/wisata).',
        },
        {
          heading: 'Teori Kuantitas Uang (Irving Fisher)',
          detail:
            'Dirumuskan M × V = P × T, di mana M = jumlah uang beredar, V = kecepatan peredaran uang, P = tingkat harga umum, dan T = volume transaksi barang/jasa. Bila V dan T konstan, pertambahan M berbanding lurus menaikkan harga P.',
        },
        {
          heading: 'Indeks Harga Laspeyres (IL) dan Paasche (IP)',
          detail:
            'Indeks Laspeyres menggunakan bobot kuantitas tahun dasar (Qo): IL = [Sigma(Pn × Qo) / Sigma(Po × Qo)] × 100. Indeks Paasche memakai bobot kuantitas tahun berjalan (Qn): IP = [Sigma(Pn × Qn) / Sigma(Po × Qn)] × 100.',
        },
        {
          heading: 'Laju Inflasi & Kebijakan Pengendaliannya',
          detail:
            'Laju Inflasi = [(IHK_t - IHK_t-1) / IHK_t-1] × 100%. Tingkat keparahan: Ringan (<10%/tahun), Sedang (10–30%), Berat (30–100%), Hiperinflasi (>100%). Dikendalikan lewat Kebijakan Moneter Kontraktif Bank Sentral (naikkan BI Rate/suku bunga, jual SBI, naikkan Giro Wajib Minimum) dan Kebijakan Fiskal (naikkan pajak, hemat belanja).',
        },
        {
          heading: 'Penyebab Inflasi (Demand-Pull vs Cost-Push) & Sistem Upah',
          detail:
            'Demand-pull inflation dipicu lonjakan permintaan agregat, sedangkan Cost-push inflation dipicu kenaikan biaya produksi (BBM, upah, bahan baku). Dalam ketenagakerjaan dikenal sistem upah menurut waktu, satuan hasil (output unit), dan upah borongan proyek.',
        },
      ],
      companionNotes: [
        'Bekal Ketenagakerjaan Jawa Timur: Siswa SMA (15 tahun ke atas) yang masih sekolah penuh waktu dan belum mencari kerja digolongkan sebagai BUKAN Angkatan Kerja (bukan pengangguran terbuka).',
        'Ingat arah Kebijakan Moneter Kontraktif saat Inflasi: BI menarik kelebihan uang beredar dengan MENJUAL SBN/SBI, MENAIKKAN BI Rate, dan MENAIKKAN Giro Wajib Minimum.',
      ],
      visualTables: [
        {
          title: 'Instrumen Kebijakan Moneter Bank Indonesia Mengatasi Inflasi vs Deflasi',
          headers: ['Instrumen Moneter', 'Saat Terjadi Inflasi (Uang Berlebih)', 'Saat Terjadi Deflasi / Resesi'],
          rows: [
            ['Suku Bunga (Diskonto / BI Rate)', 'Dinaikkan agar masyarakat menabung', 'Diturunkan untuk dorong kredit investasi'],
            ['Operasi Pasar Terbuka (OPT)', 'Menjual surat berharga (SBI/SBN)', 'Membeli kembali surat berharga dari pasar'],
            ['Giro Wajib Minimum (Cash Ratio)', 'Dinaikkan agar kredit bank berkurang', 'Diturunkan agar bank bisa salurkan kredit'],
            ['Kredit Selektif & Imbauan Moral', 'Memperketat syarat pemberian kredit', 'Melonggarkan syarat kredit produktif'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menghitung Laju Inflasi dari IHK',
          caseText:
            'IHK tahun 2024 tercatat 110 dan IHK tahun 2025 menjadi 115,5.',
          sasKey:
            'Laju Inflasi = [(115,5 - 110) / 110] × 100% = (5,5 / 110) × 100% = 5% (termasuk kategori inflasi ringan).',
        },
        {
          title: 'Penerapan Persamaan Fisher MV = PT',
          caseText:
            'Jumlah uang beredar M = Rp40 miliar, kecepatan V = 5 kali, volume transaksi T = 100 juta unit.',
          sasKey:
            'P = (M × V) / T = (40.000.000.000 × 5) / 100.000.000 = Rp2.000 per unit.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Laspeyres = pembobot Qo (tahun dasar). Paasche = pembobot Qn (tahun berjalan). Inflasi = [(IHK_n - IHK_n-1)/IHK_n-1]×100%. Atasi Inflasi = Moneter Ketat (naikkan suku bunga, jual SBI).',
    },
  ],
  quickReviewPoints: [
    'Perum memiliki modal seluruhnya dari negara dan tidak terbagi atas saham; Persero memiliki saham minimal 51% milik negara.',
    'Rapat Anggota adalah pemegang kekuasaan tertinggi koperasi; SHU dibagi berdasarkan jasa modal dan jasa usaha anggota.',
    'Pendapatan Nasional Pendekatan Pengeluaran: Y = C + I + G + (X - M); Pendekatan Pendapatan: Y = w + r + i + p.',
    'Disposable Income (DI) diperoleh dari Personal Income (PI) dikurangi Pajak Langsung.',
    'Pelajar, mahasiswa, dan ibu rumah tangga yang tidak bekerja dan tidak mencari kerja termasuk Bukan Angkatan Kerja.',
    'Untuk meredam inflasi tinggi, Bank Sentral menaikkan suku bunga acuan, menaikkan giro wajib minimum, dan menjual surat berharga.',
  ],
  coreRules: [
    { title: 'SHU Anggota Koperasi', formula: 'SHU = Jasa Modal (simpanan) + Jasa Usaha (transaksi)' },
    { title: 'Pendekatan Pengeluaran', formula: 'Y = C + I + G + (X - M)' },
    { title: 'Teori Kuantitas Fisher', formula: 'M × V = P × T' },
    { title: 'Indeks Laspeyres & Inflasi', formula: 'IL = [Sigma(Pn*Qo)/Sigma(Po*Qo)]*100 | Inf = (IHK1-IHK0)/IHK0*100%' },
  ],
  sasTips: [
    'Saat menghitung PNB dari PDB, perhatikan kalimat soal: tambahkan pendapatan WNI di luar negeri dan kurangkan pendapatan WNA di dalam negeri.',
    'Pada perhitungan Laspeyres (Qo) vs Paasche (Qn), ingat huruf "O" = Old/dasar, "n" = new/berjalan.',
    'Bedakan pengangguran Friksional (sementara pindah kerja/baru lulus) dengan Struktural (perubahan keterampilan/mesin industri).',
    'Pastikan memahami arah kebijakan moneter: jika uang beredar terlalu banyak (inflasi), Bank Sentral menarik uang (jual SBI, naikkan bunga & cash ratio).',
  ],
  officialSources: [
    {
      title: 'Ekonomi untuk SMA Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Yeni Fitriani & Aisyah Nurjanah)',
      description: 'Buku teks siswa resmi Kurikulum Merdeka materi Badan Usaha, Pendapatan Nasional, Ketenagakerjaan, dan Inflasi.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Bank Indonesia — Edukasi Inflasi, Kebijakan Moneter & Sistem Pembayaran',
      publisher: 'Bank Indonesia (BI)',
      description: 'Data resmi instrumen moneter BI Rate, inflasi IHK, dan teori stabilitas moneter.',
      url: 'https://www.bi.go.id',
    },
    {
      title: 'Badan Pusat Statistik (BPS) — Statistik PDB, Gini Ratio & Ketenagakerjaan',
      publisher: 'BPS Republik Indonesia',
      description: 'Rujukan konsep resmi PDB, tingkat pengangguran terbuka, TPAK, dan IHK nasional.',
      url: 'https://www.bps.go.id',
    },
    {
      title: 'BPS Kabupaten Sidoarjo — PDRB, Ketenagakerjaan & UMKM Daerah',
      publisher: 'Badan Pusat Statistik Kabupaten Sidoarjo',
      description: 'Data riil ekonomi makro dan ketenagakerjaan Kabupaten Sidoarjo sebagai bahan latihan analisis.',
      url: 'https://sidoarjokab.bps.go.id',
    },
  ],
  questions: [
    {
      id: 'eko-q1',
      chapterId: 'eko-bab-1',
      chapterTitle: 'Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS & Koperasi)',
      prompt: 'Perbedaan mendasar antara BUMN berbentuk Perusahaan Umum (Perum) dengan Perusahaan Perseroan (Persero) menurut UU No. 19 Tahun 2003 adalah ....',
      options: [
        'Modal Perum tidak terbagi atas saham, sedangkan Persero berbentuk saham',
        'Perum dikelola murni oleh swasta asing, sedangkan Persero oleh pemda',
        'Persero dilarang mencari keuntungan usaha, sedangkan Perum bebas dividen',
        'Seluruh karyawan Perum berstatus anggota koperasi tingkat nasional',
      ],
      correctIndex: 0,
      explanation: 'Modal Perum dimiliki seluruhnya oleh negara dan tidak terbagi atas saham, sementara Persero berbentuk PT dengan modal terbagi atas saham (minimal 51% milik negara).',
    },
    {
      id: 'eko-q2',
      chapterId: 'eko-bab-1',
      chapterTitle: 'Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS & Koperasi)',
      prompt: 'Dalam struktur badan usaha Persekutuan Komanditer (CV), sekutu yang hanya menyetorkan modal dan bertanggung jawab sebatas modal tersebut tanpa ikut mengelola perusahaan disebut ....',
      options: [
        'Sekutu komplementer',
        'Sekutu komanditer',
        'Dewan komisaris',
        'Direktur utama',
      ],
      correctIndex: 1,
      explanation: 'Sekutu pasif atau komanditer menyertakan modal saja dan memiliki tanggung jawab terbatas sebesar modal yang disetor, sedangkan pengelola penuh adalah sekutu aktif/komplementer.',
    },
    {
      id: 'eko-q3',
      chapterId: 'eko-bab-1',
      chapterTitle: 'Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS & Koperasi)',
      prompt: 'Pemegang kekuasaan tertinggi dalam tata kelola organisasi Koperasi di Indonesia berdasarkan UU Nomor 25 Tahun 1992 adalah ....',
      options: [
        'Ketua Pengurus Harian',
        'Badan Pengawas Daerah',
        'Rapat Anggota',
        'Kementerian Koperasi',
      ],
      correctIndex: 2,
      explanation: 'Pasal 21 & 22 UU No. 25 Tahun 1992 menegaskan bahwa Rapat Anggota merupakan pemegang kekuasaan tertinggi dalam koperasi yang menetapkan AD/ART, pengurus, dan pembagian SHU.',
    },
    {
      id: 'eko-q4',
      chapterId: 'eko-bab-1',
      chapterTitle: 'Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS & Koperasi)',
      prompt: 'Koperasi Sekolah "Tunas Mandiri" membukukan SHU Rp20.000.000 dengan alokasi Jasa Modal 20% dan Jasa Usaha 25%. Jika total simpanan anggota Rp40.000.000 dan total omzet penjualan Rp100.000.000, berapakah SHU yang diterima Sinta jika simpanannya Rp1.000.000 dan pembeliannya Rp2.000.000?',
      options: ['Rp150.000', 'Rp250.000', 'Rp300.000', 'Rp200.000'],
      correctIndex: 3,
      explanation: 'Alokasi Jasa Modal = 20% × 20 jt = 4 jt; Jasa Usaha = 25% × 20 jt = 5 jt. JMA Sinta = (1/40) × 4 jt = Rp100.000. JUA Sinta = (2/100) × 5 jt = Rp100.000. Total SHU = Rp200.000.',
    },
    {
      id: 'eko-q5',
      chapterId: 'eko-bab-1',
      chapterTitle: 'Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS & Koperasi)',
      prompt: 'Seorang manajer perusahaan membagi tugas karyawan ke dalam divisi pemasaran, keuangan, dan produksi serta menetapkan alur wewenang yang jelas. Fungsi manajemen menurut George R. Terry yang sedang dijalankan adalah ....',
      options: ['Organizing', 'Planning', 'Controlling', 'Evaluating'],
      correctIndex: 0,
      explanation: 'Mengelompokkan tugas, sumber daya, dan struktur wewenang termasuk fungsi Organizing (pengorganisasian).',
    },
    {
      id: 'eko-q6',
      chapterId: 'eko-bab-1',
      chapterTitle: 'Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS & Koperasi)',
      prompt: 'Prinsip demokrasi ekonomi dalam koperasi tercermin dari ketentuan pengambilan suara saat Rapat Anggota Tahunan yaitu ....',
      options: [
        'Suara anggota ditentukan oleh besarnya jumlah simpanan sukarela',
        'Setiap anggota memiliki hak satu suara tanpa memandang besar modal',
        'Hanya ketua dan bendahara yang berhak memilih pengurus baru',
        'Anggota yang jarang berbelanja kehilangan hak bicara di rapat',
      ],
      correctIndex: 1,
      explanation: 'Prinsip koperasi adalah pengelolaan dilakukan secara demokratis dengan asas "one member, one vote" (satu anggota satu suara), berbeda dengan PT yang berbasis jumlah saham.',
    },
    {
      id: 'eko-q7',
      chapterId: 'eko-bab-1',
      chapterTitle: 'Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS & Koperasi)',
      prompt: 'Peran utama Badan Usaha Milik Daerah (BUMD) seperti PDAM atau Bank Pembangunan Daerah bagi perekonomian provinsi atau kabupaten/kota adalah ....',
      options: [
        'Mengambil alih seluruh usaha mikro milik warga setempat',
        'Menghapus kewajiban pemerintah daerah menyusun anggaran belanja',
        'Menyediakan layanan publik sekaligus menyumbang Pendapatan Asli Daerah',
        'Mengatur nilai tukar rupiah terhadap mata uang asing secara mandiri',
      ],
      correctIndex: 2,
      explanation: 'BUMD bertujuan melayani kebutuhan masyarakat daerah (air bersih, transportasi, perbankan) sekaligus menjadi sumber Pendapatan Asli Daerah (PAD).',
    },
    {
      id: 'eko-q8',
      chapterId: 'eko-bab-1',
      chapterTitle: 'Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS & Koperasi)',
      prompt: 'Dalam rangka menghindari penguasaan cabang produksi penting yang menyangkut hajat hidup orang banyak oleh monopoli swasta, Pasal 33 ayat (2) UUD NRI 1945 mengamanatkan agar sektor tersebut ....',
      options: [
        'Diserahkan seluruhnya kepada investor luar negeri',
        'Ditutup operasionalnya agar tidak menimbulkan utang',
        'Dikelola secara bebas tanpa regulasi pemerintah pusat',
        'Dikuasai oleh negara untuk sebesar-besar kemakmuran rakyat',
      ],
      correctIndex: 3,
      explanation: 'Pasal 33 ayat (2) menyatakan cabang-cabang produksi yang penting bagi negara dan menguasai hajat hidup orang banyak dikuasai oleh negara (diwujudkan melalui BUMN).',
    },
    {
      id: 'eko-q9',
      chapterId: 'eko-bab-2',
      chapterTitle: 'Pendapatan Nasional & Kesenjangan Distribusi Pendapatan',
      prompt: 'Perhatikan tabel komponen pendapatan nasional Negara Makmur berikut (dalam miliar rupiah) untuk menghitung Pendapatan Nasional dengan pendekatan pengeluaran.',
      questionTable: {
        title: 'Komponen Ekonomi Makro Negara Makmur',
        headers: ['Komponen', 'Nilai (Miliar Rp)'],
        rows: [
          ['Konsumsi Rumah Tangga (C)', '1.500'],
          ['Investasi Swasta (I)', '600'],
          ['Pengeluaran Pemerintah (G)', '450'],
          ['Ekspor (X)', '320'],
          ['Impor (M)', '270'],
          ['Sewa Tanah (r)', '180'],
        ],
      },
      options: [
        'Rp2.600 miliar',
        'Rp2.780 miliar',
        'Rp2.550 miliar',
        'Rp2.870 miliar',
      ],
      correctIndex: 0,
      explanation: 'Pendekatan pengeluaran: Y = C + I + G + (X - M) = 1.500 + 600 + 450 + (320 - 270) = 2.550 + 50 = Rp2.600 miliar. Sewa (r) tidak dijumlahkan karena termasuk komponen pendekatan pendapatan.',
    },
    {
      id: 'eko-q10',
      chapterId: 'eko-bab-2',
      chapterTitle: 'Pendapatan Nasional & Kesenjangan Distribusi Pendapatan',
      prompt: 'Mengapa perhitungan pendapatan nasional menggunakan pendekatan produksi hanya menjumlahkan nilai tambah (value added) di setiap tahap produksi, bukan nilai total penjualan barang akhir dan barang antara?',
      options: [
        'Agar angka PDB negara terlihat jauh lebih kecil dari negara tetangga',
        'Untuk mencegah terjadinya penghitungan ganda atas bahan baku yang sama',
        'Karena sektor pertanian tidak pernah menghasilkan barang setengah jadi',
        'Supaya perusahaan swasta terbebas dari pencatatan pajak tahunan',
      ],
      correctIndex: 1,
      explanation: 'Jika nilai kapas, benang, kain, dan baju dijumlahkan mentah seluruhnya, kapas akan terhitung berkali-kali (double counting). Maka hanya nilai tambah tiap tahap yang dijumlahkan.',
    },
    {
      id: 'eko-q11',
      chapterId: 'eko-bab-2',
      chapterTitle: 'Pendapatan Nasional & Kesenjangan Distribusi Pendapatan',
      prompt: 'Diketahui PDB Indonesia tahun 2025 sebesar Rp21.000 T, pendapatan faktor produksi WNA di Indonesia Rp950 T, dan pendapatan WNI di luar negeri Rp450 T. Besar Produk Nasional Bruto (PNB) Indonesia adalah ....',
      options: ['Rp21.500 T', 'Rp22.400 T', 'Rp20.500 T', 'Rp19.600 T'],
      correctIndex: 2,
      explanation: 'PNB = PDB + Pendapatan WNI di luar negeri - Pendapatan WNA di dalam negeri = 21.000 + 450 - 950 = Rp20.500 Triliun.',
    },
    {
      id: 'eko-q12',
      chapterId: 'eko-bab-2',
      chapterTitle: 'Pendapatan Nasional & Kesenjangan Distribusi Pendapatan',
      prompt: 'Perhatikan data perhitungan turunan pendapatan nasional (dalam miliar): PNB = 5.200, Penyusutan = 300, Pajak Tidak Langsung = 250, Subsidi = 50, Laba Ditahan = 120, Iuran Jaminan Sosial = 80, Transfer Payment = 150, dan Pajak Langsung = 200. Besar Disposable Income (DI) adalah ....',
      options: ['Rp4.700 miliar', 'Rp4.850 miliar', 'Rp4.450 miliar', 'Rp4.650 miliar'],
      correctIndex: 2,
      explanation: 'NNP = 5.200 - 300 = 4.900. NNI = 4.900 - 250 + 50 = 4.700. PI = 4.700 + 150 - (120 + 80) = 4.650. Lalu DI = PI - Pajak Langsung = 4.650 - 200 = Rp4.450 miliar.',
    },
    {
      id: 'eko-q13',
      chapterId: 'eko-bab-2',
      chapterTitle: 'Pendapatan Nasional & Kesenjangan Distribusi Pendapatan',
      prompt: 'Perhatikan tabel PDB dan jumlah penduduk empat negara berikut untuk menentukan pendapatan per kapita tertinggi.',
      questionTable: {
        title: 'Perbandingan PDB dan Populasi Empat Negara',
        headers: ['Negara', 'PDB (Juta USD)', 'Jumlah Penduduk (Juta Jiwa)'],
        rows: [
          ['Alfa', '480.000', '120'],
          ['Beta', '360.000', '60'],
          ['Gamma', '500.000', '200'],
          ['Delta', '240.000', '48'],
        ],
      },
      options: [
        'Negara Beta dengan pendapatan per kapita USD 6.000',
        'Negara Gamma karena memiliki total PDB terbesar',
        'Negara Delta dengan pendapatan per kapita USD 5.500',
        'Negara Alfa dengan pendapatan per kapita USD 4.500',
      ],
      correctIndex: 0,
      explanation: 'IPC = PDB / Penduduk: Alfa = 4.000, Beta = 360.000/60 = 6.000, Gamma = 2.500, Delta = 5.000. Tertinggi adalah Negara Beta sebesar USD 6.000.',
    },
    {
      id: 'eko-q14',
      chapterId: 'eko-bab-2',
      chapterTitle: 'Pendapatan Nasional & Kesenjangan Distribusi Pendapatan',
      prompt: 'Apabila Koefisien Gini suatu negara bergerak turun dari 0,44 menjadi 0,28 dalam lima tahun terakhir, makna ekonomi yang terjadi adalah ....',
      options: [
        'Ketimpangan distribusi pendapatan semakin melebar',
        'Pemerataan distribusi pendapatan masyarakat membaik',
        'Jumlah penduduk usia produktif menurun drastis',
        'Tingkat inflasi nasional melampaui seratus persen',
      ],
      correctIndex: 1,
      explanation: 'Semakin mendekati 0, nilai Koefisien Gini menunjukkan distribusi pendapatan semakin merata (ketimpangan mengecil ke kategori rendah < 0,30).',
    },
    {
      id: 'eko-q15',
      chapterId: 'eko-bab-2',
      chapterTitle: 'Pendapatan Nasional & Kesenjangan Distribusi Pendapatan',
      prompt: 'Pada grafik Kurva Lorenz, apabila kurva melengkung sangat jauh menjauhi garis diagonal kemerataan sempurna, keadaan tersebut menggambarkan ....',
      options: [
        'Seluruh penduduk menerima pendapatan yang persis sama',
        'Pendapatan per kapita otomatis meningkat dua kali lipat',
        'Kesenjangan pembagian pendapatan antargolongan sangat tinggi',
        'Pajak langsung telah dihapus oleh pemerintah pusat',
      ],
      correctIndex: 2,
      explanation: 'Garis diagonal melambangkan kemerataan absolut (Gini = 0). Semakin lebar jarak antara garis diagonal dengan Kurva Lorenz, semakin besar tingkat ketimpangan pendapatan.',
    },
    {
      id: 'eko-q16',
      chapterId: 'eko-bab-2',
      chapterTitle: 'Pendapatan Nasional & Kesenjangan Distribusi Pendapatan',
      prompt: 'Pendapatan seorang warga negara Indonesia yang bekerja sebagai insinyur konstruksi di Singapura akan dihitung ke dalam ....',
      options: [
        'PDB Indonesia dan PNB Singapura',
        'PDB Indonesia dan NNI Singapura',
        'PNB Singapura dan DI Singapura',
        'PDB Singapura dan PNB Indonesia',
      ],
      correctIndex: 3,
      explanation: 'Karena lokasi produksinya di wilayah Singapura, ia masuk PDB Singapura; karena kewarganegaraannya WNI, ia masuk PNB Indonesia.',
    },
    {
      id: 'eko-q17',
      chapterId: 'eko-bab-2',
      chapterTitle: 'Pendapatan Nasional & Kesenjangan Distribusi Pendapatan',
      prompt: 'Data pendapatan faktor produksi (miliar Rp): Upah pekerja = 850, Sewa tanah = 220, Bunga modal = 180, Laba pengusaha = 350, serta Belanja pemerintah = 400. Pendapatan nasional menurut pendekatan pendapatan adalah ....',
      options: ['Rp1.600 miliar', 'Rp2.000 miliar', 'Rp1.250 miliar', 'Rp1.780 miliar'],
      correctIndex: 0,
      explanation: 'Pendekatan pendapatan: Y = w + r + i + p = 850 + 220 + 180 + 350 = Rp1.600 miliar (Belanja pemerintah termasuk pendekatan pengeluaran).',
    },
    {
      id: 'eko-q18',
      chapterId: 'eko-bab-2',
      chapterTitle: 'Pendapatan Nasional & Kesenjangan Distribusi Pendapatan',
      prompt: 'Mengapa tingginya Pendapatan Per Kapita (IPC) sebuah negara belum otomatis menjamin bahwa seluruh warganya hidup sejahtera?',
      options: [
        'Karena pendapatan per kapita hanya menghitung ekspor sektor jasa',
        'Karena angka rata-rata bisa menutupi ketimpangan distribusi pendapatan',
        'Karena jumlah penduduk tidak pernah memengaruhi perhitungan IPC',
        'Karena IPC tidak memasukkan konsumsi barang kebutuhan pokok',
      ],
      correctIndex: 1,
      explanation: 'Pendapatan per kapita hanyalah nilai rata-rata aritmetika; kekayaan besar bisa saja terkonsentrasi pada segelintir penduduk saja sehingga perlu dicek bersama Koefisien Gini.',
    },
    {
      id: 'eko-q19',
      chapterId: 'eko-bab-3',
      chapterTitle: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      prompt: 'Di sebuah kota, penduduk usia kerja berjumlah 200.000 jiwa. Sebanyak 126.000 orang bekerja, 14.000 orang aktif mencari kerja, dan sisanya bersekolah atau mengurus rumah tangga. Besar Tingkat Partisipasi Angkatan Kerja (TPAK) kota tersebut adalah ....',
      options: ['63%', '80%', '70%', '56%'],
      correctIndex: 2,
      explanation: 'Angkatan Kerja = 126.000 + 14.000 = 140.000 jiwa. TPAK = (140.000 / 200.000) × 100% = 70%.',
    },
    {
      id: 'eko-q20',
      chapterId: 'eko-bab-3',
      chapterTitle: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      prompt: 'Sejumlah pekerja pabrik tekstil kehilangan pekerjaan karena perusahaan beralih memakai mesin tenun otomatis yang membutuhkan keahlian pemrograman baru. Jenis pengangguran yang terjadi adalah ....',
      options: [
        'Pengangguran musiman',
        'Pengangguran friksional',
        'Pengangguran konjungtural',
        'Pengangguran struktural',
      ],
      correctIndex: 3,
      explanation: 'Pengangguran struktural timbul akibat ketidaksesuaian keterampilan tenaga kerja dengan perubahan struktur ekonomi atau modernisasi teknologi industri.',
    },
    {
      id: 'eko-q21',
      chapterId: 'eko-bab-3',
      chapterTitle: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      prompt: 'Upaya paling tepat dilakukan pemerintah dan dunia industri untuk mengatasi pengangguran struktural akibat digitalisasi ekonomi adalah ....',
      options: [
        'Menyelenggarakan pelatihan vokasi dan reskilling tenaga kerja',
        'Melarang seluruh perusahaan menggunakan komputer dan mesin baru',
        'Membagikan kredit konsumtif tanpa pelatihan keterampilan',
        'Menurunkan usia pensiun pekerja menjadi tiga puluh lima tahun',
      ],
      correctIndex: 0,
      explanation: 'Pengangguran struktural diatasi dengan meningkatkan kesesuaian keahlian (link and match) melalui pelatihan kerja/balai latihan kerja dan sertifikasi vokasi.',
    },
    {
      id: 'eko-q22',
      chapterId: 'eko-bab-3',
      chapterTitle: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      prompt: 'Seorang sarjana baru memutuskan menolak dua tawaran kerja awal karena masih mencari perusahaan dengan lokasi lebih dekat dari tempat tinggalnya. Kondisi sementara ini termasuk ....',
      options: [
        'Pengangguran teknologi',
        'Pengangguran friksional',
        'Pengangguran musiman',
        'Setengah menganggur',
      ],
      correctIndex: 1,
      explanation: 'Pengangguran friksional bersifat sementara karena pencari kerja atau pekerja yang berpindah kerja sedang mencocokkan informasi dan preferensi lowongan.',
    },
    {
      id: 'eko-q23',
      chapterId: 'eko-bab-3',
      chapterTitle: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      prompt: 'Dalam sistem pengupahan di Indonesia, seorang pekerja yang menerima upah berdasarkan jumlah unit produk pakaian yang berhasil dijahitnya setiap minggu menerima upah menurut sistem ....',
      options: [
        'Upah menurut waktu',
        'Upah borongan proyek',
        'Upah menurut satuan hasil',
        'Upah indeks biaya hidup',
      ],
      correctIndex: 2,
      explanation: 'Upah satuan hasil (piece rate) dibayarkan berdasarkan banyaknya produk/output yang diselesaikan tiap pekerja.',
    },
    {
      id: 'eko-q24',
      chapterId: 'eko-bab-3',
      chapterTitle: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      prompt: 'Menurut Teori Kuantitas Uang Irving Fisher (M × V = P × T), diketahui jumlah uang beredar M = Rp50 miliar, kecepatan peredaran uang V = 4 kali, dan tingkat harga umum P = Rp4.000. Jumlah barang/transaksi (T) yang terjadi adalah ....',
      options: ['25 juta unit', '40 juta unit', '60 juta unit', '50 juta unit'],
      correctIndex: 3,
      explanation: 'T = (M × V) / P = (50.000.000.000 × 4) / 4.000 = 200.000.000.000 / 4.000 = 50.000.000 (50 juta unit).',
    },
    {
      id: 'eko-q25',
      chapterId: 'eko-bab-3',
      chapterTitle: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      prompt: 'Perhatikan tabel harga dan kuantitas tiga bahan pokok berikut untuk menghitung Indeks Harga Laspeyres (IL) tahun 2025 dengan tahun dasar 2024.',
      questionTable: {
        title: 'Data Harga & Kuantitas Kebutuhan Pokok (2024–2025)',
        headers: ['Komoditas', 'Po (2024)', 'Pn (2025)', 'Qo (2024)', 'Qn (2025)'],
        rows: [
          ['Beras', '12.000', '13.500', '10', '12'],
          ['Gula', '15.000', '18.000', '4', '5'],
          ['Minyak', '16.000', '17.000', '5', '6'],
        ],
      },
      options: [
        '112,31',
        '108,50',
        '115,40',
        '120,00',
      ],
      correctIndex: 0,
      explanation: 'Sigma(Po·Qo) = (12.000×10)+(15.000×4)+(16.000×5) = 120.000+60.000+80.000 = 260.000. Sigma(Pn·Qo) = (13.500×10)+(18.000×4)+(17.000×5) = 135.000+72.000+85.000 = 292.000. IL = (292.000/260.000)×100 = 112,31.',
    },
    {
      id: 'eko-q26',
      chapterId: 'eko-bab-3',
      chapterTitle: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      prompt: 'Indeks Harga Konsumen (IHK) pada tahun 2024 tercatat 120 dan meningkat menjadi 135 pada tahun 2025. Besar laju inflasi tahun 2025 beserta kategorinya adalah ....',
      options: [
        '15%, kategori inflasi ringan',
        '12,5%, kategori inflasi sedang',
        '11,1%, kategori inflasi sedang',
        '8,5%, kategori inflasi ringan',
      ],
      correctIndex: 1,
      explanation: 'Laju inflasi = [(135 - 120) / 120] × 100% = (15/120) × 100% = 12,5%. Rentang 10%–30% per tahun termasuk inflasi sedang.',
    },
    {
      id: 'eko-q27',
      chapterId: 'eko-bab-3',
      chapterTitle: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      prompt: 'Ketika terjadi lonjakan inflasi akibat terlalu banyak uang beredar di masyarakat, langkah kebijakan moneter kontraktif yang ditempuh Bank Indonesia adalah ....',
      options: [
        'Menurunkan suku bunga acuan dan membeli surat berharga negara',
        'Menghapus ketentuan giro wajib minimum bank umum',
        'Menaikkan suku bunga acuan dan menjual Sertifikat Bank Indonesia',
        'Mencetak uang kartal baru dalam jumlah besar untuk subsidi',
      ],
      correctIndex: 2,
      explanation: 'Kebijakan uang ketat (contractionary monetary policy) menarik uang beredar lewat kenaikan suku bunga acuan (BI Rate), kenaikan GWM, serta penjualan SBI/SBN di pasar terbuka.',
    },
    {
      id: 'eko-q28',
      chapterId: 'eko-bab-3',
      chapterTitle: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      prompt: 'Kenaikan harga bahan bakar minyak (BBM) dan tarif angkutan logistik menyebabkan biaya produksi barang manufaktur melonjak sehingga produsen menaikkan harga jual. Jenis inflasi berdasarkan penyebabnya ini disebut ....',
      options: [
        'Demand-pull inflation',
        'Imported monetary inflation',
        'Hyperinflation spiral',
        'Cost-push inflation',
      ],
      correctIndex: 3,
      explanation: 'Inflasi yang dipicu oleh kenaikan biaya produksi (upah, bahan baku, energi/BBM) sehingga kurva penawaran bergeser ke kiri disebut cost-push inflation.',
    },
    {
      id: 'eko-q29',
      chapterId: 'eko-bab-3',
      chapterTitle: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      prompt: 'Pada saat terjadi inflasi tinggi yang tidak terkendali, kelompok masyarakat yang paling dirugikan secara riil daya belinya adalah ....',
      options: [
        'Pekerja berpenghasilan tetap dan para pensiunan',
        'Debitur yang meminjam uang dengan bunga tetap rendah',
        'Pemilik aset properti tanah yang nilainya ikut naik',
        'Pedagang komoditas pokok yang menjual stok lama',
      ],
      correctIndex: 0,
      explanation: 'Pegawai bergaji tetap dan pensiunan mengalami penurunan daya beli riil karena jumlah nominal pendapatannya tidak naik secepat kenaikan harga barang.',
    },
    {
      id: 'eko-q30',
      chapterId: 'eko-bab-3',
      chapterTitle: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      prompt: 'Perhatikan tabel dampak perubahan indikator ekonomi makro berikut ini.',
      questionTable: {
        title: 'Simulasi Indikator Moneter & Harga',
        headers: ['Skenario', 'Kondisi Pasar', 'Kebijakan Pemerintah / BI'],
        rows: [
          ['K1', 'Inflasi 18%, kredit konsumtif sangat tinggi', 'Naikkan BI Rate & naikkan pajak barang mewah'],
          ['K2', 'Deflasi berkepanjangan, investasi lesu', 'Turunkan BI Rate & tambah belanja infrastruktur'],
        ],
      },
      options: [
        'Skenario K1 adalah kombinasi kebijakan ekspansif murni',
        'Skenario K1 dan K2 sama-sama bersifat kontraktif',
        'Skenario K1 adalah kebijakan kontraktif; K2 adalah ekspansif',
        'Skenario K2 menaikkan Giro Wajib Minimum bank umum',
      ],
      correctIndex: 2,
      explanation: 'K1 menaikkan BI Rate dan pajak barang mewah (kebijakan kontraktif untuk meredam inflasi), sedangkan K2 menurunkan BI Rate dan menambah belanja infrastruktur (kebijakan ekspansif untuk memulihkan ekonomi dari deflasi).',
    },
  ],
};
