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
    'Mempelajari Badan Usaha & Manajemen (BUMN, BUMD, BUMS, Koperasi & SHU), Pendapatan Nasional, Pemerataan Distribusi Pendapatan, Pertumbuhan vs Pembangunan Ekonomi (Teori & IPM), serta Ketenagakerjaan, Teori Uang, Indeks Harga & Inflasi.',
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
          headers: ['Konsep / Jenis', 'Pengertian, Modal & Tanggung Jawab', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Badan Usaha vs\nPerusahaan',
              'Perbedaan:\n1. Badan Usaha: kesatuan yuridis-ekonomis pencari laba (PT, CV, Koperasi)\n2. Perusahaan: unit teknis penghasil barang/jasa (pabrik/toko)',
              'Kunci:\nSatu badan usaha PT Indofood dapat membawahi banyak pabrik.',
            ],
            [
              'BUMN Persero, Perum &\nBUMD (UU 19/2003)',
              'Ciri-ciri:\n1. Persero (PT): cari laba + layani publik, saham negara >=51%\n2. Perum: kemanfaatan umum, modal 100% negara tanpa saham\n3. BUMD: dimiliki pemda untuk layanan daerah & PAD',
              'Contoh:\nPersero: PT KAI, BRI\nPerum: Perum Bulog\nBUMD Sidoarjo: Perumda Delta Tirta.',
            ],
            [
              'BUMS\n(Firma, CV, PT)',
              'Perbedaan Bentuk:\n1. Firma: sekutu kelola bersama, tanggung jawab tak terbatas\n2. CV: Sekutu Aktif (komplementer) vs Sekutu Pasif (komanditer)\n3. PT: modal terbagi atas saham, tanggung jawab terbatas saham',
              'Jebakan Soal:\nSekutu komanditer hanya setor modal dan tidak ikut kelola harian.',
            ],
            [
              'Koperasi\n(UU No. 25/1992)',
              'Pengertian:\nBadan usaha berasas kekeluargaan (Pasal 33 UUD 1945).\nPerangkat:\n1. Rapat Anggota (kekuasaan tertinggi, 1 anggota 1 suara)\n2. Pengurus & Pengawas',
              'Kunci SHU:\nDibagi berdasar Jasa Modal (simpanan) + Jasa Usaha (transaksi).',
            ],
          ],
        },
        {
          title: 'Tabel Manajemen Badan Usaha (POAC, 6M, Tingkatan) & Rumus SHU Koperasi',
          headers: ['Konsep / Rumus', 'Pengertian & Rincian Unsur', 'Penerapan / Kunci Ulangan'],
          rows: [
            [
              'Fungsi Manajemen\nPOAC (George Terry)',
              'Urutan Tahap:\n1. Planning: menetapkan tujuan & rencana kerja\n2. Organizing: membagi tugas dan wewenang\n3. Actuating: menggerakkan/memotivasi karyawan\n4. Controlling: mengawasi & mengevaluasi target',
              'Contoh:\nAudit target penjualan tiap akhir bulan termasuk Controlling.',
            ],
            [
              'Unsur Manajemen\n(6M)',
              'Enam Sumber Daya:\n1. Man (SDM)\n2. Money (modal)\n3. Material (bahan)\n4. Machine (alat)\n5. Method (SOP/cara)\n6. Market (pasar)',
              'Contoh:\nSOP produksi baku tergolong Method; riset konsumen = Market.',
            ],
            [
              'Tingkatan Manajemen',
              'Hierarki Jabatan:\n1. Top Management: Direksi/CEO (kebijakan strategis)\n2. Middle Management: Kepala Divisi (taktis)\n3. Lower Management: Mandor/Supervisor (teknis harian)',
              'Contoh:\nSupervisor mengawasi operator lini pabrik = Lower Management.',
            ],
            [
              'Rumus SHU Anggota\nKoperasi',
              'Rumus:\nSHU = JMA + JUA\n1. JMA = (Simpanan Anggota / Total Simpanan) x Bagian JM\n2. JUA = (Belanja Anggota / Total Omzet) x Bagian JU',
              'Kunci:\nHitung JMA dan JUA secara terpisah lalu jumlahkan.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Badan Usaha vs Perusahaan',
          detail:
            'Perbedaan:\n1. Badan Usaha: kesatuan yuridis-ekonomis pencari laba (berbentuk PT, CV, atau Koperasi)\n2. Perusahaan: unit teknis tempat produksi barang/jasa (pabrik atau gerai)',
        },
        {
          heading: 'BUMN (Persero & Perum) dan BUMD',
          detail:
            'Pembagian:\n1. Persero: berbentuk PT dengan modal saham minimal 51% milik negara dan berorientasi laba\n2. Perum: modal 100% milik negara tanpa saham untuk kemanfaatan umum\n3. BUMD: dimiliki pemerintah daerah untuk melayani warga dan menyumbang PAD',
        },
        {
          heading: 'BUMS: Firma, CV, dan PT',
          detail:
            'Ciri Hukum:\n1. Firma: utang ditanggung bersama hingga harta pribadi (tak terbatas)\n2. CV: memisahkan sekutu aktif (pengelola) dan sekutu pasif/komanditer (pemodal)\n3. PT: tanggung jawab pemilik terbatas sebesar nilai sahamnya',
        },
        {
          heading: 'Prinsip, Perangkat & Rumus SHU Koperasi',
          detail:
            'Perangkat & Rumus:\n1. Kekuasaan tertinggi adalah Rapat Anggota dengan prinsip 1 anggota 1 suara\n2. SHU Anggota = Jasa Modal (proporsi simpanan pokok+wajib) + Jasa Usaha (proporsi transaksi belanja/penjualan)',
        },
        {
          heading: 'Manajemen POAC, 6M & Tingkatan Manajer',
          detail:
            'Struktur Manajemen:\n1. Fungsi POAC: Planning, Organizing, Actuating, Controlling\n2. Unsur 6M: Man, Money, Material, Machine, Method, Market\n3. Tingkatan: Top (strategis), Middle (taktis), Lower (operasional)',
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
            'Total SHU Rp40 jt (Jasa Modal 25% = Rp10 jt; Jasa Pembelian 30% = Rp12 jt).\nTotal simpanan Rp100 jt, omzet Rp240 jt. Simpanan Budi Rp2 jt, belanjanya Rp6 jt.',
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
      title: 'Pendapatan Nasional, Kesenjangan Distribusi & Pertumbuhan Ekonomi',
      illustrationId: 'eko-pendapatan-nasional',
      summary:
        'Pendapatan nasional dihitung dengan tiga pendekatan menuju enam konsep turunan (PDB–DI), diukur pemerataannya lewat IPC, Kurva Lorenz, dan Gini, serta dibedakan antara pertumbuhan ekonomi dan pembangunan ekonomi (IPM).',
      readingPassage: {
        title: 'Bacaan Ekonomi Makro: "Struktur Industri Pengolahan, PDRB & IPM Kabupaten Sidoarjo"',
        source: 'Adaptasi Buku Ekonomi Kelas XI & Data Makro BPS Kabupaten Sidoarjo',
        excerpt:
          'Sebagaimana Produk Domestik Bruto (PDB) di tingkat nasional, di tingkat kabupaten diukur Produk Domestik Regional Bruto (PDRB) berdasarkan nilai tambah seluruh sektor—di Sidoarjo didominasi industri pengolahan, perdagangan, dan tambak. Pertumbuhan ekonomi mengukur kenaikan output riil, sedangkan pembangunan ekonomi menilai perbaikan kualitas hidup (IPM) dan pemerataan lewat Rasio Gini.',
      },
      visualTables: [
        {
          title: 'Alur 6 Konsep Pendapatan Nasional & Tiga Pendekatan Hitung',
          headers: ['Konsep / Pendekatan', 'Formula & Makna Inti', 'Catatan Anti-Jebakan'],
          rows: [
            [
              '3 Pendekatan Hitung\nPendapatan Nasional',
              'Rumus:\n1. Produksi: Sigma (Nilai Tambah tiap sektor)\n2. Pendapatan: Y = w (upah) + r (sewa) + i (bunga) + p (laba)\n3. Pengeluaran: Y = C + I + G + (X - M)',
              'Kunci:\nPendekatan Produksi HANYA jumlahkan nilai tambah untuk cegah hitung ganda.',
            ],
            [
              'PDB (GDP) vs\nPNB (GNP)',
              'Rumus:\nPNB = PDB + Pendapatan Neto LN (WNI LN - WNA DN)\nPerbedaan:\n1. PDB berbasis wilayah domestik\n2. PNB berbasis kewarganegaraan (WNI)',
              'Kunci:\nJika hasil WNA di RI > WNI di LN, maka PNB < PDB.',
            ],
            [
              'Rantai NNP, NNI,\nPI & DI',
              'Rumus Berurutan:\n1. NNP = PNB - Depresiasi (penyusutan)\n2. NNI = NNP - Pajak Tdk Langsung + Subsidi\n3. PI = NNI + Transfer - (Laba Ditahan + Asuransi + Jamsos + Pajak Perseroan)\n4. DI = PI - Pajak Langsung (PPh)',
              'Anti-Tukar:\nPajak Tidak Langsung (PPN) dikurang di NNI; Pajak Langsung (PPh) baru dikurang di DI.',
            ],
          ],
        },
        {
          title: 'Pemerataan Pendapatan (Gini/Lorenz) serta Pertumbuhan vs Pembangunan Ekonomi',
          headers: ['Indikator / Konsep', 'Rumus, Skala & Teori Inti', 'Kunci Pembacaan Ulangan'],
          rows: [
            [
              'IPC, Rasio Gini &\nKurva Lorenz',
              'Ukuran:\n1. IPC = PDB / Jumlah Penduduk\n2. Rasio Gini (0–1): <0,30 Rendah | 0,30–0,50 Sedang | >0,50 Tinggi\n3. Bank Dunia (40% termiskin): >17% Rendah | 12–17% Sedang | <12% Tinggi',
              'Kurva Lorenz:\nMakin cembung menjauhi garis diagonal -> ketimpangan makin tinggi.',
            ],
            [
              'Pertumbuhan vs\nPembangunan Ekonomi',
              'Perbedaan:\n1. Pertumbuhan Ekonomi: kenaikan PDB riil kuantitatif (g = [(PDB_t - PDB_t-1)/PDB_t-1] x 100%)\n2. Pembangunan Ekonomi: kenaikan PDB + perubahan struktur + pemerataan + kualitas hidup (IPM)',
              'Kunci:\nPembangunan selalu disertai pertumbuhan, tetapi pertumbuhan belum tentu membangun.',
            ],
            [
              'Teori Pertumbuhan &\nIndikator IPM',
              'Teori & Indikator:\n1. Klasik (Adam Smith/Ricardo) & Neoklasik (Solow): modal, tenaga kerja, teknologi\n2. Schumpeter: inovasi & wirausahawan penggerak pertumbuhan\n3. W.W. Rostow (5 Tahap): Tradisional -> Pra-lepas landas -> Lepas landas -> Dewasa -> Konsumsi tinggi\n4. IPM: Umur Panjang/Sehat, Pengetahuan (lama sekolah), Hidup Layak',
              'Kunci Tokoh:\nSchumpeter = inovasi wirausaha; Rostow = tahap lepas landas (take-off).',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Tiga Pendekatan Perhitungan Pendapatan Nasional',
          detail:
            'Tiga Jalur:\n1. Pendekatan Produksi: menjumlahkan nilai tambah tiap sektor (cegah double counting)\n2. Pendekatan Pendapatan: w (upah) + r (sewa) + i (bunga) + p (laba)\n3. Pendekatan Pengeluaran: C (konsumsi) + I (investasi) + G (pemerintah) + (X - M)',
        },
        {
          heading: 'PDB (Wilayah), PNB (WNI) & Rantai NNP -> NNI -> PI -> DI',
          detail:
            'Urutan Turunan:\n1. PNB = PDB + Pendapatan Neto LN (WNI LN - WNA DN)\n2. NNP = PNB - Penyusutan\n3. NNI = NNP - Pajak Tdk Langsung + Subsidi\n4. PI = NNI + Transfer - Potongan Perseroan/Jamsos\n5. DI = PI - Pajak Langsung',
        },
        {
          heading: 'Pendapatan Per Kapita, Kurva Lorenz & Rasio Gini',
          detail:
            'Ukuran Pemerataan:\n1. IPC = PDB / Jumlah Penduduk\n2. Kurva Lorenz mendekati diagonal = merata; menjauhi = timpang\n3. Gini <0,30 rendah, 0,30–0,50 sedang, >0,50 tinggi; Bank Dunia (40% termiskin <12% = ketimpangan tinggi)',
        },
        {
          heading: 'Pertumbuhan Ekonomi vs Pembangunan Ekonomi (CP/ATP Inti)',
          detail:
            'Perbedaan & Rumus:\n1. Pertumbuhan Ekonomi: kenaikan output/PDB riil secara kuantitatif tanpa melihat pemerataan; Laju g = [(PDB_t - PDB_t-1) / PDB_t-1] x 100%\n2. Pembangunan Ekonomi: proses multidimensional menaikkan PDB sekaligus menekan kemiskinan, mengubah struktur ekonomi, dan menaikkan IPM',
        },
        {
          heading: 'Teori Pertumbuhan & Indeks Pembangunan Manusia (IPM)',
          detail:
            'Teori & Dimensi:\n1. Klasik (Smith/Ricardo): akumulasi penduduk & sumber daya\n2. Schumpeter: inovasi kewirausahaan\n3. W.W. Rostow: 5 tahap menuju Lepas Landas (Take-Off) dan Konsumsi Tinggi\n4. IPM: Kesehatan (harapan hidup), Pendidikan (HLS/RLS), dan Standar Hidup Layak (pengeluaran riil per kapita)',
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
          title: 'Laju Pertumbuhan Ekonomi & Koefisien Gini',
          caseText:
            'PDB riil naik dari Rp2.000 T menjadi Rp2.100 T, sementara Koefisien Gini tercatat 0,26.',
          sasKey:
            'Pertumbuhan g = [(2.100 - 2.000) / 2.000] × 100% = 5%; Gini 0,26 (<0,30) berarti ketimpangan rendah.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 2',
      goldenRuleText:
        'Y = C+I+G+(X-M) | PDB->PNB->NNP->NNI->PI->DI | Pertumbuhan = PDB Riil | Pembangunan = PDB + Pemerataan + IPM | Rostow = Take-Off.',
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
            'Pembagian & Rumus:\n1. Usia kerja (>=15 th) -> Angkatan Kerja (bekerja + menganggur cari kerja) vs Bukan Angkatan Kerja (pelajar, mahasiswa, ibu RT, pensiunan)\n2. TPAK = (Angkatan Kerja / Penduduk Usia Kerja) x 100%\n3. Tingkat Pengangguran Terbuka = (Penganggur / Angkatan Kerja) x 100%',
        },
        {
          heading: 'Jenis Pengangguran, Sistem Upah & Solusi',
          detail:
            'Jenis Pengangguran:\n1. Struktural: alih teknologi/perubahan struktur ekonomi -> solusi pelatihan BLK\n2. Siklikal: lesu ekonomi/resesi -> solusi stimulus fiskal & padat karya\n3. Friksional: jeda pindah kerja/lulus baru -> solusi bursa kerja\n4. Musiman: jeda musim panen/melaut -> solusi usaha sampingan\nSistem Upah:\nUpah waktu, satuan hasil, borongan, dan UMK/UMP.',
        },
        {
          heading: 'Teori Kuantitas Uang Fisher & Permintaan Uang Keynes',
          detail:
            'Dua Teori Utama:\n1. Irving Fisher: M x V = P x T (jika V dan T tetap, kenaikan uang beredar M menaikkan harga P sebanding)\n2. J.M. Keynes (3 Motif Memegang Uang): Transaksi, Berjaga-jaga, dan Spekulasi',
        },
        {
          heading: 'Indeks Harga Laspeyres (IL) vs Paasche (IP)',
          detail:
            'Rumus:\n1. Laspeyres (bobot tahun dasar Qo): IL = [Sigma(Pn x Qo) / Sigma(Po x Qo)] x 100\n2. Paasche (bobot tahun berjalan Qn): IP = [Sigma(Pn x Qn) / Sigma(Po x Qn)] x 100',
        },
        {
          heading: 'Laju Inflasi, Penyebab & Pihak Terdampak',
          detail:
            'Rumus & Klasifikasi:\n1. Laju Inflasi = [(IHK_t - IHK_t-1) / IHK_t-1] x 100%\n2. Keparahan: Ringan (<10%), Sedang (10–30%), Berat (30–100%), Hiperinflasi (>100%)\n3. Penyebab: Demand-pull (lonjakan permintaan) vs Cost-push (biaya produksi naik)\n4. Dampak: Merugikan gaji tetap & kreditur, menguntungkan debitur.',
        },
        {
          heading: 'Kebijakan Pengendalian Inflasi (Moneter & Fiskal)',
          detail:
            'Kebijakan Kontraktif (Atasi Inflasi):\n1. Moneter (Bank Indonesia): jual SBN/SBI, naikkan BI Rate, naikkan GWM/Cash Ratio, kredit selektif\n2. Fiskal (Pemerintah): kurangi belanja negara dan naikkan tarif pajak',
        },
      ],
      companionNotes: [
        'Siswa SMA (>=15 tahun) atau mahasiswa penuh waktu yang tidak bekerja dan tidak mencari kerja termasuk BUKAN Angkatan Kerja.',
        'Atasi Inflasi = Moneter Ketat (tarik uang beredar: Jual SBN, Naikkan BI Rate, Naikkan Cash Ratio). Atasi Deflasi = Moneter Longgar (Beli SBN, Turunkan BI Rate).',
      ],
      visualTables: [
        {
          title: 'Tabel 1 — Matriks Ketenagakerjaan, Jenis Pengangguran & Sistem Upah',
          headers: ['Konsep / Jenis', 'Pengertian, Ciri & Rumus', 'Contoh / Solusi Ulangan'],
          rows: [
            [
              'Angkatan Kerja vs\nBukan Angkatan Kerja',
              'Perbedaan:\n1. Angkatan Kerja: usia >=15 th yang bekerja atau aktif mencari kerja\n2. Bukan Angkatan Kerja: pelajar/mahasiswa, urus rumah tangga, pensiunan',
              'Rumus:\nTPAK = (Angkatan Kerja / Usia Kerja) × 100%',
            ],
            [
              'Pengangguran Struktural\nvs Siklikal',
              'Perbedaan:\n1. Struktural: kalah bersaing akibat alih struktur ekonomi/otomasi mesin\n2. Siklikal: PHK akibat kelesuan ekonomi/resesi',
              'Solusi:\nStruktural -> pelatihan vokasi BLK\nSiklikal -> stimulus fiskal & padat karya.',
            ],
            [
              'Pengangguran Friksional\nvs Musiman',
              'Perbedaan:\n1. Friksional: jeda sementara pindah kerja atau baru lulus\n2. Musiman: berhenti kerja menunggu pergantian musim',
              'Solusi:\nFriksional -> job fair/portal kerja\nMusiman -> keterampilan sampingan.',
            ],
            [
              'Sistem Pengupahan',
              'Jenis Upah:\n1. Upah menurut waktu (harian/bulanan)\n2. Upah satuan hasil (per produk jadi)\n3. Upah borongan (kesepakatan 1 proyek)',
              'Kunci:\nUMK/UMP melindungi upah minimum layak pekerja.',
            ],
          ],
        },
        {
          title: 'Tabel 2 — Teori Uang, Indeks Harga, Inflasi & Kebijakan Pengendaliannya',
          headers: ['Materi Inti', 'Rumus, Kriteria & Jenis', 'Arah Kebijakan / Kunci Ulangan'],
          rows: [
            [
              'Teori Uang\nFisher & Keynes',
              'Rumus & Motif:\n1. Fisher: M × V = P × T\n2. Keynes: motif transaksi, berjaga-jaga, dan spekulasi',
              'Kunci:\nJika V & T tetap, M naik 2x lipat -> harga P naik 2x lipat.',
            ],
            [
              'Laspeyres (IL) vs\nPaasche (IP)',
              'Rumus:\n1. IL memakai bobot tahun dasar (Qo / Old)\n2. IP memakai bobot tahun berjalan (Qn / New)',
              'Kunci:\nIL cenderung lebih tinggi (overstate); IP cenderung lebih rendah.',
            ],
            [
              'Laju, Tingkat &\nPenyebab Inflasi',
              'Kriteria:\n1. Ringan <10% | Sedang 10–30% | Berat 30–100% | Hiperinflasi >100%\n2. Demand-Pull (permintaan naik) vs Cost-Push (biaya BBM/bahan baku naik)',
              'Dampak:\nMerugikan gaji tetap & kreditur; menguntungkan debitur.',
            ],
            [
              'Kebijakan Moneter:\nKontraktif vs Ekspansif',
              'Instrumen:\n1. Atasi Inflasi (Kontraktif): Naikkan BI Rate & GWM, Jual SBN/SBI\n2. Atasi Deflasi (Ekspansif): Turunkan BI Rate & GWM, Beli SBN/SBI',
              'Kunci:\nKontraktif menarik uang beredar; Ekspansif menambah uang beredar.',
            ],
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
    'Gini <0,3 ketimpangan rendah; >0,5 tinggi. Pertumbuhan ekonomi mengukur kenaikan PDB riil, sedangkan pembangunan ekonomi menilai perubahan struktur, pemerataan, dan IPM.',
    'Pelajar/ibu rumah tangga penuh waktu bukan angkatan kerja; pengangguran struktural terjadi karena alih teknologi/industri.',
    'Inflasi diredam dengan kebijakan moneter kontraktif: naikkan suku bunga acuan, naikkan cash ratio/GWM, dan jual SBN/SBI.',
  ],
  coreRules: [
    { title: 'SHU Anggota Koperasi', formula: 'SHU Anggota = Jasa Modal (simpanan) + Jasa Usaha (transaksi)' },
    { title: 'Pendapatan Nasional & DI', formula: 'Y = C + I + G + (X - M) | DI = PI - Pajak Langsung' },
    { title: 'Pertumbuhan Ekonomi & Fisher', formula: 'g = (PDBt-PDB0)/PDB0 * 100% | M × V = P × T' },
    { title: 'Laspeyres & Laju Inflasi', formula: 'IL = [Sigma(Pn*Qo)/Sigma(Po*Qo)]*100 | Inf = (IHK1-IHK0)/IHK0*100%' },
  ],
  sasTips: [
    'Hitung PNB dari PDB dengan cara: PDB + pendapatan WNI di luar negeri - pendapatan WNA di dalam negeri.',
    'Hafalkan Laspeyres (Qo = Old/dasar) vs Paasche (Qn = New/berjalan) agar tidak terbalik saat mengalikan tabel harga.',
    'Bedakan Pertumbuhan Ekonomi (kuantitatif PDB riil) vs Pembangunan Ekonomi (kualitatif + IPM + pemerataan).',
    'Pastikan memahami arah kebijakan moneter: saat inflasi BI menarik uang (jual SBI, naikkan bunga & GWM); saat deflasi BI menyalurkan uang.',
  ],
  officialSources: [
    {
      title: 'Ekonomi untuk SMA/MA Kelas XI (Edisi Revisi)',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Aisyah Nurjanah & Yeni Fitriani)',
      description: 'Buku teks siswa resmi Edisi Revisi Kurikulum Merdeka (TA 2026–2027) materi Badan Usaha, Pendapatan Nasional, Pertumbuhan & Pembangunan Ekonomi, Ketenagakerjaan, dan Inflasi.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Zenius Education — Rangkuman Ekonomi SMA Kelas 11 (PDB, Pertumbuhan, Inflasi)',
      publisher: 'Zenius.net',
      description: 'Penjelasan konsep terstruktur pendapatan nasional, teori pertumbuhan Rostow/Schumpeter, dan kebijakan moneter.',
      url: 'https://www.zenius.net',
    },
    {
      title: 'Ruangguru & Bank Indonesia — Materi Makroekonomi & Kebijakan Moneter',
      publisher: 'Ruangguru & Bank Indonesia',
      description: 'Panduan mudah rumus SHU, koefisien Gini, indeks harga Laspeyres–Paasche, serta instrumen moneter BI Rate.',
      url: 'https://www.bi.go.id',
    },
    {
      title: 'BPS Kabupaten Sidoarjo — PDRB, IPM, Ketenagakerjaan & UMKM Daerah',
      publisher: 'Badan Pusat Statistik Kabupaten Sidoarjo',
      description: 'Data riil ekonomi makro, IPM, dan ketenagakerjaan Kabupaten Sidoarjo sebagai bahan latihan analisis.',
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
