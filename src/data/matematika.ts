import type { Subject } from '../types';

export const matematikaSubject: Subject = {
  id: 'matematika-11',
  code: 'MAT-11',
  name: 'Matematika',
  shortName: 'Matematika',
  category: 'Wajib',
  audioLang: 'id-ID',
  texture: 'mc-tex-diamond',
  accentHex: '#1f7d86',
  bookRef: 'Dicky Susanto, Savitri K. Sihombing, dkk. — Matematika SMA/SMK Kelas XI (Kemendikdasmen · TA 2026–2027)',
  description:
    'Menguasai Komposisi Fungsi & Fungsi Invers, Pemodelan Bunga Majemuk & Anuitas, Lingkaran (sudut pusat/keliling, tali busur, GSPL & GSPD), serta Statistika Lanjut (diagram pencar, regresi linear, korelasi) dan Matriks dasar.',
  chapters: [
    {
      id: 'mat-bab-1',
      number: 1,
      title: 'Komposisi Fungsi, Fungsi Invers & Pemodelan Bunga Majemuk / Anuitas',
      illustrationId: 'mat-fungsi-invers',
      summary:
        'Menguasai syarat domain real, aljabar fungsi, sifat komposisi, invers bijektif, serta pemodelan fungsi eksponensial pada bunga majemuk dan anuitas.',
      readingPassage: {
        title: 'Masalah Kontekstual: "Komposisi Biaya Produksi & Pinjaman UMKM"',
        source: 'Adaptasi Buku Matematika Kelas XI Kemendikdasmen (Dicky Susanto dkk., TA 2026–2027)',
        excerpt:
          'UMKM Sidoarjo mengolah bahan mentah x kg melalui g(x) = 4x + 2 bungkus, lalu biaya produksi dihitung dengan f(m) = 5.000m + 15.000. Biaya langsung memakai komposisi (f o g)(x) = f(g(x)), sedangkan simulasi bunga pinjaman modal usaha dihitung lewat bunga majemuk dan anuitas.',
      },
      visualTables: [
        {
          title: 'Matriks Hafalan Bab 1: Domain, Komposisi & Pemodelan Keuangan',
          headers: ['Konsep', 'Pengertian, Rumus & Syarat', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Syarat Domain Real &\nAljabar Fungsi',
              'Syarat Mutlak:\n1. Pecahan p(x)/q(x): penyebut q(x) != 0\n2. Akar akar(g(x)): isi akar g(x) >= 0\n3. Akar sebagai penyebut: g(x) > 0\nAljabar Fungsi:\n(f + g)(x) = f(x) + g(x) berlaku pada irisan Df ∩ Dg.',
              'Contoh:\nf(x) = akar(2x - 8)\nSyarat: 2x - 8 >= 0 -> x >= 4.',
            ],
            [
              'Jenis Pemetaan &\nKomposisi (f o g)(x)',
              'Jenis Pemetaan:\n1. Injektif (1-1)\n2. Surjektif (kodomain habis terpasang)\n3. Bijektif (Injektif + Surjektif -> SYARAT MUTLAK PUNYA INVERS)\nKomposisi:\n(f o g)(x) = f(g(x)) bekerja dari kanan ke kiri (tidak komutatif, bersifat asosiatif).',
              'Contoh:\ng(2) = 7 dan f(7) = 17 -> (f o g)(2) = 17.',
            ],
            [
              'Bunga Majemuk &\nAnuitas (Bilangan Fase F)',
              'Perbedaan:\n1. Bunga Majemuk: bunga dihitung dari modal + bunga periode sebelumnya\n   Rumus: M_n = M_0 (1 + i)^n\n2. Anuitas (A): pembayaran cicilan tetap per periode (terdiri atas angsuran a_n + bunga b_n)\n   Rumus: A = a_n + b_n = (M · i) / (1 - (1 + i)^-n)',
              'Kunci:\nPada anuitas, angsuran makin membesar sementara bunga makin mengecil tiap bulan.',
            ],
          ],
        },
        {
          title: 'Tabel Rumus Cepat Fungsi Invers & Sifat Komposisi Invers',
          headers: ['Bentuk Fungsi Awal', 'Rumus Invers f^-1(x) & Trik Cepat', 'Contoh Singkat'],
          rows: [
            [
              'Linear:\nf(x) = ax + b',
              'Rumus:\nf^-1(x) = (x - b) / a (syarat a != 0)',
              'f(x) = 4x - 12 -> f^-1(x) = (x + 12) / 4',
            ],
            [
              'Pecahan Linear:\nf(x) = (ax + b) / (cx + d)',
              'Rumus Cepat:\nf^-1(x) = (-dx + b) / (cx - a)\nTrik:\nTukar posisi dan ubah tanda a dengan d (syarat x != a/c).',
              'f(x) = (2x + 1) / (x - 3) -> f^-1(x) = (3x + 1) / (x - 2)',
            ],
            [
              'Kuadrat & Invers Komposisi',
              'Rumus Kuadrat:\nf(x) = ax^2 + c -> f^-1(x) = akar((x - c) / a) dengan domain dibatasi\nAturan Invers Komposisi (Sepatu-Kaus Kaki):\n(f o g)^-1(x) = (g^-1 o f^-1)(x) | (f o f^-1)(x) = x',
              'f(x) = x^2 + 4 (x >= 0) -> f^-1(x) = akar(x - 4)',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Syarat Domain Real',
          detail:
            'Tiga Aturan Wajib:\n1. Penyebut pecahan != 0\n2. Isi akar kuadrat >= 0\n3. Isi akar di posisi penyebut > 0',
        },
        {
          heading: 'Urutan Kerja Komposisi',
          detail:
            'Aturan:\n1. (f o g)(x) = f(g(x)) dikerjakan dari kanan ke kiri\n2. Umumnya tidak komutatif: (f o g)(x) != (g o f)(x)',
        },
        {
          heading: 'Syarat Fungsi Punya Invers',
          detail:
            'Syarat Tunggal:\nSuatu fungsi hanya memiliki invers fungsi apabila bersifat Bijektif (korespondensi satu-satu: injektif sekaligus surjektif).',
        },
        {
          heading: 'Rumus Cepat Invers Pecahan & Komposisi',
          detail:
            'Rumus:\n1. Invers (ax+b)/(cx+d) = (-dx+b)/(cx-a)\n2. Invers komposisi: (f o g)^-1(x) = (g^-1 o f^-1)(x)',
        },
        {
          heading: 'Bunga Majemuk & Anuitas (CP Bilangan)',
          detail:
            'Rumus Keuangan:\n1. Bunga majemuk: M_n = M_0 (1 + i)^n\n2. Anuitas: A = Angsuran (a_n) + Bunga (b_n) tetap setiap periode',
        },
      ],
      companionNotes: [
        'Trik SAS: Saat mencari nilai angka (f o g)^-1(k), cukup selesaikan f(g(x)) = k atau gunakan g^-1(f^-1(k)) agar jauh lebih cepat.',
        'Ingat syarat irisan domain: operasi (f + g)(x) hanya terdefinisi di daerah irisan Df dan Dg.',
      ],
      examples: [
        {
          title: 'Hitung Cepat (f o g)(3)',
          caseText: 'f(x) = 2x + 3 dan g(x) = x^2 - 1.',
          sasKey: 'g(3) = 8 -> f(8) = 2(8) + 3 = 19.',
        },
        {
          title: 'Komposisi Biaya Produksi',
          caseText: 'Jumlah N(t) = 10t dan biaya C(N) = 5.000N + 20.000.',
          sasKey: '(C o N)(t) = 5.000(10t) + 20.000 = 50.000t + 20.000.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 1',
      goldenRuleText: '(f o g)(x) = f(g(x)) | Invers Pecahan = (-dx+b)/(cx-a) | (f o g)^-1 = g^-1 o f^-1 | Bunga Majemuk: M_n = M_0(1+i)^n.',
    },
    {
      id: 'mat-bab-2',
      number: 2,
      title: 'Lingkaran: Sudut, Tali Busur, Persamaan & Garis Singgung',
      illustrationId: 'mat-lingkaran-singgung',
      summary:
        'Menguasai unsur lingkaran (busur, juring, tali busur), teorema sudut pusat-keliling, segiempat tali busur, persamaan lingkaran, serta GSPL dan GSPD.',
      readingPassage: {
        title: 'Aplikasi Buku Paket: "Sabuk Penggerak Dua Katrol Industri"',
        source: 'Adaptasi Bab Lingkaran Matematika Kelas XI Kemendikdasmen',
        excerpt:
          'Pada mesin pompa tambak atau industri, dua roda berjari-jari R dan r dengan jarak pusat d dihubungkan sabuk menyinggung luar (GSPL) atau menyilang dalam (GSPD). Panjang lintasan sabuk dihitung memakai teorema Pythagoras terhadap selisih atau jumlah jari-jari.',
      },
      visualTables: [
        {
          title: 'Matriks Unsur, Teorema Sudut & Persamaan Lingkaran',
          headers: ['Konsep Lingkaran', 'Rumus Inti & Sifat Kunci', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Busur, Juring &\nTembereng',
              'Rumus:\n1. Panjang Busur = (α / 360°) × 2πr\n2. Luas Juring = (α / 360°) × πr²\n3. Luas Tembereng = Luas Juring - Luas Segitiga',
              'Contoh:\nSudut 90° -> luas juring = 1/4 luas lingkaran.',
            ],
            [
              'Sudut Pusat vs\nSudut Keliling',
              'Aturan:\n1. Sudut Pusat (α) = 2 × Sudut Keliling (β) pada busur sama\n2. Sudut keliling menghadap diameter selalu siku-siku (90°)',
              'Contoh:\nJika sudut keliling 35°, sudut pusatnya 70°.',
            ],
            [
              'Segiempat Tali Busur &\nGaris Singgung Tunggal',
              'Sifat:\n1. Segiempat Tali Busur: jumlah dua sudut berhadapan = 180°\n2. Garis singgung selalu tegak lurus (90°) dengan jari-jari di titik singgung\n3. Dua garis singgung dari 1 titik luar sama panjang',
              'Contoh:\nSudut P = 78° -> sudut R (hadapannya) = 102°.',
            ],
            [
              'Persamaan Lingkaran',
              'Rumus:\n1. Pusat (0, 0), jari-jari r: x² + y² = r²\n2. Pusat (a, b), jari-jari r: (x - a)² + (y - b)² = r²',
              'Contoh:\nPusat (2, -3), r = 5 -> (x - 2)² + (y + 3)² = 25.',
            ],
          ],
        },
        {
          title: 'Tabel Garis Singgung Persekutuan Luar (GSPL) & Dalam (GSPD) + Tripel Cepat',
          headers: ['Jenis / Alat Bantu', 'Rumus & Operasi Jari-Jari', 'Tripel Pythagoras Cepat'],
          rows: [
            [
              'GSPL\n(Sabuk Terbuka)',
              'Rumus:\nl = akar(d² - (R - r)²)\nKunci:\nJari-jari DIKURANGI (R - r).',
              'Tripel Dasar:\n3-4-5 | 6-8-10 | 9-12-15 | 12-16-20',
            ],
            [
              'GSPD\n(Sabuk Menyilang)',
              'Rumus:\np = akar(d² - (R + r)²)\nKunci:\nJari-jari DIJUMLAHKAN (R + r).',
              'Tripel Lanjut:\n5-12-13 | 10-24-26 | 8-15-17 | 7-24-25',
            ],
            [
              'Mencari Jarak Pusat (d)',
              'Rumus:\nd = akar(l² + (R - r)²) atau d = akar(p² + (R + r)²)\nCatatan:\nJarak pusat (d) adalah sisi miring terpanjang.',
              'Contoh GSPL:\nd=15, R=11, r=2 -> R-r=9 -> l=12 cm.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Sudut Pusat = 2 × Sudut Keliling',
          detail:
            'Sifat Sudut:\n1. Jika menghadap busur sama: Pusat = 2 × Keliling\n2. Sudut keliling menghadap diameter selalu 90°',
        },
        {
          heading: 'Segiempat Tali Busur',
          detail:
            'Aturan:\nPada segiempat tali busur ABCD, dua sudut berhadapan berjumlah 180° (A + C = 180° dan B + D = 180°).',
        },
        {
          heading: 'Panjang Busur & Luas Juring',
          detail:
            'Rumus:\n1. Busur = (α/360°) × 2πr\n2. Juring = (α/360°) × πr²',
        },
        {
          heading: 'Beda GSPL vs GSPD',
          detail:
            'Perbedaan Rumus:\n1. GSPL (Luar) mengurangkan jari-jari: l = akar(d² - (R - r)²)\n2. GSPD (Dalam) menjumlahkan jari-jari: p = akar(d² - (R + r)²)',
        },
        {
          heading: 'Persamaan Lingkaran Analitik',
          detail:
            'Bentuk Baku:\nLingkaran berpusat di P(a, b) berjari-jari r memenuhi (x - a)² + (y - b)² = r².',
        },
      ],
      companionNotes: [
        'Trik Hitung Cepat SAS: Cek tripel Pythagoras 3-4-5, 5-12-13, 8-15-17, 7-24-25 sebelum menghitung kuadrat besar.',
        'Perhatikan jenis singgung: LUAR pakai selisih (R - r), DALAM pakai jumlah (R + r).',
      ],
      examples: [
        {
          title: 'Hitung Cepat GSPL',
          caseText: 'd = 15 cm, R = 11 cm, r = 2 cm.',
          sasKey: 'R - r = 9 cm. Tripel 9-12-15 -> GSPL = akar(15² - 9²) = 12 cm.',
        },
        {
          title: 'Segiempat Tali Busur PQRS',
          caseText: 'Besar sudut P = 78° pada segiempat tali busur PQRS.',
          sasKey: 'Sudut R berhadapan dengan P = 180° - 78° = 102°.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 2',
      goldenRuleText: 'Pusat = 2×Keliling | Berhadapan = 180° | GSPL pakai (R-r); GSPD pakai (R+r) | Pusat (a,b): (x-a)²+(y-b)²=r².',
    },
    {
      id: 'mat-bab-3',
      number: 3,
      title: 'Statistika Lanjut (Regresi & Korelasi) + Matriks Dasar Fase F',
      illustrationId: 'mat-statistika-regresi',
      summary:
        'Analisis data bivariat (diagram pencar, regresi linear, interpolasi/ekstrapolasi, residu, korelasi r & determinasi r²) serta operasi, determinan, dan invers Matriks ordo 2×2.',
      readingPassage: {
        title: 'Studi Bivariat & Matriks: "Jam Belajar–Nilai Ujian serta Sistem Persamaan"',
        source: 'Adaptasi Buku Matematika Kelas XI Kemendikdasmen (TA 2026–2027)',
        excerpt:
          'Pada statistika bivariat, variabel bebas (X) diletakkan di sumbu mendatar dan variabel terikat (Y) di sumbu tegak, dengan garis regresi y_topi = a + bx selalu melewati (x_rata, y_rata). Pada aljabar matriks A = [[a, b], [c, d]], determinan ad - bc menentukan ada tidaknya invers.',
      },
      visualTables: [
        {
          title: 'Matriks Rumus Regresi Linear, Interpolasi, Residu & Matriks 2×2',
          headers: ['Konsep', 'Rumus & Sifat Wajib Hafal', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Variabel X vs Y &\nGaris Regresi',
              'Aturan:\n1. X = Bebas (sumbu mendatar); Y = Terikat (sumbu tegak)\n2. Gradien b = SSxy / SSxx = [nΣxy - (Σx)(Σy)] / [nΣx² - (Σx)²]\n3. Konstanta a = y_rata - b · x_rata\n4. Garis y_topi = a + bx WAJIB lewat titik pusat (x_rata, y_rata)',
              'Contoh:\ny_topi = 45 + 6x.\nJika x=5 -> y_topi = 75.',
            ],
            [
              'Interpolasi, Ekstrapolasi\n& Residu (e)',
              'Perbedaan:\n1. Interpolasi: prediksi DI DALAM rentang data (lebih akurat)\n2. Ekstrapolasi: prediksi DI LUAR rentang data (rawan meleset)\n3. Residu: e = y_aktual - y_topi (metode kuadrat terkecil meminimalkan Σe²)',
              'Contoh:\nAktual 80, prediksi 75 -> residu = +5.',
            ],
            [
              'Matriks Ordo 2×2\n(Operasi, Det & Invers)',
              'Rumus Dasar:\n1. Transpose A^T: tukar baris menjadi kolom\n2. Determinan A = [[a,b],[c,d]]: det(A) = ad - bc\n3. Invers A^-1 = [1 / (ad - bc)] · [[d, -b], [-c, a]]\nSyarat:\nMatriks punya invers hanya jika det(A) != 0 (nonsingular).',
              'Kunci:\nJika ad - bc = 0 -> matriks singular (tidak punya invers).',
            ],
          ],
        },
        {
          title: 'Tabel Interpretasi Koefisien Korelasi Pearson (r) & Determinasi (r²)',
          headers: ['Nilai |r| & Rumus', 'Kategori & Pola Diagram Pencar', 'Koefisien Determinasi r² (%)'],
          rows: [
            [
              '0,00 – 0,19',
              'Sangat Lemah / Tidak Berkorelasi:\nTitik menyebar acak tidak membentuk pola garis.',
              '0% – 3,6% variasi Y dijelaskan X.',
            ],
            [
              '0,20 – 0,59',
              'Lemah hingga Sedang:\nPola garis mulai terlihat namun titik masih renggang.',
              '4% – 34,8% variasi Y dijelaskan X.',
            ],
            [
              '0,60 – 0,79',
              'Kuat:\nTitik berkumpul cukup rapat mengikuti garis tren.',
              '36% – 62,4% variasi Y dijelaskan X.',
            ],
            [
              '0,80 – 1,00\n& Rumus Pearson',
              'Sangat Kuat (1 = Sempurna):\nr (+) naik kiri-bawah ke kanan-atas | r (-) turun kiri-atas ke kanan-bawah.\nRumus: r = SSxy / akar(SSxx · SSyy) | Batas: -1 <= r <= +1.',
              'r = 0,8 -> r² = 0,64 = 64%.\nIngat: korelasi tidak otomatis sebab-akibat!',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Sumbu & Arah Diagram Pencar',
          detail:
            'Ketentuan:\n1. Sumbu X = variabel bebas; Sumbu Y = variabel terikat\n2. Naik kiri-bawah ke kanan-atas = korelasi positif (+); turun = negatif (-)',
        },
        {
          heading: 'Titik Pusat & Gradien Regresi',
          detail:
            'Sifat Wajib:\n1. Garis y_topi = a + bx selalu melalui titik rata-rata (x_rata, y_rata)\n2. Tanda gradien b selalu sama dengan tanda korelasi r',
        },
        {
          heading: 'Interpolasi, Ekstrapolasi & Residu',
          detail:
            'Perbedaan:\n1. Interpolasi (dalam rentang data) lebih akurat daripada ekstrapolasi (luar rentang)\n2. Residu e = y_aktual - y_topi',
        },
        {
          heading: 'Rentang r & Makna Determinasi r²',
          detail:
            'Batas & Makna:\n1. Nilai Pearson r wajib memenuhi -1 <= r <= +1\n2. r² menunjukkan persentase variasi Y yang dijelaskan oleh variabel X',
        },
        {
          heading: 'Matriks: Transpose, Determinan & Invers 2×2',
          detail:
            'Rumus Inti:\n1. det(A) = ad - bc\n2. Invers A^-1 = [1/(ad - bc)] · [[d, -b], [-c, a]]\n3. Syarat punya invers: det(A) != 0',
        },
      ],
      companionNotes: [
        'Trik cepat soal regresi: jika soal memberi y_topi = a + bx dan x_rata, langsung cari y_rata = a + b·x_rata.',
        'Ingat batas nilai korelasi Pearson r adalah -1 sampai +1; nilai seperti r = 1,25 pasti mustahil.',
      ],
      examples: [
        {
          title: 'Prediksi Nilai Regresi',
          caseText: 'Persamaan regresi y_topi = 45 + 6x untuk jam belajar X.',
          sasKey: 'Untuk X = 5 jam -> y_topi = 45 + 6(5) = 75.',
        },
        {
          title: 'Menghitung Determinasi r²',
          caseText: 'Korelasi biaya iklan dan omzet r = 0,8.',
          sasKey: 'Determinasi r² = (0,8)² = 0,64 = 64%.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 3',
      goldenRuleText: 'y_topi = a + bx lewat (x_rata, y_rata) | -1 <= r <= 1 | Determinasi = r² | Matriks 2×2: det = ad-bc.',
    },
  ],
  quickReviewPoints: [
    'Syarat domain real: penyebut != 0, isi akar kuadrat >= 0; fungsi punya invers hanya jika bijektif.',
    'Komposisi (f o g)(x) = f(g(x)) [kanan ke kiri]; Invers pecahan (ax+b)/(cx+d) = (-dx+b)/(cx-a); Bunga Majemuk M_n = M_0(1+i)^n.',
    'Sudut Pusat = 2 × Sudut Keliling (busur sama); sudut menghadap diameter = 90°; hadapan segiempat tali busur = 180°.',
    'GSPL = akar(d² - (R - r)²); GSPD = akar(d² - (R + r)²); Persamaan lingkaran = (x-a)² + (y-b)² = r².',
    'Regresi y_topi = a + bx selalu lewat (x_rata, y_rata); tanda b = tanda r; determinasi = r²; -1 <= r <= 1.',
    'Matriks 2×2 [[a,b],[c,d]]: det = ad - bc; invers A^-1 = [1/(ad-bc)]·[[d,-b],[-c,a]] jika det != 0.',
  ],
  coreRules: [
    { title: 'Invers, Komposisi & Keuangan', formula: '(-dx+b)/(cx-a) | (f o g)^-1 = g^-1 o f^-1 | M_n = M_0(1+i)^n' },
    { title: 'GSPL vs GSPD', formula: 'Luar: akar(d^2 - (R-r)^2) | Dalam: akar(d^2 - (R+r)^2)' },
    { title: 'Sudut & Lingkaran', formula: 'Pusat = 2×Keliling | Berhadapan = 180° | (x-a)^2+(y-b)^2=r^2' },
    { title: 'Regresi, Pearson & Matriks', formula: 'a = y_rata - b·x_rata | R^2 = r^2 | det(A) = ad - bc' },
  ],
  sasTips: [
    'Hafalkan tripel Pythagoras (3-4-5, 5-12-13, 8-15-17, 7-24-25) untuk mempercepat hitungan GSPL dan GSPD.',
    'Cek apakah soal menanyakan garis singgung LUAR (R - r) atau DALAM (R + r) sebelum memasukkan angka.',
    'Untuk soal (f o g)^-1(k), langsung balik step: cari f^-1(k) lalu masukkan ke g^-1.',
    'Ingat gradien regresi b bertanda sama dengan korelasi r, dan garis regresi pasti lewat titik rata-rata (x_rata, y_rata).',
  ],
  officialSources: [
    {
      title: 'Matematika untuk SMA/SMK Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Dicky Susanto, Savitri K. Sihombing, dkk.)',
      description: 'Buku siswa resmi Kurikulum Merdeka TA 2026–2027 mencakup Komposisi & Invers Fungsi, Lingkaran, dan Statistika.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Ruang GTK — Capaian Pembelajaran Matematika Fase F',
      publisher: 'Kemendikdasmen RI',
      description: 'Capaian pembelajaran (termasuk Bilangan/Bunga Majemuk, Matriks, Fungsi, Lingkaran, dan Regresi) untuk SMA Kelas XI.',
      url: 'https://guru.kemendikdasmen.go.id',
    },
    {
      title: 'Zenius & Erlangga — Bank Soal & Pembahasan Matematika Kelas XI',
      publisher: 'Zenius Education & Penerbit Erlangga',
      description: 'Pendalaman konsep fungsi komposisi-invers, matriks 2x2, bunga majemuk, lingkaran, dan korelasi Pearson.',
      url: 'https://www.zenius.net',
    },
    {
      title: 'Ruangguru — Artikel & Bank Soal Matematika Kelas 11 Kurikulum Merdeka',
      publisher: 'Ruangguru Indonesia',
      description: 'Pembahasan ringkas konsep komposisi-invers fungsi, garis singgung lingkaran, serta diagram pencar regresi linear.',
      url: 'https://www.ruangguru.com',
    },
  ],
  questions: [
    {
      id: 'mat-q1',
      chapterId: 'mat-bab-1',
      chapterTitle: 'Komposisi Fungsi dan Fungsi Invers',
      prompt: 'Diketahui f(x) = 3x - 4 dan g(x) = x + 5. Nilai dari (f o g)(2) adalah ....',
      options: ['17', '11', '7', '21'],
      correctIndex: 0,
      explanation: 'Hitung g(2) = 2 + 5 = 7, lalu substitusikan ke f(7) = 3(7) - 4 = 21 - 4 = 17.',
    },
    {
      id: 'mat-q2',
      chapterId: 'mat-bab-1',
      chapterTitle: 'Komposisi Fungsi dan Fungsi Invers',
      prompt: 'Daerah asal alami (domain) agar fungsi f(x) = akar(2x - 8) menghasilkan bilangan real adalah ....',
      options: ['x >= 2', 'x >= 4', 'x <= 4', 'x > 8'],
      correctIndex: 1,
      explanation: 'Syarat bilangan di dalam akar kuadrat real adalah 2x - 8 >= 0, sehingga 2x >= 8 dan diperoleh x >= 4.',
    },
    {
      id: 'mat-q3',
      chapterId: 'mat-bab-1',
      chapterTitle: 'Komposisi Fungsi dan Fungsi Invers',
      prompt: 'Jika f(x) = 4x - 12, maka rumus fungsi invers f^-1(x) adalah ....',
      options: ['(x - 12) / 4', '4x + 12', '(x + 12) / 4', '(12 - x) / 4'],
      correctIndex: 2,
      explanation: 'Misalkan y = 4x - 12, maka 4x = y + 12 sehingga x = (y + 12)/4. Jadi f^-1(x) = (x + 12)/4.',
    },
    {
      id: 'mat-q4',
      chapterId: 'mat-bab-1',
      chapterTitle: 'Komposisi Fungsi dan Fungsi Invers',
      prompt: 'Perhatikan tabel pasangan fungsi f dan g pada beberapa nilai x berikut ini untuk menentukan nilai komposisi.',
      questionTable: {
        title: 'Tabel Nilai Diskrit Fungsi f(x) dan g(x)',
        headers: ['x', '1', '2', '3', '4'],
        rows: [
          ['f(x)', '4', '1', '3', '2'],
          ['g(x)', '3', '4', '2', '1'],
        ],
      },
      options: [
        'Nilai (f o g)(1) = 4',
        'Nilai (g o f)(2) = 1',
        'Nilai f^-1(4) = 3',
        'Nilai (f o g)(2) = 2',
      ],
      correctIndex: 3,
      explanation: 'Dari tabel: g(2) = 4, lalu f(g(2)) = f(4) = 2. Sedangkan (f o g)(1) = f(3) = 3, (g o f)(2) = g(1) = 3, dan f^-1(4) = 1.',
    },
    {
      id: 'mat-q5',
      chapterId: 'mat-bab-1',
      chapterTitle: 'Komposisi Fungsi dan Fungsi Invers',
      prompt: 'Fungsi f(x) = (2x + 5) / (x - 3) dengan x != 3 memiliki fungsi invers f^-1(x) yaitu ....',
      options: [
        '(3x + 5) / (x - 2)',
        '(-3x + 5) / (x + 2)',
        '(3x - 5) / (x + 2)',
        '(2x - 3) / (x + 5)',
      ],
      correctIndex: 0,
      explanation: 'Memakai rumus cepat f(x) = (ax+b)/(cx+d) -> f^-1(x) = (-dx+b)/(cx-a): dengan a=2, b=5, c=1, d=-3, diperoleh (3x + 5)/(x - 2).',
    },
    {
      id: 'mat-q6',
      chapterId: 'mat-bab-1',
      chapterTitle: 'Komposisi Fungsi dan Fungsi Invers',
      prompt: 'Diketahui f(x) = x + 4 dan (f o g)(x) = 3x - 2. Rumus fungsi g(x) yang memenuhi adalah ....',
      options: ['3x + 2', '3x - 6', '3x - 4', '3x + 6'],
      correctIndex: 1,
      explanation: 'f(g(x)) = g(x) + 4 = 3x - 2, maka g(x) = 3x - 2 - 4 = 3x - 6.',
    },
    {
      id: 'mat-q7',
      chapterId: 'mat-bab-1',
      chapterTitle: 'Komposisi Fungsi dan Fungsi Invers',
      prompt: 'Sebuah pabrik roti memproduksi adonan sebanyak A(x) = 2x + 1 kg dari x kg tepung, lalu dari t kg adonan dihasilkan B(t) = 15t kemasan roti. Banyak kemasan roti yang dihasilkan dari 10 kg tepung adalah ....',
      options: ['210 kemasan', '300 kemasan', '315 kemasan', '330 kemasan'],
      correctIndex: 2,
      explanation: 'Hitung A(10) = 2(10) + 1 = 21 kg adonan, lalu B(21) = 15 × 21 = 315 kemasan roti.',
    },
    {
      id: 'mat-q8',
      chapterId: 'mat-bab-1',
      chapterTitle: 'Komposisi Fungsi dan Fungsi Invers',
      prompt: 'Agar sebuah fungsi f memetakan himpunan A ke B memiliki fungsi invers f^-1 yang juga sah merupakan fungsi, sifat pemetaan yang wajib dipenuhi f adalah ....',
      options: [
        'fungsi konstan saja',
        'fungsi surjektif saja',
        'fungsi periodik saja',
        'fungsi bijektif penuh',
      ],
      correctIndex: 3,
      explanation: 'Syarat mutlak sebuah fungsi mempunyai fungsi invers adalah bersifat bijektif (berkorespondensi satu-satu, yaitu sekaligus injektif dan surjektif).',
    },
    {
      id: 'mat-q9',
      chapterId: 'mat-bab-1',
      chapterTitle: 'Komposisi Fungsi dan Fungsi Invers',
      prompt: 'Jika f(x) = x^2 + 3x dan g(x) = x - 2, hasil operasi aljabar fungsi (f - g)(4) adalah ....',
      options: ['26', '28', '30', '22'],
      correctIndex: 0,
      explanation: 'Hitung f(4) = 16 + 12 = 28 dan g(4) = 4 - 2 = 2. Maka (f - g)(4) = 28 - 2 = 26.',
    },
    {
      id: 'mat-q10',
      chapterId: 'mat-bab-1',
      chapterTitle: 'Komposisi Fungsi dan Fungsi Invers',
      prompt: 'Diketahui f(x) = 5x - 3 dan g(x) = x + 2. Nilai dari (g^-1 o f^-1)(17) adalah ....',
      options: ['4', '2', '6', '8'],
      correctIndex: 1,
      explanation: 'f^-1(17): 5x - 3 = 17 -> 5x = 20 -> x = 4. Lalu g^-1(4): x + 2 = 4 -> x = 2.',
    },
    {
      id: 'mat-q11',
      chapterId: 'mat-bab-2',
      chapterTitle: 'Lingkaran: Sudut, Tali Busur & Garis Singgung',
      prompt: 'Pada sebuah lingkaran berpusat di O, sudut pusat AOB dan sudut keliling ACB menghadap busur AB yang sama. Jika besar sudut ACB = 38 derajat, maka besar sudut AOB adalah ....',
      options: ['19 derajat', '52 derajat', '76 derajat', '142 derajat'],
      correctIndex: 2,
      explanation: 'Sudut pusat sama dengan 2 × sudut keliling yang menghadap busur yang sama, sehingga sudut AOB = 2 × 38 = 76 derajat.',
    },
    {
      id: 'mat-q12',
      chapterId: 'mat-bab-2',
      chapterTitle: 'Lingkaran: Sudut, Tali Busur & Garis Singgung',
      prompt: 'Titik P, Q, R, dan S terletak pada keliling lingkaran membentuk segiempat tali busur PQRS. Jika sudut P = 84 derajat dan sudut Q = 105 derajat, maka selisih sudut R dan sudut S adalah ....',
      options: ['11 derajat', '15 derajat', '19 derajat', '21 derajat'],
      correctIndex: 3,
      explanation: 'Pada segiempat tali busur, sudut berhadapan berjumlah 180°. Sudut R = 180 - 84 = 96°, dan sudut S = 180 - 105 = 75°. Selisihnya = 96 - 75 = 21 derajat.',
    },
    {
      id: 'mat-q13',
      chapterId: 'mat-bab-2',
      chapterTitle: 'Lingkaran: Sudut, Tali Busur & Garis Singgung',
      prompt: 'Garis AB menyinggung lingkaran berpusat di O pada titik B. Jika panjang jari-jari OB = 9 cm dan jarak OA = 15 cm, maka panjang garis singgung AB adalah ....',
      options: ['12 cm', '10 cm', '14 cm', '18 cm'],
      correctIndex: 0,
      explanation: 'Garis singgung tegak lurus jari-jari di titik B (sudut B = 90°). Dengan teorema Pythagoras: AB = akar(15^2 - 9^2) = akar(225 - 81) = akar(144) = 12 cm.',
    },
    {
      id: 'mat-q14',
      chapterId: 'mat-bab-2',
      chapterTitle: 'Lingkaran: Sudut, Tali Busur & Garis Singgung',
      prompt: 'Dua lingkaran memiliki jari-jari R = 14 cm dan r = 4 cm. Jika jarak antara kedua pusat lingkaran adalah 26 cm, panjang garis singgung persekutuan luar (GSPL) keduanya adalah ....',
      options: ['20 cm', '24 cm', '22 cm', '18 cm'],
      correctIndex: 1,
      explanation: 'GSPL = akar(d^2 - (R - r)^2) = akar(26^2 - (14 - 4)^2) = akar(676 - 100) = akar(576) = 24 cm.',
    },
    {
      id: 'mat-q15',
      chapterId: 'mat-bab-2',
      chapterTitle: 'Lingkaran: Sudut, Tali Busur & Garis Singgung',
      prompt: 'Dua lingkaran berjari-jari 5 cm dan 3 cm mempunyai jarak antar-pusat 17 cm. Panjang garis singgung persekutuan dalam (GSPD) kedua lingkaran tersebut adalah ....',
      options: ['12 cm', '14 cm', '15 cm', '16 cm'],
      correctIndex: 2,
      explanation: 'GSPD = akar(d^2 - (R + r)^2) = akar(17^2 - (5 + 3)^2) = akar(289 - 64) = akar(225) = 15 cm.',
    },
    {
      id: 'mat-q16',
      chapterId: 'mat-bab-2',
      chapterTitle: 'Lingkaran: Sudut, Tali Busur & Garis Singgung',
      prompt: 'Perhatikan tabel data ukuran beberapa pasang lingkaran berikut untuk menentukan panjang garis singgungnya.',
      questionTable: {
        title: 'Data Ukuran Pasangan Roda / Lingkaran',
        headers: ['Pasangan', 'Jarak Pusat (d)', 'R (cm)', 'r (cm)', 'Jenis Garis Singgung'],
        rows: [
          ['P1', '13 cm', '8', '3', 'Luar (GSPL)'],
          ['P2', '10 cm', '4', '2', 'Dalam (GSPD)'],
          ['P3', '25 cm', '12', '5', 'Luar (GSPL)'],
          ['P4', '20 cm', '9', '3', 'Dalam (GSPD)'],
        ],
      },
      options: [
        'Panjang garis singgung P1 adalah 10 cm',
        'Panjang garis singgung P2 adalah 6 cm',
        'Panjang garis singgung P3 adalah 20 cm',
        'Panjang garis singgung P4 adalah 16 cm',
      ],
      correctIndex: 3,
      explanation: 'Pada P4 (GSPD): akar(20^2 - (9 + 3)^2) = akar(400 - 144) = akar(256) = 16 cm. P1 = 12 cm, P2 = 8 cm, P3 = 24 cm.',
    },
    {
      id: 'mat-q17',
      chapterId: 'mat-bab-2',
      chapterTitle: 'Lingkaran: Sudut, Tali Busur & Garis Singgung',
      prompt: 'Jika segmen AB adalah diameter lingkaran dan titik C terletak pada keliling lingkaran (bukan di A maupun B), maka besar sudut ACB selalu ....',
      options: ['90 derajat', '45 derajat', '60 derajat', '120 derajat'],
      correctIndex: 0,
      explanation: 'Sudut pusat AOB yang berupa garis lurus (diameter) bernilai 180°, sehingga sudut keliling ACB yang menghadap diameter bernilai setengahnya yaitu 90°.',
    },
    {
      id: 'mat-q18',
      chapterId: 'mat-bab-2',
      chapterTitle: 'Lingkaran: Sudut, Tali Busur & Garis Singgung',
      prompt: 'Panjang garis singgung persekutuan dalam dua lingkaran adalah 24 cm dan jarak kedua pusatnya 25 cm. Jika salah satu jari-jari bernilai 4 cm, panjang jari-jari lainnya adalah ....',
      options: ['5 cm', '3 cm', '7 cm', '2 cm'],
      correctIndex: 1,
      explanation: 'Dari GSPD: (R + r)^2 = d^2 - p^2 = 25^2 - 24^2 = 625 - 576 = 49, sehingga R + r = 7 cm. Karena salah satu = 4 cm, jari-jari lainnya = 7 - 4 = 3 cm.',
    },
    {
      id: 'mat-q19',
      chapterId: 'mat-bab-2',
      chapterTitle: 'Lingkaran: Sudut, Tali Busur & Garis Singgung',
      prompt: 'Taman berbentuk lingkaran di Alun-alun Sidoarjo memiliki jari-jari r = 21 m. Jika satu sektor taman berupa juring bersudut pusat 60 derajat akan ditanami rumput gajah (pi = 22/7), luas sektor yang ditanami rumput adalah ....',
      options: ['154 m^2', '462 m^2', '231 m^2', '693 m^2'],
      correctIndex: 2,
      explanation: 'Luas juring = (60/360) x (22/7) x 21 x 21 = (1/6) x 1.386 = 231 m^2.',
    },
    {
      id: 'mat-q20',
      chapterId: 'mat-bab-2',
      chapterTitle: 'Lingkaran: Sudut, Tali Busur & Garis Singgung',
      prompt: 'Dua buah katrol berjari-jari sama yaitu 7 cm dipasang dengan jarak kedua titik pusatnya 30 cm. Panjang sabuk lurus (bagian garis singgung persekutuan luar) di sisi atas antara kedua katrol tersebut adalah ....',
      options: ['23 cm', '37 cm', '16 cm', '30 cm'],
      correctIndex: 3,
      explanation: 'Karena R = r = 7 cm, maka R - r = 0. Panjang GSPL = akar(30^2 - 0^2) = 30 cm.',
    },
    {
      id: 'mat-q21',
      chapterId: 'mat-bab-3',
      chapterTitle: 'Statistika Lanjut: Diagram Pencar, Regresi Linear & Korelasi',
      prompt: 'Dalam penelitian pengaruh lama waktu bermain gim (jam/hari) terhadap nilai ulangan Matematika siswa, variabel yang sebaiknya ditempatkan pada sumbu horizontal (X) diagram pencar adalah ....',
      options: [
        'Lama waktu bermain gim sebagai variabel bebas',
        'Nilai ulangan Matematika sebagai variabel bebas',
        'Nomor absen siswa sebagai variabel terikat',
        'Banyaknya soal ulangan sebagai variabel acak',
      ],
      correctIndex: 0,
      explanation: 'Sumbu X (absis) pada diagram pencar ditempati oleh variabel bebas/prediktor (lama bermain gim), sedangkan sumbu Y ditempati variabel terikat (nilai ulangan).',
    },
    {
      id: 'mat-q22',
      chapterId: 'mat-bab-3',
      chapterTitle: 'Statistika Lanjut: Diagram Pencar, Regresi Linear & Korelasi',
      prompt: 'Jika titik-titik pada diagram pencar menunjukkan kecenderungan menurun dari kiri atas ke kanan bawah membentuk pola hampir lurus, hal tersebut mengindikasikan adanya ....',
      options: [
        'Korelasi positif kuat antara X dan Y',
        'Korelasi negatif kuat antara X dan Y',
        'Tidak ada korelasi antara X dan Y',
        'Kesalahan pengukuran pada sumbu X',
      ],
      correctIndex: 1,
      explanation: 'Tren menurun dari kiri atas ke kanan bawah berarti semakin besar X, nilai Y semakin kecil—dinamakan korelasi linear negatif.',
    },
    {
      id: 'mat-q23',
      chapterId: 'mat-bab-3',
      chapterTitle: 'Statistika Lanjut: Diagram Pencar, Regresi Linear & Korelasi',
      prompt: 'Persamaan garis regresi linear hubungan biaya iklan X (dalam juta rupiah) dan hasil penjualan Y (dalam juta rupiah) adalah y_topi = 12 + 4,5x. Jika biaya iklan dinaikkan sebesar 2 juta rupiah, penjualan diprediksi meningkat sebesar ....',
      options: ['4,5 juta rupiah', '16,5 juta rupiah', '9,0 juta rupiah', '21,0 juta rupiah'],
      correctIndex: 2,
      explanation: 'Gradien b = 4,5 artinya setiap kenaikan 1 juta biaya iklan menaikkan prediksi penjualan 4,5 juta. Untuk kenaikan 2 juta: 2 × 4,5 = 9,0 juta rupiah.',
    },
    {
      id: 'mat-q24',
      chapterId: 'mat-bab-3',
      chapterTitle: 'Statistika Lanjut: Diagram Pencar, Regresi Linear & Korelasi',
      prompt: 'Perhatikan tabel hasil pengamatan suhu ruangan (X dalam °C) dan penjualan minuman hangat (Y dalam gelas) di kantin sekolah.',
      questionTable: {
        title: 'Data Bivariat Suhu vs Penjualan Minuman Hangat',
        headers: ['Hari ke-', '1', '2', '3', '4', '5'],
        rows: [
          ['Suhu X (°C)', '22', '24', '26', '28', '30'],
          ['Penjualan Y (gelas)', '50', '44', '38', '32', '26'],
        ],
      },
      options: [
        'Persamaan regresi yang tepat adalah y_topi = 116 + 3x',
        'Korelasi antara suhu dan penjualan bernilai r = 0',
        'Setiap suhu naik 2 derajat, penjualan naik 6 gelas',
        'Persamaan regresi yang tepat adalah y_topi = 116 - 3x',
      ],
      correctIndex: 3,
      explanation: 'Setiap X naik 2, Y turun 6 -> gradien b = -6/2 = -3. Rata-rata X = 26, rata-rata Y = 38. Maka a = 38 - (-3)(26) = 38 + 78 = 116. Jadi y_topi = 116 - 3x.',
    },
    {
      id: 'mat-q25',
      chapterId: 'mat-bab-3',
      chapterTitle: 'Statistika Lanjut: Diagram Pencar, Regresi Linear & Korelasi',
      prompt: 'Diketahui nilai koefisien korelasi Pearson antara jumlah jam latihan dan skor lari adalah r = -0,90. Koefisien determinasi (r^2) dari hubungan kedua variabel tersebut sebesar ....',
      options: ['81%', '90%', '-81%', '19%'],
      correctIndex: 0,
      explanation: 'Koefisien determinasi adalah r^2 = (-0,90)^2 = 0,81 = 81% (selalu bernilai non-negatif).',
    },
    {
      id: 'mat-q26',
      chapterId: 'mat-bab-3',
      chapterTitle: 'Statistika Lanjut: Diagram Pencar, Regresi Linear & Korelasi',
      prompt: 'Suatu himpunan data bivariat memiliki rata-rata x_rata = 8 dan y_rata = 25. Jika gradien garis regresi kuadrat terkecil adalah b = 2,5, maka nilai konstanta perpotongan sumbu Y (a) adalah ....',
      options: ['10', '5', '15', '20'],
      correctIndex: 1,
      explanation: 'Garis regresi selalu melewati titik (x_rata, y_rata): a = y_rata - b·x_rata = 25 - (2,5 × 8) = 25 - 20 = 5.',
    },
    {
      id: 'mat-q27',
      chapterId: 'mat-bab-3',
      chapterTitle: 'Statistika Lanjut: Diagram Pencar, Regresi Linear & Korelasi',
      prompt: 'Manakah nilai koefisien korelasi Pearson (r) berikut yang menunjukkan hubungan linear PALING LEMAH meskipun memiliki tanda arah?',
      options: ['r = -0,92', 'r = +0,85', 'r = -0,12', 'r = -0,68'],
      correctIndex: 2,
      explanation: 'Kekuatan korelasi diukur dari nilai mutlak |r|. Nilai |-0,12| = 0,12 paling mendekati 0 sehingga hubungannya paling lemah.',
    },
    {
      id: 'mat-q28',
      chapterId: 'mat-bab-3',
      chapterTitle: 'Statistika Lanjut: Diagram Pencar, Regresi Linear & Korelasi',
      prompt: 'Perhatikan tabel perbandingan empat penelitian statistika siswa kelas XI IPS berikut ini.',
      questionTable: {
        title: 'Ringkasan Koefisien Korelasi & Regresi',
        headers: ['Studi', 'Nilai r', 'Persamaan Regresi'],
        rows: [
          ['S1', '+0,88', 'y_topi = 15 + 2,4x'],
          ['S2', '-0,75', 'y_topi = 90 - 1,8x'],
          ['S3', '+0,14', 'y_topi = 40 + 0,2x'],
          ['S4', '-0,95', 'y_topi = 100 - 4,0x'],
        ],
      },
      options: [
        'Studi S1 memiliki korelasi lebih kuat daripada S4',
        'Studi S3 memiliki variasi Y yang paling besar dijelaskan X',
        'Studi S2 memiliki gradien positif sehingga Y selalu naik',
        'Studi S4 memiliki hubungan linear terkuat dengan arah negatif',
      ],
      correctIndex: 3,
      explanation: '|r| pada S4 adalah 0,95 (paling mendekati 1 dibanding 0,88, 0,75, dan 0,14) dengan tanda negatif (berbanding terbalik).',
    },
    {
      id: 'mat-q29',
      chapterId: 'mat-bab-3',
      chapterTitle: 'Statistika Lanjut: Diagram Pencar, Regresi Linear & Korelasi',
      prompt: 'Seorang peneliti mendapati koefisien korelasi r = +0,91 antara penjualan es krim dan jumlah pengunjung pantai setiap bulan. Kesimpulan ilmiah yang paling tepat dan bebas miskonsepsi adalah ....',
      options: [
        'Keduanya berkorelasi kuat, belum tentu saling menyebabkan',
        'Membeli es krim pasti langsung menyebabkan pantai menjadi ramai',
        'Ramainya pantai mustahil dipengaruhi oleh faktor musim panas',
        'Korelasi di atas 0,90 selalu membuktikan hubungan sebab-akibat tunggal',
      ],
      correctIndex: 0,
      explanation: 'Prinsip utama statistika menyatakan bahwa korelasi tidak sama dengan kausalitas; bisa jadi keduanya sama-sama dipicu variabel perancu (cuaca panas/musim liburan).',
    },
    {
      id: 'mat-q30',
      chapterId: 'mat-bab-3',
      chapterTitle: 'Statistika Lanjut: Diagram Pencar, Regresi Linear & Korelasi',
      prompt: 'Data regresi berat paket (X, rentang 1 kg hingga 10 kg) dan ongkos kirim (Y) menghasilkan y_topi = 8.000 + 3.500x. Memprediksi ongkos untuk paket 6 kg disebut ....',
      options: [
        'Ekstrapolasi karena di luar rentang data',
        'Interpolasi karena di dalam rentang data',
        'Koreksi residu karena menghasilkan sisa nol',
        'Standarisasi karena mengubah satuan kilogram',
      ],
      correctIndex: 1,
      explanation: 'Karena X = 6 kg berada di dalam rentang observasi data asal (1 kg sampai 10 kg), proses prediksi ini disebut interpolasi.',
    },
  ],
};
