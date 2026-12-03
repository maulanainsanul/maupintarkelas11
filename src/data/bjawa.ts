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
    'Tim Penyusun Dindik Jatim — Sastri Basa & Modul CP Fase F Bahasa Jawa SMA Kelas XI (Dindik Jatim & Cabdin Sidoarjo · TA 2026–2027)',
  description:
    'Muatan lokal wajib SMA di Sidoarjo dan Jawa Timur berdasarkan buku Sastri Basa Kelas XI: menganalisis struktur lair-batin Geguritan lan Tembang Macapat (Serat Wedhatama), menerapkan Unggah-Ungguh Basa, Sesorah, & Upacara Adat, mengkaji Cerkak budaya lokal, serta menulis Aksara Jawa (Murda, Rekan, Swara).',
  chapters: [
    {
      id: 'bjawa-bab-1',
      number: 1,
      title: 'Geguritan Gagrag Anyar & Tembang Macapat (Serat Piwulang)',
      illustrationId: 'bjawa-geguritan',
      summary:
        'Geguritan iku puisi Jawa modern bebas pathokan, dene Tembang Macapat (Serat Wedhatama) kaiket guru gatra, guru wilangan, lan guru lagu.',
      readingPassage: {
        title: 'Kutipan Geguritan: "Kali Porong ing Wayah Esuk"',
        source: 'Adaptasi Buku Sastri Basa Kelas XI (Konteks Delta Sidoarjo)',
        excerpt:
          'Banyu bening mili ngliwati tanggul tuwa,\nNggawa pangarep-arep para among tani tambak ing pesisir wetan.\nSwara angin esuk ngelus godhong pring ori,\nNgelingake ati supaya tansah syukur lan ngreksa bumi delta.',
      },
      visualTables: [
        {
          title: 'Matriks Geguritan (Lair-Batin, 4W, Andhegan) & Tembang Macapat',
          headers: ['Aspek Sastra', 'Pangerten, Titikane & Bedane', 'Tuladha / Kunci Ulangan'],
          rows: [
            [
              'Geguritan vs\nTembang Macapat',
              'Bedane:\n1. Geguritan: puisi Jawa modern bebas ora kaiket guru gatra, wilangan, lan guru lagu\n2. Macapat (Serat Wedhatama/Wulangreh): kaiket 3 pathokan:\n   - Guru gatra (cacahing larik saben pada)\n   - Guru wilangan (cacahing wanda/suku kata saben larik)\n   - Guru lagu (tibane swara vokal pungkasan a/i/u/e/o)',
              'Pathokan Macapat:\nPocung: 4 gatra (12u, 6a, 8i, 12a).\nGambuh: 5 gatra (7u, 10u, 12i, 8u, 8o).',
            ],
            [
              'Struktur Lair &\nStruktur Batin Geguritan',
              'Struktur Lair (Fisik):\n1. Tipografi (tata wujud larik/pada)\n2. Diksi (tembung entar, saroja, garba)\n3. Panyitra (imaji pancaindra)\n4. Lelewane Basa (majas)\n5. Purwakanthi (swara, sastra, lumaksita)\nStruktur Batin (Makna):\nTema, Rasa/Wirasa, Nada, lan Amanat.',
              'Tuladha:\n"Ngelus godhong" = majas personifikasi + panyitra paningal/pangrungu.',
            ],
            [
              'Teknik Maca 4W &\nTanda Andhegan',
              '4W Maca Endah:\n1. Wicara (pelafalan cetha d/dh, t/th)\n2. Wirama (intonasi munggah-mudhun)\n3. Wirasa (penghayatan batin)\n4. Wiraga (ekspresi lan solah bawa)\nTanda Andhegan:\n(/) mandheg sedhela | (//) mandheg suwe | (///) tamat.',
              'Parafrase:\nNgowahi geguritan dadi gancaran (prosa) tanpa ngowahi maknane.',
            ],
          ],
        },
        {
          title: 'Tabel Jenis Purwakanthi & Tembung Rinengga (Sastri Basa XI)',
          headers: ['Unsur Basa', 'Aturan & Titikane Pembeda', 'Tuladha Baku Jawa'],
          rows: [
            [
              'Tiga Jenis Purwakanthi',
              'Bedane:\n1. Guru Swara: ngulang swara vokal ing pungkasan wanda\n2. Guru Sastra: ngulang aksara konsonan runtut\n3. Guru Basa / Lumaksita: ngulang tembung pungkasan larik ing wiwitan larik sabanjure',
              'Swara: Ana dina ana upa.\nSastra: Tata titi tentrem; Sluman slumun slamet.\nLumaksita: Asung bekti, bektine kawula...',
            ],
            [
              'Tembung Rinengga\n(Saroja, Entar & Garba)',
              'Bedane:\n1. Saroja: rong tembung padha tegese dianggo bebarengan\n2. Entar: tembung silihan/kiasan dudu teges salugune\n3. Garba: nggabung rong tembung kanthi ngilangi wanda vokal',
              'Saroja: gagah prakosa, adhem ayem.\nEntar: dawa tangane (seneng nyolong).\nGarba: narendra (nara + indra).',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Geguritan vs Macapat (Serat Piwulang)',
          detail:
            'Bedane:\n1. Geguritan: bebas saka guru gatra, wilangan, lan guru lagu\n2. Macapat (Wedhatama/Wulangreh): kaiket guru gatra, wilangan, lan guru lagu (kayata Pocung, Gambuh, Pangkur)',
        },
        {
          heading: 'Struktur Lair & Batin Geguritan',
          detail:
            'Pembagian Unsur:\n1. Lair: Tipografi, Diksi, Panyitra (imaji), Lelewane Basa, Purwakanthi\n2. Batin: Tema, Rasa (wirasa), Nada, lan Amanat',
        },
        {
          heading: 'Telung Jinis Purwakanthi',
          detail:
            'Bedane:\n1. Guru Swara: pengulangan vokal ("ana dina ana upa")\n2. Guru Sastra: pengulangan konsonan ("sluman slumun slamet")\n3. Lumaksita: pengulangan tembung antarlarik',
        },
        {
          heading: 'Teknik Maca 4W & Andhegan',
          detail:
            'Patokan Maca:\n1. Wicara, Wirama, Wirasa, Wiraga (4W)\n2. Jeda: (/) sedhela, (//) suwe, (///) rampung; parafrase ngowahi dadi gancaran',
        },
        {
          heading: 'Tembung Rinengga Wajib Hafal',
          detail:
            'Klasifikasi:\n1. Tembung Saroja (adhem ayem)\n2. Tembung Entar / kiasan (dawa tangane)\n3. Tembung Garba / gabungan (narendra)',
        },
      ],
      companionNotes: [
        'LKS MGMP Sidoarjo: Panggurit Jawa Timur kerep nggunakake tema kali/tambak Delta kanthi pelafalan cetha antarane d/dh lan t/th.',
        'Ati-ati mbedakake Guru Swara (vokal pada) karo Guru Sastra (konsonan pada).',
      ],
      examples: [
        {
          title: 'Analisis Panyitra & Lelewane Basa',
          caseText: '"Swara angin esuk ngelus godhong pring ori"',
          sasKey: 'Panyitra pangrungu + paningal sarta majas personifikasi ("ngelus").',
        },
        {
          title: 'Nentokake Purwakanthi',
          caseText: 'Ukara "Sluman slumun slamet" ngulang konsonan s-l-m.',
          sasKey: 'Kalebu Purwakanthi Guru Sastra.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText: 'Lair = Tipografi, Diksi, Panyitra, Majas, Purwakanthi | Batin = Tema, Rasa, Nada, Amanat | Maca = 4W | Jeda: /, //, ///.',
    },
    {
      id: 'bjawa-bab-2',
      number: 2,
      title: 'Unggah-Ungguh Basa Jawa, Sesorah & Upacara Adat Jawa',
      illustrationId: 'bjawa-unggah-ungguh',
      summary:
        'Penguasaan undha-usuk basa (Ngoko/Krama Lugu-Alus), struktur teks Sesorah vs Pranatacara, sarta makna filosofis lan ubarampe Upacara Adat Jawa (Tedhak Siten, Mitoni, Mantenan, Ruwatan).',
      readingPassage: {
        title: 'Pambuka Sesorah & Filosofi Upacara Adat Jawa (Sastri Basa XI)',
        source: 'Adaptasi Buku Sastri Basa Kelas XI Dindik Jawa Timur',
        excerpt:
          'Nuwun, Bapak Kepala Sekolah ingkang kinurmatan saha para tamu ingkang kula urmati. Upacara adat Jawa kados dene Tingkeban (Mitoni) lan Tedhak Siten mujudaken pandonga dhumateng Gusti supados jabang bayi pinaringan keslametan, kemandirian, saha budi pekerti luhur.',
      },
      visualTables: [
        {
          title: 'Matriks Undha-Usuk Basa Jawa & Struktur Sesorah / Pranatacara',
          headers: ['Ragam / Konsep', 'Pangerten, Aturan & Bedane', 'Tuladha Baku / Pantangan'],
          rows: [
            [
              'Ngoko Lugu vs\nNgoko Alus',
              'Bedane:\n1. Ngoko Lugu: 100% tembung ngoko tanpa krama (kanggo kanca raket/wong tuwa marang bocah)\n2. Ngoko Alus: ngoko + krama inggil ing tembung kriya/ganti (akrab nanging tetep ngurmati)',
              'Lugu: "Kowe sesuk arep lunga?"\nAlus: "Panjenengan sesuk arep tindak?"',
            ],
            [
              'Krama Lugu vs\nKrama Alus (Inggil)',
              'Bedane:\n1. Krama Lugu: krama madya tanpa krama inggil (kanggo wong anyar/sadrajat resmi)\n2. Krama Alus: krama + krama inggil (wong liya) + krama andhap (awak dhewe)',
              'Pantangan Keras:\nAja nganti "kula dhahar/kondur" -> Bener: "kula nedha/wangsul".',
            ],
            [
              'Sesorah vs\nPranatacara',
              'Bedane:\n1. Sesorah (Pamedharsabda): pidato ngandharake gagasan\n2. Pranatacara (MC): pemandu rantaman adicara\nStruktur Sesorah (5 Bagian):\nSalam Pambuka -> Purwaka -> Surasa (isi) -> Dudutan -> Wasana.',
              '4 Metode Sesorah:\nEkstemporan (catatan inti, paling apik), Manuskrip, Memoriter, Impromptu.',
            ],
          ],
        },
        {
          title: 'Tabel Upacara Adat Jawa (Sastri Basa XI): Tujuan, Ubarampe & Pralambang',
          headers: ['Upacara Adat', 'Wektu & Ubarampe Khas', 'Pralambang / Nilai Luhur'],
          rows: [
            [
              'Mitoni / Tingkeban',
              'Wektu: Kandhutan 7 wulan anak kapisan.\nUbarampe:\nSiraman, pecah cengkir gading (gambar Kamajaya-Ratih), rujak pitu.',
              'Pralambang:\nKasucian lair-batin lan pandonga supaya bayi lair slamet sarta rupawan/saleh.',
            ],
            [
              'Tedhak Siten',
              'Wektu: Bayi umur 7 lapan (±8 wulan) sepisanan ngidak lemah.\nUbarampe:\n1. Jadah 7 warna\n2. Andha tebu wulung\n3. Kurungan ayam isi barang',
              'Pralambang:\n1. Jadah 7 warna: rintangan urip\n2. Tebu wulung: antebing kalbu (keteguhan ati)\n3. Kurungan: pilihan profesi mangsa ngarep.',
            ],
            [
              'Mantenan (Panggih) &\nRuwatan (Sukerta)',
              'Mantenan:\nBalang gantal, ngidak endhog, kacar-kucur, sungkeman.\nRuwatan:\nNgreksa bocah sukerta (kayata ontang-anting) nganggo wayang Lakon Murwakala.',
              'Nilai:\nMantenan: kasetyan, tanggung jawab nafkah, bekti wong tuwa.\nRuwatan: nyuwun pangayoman Gusti saka bala.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Pantangan Krama Inggil',
          detail:
            'Aturan Baku:\n1. Tindak, kondur, dhahar, sare, ngendika HANYA kanggo wong liya sing diurmati\n2. Kanggo awak dhewe wajib nganggo: kesah, wangsul, nedha, tilem, matur',
        },
        {
          heading: 'Lima Bagian Baku Sesorah',
          detail:
            'Urutan Struktur:\n1. Salam Pambuka\n2. Purwaka Basa (pakurmatan & syukur)\n3. Surasa Basa (isi pokok)\n4. Dudutan / Pangarep-arep\n5. Wasana Basa (nyuwun pangapura & salam)',
        },
        {
          heading: 'Empat Metode Sesorah',
          detail:
            'Pilihan Metode:\n1. Ekstemporan (nyiapake cathetan garis besar)\n2. Manuskrip (maca naskah lengkap)\n3. Memoriter (apalan)\n4. Impromptu (dadakan)',
        },
        {
          heading: 'Pranatacara vs Pamedharsabda',
          detail:
            'Bedane:\n1. Pranatacara (MC): ngatur urutane adicara kanthi busana lan patrap trapsila\n2. Pamedharsabda: tokoh sing ngaturake sesorah/isi pidato',
        },
        {
          heading: 'Filosofi Upacara Adat Jawa',
          detail:
            'Kunci Hafalan:\n1. Mitoni = 7 wulan ngandhut (cengkir gading)\n2. Tedhak Siten = 7 lapan ngidak lemah (jadah 7 warna, tebu wulung, kurungan)\n3. Ruwatan = ngresiki sukerta (Lakon Murwakala)',
        },
      ],
      companionNotes: [
        'Jebakan Langganan SAS Jatim: "Kula badhe kondur/dhahar" = SALAH. Jawaban baku = "Kula badhe wangsul / nedha".',
        'Tedhak Siten sering ditanyakan makna jadah 7 warna (simbol rintangan hidup) dan tangga tebu wulung (antebing kalbu/keteguhan hati).',
      ],
      examples: [
        {
          title: 'Mbenerake Ukara Krama',
          caseText: 'Salah: "Kula badhe kondur rumiyin amargi sampun sonten."',
          sasKey: 'Ganti "kondur" dadi "wangsul" ("Kula badhe wangsul rumiyin...").',
        },
        {
          title: 'Makna Ubarampe Tedhak Siten',
          caseText: 'Bayi dituntun menaiki tangga dari tebu wulung (tebu ungu) lalu masuk kurungan.',
          sasKey: 'Tangga tebu melambangkan keteguhan hati ("antebing kalbu") menggapai cita-cita tinggi.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText: 'Krama Inggil = Kanggo Wong Liya | Sesorah = Salam-Purwaka-Surasa-Dudutan-Wasana | Mitoni = 7 bln hamil; Tedhak Siten = 7 lapan injak tanah.',
    },
    {
      id: 'bjawa-bab-3',
      number: 3,
      title: 'Cerkak (Crita Cekak) Budaya Lokal & Aksara Jawa (Murda, Rekan, Swara)',
      illustrationId: 'bjawa-cerkak-aksara',
      summary:
        'Kajian unsur intrinsik-ekstrinsik cerkak kearifan lokal Jawa Timur sarta kaidah panulisan 8 Aksara Murda, 5 Aksara Rekan, 5 Aksara Swara, Angka Jawa, lan Sandhangan.',
      readingPassage: {
        title: 'Pethilan Cerkak: "Canthing ing Kampung Jetis"',
        source: 'Adaptasi Bab Cerkak Sastri Basa Kelas XI (Batik Jetis Sidoarjo)',
        excerpt:
          'Saben esuk ing Kampung Jetis, Sidoarjo, Mbah Sarmi nyumet kompor cilik lan nyiapake malam kanggo mbatik motif beras utah. Rini, putune sing sekolah ing SMA, tetep njaga warisan canthing tulis iku. "Batik tulis iku dudu mung kain, Nduk, nanging donga lan kesabaran," ngendikane Mbah Sarmi.',
      },
      visualTables: [
        {
          title: 'Matriks Aksara Jawa Khusus & Sandhangan Wajib Hafal (Sastri Basa XI)',
          headers: ['Jinis Aksara / Sandhangan', 'Daftar, Cacah & Aturan Baku', 'Tuladha Penerapan'],
          rows: [
            [
              'Aksara Murda (8)',
              'Daftar:\nNa, Ka, Ta, Sa, Pa, Nya, Ga, Ba (8 aksara).\nAturan Baku:\n1. Kanggo huruf kapital jeneng tokoh/kutha/lembaga\n2. Cukup 1 aksara murda ing wiwitan tembung\n3. HARAM dipangkon ing pungkasan tembung',
              'Tuladha:\nSidoarjo -> Murda Sa\nSurabaya -> Murda Sa',
            ],
            [
              'Aksara Rekan (5)',
              'Daftar:\nKha, Dza, Fa/Va, Za, Gha (5 aksara).\nAturan Baku:\nNganggo tandha cecek telu (titik 3) ing ndhuwure aksara dasar kanggo tembung serapan Arab/asing.',
              'Tuladha:\nZakat (Ja+3 titik)\nFajar (Pa+3 titik)\nKhatib (Ka+3 titik)',
            ],
            [
              'Aksara Swara (5) &\nAngka Jawa (10)',
              'Aksara Swara:\nA, I, U, E, O (vokal kapital jeneng sasi/negara/wong manca; HARAM dadi pasangan).\nAngka Jawa (0–9):\nWajib diapit Pada Pangkat (: ... :) supaya ora diwaca aksara carakan.',
              'Swara: Agustus, Eropa, Umar.\nAngka: : 17 : Agustus : 1945 :',
            ],
            [
              'Tiga Kelompok\nSandhangan Jawa',
              'Pembagian:\n1. Swara: wulu (i), suku (u), taling (e), pepet (ê), taling tarung (o)\n2. Panyigeg Wanda: wignyan (-h), layar (-r), cecak (-ng), pangkon (mati)\n3. Wyanjana: cakra (-ra-), keret (-rê-), pengkal (-ya-)',
              'Tuladha:\nKraton (cakra)\nKreta (keret)\nKyai (pengkal)',
            ],
          ],
        },
        {
          title: 'Tabel Unsur Intrinsik-Ekstrinsik Cerkak Budaya Lokal',
          headers: ['Unsur Cerkak', 'Pangerten & Ragam Komponen', 'Tuladha ing Cerkak Jetis'],
          rows: [
            [
              'Paraga, Watak &\nAlur / Latar',
              'Unsur:\n1. Paraga: Protagonis, Antagonis, Tritagonis (pelukisan Analitik/Dramatik)\n2. Alur: Maju, Mundur, Campuran\n3. Latar: Panggonan, Wektu, Swasana',
              'Tuladha:\nRini setya nglestarekake batik tulis Kampung Jetis ing wayah esuk.',
            ],
            [
              'Panyawang (POV) &\nNilai Ekstrinsik',
              'Sudut Pandang:\n1. Wong kapisan ("aku")\n2. Wong katelu ("dheweke"/jeneng tokoh)\nNilai Ekstrinsik:\nNilai budaya, sosial, ekonomi, lan religi masyarakat.',
              'Tuladha:\nNyebut jeneng "Mbah Sarmi lan Rini" = Wong katelu.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Daftar 8 Aksara Murda',
          detail:
            'Cacah & Aturan:\nNa, Ka, Ta, Sa, Pa, Nya, Ga, Ba.\n1. Dipakai ing wiwitan jeneng tokoh/kutha/lembaga\n2. TIDAK BOLEH dipangkon ing pungkasaning tembung',
        },
        {
          heading: '5 Aksara Rekan (Titik Tiga)',
          detail:
            'Daftar Lengkap:\nKha (ka+3 titik), Dza (da+3 titik), Fa/Va (pa+3 titik), Za (ja+3 titik), Gha (ga+3 titik) kanggo tembung serapan Arab/asing.',
        },
        {
          heading: '5 Aksara Swara & Angka Jawa',
          detail:
            'Ketentuan:\n1. Aksara Swara (A, I, U, E, O): vokal kapital jeneng sasi/negara (ora kena dadi pasangan)\n2. Angka Jawa wajib diapit Pada Pangkat (:)',
        },
        {
          heading: 'Tiga Kelompok Sandhangan',
          detail:
            'Jenis Sandhangan:\n1. Swara: wulu, suku, taling, pepet, taling tarung\n2. Panyigeg: wignyan (-h), layar (-r), cecak (-ng), pangkon\n3. Wyanjana: cakra (-ra-), keret (-rê-), pengkal (-ya-)',
        },
        {
          heading: 'Analisis Cerkak Jawa Timur',
          detail:
            'Aspek Penting:\nPahami paraga, watak (analitik/dramatik), alur, latar, panyawang (wong kapisan/katelu), lan nilai kearifan lokal.',
        },
      ],
      companionNotes: [
        'Latihan MGMP Sidoarjo: Praktik menulis "Sidoarjo", "Surabaya", "Gajah Mada" memakai Murda serta "Zakat/Fitrah/Khusyuk" memakai Rekan.',
        'Aturan wajib: bila huruf depan nama tidak punya Aksara Murda, geser ke suku kata berikutnya yang punya Aksara Murda.',
      ],
      examples: [
        {
          title: 'Transliterasi "Fajar" lan "Zakat"',
          caseText: 'Kata berfonem /f/ dan /z/ ditulis ke aksara Jawa.',
          sasKey: 'Gunakan Aksara Rekan Fa (Pa + titik tiga) dan Aksara Rekan Za (Ja + titik tiga).',
        },
        {
          title: 'Nilai Budaya Cerkak Kampung Jetis',
          caseText: 'Rini tetap menekuni batik canthing tulis di tengah murahnya kain cap pabrikan.',
          sasKey: 'Amanat pelestarian warisan Batik Tulis Jetis Sidoarjo dan ketekunan generasi muda.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText: 'Murda = 8 (haram pangkon) | Rekan = 5 (3 titik) | Swara = 5 (bukan pasangan) | Angka = diapit Pada Pangkat (: ... :).',
    },
  ],
  quickReviewPoints: [
    'Geguritan bebas guru gatra/wilangan/lagu; Macapat (Serat Wedhatama) kaiket guru gatra, wilangan, lan guru lagu.',
    'Purwakanthi = Guru Swara (vokal), Guru Sastra (konsonan), Lumaksita (kata sambung); Baca = 4W; Jeda = /, //, ///.',
    'Krama Inggil (dhahar, tindak, kondur, sare, ngendika) haram untuk diri sendiri; diri sendiri pakai nedha, kesah, wangsul, tilem, matur.',
    'Sesorah = Salam -> Purwaka -> Surasa -> Dudutan -> Wasana; Upacara Adat: Mitoni (7 bln hamil), Tedhak Siten (7 lapan), Ruwatan.',
    '8 Aksara Murda (Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba) tidak boleh dipangkon; 5 Aksara Rekan (Kha, Dza, Fa/Va, Za, Gha) bertitik tiga.',
    '5 Aksara Swara (A, I, U, E, O) tidak boleh jadi pasangan; Angka Jawa wajib diapit Pada Pangkat (:).',
  ],
  coreRules: [
    { title: 'Geguritan & Macapat', formula: '4W (Wicara-Wirama-Wirasa-Wiraga) | Macapat: Guru Gatra-Wilangan-Lagu' },
    { title: 'Krama Inggil vs Andhap', formula: 'Wong Liya: tindak-kondur-dhahar | Diri Sendiri: kesah-wangsul-nedha' },
    { title: 'Aksara Khusus Jawa', formula: '8 Murda (No Pangkon) | 5 Rekan (3 Titik) | 5 Swara (No Pasangan)' },
    { title: 'Upacara Adat Jawa', formula: 'Mitoni (7 bln hamil) | Tedhak Siten (jadah 7 warna, kurungan, tebu wulung)' },
  ],
  sasTips: [
    'Cek kata kerja dan subjek pada soal Unggah-Ungguh: tolak opsi memakai "kula kondur / kula dhahar / kula sare".',
    'Pada soal Tedhak Siten, ingat makna jadah 7 warna (rintangan hidup), tangga tebu wulung (antebing kalbu), dan kurungan (pilihan profesi).',
    'Pada soal Purwakanthi, cek bunyi akhir sama (Swara), konsonan awal sama (Sastra), atau pengulangan kata antarlarik (Lumaksita).',
    'Pada soal Aksara Murda, pastikan huruf terakhir mati tidak pernah ditulis memakai Aksara Murda + pangkon.',
  ],
  officialSources: [
    {
      title: 'Portal Resmi Dinas Pendidikan Provinsi Jawa Timur & Cabdin Wilayah Sidoarjo',
      publisher: 'Dindik Provinsi Jawa Timur',
      description: 'Rujukan kebijakan kurikulum muatan lokal Bahasa Jawa (Sastri Basa & Modul CP Fase F TA 2026–2027) SMA/SMK seluruh kabupaten/kota di Jawa Timur termasuk Sidoarjo.',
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
      title: 'Ruangguru & Kompas Skola — Prediksi Soal Bahasa Jawa SMA',
      publisher: 'Ruangguru & Kompas.com',
      description: 'Artikel pembahasan unggah-ungguh basa, geguritan, macapat, sesorah, dan aksara Jawa yang selaras dengan latihan soal PAS/SAS.',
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
