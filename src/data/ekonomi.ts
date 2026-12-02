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
  bookRef: 'Aisyah Nurjanah & Yeni Fitriani — Ekonomi untuk SMA/MA Kelas XI (Edisi Revisi Kemendikdasmen · TA 2026–2027)',
  description:
    'Mempelajari Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS, Koperasi & perhitungan SHU), Pendapatan Nasional (PDB, PNB, NNP, NNI, PI, DI, 3 pendekatan perhitungan, pendapatan per kapita & Koefisien Gini), Ketenagakerjaan (TPAK, pengangguran, sistem upah), serta Teori Uang, Indeks Harga & Inflasi.',
  chapters: [
    {
      id: 'eko-bab-1',
      number: 1,
      title: 'Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS & Koperasi)',
      illustrationId: 'eko-badan-usaha-shu',
      summary:
        'Pelaku ekonomi nasional mencakup BUMN/BUMD, BUMS, dan Koperasi (sokoguru Pasal 33 UUD NRI 1945) yang dikelola lewat fungsi manajemen POAC dan pembagian SHU.',
      readingPassage: {
        title: 'Bacaan Kontekstual: "Koperasi Perajin Tas Tanggulangin & Peran BUMD Jawa Timur"',
        source: 'Adaptasi Buku Ekonomi Kelas XI Edisi Revisi Kemendikdasmen (Aisyah Nurjanah & Yeni Fitriani)',
        excerpt:
          'Di sentra kerajinan kulit Tanggulangin, Sidoarjo, banyak perajin menggabungkan kekuatan permodalan dan pemasaran melalui Koperasi Usaha Mikro agar memperoleh bahan baku kulit dengan harga terjangkau. Sesuai UU No. 25 Tahun 1992, pemegang kekuasaan tertinggi koperasi adalah Rapat Anggota dan keuntungan (SHU) dibagikan adil berdasar jasa modal serta jasa usaha anggota.',
      },
      visualTables: [
        {
          title: 'Matriks Badan Usaha, Perusahaan & Perbandingan BUMN–BUMS–Koperasi',
          headers: ['Konsep / Jenis', 'Pengertian (1 Tarikan Napas)', 'Ciri / Struktur Modal & Tanggung Jawab', 'Contoh / Kunci Ulangan'],
          rows: [
            ['Badan Usaha vs Perusahaan', 'Badan Usaha = kesatuan yuridis-ekonomis pencari laba; Perusahaan = unit teknis penghasil barang/jasa.', 'Satu badan usaha dapat membawahi beberapa pabrik/perusahaan.', 'PT Indofood (badan usaha) membawahi pabrik mi instan (perusahaan).'],
            ['BUMN Persero & Perum', 'Persero = cari laba & layanan publik; Perum = utamakan kemanfaatan umum (UU 19/2003).', 'Persero: modal saham >=51% negara; Perum: 100% milik negara tanpa saham.', 'Persero: PT KAI, BRI; Perum: Perum Bulog; BUMD: Perumda Delta Tirta.'],
            ['BUMS (Perseorangan, Firma, CV, PT)', 'Usaha swasta pencari laba dalam bentuk perseorangan atau persekutuan.', 'Firma: tanggung jawab tak terbatas; CV: sekutu aktif vs pasif; PT: terbatas saham.', 'Sekutu pasif (komanditer) hanya setor modal tanpa kelola harian.'],
            ['Koperasi (UU 25/1992)', 'Badan usaha beranggotakan orang/badan berasas kekeluargaan.', 'Perangkat: Rapat Anggota (tertinggi), Pengurus, Pengawas; 1 anggota 1 suara.', 'SHU dibagi adil sesuai Jasa Modal (simpanan) + Jasa Usaha (transaksi).'],
          ],
        },
        {
          title: 'Tabel Manajemen Badan Usaha (POAC, 6M, Tingkatan) & Rumus SHU Koperasi',
          headers: ['Konsep Manajemen / Hitung', 'Pengertian / Rumus Cepat', 'Komponen Inti', 'Penerapan / Kunci Ulangan'],
          rows: [
            ['Fungsi Manajemen POAC', '4 tahap kerja manajerial berurutan (George R. Terry).', 'Planning (rencana), Organizing (tugas), Actuating (gerak), Controlling (evaluasi).', 'Evaluasi target penjualan tiap akhir bulan termasuk Controlling.'],
            ['Unsur Manajemen (6M)', 'Enam sumber daya utama penggerak operasional badan usaha.', 'Man (SDM), Money (modal), Material (bahan), Machine (alat), Method (SOP), Market (pasar).', 'SOP produksi baku tergolong unsur Method.'],
            ['Tingkatan Manajemen', 'Hirarki pengambil keputusan di dalam perusahaan.', 'Top (Direksi/strategi), Middle (Kepala Divisi/taktis), Lower (Mandor/teknis).', 'Supervisor mengawasi operator lini produksi = Lower Management.'],
            ['Rumus SHU Anggota', 'SHU = Jasa Modal (JMA) + Jasa Usaha/Pembelian (JUA).', 'JMA = (Simpanan/Total Simpanan) × Bagian JM; JUA = (Belanja/Total Omzet) × Bagian JU.', 'Hitung JMA dan JUA terpisah lalu jumlahkan keduanya.'],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Badan Usaha vs Perusahaan',
          detail: 'Badan usaha adalah kesatuan yuridis-ekonomis pencari laba (berbentuk PT, CV, Koperasi), sedangkan perusahaan adalah unit teknis produksi (pabrik/gerai).',
        },
        {
          heading: 'BUMN (Persero & Perum) dan BUMD',
          detail: 'Persero bermodal saham minimal 51% milik negara dan berorientasi laba; Perum bermodal 100% negara tanpa saham untuk layanan publik; BUMD dimiliki pemda.',
        },
        {
          heading: 'BUMS: Firma, CV, dan PT',
          detail: 'Firma menanggung utang bersama secara tak terbatas; CV memisahkan sekutu aktif (komplementer) dan pasif (komanditer); PT membatasi tanggung jawab sebesar saham.',
        },
        {
          heading: 'Prinsip, Perangkat & Rumus SHU Koperasi',
          detail: 'Kekuasaan tertinggi ialah Rapat Anggota dengan asas 1 anggota 1 suara; SHU anggota = JMA (proporsi simpanan) + JUA (proporsi transaksi usaha).',
        },
        {
          heading: 'Manajemen POAC, 6M & Tingkatan Manajer',
          detail: 'POAC (Planning, Organizing, Actuating, Controlling) menggerakkan unsur 6M (Man, Money, Material, Machine, Method, Market) melalui manajer Top, Middle, dan Lower.',
        },
      ],
      companionNotes: [
        'Contoh Sidoarjo: Perumda Delta Tirta (BUMD air bersih) dan PT KAI Persero (BUMN jalur komuter Sidoarjo–Surabaya).',
        'Jebakan SHU: Simpanan pokok + wajib masuk pembagi Jasa Modal, sedangkan total belanja/penjualan masuk pembagi Jasa Usaha.',
      ],
      examples: [
        {
          title: 'Menghitung SHU Anggota Koperasi',
          caseText:
            'Total SHU Rp40 jt (Jasa Modal 25% = Rp10 jt; Jasa Pembelian 30% = Rp12 jt). Total simpanan Rp100 jt, omzet Rp240 jt. Simpanan Budi Rp2 jt, belanjanya Rp6 jt.',
          sasKey:
            'JMA = (2/100)×10 jt = Rp200.000; JUA = (6/240)×12 jt = Rp300.000 -> Total SHU Budi = Rp500.000.',
        },
        {
          title: 'Sekutu Komanditer pada CV',
          caseText:
            'Andi menyetor Rp100 juta ke sebuah CV tanpa ikut mengelola operasional harian perusahaan.',
          sasKey:
            'Andi berstatus sekutu pasif (komanditer) dengan tanggung jawab terbatas sebesar modal Rp100 juta.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 1',
      goldenRuleText:
        'Persero = Saham >=51% | Perum = 100% Negara | Koperasi Tertinggi = Rapat Anggota | SHU = Jasa Modal + Jasa Usaha | POAC + 6M.',
    },
    {
      id: 'eko-bab-2',
      number: 2,
      title: 'Pendapatan Nasional & Kesenjangan Distribusi Pendapatan',
      illustrationId: 'eko-pendapatan-nasional',
      summary:
        'Pendapatan nasional dihitung dengan tiga pendekatan menuju enam konsep turunan (PDB hingga DI), lalu diukur pemerataannya lewat IPC, Kurva Lorenz, dan Rasio Gini.',
      readingPassage: {
        title: 'Bacaan Ekonomi Makro: "Struktur Industri Pengolahan & PDRB Kabupaten Sidoarjo"',
        source: 'Adaptasi Buku Ekonomi Kelas XI & Data Makro BPS Kabupaten Sidoarjo',
        excerpt:
          'Sebagaimana Produk Domestik Bruto (PDB) di tingkat nasional, di tingkat kabupaten diukur Produk Domestik Regional Bruto (PDRB) berdasarkan nilai tambah seluruh sektor—di Kabupaten Sidoarjo didominasi industri pengolahan, perdagangan, serta perikanan tambak. Untuk menilai pemerataan hasilnya kepada masyarakat digunakan Indeks Gini dan Kurva Lorenz.',
      },
      visualTables: [
        {
          title: 'Alur 6 Konsep Pendapatan Nasional & Tiga Pendekatan Hitung',
          headers: ['Konsep / Pendekatan', 'Formula Matematis Baku', 'Inti Makna (1 Tarikan Napas)', 'Catatan / Anti-Jebakan'],
          rows: [
            ['3 Pendekatan Hitung', 'Produksi: Sigma(Nilai Tambah) | Pendapatan: w+r+i+p | Pengeluaran: C+I+G+(X-M)', 'Tiga jalur mengukur total nilai produksi barang/jasa setahun.', 'Pendekatan Produksi HANYA jumlahkan nilai tambah (cegah hitung ganda).'],
            ['PDB (GDP) -> PNB (GNP)', 'PNB = PDB + Pendapatan Neto LN (WNI LN - WNA DN)', 'PDB berbasis wilayah; PNB berbasis kewarganegaraan (WNI).', 'Jika WNA di RI > WNI di LN, maka PNB lebih kecil dari PDB.'],
            ['NNP & NNI', 'NNP = PNB - Depresiasi | NNI = NNP - Pajak Tdk Lgsg + Subsidi', 'Produk & Pendapatan Nasional Neto bebas penyusutan/pajak tdk langsung.', 'Pajak tidak langsung (PPN) dikurangkan; subsidi ditambahkan.'],
            ['PI & DI', 'PI = NNI + Transfer - (Laba Ditahan+Asuransi+Jamsos+Pajak Perseroan) | DI = PI - Pajak Langsung', 'PI = pendapatan rumah tangga; DI = dana siap belanja/ditabung.', 'Pajak Langsung (PPh) baru dikurangkan pada tahap akhir DI.'],
          ],
        },
        {
          title: 'Tabel Pendapatan Per Kapita, Rasio Gini, Kurva Lorenz & Bank Dunia',
          headers: ['Indikator Pemerataan', 'Rumus / Skala Ukuran', 'Kriteria Ketimpangan Rendah -> Tinggi', 'Kunci Pembacaan'],
          rows: [
            ['Pendapatan Per Kapita (IPC)', 'IPC = PDB (atau PNB) / Jumlah Penduduk', 'Mengukur kemakmuran rata-rata tiap penduduk negara.', 'IPC tinggi tidak otomatis berarti distribusi pendapatan merata.'],
            ['Koefisien Gini (G)', 'Rentang nilai 0 (merata sempurna) s.d. 1 (timpang mutlak)', 'G < 0,30 = Rendah | 0,30–0,50 = Sedang | G > 0,50 = Tinggi.', 'Semakin mendekati 0, pembagian kue ekonomi semakin merata.'],
            ['Kurva Lorenz', 'Grafik sumbu % penduduk vs % pendapatan kumulatif', 'Dekat garis diagonal = merata; cembung jauh = timpang.', 'Luas antara garis diagonal dan kurva menentukan Rasio Gini.'],
            ['Kriteria Bank Dunia', 'Porsi PDB yang dinikmati 40% penduduk termiskin', '> 17% = Rendah | 12%–17% = Sedang | < 12% = Tinggi.', 'Kebalikan Gini: makin kecil % kaum termiskin, makin timpang.'],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Tiga Pendekatan Perhitungan Pendapatan Nasional',
          detail: 'Produksi menjumlahkan nilai tambah tiap tahap (cegah double counting); Pendapatan menjumlahkan w+r+i+p; Pengeluaran menghitung C+I+G+(X-M).',
        },
        {
          heading: 'PDB (Wilayah) vs PNB (Kewarganegaraan)',
          detail: 'PDB menghitung seluruh produksi di dalam wilayah RI (termasuk WNA), sedangkan PNB menghitung hasil WNI di dalam maupun luar negeri.',
        },
        {
          heading: 'Rantai Turunan NNP -> NNI -> PI -> DI',
          detail: 'PNB dikurangi penyusutan = NNP -> kurangi pajak tdk langsung + subsidi = NNI -> tambah transfer kurangi potongan = PI -> kurangi pajak langsung = DI.',
        },
        {
          heading: 'Pendapatan Per Kapita (IPC)',
          detail: 'IPC = PDB / Jumlah Penduduk untuk membandingkan kemakmuran rata-rata antarnegara menurut standar pendapatan Bank Dunia.',
        },
        {
          heading: 'Kurva Lorenz, Rasio Gini & Bank Dunia',
          detail: 'Kurva Lorenz makin melengkung menjauhi garis diagonal menandakan Gini membesar (>0,50 ketimpangan tinggi; porsi 40% termiskin Bank Dunia <12%).',
        },
      ],
      companionNotes: [
        'Jebakan Soal Produksi: Jangan pernah menjumlahkan harga kapas + benang + kain + baju sekaligus; hitung hanya nilai tambah tiap tahap.',
        'Hafal kilat: Pajak Tidak Langsung dipotong di NNI; Pajak Langsung (PPh) dipotong di DI.',
      ],
      examples: [
        {
          title: 'Pendapatan Nasional Pendekatan Pengeluaran',
          caseText:
            'Konsumsi C = Rp1.200 T, Investasi I = Rp450 T, Pemerintah G = Rp350 T, Ekspor X = Rp280 T, Impor M = Rp230 T.',
          sasKey:
            'Y = 1.200 + 450 + 350 + (280 - 230) = Rp2.050 Triliun.',
        },
        {
          title: 'Membaca Koefisien Gini',
          caseText:
            'Negara A memiliki Rasio Gini 0,26 sedangkan Negara B tercatat 0,54.',
          sasKey:
            'Negara A berketimpangan rendah (<0,30) dan lebih merata; Negara B berketimpangan tinggi (>0,50).',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 2',
      goldenRuleText:
        'Y = C+I+G+(X-M) | Turunan: PDB->PNB->(-Depr)NNP->(-PTL+Sub)NNI->(+Trf-Pot)PI->(-PL)DI | Gini <0,3 Rendah, >0,5 Tinggi.',
    },
    {
      id: 'eko-bab-3',
      number: 3,
      title: 'Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi',
      illustrationId: 'eko-inflasi-tenagakerja',
      summary:
        'Ketenagakerjaan membedakan angkatan kerja dan bukan angkatan kerja beserta jenis pengangguran, sedangkan kebijakan moneter menjaga nilai uang serta mengendalikan inflasi lewat IHK, Laspeyres, dan Paasche.',
      readingPassage: {
        title: 'Bacaan Moneter & Tenaga Kerja: "Menjaga Daya Beli & Serapan Kerja Daerah Industri"',
        source: 'Buku Paket Ekonomi Kelas XI Edisi Revisi Kemendikdasmen & Edukasi Bank Indonesia',
        excerpt:
          'Kawasan industri Buduran, Waru, dan Gedangan di Sidoarjo menyerap puluhan ribu tenaga kerja terampil. Ketika otomasi pabrik menggantikan tenaga manual, pekerja tanpa keterampilan baru berisiko mengalami pengangguran struktural. Sementara itu, kenaikan harga pangan diukur lewat Indeks Harga Konsumen (IHK) untuk menentukan kebijakan moneter Bank Indonesia.',
      },
      numberedPoints: [
        {
          heading: 'Penduduk Usia Kerja, TPAK & Tingkat Pengangguran',
          detail:
            'Usia kerja (>=15 tahun) terbagi menjadi Angkatan Kerja (bekerja + menganggur aktif mencari kerja) dan Bukan Angkatan Kerja (pelajar, mahasiswa, ibu rumah tangga, pensiunan). TPAK = (Angkatan Kerja / Usia Kerja) × 100%; Tingkat Pengangguran = (Penganggur / Angkatan Kerja) × 100%.',
        },
        {
          heading: 'Jenis Pengangguran, Sistem Upah & Dampak',
          detail:
            'Pengangguran terbagi atas Struktural (alih teknologi/struktur ekonomi), Siklikal (resesi), Friksional (pindah kerja), dan Musiman (jeda musim). Sistem upah mencakup upah waktu, satuan hasil, borongan, dan UMK/UMP untuk menjaga daya beli pekerja.',
        },
        {
          heading: 'Teori Kuantitas Uang Fisher & Permintaan Uang Keynes',
          detail:
            'Fisher: M × V = P × T (bila V dan T tetap, kenaikan M menaikkan harga P secara sebanding). Keynes menyebut 3 motif memegang uang: transaksi, berjaga-jaga, dan spekulasi.',
        },
        {
          heading: 'Indeks Harga Laspeyres (IL) vs Paasche (IP)',
          detail:
            'Laspeyres memakai bobot kuantitas tahun dasar (Qo): IL = [Sigma(Pn × Qo) / Sigma(Po × Qo)] × 100. Paasche memakai bobot kuantitas tahun berjalan (Qn): IP = [Sigma(Pn × Qn) / Sigma(Po × Qn)] × 100.',
        },
        {
          heading: 'Laju Inflasi, Penyebab & Pihak Terdampak',
          detail:
            'Inflasi = [(IHK_t - IHK_t-1) / IHK_t-1] × 100%: Ringan (<10%), Sedang (10-30%), Berat (30-100%), Hiperinflasi (>100%). Demand-pull dipicu lonjakan permintaan; cost-push dipicu naiknya biaya produksi. Inflasi merugikan berpenghasilan tetap & penabung, namun menguntungkan debitur.',
        },
        {
          heading: 'Kebijakan Pengendalian Inflasi (Moneter & Fiskal)',
          detail:
            'Saat inflasi, Bank Sentral menjalankan moneter kontraktif (jual SBI/SBN, naikkan BI Rate, naikkan giro wajib minimum, kredit selektif) dan Pemerintah menjalankan fiskal kontraktif (hemat belanja negara, naikkan pajak).',
        },
      ],
      companionNotes: [
        'Siswa SMA (>=15 tahun) atau mahasiswa penuh waktu yang tidak bekerja dan tidak mencari kerja termasuk BUKAN Angkatan Kerja.',
        'Atasi Inflasi = Moneter Ketat (tarik uang beredar: Jual SBN, Naikkan BI Rate, Naikkan Cash Ratio). Atasi Deflasi = Moneter Longgar (Beli SBN, Turunkan BI Rate).',
      ],
      visualTables: [
        {
          title: 'Tabel 1 — Matriks Ketenagakerjaan, Jenis Pengangguran & Sistem Upah',
          headers: ['Konsep', 'Pengertian & Ciri/Rumus', 'Contoh / Solusi Ulangan'],
          rows: [
            ['Angkatan Kerja vs Bukan', 'Angkatan Kerja: usia >=15 th yang bekerja/cari kerja; Bukan: sekolah, urus RT, pensiunan', 'TPAK = (Angkatan Kerja / Usia Kerja) × 100%'],
            ['Pengangguran Struktural', 'Akibat perubahan struktur ekonomi atau mesin/otomasi menggantikan tenaga manual', 'Solusi: pelatihan vokasi & reskilling BLK'],
            ['Pengangguran Siklikal', 'Akibat lesunya perekonomian (resesi) sehingga perusahaan mengurangi produksi/PHK', 'Solusi: stimulus fiskal & padat karya'],
            ['Pengangguran Friksional', 'Bersifat sementara karena pencari kerja menunggu informasi lowongan atau baru lulus', 'Solusi: bursa kerja & portal lowongan digital'],
            ['Pengangguran Musiman', 'Terjadi akibat pergantian musim sehingga aktivitas produksi berhenti sementara', 'Solusi: keterampilan sampingan luar musim'],
            ['Sistem Pengupahan', 'Upah menurut waktu (harian/bulanan), satuan hasil (per unit), dan borongan (per proyek)', 'UMK ditetapkan agar upah layak tetap terjaga'],
          ],
        },
        {
          title: 'Tabel 2 — Teori Uang, Indeks Harga, Inflasi & Kebijakan Pengendaliannya',
          headers: ['Materi Inti', 'Rumus / Kriteria Kunci', 'Arah Kebijakan / Kunci Ulangan'],
          rows: [
            ['Teori Fisher & Keynes', 'Fisher: M × V = P × T | Keynes: motif transaksi, berjaga-jaga, spekulasi', 'Jika V & T konstan, M naik 2x -> P naik 2x'],
            ['Laspeyres (IL) vs Paasche (IP)', 'IL pakai bobot Qo (Old/dasar) | IP pakai bobot Qn (New/berjalan)', 'IL cenderung overstate; IP cenderung understate'],
            ['Tingkat Keparahan Inflasi', 'Ringan <10% | Sedang 10-30% | Berat 30-100% | Hiperinflasi >100%', 'Laju = [(IHK1 - IHK0) / IHK0] × 100%'],
            ['Jenis Penyebab Inflasi', 'Demand-Pull (permintaan melonjak) vs Cost-Push (biaya BBM/bahan baku naik)', 'Merugikan gaji tetap & kreditur; untungkan debitur'],
            ['Moneter Kontraktif (Inflasi)', 'Naikkan BI Rate, Jual SBI/SBN (OPT), Naikkan Giro Wajib Minimum, Kredit Ketat', 'Tujuannya menarik kelebihan uang beredar'],
            ['Moneter Ekspansif (Deflasi)', 'Turunkan BI Rate, Beli SBI/SBN (OPT), Turunkan GWM, Kredit Longgar', 'Tujuannya menambah uang beredar & kredit'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menghitung Laju Inflasi dari IHK',
          caseText:
            'IHK tahun 2024 tercatat 110 dan IHK tahun 2025 menjadi 115,5.',
          sasKey:
            'Laju Inflasi = [(115,5 - 110) / 110] × 100% = (5,5 / 110) × 100% = 5% (kategori inflasi ringan).',
        },
        {
          title: 'Penerapan Persamaan Fisher MV = PT',
          caseText:
            'Jumlah uang beredar M = Rp40 miliar, kecepatan V = 5 kali, volume transaksi T = 100 juta unit.',
          sasKey:
            'P = (M × V) / T = (40.000.000.000 × 5) / 100.000.000 = Rp2.000 per unit.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 3',
      goldenRuleText:
        'Laspeyres = Qo (dasar) | Paasche = Qn (berjalan) | MV = PT | Atasi Inflasi = Naikkan BI Rate & GWM, Jual SBN/SBI, Kurangi Belanja Negara.',
    },
  ],
  quickReviewPoints: [
    'Perum bermodal penuh negara tanpa saham; Persero berbentuk PT dengan minimal 51% saham negara; Rapat Anggota pemegang kuasa tertinggi koperasi.',
    'Manajemen punya 4 fungsi POAC (Planning, Organizing, Actuating, Controlling) dan 6 unsur 6M (Man, Money, Material, Machine, Method, Market).',
    'Pendekatan Pengeluaran: Y = C + I + G + (X - M); Pendekatan Pendapatan: Y = w + r + i + p; DI = PI - Pajak Langsung.',
    'Gini <0,3 ketimpangan rendah; >0,5 tinggi. Syarat Bank Dunia baik jika 40% penduduk termiskin menikmati >=17% pendapatan nasional.',
    'Pelajar/ibu rumah tangga penuh waktu bukan angkatan kerja; pengangguran struktural terjadi karena alih teknologi/industri.',
    'Inflasi diredam dengan kebijakan moneter kontraktif: naikkan suku bunga acuan, naikkan cash ratio/GWM, dan jual SBN/SBI.',
  ],
  coreRules: [
    { title: 'SHU Anggota Koperasi', formula: 'SHU Anggota = Jasa Modal (simpanan) + Jasa Usaha (transaksi)' },
    { title: 'Pendapatan Nasional & DI', formula: 'Y = C + I + G + (X - M) | DI = PI - Pajak Langsung' },
    { title: 'Teori Kuantitas Fisher', formula: 'M × V = P × T' },
    { title: 'Laspeyres & Laju Inflasi', formula: 'IL = [Sigma(Pn*Qo)/Sigma(Po*Qo)]*100 | Inf = (IHK1-IHK0)/IHK0*100%' },
  ],
  sasTips: [
    'Hitung PNB dari PDB dengan cara: PDB + pendapatan WNI di luar negeri - pendapatan WNA di dalam negeri.',
    'Hafalkan Laspeyres (Qo = Old/dasar) vs Paasche (Qn = New/berjalan) agar tidak terbalik saat mengalikan tabel harga.',
    'Bedakan pengangguran Friksional (jeda pindah kerja/baru lulus) dengan Struktural (pergeseran sektor/mesin otomasi).',
    'Pastikan memahami arah kebijakan moneter: saat inflasi BI menarik uang (jual SBI, naikkan bunga & GWM); saat deflasi BI menyalurkan uang.',
  ],
  officialSources: [
    {
      title: 'Ekonomi untuk SMA/MA Kelas XI (Edisi Revisi)',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Aisyah Nurjanah & Yeni Fitriani)',
      description: 'Buku teks siswa resmi Edisi Revisi Kurikulum Merdeka (TA 2026–2027) materi Badan Usaha, Pendapatan Nasional, Ketenagakerjaan, dan Inflasi.',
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
