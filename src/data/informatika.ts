import type { Subject } from '../types';

export const informatikaSubject: Subject = {
  id: 'informatika-11',
  code: 'INF-11',
  name: 'Informatika',
  shortName: 'Informatika',
  category: 'Pilihan / Vokasi',
  audioLang: 'id-ID',
  texture: 'mc-tex-prismarine',
  accentHex: '#256e67',
  bookRef: 'Auzi Asfarian, dkk. — Informatika untuk SMA/MA Kelas XI (Kemendikbudristek)',
  description:
    'Mempelajari Berpikir Komputasional tingkat lanjut (Rekursi, Algoritma Greedy, Pemrograman Dinamis dasar), Strategi Algoritmik & Pemrograman (Array, Matriks, Struktur Data Antrean/Tumpukan, Modularitas Fungsi), serta Dampak Sosial Informatika & Keamanan Data Digital.',
  chapters: [
    {
      id: 'inf-bab-1',
      number: 1,
      title: 'Berpikir Komputasional: Rekursi, Greedy & Pemrograman Dinamis',
      illustrationId: 'inf-rekursi-greedy',
      summary:
        'Menyelesaikan persoalan komputasi kompleks secara efisien melalui dekomposisi fungsi rekursif, pemilihan solusi optimal lokal bertahap (Greedy), serta penyimpanan hasil submasalah agar tidak dihitung ulang (Pemrograman Dinamis).',
      numberedPoints: [
        {
          heading: 'Konsep Rekursi: Base Case dan Recursive Case',
          detail:
            'Rekursi adalah teknik saat suatu fungsi memanggil dirinya sendiri untuk memecah masalah besar menjadi submasalah sejenis yang lebih kecil. Setiap fungsi rekursif wajib memiliki Base Case (kondisi berhenti agar tidak infinite loop) dan Recursive Case (langkah penyederhanaan menuju base case).',
        },
        {
          heading: 'Algoritma Greedy (Rakus) & Karakteristiknya',
          detail:
            'Algoritma Greedy mengambil pilihan terbaik secara lokal pada setiap langkah dengan harapan mencapai solusi optimal global, misalnya pemilihan aktivitas terbanyak berdasarkan waktu selesai tercepat atau penukaran koin mata uang standar.',
        },
        {
          heading: 'Keterbatasan Greedy vs Pemrograman Dinamis (Dynamic Programming)',
          detail:
            'Greedy tidak selalu menghasilkan solusi paling optimal pada kasus dengan ketergantungan pilihan (seperti 0/1 Knapsack). Pemrograman Dinamis (DP) menyelesaikan submasalah yang tumpang tindih sekali saja lalu menyimpan hasilnya (memoization/tabulasi) untuk efisiensi waktu.',
        },
        {
          heading: 'Analisis Kompleksitas Waktu Dasar (Big-O)',
          detail:
            'Efisiensi algoritma diukur dari pertumbuhan langkah terhadap ukuran masukan n: O(1) konstan, O(log n) pencarian biner, O(n) linear, O(n^2) perulangan bersarang, hingga eksponensial O(2^n) pada rekursi Fibonacci naif tanpa memoization.',
        },
        {
          heading: 'Struktur Data Pohon (Tree) & Graf (Graph)',
          detail:
            'Pohon (Tree) adalah struktur data hierarkis berpohon dari akar (root), induk (parent), anak (child), hingga daun (leaf) tanpa siklus. Graf (Graph) terdiri atas himpunan simpul (vertex/node) dan sisi penghubung (edge) berarah/tidak berarah untuk memodelkan jaringan jalan atau relasi.',
        },
      ],
      readingPassage: {
        title: 'Strategi Greedy dan Pemrograman Dinamis dalam Pemilihan Aktivitas',
        source: 'Adaptasi Buku Paket Informatika SMA/MA Kelas XI (Auzi Asfarian, dkk., Kemendikbudristek, Bab 2)',
        excerpt:
          'Dalam kehidupan nyata, seorang kurir sering dihadapkan pada persoalan optimasi: bagaimana memilih rute atau jadwal pengiriman terbanyak dalam batas waktu dan kapasitas tertentu. Pendekatan Greedy langsung memilih kandidat paling menguntungkan sesaat (misalnya aktivitas dengan jam selesai paling awal), sedangkan Pemrograman Dinamis memecah masalah besar menjadi submasalah yang saling tumpang tindih dan menyimpan hasilnya di tabel memoization agar perhitungan optimal global terjamin.',
      },
      companionNotes: [
        'Konteks Logistik Sidoarjo: Kawasan industri Rungkut–Waru–Buduran hingga sentra tas Tanggulangin membutuhkan penjadwalan kurir antarkecamatan yang menerapkan prinsip algoritma Greedy (rute lokal tercepat) dan Pemrograman Dinamis (optimasi muatan paket).',
        'Pendalaman Modul Siswa: Pastikan membedakan kasus 0/1 Knapsack (barang utuh tidak dapat dipecah -> wajib Pemrograman Dinamis) dengan Fractional Knapsack (barang boleh dipecah rasio nilai/berat -> cukup Greedy).',
      ],
      visualTables: [
        {
          title: 'Perbandingan Strategi Rekursi, Greedy, dan Pemrograman Dinamis',
          headers: ['Strategi', 'Cara Kerja Inti', 'Kelebihan / Syarat', 'Contoh Masalah'],
          rows: [
            ['Rekursi', 'Fungsi memanggil dirinya menuju Base Case', 'Kode ringkas untuk struktur bertingkat/pohon', 'Faktorial n!, Menara Hanoi, DFS'],
            ['Algoritma Greedy', 'Pilih opsi terbaik sesaat tiap langkah', 'Cepat & sederhana, tidak mengecek ulang', 'Activity Selection, Fractional Knapsack'],
            ['Pemrograman Dinamis', 'Simpan hasil submasalah (memoization/tabel)', 'Menjamin optimal global meski submasalah berulang', '0/1 Knapsack, Fibonacci cepat, Jalur Terpendek'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menelusuri Fungsi Rekursif Faktorial',
          caseText:
            'Fungsi f(n): jika n <= 1 kembalikan 1; selain itu kembalikan n * f(n - 1). Hitung f(4).',
          sasKey:
            'f(4) = 4 * f(3) = 4 * 3 * f(2) = 4 * 3 * 2 * f(1) = 4 * 3 * 2 * 1 = 24.',
        },
        {
          title: 'Mengapa Memoization Mempercepat Fibonacci?',
          caseText:
            'Menghitung fib(5) secara rekursif polos menghitung fib(2) berulang kali.',
          sasKey:
            'Dengan menyimpan nilai fib(k) di larik (DP), setiap submasalah hanya dihitung satu kali dari O(2^n) menjadi O(n).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Rekursi wajib punya Base Case. Greedy = pilih optimal lokal tiap langkah. Dynamic Programming = simpan hasil submasalah tumpang tindih.',
    },
    {
      id: 'inf-bab-2',
      number: 2,
      title: 'Strategi Algoritmik & Pemrograman Lanjut (Array, Stack, Queue & Modularitas)',
      illustrationId: 'inf-array-struktur-data',
      summary:
        'Pengolahan data terstruktur menggunakan larik satu dimensi (array), larik dua dimensi (matriks), struktur data Tumpukan (Stack LIFO) dan Antrean (Queue FIFO), serta pemecahan program lewat fungsi modular.',
      numberedPoints: [
        {
          heading: 'Array 1D dan Matriks (Array 2D)',
          detail:
            'Array menyimpan kumpulan data bertipe sama yang diakses lewat indeks (umumnya dimulai dari indeks 0). Matriks (array 2D) menyusun data dalam baris dan kolom A[baris][kolom], berguna untuk tabel nilai siswa, peta grid, dan piksel gambar.',
        },
        {
          heading: 'Stack (Tumpukan — LIFO) vs Queue (Antrean — FIFO)',
          detail:
            'Stack menerapkan prinsip Last-In First-Out (yang terakhir masuk keluar pertama, contoh tombol Undo atau tumpukan piring; operasi push & pop). Queue menerapkan prinsip First-In First-Out (yang pertama masuk dilayani pertama, contoh antrean printer; operasi enqueue & dequeue).',
        },
        {
          heading: 'Modularitas Program (Fungsi dan Prosedur)',
          detail:
            'Memecah program besar menjadi modul/fungsi kecil yang independen memudahkan pengujian (debugging), pembacaan kode, serta penggunaan ulang kode (reusability) tanpa duplikasi.',
        },
        {
          heading: 'Algoritma Pencarian (Linear vs Binary Search)',
          detail:
            'Linear Search memeriksa elemen satu per satu dengan kompleksitas O(n) pada data acak maupun terurut. Binary Search membagi dua ruang pencarian secara berulang dengan kompleksitas O(log n), namun SYARAT MUTLAKNYA data harus sudah terurut.',
        },
        {
          heading: 'Sistem Bilangan Digital (Biner & Heksadesimal) & Gerbang Logika',
          detail:
            'Komputer memproses instruksi dalam sistem Biner (basis 2: 0 dan 1) dan Heksadesimal (basis 16: 0–9, A–F). Sirkuit digital beroperasi dengan gerbang logika: AND (keluaran 1 jika kedua masukan 1), OR (keluaran 1 jika salah satu masukan 1), dan NOT (pembalik logika).',
        },
      ],
      readingPassage: {
        title: 'Penerapan Struktur Data Antrean (Queue) dan Tumpukan (Stack)',
        source: 'Adaptasi Buku Paket Informatika SMA/MA Kelas XI (Kemendikbudristek, Bab 3 Strategi Algoritmik)',
        excerpt:
          'Struktur data menentukan seberapa cepat program mengakses dan memanipulasi himpunan informasi. Struktur Tumpukan (Stack) bekerja seperti tumpukan buku di meja: buku yang paling akhir diletakkan di atas (push) adalah yang pertama diambil kembali (pop), dikenal sebagai prinsip LIFO. Sebaliknya, Antrean (Queue) memproses elemen berdasarkan kedatangan paling awal (FIFO) melalui operasi enqueue di ekor dan dequeue di kepala antrean.',
      },
      companionNotes: [
        'Studi Kasus Layanan Publik Sidoarjo: Sistem nomor antrean elektronik di RSUD RT Notopuro Sidoarjo dan Mal Pelayanan Publik (MPP) Lingkar Timur menerapkan prinsip Queue (FIFO), sedangkan riwayat klik tombol "Back" di portal PPDB Jatim memakai prinsip Stack (LIFO).',
        'Tips Ujian Pemrograman: Pada Array 2 dimensi M[baris][kolom] berbasis indeks 0, selalu cek indeks baris dulu baru kolom sebelum membaca nilainya.',
      ],
      visualTables: [
        {
          title: 'Perbandingan Struktur Data Dasar & Algoritma Pencarian',
          headers: ['Struktur / Algoritma', 'Prinsip Kerja', 'Syarat / Operasi Utama', 'Contoh Penerapan Nyata'],
          rows: [
            ['Array 1D & 2D', 'Akses langsung lewat indeks [i] atau [r][c]', 'Ukuran & indeks terstruktur (0..n-1)', 'Daftar nilai kelas & papan koordinat'],
            ['Stack', 'LIFO (Last-In First-Out)', 'Push (tambah atas), Pop (ambil atas)', 'Fitur Undo editor & riwayat Back browser'],
            ['Queue', 'FIFO (First-In First-Out)', 'Enqueue (masuk belakang), Dequeue (keluar depan)', 'Antrean cetak dokumen & loket layanan'],
            ['Binary Search', 'Bagi dua (divide and conquer) O(log n)', 'Data WAJIB terurut terlebih dahulu', 'Mencari kata di kamus atau NIS terurut'],
          ],
        },
      ],
      examples: [
        {
          title: 'Simulasi Operasi Stack vs Queue',
          caseText:
            'Data A, B, lalu C dimasukkan berurutan. Jika dikeluarkan dua kali pada Stack dan dua kali pada Queue, apa urutannya?',
          sasKey:
            'Pada Stack (LIFO) keluar C lalu B; pada Queue (FIFO) keluar A lalu B.',
        },
        {
          title: 'Mengakses Elemen Matriks 2D',
          caseText:
            'Matriks M = [[10, 20, 30], [40, 50, 60]] dengan indeks mulai dari 0.',
          sasKey:
            'Elemen M[1][2] berarti baris indeks 1 (baris kedua) kolom indeks 2 (kolom ketiga), bernilai 60.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Stack = LIFO (Undo). Queue = FIFO (Antrean). Binary Search jauh lebih cepat (O(log n)) tetapi hanya valid jika larik sudah TERURUT.',
    },
    {
      id: 'inf-bab-3',
      number: 3,
      title: 'Dampak Sosial Informatika, Privasi & Keamanan Data Digital',
      illustrationId: 'inf-keamanan-data',
      summary:
        'Transformasi digital membawa dampak besar pada ekonomi, hukum hak cipta perangkat lunak, keamanan informasi (prinsip CIA Triad), enkripsi, serta perlindungan data pribadi di era kecerdasan buatan dan internet.',
      numberedPoints: [
        {
          heading: 'Tiga Pilar Keamanan Informasi (CIA Triad)',
          detail:
            'Confidentiality (kerahasiaan data agar hanya pihak berwenang yang membaca, misalnya lewat enkripsi), Integrity (keutuhan data agar tidak diubah tanpa izin, misalnya verifikasi hash SHA-256), dan Availability (ketersediaan sistem agar selalu dapat diakses pengguna sah).',
        },
        {
          heading: 'Ancaman Siber Umum: Phishing, Malware & Social Engineering',
          detail:
            'Phishing menipu korban lewat tautan/email palsu menyerupai institusi resmi untuk mencuri kredensial. Social engineering memanipulasi psikologi manusia agar membocorkan OTP atau sandi. Ransomware mengunci data korban lalu meminta tebusan.',
        },
        {
          heading: 'Enkripsi, Hashing, dan Autentikasi Dua Faktor (2FA)',
          detail:
            'Enkripsi (seperti HTTPS/TLS) mengubah teks asli (plaintext) menjadi teks sandi (ciphertext) yang bisa didekripsi kunci sah. Hashing (seperti SHA-256) bersifat satu arah untuk memverifikasi keaslian data/sandi. 2FA menambah lapisan OTP atau token selain kata sandi.',
        },
        {
          heading: 'Etika Digital, Hak Kekayaan Intelektual & UU PDP',
          detail:
            'Lisensi perangkat lunak meliputi Proprietary (berbayar/tertutup) dan Open Source (kode sumber terbuka seperti GPL/MIT). Di Indonesia, perlindungan data pribadi diatur UU No. 27 Tahun 2022 (UU PDP) yang mewajibkan persetujuan jelas pemilik data.',
        },
        {
          heading: 'Jaringan Komputer, Topologi Jaringan & Protokol Internet',
          detail:
            'Jaringan komputer menghubungkan node melalui topologi Star (terpusat pada switch), Bus, Ring, atau Mesh. Komunikasi data diatur protokol TCP/IP, pengalamatan IPv4/IPv6, Domain Name System (DNS penerjemah nama ke IP), serta protokol aman HTTPS dengan sertifikat SSL/TLS.',
        },
      ],
      readingPassage: {
        title: 'Keamanan Informasi, Kriptografi Ringkas, dan Perlindungan Data Pribadi',
        source: 'Adaptasi Buku Paket Informatika SMA/MA Kelas XI & Ringkasan UU No. 27 Tahun 2022 (UU PDP)',
        excerpt:
          'Setiap warga digital wajib menjaga tiga pilar keamanan informasi (CIA Triad): Confidentiality agar data sensitif tidak dibaca pihak tak berhak, Integrity agar data tidak diubah diam-diam, dan Availability agar layanan tetap dapat diakses. Menurut UU PDP, data pribadi spesifik maupun umum (seperti NIK, lokasi, dan rekam kesehatan) tidak boleh diproses atau disebarkan tanpa dasar persetujuan sah dari subjek data.',
      },
      companionNotes: [
        'Konteks Pelajar & UMKM Sidoarjo: Pelajar SMA dan pelaku UMKM digital Sidoarjo perlu mewaspadai penipuan file APK palsu berkedok undangan atau resi paket (social engineering/phishing) serta wajib mengaktifkan autentikasi dua faktor (2FA) pada akun pembelajaran dan toko daring.',
        'Perbedaan Penting: Enkripsi (HTTPS/AES) bersifat dua arah untuk merahasiakan isi pesan, sedangkan Hash (SHA-256) bersifat satu arah untuk memvalidasi keutuhan dokumen agar tidak dipalsukan.',
      ],
      visualTables: [
        {
          title: 'Pilar CIA Triad dan Pengaman Data Digital',
          headers: ['Pilar Keamanan', 'Tujuan Utama', 'Teknologi / Praktik Pengaman'],
          rows: [
            ['Confidentiality (Kerahasiaan)', 'Mencegah akses pihak tidak berhak', 'Enkripsi HTTPS, kata sandi kuat, 2FA'],
            ['Integrity (Keutuhan)', 'Menjamin data tidak dimodifikasi diam-diam', 'Fungsi hash SHA-256, tanda tangan digital'],
            ['Availability (Ketersediaan)', 'Layanan siap diakses saat dibutuhkan', 'Backup rutin, server redundan, mitigasi DDoS'],
          ],
        },
      ],
      examples: [
        {
          title: 'Mendeteksi Pesan Phishing',
          caseText:
            'Siswa menerima SMS berisi tautan berdomain aneh "http://bank-hadiah-gratis.xyz" yang meminta PIN ATM dan kode OTP.',
          sasKey:
            'Itu adalah serangan Phishing & Social Engineering; jangan pernah memasukkan kredensial atau OTP pada tautan mencurigakan.',
        },
        {
          title: 'Membedakan Enkripsi dan Hashing',
          caseText:
            'Aplikasi menyimpan verifikasi sertifikat menggunakan SHA-256, sementara pengiriman pesan chat diacak agar hanya penerima yang bisa membaca kembali.',
          sasKey:
            'Pesan chat memakai Enkripsi (dua arah dengan kunci), sedangkan segel keaslian memakai Hashing (satu arah, tidak bisa dibalik).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'CIA Triad: Confidentiality (rahasia/enkripsi) + Integrity (utuh/hash) + Availability (siap akses/backup). Jangan pernah bagikan kode OTP.',
    },
  ],
  quickReviewPoints: [
    'Setiap fungsi rekursif wajib memiliki Base Case sebagai kondisi berhenti agar program tidak berjalan tanpa henti.',
    'Algoritma Greedy memilih opsi optimal lokal pada setiap langkah; Dynamic Programming menyimpan hasil submasalah berulang.',
    'Struktur data Stack bekerja secara LIFO (Last-In First-Out), sedangkan Queue bekerja secara FIFO (First-In First-Out).',
    'Binary Search memiliki efisiensi O(log n) jauh lebih cepat dari Linear Search O(n), dengan syarat data wajib sudah terurut.',
    'CIA Triad keamanan informasi terdiri atas Confidentiality (kerahasiaan), Integrity (keutuhan), dan Availability (ketersediaan).',
    'Fungsi hash kriptografis seperti SHA-256 bersifat satu arah untuk mengecek integritas data, bukan untuk didekripsi ulang.',
  ],
  coreRules: [
    { title: 'Syarat Rekursi', formula: 'Base Case (kondisi berhenti) + Recursive Case (langkah kecil)' },
    { title: 'Stack vs Queue', formula: 'Stack = LIFO (Push/Pop) | Queue = FIFO (Enqueue/Dequeue)' },
    { title: 'Binary Search', formula: 'Kompleksitas O(log n) — Syarat Wajib: Data Terurut' },
    { title: 'CIA Triad Keamanan', formula: 'Confidentiality + Integrity + Availability' },
  ],
  sasTips: [
    'Untuk soal menelusuri kode rekursif, tuliskan pohon panggilan atau substitusi langkah demi langkah hingga bertemu Base Case.',
    'Saat membaca indeks array atau matriks, periksa apakah soal menggunakan basis indeks 0 (umum di pemrograman) atau dijelaskan lain.',
    'Pada soal perbandingan Greedy dan DP, ingat bahwa Greedy belum tentu optimal untuk 0/1 Knapsack atau pecahan koin non-standar.',
    'Bedakan pelanggaran Confidentiality (pencurian/kebocoran data rahasia), Integrity (manipulasi nilai data), dan Availability (server lumpuh DDoS).',
  ],
  officialSources: [
    {
      title: 'Informatika untuk SMA/MA Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Auzi Asfarian, dkk.)',
      description: 'Buku siswa resmi Kurikulum Merdeka mencakup Berpikir Komputasional, Strategi Algoritmik, Struktur Data, dan Dampak Sosial Informatika.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Badan Siber dan Sandi Negara (BSSN) — Literasi Keamanan Siber Nasional',
      publisher: 'BSSN Republik Indonesia',
      description: 'Panduan resmi pengamanan data pribadi, mitigasi phishing/APK palsu, dan prinsip keamanan informasi CIA Triad.',
      url: 'https://www.bssn.go.id',
    },
    {
      title: 'Ruang GTK — Modul Ajar Informatika Fase F',
      publisher: 'Kemendikdasmen RI',
      description: 'Kumpulan modul ajar guru SMA Sidoarjo/Jawa Timur berisi latihan penelusuran rekursi, array, stack/queue, dan soal HOTS Informatika.',
      url: 'https://guru.kemendikdasmen.go.id',
    },
    {
      title: 'Brain Academy / Ruangguru — Materi Informatika SMA Kelas 11',
      publisher: 'Ruangguru Indonesia',
      description: 'Artikel ringkas dan bank soal terpercaya materi struktur data, berpikir komputasional, dan keamanan siber.',
      url: 'https://www.brainacademy.id',
    },
  ],
  questions: [
    {
      id: 'inf-q1',
      chapterId: 'inf-bab-1',
      chapterTitle: 'Berpikir Komputasional: Rekursi, Greedy & Pemrograman Dinamis',
      prompt: 'Komponen wajib dalam sebuah fungsi rekursif agar pemanggilan dirinya sendiri dapat berhenti dan tidak menyebabkan infinite loop (stack overflow) adalah ....',
      options: ['Base case', 'Global variable', 'Nested array', 'Pointer loop'],
      correctIndex: 0,
      explanation: 'Base case adalah kondisi dasar yang langsung mengembalikan nilai tanpa memanggil fungsi lagi, sehingga proses rekursi berhenti dengan aman.',
    },
    {
      id: 'inf-q2',
      chapterId: 'inf-bab-1',
      chapterTitle: 'Berpikir Komputasional: Rekursi, Greedy & Pemrograman Dinamis',
      prompt: 'Diberikan fungsi rekursif: T(n) = 2 jika n <= 1, dan T(n) = T(n - 1) + 3 jika n > 1. Nilai dari T(5) adalah ....',
      options: ['11', '14', '17', '12'],
      correctIndex: 1,
      explanation: 'T(1)=2, T(2)=2+3=5, T(3)=5+3=8, T(4)=8+3=11, T(5)=11+3=14.',
    },
    {
      id: 'inf-q3',
      chapterId: 'inf-bab-1',
      chapterTitle: 'Berpikir Komputasional: Rekursi, Greedy & Pemrograman Dinamis',
      prompt: 'Prinsip kerja utama algoritma Greedy dalam menyelesaikan permasalahan optimasi adalah ....',
      options: [
        'Mencoba seluruh kemungkinan kombinasi secara acak hingga selesai',
        'Menghitung mundur dari hasil akhir sebelum menentukan titik awal',
        'Mengambil pilihan paling optimal secara lokal di setiap langkah',
        'Menunda seluruh keputusan hingga semua submasalah dihitung dua kali',
      ],
      correctIndex: 2,
      explanation: 'Algoritma Greedy selalu mengambil pilihan terbaik pada kondisi saat itu (local optimum) di setiap tahapan tanpa mengubah keputusan sebelumnya.',
    },
    {
      id: 'inf-q4',
      chapterId: 'inf-bab-1',
      chapterTitle: 'Berpikir Komputasional: Rekursi, Greedy & Pemrograman Dinamis',
      prompt: 'Perhatikan tabel data barang untuk masalah 0/1 Knapsack berkapasitas maksimum tas 5 kg berikut ini.',
      questionTable: {
        title: 'Data Bobot dan Nilai Barang (0/1 Knapsack, Kapasitas = 5 kg)',
        headers: ['Barang', 'Bobot (kg)', 'Nilai (Rp)', 'Rasio Nilai/kg'],
        rows: [
          ['A', '2', '30.000', '15.000'],
          ['B', '3', '40.000', '13.333'],
          ['C', '4', '65.000', '16.250'],
        ],
      },
      options: [
        'Greedy memilih C (65.000) dan itu pasti di bawah pilihan A+B',
        'Memilih A dan B menghasilkan total nilai Rp60.000 saja',
        'Kombinasi B dan C muat di dalam tas berkapasitas 5 kg',
        'Kombinasi A dan B bernilai Rp70.000, mengalahkan Greedy rasio (C)',
      ],
      correctIndex: 3,
      explanation: 'Greedy berbasis rasio memilih C (bobot 4 kg, nilai Rp65.000) lalu sisa 1 kg tak muat barang lain. Padahal memilih A + B (2+3=5 kg) menghasilkan nilai optimal Rp30.000 + Rp40.000 = Rp70.000.',
    },
    {
      id: 'inf-q5',
      chapterId: 'inf-bab-1',
      chapterTitle: 'Berpikir Komputasional: Rekursi, Greedy & Pemrograman Dinamis',
      prompt: 'Keunggulan utama Pemrograman Dinamis (Dynamic Programming) dengan teknik memoization saat menghitung deret Fibonacci ke-n adalah ....',
      options: [
        'Menyimpan hasil submasalah sehingga tidak dihitung berulang kali',
        'Menghapus kebutuhan terhadap penggunaan memori komputer sama sekali',
        'Mengubah seluruh tipe data bilangan bulat menjadi karakter huruf',
        'Menghilangkan base case dari seluruh definisi fungsi matematika',
      ],
      correctIndex: 0,
      explanation: 'Memoization menyimpan hasil submasalah yang sudah dihitung dalam tabel/memori sehingga pemanggilan berulang langsung mengambil hasil tersimpan.',
    },
    {
      id: 'inf-q6',
      chapterId: 'inf-bab-1',
      chapterTitle: 'Berpikir Komputasional: Rekursi, Greedy & Pemrograman Dinamis',
      prompt: 'Dalam memilih jadwal kegiatan terbanyak di satu ruang rapat tanpa bentrok (Activity Selection Problem), strategi Greedy yang selalu menjamin jumlah kegiatan maksimum adalah mengurutkan kegiatan berdasarkan ....',
      options: [
        'Nama pemateri sesuai urutan abjad pertama',
        'Waktu selesai paling awal terlebih dahulu',
        'Durasi kegiatan paling panjang di akhir pekan',
        'Jumlah peserta terbanyak di ruang tunggu',
      ],
      correctIndex: 1,
      explanation: 'Memilih kegiatan yang selesai paling cepat (earliest finish time) menyisakan waktu terluas bagi kegiatan berikutnya sehingga jumlah kegiatan terpilih maksimal.',
    },
    {
      id: 'inf-q7',
      chapterId: 'inf-bab-1',
      chapterTitle: 'Berpikir Komputasional: Rekursi, Greedy & Pemrograman Dinamis',
      prompt: 'Sebuah program mencari elemen dalam daftar menggunakan dua perulangan bersarang (nested loop) masing-masing sepanjang n langkah. Tingkat pertumbuhan kompleksitas waktunya adalah ....',
      options: ['O(1)', 'O(log n)', 'O(n^2)', 'O(n)'],
      correctIndex: 2,
      explanation: 'Dua perulangan bersarang yang masing-masing berjalan n kali menghasilkan sekitar n × n langkah sehingga kompleksitas waktunya adalah kuadratik O(n^2).',
    },
    {
      id: 'inf-q8',
      chapterId: 'inf-bab-1',
      chapterTitle: 'Berpikir Komputasional: Rekursi, Greedy & Pemrograman Dinamis',
      prompt: 'Memecah masalah sistem kasir toko yang rumit menjadi subbagian pemindaian barang, perhitungan diskon, dan pencetakan struk termasuk pilar berpikir komputasional yaitu ....',
      options: ['Abstraksi total', 'Pengulangan buta', 'Enkripsi data', 'Dekomposisi'],
      correctIndex: 3,
      explanation: 'Dekomposisi adalah teknik memecah persoalan besar yang kompleks menjadi bagian-bagian lebih kecil agar mudah dipahami dan diselesaikan.',
    },
    {
      id: 'inf-q9',
      chapterId: 'inf-bab-1',
      chapterTitle: 'Berpikir Komputasional: Rekursi, Greedy & Pemrograman Dinamis',
      prompt: 'Tersedia pecahan koin mata uang standar bernilai 100, 50, 25, 10, dan 5. Jika ingin menukar uang sebesar 185 dengan jumlah koin sesedikit mungkin secara Greedy, kombinasi koinnya adalah ....',
      options: [
        '100 + 50 + 25 + 10 (4 koin)',
        '100 + 50 + 25 + 5 + 5 (5 koin)',
        '50 + 50 + 50 + 25 + 10 (5 koin)',
        '100 + 25 + 25 + 25 + 10 (5 koin)',
      ],
      correctIndex: 0,
      explanation: 'Greedy memilih koin terbesar yang muat: 100 (sisa 85) -> 50 (sisa 35) -> 25 (sisa 10) -> 10 (sisa 0), total hanya 4 koin.',
    },
    {
      id: 'inf-q10',
      chapterId: 'inf-bab-1',
      chapterTitle: 'Berpikir Komputasional: Rekursi, Greedy & Pemrograman Dinamis',
      prompt: 'Proses menyaring detail yang tidak relevan pada peta jaringan kereta api sehingga hanya menampilkan nama stasiun dan jalur lintasnya merupakan penerapan konsep ....',
      options: ['Iterasi', 'Abstraksi', 'Kompilasi', 'Rekursi'],
      correctIndex: 1,
      explanation: 'Abstraksi memfokuskan perhatian pada informasi penting dan menyembunyikan detail yang tidak diperlukan untuk menyelesaikan masalah.',
    },
    {
      id: 'inf-q11',
      chapterId: 'inf-bab-2',
      chapterTitle: 'Strategi Algoritmik & Pemrograman Lanjut (Array, Stack, Queue & Modularitas)',
      prompt: 'Diketahui larik satu dimensi nilai = [72, 85, 90, 68, 95] dengan indeks dimulai dari 0. Hasil penjumlahan nilai[1] + nilai[4] adalah ....',
      options: ['167', '163', '180', '158'],
      correctIndex: 2,
      explanation: 'nilai[0]=72, nilai[1]=85, nilai[2]=90, nilai[3]=68, nilai[4]=95. Maka nilai[1] + nilai[4] = 85 + 95 = 180.',
    },
    {
      id: 'inf-q12',
      chapterId: 'inf-bab-2',
      chapterTitle: 'Strategi Algoritmik & Pemrograman Lanjut (Array, Stack, Queue & Modularitas)',
      prompt: 'Fitur tombol "Undo" pada aplikasi pengolah kata selalu membatalkan perintah pengetikan terakhir yang baru saja dilakukan pengguna. Struktur data paling sesuai memodelkan perilaku ini adalah ....',
      options: [
        'Queue (FIFO)',
        'Graph tidak berarah',
        'Hash Table acak',
        'Stack (LIFO)',
      ],
      correctIndex: 3,
      explanation: 'Prinsip Last-In First-Out (LIFO) pada Stack membuat aksi yang paling terakhir dimasukkan (push) menjadi yang pertama kali dibatalkan/diambil (pop).',
    },
    {
      id: 'inf-q13',
      chapterId: 'inf-bab-2',
      chapterTitle: 'Strategi Algoritmik & Pemrograman Lanjut (Array, Stack, Queue & Modularitas)',
      prompt: 'Sebuah struktur data Queue (antrean) menerima operasi berturut-turut: Enqueue("Andi"), Enqueue("Budi"), Enqueue("Citra"), Dequeue(), Enqueue("Dina"), Dequeue(). Elemen yang berada di posisi paling depan antrean saat ini adalah ....',
      options: ['Citra', 'Andi', 'Budi', 'Dina'],
      correctIndex: 0,
      explanation: 'Isi Queue (FIFO): [Andi] -> [Andi, Budi] -> [Andi, Budi, Citra] -> Dequeue keluarkan Andi [Budi, Citra] -> Enqueue Dina [Budi, Citra, Dina] -> Dequeue keluarkan Budi -> sisa [Citra, Dina]. Paling depan adalah Citra.',
    },
    {
      id: 'inf-q14',
      chapterId: 'inf-bab-2',
      chapterTitle: 'Strategi Algoritmik & Pemrograman Lanjut (Array, Stack, Queue & Modularitas)',
      prompt: 'Perhatikan tabel matriks dua dimensi nilai ujian berikut (indeks baris dan kolom dimulai dari 0).',
      questionTable: {
        title: 'Matriks Skor Siswa (Indeks Baris 0–2, Kolom 0–2)',
        headers: ['Baris \\ Kolom', 'Kolom 0', 'Kolom 1', 'Kolom 2'],
        rows: [
          ['Baris 0', '78', '82', '88'],
          ['Baris 1', '84', '91', '79'],
          ['Baris 2', '90', '75', '94'],
        ],
      },
      options: [
        'Elemen skor[0][2] bernilai 90',
        'Elemen skor[1][2] bernilai 79',
        'Elemen skor[2][1] bernilai 84',
        'Elemen skor[1][1] bernilai 75',
      ],
      correctIndex: 1,
      explanation: 'skor[1][2] menunjuk Baris 1 (84, 91, 79) dan Kolom 2, yaitu bernilai 79.',
    },
    {
      id: 'inf-q15',
      chapterId: 'inf-bab-2',
      chapterTitle: 'Strategi Algoritmik & Pemrograman Lanjut (Array, Stack, Queue & Modularitas)',
      prompt: 'Syarat mutlak agar algoritma Pencarian Biner (Binary Search) dapat bekerja dengan benar menemukan posisi sebuah angka dalam larik adalah ....',
      options: [
        'Jumlah elemen dalam larik harus bilangan ganjil',
        'Seluruh elemen larik wajib berupa bilangan prima',
        'Elemen-elemen dalam larik harus sudah terurut',
        'Larik hanya boleh berisi kurang dari sepuluh angka',
      ],
      correctIndex: 2,
      explanation: 'Binary Search membandingkan target dengan elemen tengah lalu membuang separuh sisi larik; logika tersebut hanya sah jika elemen larik sudah terurut menaik atau menurun.',
    },
    {
      id: 'inf-q16',
      chapterId: 'inf-bab-2',
      chapterTitle: 'Strategi Algoritmik & Pemrograman Lanjut (Array, Stack, Queue & Modularitas)',
      prompt: 'Dalam mencari sebuah nama di daftar berisikan 1.000.000 nama yang sudah terurut alfabetis, perkiraan jumlah maksimum perbandingan langkah menggunakan Binary Search adalah sekitar ....',
      options: [
        '500.000 langkah',
        '100.000 langkah',
        '1.000 langkah',
        '20 langkah',
      ],
      correctIndex: 3,
      explanation: 'Kompleksitas Binary Search adalah log2(n). Karena 2^20 = 1.048.576, mencari di antara 1 juta data terurut hanya memerlukan paling banyak sekitar 20 langkah perbandingan.',
    },
    {
      id: 'inf-q17',
      chapterId: 'inf-bab-2',
      chapterTitle: 'Strategi Algoritmik & Pemrograman Lanjut (Array, Stack, Queue & Modularitas)',
      prompt: 'Mengapa programmer memecah kode aplikasi kasir yang panjang menjadi fungsi-fungsi terpisah seperti hitungSubtotal(), hitungPajak(), dan cetakStruk()?',
      options: [
        'Agar kode mudah diuji, dirawat, dan digunakan ulang',
        'Agar ukuran file program membengkak hingga bergiga-bita',
        'Agar komputer tidak perlu membaca input dari pengguna',
        'Agar variabel di satu fungsi merusak isi fungsi lainnya',
      ],
      correctIndex: 0,
      explanation: 'Modularitas dengan fungsi/prosedur memperjelas alur logika, memudahkan pelacakan kesalahan (debugging), dan memungkinkan pemakaian ulang kode (code reuse).',
    },
    {
      id: 'inf-q18',
      chapterId: 'inf-bab-2',
      chapterTitle: 'Strategi Algoritmik & Pemrograman Lanjut (Array, Stack, Queue & Modularitas)',
      prompt: 'Perhatikan proses pengurutan Bubble Sort pada larik [5, 2, 4, 1]. Pada akhir lintasan (pass) pertama mengurutkan dari terkecil ke terbesar, susunan larik menjadi ....',
      options: [
        '[1, 2, 4, 5]',
        '[2, 4, 1, 5]',
        '[2, 5, 4, 1]',
        '[5, 4, 2, 1]',
      ],
      correctIndex: 1,
      explanation: 'Pass 1 membandingkan berpasangan: (5,2)->[2,5,4,1]; (5,4)->[2,4,5,1]; (5,1)->[2,4,1,5]. Elemen terbesar (5) langsung berada di posisi paling kanan.',
    },
    {
      id: 'inf-q19',
      chapterId: 'inf-bab-2',
      chapterTitle: 'Strategi Algoritmik & Pemrograman Lanjut (Array, Stack, Queue & Modularitas)',
      prompt: 'Sebuah fungsi dalam pemrograman menerima parameter masukan lalu mengembalikan sebuah nilai hasil perhitungan kepada pemanggilnya menggunakan kata kunci return. Subprogram jenis ini umumnya disebut ....',
      options: [
        'Komentar kode',
        'Konstanta global',
        'Fungsi (Function)',
        'Array statis',
      ],
      correctIndex: 2,
      explanation: 'Fungsi (function) mengembalikan nilai (return value) setelah memproses parameter, berbeda dari prosedur (void) yang menjalankan aksi tanpa mengembalikan nilai.',
    },
    {
      id: 'inf-q20',
      chapterId: 'inf-bab-2',
      chapterTitle: 'Strategi Algoritmik & Pemrograman Lanjut (Array, Stack, Queue & Modularitas)',
      prompt: 'Struktur data non-linear yang paling tepat dipakai untuk memodelkan jaringan rute antar-stasiun kereta atau pertemanan di media sosial adalah ....',
      options: ['Stack tunggal', 'Variabel boolean', 'Bilangan float', 'Graph (Graf)'],
      correctIndex: 3,
      explanation: 'Graph terdiri atas simpul (vertex/node) dan sisi (edge) yang sangat cocok memodelkan relasi jaringan transportasi, peta rute, dan jejaring sosial.',
    },
    {
      id: 'inf-q21',
      chapterId: 'inf-bab-3',
      chapterTitle: 'Dampak Sosial Informatika, Privasi & Keamanan Data Digital',
      prompt: 'Seorang peretas berhasil mengubah angka nilai ujian di dalam berkas bukti hasil belajar siswa sehingga berbeda dari nilai asli server. Pilar keamanan informasi (CIA Triad) yang dilanggar pada peristiwa pemalsuan isi data ini adalah ....',
      options: ['Integrity (Keutuhan)', 'Availability (Ketersediaan)', 'Confidentiality (Kerahasiaan)', 'Portability (Portabilitas)'],
      correctIndex: 0,
      explanation: 'Integrity menjamin keaslian dan keutuhan data agar tidak diubah secara tidak sah. Manipulasi angka nilai melanggar aspek Integrity (dapat dideteksi dengan segel hash SHA-256).',
    },
    {
      id: 'inf-q22',
      chapterId: 'inf-bab-3',
      chapterTitle: 'Dampak Sosial Informatika, Privasi & Keamanan Data Digital',
      prompt: 'Serangan penipuan daring yang menyamar sebagai pesan resmi sekolah atau bank melalui tautan situs tiruan untuk mencuri kata sandi dan PIN pengguna disebut ....',
      options: ['Defragmentasi', 'Phishing', 'Debugging', 'Refactoring'],
      correctIndex: 1,
      explanation: 'Phishing memancing korban menggunakan komunikasi atau halaman web palsu yang menyerupai entitas tepercaya guna mencuri informasi sensitif.',
    },
    {
      id: 'inf-q23',
      chapterId: 'inf-bab-3',
      chapterTitle: 'Dampak Sosial Informatika, Privasi & Keamanan Data Digital',
      prompt: 'Perhatikan tabel kasus insiden keamanan siber berikut untuk mengidentifikasi jenis ancaman dan mitigasinya.',
      questionTable: {
        title: 'Klasifikasi Ancaman Siber & Upaya Mitigasi',
        headers: ['Insiden', 'Gejala Serangan', 'Dampak Utama CIA'],
        rows: [
          ['K1', 'Ribuan bot membanjiri server PPDB hingga siswa tidak bisa login', 'Availability'],
          ['K2', 'Database nomor KTP pelanggan bocor dijual di forum ilegal', 'Confidentiality'],
          ['K3', 'Sertifikat PDF diedit secara ilegal mengubah angka kelulusan', 'Integrity'],
        ],
      },
      options: [
        'Insiden K1 menyerang pilar kerahasiaan data pribadi',
        'Insiden K2 merupakan contoh serangan terhadap ketersediaan server',
        'Insiden K1 merupakan serangan DDoS terhadap pilar Availability',
        'Insiden K3 tidak dapat dicegah dengan tanda tangan digital SHA-256',
      ],
      correctIndex: 2,
      explanation: 'K1 adalah serangan Distributed Denial of Service (DDoS) yang melumpuhkan ketersediaan layanan (Availability). K2 menyerang kerahasiaan, dan K3 menyerang keutuhan data.',
    },
    {
      id: 'inf-q24',
      chapterId: 'inf-bab-3',
      chapterTitle: 'Dampak Sosial Informatika, Privasi & Keamanan Data Digital',
      prompt: 'Alasan utama aplikasi modern menyarankan penggunaan Autentikasi Dua Faktor (2FA) selain kata sandi biasa adalah ....',
      options: [
        'Agar pengguna boleh memakai kata sandi pendek "123456" di semua akun',
        'Agar komputer tidak memerlukan koneksi internet saat masuk ke akun',
        'Agar ukuran gambar profil media sosial menjadi lebih tajam',
        'Agar pencuri kata sandi tetap terhalang tanpa verifikasi faktor kedua',
      ],
      correctIndex: 3,
      explanation: '2FA mewajibkan dua bukti verifikasi berbeda (misal sesuatu yang diketahui = password, dan sesuatu yang dimiliki = kode OTP di ponsel) sehingga akun jauh lebih aman.',
    },
    {
      id: 'inf-q25',
      chapterId: 'inf-bab-3',
      chapterTitle: 'Dampak Sosial Informatika, Privasi & Keamanan Data Digital',
      prompt: 'Jenis perangkat lunak berbahaya (malware) yang mengunci seluruh berkas komputer korban menggunakan enkripsi lalu menuntut pembayaran uang tebusan agar kunci pembuka dikirimkan adalah ....',
      options: ['Ransomware', 'Adware ringan', 'Open-source tool', 'Antivirus cloud'],
      correctIndex: 0,
      explanation: 'Ransomware mengenkripsi file atau mengunci sistem korban lalu memeras korban dengan meminta tebusan (ransom). Cadangan data luring (offline backup) sangat penting untuk mencegah kerugian.',
    },
    {
      id: 'inf-q26',
      chapterId: 'inf-bab-3',
      chapterTitle: 'Dampak Sosial Informatika, Privasi & Keamanan Data Digital',
      prompt: 'Perbedaan antara proses Enkripsi dan Hashing dalam keamanan data digital terletak pada sifatnya, yaitu ....',
      options: [
        'Hashing hanya dipakai untuk gambar sedangkan enkripsi untuk angka',
        'Enkripsi dapat dikembalikan ke teks asli dengan kunci, hashing satu arah',
        'Enkripsi selalu menghilangkan data asli secara permanen tanpa kunci',
        'Hashing membuat ukuran berkas foto membengkak sepuluh kali lipat',
      ],
      correctIndex: 1,
      explanation: 'Enkripsi bersifat dua arah (plaintext <-> ciphertext menggunakan kunci), sedangkan fungsi hash kriptografis (seperti SHA-256) bersifat satu arah untuk menghasilkan sidik jari unik.',
    },
    {
      id: 'inf-q27',
      chapterId: 'inf-bab-3',
      chapterTitle: 'Dampak Sosial Informatika, Privasi & Keamanan Data Digital',
      prompt: 'Salah satu kewajiban pengelola aplikasi digital menurut Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) di Indonesia adalah ....',
      options: [
        'Menjual riwayat lokasi pengguna kepada pihak iklan tanpa pemberitahuan',
        'Memublikasikan nomor induk kependudukan seluruh anggota secara terbuka',
        'Memperoleh persetujuan sah pemilik data dan menjaga keamanannya',
        'Menghapus seluruh hak pengguna untuk meminta perbaikan data salah',
      ],
      correctIndex: 2,
      explanation: 'UU PDP mewajibkan pengendali data meminta persetujuan eksplisit subjek data, menjelaskan tujuan pemrosesan, serta menjamin keamanan penyimpanan data.',
    },
    {
      id: 'inf-q28',
      chapterId: 'inf-bab-3',
      chapterTitle: 'Dampak Sosial Informatika, Privasi & Keamanan Data Digital',
      prompt: 'Pengembang perangkat lunak merilis kode sumber aplikasinya secara terbuka sehingga siapa pun boleh mempelajari, memodifikasi, dan mendistribusikan ulang sesuai syarat lisensi MIT atau GPL. Model lisensi ini disebut ....',
      options: [
        'Proprietary closed-source',
        'Shareware berbatas hari',
        'Trialware berbayar wajib',
        'Open Source Software',
      ],
      correctIndex: 3,
      explanation: 'Perangkat lunak Open Source (sumber terbuka) membuka akses kode sumber disertai hak modifikasi dan distribusi ulang di bawah lisensi resmi seperti MIT, Apache, atau GPL.',
    },
    {
      id: 'inf-q29',
      chapterId: 'inf-bab-3',
      chapterTitle: 'Dampak Sosial Informatika, Privasi & Keamanan Data Digital',
      prompt: 'Ketika mengakses situs layanan perbankan atau portal ujian melalui Wi-Fi publik, tanda pada bilah alamat peramban yang menunjukkan komunikasi terenkripsi aman adalah protokol ....',
      options: ['HTTPS dengan ikon gembok', 'HTTP tanpa sertifikat TLS', 'FTP teks polos terbuka', 'Telnet port dua puluh tiga'],
      correctIndex: 0,
      explanation: 'HTTPS (HTTP Secure) mengenkripsi pertukaran data antara browser dan server memakai TLS/SSL sehingga tidak mudah disadap di jaringan Wi-Fi publik.',
    },
    {
      id: 'inf-q30',
      chapterId: 'inf-bab-3',
      chapterTitle: 'Dampak Sosial Informatika, Privasi & Keamanan Data Digital',
      prompt: 'Dampak positif terbesar transformasi digital terhadap peluang kewirausahaan pelajar SMA jurusan IPS di daerah terpencil adalah ....',
      options: [
        'Menutup seluruh pasar tradisional di tingkat kecamatan',
        'Memperluas jangkauan pemasaran produk lokal tanpa sekat geografis',
        'Menghilangkan kebutuhan terhadap kejujuran dalam bertransaksi',
        'Memaksa setiap toko menjual barang yang persis sama',
      ],
      correctIndex: 1,
      explanation: 'E-commerce dan pemasaran digital memungkinkan pelaku UMKM daerah menjangkau konsumen nasional maupun global dengan biaya promosi yang efisien.',
    },
  ],
};
