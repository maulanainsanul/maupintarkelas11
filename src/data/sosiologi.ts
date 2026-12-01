import type { Subject } from '../types';

export const sosiologiSubject: Subject = {
  id: 'sosiologi-11',
  code: 'SOS-11',
  name: 'Sosiologi (Peminatan IPS)',
  shortName: 'Sosiologi',
  category: 'Peminatan IPS',
  audioLang: 'id-ID',
  texture: 'mc-tex-amethyst',
  accentHex: '#623787',
  bookRef: 'Joan Hesti Gita Purwasih & Seli Septiana Pratiwi — Sosiologi untuk SMA Kelas XI (Kemendikbudristek)',
  description:
    'Mempelajari Kelompok Sosial dalam Masyarakat (syarat Robert K. Merton & Soerjono Soekanto, Gemeinschaft/Gesellschaft, In-group/Out-group, Kelompok Primer/Sekunder, Dinamika & Jejaring Sosial) serta Permasalahan Sosial Akibat Pengelompokan Sosial (Eksklusi Sosial, Partikularisme, Kemiskinan, Kriminalitas, Ketidakadilan, dan Nepotisme).',
  chapters: [
    {
      id: 'sos-bab-1',
      number: 1,
      title: 'Kelompok Sosial dalam Masyarakat',
      illustrationId: 'sos-kelompok-sosial',
      summary:
        'Manusia adalah makhluk sosial (zoon politicon) yang membentuk berbagai kelompok sosial terstruktur. Sosiologi mengklasifikasikan kelompok berdasarkan kedekatan ikatan, keanggotaan, dan dinamika jejaring sosial.',
      readingPassage: {
        title: 'Teks Kasus Acuan: "Jejaring Paguyuban & Kelompok Kepentingan di Kawasan Industri"',
        source: 'Adaptasi Buku Sosiologi Kelas XI Kemendikbudristek (Joan Hesti Gita Purwasih & Seli S. Pratiwi)',
        excerpt:
          'Di kawasan penyangga industri seperti Sidoarjo, seorang pekerja dapat tergabung serentak dalam beberapa kelompok sosial: ikatan keluarga besar (Gemeinschaft by blood), paguyuban warga RT perumahan (Gemeinschaft of place), serta serikat pekerja pabrik yang diikat oleh kontrak kerja dan tujuan upah layak (Gesellschaft).',
      },
      numberedPoints: [
        {
          heading: 'Hakikat dan Syarat Kelompok Sosial (Soerjono Soekanto & Merton)',
          detail:
            'Menurut Soerjono Soekanto, himpunan manusia menjadi kelompok sosial bila ada kesadaran menjadi bagian kelompok, interaksi timbal balik antaranggota, faktor pengikat bersama (tujuan/nasib/ideologi), serta berstruktur dan berkaidah. Robert K. Merton menambahkan kriteria interaksi berkelanjutan, pengakuan sebagai anggota, dan pengakuan pihak luar.',
        },
        {
          heading: 'Gemeinschaft (Paguyuban) vs Gesellschaft (Patembayan) — Ferdinand Tönnies',
          detail:
            'Gemeinschaft adalah kelompok dengan ikatan batin murni, alami, dan kekal (terbagi atas ikatan darah/by blood, tempat tinggal/of place, dan kesamaan jiwa-pikiran/of mind). Gesellschaft adalah ikatan lahiriah sementara berbasis kontrak/kepentingan ekonomi (misalnya serikat buruh, firma, perusahaan).',
        },
        {
          heading: 'Kelompok Primer vs Sekunder (Charles Horton Cooley) & In-Group vs Out-Group (W.G. Sumner)',
          detail:
            'Kelompok Primer ditandai tatap muka intim dan personal (keluarga, sahabat karib); Kelompok Sekunder bersifat formal, impersonal, dan berorientasi tujuan (organisasi profesi). In-group memunculkan solidaritas "kami", sedangkan Out-group dipandang sebagai pihak luar ("mereka") yang rawan memicu etnosentrisme bila ekstrem.',
        },
        {
          heading: 'Membership Group vs Reference Group (Robert K. Merton)',
          detail:
            'Membership group adalah kelompok tempat seseorang resmi terdaftar sebagai anggota. Reference group adalah kelompok acuan yang menjadi teladan sikap/gaya hidup seseorang meskipun ia bukan anggota resminya.',
        },
        {
          heading: 'Dinamika Kelompok & Jejaring Sosial (Social Network)',
          detail:
            'Kelompok sosial bersifat dinamis akibat perubahan internal (konflik, pergantian pemimpin, ukuran kelompok) maupun eksternal (bencana, teknologi, kebijakan). Jejaring sosial menghubungkan individu dan kelompok melalui simpul (nodes) dan ikatan (ties) baik tatap muka maupun digital.',
        },
        {
          heading: 'Solidaritas Mekanik vs Solidaritas Organik (Emile Durkheim)',
          detail:
            'Solidaritas Mekanik mencirikan masyarakat tradisional homogen dengan kesadaran kolektif kuat dan hukum represif (hukuman/pengucilan). Solidaritas Organik mencirikan masyarakat modern dengan spesialisasi kerja tinggi, ketergantungan fungsional, dan hukum restitutif (pemulihan/ganti rugi).',
        },
      ],
      companionNotes: [
        'Bekal Konteks Sidoarjo: Paguyuban perajin tas Tanggulangin atau kelompok pembudidaya bandeng di Kecamatan Sedati merupakan contoh kelompok sosial dengan ikatan solidaritas tinggi sekaligus kepentingan ekonomi bersama.',
        'Pada soal SAS, cermati pembeda In-Group ("kami", solidaritas dalam) vs Out-Group ("mereka", pihak luar) yang dicetuskan William Graham Sumner.',
      ],
      visualTables: [
        {
          title: 'Klasifikasi Klasik Kelompok Sosial Menurut Para Sosiolog',
          headers: ['Tokoh Sosiologi', 'Tipologi Kelompok', 'Ciri Kunci & Contoh'],
          rows: [
            ['Ferdinand Tönnies', 'Gemeinschaft vs Gesellschaft', 'Paguyuban (keluarga, RT desa) vs Patembayan (PT, ikatan kontrak)'],
            ['Charles H. Cooley', 'Primary vs Secondary Group', 'Intim-personal (sahabat) vs Formal-impersonal (kantor/asosiasi)'],
            ['William G. Sumner', 'In-Group vs Out-Group', 'Identitas "kami" (simpati) vs "mereka" (antipati/batas sosial)'],
            ['Robert K. Merton', 'Membership vs Reference Group', 'Terdaftar resmi vs kelompok panutan perilaku'],
            ['Emile Durkheim', 'Solidaritas Mekanik vs Organik', 'Homogenitas desa tradisional vs pembagian kerja kompleks kota'],
          ],
        },
      ],
      examples: [
        {
          title: 'Membedakan Tiga Jenis Paguyuban (Gemeinschaft)',
          caseText:
            'Komunitas perantau asal Minangkabau di Jakarta membentuk ikatan kekeluargaan berdasarkan asal daerah tempat tinggal yang sama.',
          sasKey:
            'Termasuk Gemeinschaft of Place (paguyuban karena kedekatan tempat asal/wilayah), sedangkan marga keluarga adalah Gemeinschaft by Blood.',
        },
        {
          title: 'Konsep Reference Group pada Remaja',
          caseText:
            'Seorang siswa kelas XI IPS meniru cara belajar dan kedisiplinan mahasiswa Fakultas Hukum UI meskipun ia belum lulus SMA.',
          sasKey:
            'Mahasiswa Fakultas Hukum tersebut berfungsi sebagai Reference Group (kelompok acuan) bagi siswa tersebut.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Tönnies: Gemeinschaft (batin/alami) vs Gesellschaft (kontrak/sementara). Durkheim: Mekanik (seragam/desa) vs Organik (spesialisasi/kota).',
    },
    {
      id: 'sos-bab-2',
      number: 2,
      title: 'Permasalahan Sosial Akibat Pengelompokan Sosial',
      illustrationId: 'sos-permasalahan-eksklusi',
      summary:
        'Pengelompokan sosial yang disertai prasangka, partikularisme, dan ketimpangan akses sumber daya memicu eksklusi sosial, kemiskinan struktural, kriminalitas, ketidakadilan gender/kelompok rentan, hingga praktik nepotisme.',
      readingPassage: {
        title: 'Bacaan Studi Kasus: "Partikularisme vs Universalisme dalam Layanan Publik"',
        source: 'Buku Paket Sosiologi Kelas XI Kemendikbudristek',
        excerpt:
          'Ketika pengelola proyek publik memilih kontraktor hanya karena hubungan keluarga (nepotisme) atau asal golongan yang sama tanpa seleksi terbuka, ia sedang mempraktikkan partikularisme. Akibatnya, pelaku usaha kompeten tersisih, kualitas layanan menurun, dan kelompok rentan mengalami eksklusi sosial dari manfaat pembangunan.',
      },
      numberedPoints: [
        {
          heading: 'Partikularisme Kelompok vs Universalisme',
          detail:
            'Partikularisme adalah sikap mementingkan kepentingan kelompok/golongan sendiri di atas kepentingan umum, yang menghambat keadilan publik dan memicu konflik antarkelompok. Lawannya adalah universalisme yang menilai warga secara objektif berdasarkan aturan bersama.',
        },
        {
          heading: 'Eksklusi Sosial (Social Exclusion)',
          detail:
            'Eksklusi sosial adalah proses peminggiran individu atau kelompok rentan (disabilitas, masyarakat adat terpencil, warga miskin kota) dari akses pendidikan, kesehatan, pekerjaan layak, dan partisipasi politik.',
        },
        {
          heading: 'Kemiskinan Kultural vs Kemiskinan Struktural',
          detail:
            'Kemiskinan kultural berakar dari sikap apatis atau pasrah dalam budaya tertentu, sedangkan kemiskinan struktural disebabkan oleh tatanan institusi/kebijakan yang tidak adil (minim akses modal, pendidikan, dan lapangan kerja).',
        },
        {
          heading: 'Kriminalitas & Penyimpangan Sosial',
          detail:
            'Kriminalitas adalah pelanggaran norma hukum pidana. Menurut teori asosiasi diferensial (Edwin H. Sutherland), kejahatan dipelajari melalui interaksi dalam kelompok sebaya yang menormalisasi penyimpangan.',
        },
        {
          heading: 'Ketidakadilan, Stereotip, Prasangka & Nepotisme',
          detail:
            'Stereotip (pelabelan kaku), prasangka (penilaian negatif tanpa fakta), dan diskriminasi (perlakuan tidak setara) memperdalam ketidakadilan. Nepotisme (mengutamakan kerabat/keluarga sendiri dalam jabatan atau proyek tanpa meritokrasi) merusak kepercayaan publik dan kualitas layanan.',
        },
        {
          heading: 'Konflik Sosial & Bentuk Akomodasi Penyelesaiannya',
          detail:
            'Perbedaan kepentingan antarkelompok berpotensi memicu konflik. Penyelesaian konflik secara damai (akomodasi) mencakup Mediasi (pihak ketiga penasihat netral tanpa putusan mengikat), Arbitrasi (pihak ketiga memutuskan secara mengikat), Konsiliasi (lembaga mempertemukan aspirasi), Kompromi (saling mengurangi tuntutan), dan Adjudikasi (jalur pengadilan).',
        },
      ],
      companionNotes: [
        'Studi Empiris Sosial Sidoarjo: Penanganan warga terdampak alih fungsi lahan industri atau semburan lumpur Porong menuntut kebijakan inklusi sosial (jaminan relokasi, akses sekolah, dan pelatihan kerja baru) agar tidak melahirkan kemiskinan struktural.',
        'Bedakan Kemiskinan Struktural (akibat ketimpangan sistem/akses) dengan Kemiskinan Kultural (akibat sikap pasrah/kebiasaan).',
      ],
      visualTables: [
        {
          title: 'Pemetaan Masalah Sosial Akibat Pengelompokan & Solusinya',
          headers: ['Masalah Sosial', 'Akar Penyebab Utama', 'Dampak Sosial', 'Solusi Inklusif'],
          rows: [
            ['Eksklusi Sosial', 'Stigma & hambatan akses layanan dasar', 'Kelompok rentan terpinggirkan', 'Inklusi sosial, fasilitas ramah disabilitas & beasiswa'],
            ['Partikularisme', 'Fanatisme kelompok (in-group berlebihan)', 'Mengorbankan kepentingan publik', 'Penerapan prinsip universalisme & dialog lintas kelompok'],
            ['Nepotisme', 'Penyalahgunaan ikatan kekerabatan', 'Orang kompeten tersingkir, layanan buruk', 'Seleksi terbuka berbasis meritokrasi & transparansi'],
            ['Kemiskinan Struktural', 'Ketimpangan akses ekonomi & pendidikan', 'Siklus kemiskinan antargenerasi', 'Kebijakan afirmasi, pelatihan kerja & perlindungan sosial'],
          ],
        },
      ],
      examples: [
        {
          title: 'Nepotisme vs Meritokrasi di Dunia Kerja',
          caseText:
            'Seorang kepala divisi meloloskan keponakannya dalam rekrutmen pegawai meskipun nilai tes kompetensinya terendah dibanding pelamar lain.',
          sasKey:
            'Tindakan ini merupakan wujud partikularisme berupa nepotisme yang melanggar keadilan dan prinsip meritokrasi.',
        },
        {
          title: 'Mengatasi Eksklusi Sosial di Sekolah',
          caseText:
            'Sekolah membangun jalur landai (ramp), menyediakan buku braille, serta melibatkan siswa disabilitas dalam kepengurusan OSIS.',
          sasKey:
            'Langkah ini merupakan bentuk inklusi sosial untuk menghapus hambatan partisipasi kelompok difabel.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Partikularisme = utamakan golongan sendiri -> memicu Nepotisme & Eksklusi Sosial. Solusi = Universalisme, Meritokrasi, & Inklusi Sosial.',
    },
    {
      id: 'sos-bab-3',
      number: 3,
      title: 'Penelitian Sosial Sederhana & Penanggulangan Masalah Kelompok',
      illustrationId: 'sos-penelitian-inklusi',
      summary:
        'Sosiolog meneliti gejala pengelompokan dan ketimpangan sosial melalui observasi, wawancara, sosiometri, serta merancang rekomendasi pemberdayaan masyarakat yang partisipatif dan inklusif.',
      readingPassage: {
        title: 'Panduan Analisis Lapangan: "Memetakan Kohesi Kelas Melalui Sosiometri Moreno"',
        source: 'Adaptasi Bab Penelitian Sosial Buku Sosiologi Kelas XI Kemendikbudristek',
        excerpt:
          'Dalam kegiatan proyek P5 SMA, guru meminta setiap siswa menuliskan dua teman yang paling nyaman diajak berdiskusi. Pemetaan panah pilihan tersebut menghasilkan sosiogram yang memperlihatkan simpul bintang (star) yang paling banyak dipilih sekaligus siswa yang terisolasi (isolate) sehingga sekolah dapat merancang kelompok inklusif.',
      },
      numberedPoints: [
        {
          heading: 'Sosiometri untuk Memetakan Jejaring Kelompok',
          detail:
            'Sosiometri (dikembangkan Jacob L. Moreno) adalah teknik pemetaan pola hubungan ketertarikan, penolakan, dan peran tokoh sentral (star/pemimpin) maupun anggota terisolasi (isolate) dalam kelompok.',
        },
        {
          heading: 'Pendekatan Inklusi Sosial dan Kohesi Sosial',
          detail:
            'Kohesi sosial adalah tingkat keterikatan dan rasa saling percaya antarwarga lintas kelompok yang menjaga persatuan masyarakat majemuk tanpa menghilangkan identitas budaya masing-masing.',
        },
        {
          heading: 'Pemberdayaan Kelompok Rentan',
          detail:
            'Penanggulangan kemiskinan struktural dan eksklusi sosial tidak cukup lewat bantuan sesaat (karitas), melainkan pemberdayaan kapasitas ekonomi, akses hukum, dan pendidikan berkelanjutan.',
        },
        {
          heading: 'Menghindari Miskonsepsi "Kerumunan (Crowd)" vs "Kelompok Sosial"',
          detail:
            'Kerumunan (penonton konser, antrean stasiun) bersifat sementara, spontan, dan tidak berstruktur tetap; berbeda dari kelompok sosial yang terorganisir, berkesinambungan, dan memiliki norma bersama.',
        },
        {
          heading: 'Bentuk Integrasi Sosial & Prosedur Penelitian Sosial',
          detail:
            'Integrasi sosial terwujud secara Normatif (berdasarkan kesamaan norma/nilai luhur), Fungsional (saling ketergantungan peran profesi/ekonomi), maupun Koersif (paksaan kekuasaan). Rancangan penelitian sosial mengikuti alur: rumusan masalah -> kajian pustaka -> pengumpulan data (observasi, wawancara, angket) -> analisis -> laporan ilmiah.',
        },
      ],
      companionNotes: [
        'Contoh Lokal Sidoarjo: Keramaian penonton di Alun-alun Sidoarjo saat acara Lelang Bandeng Maulid termasuk Kerumunan (crowd) karena berkumpul fisik sementara, sedangkan Forum Komunikasi UMKM Sidoarjo termasuk Kelompok Sosial Teratur.',
        'Dalam riset sosiometri, "isolate" bukan berarti siswa bermasalah, melainkan sinyal perlunya kolaborasi lintas kelompok untuk mencegah eksklusi sosial.',
      ],
      visualTables: [
        {
          title: 'Perbandingan Kelompok Teratur vs Kelompok Semu (Kerumunan & Massa)',
          headers: ['Kategori', 'Struktur & Norma', 'Durasi Ikatan', 'Contoh'],
          rows: [
            ['Kelompok Sosial Teratur', 'Ada struktur peran, aturan, dan kesadaran anggota', 'Jangka panjang / berkesinambungan', 'OSIS, paguyuban tani, asosiasi guru'],
            ['Kerumunan (Crowd)', 'Spontan, tanpa struktur mapan', 'Sesaat selama ada pusat perhatian', 'Penonton kecelakaan jalan atau konser'],
            ['Publik', 'Interaksi tidak langsung melalui media', 'Fluktuatif mengikuti isu berita', 'Pembaca berita daring atau pemirsa televisi'],
          ],
        },
      ],
      examples: [
        {
          title: 'Mengidentifikasi "Isolate" dalam Sosiometri Kelas',
          caseText:
            'Hasil survei pilihan teman kerja kelompok menunjukkan ada satu siswa yang tidak dipilih oleh siapa pun dan tampak menarik diri.',
          sasKey:
            'Dalam sosiogram, posisi tersebut disebut isolate dan perlu diintegrasikan guru melalui kerja kelompok kolaboratif agar terhindar dari eksklusi.',
        },
        {
          title: 'Membedakan Publik dan Kerumunan',
          caseText:
            'Ribuan warga di berbagai kota berdiskusi di kolom komentar berita mengenai kebijakan transportasi umum.',
          sasKey:
            'Karena tidak berkumpul fisik di satu lokasi dan berinteraksi lewat media massa, kelompok ini disebut Publik.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Kerumunan = kumpul fisik sesaat; Publik = berinteraksi via media tanpa tatap muka; Kelompok Teratur = berstruktur, bernorma, berkelanjutan.',
    },
  ],
  quickReviewPoints: [
    'Ferdinand Tönnies membagi kelompok menjadi Gemeinschaft (ikatan batin alami: darah, tempat, jiwa) dan Gesellschaft (kontrak rasional).',
    'Emile Durkheim membedakan solidaritas mekanik (masyarakat tradisional homogen) dan solidaritas organik (kota dengan pembagian kerja kompleks).',
    'Robert K. Merton membedakan Membership Group (anggota resmi) dan Reference Group (kelompok acuan/panutan).',
    'Eksklusi sosial meminggirkan kelompok rentan dari akses pendidikan, kerja, dan ruang publik; diatasi dengan inklusi sosial.',
    'Partikularisme (mengutamakan golongan sendiri) memicu nepotisme dan ketidakadilan; lawannya adalah universalisme dan meritokrasi.',
    'Kerumunan (crowd) berkumpul fisik secara spontan dan sementara, sedangkan publik berinteraksi tidak langsung melalui media.',
  ],
  coreRules: [
    { title: '3 Tipe Gemeinschaft', formula: 'By Blood (darah) | Of Place (tempat) | Of Mind (ideologi/jiwa)' },
    { title: 'Solidaritas Durkheim', formula: 'Mekanik (seragam/desa) vs Organik (spesialisasi/kota)' },
    { title: 'Masalah Pengelompokan', formula: 'In-group ekstrem -> Prasangka -> Diskriminasi & Eksklusi Sosial' },
    { title: 'Kelompok Semu', formula: 'Kerumunan (fisik sesaat) vs Publik (media jarak jauh)' },
  ],
  sasTips: [
    'Hafalkan pasangan konsep dan nama tokohnya: Tönnies (Gemeinschaft/Gesellschaft), Cooley (Primer/Sekunder), Sumner (In-group/Out-group), Durkheim (Mekanik/Organik).',
    'Untuk membedakan kemiskinan kultural dan struktural, cari apakah penyebabnya berasal dari pola pikir pasrah (kultural) atau kebijakan/akses sistemik (struktural).',
    'Pada soal kasus nepotisme atau korupsi rekrutmen, identifikasi konsep sosiologinya sebagai "Partikularisme" yang merusak meritokrasi.',
    'Perhatikan kata kunci interaksi fisik vs media untuk membedakan Kerumunan dan Publik.',
  ],
  officialSources: [
    {
      title: 'Sosiologi untuk SMA Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Joan Hesti Gita Purwasih & Seli Septiana Pratiwi)',
      description: 'Buku siswa resmi Kurikulum Merdeka mencakup Kelompok Sosial dan Permasalahan Sosial Akibat Pengelompokan.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Ruang GTK — Modul Ajar Sosiologi Fase F',
      publisher: 'Kemendikdasmen RI',
      description: 'Modul ajar, instrumen asesmen sosiometri, dan bank soal latihan guru MGMP Sosiologi SMA.',
      url: 'https://guru.kemendikdasmen.go.id',
    },
    {
      title: 'Skola Kompas — Materi & Latihan Soal Sosiologi Kelas XI',
      publisher: 'Kompas.com Skola',
      description: 'Referensi analisis kasus kelompok sosial, konflik, akomodasi, eksklusi sosial, dan integrasi nasional.',
      url: 'https://www.kompas.com/skola',
    },
    {
      title: 'BPS Kabupaten Sidoarjo — Statistik Kesejahteraan & Kependudukan',
      publisher: 'Badan Pusat Statistik Kabupaten Sidoarjo',
      description: 'Sumber data nyata kependudukan, kemiskinan, dan dinamika sosial masyarakat Kabupaten Sidoarjo.',
      url: 'https://sidoarjokab.bps.go.id',
    },
  ],
  questions: [
    {
      id: 'sos-q1',
      chapterId: 'sos-bab-1',
      chapterTitle: 'Kelompok Sosial dalam Masyarakat',
      prompt: 'Menurut Soerjono Soekanto, himpunan sejumlah orang di halte bus yang kebetulan menunggu kendaraan yang sama belum dapat disebut kelompok sosial sejati karena ....',
      options: [
        'Belum memiliki kesadaran keanggotaan dan struktur interaksi',
        'Jumlah orang yang menunggu bus lebih dari sepuluh individu',
        'Tidak memakai seragam berwarna sama saat berada di halte',
        'Mereka berasal dari wilayah kecamatan yang berbeda-beda',
      ],
      correctIndex: 0,
      explanation: 'Syarat kelompok sosial menurut Soerjono Soekanto mencakup kesadaran sebagai bagian kelompok, hubungan timbal balik, faktor pengikat bersama, serta berstruktur dan berkaidah.',
    },
    {
      id: 'sos-q2',
      chapterId: 'sos-bab-1',
      chapterTitle: 'Kelompok Sosial dalam Masyarakat',
      prompt: 'Ikatan keluarga besar marga Batak atau trah keturunan yang dipersatukan oleh hubungan kekerabatan sedarah menurut Ferdinand Tönnies digolongkan sebagai ....',
      options: [
        'Gesellschaft',
        'Gemeinschaft by blood',
        'Gemeinschaft of place',
        'Secondary group',
      ],
      correctIndex: 1,
      explanation: 'Gemeinschaft by blood adalah paguyuban yang terbentuk berdasarkan ikatan darah atau hubungan kekerabatan keluarga.',
    },
    {
      id: 'sos-q3',
      chapterId: 'sos-bab-1',
      chapterTitle: 'Kelompok Sosial dalam Masyarakat',
      prompt: 'Perseroan Terbatas (PT), ikatan kontrak kerja karyawan, dan asosiasi pengusaha memiliki hubungan sosial bersifat formal, rasional, dan sementara. Dalam tipologi Ferdinand Tönnies, kelompok ini disebut ....',
      options: [
        'Gemeinschaft of mind',
        'Solidaritas mekanik',
        'Gesellschaft (Patembayan)',
        'Primary group',
      ],
      correctIndex: 2,
      explanation: 'Gesellschaft (patembayan) adalah ikatan lahir yang bersifat pokok dalam jangka waktu pendek, berlandaskan perjanjian kontrak dan tujuan ekonomi.',
    },
    {
      id: 'sos-q4',
      chapterId: 'sos-bab-1',
      chapterTitle: 'Kelompok Sosial dalam Masyarakat',
      prompt: 'Perhatikan tabel karakteristik dua masyarakat berikut berdasarkan teori Emile Durkheim.',
      questionTable: {
        title: 'Perbandingan Solidaritas Sosial Masyarakat',
        headers: ['Indikator', 'Masyarakat X', 'Masyarakat Y'],
        rows: [
          ['Pembagian Kerja', 'Sederhana / seragam (petani)', 'Sangat terspesialisasi (bankir, dokter, IT)'],
          ['Ikatan Sosial', 'Kesadaran kolektif & adat sangat kuat', 'Saling ketergantungan fungsional antarprofesi'],
          ['Sanksi Hukum', 'Hukum represif (balas/pengucilan)', 'Hukum restitutif (pemulihan/ganti rugi)'],
        ],
      },
      options: [
        'Masyarakat X bersolidaritas organik dan Y mekanik',
        'Kedua masyarakat hanya memiliki ikatan Gesellschaft',
        'Masyarakat Y memakai hukum represif dalam bisnis',
        'Masyarakat X bersolidaritas mekanik dan Y organik',
      ],
      correctIndex: 3,
      explanation: 'Masyarakat X yang homogen dengan hukum represif mencerminkan Solidaritas Mekanik, sedangkan Masyarakat Y dengan spesialisasi tinggi dan hukum restitutif adalah Solidaritas Organik.',
    },
    {
      id: 'sos-q5',
      chapterId: 'sos-bab-1',
      chapterTitle: 'Kelompok Sosial dalam Masyarakat',
      prompt: 'Seorang siswa SMA bercita-cita menjadi jurnalis profesional sehingga ia meniru gaya berbicara, cara membaca berita, dan etika penulisan jurnalis senior idolanya meskipun ia belum bergabung di organisasi pers. Kelompok jurnalis tersebut berperan sebagai ....',
      options: [
        'Reference group',
        'Membership group',
        'Out-group',
        'Kerumunan pasif',
      ],
      correctIndex: 0,
      explanation: 'Robert K. Merton mendefinisikan Reference Group sebagai kelompok acuan yang menjadi pedoman sikap dan perilaku seseorang meski ia bukan anggota resminya.',
    },
    {
      id: 'sos-q6',
      chapterId: 'sos-bab-1',
      chapterTitle: 'Kelompok Sosial dalam Masyarakat',
      prompt: 'Rasa bangga berlebihan terhadap tim suporter sekolah sendiri hingga memandang rendah tim sekolah lain merupakan dampak negatif dari menguatnya sentimen ....',
      options: [
        'Solidaritas organik dan inklusi',
        'In-group dan out-group ekstrem',
        'Membership group dan patembayan',
        'Jejaring sosial dan universalisme',
      ],
      correctIndex: 1,
      explanation: 'William G. Sumner menjelaskan bahwa sentimen In-group ("kami") terhadap Out-group ("mereka") bila berlebihan dapat memunculkan permusuhan dan etnosentrisme.',
    },
    {
      id: 'sos-q7',
      chapterId: 'sos-bab-1',
      chapterTitle: 'Kelompok Sosial dalam Masyarakat',
      prompt: 'Perbedaan utama antara kelompok primer dan kelompok sekunder menurut Charles Horton Cooley terletak pada ....',
      options: [
        'Jumlah anggaran uang kas yang dikumpulkan tiap bulan',
        'Kepemilikan gedung kantor pusat di ibu kota negara',
        'Kedalaman keintiman tatap muka dan hubungan personal',
        'Status legalitas akta notaris pendirian organisasi',
      ],
      correctIndex: 2,
      explanation: 'Kelompok primer ditandai oleh keintiman, hubungan personal erat, dan tatap muka langsung (keluarga), sedangkan kelompok sekunder bersifat formal dan impersonal.',
    },
    {
      id: 'sos-q8',
      chapterId: 'sos-bab-1',
      chapterTitle: 'Kelompok Sosial dalam Masyarakat',
      prompt: 'Komunitas pegiat literasi lingkungan yang terbentuk atas dasar kesamaan visi, hobi membaca, dan kepedulian ekologis meskipun berasal dari suku berbeda menurut Tönnies disebut ....',
      options: [
        'Gemeinschaft by blood',
        'Gemeinschaft of place',
        'Gesellschaft formal',
        'Gemeinschaft of mind',
      ],
      correctIndex: 3,
      explanation: 'Gemeinschaft of mind adalah paguyuban yang dipersatukan oleh kesamaan jiwa, pikiran, minat, atau ideologi yang sama.',
    },
    {
      id: 'sos-q9',
      chapterId: 'sos-bab-1',
      chapterTitle: 'Kelompok Sosial dalam Masyarakat',
      prompt: 'Faktor eksternal yang dapat mengubah dinamika struktur suatu kelompok sosial tradisional di pedesaan secara cepat adalah ....',
      options: [
        'Masuknya internet dan program pembangunan infrastruktur desa',
        'Pergantian ketua arisan rutin antar-tetangga dekat',
        'Perbedaan selera warna pakaian saat acara keluarga',
        'Penurunan jumlah kursi di balai pertemuan warga',
      ],
      correctIndex: 0,
      explanation: 'Faktor eksternal dinamika kelompok berasal dari luar kelompok, seperti teknologi informasi, urbanisasi, kebijakan pemerintah, atau bencana alam.',
    },
    {
      id: 'sos-q10',
      chapterId: 'sos-bab-1',
      chapterTitle: 'Kelompok Sosial dalam Masyarakat',
      prompt: 'Jejaring sosial (social network) yang kuat antar-alumni sekolah dan komunitas UMKM sangat bermanfaat secara ekonomi karena ....',
      options: [
        'Menutup peluang kerja bagi lulusan sekolah lain',
        'Memperluas akses informasi peluang kerja dan modal sosial',
        'Menghilangkan kebutuhan terhadap keterampilan kerja nyata',
        'Memaksa setiap anggota bekerja di perusahaan yang sama',
      ],
      correctIndex: 1,
      explanation: 'Jejaring sosial yang sehat berfungsi sebagai modal sosial (social capital) yang mempercepat pertukaran informasi kerja, kolaborasi bisnis, dan dukungan sosial.',
    },
    {
      id: 'sos-q11',
      chapterId: 'sos-bab-2',
      chapterTitle: 'Permasalahan Sosial Akibat Pengelompokan Sosial',
      prompt: 'Peminggiran kelompok masyarakat rentan seperti penyandang disabilitas atau masyarakat adat dari akses pendidikan berkualitas, layanan kesehatan, dan pekerjaan layak disebut ....',
      options: [
        'Mobilitas vertikal',
        'Asimilasi budaya',
        'Eksklusi sosial',
        'Kohesi kelompok',
      ],
      correctIndex: 2,
      explanation: 'Eksklusi sosial (social exclusion) adalah proses terhalangnya individu atau kelompok tertentu untuk berpartisipasi penuh dalam kehidupan ekonomi, sosial, dan politik masyarakat.',
    },
    {
      id: 'sos-q12',
      chapterId: 'sos-bab-2',
      chapterTitle: 'Permasalahan Sosial Akibat Pengelompokan Sosial',
      prompt: 'Sikap seorang pejabat publik yang memprioritaskan anggota keluarga atau kelompok daerah asalnya saat menyeleksi kontraktor proyek pemerintah dikenal sebagai ....',
      options: [
        'Universalisme dan meritokrasi',
        'Kompetisi terbuka dan akuntabilitas',
        'Integrasi sosial dan empati publik',
        'Partikularisme dan nepotisme',
      ],
      correctIndex: 3,
      explanation: 'Mengutamakan kepentingan kerabat atau golongan sendiri di atas aturan objektif merupakan wujud partikularisme yang berujung pada praktik nepotisme.',
    },
    {
      id: 'sos-q13',
      chapterId: 'sos-bab-2',
      chapterTitle: 'Permasalahan Sosial Akibat Pengelompokan Sosial',
      prompt: 'Kemiskinan yang dialami sebagian buruh tani karena tidak memiliki akses lahan, keterbatasan kredit modal berbunga wajar, dan minimnya sekolah kejuruan di desanya termasuk kategori ....',
      options: [
        'Kemiskinan struktural',
        'Kemiskinan kultural',
        'Kemiskinan psikologis',
        'Kemiskinan sementara',
      ],
      correctIndex: 0,
      explanation: 'Kemiskinan struktural terjadi akibat ketimpangan struktur sosial, distribusi sumber daya, dan kebijakan ekonomi yang membatasi peluang kelompok miskin.',
    },
    {
      id: 'sos-q14',
      chapterId: 'sos-bab-2',
      chapterTitle: 'Permasalahan Sosial Akibat Pengelompokan Sosial',
      prompt: 'Perhatikan tabel fenomena sosial berikut untuk membedakan konsep stereotip, prasangka, dan diskriminasi.',
      questionTable: {
        title: 'Identifikasi Gejala Ketidakadilan Sosial',
        headers: ['Kasus', 'Bentuk Perilaku'],
        rows: [
          ['F1', 'Menganggap semua warga dari wilayah tertentu pasti berwatak kasar'],
          ['F2', 'Menolak menerima pelamar kerja hanya karena latar belakang suku atau gender'],
          ['F3', 'Perasaan tidak suka tanpa alasan objektif terhadap kelompok pendatang baru'],
        ],
      },
      options: [
        'F1 adalah diskriminasi dan F2 adalah prasangka',
        'F1 adalah stereotip dan F2 adalah diskriminasi',
        'F2 adalah stereotip dan F3 adalah inklusi sosial',
        'F3 adalah nepotisme dan F1 adalah meritokrasi',
      ],
      correctIndex: 1,
      explanation: 'F1 adalah generalisasi label kaku (stereotip); F2 adalah tindakan nyata membedakan perlakuan hak (diskriminasi); F3 adalah sikap antipati tanpa bukti (prasangka).',
    },
    {
      id: 'sos-q15',
      chapterId: 'sos-bab-2',
      chapterTitle: 'Permasalahan Sosial Akibat Pengelompokan Sosial',
      prompt: 'Menurut teori Asosiasi Diferensial yang dikemukakan oleh Edwin H. Sutherland, perilaku kriminal pada remaja terutama terjadi karena ....',
      options: [
        'Faktor keturunan biologis bentuk tubuh yang diwariskan orang tua',
        'Kurangnya jumlah taman hiburan di kawasan pusat perbelanjaan',
        'Proses belajar perilaku menyimpang lewat pergaulan kelompok sebaya',
        'Terlalu banyaknya mata pelajaran olahraga dan seni di sekolah',
      ],
      correctIndex: 2,
      explanation: 'Teori Differential Association menjelaskan bahwa perilaku kriminal dipelajari melalui interaksi sosial dan komunikasi intensif dalam kelompok yang membenarkan pelanggaran hukum.',
    },
    {
      id: 'sos-q16',
      chapterId: 'sos-bab-2',
      chapterTitle: 'Permasalahan Sosial Akibat Pengelompokan Sosial',
      prompt: 'Upaya pembangunan perkotaan yang menyediakan trotoar pemandu tunanetra (guiding block), jalur landai kursi roda, dan layanan penerjemah bahasa isyarat di kantor publik merupakan wujud nyata dari ....',
      options: [
        'Eksklusi sosial terstruktur',
        'Partikularisme golongan kota',
        'Segregasi wilayah perkotaan',
        'Inklusi sosial bagi difabel',
      ],
      correctIndex: 3,
      explanation: 'Menghilangkan hambatan akses fisik dan komunikasi bagi kelompok difabel adalah implementasi nyata kebijakan inklusi sosial.',
    },
    {
      id: 'sos-q17',
      chapterId: 'sos-bab-2',
      chapterTitle: 'Permasalahan Sosial Akibat Pengelompokan Sosial',
      prompt: 'Mengapa prinsip universalisme sangat dibutuhkan untuk menggantikan partikularisme dalam sistem pelayanan publik dan seleksi aparatur negara?',
      options: [
        'Karena menjamin penilaian objektif berbasis kompetensi dan aturan',
        'Karena mengizinkan pejabat memilih sanak keluarga secara tertutup',
        'Karena menghapus seluruh peraturan tertulis di lembaga pemerintah',
        'Karena hanya menerima pelamar dari kota besar berpenghasilan tinggi',
      ],
      correctIndex: 0,
      explanation: 'Universalisme memperlakukan semua warga secara setara di bawah standar objektif dan meritokrasi sehingga mencegah nepotisme dan ketidakadilan.',
    },
    {
      id: 'sos-q18',
      chapterId: 'sos-bab-2',
      chapterTitle: 'Permasalahan Sosial Akibat Pengelompokan Sosial',
      prompt: 'Konflik antara pengelola kawasan pergudangan dan serikat pekerja diselesaikan dengan menghadirkan Dinas Tenaga Kerja sebagai pihak ketiga yang berwenang menetapkan keputusan final yang wajib dipatuhi kedua belah pihak. Bentuk akomodasi tersebut adalah ....',
      options: [
        'Mediasi sukarela',
        'Arbitrasi mengikat',
        'Kompromi bilateral',
        'Toleransi pasif',
      ],
      correctIndex: 1,
      explanation: 'Arbitrasi terjadi ketika pihak ketiga berwenang menjatuhkan putusan penyelesaian konflik yang bersifat mengikat kedua belah pihak, berbeda dengan Mediasi yang penasihatnya tidak mengambil keputusan final.',
    },
    {
      id: 'sos-q19',
      chapterId: 'sos-bab-2',
      chapterTitle: 'Permasalahan Sosial Akibat Pengelompokan Sosial',
      prompt: 'Program beasiswa afirmasi bagi siswa berprestasi dari keluarga prasejahtera di daerah tertinggal paling efektif untuk memutus rantai ....',
      options: [
        'Mobilitas antargenerasi naik',
        'Kohesi sosial lintas daerah',
        'Kemiskinan struktural antargenerasi',
        'Solidaritas mekanik pedesaan',
      ],
      correctIndex: 2,
      explanation: 'Akses pendidikan tinggi lewat beasiswa afirmasi membuka peluang mobilitas sosial vertikal naik untuk memutus lingkaran kemiskinan struktural.',
    },
    {
      id: 'sos-q20',
      chapterId: 'sos-bab-2',
      chapterTitle: 'Permasalahan Sosial Akibat Pengelompokan Sosial',
      prompt: 'Dampak paling berbahaya apabila eksklusi sosial terhadap kelompok masyarakat miskin kota dibiarkan berlarut-larut tanpa solusi adalah ....',
      options: [
        'Meningkatnya kualitas layanan kesehatan dasar secara merata',
        'Berkurangnya kebutuhan ruang terbuka hijau di permukiman',
        'Terciptanya transparansi rekrutmen kerja di seluruh sektor',
        'Meningkatnya frustrasi sosial, kriminalitas, dan konflik horizontal',
      ],
      correctIndex: 3,
      explanation: 'Eksklusi sosial menciptakan rasa ketidakadilan yang tajam, memperlebar jurang sosial, dan rawan memicu kerawanan kriminalitas serta konflik sosial.',
    },
    {
      id: 'sos-q21',
      chapterId: 'sos-bab-3',
      chapterTitle: 'Penelitian Sosial Sederhana & Penanggulangan Masalah Kelompok',
      prompt: 'Teknik sosiometri yang dikembangkan oleh Jacob L. Moreno digunakan oleh peneliti sosiologi maupun guru BK di sekolah untuk ....',
      options: [
        'Memetakan pola pilihan pertemanan, pemimpin, dan anggota terisolasi',
        'Mengukur kadar kesuburan tanah pertanian warga di daerah pedesaan',
        'Menghitung indeks harga kebutuhan pokok konsumen tiap semester',
        'Menentukan nilai ambang batas kelulusan ujian nasional matematika',
      ],
      correctIndex: 0,
      explanation: 'Sosiometri menghasilkan sosiogram yang memperlihatkan siapa tokoh sentral (star), klik kecil, hingga individu yang terisolasi (isolate) dalam suatu kelompok.',
    },
    {
      id: 'sos-q22',
      chapterId: 'sos-bab-3',
      chapterTitle: 'Penelitian Sosial Sederhana & Penanggulangan Masalah Kelompok',
      prompt: 'Perbedaan pokok antara kerumunan (crowd) dengan publik sebagai bentuk kelompok semu adalah ....',
      options: [
        'Kerumunan memiliki AD/ART tertulis sedangkan publik tidak punya pemimpin',
        'Kerumunan berkumpul fisik bersama, sedangkan publik berinteraksi via media',
        'Publik selalu beranggotakan kurang dari lima orang dalam satu ruangan',
        'Kerumunan berlangsung selama puluhan tahun dalam satu organisasi resmi',
      ],
      correctIndex: 1,
      explanation: 'Kerumunan hadir secara fisik di tempat yang sama secara sementara, sedangkan publik terhubung tidak langsung lewat media massa atau media sosial.',
    },
    {
      id: 'sos-q23',
      chapterId: 'sos-bab-3',
      chapterTitle: 'Penelitian Sosial Sederhana & Penanggulangan Masalah Kelompok',
      prompt: 'Ketika melakukan wawancara mendalam kepada warga terdampak penggusuran untuk memahami permasalahan sosial secara objektif, peneliti sosiologi harus bersikap ....',
      options: [
        'Menyalahkan responden atas kesulitan ekonomi yang dialaminya',
        'Mengubah jawaban responden agar cocok dengan dugaan pribadi',
        'Netral, empatik, dan menjaga kerahasiaan identitas informan',
        'Memotong pembicaraan responden sebelum selesai bercerita',
      ],
      correctIndex: 2,
      explanation: 'Etika penelitian sosial mewajibkan peneliti bersikap objektif/bebas nilai (value-free dalam pengumpulan data), empatik, serta melindungi privasi informan.',
    },
    {
      id: 'sos-q24',
      chapterId: 'sos-bab-3',
      chapterTitle: 'Penelitian Sosial Sederhana & Penanggulangan Masalah Kelompok',
      prompt: 'Strategi pemberdayaan masyarakat miskin yang bersifat berkelanjutan dibandingkan sekadar pemberian bantuan tunai sesaat adalah ....',
      options: [
        'Melarang warga menjual hasil kerajinannya ke luar kecamatan',
        'Mengurangi jumlah sekolah menengah kejuruan di wilayah pinggiran',
        'Mewajibkan seluruh penduduk bekerja tanpa upah di proyek kota',
        'Memberikan pelatihan keterampilan, akses permodalan, dan pendampingan',
      ],
      correctIndex: 3,
      explanation: 'Pemberdayaan sejati membangun kemandirian kapasitas manusia melalui peningkatan skill, akses modal UMKM, dan pendampingan pasar.',
    },
    {
      id: 'sos-q25',
      chapterId: 'sos-bab-3',
      chapterTitle: 'Penelitian Sosial Sederhana & Penanggulangan Masalah Kelompok',
      prompt: 'Masyarakat Desa Balongdowo Sidoarjo bersatu padu karena nelayan kupang membutuhkan pedagang pasar, buruh pengolah membutuhkan nelayan, dan pemilik perahu bekerja sama dengan bengkel mesin. Persatuan masyarakat yang terbentuk akibat saling ketergantungan peran ekonomi tersebut merupakan ....',
      options: [
        'Integrasi fungsional antarkelompok',
        'Integrasi koersif berbasis paksaan',
        'Segregasi wilayah menurut pekerjaan',
        'Eksklusi sosial terhadap pedagang pasar',
      ],
      correctIndex: 0,
      explanation: 'Integrasi fungsional terjadi karena adanya saling ketergantungan fungsi atau pembagian peran sosial-ekonomi di dalam masyarakat.',
    },
    {
      id: 'sos-q26',
      chapterId: 'sos-bab-3',
      chapterTitle: 'Penelitian Sosial Sederhana & Penanggulangan Masalah Kelompok',
      prompt: 'Dalam peta sosiogram kelas XI IPS, Rina tampak hanya bertukar pilihan dengan dua teman terdekatnya saja dan menolak berinteraksi dengan kelompok lain. Fenomena mikro dalam kelompok ini disebut ....',
      options: [
        'Publik digital',
        'Klik (clique) eksklusif',
        'Patembayan terbuka',
        'Solidaritas organik luas',
      ],
      correctIndex: 1,
      explanation: 'Klik (clique) adalah sub-kelompok kecil yang sangat tertutup dalam kelompok besar dengan interaksi terbatas di antara anggotanya saja.',
    },
    {
      id: 'sos-q27',
      chapterId: 'sos-bab-3',
      chapterTitle: 'Penelitian Sosial Sederhana & Penanggulangan Masalah Kelompok',
      prompt: 'Perhatikan tabel data observasi masalah sosial kelas XI berikut ini untuk memilih rekomendasi penelitian tindakan yang paling tepat.',
      questionTable: {
        title: 'Temuan Mini Riset Lingkungan Sekolah & Sekitar',
        headers: ['Temuan', 'Data Lapangan', 'Gejala Sosiologis'],
        rows: [
          ['T1', 'Siswa baru dari desa sering makan sendirian di sudut kantin', 'Hambatan adaptasi & gejala eksklusi ringan'],
          ['T2', 'Lomba antarkelas kerap berakhir saling ejek di grup obrolan', 'Fanatisme in-group berlebihan'],
          ['T3', 'Warga sekitar sekolah kesulitan memasarkan produk keripik singkong', 'Keterbatasan jejaring sosial & akses pasar'],
        ],
      },
      options: [
        'Menghapus seluruh kegiatan lomba antarkelas secara permanen',
        'Melarang siswa baru makan di area kantin sekolah',
        'Mengadakan program mentor sebaya, dialog sportivitas, dan lapak digital UMKM',
        'Mengganti seluruh menu kantin dengan makanan impor mahal',
      ],
      correctIndex: 2,
      explanation: 'Temuan T1 diatasi lewat program mentor sebaya (inklusi), T2 lewat edukasi sportivitas lintas kelompok, dan T3 lewat penguatan jejaring pemasaran UMKM.',
    },
    {
      id: 'sos-q28',
      chapterId: 'sos-bab-3',
      chapterTitle: 'Penelitian Sosial Sederhana & Penanggulangan Masalah Kelompok',
      prompt: 'Kegiatan kerja bakti membersihkan saluran air secara rutin setiap bulan oleh warga lintas suku dan agama di sebuah komplek perumahan mencerminkan penguatan ....',
      options: [
        'Eksklusi sosial antar-RT',
        'Nepotisme lingkungan tempat tinggal',
        'Konflik laten kelas sosial',
        'Modal sosial dan integrasi lintas kelompok',
      ],
      correctIndex: 3,
      explanation: 'Gotong royong lintas identitas membangun rasa percaya (trust), norma kebersamaan, dan jaringan kerja sama yang disebut modal sosial (social capital).',
    },
    {
      id: 'sos-q29',
      chapterId: 'sos-bab-3',
      chapterTitle: 'Penelitian Sosial Sederhana & Penanggulangan Masalah Kelompok',
      prompt: 'Contoh kelompok semu jenis kerumunan panik (panic crowd) dalam kehidupan masyarakat adalah ....',
      options: [
        'Penonton berhamburan keluar gedung bioskop saat alarm kebakaran berbunyi',
        'Anggota koperasi tani berkumpul menghadiri Rapat Anggota Tahunan',
        'Warganet membaca berita kenaikan tarif tol di portal berita pagi',
        'Tim peneliti sosiologi mewawancarai kepala desa di balai warga',
      ],
      correctIndex: 0,
      explanation: 'Panic crowd adalah kerumunan orang-orang yang bersama-sama berusaha menyelamatkan diri secara spontan akibat kepanikan terhadap bahaya mendadak.',
    },
    {
      id: 'sos-q30',
      chapterId: 'sos-bab-3',
      chapterTitle: 'Penelitian Sosial Sederhana & Penanggulangan Masalah Kelompok',
      prompt: 'Tujuan akhir mempelajari sosiologi kelompok dan permasalahan sosial bagi pelajar Kelas 11 IPS adalah menumbuhkan kepekaan sosial agar mampu ....',
      options: [
        'Mempertajam batas in-group dan out-group di lingkungan sekitar',
        'Berperan aktif membangun masyarakat inklusif, adil, dan harmonis',
        'Menilai budaya masyarakat lain memakai standar kelompok sendiri',
        'Menghindari interaksi dengan kelompok masyarakat berpenghasilan berbeda',
      ],
      correctIndex: 1,
      explanation: 'Pembelajaran sosiologi bertujuan membekali siswa berpikir kritis terhadap ketimpangan sekaligus menjadi agen inklusi sosial dan keadilan di tengah masyarakat.',
    },
  ],
};
