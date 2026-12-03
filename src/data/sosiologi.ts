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
  bookRef: 'Joan Hesti Gita Purwasih & Seli Septiana Pratiwi — Sosiologi SMA/MA Kelas XI (Edisi Revisi Kemendikdasmen · TA 2026–2027)',
  description:
    'Mempelajari Kelompok Sosial dalam Masyarakat (Merton, Soekanto, Tönnies, Cooley, Sumner, Durkheim), Permasalahan Sosial Akibat Pengelompokan Sosial (Eksklusi, Partikularisme, Kemiskinan, Kriminalitas, Nepotisme), serta Konflik Sosial, Kekerasan (Galtung), Akomodasi, Sosiometri, dan Integrasi Sosial.',
  chapters: [
    {
      id: 'sos-bab-1',
      number: 1,
      title: 'Kelompok Sosial dalam Masyarakat',
      illustrationId: 'sos-kelompok-sosial',
      summary:
        'Kelompok sosial lahir dari kesadaran bersama dan interaksi berstruktur (Soekanto & Merton), terklasifikasi menurut ikatan sosial serta bergerak dinamis lewat kepemimpinan, konformitas, dan jejaring.',
      readingPassage: {
        title: 'Teks Kasus Acuan: "Jejaring Paguyuban & Kelompok Kepentingan di Kawasan Industri"',
        source: 'Adaptasi Buku Sosiologi Kelas XI Edisi Revisi Kemendikdasmen (Joan Hesti G.P. & Seli S.P.)',
        excerpt:
          'Di kawasan penyangga industri seperti Sidoarjo, seorang pekerja dapat tergabung serentak dalam beberapa kelompok sosial: ikatan keluarga besar (Gemeinschaft by blood), paguyuban warga RT perumahan (Gemeinschaft of place), serta serikat pekerja pabrik yang diikat oleh kontrak kerja dan tujuan upah layak (Gesellschaft).',
      },
      visualTables: [
        {
          title: 'Klasifikasi Kelompok Sosial Menurut Para Tokoh Sosiologi',
          headers: ['Tokoh & Tipologi', 'Pengertian & Ciri-ciri Pembagian', 'Contoh Nyata'],
          rows: [
            [
              'Ferdinand Tönnies:\nGemeinschaft vs Gesellschaft',
              'Perbedaan:\n1. Gemeinschaft (Paguyuban): ikatan batin alami -> by blood (darah), of place (tempat), of mind (jiwa)\n2. Gesellschaft (Patembayan): ikatan lahiriah sementara berdasar kontrak rasional',
              'Contoh:\nKeluarga/RT desa (Paguyuban) vs Serikat buruh/PT (Patembayan).',
            ],
            [
              'Charles H. Cooley:\nPrimer vs Sekunder',
              'Perbedaan:\n1. Primer: tatap muka akrab, intim, personal\n2. Sekunder: formal, impersonal, berorientasi tujuan',
              'Contoh:\nSahabat karib (Primer) vs Asosiasi profesi (Sekunder).',
            ],
            [
              'W.G. Sumner:\nIn-Group vs Out-Group',
              'Perbedaan:\n1. In-Group: kelompok "kami" berlandas simpati & solidaritas\n2. Out-Group: kelompok luar "mereka" yang memicu sikap etnosentris jika ekstrem',
              'Contoh:\nSuporter fanatik klub (in-group) vs suporter tim lawan (out-group).',
            ],
            [
              'Merton & Durkheim:\nAcuan & Solidaritas',
              'Pembagian:\n1. Merton: Membership (anggota resmi) vs Reference (kelompok panutan)\n2. Durkheim: Mekanik (desa seragam, hukum represif) vs Organik (kota spesialisasi kerja, hukum restitutif)',
              'Contoh:\nSiswa meniru gaya mahasiswa PTN = Reference Group.',
            ],
          ],
        },
        {
          title: 'Tabel Hakikat, Syarat Kelompok & Dinamika Kelompok Sosial',
          headers: ['Konsep Kelompok', 'Pengertian & Unsur Utama', 'Peran / Kunci Ulangan'],
          rows: [
            [
              'Syarat Kelompok\n(Soekanto & Merton)',
              'Syarat Soekanto:\n1. Sadar menjadi bagian kelompok\n2. Hubungan timbal balik\n3. Faktor pengikat & struktur kaidah\nKriteria Merton:\nPola interaksi ajek, mengaku anggota, dan diakui pihak luar',
              'Kunci:\nOrang antre di halte tanpa kesadaran = bukan kelompok sosial.',
            ],
            [
              'Kepemimpinan Kelompok',
              'Tiga Gaya:\n1. Otoriter: komando sepihak pemimpin\n2. Demokratis: musyawarah & partisipatif\n3. Laissez-faire: kebebasan penuh tanpa arahan',
              'Kunci:\nGaya demokratis menjaga kohesi kelompok jangka panjang.',
            ],
            [
              'Konformitas &\nJejaring Sosial',
              'Pengertian:\n1. Konformitas: penyesuaian sikap mengikuti norma kelompok\n2. Jejaring Sosial: peta relasi simpul (nodes) & ikatan (ties)',
              'Kunci:\nTekanan teman sebaya mendorong konformitas positif maupun negatif.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Syarat Kelompok Sosial (Soekanto & Merton)',
          detail:
            'Kriteria Pembentuk:\n1. Soerjono Soekanto: kesadaran keanggotaan, interaksi timbal balik, pengikat bersama, berstruktur, dan berkaidah\n2. Robert K. Merton: interaksi ajek, mengaku sebagai anggota, dan diakui oleh pihak luar kelompok',
        },
        {
          heading: 'Gemeinschaft vs Gesellschaft (Tönnies)',
          detail:
            'Perbedaan:\n1. Gemeinschaft (Paguyuban): ikatan batin kekal -> by blood (sedarah), of place (tempat), of mind (ideologi/jiwa)\n2. Gesellschaft (Patembayan): ikatan lahiriah sementara berbasis kontrak ekonomi/kerja',
        },
        {
          heading: 'Primer–Sekunder (Cooley) & In–Out Group (Sumner)',
          detail:
            'Klasifikasi:\n1. Primer: akrab, tatap muka, emosional vs Sekunder: formal, impersonal\n2. In-Group: solidaritas "kami" vs Out-Group: pandangan luar "mereka" yang berisiko memicu etnosentrisme',
        },
        {
          heading: 'Membership vs Reference & Solidaritas Durkheim',
          detail:
            'Klasifikasi:\n1. Merton: Membership (anggota resmi) vs Reference (kelompok panutan walau bukan anggota)\n2. Durkheim: Solidaritas Mekanik (desa homogen, hukum represif) vs Organik (kota terspesialisasi, hukum restitutif)',
        },
        {
          heading: 'Dinamika Kelompok: Kepemimpinan, Konformitas & Jejaring',
          detail:
            'Faktor Pengubah:\n1. Gaya kepemimpinan (demokratis, otoriter, laissez-faire)\n2. Konformitas terhadap norma sebaya\n3. Perluasan jejaring sosial melalui simpul (nodes) dan ikatan (ties)',
        },
      ],
      companionNotes: [
        'Bekal Sidoarjo: Paguyuban perajin tas Tanggulangin dan petambak bandeng Sedati memadukan ikatan paguyuban daerah dengan jejaring usaha.',
        'Ingat Sumner: In-group = "kami"; Out-group = "mereka" yang berpotensi memicu etnosentrisme jika berlebihan.',
      ],
      examples: [
        {
          title: 'Tiga Tipe Paguyuban (Gemeinschaft)',
          caseText: 'Ikatan perantau Minang sekampung disebut apa dibanding ikatan semarga keturunan?',
          sasKey: 'Perantau sedaerah = Gemeinschaft of Place; ikatan marga darah = Gemeinschaft by Blood.',
        },
        {
          title: 'Reference Group pada Pelajar',
          caseText: 'Siswa kelas XI meniru kedisiplinan belajar mahasiswa Hukum UI meski belum berkuliah di sana.',
          sasKey: 'Mahasiswa Hukum tersebut berperan sebagai Reference Group (kelompok acuan).',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 1',
      goldenRuleText:
        'Tönnies: Paguyuban (batin) vs Patembayan (kontrak) | Durkheim: Mekanik (desa) vs Organik (kota) | Dinamika = Kepemimpinan, Konformitas, Jejaring.',
    },
    {
      id: 'sos-bab-2',
      number: 2,
      title: 'Permasalahan Sosial, Konflik & Bentuk Akomodasi',
      illustrationId: 'sos-permasalahan-eksklusi',
      summary:
        'Pengelompokan sosial yang disertai partikularisme memicu eksklusi sosial, kemiskinan struktural, kriminalitas, nepotisme, serta konflik dan kekerasan (Coser, Dahrendorf, Galtung) yang menuntut penyelesaian akomodatif.',
      readingPassage: {
        title: 'Bacaan Studi Kasus: "Partikularisme vs Universalisme dalam Layanan Publik"',
        source: 'Buku Paket Sosiologi Kelas XI Edisi Revisi Kemendikdasmen',
        excerpt:
          'Ketika pengelola proyek publik memilih kontraktor hanya karena hubungan keluarga (nepotisme) atau asal golongan yang sama tanpa seleksi terbuka, ia sedang mempraktikkan partikularisme. Akibatnya, pelaku usaha kompeten tersisih, kualitas layanan menurun, dan kelompok rentan mengalami eksklusi sosial dari manfaat pembangunan.',
      },
      visualTables: [
        {
          title: 'Matriks Masalah Sosial, Konflik (Coser/Dahrendorf) & Kekerasan (Galtung)',
          headers: ['Masalah / Teori', 'Pengertian, Jenis & Akar Masalah', 'Solusi / Kunci Ulangan'],
          rows: [
            [
              'Partikularisme,\nNepotisme & Eksklusi',
              'Perbedaan:\n1. Partikularisme: utamakan golongan sendiri di atas aturan umum (picu nepotisme)\n2. Eksklusi Sosial: peminggiran kelompok rentan dari pendidikan, kerja & politik',
              'Solusi:\nUniversalisme (meritokrasi adil) dan Inklusi Sosial (akses difabel & beasiswa).',
            ],
            [
              'Kemiskinan Struktural\nvs Kultural',
              'Perbedaan:\n1. Struktural: akibat sistem, kebijakan & akses modal tidak adil\n2. Kultural: akibat sikap mental pasrah/apatis turun-temurun',
              'Solusi:\nAfirmasi akses modal/pelatihan kerja & penguatan etos kerja.',
            ],
            [
              'Kriminalitas, Stereotip\n& Prasangka',
              'Proses:\n1. Sutherland (Asosiasi Diferensial): kejahatan dipelajari lewat interaksi sebaya\n2. Stereotip (pelabelan) -> Prasangka -> Diskriminasi nyata',
              'Solusi:\nPendampingan lingkungan sebaya sehat & penegakan hukum setara.',
            ],
            [
              'Teori Konflik &\nSegitiga Galtung',
              'Konsep Inti:\n1. Coser: konflik realistis (tujuan jelas) vs non-realistis (pelampiasan)\n2. Dahrendorf: konflik kelas wewenang (penguasa vs dikuasai)\n3. Johan Galtung: Kekerasan Langsung (fisik), Struktural (ketimpangan sistem), Kultural (pembenaran adat)',
              'Kunci:\nSegitiga Galtung menjelaskan kekerasan fisik berakar pada sistem & budaya.',
            ],
          ],
        },
        {
          title: 'Tabel 5 Bentuk Akomodasi Penyelesaian Konflik Antarkelompok',
          headers: ['Bentuk Akomodasi', 'Pengertian & Mekanisme', 'Contoh Konflik'],
          rows: [
            [
              'Mediasi',
              'Pengertian:\nPerundingan damai dibantu penasihat netral.\nCiri:\nMediator hanya memberi saran; putusan TIDAK mengikat.',
              'Contoh:\nGuru BK memediasi perselisihan dua kelompok siswa.',
            ],
            [
              'Arbitrasi',
              'Pengertian:\nPenyelesaian lewat wasit/pihak ketiga.\nCiri:\nArbitrator menjatuhkan putusan MENGIKAT yang wajib ditaati kedua pihak.',
              'Contoh:\nBANI atau Disnaker memutus sengketa upah buruh-pabrik.',
            ],
            [
              'Konsiliasi',
              'Pengertian:\nPertemuan mempertemukan keinginan pihak bersengketa melalui lembaga resmi/komisi tetap.',
              'Contoh:\nKomisi tetap mempertemukan warga terdampak dan pihak perusahaan.',
            ],
            [
              'Kompromi &\nAdjudikasi',
              'Perbedaan:\n1. Kompromi: kedua pihak saling mengurangi tuntutan tanpa wasit\n2. Adjudikasi: penyelesaian lewat jalur resmi hakim pengadilan',
              'Contoh:\nGugatan sengketa di Pengadilan Negeri atau PTUN (Adjudikasi).',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Partikularisme vs Universalisme & Nepotisme',
          detail:
            'Perbedaan:\n1. Partikularisme: mengutamakan golongan/kerabat sendiri sehingga menyuburkan nepotisme\n2. Universalisme: menegakkan aturan objektif tanpa pandang bulu berbasis meritokrasi',
        },
        {
          heading: 'Eksklusi Sosial & Kemiskinan Struktural vs Kultural',
          detail:
            'Konsep Inti:\n1. Eksklusi Sosial: peminggiran difabel/warga miskin dari layanan dasar; diatasi dengan Inklusi Sosial\n2. Kemiskinan Struktural (sistem timpang) vs Kemiskinan Kultural (sikap pasrah)',
        },
        {
          heading: 'Kriminalitas (Sutherland), Stereotip & Prasangka',
          detail:
            'Mekanisme:\n1. Edwin H. Sutherland: perilaku kriminal dipelajari melalui asosiasi diferensial kelompok sebaya\n2. Rantai diskriminasi: Stereotip (pelabelan) -> Prasangka (sikap negatif) -> Diskriminasi (tindakan)',
        },
        {
          heading: 'Konflik Sosial (Coser, Dahrendorf) & Kekerasan Galtung (CP/ATP)',
          detail:
            'Klasifikasi:\n1. Lewis Coser: Konflik Realistis (kecewa tuntutan nyata) vs Non-Realistis (pelampiasan kebencian)\n2. Johan Galtung: Kekerasan Langsung (fisik/verbal), Struktural (sistem tak adil), dan Kultural (ideologi/adat pembenar)',
        },
        {
          heading: 'Lima Bentuk Akomodasi Konflik',
          detail:
            'Perbedaan:\n1. Mediasi: pihak ketiga memberi saran TIDAK mengikat\n2. Arbitrasi: pihak ketiga memberi putusan MENGIKAT\n3. Konsiliasi: lembaga mempertemukan kedua pihak\n4. Kompromi: saling mengurangi tuntutan\n5. Adjudikasi: putusan hakim di pengadilan',
        },
      ],
      companionNotes: [
        'Studi Sidoarjo: Warga terdampak alih fungsi lahan industri atau lumpur Porong butuh kebijakan inklusi sosial agar terhindar dari kemiskinan struktural.',
        'Bedakan cepat: Mediator = saran tidak mengikat; Arbitrator = putusan mengikat; Adjudikasi = jalur hakim pengadilan.',
      ],
      examples: [
        {
          title: 'Nepotisme vs Meritokrasi',
          caseText: 'Kepala divisi meloloskan keponakannya sebagai pegawai walau skor tesnya terendah.',
          sasKey: 'Praktik Partikularisme berupa Nepotisme yang mencederai keadilan dan meritokrasi.',
        },
        {
          title: 'Inklusi Sosial di Sekolah',
          caseText: 'Sekolah membangun ramp kursi roda, menyediakan buku braille, dan membuka OSIS bagi siswa difabel.',
          sasKey: 'Langkah nyata Inklusi Sosial menghapus hambatan partisipasi kelompok difabel.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 2',
      goldenRuleText:
        'Partikularisme -> Nepotisme & Eksklusi | Galtung: Langsung-Struktural-Kultural | Mediasi (tak mengikat) vs Arbitrasi (mengikat) vs Adjudikasi (pengadilan).',
    },
    {
      id: 'sos-bab-3',
      number: 3,
      title: 'Penelitian Sosial Sederhana, Integrasi & Reintegrasi Sosial',
      illustrationId: 'sos-penelitian-inklusi',
      summary:
        'Sosiolog memetakan kohesi dan isolasi kelompok memakai sosiometri Moreno, membedakan kelompok teratur dari kerumunan/publik, serta merancang integrasi–reintegrasi sosial dan riset partisipatif.',
      readingPassage: {
        title: 'Panduan Analisis Lapangan: "Memetakan Kohesi Kelas Melalui Sosiometri Moreno"',
        source: 'Adaptasi Bab Penelitian Sosial Buku Sosiologi Kelas XI Edisi Revisi Kemendikdasmen',
        excerpt:
          'Dalam kegiatan proyek P5 SMA, guru meminta setiap siswa menuliskan dua teman yang paling nyaman diajak berdiskusi. Pemetaan panah pilihan tersebut menghasilkan sosiogram yang memperlihatkan simpul bintang (star) yang paling banyak dipilih sekaligus siswa yang terisolasi (isolate) sehingga sekolah dapat merancang kelompok inklusif.',
      },
      visualTables: [
        {
          title: 'Perbandingan Kelompok Sosial Teratur vs Kelompok Semu (Kerumunan & Publik)',
          headers: ['Kategori Kelompok', 'Pengertian & Struktur Ikatan', 'Contoh Lapangan'],
          rows: [
            [
              'Kelompok Sosial\nTeratur',
              'Ciri-ciri:\n1. Memiliki struktur peran, norma, dan tujuan bersama\n2. Interaksi terpola serta berlangsung jangka panjang',
              'Contoh:\nOSIS, paguyuban tani, serikat guru.',
            ],
            [
              'Kerumunan (Crowd)',
              'Ciri-ciri:\n1. Kumpulan fisik spontan di satu lokasi karena pusat perhatian sesaat\n2. Tanpa struktur mapan; bubar saat fokus berakhir',
              'Contoh:\nPenonton kecelakaan jalan, antrean konser.',
            ],
            [
              'Publik',
              'Ciri-ciri:\n1. Berinteraksi tidak langsung melalui media (berita/medsos)\n2. Tidak berkumpul fisik; opini fluktuatif mengikuti isu',
              'Contoh:\nPembaca portal berita daring, pemirsa TV.',
            ],
          ],
        },
        {
          title: 'Tabel Sosiometri Moreno, Integrasi–Reintegrasi & Prosedur Riset Sosial',
          headers: ['Konsep / Tahap', 'Pengertian & Unsur Inti', 'Penerapan / Kunci Ulangan'],
          rows: [
            [
              'Sosiometri\n(Jacob L. Moreno)',
              'Konsep:\nTeknik memetakan relasi ketertarikan & penolakan dalam sosiogram.\nPosisi:\n1. Star: simpul paling banyak dipilih\n2. Isolate: anggota yang tidak dipilih sama sekali',
              'Tindak Lanjut:\nIsolate dirangkul lewat proyek kelompok lintas kelas.',
            ],
            [
              'Integrasi Sosial &\nReintegrasi Sosial',
              'Tiga Bentuk Integrasi:\n1. Normatif: kesamaan nilai/norma (Pancasila)\n2. Fungsional: saling butuh antarprofesi\n3. Koersif: paksaan pihak berkuasa\nReintegrasi:\nMembangun ulang norma & kepercayaan pascakonflik',
              'Contoh:\nKetergantungan petani–pedagang–sopir = Integrasi Fungsional.',
            ],
            [
              'Kohesi &\nPemberdayaan',
              'Perbedaan:\n1. Kohesi Sosial: mempererat percaya diri lintas kelompok\n2. Pemberdayaan: memberi pelatihan & modal mandiri (bukan bantuan karitas sesaat)',
              'Kunci:\nPelatihan vokasi lebih berkelanjutan daripada santunan konsumtif.',
            ],
            [
              'Alur Penelitian\nSosial Sederhana',
              'Urutan Tahap:\n1. Merumuskan masalah\n2. Kajian pustaka\n3. Kumpul data (Observasi/Wawancara/Angket)\n4. Analisis data\n5. Penulisan laporan',
              'Kunci:\nObservasi partisipatif cocok memotret pola interaksi harian.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Sosiometri Jacob L. Moreno (Star vs Isolate)',
          detail:
            'Fungsi & Simpul:\n1. Memetakan pola pilihan dan penolakan anggota kelompok dalam grafik sosiogram\n2. Star = tokoh sentral paling banyak dipilih\n3. Isolate = anggota terpinggir yang tidak mendapat pilihan',
        },
        {
          heading: 'Kelompok Teratur vs Kerumunan & Publik',
          detail:
            'Perbedaan:\n1. Kelompok Teratur: berstruktur norma dan berkesinambungan\n2. Kerumunan (Crowd): berkumpul fisik spontan sementara\n3. Publik: berinteraksi jarak jauh lewat media tanpa tatap muka fisik',
        },
        {
          heading: 'Kohesi Sosial & Pemberdayaan Berkelanjutan',
          detail:
            'Fokus Program:\n1. Kohesi Sosial merawat persatuan lintas kelompok tanpa menghapus identitas\n2. Pemberdayaan membangun kapasitas ekonomi/pendidikan jangka panjang, bukan bantuan karitas sesaat',
        },
        {
          heading: 'Integrasi (Normatif–Fungsional–Koersif) & Reintegrasi Sosial',
          detail:
            'Bentuk & Pemulihan:\n1. Normatif: berdasar kesepakatan norma bersama\n2. Fungsional: berdasar saling ketergantungan pembagian kerja\n3. Koersif: berdasar paksaan penguasa\n4. Reintegrasi: memulihkan kembali tatanan norma & relasi warga pascakonflik',
        },
        {
          heading: 'Alur Penelitian Sosial Sederhana',
          detail:
            'Tahapan Ilmiah:\n1. Rumusan masalah\n2. Kajian pustaka\n3. Pengumpulan data (observasi, wawancara, angket)\n4. Analisis data\n5. Laporan penelitian sosial',
        },
      ],
      companionNotes: [
        'Contoh Sidoarjo: Penonton Lelang Bandeng Alun-alun termasuk Kerumunan (crowd), sedangkan Forum UMKM Sidoarjo adalah Kelompok Teratur.',
        'Dalam sosiometri, siswa "isolate" adalah sinyal perlunya kolaborasi inklusif agar tidak mengalami eksklusi.',
      ],
      examples: [
        {
          title: 'Membaca Sosiogram Kelas',
          caseText: 'Satu siswa tidak mendapat satu pun panah pilihan diskusi teman di kelas.',
          sasKey: 'Posisi tersebut adalah Isolate yang perlu dirangkul lewat kerja kelompok kolaboratif.',
        },
        {
          title: 'Publik vs Kerumunan',
          caseText: 'Ribuan pembaca di berbagai kota mengomentari isu transportasi di portal berita daring.',
          sasKey: 'Karena berinteraksi tidak langsung via media tanpa kumpul fisik, disebut Publik.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 3',
      goldenRuleText:
        'Kerumunan (fisik sesaat) vs Publik (via media) | Sosiometri: Star vs Isolate | Integrasi: Normatif (norma), Fungsional (saling butuh), Koersif (paksa).',
    },
  ],
  quickReviewPoints: [
    'Tönnies membagi kelompok menjadi Gemeinschaft (darah, tempat, jiwa) dan Gesellschaft (kontrak rasional).',
    'Durkheim membedakan solidaritas mekanik (desa homogen) dan solidaritas organik (kota pembagian kerja kompleks).',
    'Merton membedakan Membership Group (anggota resmi) dan Reference Group (kelompok panutan); dinamika dipengaruhi kepemimpinan, konformitas, dan jejaring.',
    'Partikularisme menyuburkan nepotisme dan eksklusi sosial; diatasi dengan universalisme, meritokrasi, dan inklusi sosial.',
    'Galtung membagi kekerasan menjadi langsung, struktural, dan kultural; akomodasi konflik meliputi mediasi, arbitrasi, konsiliasi, kompromi, dan adjudikasi.',
    'Kerumunan berkumpul fisik sementara, Publik berinteraksi lewat media, sosiometri memetakan Star & Isolate, dan reintegrasi memulihkan pascakonflik.',
  ],
  coreRules: [
    { title: '3 Tipe Gemeinschaft', formula: 'By Blood (darah) | Of Place (tempat) | Of Mind (jiwa/ideologi)' },
    { title: 'Solidaritas & Kekerasan', formula: 'Mekanik vs Organik | Galtung: Langsung-Struktural-Kultural' },
    { title: 'Akomodasi Konflik', formula: 'Mediasi (saran) | Arbitrasi (mengikat) | Adjudikasi (pengadilan)' },
    { title: 'Kelompok Semu & Integrasi', formula: 'Kerumunan (fisik) vs Publik (media) | Normatif-Fungsional-Koersif' },
  ],
  sasTips: [
    'Hafal pasangan tokoh: Tönnies (Gemeinschaft/Gesellschaft), Cooley (Primer/Sekunder), Sumner (In/Out-Group), Durkheim (Mekanik/Organik), Moreno (Sosiometri), Galtung (Kekerasan).',
    'Bedakan kemiskinan kultural (sikap pasrah) vs struktural (kebijakan & akses sumber daya timpang).',
    'Pada soal sengketa, bedakan Mediasi (pihak ketiga hanya saran) dengan Arbitrasi (pihak ketiga memutus mengikat).',
    'Cek kata kunci interaksi: kumpul fisik sesaat = Kerumunan; diskusi lewat media = Publik.',
  ],
  officialSources: [
    {
      title: 'Sosiologi untuk SMA/MA Kelas XI (Edisi Revisi)',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Joan Hesti Gita Purwasih & Seli Septiana Pratiwi)',
      description: 'Buku siswa resmi Edisi Revisi Kurikulum Merdeka (TA 2026–2027) mencakup Kelompok Sosial, Masalah Sosial, Konflik, Kekerasan, dan Integrasi.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Zenius Education — Rangkuman Sosiologi SMA Kelas 11',
      publisher: 'Zenius.net',
      description: 'Penjelasan jelas klasifikasi kelompok sosial, teori konflik, kekerasan Galtung, dan sosiometri.',
      url: 'https://www.zenius.net',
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
