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
  bookRef: 'Henny Marwati & K. Waskitaningtyas — Cerdas Cergas Berbahasa dan Bersastra Indonesia Kelas XI (Kemendikbudristek)',
  description:
    'Menguasai teks argumentasi dan poster promosi pangan lokal Indonesia, menyajikan teks berita inovasi beserta unsur ADIKSIMBA dan vlog, serta menggali nilai sejarah bangsa melalui cerita pendek.',
  chapters: [
    {
      id: 'bindo-bab-1',
      number: 1,
      title: 'Mengenalkan & Mempromosikan Produk Pangan Lokal (Teks Argumentasi & Poster)',
      illustrationId: 'bindo-argumentasi-pangan',
      summary:
        'Pengenalan diversifikasi pangan lokal Nusantara (sagu, singkong, sorgum, jagung, sukun) melalui paragraf argumentasi berbasis fakta-data yang kuat serta poster promosi persuasif sesuai kaidah EYD V.',
      readingPassage: {
        title: 'Bacaan Buku Paket: "Ketahanan Pangan Lokal Melalui Sagu dan Sorgum"',
        source: 'Cerdas Cergas Berbahasa & Bersastra Indonesia Kelas XI Kemendikbudristek (Bab 1)',
        excerpt:
          'Indonesia memiliki keanekaragaman sumber karbohidrat nonberas seperti sagu di Indonesia Timur, sorgum di lahan kering Nusa Tenggara, serta singkong dan jagung di Jawa. Berdasarkan kajian ketahanan pangan nasional, ketergantungan tunggal pada impor gandum dan beras perlu diimbangi diversifikasi pangan lokal bernilai gizi tinggi agar petani daerah ikut sejahtera.',
      },
      numberedPoints: [
        {
          heading: 'Hakikat dan Tujuan Teks Argumentasi',
          detail:
            'Teks argumentasi bertujuan meyakinkan pembaca terhadap suatu gagasan atau pendapat penulis dengan menyertakan alasan logis, bukti empiris, statistik, dan pendapat ahli yang dapat diverifikasi.',
        },
        {
          heading: 'Struktur Teks Argumentasi',
          detail:
            'Terdiri atas tiga bagian utama: (1) Pendahuluan (latar belakang dan pernyataan tesis/pendapat awal), (2) Tubuh Argumen (rangkaian alasan, fakta, data, serta contoh pendukung), dan (3) Kesimpulan (penegasan ulang posisi penulis).',
        },
        {
          heading: 'Membedakan Kalimat Fakta dan Kalimat Opini',
          detail:
            'Fakta bersifat objektif, telah terjadi/terukur secara pasti, dan disertai data kuantitatif atau waktu-tempat nyata. Opini bersifat subjektif, berupa gagasan, harapan, atau penilaian (sering memakai kata sebaiknya, menurut, paling, sangat).',
        },
        {
          heading: 'Pola Pengembangan Paragraf: Deduktif, Induktif, dan Campuran',
          detail:
            'Paragraf deduktif meletakkan ide pokok (kalimat utama) di awal paragraf lalu diikuti kalimat penjelas; paragraf induktif memaparkan rincian fakta dulu lalu diakhiri simpulan di akhir; paragraf campuran menegaskan ide pokok di awal dan di akhir.',
        },
        {
          heading: 'Konjungsi Kausalitas & Syarat Poster Efektif',
          detail:
            'Argumentasi kerap memakai konjungsi sebab-akibat (sebab, karena, oleh karena itu, akibatnya). Poster promosi pangan lokal wajib memadukan kalimat persuasif singkat, visual kontras, serta penulisan ejaan baku sesuai EYD V.',
        },
        {
          heading: 'Pola Penalaran Argumentasi & Teks Prosedur',
          detail:
            'Pengembangan argumen menggunakan pola sebab-akibat, akibat-sebab, analogi (perbandingan dua hal sejenis), atau generalisasi (menarik simpulan umum dari sampel). Selain itu, promosi pangan lokal sering dilengkapi Teks Prosedur (tujuan, alat/bahan, langkah berkalimat imperatif/perintah, penegasan ulang) memakai konjungsi temporal.',
        },
      ],
      companionNotes: [
        'Bekal Modul Pendamping Sidoarjo: Dalam proyek poster Bab 1, siswa SMA di Sidoarjo sering mengangkat produk pangan lokal unggulan daerah seperti olahan bandeng asap, kerupuk udang, kue lumpur Sidoarjo, dan jajanan berbahan singkong/kelapa.',
        'Bedakan Pola Paragraf secara teliti: Deduktif = ide pokok di kalimat pertama; Induktif = ide pokok berupa simpulan di kalimat terakhir ("oleh karena itu", "jadi").',
      ],
      visualTables: [
        {
          title: 'Perbandingan Kalimat Fakta vs Opini & Pola Paragraf Teks Argumentasi',
          headers: ['Aspek Analisis', 'Ciri Kebahasaan', 'Contoh dalam Tema Pangan Lokal'],
          rows: [
            ['Kalimat Fakta', 'Angka terukur, sumber resmi, objektif', 'Berdasarkan data BPS 2023, sagu menghasilkan 20–40 ton pati basah per hektare.'],
            ['Kalimat Opini', 'Penilaian subjektif, saran, kata modalitas', 'Sagu sebaiknya dijadikan menu utama sarapan keluarga di wilayah perkotaan.'],
            ['Paragraf Deduktif', 'Kalimat utama di awal paragraf', 'Sorgum unggul di lahan kering. (Diikuti bukti ketahanan dan gizinya).'],
            ['Paragraf Induktif', 'Kalimat utama (simpulan) di akhir', '(Paparan data gizi singkong dan jagung). Jadi, pangan lokal mampu menopang ketahanan pangan.'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menyusun Tesis tentang Diversifikasi Pangan',
          caseText:
            'Indonesia memiliki lebih dari 70 sumber karbohidrat lokal, namun konsumsi masih bertumpu pada beras.',
          sasKey:
            'Dalam teks argumentasi, bagian yang memuat gagasan utama posisi penulis di awal teks disebut tesis (pendahuluan).',
        },
        {
          title: 'Kalimat Poster Persuasif Baku',
          caseText:
            'Poster bertuliskan: "Ayo konsumsi pangan lokal: kenyang sehat, petani sejahtera!"',
          sasKey:
            'Poster efektif menggabungkan ajakan ringkas, manfaat nyata, dan gambar produk lokal yang jelas.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Argumentasi = Tesis + Data/Fakta + Penegasan. Deduktif = Umum -> Khusus (utama di awal); Induktif = Khusus -> Umum (utama di akhir).',
    },
    {
      id: 'bindo-bab-2',
      number: 2,
      title: 'Menyajikan Berita Inovasi yang Menghibur (Teks Berita & Vlog)',
      illustrationId: 'bindo-berita-piramida',
      summary:
        'Penulisan dan penyajian berita tentang inovasi anak bangsa mengikuti struktur piramida terbalik dan unsur 5W+1H (ADIKSIMBA), serta diadaptasi menjadi tayangan vlog informatif.',
      readingPassage: {
        title: 'Contoh Teras Berita Inovasi (Piramida Terbalik & ADIKSIMBA)',
        source: 'Adaptasi Bab 2 Cerdas Cergas Berbahasa Kelas XI (Konteks Inovasi Pelajar Jawa Timur)',
        excerpt:
          'SIDOARJO — Tim peneliti muda SMAN di Kabupaten Sidoarjo mengembangkan sistem pemilah sampah plastik dan filter air tambak bertenaga surya pada Sabtu (14/10). Inovasi tersebut diluncurkan untuk membantu petambak pesisir menjaga kualitas air payau sebelum musim kemarau tiba. "Alat ini kami rancang dari komponen lokal agar mudah dirawat oleh warga," ujar ketua tim.',
      },
      numberedPoints: [
        {
          heading: 'Unsur Berita ADIKSIMBA (5W + 1H)',
          detail:
            'Setiap berita akurat wajib menjawab Apa (What), Di mana (Where), Kapan (When), Siapa (Who), Mengapa (Why), dan Bagaimana (How).',
        },
        {
          heading: 'Struktur Piramida Terbalik Teks Berita',
          detail:
            'Berita disusun mulai dari bagian paling penting ke kurang penting: (1) Kepala Berita / Teras Berita (Lead) memuat inti ADIKSIMBA, (2) Tubuh Berita (Body) merinci kronologi/kutipan narasumber, dan (3) Ekor Berita (Tail) berisi informasi tambahan.',
        },
        {
          heading: 'Kaidah Kebahasaan Teks Berita (EYD V)',
          detail:
            'Menggunakan bahasa baku dan lugas, kalimat langsung (ditandai tanda petik ganda untuk kutipan narasumber) dan kalimat tidak langsung, verba pewarta (mengatakan, memaparkan, menjelaskan), serta keterangan waktu dan tempat.',
        },
        {
          heading: 'Menyunting Kalimat Efektif & Ejaan Baku',
          detail:
            'Berita wajib bebas pleonasme (misal "para hadirin sekalian"), memperhatikan penulisan kata depan ("di-" terpisah untuk tempat, misal di sekolah) vs imbuhan ("di-" serangkai, misal dibuat), serta huruf miring untuk istilah asing.',
        },
        {
          heading: 'Adaptasi Berita Menjadi Vlog Inovasi',
          detail:
            'Vlog (video blog) berita memerlukan naskah singkat, artikulasi jelas, kontak mata dengan kamera, dan penyisipan cuplikan B-roll yang relevan tanpa menghilangkan akurasi fakta.',
        },
        {
          heading: 'Kata Baku KBBI VI & Kaidah Tanda Baca EYD V Sering Diujikan',
          detail:
            'Kata baku resmi sesuai KBBI VI: apotek (bukan apotik), praktik (bukan praktek), risiko (bukan resiko), sistem (bukan sistim), analisis (bukan analisa), efektivitas (bukan efektifitas), kualitas, nasihat, izin, dan jadwal. Kaidah EYD V: huruf miring dipakai untuk judul buku/koran dan istilah asing yang belum diserap, sedangkan tanda koma wajib sebelum kata hubung pertentangan ("melainkan", "sedangkan").',
        },
      ],
      companionNotes: [
        'Kaidah EYD V Wajib Hafal untuk SAS: Kata depan "di/ke/dari" penunjuk tempat ditulis terpisah ("di Sidoarjo", "ke sekolah"), sedangkan imbuhan pasif ditulis serangkai ("dibuat", "diresmikan").',
        'Cermati tanda baca kalimat langsung: tanda koma atau titik diletakkan SEBELUM tanda petik penutup ("...", kata narasumber.).',
      ],
      visualTables: [
        {
          title: 'Anatomi Piramida Terbalik & Kaidah Bahasa Teks Berita',
          headers: ['Bagian / Unsur', 'Fungsi Utama', 'Contoh Penerapan'],
          rows: [
            ['Kepala Berita (Lead)', 'Menyajikan inti terpenting (Apa, Siapa, Di mana, Kapan)', 'Tim siswa SMAN 4 meraih emas inovasi bioplastik singkong di Bandung, Sabtu (12/10).'],
            ['Tubuh Berita (Body)', 'Menjelaskan Mengapa & Bagaimana + kutipan langsung', '"Kami menguji ketahanan bioplastik selama tiga bulan," ujar ketua tim.'],
            ['Ekor Berita (Tail)', 'Info pelengkap yang bila dipotong tidak merusak inti', 'Lomba tahunan ini diikuti oleh 120 sekolah dari 18 provinsi.'],
            ['Verba Pewarta', 'Menandai penyampaian pernyataan narasumber', 'menuturkan, mengungkapkan, melaporkan, menegaskan'],
          ],
        },
      ],
      examples: [
        {
          title: 'Penulisan Kutipan Langsung yang Benar (EYD V)',
          caseText:
            '"Inovasi filter air tenaga surya ini dirancang untuk desa terpencil," kata peneliti muda tersebut.',
          sasKey:
            'Tanda koma diletakkan sebelum tanda petik penutup pada kalimat langsung yang diikuti pengiring.',
        },
        {
          title: 'Membedakan Kata Depan dan Awalan',
          caseText:
            'Alat pengering padi itu dirancang di bengkel sekolah dan diuji coba di lapangan.',
          sasKey:
            'Imbuhan pasif "dirancang" dan "diuji" ditulis serangkai; kata depan tempat "di bengkel" dan "di lapangan" ditulis terpisah.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Piramida Terbalik: Kepala Berita (Lead) paling padat info ADIKSIMBA -> Tubuh Berita (kronologi/kutipan) -> Ekor (pelengkap).',
    },
    {
      id: 'bindo-bab-3',
      number: 3,
      title: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek',
      illustrationId: 'bindo-cerpen-sejarah',
      summary:
        'Cerpen bertema sejarah menggabungkan daya imajinasi sastra dengan latar peristiwa perjuangan bangsa untuk mewariskan nilai moral, sosial, budaya, dan kepahlawanan kepada generasi muda.',
      readingPassage: {
        title: 'Teks Karya Sastra Buku Paket: Cerpen "Tukang Cukur" Karya Budi Darma',
        source: 'Cerdas Cergas Berbahasa & Bersastra Indonesia Kelas XI Kemendikbudristek (Bab 3)',
        excerpt:
          'Cerpen "Tukang Cukur" karya sastrawan Jawa Timur Budi Darma menghadirkan tokoh Gito—seorang tukang cukur sederhana di sudut jalan reyot bekas jalur Jalan Raya Daendels—yang menyaksikan gejolak sejarah Indonesia mulai dari Peristiwa Madiun 1948, Agresi Militer Belanda II atas Yogyakarta, Konferensi Meja Bundar (KMB), hingga gejolak DI/TII 1949 dengan ketabahan rakyat kecil.',
      },
      numberedPoints: [
        {
          heading: 'Unsur Intrinsik Cerpen',
          detail:
            'Meliputi tema (gagasan pokok), tokoh dan penokohan (watak), latar (tempat, waktu, suasana), alur/plot (pengenalan, konflik, klimaks, peleraian, penyelesaian), sudut pandang (orang pertama "aku" atau orang ketiga serba tahu), gaya bahasa/majas, dan amanat.',
        },
        {
          heading: 'Unsur Ekstrinsik Cerpen Bertema Sejarah',
          detail:
            'Berkaitan dengan latar belakang kehidupan pengarang, kondisi sosial-politik sejarah bangsa pada zaman cerita tersebut (seperti masa pendudukan Jepang atau Revolusi Kemerdekaan 1945), serta nilai budaya dan religi masyarakat.',
        },
        {
          heading: 'Nilai-Nilai Kehidupan dalam Cerpen Sejarah',
          detail:
            'Nilai moral (kejujuran, keberanian, pengorbanan), nilai sosial (gotong royong, solidaritas), nilai budaya (adat istiadat, bahasa daerah), nilai religius (ketakwaan, tawakal), serta nilai kepahlawanan/patriotisme.',
        },
        {
          heading: 'Teknik Penokohan Analitik vs Dramatik',
          detail:
            'Teknik analitik menggambarkan watak tokoh secara langsung oleh pengarang; teknik dramatik memperlihatkan watak tokoh secara tidak langsung melalui dialog, tindakan, pikiran, atau komentar tokoh lain.',
        },
        {
          heading: 'Majas dalam Karya Sastra Cerpen',
          detail:
            'Penggunaan majas personifikasi (benda mati seolah bernyawa), metafora (perbandingan langsung), hiperbola (melebih-lebihkan), dan simile (perbandingan memakai kata bagai/seperti) memperkuat suasana sejarah.',
        },
        {
          heading: 'Jenis Alur (Plot) & Ragam Sudut Pandang (Point of View)',
          detail:
            'Alur terbagi menjadi alur maju (progresif/kronologis), alur mundur (regresif/kilas balik), dan alur campuran. Sudut pandang meliputi orang pertama pelaku utama ("aku" sebagai tokoh sentral), orang pertama pelaku sampingan ("aku" hanya menyaksikan tokoh utama), orang ketiga serbatahu (mengetahui isi hati semua tokoh), dan orang ketiga pengamat.',
        },
      ],
      companionNotes: [
        'Kosakata Khas Cerpen Buku Paket ("Tukang Cukur"): "reyot" (rusak/hampir roboh), "wenter" (pewarna kain), "bungkil" (ampas kacang/kelapa sisa minyak), dan "Grote Postweg" (Jalan Raya Pos Daendels Anyer–Panarukan yang juga melintasi koridor Surabaya–Sidoarjo–Pasuruan).',
        'Perhatikan tokoh Budi Darma merupakan guru besar dan sastrawan terkemuka Jawa Timur; karya-karyanya memadukan kesederhanaan rakyat kecil dengan refleksi sejarah bangsa.',
      ],
      visualTables: [
        {
          title: 'Pemetaan Unsur Intrinsik, Majas, dan Nilai Cerpen Sejarah',
          headers: ['Komponen Analisis', 'Jenis / Indikator', 'Contoh Kutipan Cerpen Sejarah'],
          rows: [
            ['Sudut Pandang Orang I', 'Menggunakan pronomina "aku/kami"', 'Aku menggenggam selebaran proklamasi itu di balik jaket usangku.'],
            ['Sudut Pandang Orang III', 'Menyebut nama tokoh atau "ia/dia"', 'Soedjatmoko menatap rel kereta stasiun Gambir dengan dada berdebar.'],
            ['Teknik Dramatik', 'Watak terlihat dari tindakan/dialog', 'Ia menyerahkan jatah rotinya kepada prajurit muda yang terluka.'],
            ['Majas Personifikasi', 'Benda mati bertindak seperti manusia', 'Sirene malam menjerit memecah kesunyian kota Surabaya.'],
          ],
        },
      ],
      examples: [
        {
          title: 'Mengidentifikasi Nilai Patriotisme',
          caseText:
            'Dalam kutipan cerpen, tokoh muda tetap mengantarkan pesan sandi melintasi sungai meski hujan peluru mengancam.',
          sasKey:
            'Menunjukkan nilai moral keberanian dan pengorbanan demi kemerdekaan bangsa.',
        },
        {
          title: 'Menentukan Latar Suasana & Waktu',
          caseText:
            '"Lampu minyak berkedip redup ketika radio tua menyiarkan berita menyerahnya tentara sekutu pada Agustus 1945."',
          sasKey:
            'Latar waktu merujuk Agustus 1945 dengan latar suasana tegang dan penuh harap.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Intrinsik = Unsur dalam teks (Tema, Tokoh, Alur, Latar, Sudut Pandang, Majas, Amanat). Ekstrinsik = Konteks pengarang & sejarah.',
    },
  ],
  quickReviewPoints: [
    'Teks argumentasi terdiri atas pendahuluan (tesis), tubuh argumen (fakta/data), dan kesimpulan.',
    'Kalimat fakta dapat dibuktikan kebenarannya dengan data terukur, sedangkan opini memuat penilaian subjektif.',
    'Struktur teks berita mengikuti piramida terbalik: Kepala Berita (Lead), Tubuh Berita (Body), dan Ekor Berita (Tail).',
    'Penulisan kata depan "di" sebagai penunjuk tempat harus dipisah (di pasar), sedangkan imbuhan pasif serangkai (dibuat).',
    'Teknik penokohan dramatik menggambarkan watak tokoh lewat dialog, perbuatan, atau lingkungan, bukan uraian langsung.',
    'Unsur ekstrinsik cerpen sejarah meliputi kondisi sosial politik zaman cerita dan latar belakang pengarang.',
  ],
  coreRules: [
    { title: 'Pola Paragraf', formula: 'Deduktif (awal) | Induktif (akhir) | Campuran (awal & akhir)' },
    { title: 'Unsur Berita ADIKSIMBA', formula: 'Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana (5W+1H)' },
    { title: 'EYD V Kata "di"', formula: 'Tempat = dipisah (di desa) | Verba pasif = serangkai (ditulis)' },
    { title: 'Analisis Cerpen', formula: 'Intrinsik (dalam karya) + Ekstrinsik (konteks luar karya)' },
  ],
  sasTips: [
    'Untuk soal menentukan kalimat fakta, cari angka resmi, tahun, nama lembaga, atau peristiwa yang telah terjadi.',
    'Pada soal kalimat efektif berita, buang kata mubazir (pleonasme) seperti "sangat sekali" atau "para siswa-siswi".',
    'Untuk soal sudut pandang cerpen, periksa kata ganti pelaku: "aku" = orang pertama; nama orang/"ia" = orang ketiga.',
    'Pastikan memahami tanda baca kutipan langsung: tanda koma/titik berada di dalam tanda petik penutup.',
  ],
  officialSources: [
    {
      title: 'Cerdas Cergas Berbahasa dan Bersastra Indonesia untuk SMA/SMK Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Henny Marwati & K. Waskitaningtyas)',
      description: 'Buku siswa resmi Kurikulum Merdeka materi teks argumentasi pangan lokal, berita inovasi, dan cerpen sejarah.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Pedoman Resmi EYD V (Ejaan Yang Disempurnakan Edisi Kelima)',
      publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikdasmen',
      description: 'Pedoman resmi penulisan huruf kapital, huruf miring, tanda baca, dan kata depan bahasa Indonesia.',
      url: 'https://ejaan.kemendikdasmen.go.id',
    },
    {
      title: 'KBBI VI Daring (Kamus Besar Bahasa Indonesia Resmi)',
      publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikdasmen',
      description: 'Rujukan resmi pengecekan kata baku dan makna kosakata bahasa Indonesia standar SAS.',
      url: 'https://kbbi.kemendikdasmen.go.id',
    },
    {
      title: 'Ruangguru — Artikel Materi & Bank Prediksi Soal SAS Bahasa Indonesia XI',
      publisher: 'Ruangguru Indonesia',
      description: 'Penjelasan mudah dipahami mengenai teks argumentasi, EYD V, berita, dan cerpen beserta latihan soal.',
      url: 'https://www.ruangguru.com',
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
