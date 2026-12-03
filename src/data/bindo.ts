import type { Subject } from '../types';

export const bindoSubject: Subject = {
  id: 'bindo-11',
  code: 'IND-11',
  name: 'Bahasa Indonesia',
  shortName: 'B. Indonesia',
  category: 'Wajib',
  audioLang: 'id-ID',
  texture: 'mc-tex-copper',
  accentHex: '#a85630',
  bookRef: 'K. Waskitaningtyas & Heny Marwati — Cerdas Cergas Berbahasa dan Bersastra Indonesia SMA/SMK Kelas XI (Edisi Revisi Kemendikdasmen · TA 2026–2027)',
  description:
    'Menguasai teks argumentasi, debat kritis, dan poster promosi pangan lokal Indonesia, menyajikan teks berita inovasi beserta unsur ADIKSIMBA dan vlog, serta menggali nilai sejarah bangsa melalui cerita pendek dan resensi.',
  chapters: [
    {
      id: 'bindo-bab-1',
      number: 1,
      title: 'Teks Argumentasi, Debat Kritis & Poster Pangan Lokal',
      illustrationId: 'bindo-argumentasi-pangan',
      summary:
        'Teks argumentasi dan debat menyampaikan gagasan berbasis data fakta dan penalaran logis tentang pangan lokal, ditunjang poster persuasif dan teks prosedur.',
      readingPassage: {
        title: 'Bacaan Buku Paket: "Ketahanan Pangan Lokal Melalui Sagu dan Sorgum"',
        source: 'Cerdas Cergas Berbahasa & Bersastra Indonesia Kelas XI (Bab 1)',
        excerpt:
          'Indonesia memiliki keanekaragaman karbohidrat nonberas seperti sagu di Indonesia Timur, sorgum di lahan kering Nusa Tenggara, serta singkong dan jagung di Jawa. Diversifikasi pangan lokal bernilai gizi tinggi perlu didorong agar ketahanan pangan terjaga dan petani daerah sejahtera.',
      },
      visualTables: [
        {
          title: 'Matriks Hafalan Teks Argumentasi, Fakta-Opini, Debat & Poster Pangan Lokal',
          headers: ['Konsep / Jenis Teks', 'Pengertian, Ciri-ciri & Perbedaan', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Teks Argumentasi',
              'Pengertian:\nTeks untuk meyakinkan pembaca melalui alasan logis dan bukti fakta.\nStruktur:\n1. Pendahuluan (memuat tesis/posisi penulis)\n2. Tubuh Argumen (data, fakta, pendapat ahli)\n3. Kesimpulan (penegasan ulang)',
              'Aplikasi:\nMeyakinkan perlunya diversifikasi sagu dan sorgum berbasis data gizi.',
            ],
            [
              'Ide Pokok vs\nIde Pendukung',
              'Perbedaan:\n1. Ide Pokok: gagasan inti yang terdapat dalam kalimat utama paragraf\n2. Ide Pendukung: kalimat penjelas berisi bukti, angka, atau contoh konkret',
              'Letak Kalimat Utama:\nAwal = Deduktif | Akhir = Induktif | Awal-Akhir = Campuran.',
            ],
            [
              'Kalimat Fakta vs\nKalimat Opini',
              'Perbedaan:\n1. Fakta: kenyataan objektif yang dapat dibuktikan (ada angka, tanggal, lokasi, sumber resmi)\n2. Opini: penilaian subjektif penulis (ditandai kata sebaiknya, paling, menurut)',
              'Fakta: Sagu menghasilkan 20–40 ton/ha (BPS).\nOpini: Sagu adalah pangan paling lezat.',
            ],
            [
              'Debat Kritis &\nPoster / Prosedur',
              'Unsur Debat:\n1. Mosi (topik yang diperdebatkan)\n2. Tim Afirmasi (pro), Tim Oposisi (kontra), Tim Netral, & Moderator\nCiri Poster:\nVisual kontras, kalimat singkat persuasif.\nStruktur Prosedur:\nTujuan -> Alat/Bahan -> Langkah (kalimat imperatif)',
              'Kunci Debat:\nMenyanggah pendapat dengan data dan santun, bukan menyerang pribadi.',
            ],
          ],
        },
        {
          title: 'Tabel Pola Pengembangan Paragraf & Pola Penalaran Argumentasi',
          headers: ['Kategori', 'Jenis / Pola', 'Ciri-ciri & Penanda Khas'],
          rows: [
            [
              'Letak Kalimat Utama',
              'Deduktif, Induktif & Campuran',
              'Perbedaan:\n1. Deduktif: kalimat utama di awal (Umum -> Khusus)\n2. Induktif: simpulan di akhir (ditandai: jadi, oleh karena itu, dengan demikian)\n3. Campuran: ditegaskan di awal dan diulang di akhir paragraf',
            ],
            [
              'Pola Penalaran\nLogis',
              'Sebab–Akibat, Akibat–Sebab, Analogi & Generalisasi',
              'Perbedaan:\n1. Sebab–Akibat: faktor pemicu menghasilkan dampak (karena, sehingga, akibatnya)\n2. Analogi: membandingkan dua hal berkesamaan fungsi\n3. Generalisasi: menarik simpulan umum dari sejumlah sampel data',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Struktur Teks Argumentasi',
          detail:
            'Tiga Bagian Wajib:\n1. Pendahuluan: pengantar masalah dan tesis (pendapat utama penulis)\n2. Tubuh Argumen: rangkaian alasan logis, statistik, dan kutipan ahli\n3. Kesimpulan: penegasan ulang tesis secara kuat',
        },
        {
          heading: 'Ide Pokok & Pola Paragraf',
          detail:
            'Cara Cepat Menentukan:\n1. Kalimat utama di awal -> Paragraf Deduktif\n2. Kalimat simpulan di akhir ("oleh karena itu/jadi") -> Paragraf Induktif\n3. Ide pendukung berfungsi merinci dan membuktikan kalimat utama',
        },
        {
          heading: 'Membedakan Fakta dan Opini',
          detail:
            'Ciri Pembeda:\n1. Fakta: objektif, menyebut data angka, tempat, waktu, dan sumber sah\n2. Opini: subjektif, memakai kata penilaian ("sebaiknya", "terbaik", "harus")',
        },
        {
          heading: 'Debat Kritis & Penalaran Argumentasi',
          detail:
            'Aturan Debat & Penalaran:\n1. Debat berpusat pada Mosi dengan Tim Afirmasi (pro) dan Oposisi (kontra)\n2. Penalaran memakai pola sebab-akibat, analogi, atau generalisasi bebas cacat logika',
        },
        {
          heading: 'Poster Promosi Pangan & Teks Prosedur',
          detail:
            'Ciri Khas:\n1. Poster: ringkas, visual kontras, kalimat persuasif baku EYD V\n2. Prosedur: Tujuan -> Bahan/Alat -> Langkah memakai kata kerja perintah (imperatif)',
        },
      ],
      companionNotes: [
        'Konteks Sidoarjo: Poster Bab 1 sering mempromosikan pangan olahan daerah seperti bandeng asap, kerupuk udang, dan kue lumpur Sidoarjo.',
        'Kunci cepat soal paragraf: lihat kata "oleh karena itu / jadi" di kalimat akhir—jika ada simpulan di situ, polanya Induktif.',
      ],
      examples: [
        {
          title: 'Menemukan Tesis Argumentasi',
          caseText: 'Paragraf awal memaparkan ketergantungan beras dan perlunya diversifikasi 70 sumber pangan lokal.',
          sasKey: 'Bagian pernyataan posisi penulis di awal teks tersebut adalah Tesis (Pendahuluan).',
        },
        {
          title: 'Menguji Kalimat Fakta',
          caseText: '"Menurut data BPS 2023, produktivitas sagu mencapai 20–40 ton pati basah per hektare."',
          sasKey: 'Mengandung sumber lembaga resmi, tahun, dan angka terukur -> Kalimat Fakta.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 1',
      goldenRuleText: 'Argumentasi = Tesis + Data + Penegasan | Fakta = Angka/Sumber | Deduktif = Awal; Induktif = Akhir | Debat = Mosi + Afirmasi/Oposisi.',
    },
    {
      id: 'bindo-bab-2',
      number: 2,
      title: 'Menyajikan Berita Inovasi yang Menghibur (Teks Berita & Vlog)',
      illustrationId: 'bindo-berita-piramida',
      summary:
        'Berita inovasi disusun mengikuti piramida terbalik (Kepala-Leher-Tubuh-Ekor) dan unsur ADIKSIMBA dengan kaidah EYD V/KBBI VI, lalu diadaptasi ke vlog.',
      readingPassage: {
        title: 'Contoh Teras Berita Inovasi (ADIKSIMBA & Piramida Terbalik)',
        source: 'Adaptasi Bab 2 Cerdas Cergas Berbahasa Kelas XI (Inovasi Pelajar Jawa Timur)',
        excerpt:
          'SIDOARJO — Tim peneliti muda SMAN di Sidoarjo meluncurkan filter air tambak bertenaga surya pada Sabtu (14/10). Alat ini dirancang untuk menjaga mutu air payau petambak pesisir menjelang kemarau. "Komponennya lokal agar mudah dirawat warga," ujar ketua tim.',
      },
      visualTables: [
        {
          title: 'Matriks Struktur Piramida Terbalik, ADIKSIMBA & Vlog Inovasi',
          headers: ['Bagian / Unsur', 'Pengertian, Ciri-ciri & Perbedaan', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Unsur ADIKSIMBA\n(5W + 1H)',
              'Kepanjangan:\n1. Apa (What)\n2. Di mana (Where)\n3. Kapan (When)\n4. Siapa (Who)\n5. Mengapa (Why)\n6. Bagaimana (How)',
              'Fungsi:\nLead menjawab Apa-Siapa-Di mana-Kapan; Tubuh merinci Mengapa-Bagaimana.',
            ],
            [
              'Struktur Piramida Terbalik\n(4 Bagian)',
              'Urutan Dari Terpenting:\n1. Kepala Berita (Lead): intisari fakta paling krusial\n2. Leher Berita: jembatan penghubung lead menuju rincian\n3. Tubuh Berita: penjelasan proses, latar, dan kutipan langsung\n4. Ekor Berita: informasi tambahan yang dapat dipotong tanpa merusak inti',
              'Kunci:\nMemudahkan pembaca menangkap berita seketika pada paragraf pertama.',
            ],
            [
              'Vlog Berita Inovasi',
              'Pengertian:\nAdaptasi teks berita ke video informatif menarik.\nCiri-ciri:\n1. Naskah ringkas berbasis ADIKSIMBA\n2. Artikulasi, intonasi, dan kontak mata jelas\n3. Sisipan visual produk/proses kerja (B-roll)',
              'Aplikasi:\nMenampilkan demo filter air sambil mewawancarai ketua tim peneliti.',
            ],
          ],
        },
        {
          title: 'Tabel Kaidah Bahasa Berita, Kata Baku KBBI VI & EYD V',
          headers: ['Kaidah Kebahasaan', 'Aturan Baku EYD V / KBBI VI', 'Salah vs Benar (Wajib Hafal)'],
          rows: [
            [
              'Kata Depan vs\nAwalan "di-"',
              'Perbedaan:\n1. Kata depan penunjuk tempat/arah: ditulis PISAH\n2. Imbuhan pembentuk verba pasif: ditulis SERANGKAI',
              'Salah: disekolah, di buat\nBenar: di sekolah, dibuat',
            ],
            [
              'Tanda Baca\nKutipan Langsung',
              'Aturan EYD V:\nKoma atau titik diletakkan SEBELUM tanda petik penutup.',
              'Salah: "Inovasi ini berhasil", katanya.\nBenar: "Inovasi ini berhasil," katanya.',
            ],
            [
              'Kalimat Efektif &\nAnti-Pleonasme',
              'Aturan:\nHindari pemborosan kata bermakna ganda serta gunakan verba pewarta (ujar, tutur, jelas).',
              'Salah: para hadirin sekalian\nBenar: hadirin sekalian / para hadirin',
            ],
            [
              'Daftar Kata Baku\nKBBI VI (Wajib Hafal)',
              'Pedoman:\nGunakan ejaan serapan baku kamus resmi serta huruf miring untuk istilah asing.',
              'Tidak Baku -> Baku:\napotik -> apotek | praktek -> praktik\nresiko -> risiko | sistim -> sistem\nanalisa -> analisis | efektifitas -> efektivitas\nkwalitas -> kualitas | nasehat -> nasihat\nijin -> izin | jadual -> jadwal',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Piramida Terbalik + Leher Berita',
          detail:
            'Urutan Menurun:\n1. Kepala (Lead): inti paling penting\n2. Leher: transisi menuju isi\n3. Tubuh: rincian Mengapa/Bagaimana & kutipan\n4. Ekor: info tambahan',
        },
        {
          heading: 'Kelengkapan ADIKSIMBA',
          detail:
            'Pembagian Unsur:\n1. Apa, Siapa, Di mana, Kapan umumnya dimuat pada Kepala Berita (Lead)\n2. Mengapa dan Bagaimana diuraikan lengkap pada Tubuh Berita',
        },
        {
          heading: 'Kata Depan vs Awalan "di-"',
          detail:
            'Perbedaan Penulisan:\n1. "di" + tempat = DIPISAH (di Sidoarjo, di laboratorium)\n2. "di-" + kata kerja pasif = DIGABUNG (diciptakan, diuji)',
        },
        {
          heading: 'Tanda Baca Kutipan & Huruf Miring',
          detail:
            'Aturan EYD V:\n1. Tanda koma/titik berada sebelum tanda petik penutup ("..., " ujarnya)\n2. Koma wajib sebelum "melainkan" dan "sedangkan"\n3. Huruf miring dipakai untuk kata asing dan judul buku',
        },
        {
          heading: 'Standar Kata Baku KBBI VI',
          detail:
            'Daftar Wajib Hafal:\napotek, praktik, risiko, sistem, analisis, efektivitas, kualitas, nasihat, izin, jadwal, hakikat.',
        },
      ],
      companionNotes: [
        'Jebakan EYD V di soal SAS: selalu periksa apakah "di" diikuti nama tempat (pisah) atau kata kerja pasif (gabung).',
        'Dalam vlog berita, jaga keseimbangan antara fakta akurat (ADIKSIMBA) dan gaya tutur komunikatif.',
      ],
      examples: [
        {
          title: 'Menyunting Kalimat Langsung',
          caseText: '"Filter surya ini hemat biaya," tutur peneliti muda itu.',
          sasKey: 'Koma diletakkan tepat sebelum petik penutup sebelum frasa pengiring "tutur peneliti".',
        },
        {
          title: 'Menghindari Pleonasme Berita',
          caseText: 'Mengubah "Para peneliti-peneliti muda itu saling berdiskusi satu sama lain" menjadi kalimat efektif.',
          sasKey: 'Perbaikan baku: "Para peneliti muda itu berdiskusi."',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 2',
      goldenRuleText: 'Piramida: Kepala (ADIKSIMBA) -> Leher -> Tubuh -> Ekor | Kata depan "di" = pisah; Awalan "di-" = gabung | Koma sebelum petik tutup.',
    },
    {
      id: 'bindo-bab-3',
      number: 3,
      title: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek & Resensi',
      illustrationId: 'bindo-cerpen-sejarah',
      summary:
        'Cerpen berlatar sejarah memadukan unsur intrinsik, konteks sosial ekstrinsik, majas, serta nilai moral-patriotisme yang dapat dinilai lewat resensi sastra.',
      readingPassage: {
        title: 'Karya Buku Paket: Cerpen "Tukang Cukur" Karya Budi Darma',
        source: 'Cerdas Cergas Berbahasa & Bersastra Indonesia Kelas XI (Bab 3)',
        excerpt:
          'Cerpen "Tukang Cukur" karya sastrawan Jawa Timur Budi Darma mengisahkan Gito—tukang cukur sederhana di jalan bekas Grote Postweg (Jalan Raya Daendels)—yang menjadi saksi gejolak sejarah Peristiwa Madiun 1948, Agresi Militer Belanda II, KMB, hingga pemberontakan 1949 dengan keteguhan rakyat kecil.',
      },
      visualTables: [
        {
          title: 'Matriks Unsur Intrinsik, Ekstrinsik, Nilai & Resensi Cerpen',
          headers: ['Komponen Analisis', 'Pengertian, Jenis & Perbedaan', 'Contoh / Kunci Ulangan'],
          rows: [
            [
              'Penokohan (Watak)',
              'Perbedaan Teknik:\n1. Analitik: watak tokoh disebut langsung oleh pengarang\n2. Dramatik: watak digambarkan lewat dialog, pikiran, tindakan, atau tanggapan tokoh lain',
              'Dramatik:\nTokoh Gito tetap membagi beras kepada prajurit yang kelaparan.',
            ],
            [
              'Alur (Plot) &\nSudut Pandang (POV)',
              'Jenis Alur:\n1. Maju (kronologis awal ke akhir)\n2. Mundur (kilas balik masa lalu)\n3. Campuran\nJenis Sudut Pandang:\n1. Orang Pertama ("aku" utama / sampingan)\n2. Orang Ketiga ("ia/dia"/nama tokoh — serbatahu vs pengamat)',
              'Kunci:\n"Aku berjalan..." = Orang I.\n"Gito menatap langit..." = Orang III.',
            ],
            [
              'Unsur Ekstrinsik &\n5 Nilai Kehidupan',
              'Unsur Ekstrinsik:\nLatar sejarah zaman, riwayat hidup pengarang, dan kondisi sosial.\n5 Nilai Cerpen:\n1. Moral (baik-buruk sikap)\n2. Sosial (kepedulian sesama)\n3. Budaya (adat istiadat)\n4. Religius (keimanan)\n5. Patriotisme (cinta tanah air)',
              'Nilai Budaya vs Sosial:\nBudaya = tradisi adat; Sosial = tolong-menolong antarmasyarakat.',
            ],
            [
              'Resensi Cerpen',
              'Pengertian:\nUlasan kritis menilai kualitas karya sastra.\nStruktur:\n1. Identitas karya\n2. Sinopsis ringkas\n3. Analisis kelebihan dan kekurangan\n4. Rekomendasi bagi pembaca',
              'Aplikasi:\nMenilai kekayaan kosakata historis dalam cerpen Budi Darma.',
            ],
          ],
        },
        {
          title: 'Tabel Majas Sastra & Kosakata Khas Cerpen Buku Paket',
          headers: ['Majas / Istilah', 'Pengertian & Ciri Penanda', 'Contoh dalam Cerpen Sejarah'],
          rows: [
            [
              'Majas Personifikasi vs\nMetafora vs Simile',
              'Perbedaan:\n1. Personifikasi: benda mati berperilaku seperti manusia\n2. Simile (Asosiasi): perbandingan langsung dengan kata seperti, bagai, bak, laksana\n3. Metafora: perbandingan kiasan implisit tanpa kata penghubung',
              'Personifikasi: Sirene malam menjerit.\nSimile: Semangat menyala laksana obor.\nMetafora: Pemuda tulang punggung bangsa.',
            ],
            [
              'Majas Hiperbola &\nKosakata "Tukang Cukur"',
              'Hiperbola:\nPernyataan berlebih-lebihan untuk menguatkan emosi.\nKosakata Historis:\nreyot, wenter, bungkil, Grote Postweg (Jalan Pos Daendels).',
              'Hiperbola: Suara meriam menggetarkan langit.\nKonteks: Jalan Pos Daendels melintasi Surabaya–Sidoarjo–Pasuruan.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Tujuh Unsur Intrinsik Cerpen',
          detail:
            'Daftar Unsur Dalam:\n1. Tema (gagasan pokok)\n2. Tokoh & Penokohan\n3. Latar (tempat, waktu, suasana)\n4. Alur (plot)\n5. Sudut Pandang (POV)\n6. Gaya Bahasa (Majas)\n7. Amanat',
        },
        {
          heading: 'Analitik vs Dramatik',
          detail:
            'Perbedaan Pelukisan Watak:\n1. Analitik: narator menyebut sifat tokoh secara gamblang ("Gito penyabar")\n2. Dramatik: pembaca menyimpulkan watak dari dialog, tindakan, dan lingkungan tokoh',
        },
        {
          heading: 'Empat Variasi Sudut Pandang',
          detail:
            'Klasifikasi:\n1. Orang I Pelaku Utama ("aku" sebagai tokoh sentral)\n2. Orang I Pelaku Sampingan ("aku" hanya menyaksikan)\n3. Orang III Serbatahu (mengetahui isi hati semua tokoh)\n4. Orang III Pengamat (hanya melaporkan yang tampak)',
        },
        {
          heading: 'Ekstrinsik & Nilai Kehidupan',
          detail:
            'Unsur Luar & Pesan:\n1. Ekstrinsik mencakup sejarah peristiwa (misal Agresi Belanda II) dan latar pengarang\n2. Nilai utama: Moral, Sosial, Budaya, Religius, dan Patriotisme',
        },
        {
          heading: 'Resensi Cerpen Sejarah',
          detail:
            'Struktur Resensi:\n1. Judul dan Identitas Karya\n2. Sinopsis alur singkat\n3. Ulasan keunggulan & kelemahan bahasa/tema\n4. Simpulan dan sasaran pembaca',
        },
      ],
      companionNotes: [
        'Pengarang Jawa Timur: Prof. Budi Darma (guru besar Unesa Surabaya) memotret sejarah nasional lewat mata rakyat kecil di bekas Jalan Daendels.',
        'Cermati soal nilai: Budaya = adat/tradisi; Moral = baik-buruk sikap tokoh; Sosial = kepedulian antarwarga.',
      ],
      examples: [
        {
          title: 'Menentukan Sudut Pandang',
          caseText: '"Gito terdiam melihat iring-iringan tentara melewati gang sempit di dekat rel kereta."',
          sasKey: 'Memakai nama tokoh orang ketiga -> Sudut pandang orang ketiga.',
        },
        {
          title: 'Mengenali Penokohan Dramatik',
          caseText: 'Tokoh utama rela membagi separuh jatah berasnya kepada janda veteran yang kelaparan.',
          sasKey: 'Watak dermawan ditunjukkan lewat tindakan nyata -> Teknik Dramatik.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 3',
      goldenRuleText: 'Analitik = disebut langsung | Dramatik = lewat dialog/aksi | "Aku" = Orang I; Nama/"Ia" = Orang III | Personifikasi = benda mati bernyawa.',
    },
  ],
  quickReviewPoints: [
    'Teks Argumentasi = Pendahuluan (Tesis) + Tubuh Argumen (Data/Fakta) + Penegasan Ulang; Debat = Mosi + Afirmasi/Oposisi.',
    'Deduktif (kalimat utama di awal), Induktif (di akhir), Campuran (awal & akhir); Fakta wajib terukur/objektif.',
    'Struktur Piramida Terbalik berita: Kepala (Lead/ADIKSIMBA) -> Leher -> Tubuh -> Ekor.',
    'Kata depan "di/ke/dari" penunjuk tempat ditulis pisah (di pasar); imbuhan pasif ditulis serangkai (ditulis).',
    'Kata baku KBBI VI wajib hafal: apotek, praktik, risiko, sistem, analisis, efektivitas, kualitas, nasihat, izin, jadwal.',
    'Cerpen: Analitik (langsung) vs Dramatik (aksi/dialog); resensi memuat identitas, sinopsis, ulasan unggul-lemah, rekomendasi.',
  ],
  coreRules: [
    { title: 'Paragraf, Fakta & Debat', formula: 'Deduktif (Awal) | Induktif (Akhir) | Fakta = Terukur | Debat = Mosi + Data' },
    { title: 'Piramida Berita', formula: 'Kepala (ADIKSIMBA) -> Leher -> Tubuh -> Ekor' },
    { title: 'EYD V "di" & Petik', formula: 'Tempat = pisah | Pasif = gabung | Koma sebelum petik tutup' },
    { title: 'Analisis Cerpen', formula: 'Intrinsik (7 unsur) + Ekstrinsik (sejarah/pengarang) + Resensi' },
  ],
  sasTips: [
    'Soal fakta vs opini: cari angka statistik, tahun, lembaga resmi (fakta) atau kata "sebaiknya/seharusnya/menurut" (opini).',
    'Soal kalimat efektif: buang pleonasme seperti "para siswa-siswi" atau "sangat berprestasi sekali".',
    'Soal sudut pandang cerpen: cek kata ganti ("aku" = orang I; nama/"ia" = orang III serbatahu bila tahu isi hati tokoh).',
    'Soal kutipan langsung: pastikan koma/titik selalu di dalam tanda petik sebelum kata pengiring.',
  ],
  officialSources: [
    {
      title: 'Cerdas Cergas Berbahasa dan Bersastra Indonesia untuk SMA/MA/SMK/MAK Kelas XI (Edisi Revisi)',
      publisher: 'Pusat Perbukuan Kemendikdasmen (K. Waskitaningtyas & Heny Marwati)',
      description: 'Buku siswa resmi Edisi Revisi Kurikulum Merdeka (TA 2026–2027) materi teks argumentasi pangan lokal, berita inovasi, dan cerpen sejarah.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Pedoman Resmi EYD V & KBBI VI Daring',
      publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikdasmen',
      description: 'Pedoman resmi penulisan kata baku, tanda baca kutipan, huruf miring, dan kata depan bahasa Indonesia.',
      url: 'https://ejaan.kemendikdasmen.go.id',
    },
    {
      title: 'Ruangguru — Artikel Materi & Bank Prediksi Soal SAS Bahasa Indonesia XI',
      publisher: 'Ruangguru Indonesia',
      description: 'Penjelasan mudah dipahami mengenai teks argumentasi, debat, EYD V, berita, dan cerpen beserta latihan soal.',
      url: 'https://www.ruangguru.com',
    },
    {
      title: 'Gramedia Literasi — Struktur Resensi, Majas & Teks Argumentasi',
      publisher: 'Gramedia Blog Literasi',
      description: 'Referensi tambahan pengayaan struktur resensi cerpen, jenis penalaran paragraf, dan kaidah kebahasaan SMA.',
      url: 'https://www.gramedia.com/literasi/',
    },
  ],
  questions: [
    {
      id: 'ind-q1',
      chapterId: 'bindo-bab-1',
      chapterTitle: 'Mengenalkan & Mempromosikan Produk Pangan Lokal (Teks Argumentasi & Poster)',
      prompt: 'Tujuan utama penulisan teks argumentasi bertema promosi pangan lokal adalah ....',
      options: [
        'Meyakinkan pembaca dengan alasan logis dan fakta terpercaya',
        'Menghibur pembaca melalui kisah fiksi kerajaan kuno',
        'Menceritakan kronologi wisata kuliner secara berurutan',
        'Memerinci langkah pembuatan kue langkah demi langkah',
      ],
      correctIndex: 0,
      explanation: 'Teks argumentasi ditulis untuk meyakinkan atau memengaruhi pembaca agar menerima gagasan penulis berdasarkan alasan, data, dan bukti objektif.',
    },
    {
      id: 'ind-q2',
      chapterId: 'bindo-bab-1',
      chapterTitle: 'Mengenalkan & Mempromosikan Produk Pangan Lokal (Teks Argumentasi & Poster)',
      prompt: 'Bagian awal teks argumentasi yang berisi latar belakang masalah sekaligus pernyataan posisi pendapat penulis disebut ....',
      options: ['Ekor argumen', 'Pendahuluan atau tesis', 'Resolusi konflik', 'Orientasi tokoh'],
      correctIndex: 1,
      explanation: 'Struktur teks argumentasi diawali oleh pendahuluan yang memuat pernyataan tesis (pendapat awal penulis), diikuti tubuh argumen dan kesimpulan.',
    },
    {
      id: 'ind-q3',
      chapterId: 'bindo-bab-1',
      chapterTitle: 'Mengenalkan & Mempromosikan Produk Pangan Lokal (Teks Argumentasi & Poster)',
      prompt: 'Cermati paragraf berikut: "(1) Sagu merupakan komoditas pangan strategis di Indonesia timur. (2) Menurut data Kementerian Pertanian 2023, luas lahan sagu nasional mencapai lebih dari 5 juta hektare. (3) Rasanya akan jauh lebih lezat jika diolah menjadi papeda hangat. (4) Sebaiknya generasi muda mulai bangga mengonsumsi olahan sagu." Kalimat fakta terdapat pada nomor ....',
      options: ['(1) dan (3)', '(3) dan (4)', '(2)', '(4)'],
      correctIndex: 2,
      explanation: 'Kalimat (2) memuat data kuantitatif terukur dari sumber resmi Kementerian Pertanian tahun 2023, sedangkan kalimat (3) dan (4) bersifat opini subjektif.',
    },
    {
      id: 'ind-q4',
      chapterId: 'bindo-bab-1',
      chapterTitle: 'Mengenalkan & Mempromosikan Produk Pangan Lokal (Teks Argumentasi & Poster)',
      prompt: 'Perhatikan tabel karakteristik kalimat berikut ini untuk menentukan analisis yang benar.',
      questionTable: {
        title: 'Identifikasi Kalimat Teks Argumentasi Pangan Lokal',
        headers: ['Nomor', 'Bunyi Kalimat'],
        rows: [
          ['A1', 'Sorgum mampu tumbuh subur di lahan kering dengan curah hujan rendah.'],
          ['A2', 'Kadar serat pangan dalam 100 gram sorgum mencapai sekitar 6,3 gram.'],
          ['A3', 'Pemerintah daerah sepatutnya memberi subsidi penuh bagi petani sorgum.'],
          ['A4', 'Menurut saya, roti tepung singkong paling cocok untuk sarapan pagi.'],
        ],
      },
      options: [
        'A1 dan A3 merupakan kalimat opini subjektif',
        'A2 dan A4 merupakan kalimat fakta terukur',
        'A3 dan A4 merupakan kalimat fakta objektif',
        'A1 dan A2 merupakan kalimat fakta terukur',
      ],
      correctIndex: 3,
      explanation: 'A1 menyatakan sifat agronomis faktual sorgum dan A2 menyatakan data kandungan gizi terukur; sedangkan A3 dan A4 memuat kata "sepatutnya" dan "menurut saya" (opini).',
    },
    {
      id: 'ind-q5',
      chapterId: 'bindo-bab-1',
      chapterTitle: 'Mengenalkan & Mempromosikan Produk Pangan Lokal (Teks Argumentasi & Poster)',
      prompt: 'Sebuah paragraf dibuka dengan rincian kandungan gizi jagung, ketela, dan sukun, lalu ditutup dengan kalimat: "Oleh karena itu, ketahanan pangan nasional dapat diperkuat melalui diversifikasi karbohidrat lokal." Pola pengembangan paragraf tersebut adalah ....',
      options: ['Induktif', 'Deduktif', 'Naratif', 'Deskriptif'],
      correctIndex: 0,
      explanation: 'Paragraf yang memaparkan fakta-fakta khusus terlebih dahulu lalu diakhiri gagasan utama atau simpulan di akhir paragraf berpola induktif.',
    },
    {
      id: 'ind-q6',
      chapterId: 'bindo-bab-1',
      chapterTitle: 'Mengenalkan & Mempromosikan Produk Pangan Lokal (Teks Argumentasi & Poster)',
      prompt: 'Konjungsi yang tepat digunakan untuk menyatakan hubungan sebab-akibat dalam paragraf argumentasi adalah ....',
      options: [
        'Sedangkan, melainkan, namun',
        'Karena, akibatnya, oleh karena itu',
        'Atau, ataupun, maupun',
        'Kemudian, lalu, selanjutnya',
      ],
      correctIndex: 1,
      explanation: 'Konjungsi kausalitas seperti karena, sebab, akibatnya, dan oleh karena itu berfungsi menautkan alasan dengan dampak secara logis dalam argumentasi.',
    },
    {
      id: 'ind-q7',
      chapterId: 'bindo-bab-1',
      chapterTitle: 'Mengenalkan & Mempromosikan Produk Pangan Lokal (Teks Argumentasi & Poster)',
      prompt: 'Kalimat slogan poster promosi pangan lokal berikut yang paling efektif, persuasif, dan sesuai kaidah EYD V adalah ....',
      options: [
        'Makanlah singkong setiap saat jika anda tidak punya uang membeli nasi!',
        'Singkong itu sangat murah meriah sekali dan bikin perut kenyang banget!',
        'Cintai Pangan Lokal: Sumber Gizi Nusantara, Petani Sejahtera!',
        'Semua warga wajib memakan jagung mulai besok pagi jam enam!',
      ],
      correctIndex: 2,
      explanation: 'Slogan poster yang baik bersifat ringkas, santun, persuasif, bebas pleonasme, dan menggunakan ejaan baku yang tepat.',
    },
    {
      id: 'ind-q8',
      chapterId: 'bindo-bab-1',
      chapterTitle: 'Mengenalkan & Mempromosikan Produk Pangan Lokal (Teks Argumentasi & Poster)',
      prompt: 'Penulisan kata serapan yang baku menurut KBBI VI dan EYD V dalam teks bertema pangan adalah ....',
      options: [
        'Kwalitas, tehnik, jadual',
        'Aktifitas, standart, sistim',
        'Analisa, eksporir, katagori',
        'Kualitas, teknik, jadwal',
      ],
      correctIndex: 3,
      explanation: 'Bentuk kata baku yang tepat menurut KBBI adalah kualitas (bukan kwalitas), teknik (bukan tehnik), dan jadwal (bukan jadual).',
    },
    {
      id: 'ind-q9',
      chapterId: 'bindo-bab-1',
      chapterTitle: 'Mengenalkan & Mempromosikan Produk Pangan Lokal (Teks Argumentasi & Poster)',
      prompt: 'Mengapa poster promosi produk UMKM pangan lokal perlu memadukan tipografi kontras dan ilustrasi produk nyata?',
      options: [
        'Agar pesan cepat terbaca dan menarik minat konsumen',
        'Agar biaya pencetakan poster menjadi jauh lebih mahal',
        'Agar kalimat poster boleh ditulis sepanjang lima paragraf',
        'Agar gambar menutupi seluruh informasi harga dan kontak',
      ],
      correctIndex: 0,
      explanation: 'Poster dibaca sambil lalu oleh khalayak sehingga tata letak kontras, tipografi tegas, dan foto/ilustrasi menarik memudahkan pesan terserap cepat.',
    },
    {
      id: 'ind-q10',
      chapterId: 'bindo-bab-1',
      chapterTitle: 'Mengenalkan & Mempromosikan Produk Pangan Lokal (Teks Argumentasi & Poster)',
      prompt: 'Perhatikan kalimat tidak efektif berikut: "Banyak para petani-petani muda yang mana mengembangkan tepung mocaf." Perbaikan kalimat efektifnya adalah ....',
      options: [
        'Banyak petani-petani muda yang mengembangkan tepung mocaf.',
        'Banyak petani muda mengembangkan tepung mocaf.',
        'Para petani muda yang mana mereka mengembangkan tepung mocaf.',
        'Banyak para petani muda sedang mengembangkan tepung mocaf.',
      ],
      correctIndex: 1,
      explanation: 'Kata "banyak" dan "para" serta bentuk ulang "petani-petani" bermakna jamak sehingga cukup satu penanda jamak, dan kata "yang mana" dihilangkan.',
    },
    {
      id: 'ind-q11',
      chapterId: 'bindo-bab-2',
      chapterTitle: 'Menyajikan Berita Inovasi yang Menghibur (Teks Berita & Vlog)',
      prompt: 'Penyusunan teks berita menggunakan struktur piramida terbalik bertujuan agar ....',
      options: [
        'Pembaca harus membaca sampai akhir untuk tahu peristiwanya',
        'Narasumber bebas menyembunyikan tempat terjadinya peristiwa',
        'Informasi terpenting langsung tersaji pada paragraf awal berita',
        'Judul berita boleh dibuat sepanjang dua paragraf penuh',
      ],
      correctIndex: 2,
      explanation: 'Piramida terbalik menempatkan inti berita (ADIKSIMBA) pada bagian atas/teras berita agar pembaca segera memahami pokok berita sejak awal.',
    },
    {
      id: 'ind-q12',
      chapterId: 'bindo-bab-2',
      chapterTitle: 'Menyajikan Berita Inovasi yang Menghibur (Teks Berita & Vlog)',
      prompt: 'Bacalah penggalan teras berita berikut: "Siswa SMA Negeri 2 Yogyakarta menciptakan sensor penyiram tanaman otomatis berbasis energi surya dalam ajang Olimpiade Inovasi Remaja pada Minggu (10/11)." Unsur berita yang belum terungkap adalah ....',
      options: [
        'Siapa dan Apa',
        'Kapan dan Di mana',
        'Apa dan Kapan',
        'Mengapa dan Bagaimana',
      ],
      correctIndex: 3,
      explanation: 'Siapa (Siswa SMAN 2 Yogyakarta), Apa (menciptakan sensor otomatis), Di mana (ajang Olimpiade), dan Kapan (Minggu, 10/11) sudah ada; alasan (Mengapa) dan proses (Bagaimana) belum dijelaskan.',
    },
    {
      id: 'ind-q13',
      chapterId: 'bindo-bab-2',
      chapterTitle: 'Menyajikan Berita Inovasi yang Menghibur (Teks Berita & Vlog)',
      prompt: 'Penulisan kalimat langsung dalam teks berita berikut yang tepat sesuai kaidah EYD V adalah ....',
      options: [
        '"Alat ini mampu menghemat air hingga empat puluh persen," ujar ketua tim.',
        '"Alat ini mampu menghemat air hingga empat puluh persen". ujar ketua tim.',
        '"Alat ini mampu menghemat air hingga empat puluh persen", Ujar ketua tim.',
        'Alat ini mampu menghemat air hingga empat puluh persen, "ujar ketua tim."',
      ],
      correctIndex: 0,
      explanation: 'Sesuai EYD V, tanda koma pemisah antara kutipan langsung dan pengiring diletakkan di dalam tanda petik penutup, dan kata "ujar" diawali huruf kecil.',
    },
    {
      id: 'ind-q14',
      chapterId: 'bindo-bab-2',
      chapterTitle: 'Menyajikan Berita Inovasi yang Menghibur (Teks Berita & Vlog)',
      prompt: 'Perhatikan tabel penggunaan kata "di" berikut untuk menentukan penulisan yang benar seluruhnya.',
      questionTable: {
        title: 'Evaluasi Penulisan "di" sebagai Kata Depan dan Imbuhan',
        headers: ['Baris', 'Kalimat Berita'],
        rows: [
          ['1', 'Inovasi bioetanol itu diuji coba di laboratorium sekolah.'],
          ['2', 'Prototype kendaraan listrik itu di pajang di gedung pameran.'],
          ['3', 'Penghargaan diserahkan disaksikan oleh kepala dinas di aula.'],
          ['4', 'Alat penyaring asap di rancang di desa pengrajin batik.'],
        ],
      },
      options: [
        'Baris 2 benar karena "di pajang" menunjukkan tempat',
        'Baris 1 benar karena "diuji" serangkai dan "di laboratorium" terpisah',
        'Baris 4 benar karena "di rancang" kata kerja pasif',
        'Baris 3 salah karena "disaksikan" seharusnya dipisah',
      ],
      correctIndex: 1,
      explanation: 'Pada baris 1, "diuji" adalah imbuhan verba pasif sehingga ditulis serangkai, sedangkan "di laboratorium" menyatakan tempat sehingga dipisah dengan tepat.',
    },
    {
      id: 'ind-q15',
      chapterId: 'bindo-bab-2',
      chapterTitle: 'Menyajikan Berita Inovasi yang Menghibur (Teks Berita & Vlog)',
      prompt: 'Kelompok kata kerja berikut yang termasuk verba pewarta dalam penulisan berita adalah ....',
      options: [
        'Menulis, menggambar, membaca, menyapu',
        'Berlari, melompat, berenang, mendaki',
        'Mengungkapkan, menuturkan, menjelaskan, menegaskan',
        'Memasak, merebus, menggoreng, mengukus',
      ],
      correctIndex: 2,
      explanation: 'Verba pewarta digunakan wartawan untuk mengutip atau melaporkan pernyataan narasumber, seperti mengungkapkan, menuturkan, menjelaskan, dan menegaskan.',
    },
    {
      id: 'ind-q16',
      chapterId: 'bindo-bab-2',
      chapterTitle: 'Menyajikan Berita Inovasi yang Menghibur (Teks Berita & Vlog)',
      prompt: 'Dalam mengadaptasi teks berita inovasi menjadi tayangan vlog informatif yang menarik, langkah pertama sebelum proses perekaman video dilakukan adalah ....',
      options: [
        'Mengunggah video mentah tanpa pengecekan fakta',
        'Menambahkan musik keras di atas suara narator',
        'Mengubah seluruh data riset menjadi tebakan pribadi',
        'Menyusun kerangka naskah dan menentukan sudut kamera',
      ],
      correctIndex: 3,
      explanation: 'Produksi vlog berita yang terstruktur dimulai dengan riset fakta, penyusunan naskah ringkas (storyboard/script), dan perencanaan visual/pengambilan gambar.',
    },
    {
      id: 'ind-q17',
      chapterId: 'bindo-bab-2',
      chapterTitle: 'Menyajikan Berita Inovasi yang Menghibur (Teks Berita & Vlog)',
      prompt: 'Informasi tambahan tentang riwayat penyelenggaraan lomba pada tahun-tahun sebelumnya yang tidak mengganggu pemahaman inti berita jika dihapus diletakkan pada bagian ....',
      options: ['Ekor berita', 'Judul berita', 'Teras berita', 'Subjudul utama'],
      correctIndex: 0,
      explanation: 'Dalam piramida terbalik, ekor berita memuat informasi pelengkap berprioritas paling rendah yang bisa dipangkas redaktur tanpa menghilangkan inti berita.',
    },
    {
      id: 'ind-q18',
      chapterId: 'bindo-bab-2',
      chapterTitle: 'Menyajikan Berita Inovasi yang Menghibur (Teks Berita & Vlog)',
      prompt: 'Manakah kalimat berita berikut yang menggunakan ragam bahasa baku dan tepat ejaan EYD V?',
      options: [
        'Tim itu ngerasa optimis bisa menjuarai kompetisi tingkat nasional.',
        'Tim peneliti muda merasa optimistis meraih gelar juara nasional.',
        'Tim riset pelajar itu bikin alat pengolah sampah plastik modern.',
        'Semua peserta-peserta lomba sudah kumpul di aula sejak pagi.',
      ],
      correctIndex: 1,
      explanation: 'Kata baku dalam KBBI adalah "optimistis" (bukan optimis), "meraih" (bukan bikin), serta tidak menggunakan ungkapan nonbaku "ngerasa" atau jamak ganda.',
    },
    {
      id: 'ind-q19',
      chapterId: 'bindo-bab-2',
      chapterTitle: 'Menyajikan Berita Inovasi yang Menghibur (Teks Berita & Vlog)',
      prompt: 'Penggunaan huruf miring dalam teks berita cetak atau daring yang tepat menurut EYD V adalah untuk menuliskan ....',
      options: [
        'Seluruh nama kota di wilayah Indonesia',
        'Semua angka tahun terbitan buku pelajaran',
        'Istilah bahasa asing yang belum diserap baku',
        'Nama narasumber yang menjabat kepala sekolah',
      ],
      correctIndex: 2,
      explanation: 'EYD V menetapkan huruf miring digunakan untuk menuliskan kata atau ungkapan dalam bahasa daerah atau bahasa asing yang belum menjadi kata serapan baku.',
    },
    {
      id: 'ind-q20',
      chapterId: 'bindo-bab-2',
      chapterTitle: 'Menyajikan Berita Inovasi yang Menghibur (Teks Berita & Vlog)',
      prompt: 'Mengapa seorang presenter vlog berita inovasi harus menjaga intonasi, artikulasi jelas, dan kontak mata ke arah lensa kamera?',
      options: [
        'Supaya durasi video menjadi lebih dari tiga jam',
        'Supaya penonton melupakan fakta utama dalam berita',
        'Supaya naskah berita tidak perlu disunting kembali',
        'Supaya informasi mudah dipahami dan audiens terhubung',
      ],
      correctIndex: 3,
      explanation: 'Artikulasi yang jelas, intonasi bervariasi, dan kontak mata membangun keterlibatan audiens serta memastikan pesan berita tersampaikan tanpa salah dengar.',
    },
    {
      id: 'ind-q21',
      chapterId: 'bindo-bab-3',
      chapterTitle: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek',
      prompt: 'Perhatikan kutipan cerpen: "Angin kemarau berembus menyapu debu jalanan Bandung Selatan, sementara sirene pabrik tua berteriak memperingatkan warga untuk segera mengungsi." Majas yang dominan dalam kutipan tersebut adalah ....',
      options: ['Personifikasi', 'Metafora', 'Ironi', 'Litotes'],
      correctIndex: 0,
      explanation: 'Frasa "angin ... menyapu" dan "sirene ... berteriak memperingatkan" memberi sifat-sifat manusia kepada benda mati sehingga disebut majas personifikasi.',
    },
    {
      id: 'ind-q22',
      chapterId: 'bindo-bab-3',
      chapterTitle: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek',
      prompt: 'Pengarang menggambarkan watak tokoh utama yang dermawan dengan menceritakan bahwa ia membagikan bekal nasinya kepada anak yatim di barak pengungsian tanpa menyebut kata "dermawan". Teknik penokohan ini disebut ....',
      options: ['Teknik analitik', 'Teknik dramatik', 'Teknik repetisi', 'Teknik asosiatif'],
      correctIndex: 1,
      explanation: 'Teknik dramatik menggambarkan watak tokoh secara tidak langsung melalui perilaku, dialog, atau reaksi tokoh lain dalam cerita.',
    },
    {
      id: 'ind-q23',
      chapterId: 'bindo-bab-3',
      chapterTitle: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek',
      prompt: 'Cermati tabel kutipan cerpen bertema sejarah berikut ini.',
      questionTable: {
        title: 'Identifikasi Unsur Intrinsik & Nilai Cerpen Sejarah',
        headers: ['Kutipan', 'Fokus Penggambaran'],
        rows: [
          ['C1', 'Aku melangkah pelan melewati pos penjagaan sambil menyembunyikan teks proklamasi.'],
          ['C2', 'Warga kampung bahu-membahu mendirikan dapur umum bagi para pejuang yang baru tiba.'],
          ['C3', 'Dentang lonceng gereja dan azan subuh mengiringi tekad para pemuda menjaga kota.'],
          ['C4', 'Raden Mas Kartono menatap matahari terbit di atas Benteng Vredeburg dengan tatapan tajam.'],
        ],
      },
      options: [
        'C1 menggunakan sudut pandang orang ketiga serba tahu',
        'C4 menggunakan sudut pandang orang pertama pelaku utama',
        'C2 menonjolkan nilai sosial berupa gotong royong warga',
        'C3 tidak mengandung latar waktu dan nilai religius',
      ],
      correctIndex: 2,
      explanation: 'Kutipan C2 memperlihatkan sikap solidaritas dan gotong royong warga membantu pejuang (nilai sosial). C1 memakai "aku" (orang I), C4 memakai nama tokoh (orang III).',
    },
    {
      id: 'ind-q24',
      chapterId: 'bindo-bab-3',
      chapterTitle: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek',
      prompt: 'Kondisi sosial politik masa penjajahan serta latar belakang pengalaman hidup pengarang yang memengaruhi lahirnya cerpen bertema sejarah termasuk dalam ....',
      options: [
        'Alur mundur cerita',
        'Konflik batin tokoh',
        'Klimaks penceritaan',
        'Unsur ekstrinsik cerpen',
      ],
      correctIndex: 3,
      explanation: 'Segala aspek di luar teks sastra yang turut memengaruhi penciptaan karya (latar belakang pengarang, situasi sejarah, nilai masyarakat) adalah unsur ekstrinsik.',
    },
    {
      id: 'ind-q25',
      chapterId: 'bindo-bab-3',
      chapterTitle: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek',
      prompt: 'Tahap dalam struktur alur cerpen ketika pertentangan antar-tokoh atau krisis batin mencapai titik paling menegangkan sebelum mulai menurun disebut ....',
      options: ['Klimaks', 'Abstrak', 'Orientasi', 'Koda'],
      correctIndex: 0,
      explanation: 'Alur bergerak dari pengenalan (orientasi), pemunculan konflik, peningkatan konflik, menuju puncak ketegangan yang disebut klimaks.',
    },
    {
      id: 'ind-q26',
      chapterId: 'bindo-bab-3',
      chapterTitle: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek',
      prompt: 'Amanat yang paling tepat dipetik oleh pelajar masa kini dari cerpen sejarah yang mengisahkan pengorbanan pemuda tahun 1945 adalah ....',
      options: [
        'Menghindari kerja sama dengan pelajar dari daerah lain',
        'Mengisi kemerdekaan dengan belajar tekun dan menjaga persatuan',
        'Melupakan catatan sejarah karena zaman sudah serba digital',
        'Mengutamakan kepentingan pribadi di atas kepentingan bangsa',
      ],
      correctIndex: 1,
      explanation: 'Cerpen sejarah mewariskan semangat pengorbanan dan cinta tanah air agar generasi penerus mengisi kemerdekaan dengan prestasi dan persatuan.',
    },
    {
      id: 'ind-q27',
      chapterId: 'bindo-bab-3',
      chapterTitle: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek',
      prompt: 'Kutipan cerpen yang paling kuat menampilkan latar suasana mencekam sekaligus latar waktu malam hari adalah ....',
      options: [
        'Pagi itu pasar desa dipenuhi pedagang buah dan anak-anak tertawa ceria',
        'Siang terik tidak menyurutkan langkah mereka memanen padi di sawah hijau',
        'Langkah sepatu serdadu menggema di gang gelap saat lampu listrik dipadamkan',
        'Senja berwarna jingga mengiringi perahu nelayan pulang membawa ikan segar',
      ],
      correctIndex: 2,
      explanation: 'Frasa "gang gelap saat lampu listrik dipadamkan" dan "langkah sepatu serdadu menggema" membangun latar waktu malam dan suasana mencekam.',
    },
    {
      id: 'ind-q28',
      chapterId: 'bindo-bab-3',
      chapterTitle: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek',
      prompt: 'Perbedaan cerpen sejarah dengan teks biografi atau buku sejarah murni terutama terletak pada ....',
      options: [
        'Cerpen tidak diperbolehkan menyebut nama kota di Indonesia',
        'Buku sejarah selalu ditulis memakai gaya bahasa puisi lama',
        'Biografi tidak perlu mencantumkan tahun kelahiran tokoh',
        'Cerpen memadukan fakta sejarah dengan imajinasi tokoh fiktif',
      ],
      correctIndex: 3,
      explanation: 'Cerpen sejarah merupakan karya sastra fiksi yang berlatar peristiwa sejarah nyata, berbeda dari teks sejarah murni yang menuntut fakta penuh tanpa fiksi.',
    },
    {
      id: 'ind-q29',
      chapterId: 'bindo-bab-3',
      chapterTitle: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek',
      prompt: 'Perhatikan kalimat dialog: "Jangan pernah gentar mempertahankan jembatan ini sebelum bala bantuan tiba!" kata Komandan Darma. Watak Komandan Darma yang tampak dari dialog tersebut adalah ....',
      options: [
        'Berani dan pantang menyerah',
        'Ragu-ragu dan mudah putus asa',
        'Egois dan acuh terhadap rekan',
        'Ceroboh dan senang berbohong',
      ],
      correctIndex: 0,
      explanation: 'Seruan untuk tidak gentar menjaga posisi demi tugas menggambarkan watak berani, tegas, dan pantang menyerah.',
    },
    {
      id: 'ind-q30',
      chapterId: 'bindo-bab-3',
      chapterTitle: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek',
      prompt: 'Pesan moral yang tersirat mengenai kejujuran, kesetiaan kawan, serta penghormatan kepada orang tua dalam sebuah cerpen sejarah digolongkan sebagai nilai ....',
      options: ['Nilai ekonomi', 'Nilai moral', 'Nilai komersial', 'Nilai geografis'],
      correctIndex: 1,
      explanation: 'Nilai moral berkaitan dengan baik-buruknya akhlak atau budi pekerti tokoh, seperti kejujuran, keberanian, dan kesetiaan.',
    },
  ],
};
