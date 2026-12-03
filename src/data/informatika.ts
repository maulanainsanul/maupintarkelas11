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
  bookRef: 'Dela Chaerani, Solehkun Kodir, Idi Sumardi & Budi Permana — Informatika SMA/MA Kelas XI (Edisi Revisi Kemendikdasmen · TA 2026–2027)',
  description:
    'Mempelajari Berpikir Komputasional & Koding/KA 2026–2027 (Rekursi, Greedy, DP, Sorting–Searching, Flowchart–Pseudocode, Tree & Graph), Strategi Algoritmik, Struktur Data & SDLC (Array, Stack, Queue, Waterfall–Agile, Arsitektur & Gerbang Logika), serta Literasi Digital (Membaca Lateral, Triangulasi, Boolean) & Keamanan Data (CIA Triad, UU PDP).',
  chapters: [
    {
      id: 'inf-bab-1',
      number: 1,
      title: 'Berpikir Komputasional: Rekursi, Greedy, DP, Sorting & Graf',
      illustrationId: 'inf-rekursi-greedy',
      summary:
        'Berpikir komputasional menyederhanakan optimasi melalui 4 pilar, notasi flowchart–pseudocode, fungsi rekursif, algoritma Greedy dan DP, algoritma Sorting–Searching, kompleksitas Big-O, serta struktur data Tree dan Graph.',
      readingPassage: {
        title: 'Strategi Greedy dan Pemrograman Dinamis dalam Pemilihan Aktivitas',
        source: 'Adaptasi Buku Paket Informatika SMA/MA Kelas XI Edisi Revisi (Dela Chaerani dkk., Kemendikdasmen TA 2026–2027)',
        excerpt:
          'Dalam kehidupan nyata, seorang kurir sering dihadapkan pada persoalan optimasi: bagaimana memilih rute atau jadwal pengiriman terbanyak dalam batas waktu dan kapasitas tertentu. Pendekatan Greedy langsung memilih kandidat paling menguntungkan sesaat (misalnya aktivitas dengan jam selesai paling awal), sedangkan Pemrograman Dinamis memecah masalah besar menjadi submasalah yang saling tumpang tindih dan menyimpan hasilnya di tabel memoization agar perhitungan optimal global terjamin.',
      },
      visualTables: [
        {
          title: 'Pilar Berpikir Komputasional, Notasi Algoritma, Rekursi, Greedy & DP',
          headers: ['Konsep / Strategi', 'Pengertian, Syarat & Cara Kerja', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              '4 Pilar Komputasional &\nFlowchart / Pseudocode',
              'Empat Pilar:\n1. Dekomposisi: pecah masalah besar jadi kecil\n2. Pengenalan Pola: cari kesamaan data berulang\n3. Abstraksi: saring inti penting, buang detail tak perlu\n4. Algoritma: langkah logis lewat Flowchart (diagram simbol) atau Pseudocode',
              'Simbol Flowchart:\nOval (Start/End), Jajar genjang (Input/Output), Persegi panjang (Proses), Belah ketupat (Keputusan).',
            ],
            [
              'Rekursi',
              'Pengertian:\nFungsi yang memanggil dirinya sendiri menuju submasalah lebih kecil.\nSyarat Mutlak:\n1. Base Case (kondisi berhenti)\n2. Recursive Case (langkah mengecil menuju Base Case)',
              'Kunci:\nTanpa Base Case terjadi infinite loop / stack overflow (Faktorial, Menara Hanoi).',
            ],
            [
              'Algoritma Greedy vs\nPemrograman Dinamis (DP)',
              'Perbedaan:\n1. Greedy: ambil opsi optimal lokal tercepat tiap langkah tanpa ubah pilihan lalu\n2. Pemrograman Dinamis: pecah submasalah tumpang tindih & simpan di tabel memoization demi optimal global',
              'Jebakan Knapsack:\nFractional Knapsack (bisa dipecah) -> Greedy\n0/1 Knapsack (harus utuh) -> DP.',
            ],
          ],
        },
        {
          title: 'Algoritma Sorting, Kompleksitas Big-O & Struktur Data Tree vs Graph',
          headers: ['Algoritma / Struktur', 'Cara Kerja, Urutan & Karakteristik', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Algoritma Pengurutan\n(Sorting)',
              'Tiga Metode Dasar:\n1. Bubble Sort: tukar elemen bersebelahan berulang kali\n2. Selection Sort: pilih nilai terkecil lalu tukar ke depan\n3. Insertion Sort: sisipkan elemen ke posisi tepat di bagian terurut',
              'Kunci:\nKetiga sorting sederhana memiliki kompleksitas rata-rata O(n^2).',
            ],
            [
              'Kompleksitas Waktu\n(Big-O Notation)',
              'Urutan Tercepat -> Terlambat:\n1. O(1): konstan (akses indeks array)\n2. O(log n): logaritmik (Binary Search)\n3. O(n): linear (Linear Search)\n4. O(n^2): kuadratik (Bubble Sort / loop bersarang)\n5. O(2^n): eksponensial (Fibonacci rekursif naif)',
              'Kunci:\nMemoization memangkas Fibonacci O(2^n) menjadi O(n).',
            ],
            [
              'Struktur Data:\nTree vs Graph',
              'Perbedaan:\n1. Tree (Pohon): hierarkis satu arah TANPA siklus (Root -> Parent -> Child -> Leaf)\n2. Graph (Graf): himpunan simpul (Vertex/Node) & sisi (Edge), boleh berarah & bersiklus',
              'Contoh:\nTree = folder direktori, HTML DOM\nGraph = peta jalan raya, jaringan pertemanan.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: '4 Pilar Berpikir Komputasional, Flowchart & Pseudocode',
          detail:
            'Pilar & Notasi:\n1. Dekomposisi, Pengenalan Pola, Abstraksi, dan Perancangan Algoritma\n2. Flowchart memakai simbol baku (Oval = Mulai/Selesai, Belah Ketupat = Percabangan Ya/Tidak)\n3. Pseudocode menulis logika terstruktur menyerupai bahasa manusia',
        },
        {
          heading: 'Rekursi: Base Case dan Recursive Case',
          detail:
            'Syarat Fungsi Rekursif:\n1. Base Case: kondisi dasar langsung mengembalikan nilai agar berhenti\n2. Recursive Case: memanggil diri sendiri dengan argumen mengecil mendekati Base Case',
        },
        {
          heading: 'Algoritma Greedy vs Pemrograman Dinamis (DP)',
          detail:
            'Perbedaan Strategi:\n1. Greedy: memilih opsi terbaik sesaat secara lokal (Activity Selection, Fractional Knapsack)\n2. DP: menyimpan hasil submasalah tumpang tindih lewat memoization/tabulasi untuk solusi optimal global (0/1 Knapsack)',
        },
        {
          heading: 'Algoritma Sorting & Kompleksitas Big-O',
          detail:
            'Sorting & Efisiensi:\n1. Sorting dasar: Bubble Sort (tukar tetangga), Selection Sort (pilih minimum), Insertion Sort (sisip berurut)\n2. Big-O tercepat -> terlambat: O(1) < O(log n) < O(n) < O(n^2) < O(2^n)',
        },
        {
          heading: 'Struktur Data Tree vs Graph',
          detail:
            'Perbedaan:\n1. Tree: hierarki bercabang satu arah tanpa siklus (Root sampai Leaf)\n2. Graph: kumpulan simpul (Vertex) terhubung sisi (Edge) yang dapat membentuk siklus dan berarah/tak berarah',
        },
      ],
      companionNotes: [
        'Konteks Logistik Sidoarjo: Pengiriman kurir antar-sentra industri Waru–Buduran–Tanggulangin memakai Greedy untuk rute tercepat dan DP untuk optimasi muatan paket.',
        'Jebakan Knapsack: Barang bisa dipecah (Fractional) -> Greedy; barang harus utuh 0/1 -> Pemrograman Dinamis.',
      ],
      examples: [
        {
          title: 'Menelusuri Rekursi Faktorial',
          caseText: 'Fungsi f(n): jika n <= 1 kembali 1; selain itu n * f(n - 1). Hitung f(4).',
          sasKey: 'f(4) = 4 × 3 × 2 × 1 = 24.',
        },
        {
          title: 'Efisiensi Memoization pada Fibonacci',
          caseText: 'Mengapa memoization mempercepat fib(5) dari rekursi polos?',
          sasKey: 'Submasalah fib(k) cukup dihitung sekali dan disimpan, menurunkan kompleksitas dari O(2^n) menjadi O(n).',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 1',
      goldenRuleText:
        'Rekursi wajib Base Case | Greedy = optimal lokal | DP = simpan submasalah (0/1 Knapsack) | Tree tanpa siklus vs Graph boleh bersiklus.',
    },
    {
      id: 'inf-bab-2',
      number: 2,
      title: 'Struktur Data, SDLC, Arsitektur Komputer & Gerbang Logika',
      illustrationId: 'inf-array-struktur-data',
      summary:
        'Pemrograman lanjut menata data memakai Array 1D/2D, Stack (LIFO), Queue (FIFO), modularitas fungsi, pencarian Linear vs Binary Search, alur pengembangan SDLC (Waterfall & Agile), arsitektur CPU–memori, serta sistem bilangan dan gerbang logika.',
      readingPassage: {
        title: 'Penerapan Struktur Data Antrean (Queue) dan Tumpukan (Stack)',
        source: 'Adaptasi Buku Informatika SMA/MA Kelas XI Edisi Revisi (Dela Chaerani dkk., Kemendikdasmen, Bab 3 Strategi Algoritmik)',
        excerpt:
          'Struktur data menentukan seberapa cepat program mengakses dan memanipulasi himpunan informasi. Struktur Tumpukan (Stack) bekerja seperti tumpukan buku di meja: buku yang paling akhir diletakkan di atas (push) adalah yang pertama diambil kembali (pop), dikenal sebagai prinsip LIFO. Sebaliknya, Antrean (Queue) memproses elemen berdasarkan kedatangan paling awal (FIFO) melalui operasi enqueue di ekor dan dequeue di kepala antrean.',
      },
      visualTables: [
        {
          title: 'Matriks Struktur Data (Array, Stack, Queue) & Algoritma Pencarian',
          headers: ['Struktur / Algoritma', 'Pengertian & Prinsip Kerja', 'Contoh / Syarat Kunci'],
          rows: [
            [
              'Array 1D & Matriks (2D)',
              'Pengertian:\nKumpulan data bertipe sama dalam 1 atau 2 indeks berawal dari 0.\nAkses:\nArray: A[i] | Matriks: M[baris][kolom]',
              'Contoh:\nDaftar nilai ujian (1D) dan piksel gambar/grid peta (2D).',
            ],
            [
              'Stack (Tumpukan) vs\nQueue (Antrean)',
              'Perbedaan Prinsip:\n1. Stack = LIFO (Last-In First-Out): Push (tambah atas) & Pop (ambil atas)\n2. Queue = FIFO (First-In First-Out): Enqueue (masuk belakang) & Dequeue (keluar depan)',
              'Contoh:\nStack = tombol Undo & Back browser\nQueue = antrean loket & antrean printer.',
            ],
            [
              'Linear Search vs\nBinary Search',
              'Perbedaan:\n1. Linear Search O(n): periksa elemen satu per satu dari awal\n2. Binary Search O(log n): bagi dua ruang pencarian tiap langkah',
              'Syarat Mutlak:\nBinary Search HANYA bekerja pada data yang SUDAH TERURUT.',
            ],
          ],
        },
        {
          title: 'SDLC (Waterfall & Agile), Modularitas, Arsitektur Komputer & Gerbang Logika',
          headers: ['Konsep Sistem / Logika', 'Tahapan, Komponen & Aturan Inti', 'Penerapan / Kunci Ulangan'],
          rows: [
            [
              'Siklus SDLC:\nWaterfall vs Agile (CP/ATP)',
              'Tahap Baku:\nAnalisis -> Desain -> Implementasi (Koding) -> Pengujian -> Pemeliharaan.\nPerbedaan:\n1. Waterfall: berurutan kaku tahap demi tahap (kebutuhan tetap)\n2. Agile / Scrum: iteratif cepat per sprint, fleksibel hadapi perubahan',
              'Kunci:\nModularitas (Fungsi return nilai & Prosedur jalankan aksi) mempermudah debugging & reuse kode.',
            ],
            [
              'Arsitektur Komputer\n(CPU & Memori)',
              'Komponen Inti:\n1. ALU: hitung aritmetika & operasi logika\n2. CU (Control Unit): atur lalu lintas instruksi CPU\n3. Register: memori berkecepatan tertinggi di dalam CPU\n4. RAM (volatil sementara) vs ROM (permanen firmware boot)',
              'Kunci:\nData di RAM hilang saat listrik mati; ROM menyimpan BIOS/UEFI.',
            ],
            [
              'Biner, Heksadesimal &\nGerbang Logika',
              'Aturan Bilangan & Logika:\n1. Biner basis 2 (0–1); Heksadesimal basis 16 (0–9, A–F; 4 bit = 1 digit heksa)\n2. AND = 1 jika SEMUA 1 | OR = 1 jika ADA 1 | NOT = pembalik\n3. NAND/NOR = kebalikan AND/OR | XOR = 1 jika masukan BERBEDA',
              'Contoh:\n1010_2 = A_16 | 1 AND 0 = 0 | 1 XOR 1 = 0 | 1 XOR 0 = 1.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Array 1D, Matriks (2D), Stack (LIFO) & Queue (FIFO)',
          detail:
            'Struktur Dasar:\n1. Array/Matriks diindeks mulai dari 0: M[baris][kolom]\n2. Stack bekerja LIFO (Push/Pop seperti Undo)\n3. Queue bekerja FIFO (Enqueue/Dequeue seperti loket antrean)',
        },
        {
          heading: 'Modularitas & Algoritma Pencarian (Linear vs Binary)',
          detail:
            'Penerapan:\n1. Modularitas memecah program menjadi Fungsi (mengembalikan nilai) dan Prosedur (menjalankan aksi)\n2. Linear Search O(n) memeriksa berurut; Binary Search O(log n) jauh lebih cepat dengan syarat data TERURUT',
        },
        {
          heading: 'Alur Pengembangan Perangkat Lunak / SDLC (CP/ATP)',
          detail:
            'Lima Tahap & Model:\n1. Tahap SDLC: Analisis Kebutuhan -> Desain -> Implementasi/Koding -> Pengujian (Testing) -> Pemeliharaan\n2. Waterfall (sekuensial satu arah untuk proyek stabil) vs Agile/Scrum (sprint berulang yang adaptif)',
        },
        {
          heading: 'Arsitektur Komputer (ALU, CU, Register, RAM vs ROM)',
          detail:
            'Fungsi Komponen:\n1. CPU terdiri atas ALU (hitung/logika), Control Unit (pengendali), dan Register (memori supercepat)\n2. RAM bersifat volatil (hilang saat mati listrik), sedangkan ROM non-volatil untuk firmware awal',
        },
        {
          heading: 'Sistem Bilangan & Gerbang Logika Digital',
          detail:
            'Aturan Dasar:\n1. Biner (basis 2) & Heksadesimal (basis 16: A=10 sampai F=15)\n2. Gerbang: AND (semua 1 -> 1), OR (salah satu 1 -> 1), NOT (balik 0/1), XOR (beda -> 1)',
        },
      ],
      companionNotes: [
        'Contoh Sidoarjo: Antrean elektronik di Mal Pelayanan Publik (MPP) Sidoarjo bekerja memakai Queue (FIFO), sedangkan tombol Back portal PPDB memakai Stack (LIFO).',
        'Cek indeks matriks: M[1][2] berarti baris ke-2 (indeks 1) dan kolom ke-3 (indeks 2).',
      ],
      examples: [
        {
          title: 'Operasi Stack vs Queue',
          caseText: 'Huruf A, B, C masuk berurutan lalu diambil dua kali pada Stack dan Queue.',
          sasKey: 'Stack (LIFO) mengeluarkan C lalu B; Queue (FIFO) mengeluarkan A lalu B.',
        },
        {
          title: 'Membaca Matriks 2D',
          caseText: 'Matriks M = [[10, 20, 30], [40, 50, 60]] berindeks awal 0. Berapa M[1][2]?',
          sasKey: 'Baris indeks 1 kolom indeks 2 bernilai 60.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 2',
      goldenRuleText:
        'Stack = LIFO (Undo) | Queue = FIFO (Antre) | Binary Search O(log n) wajib TERURUT | SDLC: Analisis-Desain-Koding-Uji-Rawat | AND/OR/NOT/XOR.',
    },
    {
      id: 'inf-bab-3',
      number: 3,
      title: 'Dampak Sosial Informatika, Literasi Digital & Keamanan Data',
      illustrationId: 'inf-keamanan-data',
      summary:
        'Literasi digital Kelas XI menuntut evaluasi kredibilitas informasi (membaca lateral, triangulasi, operator Boolean), pengamanan data berdasar CIA Triad, enkripsi–hashing–2FA, jaringan TCP/IP–DNS–HTTPS, serta kepatuhan lisensi dan UU PDP.',
      readingPassage: {
        title: 'Keamanan Informasi, Kriptografi Ringkas, dan Perlindungan Data Pribadi',
        source: 'Adaptasi Buku Informatika Kelas XI Edisi Revisi (Bab 1 Informasi Digital) & UU No. 27 Tahun 2022 (UU PDP)',
        excerpt:
          'Setiap warga digital wajib menjaga tiga pilar keamanan informasi (CIA Triad): Confidentiality agar data sensitif tidak dibaca pihak tak berhak, Integrity agar data tidak diubah diam-diam, dan Availability agar layanan tetap dapat diakses. Menurut UU PDP, data pribadi spesifik maupun umum (seperti NIK, lokasi, dan rekam kesehatan) tidak boleh diproses atau disebarkan tanpa dasar persetujuan sah dari subjek data.',
      },
      visualTables: [
        {
          title: 'Matriks Keamanan Informasi (CIA Triad), Ancaman Siber & Informasi Digital',
          headers: ['Konsep Keamanan / Literasi', 'Pengertian & Ciri Mekanisme', 'Pengaman / Kunci Ulangan'],
          rows: [
            [
              'CIA Triad\n(Tiga Pilar Keamanan)',
              'Tiga Pilar:\n1. Confidentiality: menjaga kerahasiaan data dari pihak tak berwenang\n2. Integrity: menjamin keutuhan data agar tidak diubah diam-diam\n3. Availability: memastikan sistem/data siap diakses kapan pun',
              'Alat Pengaman:\nC = Enkripsi & 2FA\nI = Hash SHA-256\nA = Backup rutin & anti-DDoS.',
            ],
            [
              'Ancaman Siber &\nEnkripsi vs Hashing',
              'Ancaman & Teknik:\n1. Phishing / Social Eng.: tautan/APK palsu pencuri sandi & OTP\n2. Ransomware: mengunci fail demi uang tebusan\n3. Enkripsi (2 arah pakai kunci, misal HTTPS/AES) vs Hashing SHA-256 (segel 1 arah)',
              'Pencegahan:\nTolak file APK asing, cek domain resmi, aktifkan 2FA & backup.',
            ],
            [
              'Informasi Digital:\nMembaca Lateral & Boolean',
              'Strategi Verifikasi:\n1. Membaca Lateral: buka tab baru untuk cek reputasi situs/penulis di luar web asal\n2. Triangulasi: bandingkan fakta minimal dari >=3 sumber terpercaya\n3. Operator Boolean: AND (persempit), OR (perluas), NOT/- (kecualikan kata)',
              'Tujuan:\nMemutus penyebaran hoaks dan bias algoritma media sosial.',
            ],
          ],
        },
        {
          title: 'Tabel Hukum Digital (UU PDP & Lisensi) serta Jaringan Komputer & Internet',
          headers: ['Topik Hukum / Jaringan', 'Pengertian, Jenis & Protokol Kunci', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'UU PDP (UU No. 27/2022)\n& Lisensi Software',
              'Aturan Hukum:\n1. UU PDP: wajib ada persetujuan sah pemilik sebelum data pribadi umum/spesifik diproses\n2. Lisensi: Proprietary (tertutup/berbayar, misal MS Office) vs Open Source (terbuka: MIT, GPL, Linux, Python)',
              'Kunci:\nNIK, foto wajah & rekam medis termasuk data pribadi yang dilindungi UU PDP.',
            ],
            [
              'Topologi Jaringan',
              'Empat Bentuk:\n1. Star: semua node terhubung ke switch/hub pusat (paling populer di lab)\n2. Bus: satu jalur kabel utama\n3. Ring: melingkar berantai\n4. Mesh: tiap simpul saling terhubung langsung',
              'Kunci:\nTopologi Star mudah dirawat karena 1 kabel putus tidak melumpuhkan jaringan lain.',
            ],
            [
              'Protokol Jaringan:\nTCP/IP, DNS & HTTPS',
              'Fungsi Protokol:\n1. IPv4/IPv6: alamat unik perangkat di jaringan\n2. DNS: menerjemahkan nama domain menjadi alamat IP\n3. HTTPS: komunikasi web terenkripsi dengan sertifikat SSL/TLS',
              'Kunci:\nCek ikon gembok HTTPS sebelum login atau transaksi perbankan.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Tiga Pilar Keamanan (CIA Triad)',
          detail:
            'Tiga Pilar:\n1. Confidentiality: menjaga kerahasiaan data (enkripsi, kontrol akses, 2FA)\n2. Integrity: menjaga keutuhan data dari modifikasi ilegal (hash SHA-256)\n3. Availability: menjaga sistem & layanan tetap aktif diakses (backup, anti-DDoS)',
        },
        {
          heading: 'Ancaman Siber & Literasi Informasi Digital (CP/ATP)',
          detail:
            'Waspada & Verifikasi:\n1. Ancaman: phishing, social engineering pencuri OTP, dan ransomware\n2. Membaca Lateral: cek kredibilitas situs lewat sumber eksternal terpisah\n3. Triangulasi & Operator Boolean (AND/OR/NOT) untuk riset informasi akurat',
        },
        {
          heading: 'Enkripsi, Hashing & Otentikasi Dua Faktor (2FA)',
          detail:
            'Perbedaan:\n1. Enkripsi (HTTPS/TLS/AES): mengacak data dua arah agar dapat didekripsi oleh pemilik kunci\n2. Hashing (SHA-256): menghasilkan sidik jari unik satu arah untuk memverifikasi keaslian berkas\n3. 2FA: lapis verifikasi kedua (kode OTP/aplikasi) selain sandi',
        },
        {
          heading: 'Lisensi Perangkat Lunak & UU PDP (No. 27/2022)',
          detail:
            'Kepatuhan Hukum:\n1. Proprietary (tertutup/berbayar) vs Open Source (terbuka dimodifikasi sesuai lisensi MIT/GPL)\n2. UU PDP melarang pemrosesan dan penyebaran data pribadi umum maupun spesifik tanpa persetujuan sah subjek data',
        },
        {
          heading: 'Topologi Jaringan, TCP/IP, DNS & HTTPS',
          detail:
            'Arsitektur Jaringan:\n1. Topologi: Star (switch pusat), Bus, Ring, dan Mesh\n2. Protokol: alamat IPv4/IPv6, penerjemah nama domain DNS, dan jalur aman terenkripsi HTTPS',
        },
      ],
      companionNotes: [
        'Konteks Sidoarjo: Pelajar dan UMKM perlu menolak file APK palsu berkedok resi paket dan wajib mengaktifkan 2FA di akun belanja/belajar.',
        'Ingat beda Enkripsi (2 arah dengan kunci) vs Hash SHA-256 (1 arah untuk cek keutuhan/Integrity).',
      ],
      examples: [
        {
          title: 'Mendeteksi Pesan Phishing',
          caseText: 'SMS berisi tautan domain aneh "http://bank-hadiah.xyz" meminta PIN ATM dan OTP.',
          sasKey: 'Termasuk serangan Phishing & Social Engineering; jangan pernah mengisi PIN atau OTP di tautan tak resmi.',
        },
        {
          title: 'Enkripsi vs Hashing',
          caseText: 'Pesan chat diacak agar hanya penerima yang membaca ulang, sementara segel sertifikat memakai SHA-256.',
          sasKey: 'Pesan memakai Enkripsi (dua arah); segel sertifikat memakai Hashing (satu arah cek integritas).',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 3',
      goldenRuleText:
        'CIA Triad: Confidentiality (enkripsi) + Integrity (hash) + Availability (backup) | Lateral Reading + Triangulasi | DNS = domain->IP | UU PDP = lindungi data pribadi.',
    },
  ],
  quickReviewPoints: [
    'Setiap fungsi rekursif wajib punya Base Case sebagai kondisi berhenti agar tidak mengalami infinite loop/stack overflow.',
    'Greedy memilih opsi terbaik sesaat (Fractional Knapsack); Dynamic Programming menyimpan hasil submasalah (0/1 Knapsack); Bubble/Selection/Insertion Sort berorde O(n^2).',
    'Stack bekerja LIFO (Push/Pop = Undo), Queue bekerja FIFO (Enqueue/Dequeue = Antre); Binary Search O(log n) wajib data terurut.',
    'SDLC berurutan dari Analisis -> Desain -> Implementasi -> Pengujian -> Pemeliharaan (Waterfall sekuensial vs Agile iteratif); CPU terdiri atas ALU, CU, Register.',
    'CIA Triad keamanan: Confidentiality (kerahasiaan/enkripsi), Integrity (keutuhan/hash SHA-256), Availability (ketersediaan/backup).',
    'Membaca lateral & triangulasi menangkal hoaks; Topologi Star memakai switch terpusat; DNS menerjemahkan domain ke IP; UU PDP melindungi data pribadi.',
  ],
  coreRules: [
    { title: 'Rekursi & Big-O', formula: 'Base Case + Recursive Case | O(1) < O(log n) < O(n) < O(n^2) < O(2^n)' },
    { title: 'Stack, Queue & SDLC', formula: 'Stack = LIFO | Queue = FIFO | Waterfall vs Agile' },
    { title: 'Binary Search & Logika', formula: 'O(log n) Data Wajib Terurut | AND (keduanya 1), OR (ada 1), NOT (balik)' },
    { title: 'CIA Triad & Literasi', formula: 'Confidentiality + Integrity + Availability | Lateral Reading + UU PDP' },
  ],
  sasTips: [
    'Untuk menelusuri kode rekursif, tulis substitusi panggilan bertahap dari atas hingga menyentuh Base Case.',
    'Cek apakah indeks Array/Matriks dimulai dari 0 sebelum membaca elemen baris dan kolom.',
    'Bedakan Greedy (optimal lokal tanpa simpanan) vs Dynamic Programming (pakai memoization pada submasalah tumpang tindih).',
    'Klasifikasikan insiden siber tepat: bocor rahasia = Confidentiality; data diubah = Integrity; server lumpuh DDoS = Availability.',
  ],
  officialSources: [
    {
      title: 'Informatika untuk SMA/MA Kelas XI (Edisi Revisi)',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Dela Chaerani, Solehkun Kodir, Idi Sumardi & Budi Permana)',
      description: 'Buku siswa resmi Edisi Revisi Kurikulum Merdeka (TA 2026–2027) mencakup Informasi Digital, Analisis Data, Strategi Algoritmik, SDLC, dan Jaringan.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Panduan Koding, Kecerdasan Artifisial & Pembelajaran Mendalam SMA',
      publisher: 'BSKAP Kemendikdasmen & Dindik Prov. Jatim / Sidoarjo',
      description: 'Acuan resmi arahan 2026–2027 integrasi berpikir komputasional, koding terstruktur, dan literasi AI jenjang SMA.',
      url: 'https://guru.kemendikdasmen.go.id',
    },
    {
      title: 'Badan Siber dan Sandi Negara (BSSN) — Literasi Keamanan Siber Nasional',
      publisher: 'BSSN Republik Indonesia',
      description: 'Panduan resmi pengamanan data pribadi, mitigasi phishing/APK palsu, dan prinsip keamanan informasi CIA Triad.',
      url: 'https://www.bssn.go.id',
    },
    {
      title: 'Brain Academy / Ruangguru & Zenius — Materi Informatika SMA Kelas 11',
      publisher: 'Ruangguru Indonesia & Zenius.net',
      description: 'Artikel ringkas dan bank soal terpercaya materi struktur data, sorting, berpikir komputasional, SDLC, dan keamanan siber.',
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
