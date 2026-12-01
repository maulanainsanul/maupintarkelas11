import type { Subject } from '../types';

export const bjawaSubject: Subject = {
  id: 'bjawa-11',
  code: 'BJW-11',
  name: 'Bahasa Jawa (Muatan Lokal Jatim)',
  shortName: 'B. Jawa',
  category: 'Muatan Lokal Jatim',
  audioLang: 'id-ID',
  texture: 'mc-tex-amber',
  accentHex: '#8c5a18',
  bookRef:
    'Tim Penyusun Dindik Jatim — Sastri Basa Kanggo SMA/SMK/MA Kelas XI (Dinas Pendidikan Provinsi Jawa Timur)',
  description:
    'Muatan lokal wajib SMA di Sidoarjo dan Jawa Timur berdasarkan buku Sastri Basa Kelas XI: menganalisis struktur lair-batin Geguritan, menerapkan Unggah-Ungguh Basa & Sesorah (pidato), mengkaji Cerkak bermuatan budaya lokal, serta menulis Aksara Jawa (Murda, Rekan, dan Swara).',
  chapters: [
    {
      id: 'bjawa-bab-1',
      number: 1,
      title: 'Geguritan (Puisi Jawa Gagrag Anyar): Struktur Lair, Batin & Teknik Maca',
      illustrationId: 'bjawa-geguritan',
      summary:
        'Geguritan minangka puisi Jawa modern kang ora kaiket guru gatra, guru wilangan, lan guru lagu, nanging ngutamakake endahing basa (purwakanthi, lelewane basa), panyitra, sarta amanat moral.',
      readingPassage: {
        title: 'Kutipan Geguritan: "Kali Porong ing Wayah Esuk"',
        source: 'Adaptasi Model Pembelajaran Geguritan Buku Sastri Basa Kelas XI (Konteks Delta Sidoarjo)',
        excerpt:
          'Banyu bening mili ngliwati tanggul tuwa,\nNggawa pangarep-arep para among tani tambak ing pesisir wetan.\nSwara angin esuk ngelus godhong pring ori,\nNgelingake ati supaya tansah syukur lan ngreksa bumi delta.\nAja nganti lali marang asal-usul lan budi pekerti luhur.',
      },
      numberedPoints: [
        {
          heading: 'Pangerten Geguritan Gagrag Anyar vs Tembang Macapat',
          detail:
            'Berbeda dari tembang macapat (gagrag lawas) yang terikat ketat oleh guru gatra (jumlah baris), guru wilangan (jumlah suku kata), dan guru lagu (rima akhir vokal), geguritan bersifat bebas bentuknya namun tetap menjaga kepadatan makna dan keindahannya.',
        },
        {
          heading: 'Struktur Lair (Fisik) Geguritan',
          detail:
            'Mencakup (1) Tipografi (tampilan tata letak bait), (2) Diksi/Pamilihing Tembung (kata entar/kiasan, saroja/dua kata sinonim, garba/gabungan), (3) Imaji/Panyitra (penglihatan, pendengaran, perabaan), (4) Lelewane Basa (majas pepindhan, personifikasi), dan (5) Purwakanthi.',
        },
        {
          heading: 'Tiga Jenis Purwakanthi (Rima dan Aliterasi Jawa)',
          detail:
            'Purwakanthi guru swara mengulang bunyi vokal (contoh: ana dina ana upa), purwakanthi guru sastra mengulang konsonan (contoh: tata titi tentrem), dan purwakanthi guru basa/lumaksita mengulang kata pada akhir baris menjadi awal baris berikutnya.',
        },
        {
          heading: 'Struktur Batin Geguritan',
          detail:
            'Mencakup (1) Tema (gagasan pokok puisi), (2) Rasa/Wirasa (sikap batin panggurit terhadap objek, misal sedih, bangga, prihatin), (3) Nada (sikap panggurit kepada pembaca, misal menasihati atau mengajak), dan (4) Amanat/Pitutur Luhur.',
        },
        {
          heading: '4 Teknik Dasar Maca Geguritan (Wicara, Wirama, Wirasa, Wiraga)',
          detail:
            'Pembacaan geguritan dinilai lewat Wicara (kejelasan vokal/pelafalan d/dh, t/th), Wirama (intonasi, jeda, cepat-lambat tempo), Wirasa (penghayatan emosi sesuai isi teks), dan Wiraga (ekspresi mimik serta gerak tubuh yang wajar).',
        },
        {
          heading: 'Tanda Andhegan (Jeda) lan Teknik Parafrase Geguritan',
          detail:
            'Saat membaca geguritan digunakan tanda jeda: (/) mandheg sedhela (sebentar, setara koma), (//) mandheg rada suwe (agak lama, akhir kalimat/bait), dan (///) mandheg pungkasan (tamat). Parafrase mengubah bait puisi menjadi paragraf prosa tanpa mengubah makna asli.',
        },
      ],
      companionNotes: [
        'Bekal LKS MGMP Bahasa Jawa SMA Sidoarjo: Panggurit di Jawa Timur sering memadukan dialek Arekan/Sidoarjan yang lugas dalam geguritan bertema lingkungan Delta Brantas dan pelestarian tambak pesisir.',
        'Bedakan pelafalan aksara Jawa konsonan dental "t/d" (ujung lidah menyentuh gigi atas) dengan retrofleks "th/dh" (ujung lidah ditekuk ke langit-langit) saat praktik Wicara.',
      ],
      visualTables: [
        {
          title: 'Klasifikasi Purwakanthi & Lelewane Basa dalam Buku Sastri Basa XI',
          headers: ['Unsur Kebahasaan', 'Ciri Khas', 'Contoh dalam Kalimat Jawa'],
          rows: [
            ['Purwakanthi Guru Swara', 'Pengulangan bunyi vokal akhir sama', 'Sapa jujur bakal luhur; ana awan ana pangan.'],
            ['Purwakanthi Guru Sastra', 'Pengulangan huruf konsonan awal sama', 'Sluman slumun slamet; bobot bibit bebet.'],
            ['Purwakanthi Lumaksita', 'Kata akhir baris diulang di awal baris baru', 'Asung bekti, bektine kawula marang praja.'],
            ['Tembung Saroja', 'Dua kata bersinonim dipakai bersama', 'Gagah prakosa, peteng ndhedhet, adhem ayem.'],
          ],
        },
      ],
      examples: [
        {
          title: 'Analisis Unsur Panyitra (Imaji) dan Rasa',
          caseText:
            'Larik "Swara angin esuk ngelus godhong pring ori" pada kutipan geguritan Kali Porong.',
          sasKey:
            'Menghadirkan panyitra pangrungu (pendengaran: swara angin), paningal (penglihatan: godhong pring), dan majas personifikasi ("ngelus").',
        },
        {
          title: 'Membedakan Guru Swara dan Guru Sastra',
          caseText:
            'Ukara "Katresnan sejati dadi tali suci ing ati" mengulang vokal "i".',
          sasKey:
            'Termasuk Purwakanthi Guru Swara karena kesamaan bunyi vokal akhir "i" pada kata sejati, tali, suci, ati.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Struktur Lair = Tipografi, Diksi, Panyitra, Lelewane Basa, Purwakanthi (Swara/Sastra/Lumaksita). Struktur Batin = Tema, Rasa, Nada, Amanat. Maca Geguritan = 4W (Wicara, Wirama, Wirasa, Wiraga).',
    },
    {
      id: 'bjawa-bab-2',
      number: 2,
      title: 'Unggah-Ungguh Basa Jawa & Teks Sesorah (Pidato Resmi)',
      illustrationId: 'bjawa-unggah-ungguh',
      summary:
        'Penguasaan undha-usuk basa (Ngoko Lugu, Ngoko Alus, Krama Lugu, Krama Alus) yang tepat konteks sosial serta penyusunan dan penyampaian sesorah (pidato resmi) sesuai tata krama Jawa Timur.',
      readingPassage: {
        title: 'Kutipan Pambuka Sesorah Pengetan Hari Lingkungan Sidoarjo',
        source: 'Adaptasi Bab Sesorah Buku Sastri Basa Kelas XI (Konteks SMAN Sidoarjo)',
        excerpt:
          'Assalamualaikum warahmatullahi wabarakatuh.\nNuwun, Bapak Kepala Sekolah ingkang kinurmatan, Bapak saha Ibu Guru ingkang kula urmati, sarta para kanca siswa-siswi SMAN ingkang kula tresnani.\nLangkung rumiyin sumangga kita ngaturaken puji syukur dhumateng Gusti Ingkang Maha Agung awit saking sih rahmat-Ipun, kita saged makempal ing adicara sarasehan njagi karesikan kali lan tambak ing Kabupaten Sidoarjo.',
      },
      numberedPoints: [
        {
          heading: 'Ngoko Lugu lan Ngoko Alus',
          detail:
            'Ngoko Lugu memakai leksikon ngoko seutuhnya tanpa campuran krama, dipakai antar-teman sebaya akrab atau orang tua kepada anak. Ngoko Alus memadukan kata dasar ngoko dengan tembung krama inggil untuk menghormati orang yang dibicarakan atau diajak bicara namun tetap akrab.',
        },
        {
          heading: 'Krama Lugu lan Krama Alus (Inggil)',
          detail:
            'Krama Lugu memakai kosakata krama biasa (madya) tanpa krama inggil, dipakai kepada orang yang baru dikenal atau sederajat secara formal. Krama Alus memakai kata krama + krama inggil untuk orang kedua/ketiga (penghormatan tinggi, misal siswa kepada guru/orang tua) serta krama andhap untuk diri sendiri.',
        },
        {
          heading: 'Struktur Baku Teks Sesorah (5 Bagian)',
          detail:
            '1) Salam Pambuka, 2) Purwaka Basa (ucapan penghormatan/atur pakurmatan dan puji syukur), 3) Surasa Basa / Isi (inti maksud pidato), 4) Dudutan / Pangarep-arep (simpulan dan harapan), 5) Wasana Basa (permohonan maaf atas kesalahan tutur dan salam panutup).',
        },
        {
          heading: '4 Metode Penyampaian Sesorah',
          detail:
            '1) Ekstemporan: membawa kerangka catatan poin penting (paling dianjurkan dalam lomba). 2) Manuskrip: membaca naskah lengkap (untuk pidato resmi kenegaraan). 3) Memoriter: menghafal naskah. 4) Impromptu: berbicara spontan tanpa persiapan.',
        },
        {
          heading: 'Etika Penuturan Krama Andhap vs Krama Inggil',
          detail:
            'Kata "tindak" (pergi), "kondur" (pulang), "dhahar" (makan), "ngendika" (berbicara) adalah Krama Inggil hanya untuk orang yang dihormati, BUKAN untuk diri sendiri. Untuk diri sendiri gunakan "kesah/bidhal", "wangsul", "nedha", dan "matur".',
        },
        {
          heading: 'Pranatacara (Pambiwara) lan Subasita / Patrap Sesorah',
          detail:
            'Berbeda dengan sesorah (pidato menyampaikan gagasan), pranatacara (MC Jawa) bertugas memandu jalannya acara (rantaman adicara). Sikap (patrap) wajib menjaga ajeging raga (berdiri tegak santun), busana Jawa rapi, olah swara lantang, dan basa rinengga (paribasan/bebasan).',
        },
      ],
      companionNotes: [
        'Aturan ketat Ujian SAS Jatim: Banyak soal jebakan menukar kata krama inggil untuk diri sendiri (salah besar menulis "kula dhahar" atau "kula kondur"; yang benar adalah "kula nedha" dan "kula wangsul").',
        'Dalam konteks acara sekolah di Sidoarjo (seperti lomba sesorah MGMP atau sambutan OSIS), pembicara wajib menyapa hadirin urut dari jabatan tertinggi ke terendah di bagian Purwaka Basa.',
      ],
      visualTables: [
        {
          title: 'Matriks Undha-Usuk Basa Jawa (Ngoko vs Krama)',
          headers: ['Ragam Basa', 'Komposisi Kosakata', 'Contoh Kalimat Baku'],
          rows: [
            ['Ngoko Lugu', '100% tembung ngoko', 'Kowe sesuk arep lunga menyang Sidoarjo jam pira?'],
            ['Ngoko Alus', 'Ngoko + Krama Inggil (ater-ater/panambang tetap ngoko)', 'Panjenengan sesuk arep tindak menyang Sidoarjo jam pira?'],
            ['Krama Lugu', 'Krama madya, tanpa krama inggil (penghormatan sedang)', 'Sampeyan benjing badhe kesah dhateng Sidoarjo jam pinten?'],
            ['Krama Alus', 'Krama + Krama Inggil penuh (santun tertinggi)', 'Panjenengan benjing badhe tindak dhateng Sidoarjo tabuh pinten?'],
          ],
        },
      ],
      examples: [
        {
          title: 'Mengoreksi Kesalahan Krama Inggil untuk Diri Sendiri',
          caseText:
            'Kalimat salah: "Kula badhe kondur rumiyin amargi Ibu sampun nengga."',
          sasKey:
            'Kata "kondur" adalah krama inggil untuk orang yang dihormati; untuk diri sendiri harus diganti "wangsul" ("Kula badhe wangsul rumiyin...").',
        },
        {
          title: 'Mengidentifikasi Bagian Wasana Basa Sesorah',
          caseText:
            '"Mekaten atur kula, mbok bilih wonten klenta-klentuning atur kula nyuwun agunging pangaksama."',
          sasKey:
            'Kalimat penutup yang berisi permohonan maaf atas kekurangan bahasa merupakan ciri khas bagian Wasana Basa.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Krama Inggil (dhahar, tindak, kondur, sare, ngendika) HANYA untuk orang yang dihormati; diri sendiri pakai Krama/Krama Andhap (nedha, kesah, wangsul, tilem, matur). Urutan Sesorah: Salam -> Purwaka -> Surasa -> Dudutan -> Wasana.',
    },
    {
      id: 'bjawa-bab-3',
      number: 3,
      title: 'Cerkak (Crita Cekak) Budaya Lokal & Aksara Jawa (Murda, Rekan, Swara)',
      illustrationId: 'bjawa-cerkak-aksara',
      summary:
        'Analisis unsur intrinsik lan ekstrinsik cerkak bermuatan kearifan lokal Jawa Timur sarta kaidah panulisan Aksara Murda, Aksara Rekan, Aksara Swara, lan Angka Jawa.',
      readingPassage: {
        title: 'Pethilan Cerkak: "Canthing ing Kampung Jetis"',
        source: 'Adaptasi Bab Cerkak Buku Sastri Basa Kelas XI (Latar Industri Batik Jetis Sidoarjo)',
        excerpt:
          'Saben esuk ing Kampung Jetis, Sidoarjo, Mbah Sarmi wis nyumet kompor cilik lan nyiapake malam kanggo mbatik motif beras utah. Senajan akeh kain cap pabrikan kang regane luwih murah, Rini—putune sing sekolah ing SMA—ora gelem ninggalake warisan canthing tulis iku. "Batik tulis iku dudu mung kain, Nduk, nanging donga lan kesabaran," ngendikane Mbah Sarmi kanthi swara alon nanging antep.',
      },
      numberedPoints: [
        {
          heading: 'Unsur Intrinsik lan Ekstrinsik Cerkak',
          detail:
            'Unsur intrinsik meliputi tema, paraga lan watak (protagonis, antagonis, tritagonis), alur (maju, mundur, campuran), latar (panggonan, wektu, swasana), sudut pandang/panyawang (wong kapisan "aku", wong katelu "dheweke"), lelewane basa, lan amanat. Ekstrinsik meliputi nilai budaya, sosial, ekonomi, lan religi.',
        },
        {
          heading: '8 Aksara Murda (Huruf Kapital Khusus)',
          detail:
            'Aksara Murda berjumlah 8 huruf: Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba. Digunakan hanya untuk menuliskan nama orang penting/tokoh, gelar kehormatan, nama lembaga, atau nama tempat geografis (contoh: Sidoarjo memakai Aksara Murda Sa, Surabaya memakai Sa dan Ba). Dalam satu kata cukup satu aksara Murda di depan; bila huruf depan tidak punya Murda, geser ke suku kata berikutnya.',
        },
        {
          heading: 'Aturan Khusus Aksara Murda (Tidak Boleh di Pangkon)',
          detail:
            'Aksara Murda TIDAK BOLEH dimatikan dengan pangkon (sigeg) di akhir kata, namun masih bisa diberi pasangan atau sandhangan swara. Contoh kata "Bagas": Aksara Murda dipakai pada "Ba", sedangkan "s" di akhir memakai aksara nglegena Sa + pangkon.',
        },
        {
          heading: '5 Aksara Rekan (Serapan Bahasa Asing/Arab)',
          detail:
            'Aksara Rekan ditandai tiga titik di atasnya untuk melafalkan bunyi serapan non-Jawa: Kha (ka + titik telu), Dza (da + titik telu), Fa/Va (pa + titik telu), Za (ja + titik telu), dan Gha (ga + titik telu). Contoh: "Zakat", "Fajar", "Khatib", "Ghazal".',
        },
        {
          heading: '5 Aksara Swara lan Angka Jawa',
          detail:
            'Aksara Swara (A, I, U, E, O) digunakan menulis vokal kapital pada nama tempat/orang asing/bulan (contoh: Agustus, Eropa, Umar). Aksara Swara tidak boleh menjadi pasangan. Angka Jawa (1 s.d. 0) wajib diapit oleh tanda Pada Pangkat (titik dua) agar tidak tertukar dengan aksara carakan.',
        },
        {
          heading: 'Sandhangan Aksara Jawa (Swara, Panyigeg Wanda & Wyanjana)',
          detail:
            '1) Sandhangan Swara: wulu (i), suku (u), taling (e/é), pepet (ê), taling tarung (o). 2) Panyigeg Wanda (konsonan penutup): wignyan (-h), layar (-r), cecak (-ng), pangkon (mati di akhir kalimat). 3) Wyanjana (konsonan rangkap tengah): cakra (-ra-), keret (-re-), pengkal (-ya-).',
        },
      ],
      companionNotes: [
        'Latihan rutin Aksara Jawa MGMP Sidoarjo sering mengujikan penulisan nama kabupaten/tokoh Jawa Timur memakai Aksara Murda (contoh: "Sidoarjo", "Surabaya", "Gajah Mada") serta istilah Arab/Islami memakai Aksara Rekan (contoh: "Zaman", "Fitrah", "Khusyuk").',
        'Ingat prinsip Aksara Murda: tidak pernah berlaku aturan 1 huruf Murda per kalimat, melainkan 1 aksara Murda pada setiap kata khusus (atau semuanya sesuai pedoman Sriwedari, namun standar Sastri Basa cukup 1 aksara Murda terdepan per kata).',
      ],
      visualTables: [
        {
          title: 'Ringkasan Aksara Khusus dalam Tata Tulis Jawa (Sastri Basa XI)',
          headers: ['Jenis Aksara', 'Jumlah & Daftar Huruf', 'Aturan Pemakaian Kunci'],
          rows: [
            ['Aksara Murda', '8 huruf: Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba', 'Nama tokoh, gelar, kota; tidak boleh dipangkon; cukup 1 per kata'],
            ['Aksara Rekan', '5 huruf: Kha, Dza, Fa/Va, Za, Gha', 'Kata serapan Arab/asing; bertanda cecek telu di atas aksara dasar'],
            ['Aksara Swara', '5 huruf: A, I, U, E, O', 'Vokal awal nama asing/bulan; tidak boleh dijadikan pasangan'],
            ['Angka Jawa', '10 lambang (1–9 dan 0)', 'Wajib diapit Pada Pangkat (: ... :) di awal dan akhir angka'],
          ],
        },
      ],
      examples: [
        {
          title: 'Menulis Kata "Fajar" lan "Zakat" dalam Aksara Jawa',
          caseText:
            'Kata serapan berfonem /f/ dan /z/ hendak ditransliterasi ke aksara Jawa.',
          sasKey:
            'Wajib memakai Aksara Rekan Fa (aksara Pa bertitik tiga) untuk "Fajar" dan Aksara Rekan Za (aksara Ja bertitik tiga) untuk "Zakat".',
        },
        {
          title: 'Menganalisis Nilai Budaya dalam Cerkak Kampung Jetis',
          caseText:
            'Rini memilih tetap belajar membatik canthing tulis bersama Mbah Sarmi di tengah gempuran kain pabrikan.',
          sasKey:
            'Amanat dan nilai budaya cerkak menekankan pelestarian kearifan lokal Batik Tulis Jetis Sidoarjo dan ketekunan generasi muda.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Murda = 8 (Na-Ka-Ta-Sa-Pa-Nya-Ga-Ba, haram dipangkon). Rekan = 5 (Kha-Dza-Fa-Za-Gha, tanda 3 titik). Swara = 5 (A-I-U-E-O, bukan pasangan). Angka Jawa diapit Pada Pangkat.',
    },
  ],
  quickReviewPoints: [
    'Geguritan ora kaiket guru gatra, wilangan, lan lagu; unsurnya terbagi atas Struktur Lair (tipografi, diksi, imaji, lelewane basa, purwakanthi) dan Struktur Batin (tema, rasa, nada, amanat).',
    'Purwakanthi terdiri atas Guru Swara (vokal), Guru Sastra (konsonan), dan Lumaksita/Guru Basa (pengulangan kata antarbaris).',
    'Teknik membaca geguritan dinilai dari 4W: Wicara (pelafalan), Wirama (intonasi/jeda), Wirasa (penghayatan), dan Wiraga (ekspresi/gerak).',
    'Unggah-ungguh basa terbagi menjadi Ngoko Lugu, Ngoko Alus, Krama Lugu, dan Krama Alus; kata Krama Inggil pantang dipakai untuk diri sendiri.',
    'Urutan baku Sesorah: Salam Pambuka -> Purwaka Basa -> Surasa Basa -> Dudutan -> Wasana Basa; metode ekstemporan memakai kerangka catatan.',
    'Aksara Murda berjumlah 8 (Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba); Aksara Rekan 5 (Kha, Dza, Fa/Va, Za, Gha); Aksara Swara 5 (A, I, U, E, O).',
  ],
  coreRules: [
    {
      title: 'Struktur & Penilaian Geguritan',
      formula: 'Lair (Tipografi, Diksi, Panyitra, Purwakanthi) + Batin (Tema, Rasa, Nada, Amanat) · 4W',
    },
    {
      title: 'Rumus Tata Krama Undha-Usuk',
      formula: 'Orang Tua/Guru -> Krama Alus (dhahar, tindak, kondur) | Diri Sendiri -> Krama Andhap/Lugu (nedha, kesah, wangsul)',
    },
    {
      title: 'Daftar 8 Aksara Murda & 5 Rekan',
      formula: 'Murda = Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba | Rekan = Kha, Dza, Fa/Va, Za, Gha',
    },
    {
      title: 'Tanda Pengapit Angka Jawa',
      formula: 'Pada Pangkat ( : ) wajib mengapit angka Jawa agar tidak dibaca huruf carakan',
    },
  ],
  sasTips: [
    'Saat menentukan ragam basa (Ngoko Alus vs Krama Alus), cek kata kerja dan kata ganti ("kowe" = Ngoko, "panjenengan" + krama = Krama Alus).',
    'Periksa jebakan krama inggil pada subjek "kula" (salah: "kula sare/dhahar"; benar: "kula tilem/nedha").',
    'Pada soal purwakanthi, tandai bunyi huruf akhir berulang (guru swara) vs konsonan awal berulang (guru sastra) vs kata sambung antarbaris (lumaksita).',
    'Untuk soal Aksara Murda, ingat daftar 8 huruf (Na Ka Ta Sa Pa Nya Ga Ba) dan pastikan huruf di akhir kata yang dipangkon tidak boleh memakai Murda.',
  ],
  officialSources: [
    {
      title: 'Portal Resmi Dinas Pendidikan Provinsi Jawa Timur',
      publisher: 'Dindik Provinsi Jawa Timur',
      description: 'Rujukan kebijakan kurikulum muatan lokal Bahasa Jawa (Sastri Basa) SMA/SMK seluruh kabupaten/kota di Jawa Timur termasuk Sidoarjo.',
      url: 'https://dindik.jatimprov.go.id',
    },
    {
      title: 'Balai Bahasa Provinsi Jawa Timur (Kemendikdasmen)',
      publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikdasmen',
      description: 'Kamus, pedoman ejaan bahasa daerah Jawa Timur, dan literasi sastra lokal Nusantara.',
      url: 'https://balaibahasajatim.kemendikdasmen.go.id',
    },
    {
      title: 'Ruang GTK — Modul Ajar Bahasa Jawa Sastri Basa',
      publisher: 'Kemendikdasmen RI',
      description: 'Repositori modul ajar, LKPD, dan contoh soal SAS yang digunakan guru MGMP Bahasa Jawa SMA di Sidoarjo.',
      url: 'https://guru.kemendikdasmen.go.id',
    },
    {
      title: 'Artikel & Prediksi Soal Bahasa Jawa SMA (Sastri Basa)',
      publisher: 'Ruangguru Indonesia',
      description: 'Artikel pembahasan unggah-ungguh basa, geguritan, sesorah, dan aksara Jawa yang selaras dengan latihan soal PAS/SAS.',
      url: 'https://www.ruangguru.com',
    },
  ],
  questions: [
    {
      id: 'bjw-q1',
      chapterId: 'bjawa-bab-1',
      chapterTitle: 'Bab 1: Geguritan Gagrag Anyar',
      prompt: 'Titikane geguritan gagrag anyar kang mbedakake karo tembang macapat yaiku...',
      options: [
        'ora kaiket guru gatra, guru wilangan, lan guru lagu kanthi kaku',
        'kudu nganggo tembang pocung kanthi cacahing gatra papat saben pada',
        'wajib ngemot paugeran patokan swara i lan u ing pungkasan larik',
        'mung bisa ditembangake nganggo iringan gamelan pelog lan slendro',
      ],
      correctIndex: 0,
      explanation: 'Geguritan gagrag anyar (puisi Jawa modern) bebas saking paugeran guru gatra, guru wilangan, lan guru lagu kaya ing macapat.',
    },
    {
      id: 'bjw-q2',
      chapterId: 'bjawa-bab-1',
      chapterTitle: 'Bab 1: Geguritan Gagrag Anyar',
      prompt: 'Wacanen larik geguritan: "Banyu bening mili ngliwati tanggul tuwa, nggawa pangarep-arep para among tani tambak ing pesisir wetan." Citraan (panyitra) utama kang digunakake yaiku...',
      options: [
        'panyitra paningal amarga nggambarake kahanan banyu lan tanggul',
        'panyitra pangambu amarga ngandharake ambune banyu tambak',
        'panyitra pangrasa amarga nggambarake rasane iwak bandeng',
        'panyitra pangrungu amarga nyebatake swara ombak segara wetan',
      ],
      correctIndex: 0,
      explanation: 'Larik "banyu bening mili ngliwati tanggul tuwa" bisa dipirsani nganggo mripat, saengga kalebu panyitra paningal (imaji penglihatan).',
    },
    {
      id: 'bjw-q3',
      chapterId: 'bjawa-bab-1',
      chapterTitle: 'Bab 1: Geguritan Gagrag Anyar',
      prompt: 'Ing larik "Swara angin esuk ngelus godhong pring ori", panggurit nggunakake lelewane basa personifikasi amarga...',
      options: [
        'mbandhingake angin karo kewan nganggo tembung pindha',
        'ngumpamakake pring ori kaya manungsa kang bisa lumaku',
        'angin kang kalebu barang mati digambarake bisa ngelus godhong',
        'nambahi tembung saroja ing pungkasan ukara supaya katon endah',
      ],
      correctIndex: 2,
      explanation: 'Majas personifikasi menehi sipat manungsa marang barang mati, yaiku angin kang digambarake bisa "ngelus" godhong.',
    },
    {
      id: 'bjw-q4',
      chapterId: 'bjawa-bab-1',
      chapterTitle: 'Bab 1: Geguritan Gagrag Anyar',
      prompt: 'Gatekna tabel purwakanthi ngisor iki banjur piliha pasangan kang paling trep miturut kaidah Sastri Basa!',
      questionTable: {
        title: 'Tabel Identifikasi Ukara Purwakanthi',
        headers: ['Kode', 'Contoh Ukara Jawa', 'Jinis Purwakanthi'],
        rows: [
          ['P1', 'Ana awan ana pangan, sapa tekun bakal kelakon', '?'],
          ['P2', 'Bobot bibit bebet, tata titi tatas titis', 'Guru Sastra'],
          ['P3', 'Rina dadi sari, sari kembang melathi', 'Lumaksita'],
        ],
      },
      options: [
        'P1 kalebu Purwakanthi Guru Sastra amarga aksara konsonan padha',
        'P1 kalebu Purwakanthi Lumaksita amarga tembung ngarep dibaleni',
        'P1 kalebu Tembung Saroja amarga nggandheng rong tembung kosok balen',
        'P1 kalebu Purwakanthi Guru Swara amarga runtut vokal akhir padha',
      ],
      correctIndex: 3,
      explanation: 'Ing ukara P1 ("ana awan ana pangan"), bunyi vokal akhir "-an" runtut dibaleni, mula kalebu Purwakanthi Guru Swara.',
    },
    {
      id: 'bjw-q5',
      chapterId: 'bjawa-bab-1',
      chapterTitle: 'Bab 1: Geguritan Gagrag Anyar',
      prompt: 'Pesen moral utawa pitutur luhur ing kutipan geguritan "Kali Porong ing Wayah Esuk" kang dadi bekal tumrap siswa ing Sidoarjo yaiku...',
      options: [
        'tansah syukur lan ngreksa lingkungan delta sarta budi pekerti',
        'ngalihake pakaryan tambak dadi pabrik industri gedhe ing kutha',
        'ninggalake papan pesisir wetan supaya urip luwih kepenak',
        'mbangun tanggul semen dhuwur tanpa ngopeni tanduran pring',
      ],
      correctIndex: 0,
      explanation: 'Larik pungkasan geguritan kanthi cetha ngelingake supaya tansah syukur, ngreksa bumi delta, lan njaga budi pekerti luhur.',
    },
    {
      id: 'bjw-q6',
      chapterId: 'bjawa-bab-1',
      chapterTitle: 'Bab 1: Geguritan Gagrag Anyar',
      prompt: 'Nalika maca geguritan ing lomba sekolah SMAN Sidoarjo, Bagas diwenehi biji kurang ing aspek Wicara amarga...',
      options: [
        'ekspresi praupan lan obahe tangane kurang selaras karo isine',
        'cepet-alon lan dhuwur-cendheke swara durung miturut jeda larik',
        'pelafalan vokal sarta bedane aksara t lan th isih kurang cetha',
        'kurang ngrasakake swasana sedhih kang dikarepake dening panggurit',
      ],
      correctIndex: 2,
      explanation: 'Wicara gegayutan karo kajelasan lafal lan artikulasi tembung (kalebu mbedakake d/dh lan t/th); wiraga iku gerak/mimik, wirama iku intonasi, wirasa iku penghayatan.',
    },
    {
      id: 'bjw-q7',
      chapterId: 'bjawa-bab-1',
      chapterTitle: 'Bab 1: Geguritan Gagrag Anyar',
      prompt: 'Kang kalebu unsur Struktur Batin sajroning geguritan miturut buku Sastri Basa Kelas XI yaiku...',
      options: [
        'tipografi, pamilihing tembung, lan purwakanthi lumaksita',
        'tema, rasa pangrasa, nada pamaos, lan amanat geguritan',
        'panyitra paningal, lelewane basa, lan tembung garba',
        'guru gatra, guru wilangan, lan guru lagu saben pada',
      ],
      correctIndex: 1,
      explanation: 'Struktur batin geguritan kasusun saka patang perkara: tema, rasa, nada, lan amanat.',
    },
    {
      id: 'bjw-q8',
      chapterId: 'bjawa-bab-1',
      chapterTitle: 'Bab 1: Geguritan Gagrag Anyar',
      prompt: 'Rini arep nulis geguritan kanthi tembung saroja kanggo nggambarake kahanan bengi nalika listrik mati ing desa. Tembung saroja kang paling trep yaiku...',
      options: [
        'peteng ndhedhet lan sepi mamring ing wengi iku',
        'ayem tentrem lan guyub rukun ing latar omah',
        'gagah prakosa lan sugih bandha ing kutha gedhe',
        'bening kinclong lan ijo royo-royo ing tengah sawah',
      ],
      correctIndex: 0,
      explanation: 'Tembung saroja minangka rong tembung padha tegese kang digandheng; kang trep nggambarake wengi mati lampu yaiku "peteng ndhedhet" lan "sepi mamring".',
    },
    {
      id: 'bjw-q9',
      chapterId: 'bjawa-bab-1',
      chapterTitle: 'Bab 1: Geguritan Gagrag Anyar',
      prompt: 'Tembung "sihing" saka tembung "sih + ing" lan "maharaja" saka "maha + raja" sajroning panulisan geguritan diarani tembung...',
      options: [
        'tembung garba kang nggabungake rong tembung dadi siji',
        'tembung saroja kang nggandheng tembung kosok balen',
        'tembung entar kang nduweni teges kiasan ora salugune',
        'purwakanthi guru sastra amarga ngrangkep aksara tengah',
      ],
      correctIndex: 0,
      explanation: 'Tembung garba yaiku tembung loro utawa luwih sing dirangkep dadi siji kanthi nyuda cacahing wanda kanggo nylarasake irama.',
    },
    {
      id: 'bjw-q10',
      chapterId: 'bjawa-bab-1',
      chapterTitle: 'Bab 1: Geguritan Gagrag Anyar',
      prompt: 'Bedane Wirama lan Wirasa nalika maca geguritan kanthi trep yaiku...',
      options: [
        'wirama babagan gerak awak, dene wirasa babagan cetha lafal',
        'wirama babagan lafal d/dh, dene wirasa babagan tipografi bait',
        'wirama babagan pakaian panggung, dene wirasa babagan rima puisi',
        'wirama babagan intonasi lan tempo, dene wirasa babagan penghayatan',
      ],
      correctIndex: 3,
      explanation: 'Wirama ngatur intonasi, jeda, lan cepet-alone swara; wirasa ngatur penghayatan isi lan emosi geguritan.',
    },
    {
      id: 'bjw-q11',
      chapterId: 'bjawa-bab-2',
      chapterTitle: 'Bab 2: Unggah-Ungguh Basa & Sesorah',
      prompt: 'Gatekna tabel trap-trapan basa ing ngisor iki! Ukara kang trep nganggo ragam Krama Alus yaiku...',
      questionTable: {
        title: 'Tabel Bandhingan Ukara Unggah-Ungguh',
        headers: ['Nomor', 'Ukara ing Pacelathon'],
        rows: [
          ['1', 'Kowe arep lunga menyang alun-alun Sidoarjo jam pira?'],
          ['2', 'Pak Guru badhe tindak dhateng Surabaya tabuh pitu enjang.'],
          ['3', 'Sampeyan sampun nedha sekul goreng punapa dereng?'],
          ['4', 'Eyang wis kondur saka pasar numpak becak mau awan.'],
        ],
      },
      options: [
        'Ukara nomor 1 amarga nganggo tembung ngoko sekabehe',
        'Ukara nomor 2 amarga krama madya campur krama inggil trep',
        'Ukara nomor 3 amarga ngemot tembung sampeyan lan nedha',
        'Ukara nomor 4 amarga tembung wis lan saka kalebu krama alus',
      ],
      correctIndex: 1,
      explanation: 'Ukara 2 ("Pak Guru badhe tindak dhateng Surabaya tabuh pitu enjang") nganggo krama + krama inggil (tindak) kanthi wutuh, mula kalebu Krama Alus. Ukara 1 = Ngoko Lugu, 3 = Krama Lugu, 4 = Ngoko Alus.',
    },
    {
      id: 'bjw-q12',
      chapterId: 'bjawa-bab-2',
      chapterTitle: 'Bab 2: Unggah-Ungguh Basa & Sesorah',
      prompt: 'Nalika matur marang gurune amarga arep pamit mulih, siswa ing ngisor iki nulis ukara kang BENER miturut tata krama andhap asor yaiku...',
      options: [
        '"Bu Guru, kula nyuwun pamit badhe kondur rumiyin amargi gerah."',
        '"Bu Guru, kula sampun dhahar sekul rawon ing kantin sekolah."',
        '"Bu Guru, kula badhe sare rumiyin amargi wau dalu boten tilem."',
        '"Bu Guru, kula nyuwun pamit badhe wangsul rumiyin amargi sakit."',
      ],
      correctIndex: 3,
      explanation: 'Kanggo awake dhewe ora kena nganggo krama inggil (kondur, gerah, sare, dhahar), nanging kudu nganggo krama biasa/andhap (wangsul, sakit, tilem, nedha).',
    },
    {
      id: 'bjw-q13',
      chapterId: 'bjawa-bab-2',
      chapterTitle: 'Bab 2: Unggah-Ungguh Basa & Sesorah',
      prompt: 'Wacanen pethilan sesorah iki: "Langkung rumiyin sumangga kita ngaturaken puji syukur dhumateng Gusti Ingkang Maha Agung awit rahmat-Ipun kita saged makempal ing adicara sarasehan." Pethilan kasebut kalebu perangan...',
      options: [
        'Surasa Basa amarga nerangake inti kegiyatan lingkungan',
        'Wasana Basa amarga njaluk ngapura ing pungkasan pidato',
        'Dudutan amarga nyimpulake kabeh rembugan peserta sarasehan',
        'Purwaka Basa amarga ngemot pakurmatan lan puji syukur',
      ],
      correctIndex: 3,
      explanation: 'Ucapan pakurmatan dhateng para rawuh lan puji syukur dhateng Gusti Allah minangka ciri baku bageyan Purwaka Basa (pambuka sesorah).',
    },
    {
      id: 'bjw-q14',
      chapterId: 'bjawa-bab-2',
      chapterTitle: 'Bab 2: Unggah-Ungguh Basa & Sesorah',
      prompt: 'Metode sesorah kang paling cocog dienggo dening wakil OSIS nalika melu lomba pidato basa Jawa kanthi nggawa cengkorongan (cathetan pokok) supaya luwih luwes yaiku metode...',
      options: [
        'manuskrip kanthi maca teks wiwit salam nganti panutup',
        'memoriter kanthi ngapalake kabeh tembung tanpa cathetan',
        'impromptu kanthi langsung maju tanpa persiapan babar pisan',
        'ekstemporan kanthi nyiapake cathetan cilik garis besar isi',
      ],
      correctIndex: 3,
      explanation: 'Metode ekstemporan nggunakake cengkorongan (cathetan garis besar) saengga pamicara bisa komunikasi luwih alami lan ora kaku kaya maca teks.',
    },
    {
      id: 'bjw-q15',
      chapterId: 'bjawa-bab-2',
      chapterTitle: 'Bab 2: Unggah-Ungguh Basa & Sesorah',
      prompt: 'Ukara "Ibu mundhut gendhis pasir kalih kilo ing pasar Larangan" yen diowahi dadi ragam Ngoko Alus sing bener yaiku...',
      options: [
        'Ibu tuku gula pasir rong kilo ing pasar Larangan.',
        'Ibu tumbas gendhis pasir kalih kilo ing pasar Larangan.',
        'Ibu mundhut gula pasir rong kilo ing pasar Larangan.',
        'Ibu tumbas gula pasir rong kilo dhateng pasar Larangan.',
      ],
      correctIndex: 2,
      explanation: 'Ngoko Alus ngajeni subjek (Ibu -> mundhut, tetep krama inggil), dene tembung liyane nganggo ngoko (gula pasir rong kilo ing pasar Larangan).',
    },
    {
      id: 'bjw-q16',
      chapterId: 'bjawa-bab-2',
      chapterTitle: 'Bab 2: Unggah-Ungguh Basa & Sesorah',
      prompt: 'Ing adicara wisuda SMA Sidoarjo, siswa sing didhapuk nata rantaman adicara wiwit pambuka nganti panutup supaya acara lumaku runtut diarani....',
      options: [
        'panggurit kang nulis puisi geguritan modern kanthi bebas',
        'juru warta kang nglapurake kedadean berita saben dina',
        'narasumber kang menehi materi seminar ing tengah panggung',
        'pranatacara utawa pambiwara kang mandhu lakuning adicara',
      ],
      correctIndex: 3,
      explanation: 'Pranatacara (pambiwara) minangka pamandu acara kang ngatur rantaman adicara, beda karo pamedhar sabda (sesorah) kang ngaturake isi pidato.',
    },
    {
      id: 'bjw-q17',
      chapterId: 'bjawa-bab-2',
      chapterTitle: 'Bab 2: Unggah-Ungguh Basa & Sesorah',
      prompt: 'Bima ketemu karo kanca anyare saka njaba kutha sing durung akrab ing terminal Bungurasih. Ragam basa kang paling prayoga digunakake yaiku...',
      options: [
        'Ngoko Lugu supaya langsung akrab tanpa batas umur',
        'Ngoko Kasar supaya luwih gampang dimangerteni bocah enom',
        'Basa Kawi supaya katon pinter babagan sastra klasik',
        'Krama Lugu kanggo nuduhake rasa ngurmati kanca anyar',
      ],
      correctIndex: 3,
      explanation: 'Krama Lugu dienggo marang wong sing durung akrab utawa nembe tepung supaya tetep njaga sopan santun.',
    },
    {
      id: 'bjw-q18',
      chapterId: 'bjawa-bab-2',
      chapterTitle: 'Bab 2: Unggah-Ungguh Basa & Sesorah',
      prompt: 'Perangan sesorah kang isine ringkesan inti pidato lan pangajab supaya para rawuh gelem nindakake isining sesorah diarani...',
      options: [
        'Salam Pambuka lan Purwaka Basa',
        'Dudutan lan Pangarep-arep',
        'Wasana Basa lan Atur Panuwun',
        'Tema lan Latar Panggonan',
      ],
      correctIndex: 1,
      explanation: 'Dudutan (simpulan) lan pangarep-arep (harapan/ajakan) dumunung sawise Surasa Basa sadurunge Wasana Basa.',
    },
    {
      id: 'bjw-q19',
      chapterId: 'bjawa-bab-2',
      chapterTitle: 'Bab 2: Unggah-Ungguh Basa & Sesorah',
      prompt: 'Tembung "nyuwun pirsa" lan "nyuwun ngapunten" yen ditrepake ing pacelathon kalebu jinis tembung...',
      options: [
        'Krama Andhap kanggo ngasorake awake dhewe marang wong liya',
        'Ngoko Lugu kanggo nyeneni kanca sing lagi nggawe kesalahan',
        'Tembung Saroja kanggo nggambarake kahanan ati kang susah',
        'Tembung Garba kanggo nyuda wanda ing sajroning ukara Jawa',
      ],
      correctIndex: 0,
      explanation: 'Krama Andhap (nyuwun, matur, caos, sowan) dienggo nuduhake sikap andhap asor nalika awake dhewe sesambungan karo wong kang luwih dhuwur/dihormati.',
    },
    {
      id: 'bjw-q20',
      chapterId: 'bjawa-bab-2',
      chapterTitle: 'Bab 2: Unggah-Ungguh Basa & Sesorah',
      prompt: 'Yen ana pejabat kecamatan rawuh dadakan lan dijaluk menehi sambutan ing panggung tanpa nyepakake cathetan sadurunge, dheweke nggunakake metode...',
      options: [
        'manuskrip',
        'ekstemporan',
        'impromptu',
        'memoriter',
      ],
      correctIndex: 2,
      explanation: 'Impromptu yaiku metode sesorah kanthi spontan utawa dadakan tanpa nyiapake naskah utawa cengkorongan.',
    },
    {
      id: 'bjw-q21',
      chapterId: 'bjawa-bab-3',
      chapterTitle: 'Bab 3: Cerkak & Aksara Jawa',
      prompt: 'Adhedhasar pethilan cerkak "Canthing ing Kampung Jetis", watake paraga Rini kagambarake minangka bocah enom kang...',
      options: [
        'isin nyambut gawe mbatik amarga luwih seneng tuku kain pabrik',
        'prigel lan tresna marang warisan budaya batik tulis lokal',
        'gampang nesu nalika diajari Mbah Sarmi nyumet kompor malam',
        'ora gelem sekolah ing SMA amarga pengin dagang menyang pasar',
      ],
      correctIndex: 1,
      explanation: 'Ing pethilan cerkak disebutake Rini ora gelem ninggalake warisan canthing tulis senajan akeh kain pabrikan sing luwih murah.',
    },
    {
      id: 'bjw-q22',
      chapterId: 'bjawa-bab-3',
      chapterTitle: 'Bab 3: Cerkak & Aksara Jawa',
      prompt: 'Ucapane Mbah Sarmi: "Batik tulis iku dudu mung kain, Nduk, nanging donga lan kesabaran." Saka teknik penokohan, watak wicaksana Mbah Sarmi dituduhake liwat teknik...',
      options: [
        'dramatik liwat pacelathon langsung tokoh sajroning crita',
        'analitik amarga pengarang langsung njlentrehake sifate paraga',
        'alur mundur kang nyritakake kahanan ing jaman perang dhisik',
        'sudut pandang wong kapisan kanthi tembung sesulih aku',
      ],
      correctIndex: 0,
      explanation: 'Watak paraga kang katon saka omongan/dialog paraga kasebut diarani teknik penokohan dramatik.',
    },
    {
      id: 'bjw-q23',
      chapterId: 'bjawa-bab-3',
      chapterTitle: 'Bab 3: Cerkak & Aksara Jawa',
      prompt: 'Gatekna tabel aksara khusus ing ngisor iki! Pasangan fungsi kang bener kanggo ngisi tandha pitakon (?) yaiku...',
      questionTable: {
        title: 'Tabel Klasifikasi Aksara Khusus (Sastri Basa XI)',
        headers: ['Jinis Aksara', 'Cacahing Aksara', 'Gunane ing Ukara Jawa'],
        rows: [
          ['Aksara Murda', '8 (Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba)', 'Asma tokoh, gelar, lan jeneng papan'],
          ['Aksara Rekan', '5 (Kha, Dza, Fa/Va, Za, Gha)', '?'],
          ['Aksara Swara', '5 (A, I, U, E, O)', 'Huruf vokal kapital tembung manca'],
        ],
      },
      options: [
        'kanggo nulis angka taun lan tanggal ing surat resmi',
        'kanggo nulis tembung serapan saka basa Arab utawa manca',
        'kanggo ngganti pasangan aksara Jawa ing pungkasan larik',
        'kanggo nulis ukara pitakon lan ukara pakon ing cerkak',
      ],
      correctIndex: 1,
      explanation: 'Aksara Rekan digunakake kanggo nyilih lan nulis fonem serapan saka basa Arab/manca kayata kha, dza, fa/va, za, lan gha.',
    },
    {
      id: 'bjw-q24',
      chapterId: 'bjawa-bab-3',
      chapterTitle: 'Bab 3: Cerkak & Aksara Jawa',
      prompt: 'Saka jeneng kutha ing ngisor iki, endi kang bisa ditulis nganggo Aksara Murda ing aksara pisanan miturut kaidah 8 Aksara Murda?',
      options: [
        'Malang amarga aksara Ma kalebu ing daftar 8 Aksara Murda',
        'Lumajang amarga aksara La nduweni wujud Aksara Murda khusus',
        'Sidoarjo lan Surabaya amarga aksara Sa kalebu Aksara Murda',
        'Mojokerto amarga kabeh aksara carakan nduweni pasangan Murda',
      ],
      correctIndex: 2,
      explanation: '8 Aksara Murda yaiku Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba. Aksara "Sa" ing Sidoarjo lan Surabaya klebu Aksara Murda, dene Ma lan La ora klebu.',
    },
    {
      id: 'bjw-q25',
      chapterId: 'bjawa-bab-3',
      chapterTitle: 'Bab 3: Cerkak & Aksara Jawa',
      prompt: 'Kaidah panulisan Aksara Murda ing tembung "Bagas" kang bener yaiku...',
      options: [
        'aksara Ba lan Sa kabeh ditulis nganggo Aksara Murda',
        'aksara Ba nganggo Murda, dene s pungkasan nganggo Sa biasa + pangkon',
        'aksara Sa pungkasan oleh dipangkon supaya katon huruf kapital',
        'kabeh tembung kudu ditulis nganggo Aksara Rekan bertitik telu',
      ],
      correctIndex: 1,
      explanation: 'Aturan baku Aksara Murda: cukup siji aksara Murda ing ngarep (Ba Murda), lan Aksara Murda ora kena dipangkon ing pungkasaning tembung.',
    },
    {
      id: 'bjw-q26',
      chapterId: 'bjawa-bab-3',
      chapterTitle: 'Bab 3: Cerkak & Aksara Jawa',
      prompt: 'Kanggo nulis tembung "Zakat Fitrah" nganggo aksara Jawa, aksara Rekan kang dibutuhake yaiku...',
      options: [
        'Aksara Rekan Kha lan Gha',
        'Aksara Rekan Za lan Fa',
        'Aksara Swara A lan I',
        'Aksara Murda Sa lan Pa',
      ],
      correctIndex: 1,
      explanation: 'Zakat nggunakake Aksara Rekan Za (Ja + cecek telu) lan Fitrah nggunakake Aksara Rekan Fa (Pa + cecek telu).',
    },
    {
      id: 'bjw-q27',
      chapterId: 'bjawa-bab-3',
      chapterTitle: 'Bab 3: Cerkak & Aksara Jawa',
      prompt: 'Tembung "Agustus" yen ditulis nganggo aksara Jawa nggunakake Aksara Swara "A". Kaidah penting Aksara Swara kang kudu digatekake yaiku...',
      options: [
        'bisa didadekake pasangan ing ngisore aksara mati sadurunge',
        'wajib diwenehi sandhangan pepet lan wulu ing ndhuwure',
        'ora kena dadi pasangan; aksara sadurunge dipangkon yen sigeg',
        'kudu diapit nganggo tandha Pada Pangkat kaya angka Jawa',
      ],
      correctIndex: 2,
      explanation: 'Aksara Swara ora nduweni wujud pasangan lan ora kena dadi pasangan; yen ana wanda sigeg ing ngarepe mula dipateni nganggo pangkon.',
    },
    {
      id: 'bjw-q28',
      chapterId: 'bjawa-bab-3',
      chapterTitle: 'Bab 3: Cerkak & Aksara Jawa',
      prompt: 'Nalika nulis "Tanggal 17 Agustus 1945" nganggo aksara Jawa, angka 17 lan 1945 wajib diapit tandha...',
      options: [
        'Pada Adeg-adeg ing ngarep wae',
        'Pada Lungsi ing saben angka',
        'Pada Pangkat ing ngarep lan burine',
        'Pangkon ing pungkasan saben angka',
      ],
      correctIndex: 2,
      explanation: 'Angka Jawa wajib diapit tandha Pada Pangkat (: ... :) supaya ora rancu karo aksara carakan.',
    },
    {
      id: 'bjw-q29',
      chapterId: 'bjawa-bab-3',
      chapterTitle: 'Bab 3: Cerkak & Aksara Jawa',
      prompt: 'Gatekna tabel unsur intrinsik cerkak ing ngisor iki! Pasangan unsur kang nggambarake kahanan ing Kampung Jetis yaiku...',
      questionTable: {
        title: 'Tabel Pemetaan Unsur Cerkak "Canthing ing Kampung Jetis"',
        headers: ['Unsur', 'Kutipan Data Cerkak'],
        rows: [
          ['Latar Panggonan', 'Kampung Jetis, Kabupaten Sidoarjo'],
          ['Latar Wektu', 'Saben esuk nalika nyumet kompor cilik'],
          ['Nilai Budaya', '?'],
        ],
      },
      options: [
        'nguri-uri tradisi batik tulis canthing ing tengah gempuran pabrik',
        'ngadol barang elektronik modern menyang pasar internasional',
        'ngowahi alur crita dadi alur campuran wiwit pungkasan',
        'nggunakake sudut pandang wong kapisan kanthi tembung aku',
      ],
      correctIndex: 0,
      explanation: 'Nilai budaya ing cerkak kasebut dumunung ing semangat nguri-uri lan njaga tradisi batik tulis canthing khas Kampung Jetis Sidoarjo.',
    },
    {
      id: 'bjw-q30',
      chapterId: 'bjawa-bab-3',
      chapterTitle: 'Bab 3: Cerkak & Aksara Jawa',
      prompt: 'Siti arep nulis tembung "Pasar Bandeng" nganggo aksara Jawa. Supaya unine sigeg "-r" ing tembung Pasar lan sigeg "-ng" ing Bandeng trep, sandhangan panyigeg wanda kang dibutuhake yaiku...',
      options: [
        'wignyan kanggo -r lan pangkon kanggo -ng ing pungkasan',
        'layar kanggo sigeg -r lan cecak kanggo sigeg -ng',
        'cakra kanggo sigeg -r lan keret kanggo sigeg -ng',
        'wulu kanggo sigeg -r lan taling tarung kanggo sigeg -ng',
      ],
      correctIndex: 1,
      explanation: 'Miturut kaidah sandhangan panyigeg wanda, layar menehi swara sigeg -r (Pasar), cecak menehi swara sigeg -ng (Bandeng), dene wignyan kanggo sigeg -h.',
    },
  ],
};
