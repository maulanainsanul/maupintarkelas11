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
  bookRef: 'Dicky Susanto, dkk. — Matematika untuk SMA/SMK Kelas XI (Kemendikbudristek)',
  description:
    'Menguasai Komposisi Fungsi dan Fungsi Invers (daerah asal/hasil dan aljabar fungsi), Lingkaran (sudut pusat/keliling, tali busur, segiempat tali busur, dan garis singgung persekutuan), serta Statistika Lanjut (diagram pencar/scatter plot, regresi linear, dan korelasi).',
  chapters: [
    {
      id: 'mat-bab-1',
      number: 1,
      title: 'Komposisi Fungsi dan Fungsi Invers',
      illustrationId: 'mat-fungsi-invers',
      summary:
        'Fungsi memetakan setiap anggota daerah asal (domain) tepat satu ke daerah kawan (kodomain). Dua fungsi dapat digabungkan lewat operasi aljabar maupun komposisi (f o g)(x) = f(g(x)), serta dibalik melalui fungsi invers f^-1(x) jika bersifat bijektif.',
      readingPassage: {
        title: 'Masalah Kontekstual Buku Paket: "Komposisi Biaya Produksi Batik & Kerupuk UMKM"',
        source: 'Adaptasi Buku Matematika Kelas XI Kemendikbudristek (Dicky Susanto, dkk.)',
        excerpt:
          'Sebuah rumah produksi UMKM di Sidoarjo memproses bahan mentah x (kg) menjadi adonan kerupuk melalui fungsi g(x) = 4x + 2 (bungkus), lalu total biaya pengemasan dan penggorengan mengikuti fungsi f(m) = 5.000m + 15.000 (rupiah). Untuk mengetahui biaya langsung dari berat bahan mentah x, digunakan fungsi komposisi (f o g)(x) = f(g(x)), sedangkan untuk melacak kebutuhan bahan mentah dari total anggaran dipakai fungsi invers.',
      },
      numberedPoints: [
        {
          heading: 'Domain, Kodomain, dan Range Fungsi',
          detail:
            'Fungsi pecahan f(x) = p(x)/q(x) terdefinisi bila penyebut q(x) != 0. Fungsi akar kuadrat f(x) = akar(g(x)) terdefinisi pada bilangan real bila g(x) >= 0. Himpunan semua keluaran nyata disebut daerah hasil (range).',
        },
        {
          heading: 'Operasi Aljabar Fungsi',
          detail:
            'Penjumlahan (f+g)(x) = f(x)+g(x), pengurangan (f-g)(x) = f(x)-g(x), perkalian (f·g)(x) = f(x)·g(x), dan pembagian (f/g)(x) = f(x)/g(x) dengan syarat g(x) != 0. Domain hasilnya adalah irisan domain f dan g.',
        },
        {
          heading: 'Komposisi Fungsi & Sifatnya',
          detail:
            'Komposisi (f o g)(x) = f(g(x)) berarti g bekerja lebih dulu, lalu hasilnya dimasukkan ke f. Komposisi tidak bersifat komutatif ((f o g)(x) != (g o f)(x) secara umum), namun bersifat asosiatif ((f o g) o h = f o (g o h)).',
        },
        {
          heading: 'Syarat dan Cara Menentukan Fungsi Invers',
          detail:
            'Fungsi f memiliki invers f^-1 yang juga merupakan fungsi hanya jika f berkorespondensi satu-satu (bijektif). Langkah menentukan invers: ubah y = f(x), nyatakan x dalam y, lalu tukar y menjadi x.',
        },
        {
          heading: 'Rumus Cepat Invers Pecahan Linear & Sifat Invers Komposisi',
          detail:
            'Untuk f(x) = (ax + b)/(cx + d), inversnya adalah f^-1(x) = (-dx + b)/(cx - a) dengan x != a/c. Untuk invers komposisi berlaku aturan sepatu-kaus kaki: (f o g)^-1(x) = (g^-1 o f^-1)(x).',
        },
        {
          heading: 'Klasifikasi Fungsi: Injektif, Surjektif, dan Bijektif',
          detail:
            'Fungsi Injektif (satu-satu) memetakan domain berbeda ke hasil berbeda. Fungsi Surjektif (onto) memastikan setiap anggota kodomain punya pasangan. Gabungan keduanya adalah Bijektif—syarat mutlak agar fungsi punya invers.',
        },
      ],
      companionNotes: [
        'Bekal Soal Cerita SAS SMA Sidoarjo: Pada soal fungsi komposisi dua tahap, selalu cek urutan proses: tahap pertama adalah fungsi yang di dalam (sebelah kanan pada f o g), lalu hasilnya dimasukkan ke fungsi luar (sebelah kiri).',
        'Jangan lupa syarat domain real: di dalam tanda akar kuadrat wajib >= 0, dan penyebut pecahan wajib != 0.',
      ],
      visualTables: [
        {
          title: 'Ringkasan Rumus Fungsi Komposisi & Fungsi Invers',
          headers: ['Bentuk Fungsi', 'Aturan / Rumus Invers', 'Syarat Domain / Catatan'],
          rows: [
            ['f(x) = ax + b', 'f^-1(x) = (x - b) / a', 'a != 0'],
            ['f(x) = (ax + b)/(cx + d)', 'f^-1(x) = (-dx + b)/(cx - a)', 'x != a/c; nilai a dan d bertukar tempat & tanda'],
            ['Komposisi (f o g)(x)', 'f(g(x))', 'Range g harus beririsan dengan Domain f'],
            ['Invers Komposisi', '(f o g)^-1(x) = (g^-1 o f^-1)(x)', 'Urutan invers dibalik'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menghitung Komposisi & Invers Secara Tepat',
          caseText:
            'Diketahui f(x) = 2x + 3 dan g(x) = x^2 - 1. Tentukan (f o g)(3).',
          sasKey:
            'Hitung g(3) = 3^2 - 1 = 8, lalu masukkan ke f(8) = 2(8) + 3 = 19.',
        },
        {
          title: 'Penerapan Fungsi Komposisi Biaya Produksi',
          caseText:
            'Jumlah barang N(t) = 10t (t jam) dan biaya C(N) = 5.000N + 20.000.',
          sasKey:
            'Biaya sebagai fungsi waktu adalah (C o N)(t) = 5.000(10t) + 20.000 = 50.000t + 20.000.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        '(f o g)(x) = f(g(x)) [kerja dari kanan ke kiri]. Invers komposisi (f o g)^-1 = g^-1 o f^-1. Invers pecahan (ax+b)/(cx+d) = (-dx+b)/(cx-a).',
    },
    {
      id: 'mat-bab-2',
      number: 2,
      title: 'Lingkaran: Sudut, Tali Busur & Garis Singgung',
      illustrationId: 'mat-lingkaran-singgung',
      summary:
        'Lingkaran memiliki sifat geometris simetris antara sudut pusat dan sudut keliling, segiempat tali busur, serta garis singgung persekutuan luar dan dalam antara dua lingkaran.',
      readingPassage: {
        title: 'Aplikasi Geometri Buku Paket: "Sabuk Penggerak Dua Katrol Mesin Industri"',
        source: 'Adaptasi Bab Lingkaran Matematika Kelas XI Kemendikbudristek',
        excerpt:
          'Pada mesin penggilingan atau pompa air tambak di kawasan industri Sidoarjo, dua buah roda katrol berjari-jari berbeda R dan r dihubungkan dengan sabuk (belt) yang menyinggung sisi luar kedua roda (GSPL) atau menyilang di antara kedua roda (GSPD). Panjang lintasan lurus sabuk antara titik singgung ditentukan dengan teorema Pythagoras terhadap jarak kedua pusat.',
      },
      numberedPoints: [
        {
          heading: 'Hubungan Sudut Pusat dan Sudut Keliling',
          detail:
            'Bila sudut pusat dan sudut keliling menghadap busur yang sama, maka besar Sudut Pusat = 2 × Sudut Keliling. Semua sudut keliling yang menghadap busur yang sama memiliki besar yang sama.',
        },
        {
          heading: 'Sudut Keliling Menghadap Diameter & Segiempat Tali Busur',
          detail:
            'Sudut keliling yang menghadap diameter lingkaran selalu bernilai 90 derajat (siku-siku). Pada segiempat tali busur (keempat titik sudut berada pada keliling lingkaran), jumlah dua sudut yang berhadapan selalu 180 derajat.',
        },
        {
          heading: 'Sifat Garis Singgung Lingkaran',
          detail:
            'Garis singgung lingkaran selalu tegak lurus (90 derajat) terhadap jari-jari lingkaran di titik singgungnya. Dua garis singgung dari satu titik di luar lingkaran memiliki panjang yang sama.',
        },
        {
          heading: 'Garis Singgung Persekutuan Luar (GSPL)',
          detail:
            'Jika jarak kedua pusat lingkaran = d, jari-jari besar = R, dan jari-jari kecil = r, maka panjang garis singgung persekutuan luar dirumuskan: l = akar(d^2 - (R - r)^2).',
        },
        {
          heading: 'Garis Singgung Persekutuan Dalam (GSPD)',
          detail:
            'Garis singgung persekutuan dalam memotong segmen penghubung kedua pusat dan dirumuskan: p = akar(d^2 - (R + r)^2), dengan syarat d > R + r.',
        },
        {
          heading: 'Panjang Busur, Luas Juring, dan Persamaan Lingkaran Analitik',
          detail:
            'Panjang busur = (alpha/360) x 2*pi*r dan Luas juring = (alpha/360) x pi*r^2. Persamaan lingkaran berpusat (a,b) berjari-jari r adalah (x - a)^2 + (y - b)^2 = r^2 (khusus pusat (0,0): x^2 + y^2 = r^2).',
        },
      ],
      companionNotes: [
        'Trik Cepat Hitung SAS: Hafalkan tripel Pythagoras populer (3-4-5, 5-12-13, 8-15-17, 7-24-25) beserta kelipatannya (6-8-10, 9-12-15, 10-24-26) agar mencari GSPL/GSPD jauh lebih cepat dan akurat.',
        'Ingat juga sifat segiempat tali busur: dua sudut yang saling berhadapan selalu berjumlah tepat 180 derajat.',
      ],
      visualTables: [
        {
          title: 'Kumpulan Teorema & Rumus Lingkaran Kelas XI',
          headers: ['Konsep Lingkaran', 'Hubungan / Rumus Matematis', 'Keterangan'],
          rows: [
            ['Sudut Pusat (alpha) & Keliling (beta)', 'alpha = 2 x beta', 'Menghadap busur yang sama'],
            ['Segiempat Tali Busur ABCD', 'Sudut A + Sudut C = 180 derajat', 'Berlaku juga Sudut B + Sudut D = 180 derajat'],
            ['GSPL (l)', 'l = akar(d^2 - (R - r)^2)', 'Jari-jari dikurangkan (R - r)'],
            ['GSPD (p)', 'p = akar(d^2 - (R + r)^2)', 'Jari-jari dijumlahkan (R + r)'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menghitung Panjang GSPL Dua Roda',
          caseText:
            'Dua lingkaran berpusat P dan Q berjarak d = 15 cm dengan jari-jari R = 11 cm dan r = 2 cm.',
          sasKey:
            'R - r = 11 - 2 = 9 cm. GSPL = akar(15^2 - 9^2) = akar(225 - 81) = akar(144) = 12 cm.',
        },
        {
          title: 'Sudut Segiempat Tali Busur',
          caseText:
            'Pada segiempat tali busur PQRS, besar sudut P = 78 derajat.',
          sasKey:
            'Sudut R berhadapan dengan sudut P, sehingga sudut R = 180 - 78 = 102 derajat.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Sudut Pusat = 2 × Sudut Keliling. Berhadapan segiempat tali busur = 180°. Luar (GSPL) pakai (R - r)^2; Dalam (GSPD) pakai (R + r)^2.',
    },
    {
      id: 'mat-bab-3',
      number: 3,
      title: 'Statistika Lanjut: Diagram Pencar, Regresi Linear & Korelasi',
      illustrationId: 'mat-statistika-regresi',
      summary:
        'Analisis data bivariat (dua variabel kuantitatif X dan Y) menggunakan diagram pencar (scatter plot), persamaan garis regresi linear metode kuadrat terkecil, serta koefisien korelasi Pearson (r) dan determinasi (r^2).',
      readingPassage: {
        title: 'Studi Data Bivariat: "Korelasi Suhu Air Tambak & Hasil Panen Bandeng Delta"',
        source: 'Adaptasi Bab Statistika Regresi Matematika Kelas XI Kemendikbudristek',
        excerpt:
          'Dalam Statistika Kelas XI Kurikulum Merdeka, siswa belajar menganalisis hubungan dua variabel kuantitatif (X = variabel bebas/independen, Y = variabel terikat/dependen) melalui diagram pencar (scatter plot), menentukan garis regresi y_topi = a + bx, serta menafsirkan koefisien korelasi r dan determinasi r^2 secara hati-hati tanpa menyamakan korelasi dengan sebab-akibat langsung.',
      },
      numberedPoints: [
        {
          heading: 'Variabel Bebas (X) dan Variabel Terikat (Y)',
          detail:
            'Dalam diagram pencar, sumbu horizontal (X) menempatkan variabel bebas/independen (faktor penyebab atau prediktor), sedangkan sumbu vertikal (Y) menempatkan variabel terikat/dependen (hasil yang diamati).',
        },
        {
          heading: 'Membaca Arah Pola Diagram Pencar (Scatter Plot)',
          detail:
            'Korelasi positif terbentuk jika titik-titik data naik dari kiri bawah ke kanan atas (X naik, Y naik). Korelasi negatif jika titik turun dari kiri atas ke kanan bawah (X naik, Y turun). Jika tersebar acak, tidak ada korelasi linear.',
        },
        {
          heading: 'Garis Regresi Linear (Metode Kuadrat Terkecil)',
          detail:
            'Persamaan garis terbaik (line of best fit) berbentuk y_topi = a + bx, di mana gradien b = SSxy / SSxx = [n·Sigma(xy) - Sigma(x)·Sigma(y)] / [n·Sigma(x^2) - (Sigma x)^2], dan konstanta a = y_rata - b·x_rata.',
        },
        {
          heading: 'Interpretasi Gradien (b) & Prediksi (Interpolasi vs Ekstrapolasi)',
          detail:
            'Gradien b menunjukkan perubahan rata-rata nilai Y setiap kenaikan 1 satuan X. Prediksi nilai Y di dalam rentang data X disebut interpolasi (lebih akurat), sedangkan di luar rentang data disebut ekstrapolasi.',
        },
        {
          heading: 'Koefisien Korelasi Pearson (r) & Koefisien Determinasi (r^2)',
          detail:
            'Nilai r berada pada selang -1 <= r <= 1. Mendekati +1 berarti korelasi positif sangat kuat; mendekati -1 korelasi negatif sangat kuat; mendekati 0 sangat lemah. Koefisien determinasi r^2 (dalam %) menyatakan proporsi variasi Y yang dijelaskan oleh X. Korelasi bukan berarti kausalitas langsung!',
        },
        {
          heading: 'Rumus Pearson & Nilai Residu Model Regresi',
          detail:
            'Secara aljabar r = SSxy / akar(SSxx · SSyy) dan gradien b = SSxy / SSxx. Selisih nilai pengamatan aktual dengan prediksi garis disebut residu (e = y_aktual - y_topi); metode kuadrat terkecil meminimalkan jumlah kuadrat residu.',
        },
      ],
      companionNotes: [
        'Bekal Modul Pendamping Matematika IPS: Perhatikan sumbu diagram pencar—variabel penyebab/prediktor (misal lama belajar atau biaya promosi) diletakkan di sumbu mendatar X, sedangkan variabel hasil di sumbu tegak Y.',
        'Selalu ingat: garis regresi linear selalu melalui titik rata-rata (x_rata, y_rata), dan tanda gradien b (+ atau -) selalu sama dengan tanda korelasi r.',
      ],
      visualTables: [
        {
          title: 'Panduan Interpretasi Koefisien Korelasi Pearson (r)',
          headers: ['Rentang Nilai |r|', 'Tingkat Kekuatan Hubungan', 'Makna Arah Tanda (+/-)'],
          rows: [
            ['0,00 – 0,19', 'Sangat Lemah / Tidak Berkorelasi', 'Titik menyebar acak di grafik'],
            ['0,20 – 0,39', 'Lemah', 'Pola garis mulai samar terlihat'],
            ['0,40 – 0,59', 'Sedang', 'Titik cukup mengikuti tren linear'],
            ['0,60 – 0,79', 'Kuat', 'Titik rapat di sekitar garis regresi'],
            ['0,80 – 1,00', 'Sangat Kuat (1 = Sempurna)', 'Positif (+) searah; Negatif (-) berlawanan arah'],
          ],
        },
      ],
      examples: [
        {
          title: 'Prediksi Menggunakan Persamaan Regresi',
          caseText:
            'Diperoleh persamaan regresi jam belajar (X) terhadap nilai ujian (Y) adalah y_topi = 45 + 6x.',
          sasKey:
            'Jika siswa belajar 5 jam (X = 5), prediksi nilai adalah 45 + 6(5) = 75. Gradien +6 artinya tiap tambah 1 jam belajar, nilai rata-rata naik 6 poin.',
        },
        {
          title: 'Menghitung Koefisien Determinasi',
          caseText:
            'Diketahui koefisien korelasi antara biaya promosi dan penjualan adalah r = 0,8.',
          sasKey:
            'Koefisien determinasi r^2 = (0,8)^2 = 0,64 = 64%, artinya 64% variasi penjualan dapat dijelaskan oleh biaya promosi.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Regresi: y_topi = a + bx dengan a = y_rata - b·x_rata (garis selalu lewat titik (x_rata, y_rata)). Rentang r: -1 <= r <= +1; Determinasi = r^2.',
    },
  ],
  quickReviewPoints: [
    'Syarat domain akar kuadrat f(x) = akar(g(x)) adalah g(x) >= 0; syarat penyebut pecahan adalah penyebut != 0.',
    'Komposisi (f o g)(x) berarti menghitung g(x) terlebih dahulu lalu mensubstitusikannya ke fungsi f.',
    'Invers fungsi pecahan f(x) = (ax + b)/(cx + d) adalah f^-1(x) = (-dx + b)/(cx - a).',
    'Sudut pusat sama dengan dua kali sudut keliling bila menghadap busur yang sama; sudut menghadap diameter = 90 derajat.',
    'Panjang GSPL memakai selisih jari-jari (R - r), sedangkan GSPD memakai jumlah jari-jari (R + r).',
    'Garis regresi linear selalu melewati titik rata-rata (x_rata, y_rata) dan koefisien korelasi r berada pada [-1, 1].',
  ],
  coreRules: [
    { title: 'Invers Komposisi', formula: '(f o g)^-1(x) = (g^-1 o f^-1)(x)' },
    { title: 'GSPL vs GSPD', formula: 'l = akar(d^2 - (R-r)^2) | p = akar(d^2 - (R+r)^2)' },
    { title: 'Segiempat Tali Busur', formula: 'Sudut Berhadapan Jumlah = 180 derajat' },
    { title: 'Regresi & Determinasi', formula: 'y_topi = a + bx; a = y_rata - b*x_rata; R^2 = r^2' },
  ],
  sasTips: [
    'Gunakan tripel Pythagoras (3-4-5, 5-12-13, 8-15-17, 7-24-25) dan kelipatannya untuk menghitung cepat GSPL dan GSPD tanpa kalkulator.',
    'Saat mencari nilai (f o g)^-1(k), lebih cepat memakai sifat f(g(x)) = k atau mencari invers per langkah daripada menyusun aljabar panjang.',
    'Ingat bahwa gradien regresi (b) bertanda sama dengan koefisien korelasi (r): jika b negatif, maka r juga negatif.',
    'Periksa apakah garis singgung menanyakan persekutuan LUAR (kurangi jari-jari) atau DALAM (jumlahkan jari-jari).',
  ],
  officialSources: [
    {
      title: 'Matematika untuk SMA/SMK Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Dicky Susanto, Savitri K. Sihombing, dkk.)',
      description: 'Buku siswa resmi Kurikulum Merdeka mencakup Komposisi & Invers Fungsi, Lingkaran, dan Statistika.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Ruang GTK — Capaian Pembelajaran Matematika Fase F',
      publisher: 'Kemendikdasmen RI',
      description: 'Capaian pembelajaran, modul ajar guru SMA, dan panduan asesmen Matematika Kelas XI.',
      url: 'https://guru.kemendikdasmen.go.id',
    },
    {
      title: 'Rumah Pendidikan Kemendikdasmen — Numerasi SMA',
      publisher: 'Kemendikdasmen RI',
      description: 'Latihan soal numerasi kontekstual resmi (fungsi, geometri lingkaran, dan regresi data).',
      url: 'https://rumah.pendidikan.go.id',
    },
    {
      title: 'Artikel & Bank Soal Matematika Kelas 11 Kurikulum Merdeka',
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
