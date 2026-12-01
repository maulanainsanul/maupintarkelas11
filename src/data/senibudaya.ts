import type { Subject } from '../types';

export const senibudayaSubject: Subject = {
  id: 'senibudaya-11',
  code: 'SEN-11',
  name: 'Seni Budaya (Seni Rupa)',
  shortName: 'Seni Rupa',
  category: 'Wajib',
  audioLang: 'id-ID',
  texture: 'mc-tex-quartz',
  accentHex: '#545b68',
  bookRef: 'Buku Panduan Guru Seni Rupa untuk SMA/SMK Kelas XI (Kemendikbudristek)',
  description:
    'Mempelajari Eksplorasi & Eksperimentasi Karya Seni Rupa Dua dan Tiga Dimensi (unsur, prinsip, teknik media campuran), Menggambar Proyeksi & Perspektif (1, 2, dan 3 titik hilang serta proyeksi ortogonal), serta Apresiasi & Kritik Seni Rupa Nusantara dan Kontemporer.',
  chapters: [
    {
      id: 'sen-bab-1',
      number: 1,
      title: 'Eksplorasi & Eksperimentasi Seni Rupa Dua dan Tiga Dimensi',
      illustrationId: 'sen-komposisi-rupa',
      summary:
        'Penciptaan karya seni rupa 2D dan 3D memadukan unsur rupa (titik, garis, bidang, bentuk, ruang, warna, tekstur, gelap terang) dengan prinsip tata susun (kesatuan, keseimbangan, irama, penekanan, proporsi) serta eksperimentasi bahan alternatif ramah lingkungan.',
      numberedPoints: [
        {
          heading: 'Unsur-Unsur Visual Seni Rupa',
          detail:
            'Meliputi titik (unsur terkecil), garis (nyata/semu yang membentuk karakter ekspresi), bidang (2D), bentuk/volume (3D), ruang, warna (primer: merah, kuning, biru; sekunder; tersier; komplementer), tekstur (nyata dan semu), serta gelap terang (value/chiaroscuro) untuk memberi kesan kedalaman.',
        },
        {
          heading: 'Prinsip-Prinsip Komposisi Seni Rupa',
          detail:
            'Kesatuan (unity), Keseimbangan (simetris, asimetris, radial), Irama/Ritme (pengulangan teratur/dinamis), Penekanan/Pusat Perhatian (emphasis/focal point), Proporsi (perbandingan ukuran bagian terhadap keseluruhan), dan Keselarasan (harmony).',
        },
        {
          heading: 'Karya Dua Dimensi (Dwimatra) vs Tiga Dimensi (Trimatra)',
          detail:
            'Karya 2D memiliki panjang dan lebar serta hanya dinikmati dari satu sisi depan (lukisan, grafis/cukil kayu, kolase, ilustrasi digital). Karya 3D memiliki panjang, lebar, dan tinggi/volume sehingga dapat dinikmati dari berbagai arah pandang (patung, keramik, instalasi, kriya anyaman).',
        },
        {
          heading: 'Eksperimentasi Mixed Media & Bahan Daur Ulang',
          detail:
            'Seniman bereksperimen menggabungkan media konvensional (cat akrilik, pastel, tinta) dengan bahan non-konvensional (serat alam, kardus, kawat, logam bekas, bubur kertas) untuk melahirkan kebaruan tekstur dan pesan ekologis.',
        },
        {
          heading: 'Seni Rupa Murni (Fine Art) vs Seni Rupa Terapan (Applied Art / Kriya)',
          detail:
            'Seni Rupa Murni mengutamakan kebebasan ekspresi estetika dan gagasan seniman tanpa fungsi praktis (lukisan kanvas, patung seni murni). Seni Rupa Terapan (Applied Art / Kriya) mengutamakan fungsi praktis pakai sehari-hari dengan sentuhan estetika (busana batik, tas kriya kulit, keramik cangkir, desain mebel).',
        },
      ],
      readingPassage: {
        title: 'Eksplorasi Media Campuran (Mixed Media) dan Ekspresi Rupa',
        source: 'Adaptasi Buku Panduan Guru Seni Rupa SMA/SMK Kelas XI (Kemendikbudristek, Unit 1)',
        excerpt:
          'Dalam penciptaan karya seni rupa modern maupun kontemporer, seniman tidak lagi dibatasi oleh satu jenis bahan tunggal. Penggabungan cat akrilik dengan potongan kain perca, serbuk kayu, atau limbah plastik kemasan menghasilkan tekstur nyata sekaligus menguatkan pusat perhatian (focal point) komposisi. Keseimbangan asimetris sering dipilih agar karya terasa dinamis namun tetap memiliki kesatuan visual yang harmonis.',
      },
      companionNotes: [
        'Konteks Kriya Sidoarjo: Perajin di Kampung Batik Jetis Sidoarjo kerap bereksperimen memadukan motif klasik Beras Wutah dan Kembang Tebu dengan pewarna alami maupun kain perca menjadi karya kriya dekoratif 2D dan tas fungsional 3D.',
        'Pendalaman Modul Siswa: Bedakan "Tekstur Nyata" (kasar/halus saat diraba jari, misal kolase pasir atau ukiran kayu) dengan "Tekstur Semu" (hanya tampak kasar secara visual lewat arsiran gambar).',
      ],
      visualTables: [
        {
          title: 'Matriks Unsur Warna, Prinsip Komposisi & Teknik Berkarya',
          headers: ['Kategori', 'Konsep / Istilah', 'Penjelasan & Contoh Visual'],
          rows: [
            ['Teori Warna', 'Primer & Komplementer', 'Primer: Merah, Kuning, Biru; Komplementer: berhadapan di lingkaran warna (Merah–Hijau)'],
            ['Tekstur', 'Tekstur Nyata vs Semu', 'Nyata: diraba terasa kasar (kolase pasir); Semu: tampak kasar secara visual saja'],
            ['Keseimbangan', 'Simetris vs Asimetris', 'Simetris: bobot visual kanan-kiri sama persis; Asimetris: seimbang secara dinamis'],
            ['Teknik 3D', 'Pahat, Butsir, Cetak/Cor, Merakit', 'Pahat (kayu/batu), Butsir (tanah liat/plastisin), Merakit/Assembling (logam/limbah)'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menciptakan Focal Point (Penekanan)',
          caseText:
            'Pelukis menggambar ladang gandum bernuansa kuning pucat lalu meletakkan sosok petani mengenakan selendang merah terang di sepertiga bidang kanvas.',
          sasKey:
            'Kontras warna merah komplementer di antara bidang kuning pucat berfungsi sebagai pusat perhatian (emphasis / focal point).',
        },
        {
          title: 'Memilih Teknik Karya Patung Tanah Liat',
          caseText:
            'Siswa ingin membentuk patung figuratif dari bahan lunak tanah liat dengan cara mengurangi dan menambah sedikit demi sedikit.',
          sasKey:
            'Teknik membentuk bahan lunak dengan menambah atau mengurangi memakai sudip disebut teknik Butsir.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        '2D (panjang × lebar) dinikmati dari depan; 3D (volume) dari segala arah. Warna Komplementer = saling berhadapan di lingkaran warna untuk kontras tinggi.',
    },
    {
      id: 'sen-bab-2',
      number: 2,
      title: 'Menggambar Proyeksi & Perspektif Ruang',
      illustrationId: 'sen-perspektif-proyeksi',
      summary:
        'Menggambar teknik dan arsitektural menggunakan aturan perspektif (garis horizon, titik hilang, sudut pandang mata) serta gambar proyeksi (piktorial isometris dan proyeksi ortogonal Eropa/Amerika) secara presisi.',
      numberedPoints: [
        {
          heading: 'Hukum Dasar Perspektif & Garis Horizon',
          detail:
            'Garis Horizon (cakrawala) selalu berada sejajar dengan tinggi mata pengamat. Benda yang semakin menjauh dari mata tampak semakin mengecil dan garis sejajarnya tampak menyatu di Titik Hilang (Vanishing Point) pada garis horizon.',
        },
        {
          heading: 'Perspektif 1, 2, dan 3 Titik Hilang',
          detail:
            '1 Titik Hilang (One-Point): bidang depan sejajar pengamat (interior lorong atau rel kereta). 2 Titik Hilang (Two-Point): objek dipandang dari sudut pojok sehingga kedua sisi miring menjauh ke kiri dan kanan horizon (eksterior sudut gedung). 3 Titik Hilang (Three-Point): sudut mata burung atau mata cacing yang menambah titik hilang vertikal di atas/bawah horizon.',
        },
        {
          heading: 'Tiga Sudut Pandang Mata Pengamat',
          detail:
            'Sudut Mata Normal (objek sejajar garis horizon), Sudut Mata Burung (pengamat di atas horizon melihat ke bawah atap objek), dan Sudut Mata Katak/Cacing (pengamat di bawah horizon mendongak ke atas melihat gedung menjulang).',
        },
        {
          heading: 'Gambar Proyeksi Aksonometri (Isometris) vs Proyeksi Ortogonal',
          detail:
            'Proyeksi Isometris menampilkan tiga sisi benda 3D sekaligus dalam satu gambar dengan kemiringan sumbu 30° kiri dan kanan serta skala 1:1. Proyeksi Ortogonal menampilkan tampak dua dimensi terpisah (tampak depan, atas, samping) secara tegak lurus bidang proyeksi (Kuadran I Eropa & Kuadran III Amerika).',
        },
        {
          heading: 'Garis Proyeksi & Perspektif Interior serta Eksterior Rinci',
          detail:
            'Perspektif Interior memakai 1 titik hilang untuk memetakan ruang dalam gedung (dinding, ubin lantai konvergen, dan plafon lampu). Perspektif Eksterior memakai 2 titik hilang untuk sudut pojok luar fasad arsitektur, sedangkan 3 titik hilang mengekspresikan kedalaman gedung pencakar langit dramatis.',
        },
      ],
      readingPassage: {
        title: 'Hukum Perspektif Ruang dan Proyeksi Teknik dalam Gambar Arsitektural',
        source: 'Adaptasi Buku Panduan Guru Seni Rupa SMA/SMK Kelas XI (Kemendikbudristek, Unit 2)',
        excerpt:
          'Gambar perspektif meniru cara kerja penglihatan mata manusia: garis-garis yang sejajar di dunia nyata tampak menyatu ke satu atau beberapa titik hilang pada garis horizon. Garis horizon selalu mengikuti tinggi mata pengamat—saat pengamat memotret dari gedung tinggi (sudut mata burung), garis horizon terletak di bagian atas bidang gambar sehingga bagian atap bangunan terlihat jelas. Sebaliknya, proyeksi isometris mempertahankan ukuran sejajar bersudut 30 derajat tanpa titik hilang.',
      },
      companionNotes: [
        'Observasi Arsitektur Sidoarjo: Menggambar eksterior Monumen Jayandaru di Alun-alun Sidoarjo atau struktur bata merah Candi Pari di Porong dari sudut pojok paling tepat menggunakan perspektif 2 titik hilang agar kesan volume bangunan tergambar proporsional.',
        'Tips Pengerjaan Soal: Jika garis benda semakin menjauh semakin mengecil menuju titik hilang -> Perspektif; jika garis sisi depan dan belakang tetap sejajar 30° -> Proyeksi Isometris.',
      ],
      visualTables: [
        {
          title: 'Perbandingan Jenis Gambar Perspektif dan Proyeksi Teknik',
          headers: ['Jenis Gambar', 'Titik Hilang / Sudut Sumbu', 'Penggunaan Utama'],
          rows: [
            ['Perspektif 1 Titik Hilang', '1 titik hilang pada garis horizon', 'Desain interior ruangan, lorong kelas, jalan lurus'],
            ['Perspektif 2 Titik Hilang', '2 titik hilang (kiri & kanan horizon)', 'Gambar sudut eksterior bangunan, furnitur kubus'],
            ['Perspektif 3 Titik Hilang', '2 titik di horizon + 1 titik atas/bawah', 'Gedung pencakar langit dari sudut burung/katak'],
            ['Proyeksi Isometris', 'Tanpa titik hilang; sumbu X & Y 30°', 'Rancangan produk teknis dengan ukuran sejajar konsisten'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menentukan Posisi Objek pada Sudut Mata Burung',
          caseText:
            'Pengamat berdiri di lantai 15 sebuah apartemen dan menggambar kawasan taman serta atap rumah di bawahnya.',
          sasKey:
            'Garis horizon berada tinggi di bagian atas kertas gambar, sedangkan seluruh objek taman dan atap rumah berada di bawah garis horizon.',
        },
        {
          title: 'Membedakan Proyeksi Isometris dan Perspektif',
          caseText:
            'Dalam desain teknik mebel, sisi belakang lemari digambar tetap sama panjang dengan sisi depan tanpa mengecil menuju titik hilang.',
          sasKey:
            'Garis sejajar tetap sejajar tidak menyatu ke titik hilang adalah ciri Proyeksi Aksonometri/Isometris.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Garis Horizon = tinggi mata pengamat. Perspektif memakai titik hilang (benda jauh mengecil); Proyeksi Isometris bersudut 30° tanpa titik hilang.',
    },
    {
      id: 'sen-bab-3',
      number: 3,
      title: 'Apresiasi, Kritik Seni & Seni Rupa Nusantara/Kontemporer',
      illustrationId: 'sen-apresiasi-kritik',
      summary:
        'Apresiasi dan kritik seni rupa (menurut Feldman) menilai karya secara objektif dan empatik melalui 4 tahap (Deskripsi, Analisis Formal, Interpretasi, Evaluasi) mencakup ragam seni rupa tradisi Nusantara hingga seni rupa kontemporer.',
      numberedPoints: [
        {
          heading: 'Tingkatan Apresiasi Seni Rupa',
          detail:
            'Meliputi Apresiasi Empatik (merasakan getaran keindahan awal secara indrawi), Apresiasi Estetis (menilai bentuk, komposisi unsur, dan prinsip rupa), serta Apresiasi Kritis (menganalisis makna kontekstual, teknik, dan nilai karya secara mendalam).',
        },
        {
          heading: 'Empat Tahapan Kritik Seni Rupa (Edmund Burke Feldman)',
          detail:
            '1) Deskripsi: mencatat fakta visual yang terlihat di karya (objek, ukuran, media, warna tanpa opini). 2) Analisis Formal: menelaah hubungan unsur dan prinsip seni (keseimbangan, ritme, kontras). 3) Interpretasi: menafsirkan gagasan, simbol, dan pesan emosional seniman. 4) Evaluasi/Penilaian: menimbang mutu karya dibanding karya sejenis serta relevansinya.',
        },
        {
          heading: 'Aliran Seni Rupa Modern & Seni Rupa Nusantara',
          detail:
            'Seni rupa tradisi Nusantara (ukir Jepara/Asmat, batik tulis, tenun, wayang beber) mengemban fungsi sosial-ritual dan simbolis. Seni rupa modern Indonesia berkembang lewat pelopor seperti Raden Saleh (Romantisme), S. Sudjojono (PERSAGI / Realisme kerakyatan), Affandi (Ekspresionisme), hingga Hendra Gunawan.',
        },
        {
          heading: 'Seni Rupa Kontemporer & Seni Instalasi/Digital',
          detail:
            'Seni kontemporer melampaui batas sekat media konvensional (seni instalasi ruang, video art, street art, seni interaktif digital) untuk merespons isu sosial, ekologi, dan identitas masa kini.',
        },
        {
          heading: 'Empat Jenis Kritik Seni & Manajemen Pameran Sekolah',
          detail:
            'Kritik Seni terbagi menjadi Jurnalistik (ulasan ringkas aktual media massa), Pedagogik (bimbingan guru untuk siswa), Ilmiah/Akademik (kajian mendalam kurator berlandaskan teori seni), dan Populer (ulasan santai masyarakat). Manajemen pameran sekolah mengatur kepanitiaan, kurasi karya, display/pencahayaan, pembuatan katalog, dan buku tamu.',
        },
      ],
      readingPassage: {
        title: 'Empat Tahapan Kritik Seni Rupa menurut Edmund Burke Feldman',
        source: 'Adaptasi Buku Panduan Guru Seni Rupa SMA/SMK Kelas XI (Kemendikbudristek, Unit Apresiasi & Kritik)',
        excerpt:
          'Penulisan kritik seni yang objektif mengikuti empat langkah berurutan. Tahap Deskripsi hanya mencatat fakta visual yang kasat mata seperti ukuran, media, warna, dan figur tanpa tafsiran pribadi. Tahap Analisis Formal menelaah bagaimana unsur garis, warna, dan prinsip keseimbangan/irama bekerja bersama. Tahap Interpretasi menggali pesan atau simbol di balik karya, sebelum akhirnya ditutup dengan Evaluasi mengenai kualitas pencapaian artistik karya tersebut.',
      },
      companionNotes: [
        'Konteks Apresiasi Jawa Timur & Sidoarjo: Pelajar SMA di Sidoarjo dapat menerapkan kritik seni Feldman ketika mengapresiasi pameran Dewan Kesenian Sidoarjo, karya instalasi lingkungan pesisir delta, maupun lukisan maestro Jawa Timur di Galeri Prabangkara Surabaya.',
        'Kunci Pembeda Soal: Kalimat yang masih menyebut ukuran kanvas dan warna dominan = Deskripsi; menyebut simbol perjuangan/kehidupan = Interpretasi.',
      ],
      visualTables: [
        {
          title: 'Empat Langkah Kritik Seni Rupa Feldman & Tokoh Maestro Indonesia',
          headers: ['Tahap Kritik / Maestro', 'Fokus / Aliran', 'Contoh Penerapan'],
          rows: [
            ['1. Deskripsi', 'Fakta visual objektif', 'Lukisan cat minyak di atas kanvas menampilkan kapal diterjang ombak'],
            ['2. Analisis Formal', 'Unsur & prinsip rupa', 'Garis diagonal dinamis dan kontras gelap-terang menciptakan ketegangan'],
            ['3. Interpretasi', 'Makna & pesan simbolik', 'Ombak besar melambangkan perjuangan manusia menghadapi alam'],
            ['4. Evaluasi', 'Penilaian mutu & kebaruan', 'Karya berhasil memadukan teknik realis dramatis secara autentik'],
            ['Raden Saleh / Affandi', 'Romantisme / Ekspresionisme', 'Penangkapan Pangeran Diponegoro (Raden Saleh); Potret Diri (Affandi)'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menyusun Kalimat Tahap Deskripsi Kritik Seni',
          caseText:
            'Siswa menulis: "Lukisan tersebut memiliki dimensi 100×120 cm, memakai sapuan kuas tebal berwarna biru tua dan kuning oker dengan tiga figur nelayan di perahu."',
          sasKey:
            'Karena hanya memaparkan hal yang tampak secara faktual tanpa menebak makna atau memuji, kalimat ini berada pada tahap Deskripsi.',
        },
        {
          title: 'Mengenal Karakteristik Seni Instalasi Kontemporer',
          caseText:
            'Di ruang galeri, seniman menggantung ratusan botol plastik berjaring lampu membentuk terumbu karang yang bisa dimasuki pengunjung.',
          sasKey:
            'Karya ruang tiga dimensi yang mengajak keterlibatan ruang dan isu lingkungan tersebut merupakan Seni Instalasi Kontemporer.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Urutan Kritik Seni Feldman: 1. Deskripsi (apa yang terlihat) -> 2. Analisis Formal (komposisi unsur) -> 3. Interpretasi (makna) -> 4. Evaluasi (penilaian).',
    },
  ],
  quickReviewPoints: [
    'Warna primer seni rupa adalah merah, kuning, dan biru; warna komplementer adalah pasangan berhadapan pada lingkaran warna (misal merah-hijau).',
    'Tekstur nyata terasa saat diraba, sedangkan tekstur semu hanya memberi kesan bertekstur secara visual.',
    'Garis horizon dalam gambar perspektif selalu sejajar dengan tinggi mata pengamat.',
    'Perspektif 1 titik hilang dipakai untuk bidang sejajar pengamat; 2 titik hilang untuk sudut pojok bangunan; isometris tidak memakai titik hilang.',
    'Empat tahapan kritik seni rupa menurut Feldman berurutan: Deskripsi -> Analisis Formal -> Interpretasi -> Evaluasi.',
    'Raden Saleh dikenal sebagai pelopor seni lukis modern beraliran Romantisme; Affandi dikenal dengan Ekspresionisme sapuan kuas/plototan cat langsung.',
  ],
  coreRules: [
    { title: 'Warna Primer & Sekunder', formula: 'Primer (Merah, Kuning, Biru) -> Sekunder (Oranye, Hijau, Ungu)' },
    { title: 'Perspektif vs Isometris', formula: 'Perspektif (konvergen ke Titik Hilang) | Isometris (sejajar 30°)' },
    { title: '4 Tahap Kritik Feldman', formula: 'Deskripsi -> Analisis Formal -> Interpretasi -> Evaluasi' },
    { title: 'Teknik Karya 3D', formula: 'Butsir (bahan lunak), Pahat (kayu/batu), Cor/Cetak, Merakit' },
  ],
  sasTips: [
    'Pada soal kritik seni rupa, baca kata kunci tiap tahap: ukuran/warna/objek = Deskripsi; keseimbangan/ritme = Analisis; simbol/pesan = Interpretasi; berhasil/lemah = Evaluasi.',
    'Hafalkan posisi garis horizon: jika pengamat melihat atap dari atas (mata burung), garis horizon berada di bagian atas gambar.',
    'Bedakan karya 2D (hanya panjang & lebar, satu arah pandang) dan 3D (bervolume, dinikmati dari berbagai arah).',
    'Kenali tokoh seni rupa Indonesia: Raden Saleh (Romantisme), S. Sudjojono (Bapak Seni Lukis Modern/PERSAGI), Affandi (Ekspresionisme).',
  ],
  officialSources: [
    {
      title: 'Buku Panduan Guru Seni Rupa untuk SMA/SMK Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen',
      description: 'Panduan resmi Kurikulum Merdeka mencakup Eksplorasi Karya 2D/3D, Proyeksi/Perspektif, dan Apresiasi Kritik Seni.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Galeri Nasional Indonesia — Koleksi Seni Rupa Modern & Kontemporer',
      publisher: 'Kementerian Kebudayaan RI',
      description: 'Referensi arsip karya Raden Saleh, S. Sudjojono, Affandi, dan seni instalasi kontemporer Indonesia.',
      url: 'https://galnas-id.com',
    },
    {
      title: 'Ruang GTK — Modul Ajar Seni Rupa Fase F',
      publisher: 'Kemendikdasmen RI',
      description: 'Sumber rujukan perangkat ajar guru Seni Budaya SMA dan bank soal latihan teori warna, perspektif, serta kritik Feldman.',
      url: 'https://guru.kemendikdasmen.go.id',
    },
    {
      title: 'Rumah Pendidikan Kemendikdasmen — Seni Rupa & Budaya Nusantara',
      publisher: 'Kemendikdasmen RI',
      description: 'Materi pendamping siswa berisi pengayaan ragam kriya Nusantara dan aliran seni rupa modern Indonesia.',
      url: 'https://rumah.pendidikan.go.id',
    },
  ],
  questions: [
    {
      id: 'sen-q1',
      chapterId: 'sen-bab-1',
      chapterTitle: 'Eksplorasi & Eksperimentasi Seni Rupa Dua dan Tiga Dimensi',
      prompt: 'Dalam teori warna Brewster, kelompok tiga warna pokok yang tidak dapat dihasilkan dari percampuran warna lain adalah ....',
      options: [
        'Merah, kuning, dan biru',
        'Hijau, ungu, dan jingga',
        'Hitam, abu-abu, dan putih',
        'Cokelat, nila, dan merah muda',
      ],
      correctIndex: 0,
      explanation: 'Merah, kuning, dan biru adalah warna primer dalam teori seni rupa (Brewster) yang menjadi dasar pembentukan warna sekunder dan tersier.',
    },
    {
      id: 'sen-q2',
      chapterId: 'sen-bab-1',
      chapterTitle: 'Eksplorasi & Eksperimentasi Seni Rupa Dua dan Tiga Dimensi',
      prompt: 'Seorang pelukis menggambarkan permukaan batang kayu yang tampak sangat kasar dengan arsiran pensil di atas kertas halus. Ketika disentuh jari, permukaan kertas tetap licin. Kondisi ini disebut ....',
      options: ['Tekstur nyata', 'Tekstur semu', 'Proporsi simetris', 'Gelap terang murni'],
      correctIndex: 1,
      explanation: 'Tekstur semu (maya) terjadi ketika kesan permukaan kasar, licin, atau berkerut hanya terlihat oleh mata melalui ilusi gambar, bukan terasa saat diraba.',
    },
    {
      id: 'sen-q3',
      chapterId: 'sen-bab-1',
      chapterTitle: 'Eksplorasi & Eksperimentasi Seni Rupa Dua dan Tiga Dimensi',
      prompt: 'Prinsip tata susun seni rupa yang bertujuan menonjolkan satu bagian utama karya agar langsung menarik perhatian mata pengamat sebelum melihat detail lainnya disebut ....',
      options: [
        'Irama berulang',
        'Kesatuan latar',
        'Penekanan (focal point)',
        'Keseimbangan radial',
      ],
      correctIndex: 2,
      explanation: 'Penekanan (emphasis/dominance/focal point) dicapai lewat kontras warna, ukuran, atau isolasi bentuk agar menjadi pusat perhatian utama karya.',
    },
    {
      id: 'sen-q4',
      chapterId: 'sen-bab-1',
      chapterTitle: 'Eksplorasi & Eksperimentasi Seni Rupa Dua dan Tiga Dimensi',
      prompt: 'Perhatikan tabel teknik pembentukan karya seni rupa tiga dimensi berikut ini untuk mencocokkan bahan dan tekniknya.',
      questionTable: {
        title: 'Klasifikasi Teknik Berkarya Seni Rupa Trimatra (3D)',
        headers: ['Teknik', 'Alat Utama', 'Karakter Bahan'],
        rows: [
          ['Pahat (Carving)', 'Pahat & palu', 'Bahan keras padat: kayu jati, batu andesit, gips'],
          ['Butsir (Modeling)', 'Sudip & tangan', 'Bahan lunak plastis: tanah liat, lilin, plastisin'],
          ['Cor / Tuang (Casting)', 'Cetakan & tungku', 'Bahan cair yang mengeras: perunggu, resin, gips cair'],
          ['Assembling (Merakit)', 'Las, lem, baut', 'Berbagai potongan limbah logam, kayu, atau plastik'],
        ],
      },
      options: [
        'Teknik butsir paling tepat diterapkan pada balok batu andesit keras',
        'Teknik pahat dilakukan dengan menuangkan logam cair ke cetakan',
        'Teknik assembling memahat satu batang kayu jati utuh',
        'Teknik butsir paling cocok untuk membentuk tanah liat yang plastis',
      ],
      correctIndex: 3,
      explanation: 'Butsir merupakan teknik membentuk bahan lunak dan plastis (tanah liat, plastisin) dengan menambah atau mengurangi material menggunakan tangan dan sudip.',
    },
    {
      id: 'sen-q5',
      chapterId: 'sen-bab-1',
      chapterTitle: 'Eksplorasi & Eksperimentasi Seni Rupa Dua dan Tiga Dimensi',
      prompt: 'Penggunaan unsur gelap terang (value/chiaroscuro) secara cermat pada gambar bentuk buah apel atau kendi di atas kertas datar berfungsi utama untuk menciptakan kesan ....',
      options: [
        'Volume dan kedalaman tiga dimensi',
        'Hilangnya seluruh garis batas benda',
        'Ukuran benda menjadi datar sempurna',
        'Warna primer berubah menjadi abu-abu',
      ],
      correctIndex: 0,
      explanation: 'Gradasi gelap terang mengikuti arah datangnya cahaya sehingga objek 2D tampak memiliki volume, lekukan, dan bayangan realistis.',
    },
    {
      id: 'sen-q6',
      chapterId: 'sen-bab-1',
      chapterTitle: 'Eksplorasi & Eksperimentasi Seni Rupa Dua dan Tiga Dimensi',
      prompt: 'Karya seni rupa yang diciptakan dengan menggabungkan berbagai media berbeda dalam satu bidang seperti cat akrilik, sobekan koran, pasir, dan kawat tipis disebut teknik ....',
      options: ['Pointilisme murni', 'Mixed media', 'Cetak tinggi tunggal', 'Aquarel transparan'],
      correctIndex: 1,
      explanation: 'Mixed media (media campuran) adalah teknik berkarya yang mengombinasikan lebih dari satu jenis bahan atau medium dalam satu karya seni.',
    },
    {
      id: 'sen-q7',
      chapterId: 'sen-bab-1',
      chapterTitle: 'Eksplorasi & Eksperimentasi Seni Rupa Dua dan Tiga Dimensi',
      prompt: 'Pasangan warna komplementer yang saling berhadapan pada lingkaran warna dan menghasilkan kontras visual tertinggi apabila disandingkan adalah ....',
      options: [
        'Kuning dan jingga muda',
        'Biru tua dan hijau toska',
        'Merah dan hijau',
        'Ungu dan biru keunguan',
      ],
      correctIndex: 2,
      explanation: 'Warna komplementer terletak berseberangan 180° di roda warna: Merah–Hijau, Biru–Jingga, dan Kuning–Ungu.',
    },
    {
      id: 'sen-q8',
      chapterId: 'sen-bab-1',
      chapterTitle: 'Eksplorasi & Eksperimentasi Seni Rupa Dua dan Tiga Dimensi',
      prompt: 'Perbandingan ukuran panjang kepala terhadap tinggi tubuh pada gambar figur manusia agar tampak wajar dan harmonis diatur oleh prinsip seni rupa yaitu ....',
      options: ['Irama berulang', 'Kontras warna', 'Tekstur semu', 'Proporsi'],
      correctIndex: 3,
      explanation: 'Proporsi adalah kesebandingan ukuran antarbagian dalam satu objek maupun antarobjek dalam sebuah komposisi agar tampak logis dan enak dipandang.',
    },
    {
      id: 'sen-q9',
      chapterId: 'sen-bab-1',
      chapterTitle: 'Eksplorasi & Eksperimentasi Seni Rupa Dua dan Tiga Dimensi',
      prompt: 'Teknik melukis dengan cat air (aquarel) memiliki karakter khas berupa sapuan tipis dan transparan karena ....',
      options: [
        'Menggunakan pengencer air dengan pigmen tembus cahaya',
        'Memakai pisau palet tebal tanpa campuran pelarut cair',
        'Mengering selama tiga minggu seperti cat minyak kanvas',
        'Menutup permukaan kertas sepenuhnya dengan lapisan wax',
      ],
      correctIndex: 0,
      explanation: 'Teknik aquarel memanfaatkan sifat transparan cat air yang diencerkan dengan air sehingga lapisan warna sebelumnya atau warna kertas masih membayang.',
    },
    {
      id: 'sen-q10',
      chapterId: 'sen-bab-1',
      chapterTitle: 'Eksplorasi & Eksperimentasi Seni Rupa Dua dan Tiga Dimensi',
      prompt: 'Keseimbangan asimetris pada sebuah poster pameran seni rupa tetap terasa harmonis dan stabil meskipun susunan objek kiri dan kanan tidak sama persis karena ....',
      options: [
        'Seluruh bagian kanan poster dikosongkan tanpa tulisan',
        'Bobot visual ukuran, warna, dan ruang diatur saling mengimbangi',
        'Hanya memakai satu warna hitam di seluruh bidang cetak',
        'Menghilangkan batas tepi halaman dengan memotong huruf',
      ],
      correctIndex: 1,
      explanation: 'Pada keseimbangan asimetris, objek besar berwarnanya lembut di satu sisi diimbangi oleh objek kecil berwarna pekat/kontras di sisi berlawanan.',
    },
    {
      id: 'sen-q11',
      chapterId: 'sen-bab-2',
      chapterTitle: 'Menggambar Proyeksi & Perspektif Ruang',
      prompt: 'Dalam kaidah menggambar perspektif yang benar, posisi Garis Horizon (cakrawala) pada bidang gambar selalu sejajar dengan ....',
      options: [
        'Dasar alas lantai bangunan',
        'Puncak atap gedung tertinggi',
        'Tinggi letak mata pengamat',
        'Bayangan benda di siang hari',
      ],
      correctIndex: 2,
      explanation: 'Garis horizon merepresentasikan ketinggian garis pandang mata pengamat terhadap objek di depannya.',
    },
    {
      id: 'sen-q12',
      chapterId: 'sen-bab-2',
      chapterTitle: 'Menggambar Proyeksi & Perspektif Ruang',
      prompt: 'Seorang siswa menggambar pemandangan koridor lorong sekolah dari posisi tepat di tengah lorong menghadap lurus ke ujung pintu. Jenis perspektif paling tepat digunakan adalah ....',
      options: [
        'Proyeksi ortogonal Eropa',
        'Perspektif tiga titik hilang',
        'Proyeksi isometris 30°',
        'Perspektif satu titik hilang',
      ],
      correctIndex: 3,
      explanation: 'Perspektif 1 titik hilang sangat sesuai ketika bidang depan objek sejajar dengan mata pengamat dan garis kedalaman mengarah ke satu titik pusat di horizon.',
    },
    {
      id: 'sen-q13',
      chapterId: 'sen-bab-2',
      chapterTitle: 'Menggambar Proyeksi & Perspektif Ruang',
      prompt: 'Untuk menggambar sudut pojok luar gedung sekolah sehingga kedua sisi dinding kanan dan kiri tampak menjauh secara proporsional ke arah kanan dan kiri garis horizon, jenis gambar yang digunakan adalah ....',
      options: [
        'Perspektif dua titik hilang',
        'Perspektif satu titik hilang',
        'Gambar sketsa siluet datar',
        'Ornamen ragam hias simetris',
      ],
      correctIndex: 0,
      explanation: 'Perspektif 2 titik hilang dipakai saat objek dipandang dari sudut pojok sehingga kedua bidang sisi miring menuju dua titik hilang di kiri dan kanan garis horizon.',
    },
    {
      id: 'sen-q14',
      chapterId: 'sen-bab-2',
      chapterTitle: 'Menggambar Proyeksi & Perspektif Ruang',
      prompt: 'Perhatikan tabel perbedaan metode gambar teknik dan perspektif berikut ini.',
      questionTable: {
        title: 'Perbandingan Perspektif vs Proyeksi Teknik',
        headers: ['Metode Gambar', 'Perilaku Garis Sejajar', 'Titik Hilang'],
        rows: [
          ['Perspektif 1–3 Titik', 'Garis sejajar kedalaman mengecil dan bertemu', 'Ada (1, 2, atau 3 titik hilang)'],
          ['Proyeksi Isometris', 'Garis sejajar tetap sejajar (sudut sumbu 30°)', 'Tidak ada titik hilang'],
          ['Proyeksi Ortogonal', 'Menampilkan tampak depan, atas, samping terpisah', 'Tidak ada titik hilang'],
        ],
      },
      options: [
        'Proyeksi isometris membuat ukuran sisi belakang mengecil drastis',
        'Proyeksi ortogonal memisahkan tampak depan, atas, dan samping secara tegak lurus',
        'Perspektif 2 titik hilang tidak memerlukan garis horizon mata',
        'Garis kedalaman pada perspektif selalu tetap sejajar tak bertemu',
      ],
      correctIndex: 1,
      explanation: 'Proyeksi ortogonal (sistem Eropa Kuadran I dan Amerika Kuadran III) memproyeksikan bidang benda tegak lurus sehingga menghasilkan tampak depan, atas, dan samping secara terukur.',
    },
    {
      id: 'sen-q15',
      chapterId: 'sen-bab-2',
      chapterTitle: 'Menggambar Proyeksi & Perspektif Ruang',
      prompt: 'Apabila fotografer atau pelukis mengambil sudut pandang mata cacing (worm’s-eye view) menatap gedung pencakar langit dari dasar trotoar ke arah atas, efek perspektif yang muncul adalah ....',
      options: [
        'Hanya atap gedung bagian atas yang tampak jelas',
        'Garis horizon berada di tepi paling atas kertas gambar',
        'Garis vertikal gedung menyempit menuju titik hilang ketiga di atas',
        'Seluruh gedung tampak sejajar rata tanpa kesan ketinggian',
      ],
      correctIndex: 2,
      explanation: 'Pada perspektif 3 titik hilang sudut mata cacing, posisi pengamat sangat rendah sehingga garis vertikal gedung tampak mengerucut ke titik hilang ketiga di langit.',
    },
    {
      id: 'sen-q16',
      chapterId: 'sen-bab-2',
      chapterTitle: 'Menggambar Proyeksi & Perspektif Ruang',
      prompt: 'Sudut kemiringan sumbu horizontal X dan Y terhadap garis datar acuan dalam menggambar proyeksi piktorial Isometris standar adalah ....',
      options: [
        '45° dan 45°',
        '15° dan 60°',
        '90° dan 0°',
        '30° dan 30°',
      ],
      correctIndex: 3,
      explanation: 'Ciri baku proyeksi isometris adalah kedua sumbu horizontal membentuk sudut 30° ke kiri dan 30° ke kanan terhadap garis horizontal dasar dengan skala 1:1.',
    },
    {
      id: 'sen-q17',
      chapterId: 'sen-bab-2',
      chapterTitle: 'Menggambar Proyeksi & Perspektif Ruang',
      prompt: 'Mengapa arsitek atau desainer produk industri tetap menggunakan gambar proyeksi ortogonal selain gambar perspektif yang tampak realistis?',
      options: [
        'Karena proyeksi ortogonal menyajikan ukuran panjang-lebar-tinggi presisi',
        'Karena proyeksi ortogonal tidak perlu mengikuti skala centimeter',
        'Karena gambar perspektif dilarang memakai warna dan bayangan',
        'Karena gambar proyeksi ortogonal selalu berbentuk siluet melingkar',
      ],
      correctIndex: 0,
      explanation: 'Perspektif memendekkan garis menjauh sehingga ukurannya terdistorsi secara optis, sedangkan proyeksi ortogonal menyajikan dimensi teknis akurat untuk proses manufaktur/konstruksi.',
    },
    {
      id: 'sen-q18',
      chapterId: 'sen-bab-2',
      chapterTitle: 'Menggambar Proyeksi & Perspektif Ruang',
      prompt: 'Jika seluruh bagian suatu kubus digambar berada di bawah garis horizon pada perspektif dua titik hilang, maka pengamat dapat melihat sisi ....',
      options: [
        'Bawah alas kubus secara penuh',
        'Atas (tutup) kubus beserta dua sisi samping',
        'Bagian dalam belakang kubus saja',
        'Satu sisi datar tanpa kedalaman',
      ],
      correctIndex: 1,
      explanation: 'Objek yang berada di bawah garis horizon (lebih rendah dari mata pengamat) memperlihatkan permukaan atasnya (sudut pandang mata burung/normal atas).',
    },
    {
      id: 'sen-q19',
      chapterId: 'sen-bab-2',
      chapterTitle: 'Menggambar Proyeksi & Perspektif Ruang',
      prompt: 'Perbedaan penempatan pandangan pada proyeksi ortogonal Sistem Amerika (Kuadran III) dibandingkan Sistem Eropa (Kuadran I) terletak pada ....',
      options: [
        'Penggunaan tiga titik hilang pada sudut kertas',
        'Penghilangan garis tampak depan dari gambar kerja',
        'Letak tampak atas yang berada di atas tampak depan',
        'Pemakaian sudut 60 derajat pada seluruh bidang ukur',
      ],
      correctIndex: 2,
      explanation: 'Pada Proyeksi Amerika (Kuadran III), tampak atas ditempatkan tepat di atas tampak depan dan tampak kanan di sebelah kanan tampak depan (kebalikan Sistem Eropa).',
    },
    {
      id: 'sen-q20',
      chapterId: 'sen-bab-2',
      chapterTitle: 'Menggambar Proyeksi & Perspektif Ruang',
      prompt: 'Dalam menggambar deretan tiang lampu jalan memakai perspektif satu titik hilang, jarak antartiang yang semakin menjauh ke titik hilang harus digambar ....',
      options: [
        'Semakin lebar dan semakin tinggi',
        'Sama persis jaraknya dari depan ke belakang',
        'Berubah arah ke atas garis horizon',
        'Semakin rapat dan ukurannya makin pendek',
      ],
      correctIndex: 3,
      explanation: 'Hukum perspektif optis membuat benda berjarak seragam tampak semakin pendek sekaligus jarak antar-tiangnya semakin menyempit saat mendekati titik hilang.',
    },
    {
      id: 'sen-q21',
      chapterId: 'sen-bab-3',
      chapterTitle: 'Apresiasi, Kritik Seni & Seni Rupa Nusantara/Kontemporer',
      prompt: 'Urutan empat tahapan kritik seni rupa menurut teori Edmund Burke Feldman yang benar dari langkah pertama hingga terakhir adalah ....',
      options: [
        'Deskripsi -> Analisis Formal -> Interpretasi -> Evaluasi',
        'Evaluasi -> Interpretasi -> Deskripsi -> Analisis Formal',
        'Interpretasi -> Deskripsi -> Evaluasi -> Analisis Formal',
        'Analisis Formal -> Evaluasi -> Deskripsi -> Interpretasi',
      ],
      correctIndex: 0,
      explanation: 'Feldman merumuskan kritik seni secara sistematis dimulai dari pengamatan fakta (Deskripsi), telaah komposisi (Analisis Formal), penafsiran makna (Interpretasi), lalu penilaian mutu (Evaluasi).',
    },
    {
      id: 'sen-q22',
      chapterId: 'sen-bab-3',
      chapterTitle: 'Apresiasi, Kritik Seni & Seni Rupa Nusantara/Kontemporer',
      prompt: 'Cermati pernyataan pengamat seni: "Lukisan tersebut didominasi garis lengkung yang lembut dengan penempatan warna biru dingin di latar belakang sehingga komposisi terasa seimbang." Pernyataan ini tergolong tahap ....',
      options: ['Deskripsi murni', 'Analisis formal', 'Evaluasi akhir', 'Interpretasi simbol'],
      correctIndex: 1,
      explanation: 'Membahas cara unsur-unsur rupa (garis lengkung, warna dingin) ditata menggunakan prinsip seni (keseimbangan komposisi) merupakan inti tahap Analisis Formal.',
    },
    {
      id: 'sen-q23',
      chapterId: 'sen-bab-3',
      chapterTitle: 'Apresiasi, Kritik Seni & Seni Rupa Nusantara/Kontemporer',
      prompt: 'Maestro seni lukis Indonesia abad ke-19 yang dikenal dengan karya dramatis beraliran Romantisme berjudul "Penangkapan Pangeran Diponegoro" adalah ....',
      options: ['Affandi Koesoema', 'Basoeki Abdullah', 'Raden Saleh', 'S. Sudjojono'],
      correctIndex: 2,
      explanation: 'Raden Saleh melukis karya ikonik Penangkapan Pangeran Diponegoro (1857) dengan gaya Romantisme yang sarat emosi perlawanan dan martabat bangsa.',
    },
    {
      id: 'sen-q24',
      chapterId: 'sen-bab-3',
      chapterTitle: 'Apresiasi, Kritik Seni & Seni Rupa Nusantara/Kontemporer',
      prompt: 'Perhatikan tabel kategori kritik seni rupa menurut fungsi dan penulisnya berikut ini.',
      questionTable: {
        title: 'Empat Jenis Kritik Seni Rupa Berdasarkan Konteks',
        headers: ['Jenis Kritik', 'Target Pembaca', 'Karakteristik Bahasa'],
        rows: [
          ['Kritik Jurnalistik', 'Pembaca koran / media daring', 'Ringkas, aktual, informatif mengulas pameran'],
          ['Kritik Pedagogik', 'Siswa / mahasiswa seni di kelas', 'Mendidik, membimbing perbaikan teknik berkarya'],
          ['Kritik Ilmiah / Akademik', 'Peneliti & kurator seni', 'Mendalam, sistematis, berlandaskan teori seni'],
          ['Kritik Populer', 'Masyarakat umum secara luas', 'Santai, mudah dipahami tanpa istilah teknis rumit'],
        ],
      },
      options: [
        'Kritik ilmiah ditulis singkat sebagai berita harian koran',
        'Kritik populer hanya boleh dibaca oleh profesor seni rupa',
        'Kritik jurnalistik melarang penyebutan pameran yang sedang berlangsung',
        'Kritik pedagogik bertujuan membimbing siswa meningkatkan mutu karyanya',
      ],
      correctIndex: 3,
      explanation: 'Kritik pedagogik diterapkan di lingkungan pendidikan (sekolah/sanggar) untuk membangun kemampuan teknis dan apresiasi peserta didik.',
    },
    {
      id: 'sen-q25',
      chapterId: 'sen-bab-3',
      chapterTitle: 'Apresiasi, Kritik Seni & Seni Rupa Nusantara/Kontemporer',
      prompt: 'Tingkatan apresiasi seni rupa ketika seseorang sekadar merasakan kekaguman atau getaran emosi awal saat memandang keindahan warna dan bentuk sebuah karya tanpa menelaah teori disebut ....',
      options: [
        'Apresiasi empatik',
        'Apresiasi ilmiah',
        'Apresiasi historis',
        'Apresiasi kuratorial',
      ],
      correctIndex: 0,
      explanation: 'Tiga tingkatan apresiasi seni meliputi apresiasi empatik (reaksi indrawi/perasaan langsung), estetis (pengamatan struktur keindahan), dan kritis (analisis mendalam).',
    },
    {
      id: 'sen-q26',
      chapterId: 'sen-bab-3',
      chapterTitle: 'Apresiasi, Kritik Seni & Seni Rupa Nusantara/Kontemporer',
      prompt: 'Ciri utama seni rupa kontemporer yang membedakannya dari seni rupa tradisi maupun modern awal adalah ....',
      options: [
        'Hanya boleh memakai cat minyak di atas kanvas persegi panjang',
        'Luwes memadukan beragam media dan merespons isu aktual masyarakat',
        'Wajib mengikuti aturan pakem kerajaan tanpa inovasi pribadi',
        'Melarang seniman berinteraksi langsung dengan ruang dan penonton',
      ],
      correctIndex: 1,
      explanation: 'Seni kontemporer bersifat lintas disiplin dan bebas mengeksplorasi media (instalasi, video, seni pertunjukan, digital) guna mengangkat isu sosial, ekologi, maupun teknologi terkini.',
    },
    {
      id: 'sen-q27',
      chapterId: 'sen-bab-3',
      chapterTitle: 'Apresiasi, Kritik Seni & Seni Rupa Nusantara/Kontemporer',
      prompt: 'Pelukis Indonesia yang dijuluki Bapak Seni Lukis Modern Indonesia sekaligus pendiri perkumpulan PERSAGI yang mendorong pelukis menggambarkan realitas kehidupan rakyat dengan "jiwa ketok" adalah ....',
      options: [
        'Hendra Gunawan',
        'Dullah',
        'S. Sudjojono',
        'Barli Sasmitawinata',
      ],
      correctIndex: 2,
      explanation: 'S. Sudjojono (Sindudarsono Sudjojono) mendirikan PERSAGI tahun 1938 dan menggaungkan konsep "jiwa ketok" (jiwa tampak) dalam seni lukis realis Indonesia.',
    },
    {
      id: 'sen-q28',
      chapterId: 'sen-bab-3',
      chapterTitle: 'Apresiasi, Kritik Seni & Seni Rupa Nusantara/Kontemporer',
      prompt: 'Ketika melakukan tahap Interpretasi dalam kritik seni terhadap lukisan pohon kering yang akarnya melilit jam dinding meleleh, langkah paling tepat yang dilakukan kritikus adalah ....',
      options: [
        'Mengukur panjang dan lebar bingkai kayu menggunakan penggaris',
        'Menghitung harga penjualan kanvas di pasar barang antik',
        'Menyebutkan merek cat minyak yang dipakai pada tahun pembuatan',
        'Menafsirkan makna simbolis hubungan waktu, alam, dan kehidupan',
      ],
      correctIndex: 3,
      explanation: 'Tahap Interpretasi menggali makna, simbol, tema, dan gagasan filosofis yang hendak disampaikan karya seni kepada audiens.',
    },
    {
      id: 'sen-q29',
      chapterId: 'sen-bab-3',
      chapterTitle: 'Apresiasi, Kritik Seni & Seni Rupa Nusantara/Kontemporer',
      prompt: 'Fungsi utama penyelenggaraan pameran seni rupa di sekolah bagi siswa Kelas XI selain sebagai media apresiasi adalah sebagai sarana ....',
      options: [
        'Edukasi, komunikasi gagasan visual, dan evaluasi berkarya',
        'Menentukan nilai ujian matematika seluruh kelas paralel',
        'Menghentikan seluruh kegiatan berkarya pada semester berikutnya',
        'Memaksa setiap pengunjung membeli lukisan dengan harga tetap',
      ],
      correctIndex: 0,
      explanation: 'Pameran seni rupa sekolah memiliki fungsi apresiasi, edukasi, rekreasi, komunikasi gagasan kreatif siswa, serta prestasi.',
    },
    {
      id: 'sen-q30',
      chapterId: 'sen-bab-3',
      chapterTitle: 'Apresiasi, Kritik Seni & Seni Rupa Nusantara/Kontemporer',
      prompt: 'Pada tahap Evaluasi dalam kritik seni rupa Feldman, seorang kritikus yang bijak memberikan penilaian mutu karya berdasarkan ....',
      options: [
        'Kedekatan hubungan keluarga antara pengkritik dan perupa',
        'Bukti visual deskripsi, analisis komposisi, serta kekuatan gagasan',
        'Ketebalan cat yang digunakan tanpa melihat pesan karyanya',
        'Jumlah pengikut akun media sosial milik seniman tersebut',
      ],
      correctIndex: 1,
      explanation: 'Evaluasi yang objektif dan etis selalu bertumpu pada temuan fakta di tahap deskripsi, analisis formal, dan keutuhan interpretasi gagasan.',
    },
  ],
};
