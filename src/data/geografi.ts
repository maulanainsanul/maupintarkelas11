import type { Subject } from '../types';

export const geografiSubject: Subject = {
  id: 'geografi-11',
  code: 'GEO-11',
  name: 'Geografi (Peminatan IPS)',
  shortName: 'Geografi',
  category: 'Peminatan IPS',
  audioLang: 'id-ID',
  texture: 'mc-tex-moss',
  accentHex: '#466925',
  bookRef: 'Budi Handoyo & Nisa Maulia — Geografi untuk SMA/MA Kelas XI (Edisi Revisi Kemendikdasmen · TA 2026–2027)',
  description:
    'Mempelajari Posisi Strategis Indonesia & Pengenalan SIG/Penginderaan Jauh, Pengelolaan Sumber Daya Alam Berkelanjutan, Keragaman Hayati (Wallace–Weber, Bioma, Konservasi), serta Dinamika Kependudukan, Perubahan Iklim & Mitigasi Bencana.',
  chapters: [
    {
      id: 'geo-bab-1',
      number: 1,
      title: 'Posisi Strategis Indonesia, Poros Maritim & SIG Dasar',
      illustrationId: 'geo-posisi-maritim',
      summary:
        'Letak astronomis, geografis, dan geologis menjadikan Indonesia beriklim tropis, dilintasi jalur dagang ALKI I–III, kaya tanah vulkanik, menjadi Poros Maritim Dunia, dan dianalisis lewat Penginderaan Jauh & SIG.',
      readingPassage: {
        title: 'Teks Geografis: "Posisi Silang Indonesia, ALKI II & Koridor Maritim Selat Madura"',
        source: 'Adaptasi Buku Paket Geografi Kelas XI Edisi Revisi Kemendikdasmen (Budi Handoyo & Nisa Maulia)',
        excerpt:
          'Posisi geografis Indonesia di antara Benua Asia dan Australia serta Samudra Hindia dan Pasifik dilalui tiga Alur Laut Kepulauan Indonesia (ALKI I, II, dan III). Koridor Selat Madura dan Pelabuhan Tanjung Perak–Teluk Lamong terhubung langsung menuju ALKI II (Selat Lombok–Makassar) sebagai urat nadi perdagangan Jawa Timur dan kawasan timur Indonesia.',
      },
      visualTables: [
        {
          title: 'Tiga Dimensi Letak Indonesia, Batas Darat & Pola Angin Monsun',
          headers: ['Dimensi / Fenomena', 'Koordinat, Batas & Pengaruh', 'Tantangan / Kunci Ulangan'],
          rows: [
            [
              'Letak Astronomis\n(6° LU–11° LS &\n95° BT–141° BT)',
              'Pengaruh:\n1. Lintang: iklim tropis dengan sinar surya sepanjang tahun\n2. Bujur: terbagi 3 zona waktu -> WIB (105° BT, +7), WITA (120° BT, +8), WIT (135° BT, +9)',
              'Kunci Konversi:\nGeser ke timur +1 jam per zona; ke barat -1 jam per zona.',
            ],
            [
              'Letak Geografis &\nALKI I–III',
              'Posisi & Jalur:\nDi antara Benua Asia–Australia serta Samudra Hindia–Pasifik.\nJalur ALKI:\n1. ALKI I: Selat Sunda–Karimata\n2. ALKI II: Selat Lombok–Makassar\n3. ALKI III: Laut Banda–Maluku',
              'Dampak:\nUntungkan jalur niaga dunia; rawan illegal fishing & penyelundupan.',
            ],
            [
              'Letak Geologis &\nAngin Monsun',
              'Lempeng & Angin:\n1. Pertemuan Eurasia, Indo-Australia, Pasifik -> tanah vulkanik subur & geotermal\n2. Monsun Barat (Okt–Apr): basah -> musim hujan\n3. Monsun Timur (Apr–Okt): kering -> musim kemarau',
              'Tantangan:\nBerada di Ring of Fire sehingga rawan gempa, tsunami & erupsi.',
            ],
          ],
        },
        {
          title: 'Batas Laut UNCLOS 1982, 5 Pilar Maritim & Pengenalan Indraja/SIG',
          headers: ['Batas Laut / Konsep', 'Ukuran, Hak & Tahapan Kerja', 'Kunci Ulangan'],
          rows: [
            [
              'Batas Laut\nUNCLOS 1982',
              'Tiga Zona:\n1. Laut Teritorial (12 mil): kedaulatan penuh udara, air & dasar laut\n2. Zona Tambahan (24 mil): pengawasan bea cukai, fiskal & imigrasi\n3. ZEE (200 mil): hak berdaulat eksplorasi & eksploitasi SDA laut',
              'Kunci:\nKapal asing dilarang menangkap ikan tanpa izin di ZEE 200 mil.',
            ],
            [
              '5 Pilar Poros\nMaritim Dunia',
              'Lima Pilar:\n1. Budaya maritim\n2. Penjagaan SDA laut\n3. Infrastruktur & tol laut\n4. Diplomasi maritim\n5. Pertahanan maritim',
              'Dampak:\nTol laut menekan disparitas harga bahan pokok antarpulau.',
            ],
            [
              'Penginderaan Jauh &\nSIG (CP Keterampilan)',
              'Konsep:\n1. Citra Satelit/Indraja merekam rona, bentuk, tekstur & asosiasi objek\n2. SIG mengolah data spasial & atribut lewat teknik tumpang susun (overlay)',
              'Manfaat:\nMemetakan jalur rawan abrasi, banjir, dan zonasi tambak pesisir.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Letak Astronomis & Tiga Zona Waktu',
          detail:
            'Posisi & Pembagian:\n1. Lintang 6° LU–11° LS menciptakan iklim tropis sepanjang tahun\n2. Bujur 95° BT–141° BT membagi Indonesia -> WIB (105° BT), WITA (120° BT), dan WIT (135° BT)',
        },
        {
          heading: 'Letak Geografis, Batas Darat & ALKI I–III',
          detail:
            'Posisi Silang:\n1. Terletak antara 2 benua (Asia–Australia) dan 2 samudra (Hindia–Pasifik)\n2. Jalur pelayaran internasional: ALKI I (Sunda), ALKI II (Lombok–Makassar), ALKI III (Banda–Maluku)\n3. Batas darat langsung: Malaysia, Papua Nugini, dan Timor Leste',
        },
        {
          heading: 'Letak Geologis & Pola Angin Monsun',
          detail:
            'Dinamika Alam:\n1. Pertemuan 3 lempeng (Eurasia, Indo-Australia, Pasifik) membentuk gunung api subur sekaligus rawan gempa/tsunami\n2. Monsun Barat (Okt–Apr) membawa musim hujan; Monsun Timur (Apr–Okt) membawa musim kemarau',
        },
        {
          heading: 'Batas Laut UNCLOS 1982 & 5 Pilar Maritim',
          detail:
            'Kedaulatan Maritim:\n1. Laut Teritorial: 12 mil laut (kedaulatan penuh)\n2. Zona Tambahan: 24 mil laut (pengawasan pabean-imigrasi)\n3. ZEE: 200 mil laut (hak berdaulat pemanfaatan SDA)\n4. 5 Pilar: budaya, SDA laut, tol laut, diplomasi, pertahanan maritim',
        },
        {
          heading: 'Penginderaan Jauh & SIG untuk Kajian Wilayah',
          detail:
            'Alat Analisis Spasial:\n1. Interpretasi citra memanfaatkan unsur rona, warna, bentuk, ukuran, pola, dan situs\n2. SIG menggabungkan beberapa peta tematik (overlay) untuk pemetaan SDA dan rawan bencana',
        },
      ],
      companionNotes: [
        'Geografi Sidoarjo: Terletak di Delta Brantas (7°23’–7°35’ LS, 112°31’–112°54’ BT, WIB), diapit Kali Mas, Kali Porong, dan Selat Madura.',
        'Jebakan UNCLOS: Jangan tertukar Teritorial (12 mil), Tambahan (24 mil), dan ZEE (200 mil laut).',
      ],
      examples: [
        {
          title: 'Konversi Zona Waktu Indonesia',
          caseText: 'Kapal berangkat dari Tanjung Priok (WIB) pukul 08.00 WIB menghubungi cabang Jayapura (WIT).',
          sasKey: 'Selisih WIB (+7) ke WIT (+9) adalah +2 jam, jadi di Jayapura pukul 10.00 WIT.',
        },
        {
          title: 'Penegakan Hukum di ZEE 200 Mil',
          caseText: 'Kapal ikan asing menangkap ikan ilegal pada jarak 150 mil laut dari garis pangkal Natuna.',
          sasKey: 'Berada di dalam ZEE 200 mil sehingga RI berhak menindak pencurian sumber daya laut tersebut.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 1',
      goldenRuleText:
        'Astronomis (WIB/WITA/WIT) | Geografis (ALKI I–III) | Geologis (3 Lempeng) | UNCLOS: Teritorial 12, Tambahan 24, ZEE 200 mil.',
    },
    {
      id: 'geo-bab-2',
      number: 2,
      title: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      illustrationId: 'geo-sda-berkelanjutan',
      summary:
        'Sumber Daya Alam diklasifikasikan berdasar pemulihan dan golongan bahan tambang A/B/C serta dikelola melalui AMDAL, ekoefisiensi, reklamasi, dan hilirisasi berkelanjutan.',
      readingPassage: {
        title: 'Bacaan Studi Kasus SDA: "Tata Kelola Ekosistem Tambak Pesisir & Pengendalian Lumpur Porong"',
        source: 'Modul Pendamping Geografi SMA Jawa Timur & Konteks Kabupaten Sidoarjo',
        excerpt:
          'Wilayah pesisir timur Sidoarjo (Waru, Sedati, Buduran, Sidoarjo, Candi, Tanggulangin, Jabon) merupakan sentra budidaya perikanan air payau bandeng dan udang terbesar di Jawa Timur. Keberlanjutan tambak bergantung pada pengendalian pencemaran industri Kali Porong, pencegahan intrusi air laut, serta penyusunan AMDAL ketat pada kawasan industri.',
      },
      visualTables: [
        {
          title: 'Klasifikasi SDA, Golongan Tambang A/B/C & Sebarannya di Indonesia',
          headers: ['Kategori / Golongan SDA', 'Pengertian & Komoditas Utama', 'Sebaran / Kunci Ulangan'],
          rows: [
            [
              'SDA Terbarukan vs\nTak Terbarukan',
              'Perbedaan:\n1. Terbarukan: cepat pulih (air, hutan, surya, angin, geotermal)\n2. Tak Terbarukan: terbentuk jutaan tahun (minyak, batu bara, logam)',
              'Potensi RI:\nMemiliki ~40% cadangan panas bumi dunia sepanjang Cincin Api.',
            ],
            [
              'Golongan A (Strategis) &\nGolongan B (Vital)',
              'Perbedaan:\n1. Golongan A (Strategis bagi pertahanan & negara): minyak, gas, batu bara, nikel, timah\n2. Golongan B (Vital bagi hajat hidup): emas, perak, tembaga, bauksit, besi',
              'Sebaran:\nA: Cepu, Kaltim, Bangka, Sulteng\nB: Mimika Papua (tembaga-emas), Bintan (bauksit).',
            ],
            [
              'Golongan C\n(Industri Rakyat)',
              'Pengertian:\nMineral non-strategis bahan baku industri bangunan.\nContoh:\nPasir, batu gamping/kapur, tanah liat, marmer.',
              'Sebaran:\nTersebar merata di kawasan karst dan dataran Jawa–Nusantara.',
            ],
          ],
        },
        {
          title: 'Tabel Prinsip Pengelolaan SDA Berkelanjutan, AMDAL & Hilirisasi',
          headers: ['Instrumen Pengelolaan', 'Pengertian & Tujuan Ekologis', 'Contoh Penerapan'],
          rows: [
            [
              'AMDAL\n(Analisis Dampak)',
              'Pengertian:\nKajian kelayakan lingkungan sebelum izin usaha proyek berisiko diterbitkan.\nTujuan:\nMencegah pencemaran air, tanah, udara, dan konflik warga.',
              'Contoh:\nKawasan industri dan tambang wajib lulus dokumen AMDAL.',
            ],
            [
              'Ekoefisiensi &\nEnergi Terbarukan',
              'Pengertian:\nProduksi optimal dengan limbah minimal & energi ramah lingkungan.\nTujuan:\nMenghemat SDA fosil serta menekan emisi gas rumah kaca.',
              'Contoh:\nPLTP (panas bumi) dan panel surya atap pabrik.',
            ],
            [
              'Reklamasi Pascatambang &\nHilirisasi (Smelter)',
              'Perbedaan:\n1. Reklamasi: menutup lubang galian, menebar topsoil, dan reboisasi lahan bekas tambang\n2. Hilirisasi: mengolah bijih mentah di smelter dalam negeri agar bernilai tambah tinggi',
              'Contoh:\nHilirisasi bijih nikel Sulawesi menjadi bahan baku baterai EV.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'SDA Terbarukan vs Tak Terbarukan & Hayati/Nonhayati',
          detail:
            'Perbedaan:\n1. Terbarukan (Renewable): cepat pulih kembali (air, hutan, surya, angin, geotermal)\n2. Tak Terbarukan (Non-Renewable): butuh jutaan tahun terbentuk (minyak, batu bara, mineral logam)',
        },
        {
          heading: 'Penggolongan Bahan Galian A, B, C & Sebaran',
          detail:
            'Tiga Golongan:\n1. Golongan A (Strategis): minyak bumi, gas, batu bara, nikel, timah\n2. Golongan B (Vital): emas, perak, tembaga, bauksit, besi\n3. Golongan C (Industri): pasir, batu kapur, tanah liat, marmer',
        },
        {
          heading: 'Potensi Kehutanan, Kelautan & Panas Bumi',
          detail:
            'Kekayaan Nasional:\n1. Hutan hujan tropis dan mangrove penahan abrasi pesisir\n2. Perikanan tangkap & budidaya tambak\n3. Sekitar 40% cadangan geotermal dunia di jalur gunung api Indonesia',
        },
        {
          heading: 'AMDAL & Prinsip Ekoefisiensi',
          detail:
            'Instrumen Kelestarian:\n1. AMDAL menilai kelayakan dampak lingkungan proyek sebelum izin terbit\n2. Ekoefisiensi meminimalkan limbah sekaligus menghemat energi dan bahan baku',
        },
        {
          heading: 'Reklamasi Pascatambang & Hilirisasi Smelter',
          detail:
            'Perbedaan:\n1. Reklamasi: pemulihan bentuk lahan, penebaran tanah pucuk (topsoil), dan penanaman vegetasi pascatambang\n2. Hilirisasi: pengolahan bijih mentah di smelter domestik untuk meningkatkan nilai tambah ekonomi',
        },
      ],
      companionNotes: [
        'Konteks Sidoarjo: Pengelolaan tambak bandeng pesisir timur Sidoarjo menuntut kendali limbah Kali Porong dan sabuk hijau mangrove.',
        'Hafal kilat tambang: Golongan A (Strategis = minyak, batu bara, nikel, timah); Golongan B (Vital = emas, tembaga, bauksit); Golongan C (Industri = kapur, pasir).',
      ],
      examples: [
        {
          title: 'Reklamasi Lahan Pascatambang',
          caseText: 'Perusahaan tambang menutup lubang galian, menebar topsoil, dan menanam pohon endemik kembali.',
          sasKey: 'Wujud pengelolaan SDA berkelanjutan untuk memulihkan ekosistem hutan.',
        },
        {
          title: 'Keunggulan Geotermal Indonesia',
          caseText: 'Mengapa Indonesia memiliki sekitar 40% cadangan energi panas bumi dunia?',
          sasKey: 'Karena terletak di jalur Cincin Api Pasifik dengan ratusan gunung api aktif.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 2',
      goldenRuleText:
        'Galian: A (Strategis), B (Vital), C (Industri) | Berkelanjutan = AMDAL + Ekoefisiensi + Reklamasi + Hilirisasi Smelter.',
    },
    {
      id: 'geo-bab-3',
      number: 3,
      title: 'Keragaman Hayati, Dinamika Kependudukan & Mitigasi Bencana',
      illustrationId: 'geo-wallace-weber',
      summary:
        'Kajian wilayah Fase F memadukan sebaran flora–fauna (Wallace–Weber, bioma, in-situ/ex-situ), dinamika kependudukan (piramida penduduk, bonus demografi, IPM), serta mitigasi bencana dan perubahan iklim.',
      readingPassage: {
        title: 'Bacaan Ekologi & Kependudukan: "Wallace–Weber, Bonus Demografi & Mitigasi Pesisir"',
        source: 'Buku Paket Geografi Kelas XI Edisi Revisi Kemendikdasmen & Konteks Jawa Timur',
        excerpt:
          'Pulau Jawa termasuk Jawa Timur berada di sebelah barat Garis Wallace (Zona Asiatis) dengan sabuk hijau mangrove pesisir timur sebagai benteng alami abrasi dan banjir rob akibat perubahan iklim. Di sisi lain, struktur penduduk usia produktif (15–64 tahun) membuka peluang Bonus Demografi apabila diimbangi peningkatan pendidikan dan kesehatan (IPM).',
      },
      visualTables: [
        {
          title: 'Zona Zoogeografi (Wallace & Weber), Bioma Dunia & Konservasi Hayati',
          headers: ['Zona / Konsep Hayati', 'Wilayah, Ciri Fauna/Flora & Faktor', 'Kunci Hafalan Ulangan'],
          rows: [
            [
              '3 Zona Fauna RI\n(Wallace & Weber)',
              'Pembagian Barat ke Timur:\n1. Asiatis / Sunda (Barat Wallace): Sumatra, Jawa, Bali, Kalimantan -> gajah, harimau, badak, orangutan; meranti & Rafflesia\n2. Peralihan / Wallacea (antara Wallace–Weber): Sulawesi, NTT/NTB, Maluku Barat -> komodo, anoa, babirusa, maleo; cendana\n3. Australis / Sahul (Timur Weber): Papua, Aru -> kanguru pohon, kuskus, cenderawasih; sagu & matoa',
              'Urutan Barat -> Timur:\nWAllace dulu, baru WEber.',
            ],
            [
              '4 Faktor Sebaran &\n6 Bioma Dunia',
              'Faktor & Bioma:\n1. Faktor: Klimatik (iklim), Edafik (tanah), Fisiografis (ketinggian), Biotik\n2. Bioma: Hutan Hujan Tropis, Sabana, Gurun, Hutan Gugur, Taiga (konifer pinus), Tundra (lumut kutub)',
              'Kunci:\nTaiga = hutan jarum sub-arktik; Tundra = padang lumut beku.',
            ],
            [
              'Konservasi\nIn-Situ vs Ex-Situ',
              'Perbedaan:\n1. In-Situ: pelestarian di dalam habitat aslinya (Taman Nasional, Cagar Alam, Suaka Margasatwa)\n2. Ex-Situ: pelestarian di luar habitat aslinya (Kebun Raya, Taman Safari, Bank Benih)',
              'Contoh:\nIn-Situ: TN Komodo, Mangrove Pulau Lusi\nEx-Situ: Kebun Raya Purwodadi, Taman Safari.',
            ],
          ],
        },
        {
          title: 'Dinamika Kependudukan (SDM/Bonus Demografi) & Mitigasi Bencana (CP/ATP)',
          headers: ['Konsep Penduduk / Bencana', 'Rumus, Klasifikasi & Tahapan', 'Kunci Aplikasi'],
          rows: [
            [
              'Dinamika Penduduk &\n3 Piramida Penduduk',
              'Faktor & Piramida:\n1. Pertumbuhan Total = (Lahir - Mati) + (Imigrasi - Emigrasi)\n2. Piramida Muda/Ekspansif: kelahiran tinggi (negara berkembang)\n3. Stasioner/Granat: seimbang muda-dewasa\n4. Tua/Konstruktif: angka kelahiran rendah, lansia dominan',
              'Kunci:\nDependency Ratio = (Penduduk Non-Produktif / Usia 15–64 th) × 100.',
            ],
            [
              'Bonus Demografi &\nKualitas SDM (IPM)',
              'Pengertian:\nKeuntungan ekonomi saat penduduk usia produktif (15–64 th) > non-produktif (<15 & >=65 th), menuntut rasio ketergantungan rendah & IPM tinggi.',
              'Syarat Sukses:\nPendidikan vokasi, kesehatan, dan tersedianya lapangan kerja.',
            ],
            [
              'Siklus Mitigasi Bencana\n& Perubahan Iklim',
              'Tiga Tahap BNPB:\n1. Prabencana: pemetaan rawan, jalur evakuasi, simulasi, kearifan lokal\n2. Tanggap Darurat: evakuasi korban, logistik, posko darurat\n3. Pascabencana: rehabilitasi layanan & rekonstruksi infrastruktur',
              'Mitigasi Struktural vs Non-Struktural:\nTanggul/sabuk mangrove (struktural) vs edukasi/tata ruang (non-struktural).',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Garis Wallace & Garis Weber (Asiatis–Peralihan–Australis)',
          detail:
            'Pembagian Barat ke Timur:\n1. Zona Asiatis (barat Garis Wallace): Sumatra, Jawa, Kalimantan, Bali -> mamalia besar (harimau, gajah, orangutan)\n2. Zona Peralihan (antara Wallace & Weber): Sulawesi, NTT/NTB -> endemik (komodo, anoa, babirusa, maleo)\n3. Zona Australis (timur Garis Weber): Papua & Kepulauan Aru -> berkantung & burung hias (kuskus, cenderawasih)',
        },
        {
          heading: 'Empat Faktor Sebaran, Enam Bioma & Konservasi In-Situ/Ex-Situ',
          detail:
            'Konsep Inti:\n1. 4 Faktor Sebaran: Klimatik, Edafik, Fisiografis, Biotik\n2. 6 Bioma: Hutan Hujan Tropis, Sabana, Gurun, Hutan Gugur, Taiga (pinus), Tundra (lumut)\n3. Konservasi: In-Situ (habitat asli: Taman Nasional) vs Ex-Situ (luar habitat: Kebun Raya, Taman Safari)',
        },
        {
          heading: 'Dinamika Kependudukan, Piramida & Dependency Ratio (CP/ATP)',
          detail:
            'Komponen Kependudukan:\n1. Pertumbuhan Alami = Kelahiran - Kematian; Total = (Lahir - Mati) + (Imigrasi - Emigrasi)\n2. Piramida: Muda/Ekspansif (kelahiran tinggi), Stasioner (seimbang), Tua/Konstruktif (lansia besar)\n3. Rasio Ketergantungan = [(Penduduk <15 th + >64 th) / Penduduk 15–64 th] x 100',
        },
        {
          heading: 'Bonus Demografi & Indeks Pembangunan Manusia (IPM)',
          detail:
            'Syarat & Pilar:\n1. Bonus Demografi terjadi saat rasio ketergantungan rendah (<50) dan proporsi usia produktif (15–64 th) dominan\n2. Kualitas SDM diukur lewat IPM: Usia Harapan Hidup, Pendidikan, dan Pengeluaran Riil Per Kapita',
        },
        {
          heading: 'Perubahan Iklim & Siklus Mitigasi Bencana (CP/ATP)',
          detail:
            'Tahapan Penanggulangan:\n1. Prabencana: kesiapsiagaan, jalur evakuasi, pemetaan rawan, mitigasi struktural & non-struktural\n2. Tanggap Darurat: penyelamatan jiwa, dapur umum, dan layanan medis cepat\n3. Pascabencana: rehabilitasi sosial-ekonomi dan rekonstruksi lebih aman',
        },
      ],
      companionNotes: [
        'Contoh Konservasi Sidoarjo–Jatim: Mangrove Pulau Lusi Jabon (In-Situ), sedangkan Taman Safari II Prigen & Kebun Raya Purwodadi (Ex-Situ).',
        'Ingat urutan Barat ke Timur secara alfabetis terbalik: WAllace dulu, baru WEber.',
      ],
      examples: [
        {
          title: 'In-Situ vs Ex-Situ',
          caseText: 'Komodo dilindungi di Pulau Komodo NTT, sedangkan anggrek Kalimantan ditanam di Kebun Raya Bogor.',
          sasKey: 'TN Komodo = Konservasi In-Situ (habitat asli); Kebun Raya Bogor = Konservasi Ex-Situ.',
        },
        {
          title: 'Bioma Taiga vs Tundra',
          caseText: 'Kanada dan Siberia memiliki hutan pinus berdaun jarum, sedangkan tepi Kutub Utara hanya ditumbuhi lumut.',
          sasKey: 'Hutan jarum/konifer = Taiga; padang lumut beku tanpa pohon = Tundra.',
        },
      ],
      goldenRuleTitle: 'Kunci Hafalan Bab 3',
      goldenRuleText:
        'Wallace -> Peralihan -> Weber -> Australis | In-Situ vs Ex-Situ | Piramida Muda-Stasioner-Tua | Mitigasi: Prabencana -> Tanggap -> Pascabencana.',
    },
  ],
  quickReviewPoints: [
    'Letak astronomis 6° LU–11° LS (tropis) dan 95° BT–141° BT (WIB 105°, WITA 120°, WIT 135° BT).',
    'Indonesia berada pada pertemuan Lempeng Eurasia, Indo-Australia, dan Pasifik, dilalui ALKI I–III, dan dipetakan lewat Indraja serta overlay SIG.',
    'Batas laut UNCLOS 1982: Laut Teritorial 12 mil, Zona Tambahan 24 mil, dan ZEE 200 mil laut.',
    'Bahan tambang Golongan A (strategis: minyak, batu bara, nikel), B (vital: emas, tembaga, bauksit), C (industri: pasir, kapur).',
    'Garis Wallace memisahkan Asiatis dan Peralihan; Garis Weber memisahkan Peralihan dan Australis; Konservasi In-Situ di habitat asli vs Ex-Situ di luar habitat.',
    'Bonus demografi tercapai saat usia produktif 15–64 tahun dominan & IPM tinggi; mitigasi bencana mencakup Prabencana, Tanggap Darurat, dan Pascabencana.',
  ],
  coreRules: [
    { title: 'Zona Waktu RI', formula: 'WIB (105° BT, +7) | WITA (120° BT, +8) | WIT (135° BT, +9)' },
    { title: 'Batas Laut UNCLOS', formula: 'Teritorial = 12 mil | Tambahan = 24 mil | ZEE = 200 mil' },
    { title: 'Zoogeografi & Dependency', formula: 'Asiatis | Wallace | Peralihan | Weber | Australis | DR = NonProd/Prod*100' },
    { title: 'Bahan Galian & Mitigasi', formula: 'A-B-C | In-Situ vs Ex-Situ | Prabencana -> Darurat -> Pascabencana' },
  ],
  sasTips: [
    'Urutkan garis biogeografi dari barat ke timur secara alfabetis terbalik: WAllace dulu, baru WEber.',
    'Satwa endemik Sulawesi/NTT (komodo, anoa, babirusa, maleo) selalu masuk Zona Peralihan (Wallacea).',
    'Konversi waktu RI: geser 1 zona ke timur (+1 jam), ke barat (-1 jam).',
    'Bedakan langkah mitigasi: pemetaan & simulasi = Prabencana; evakuasi korban = Tanggap Darurat; rekonstruksi = Pascabencana.',
  ],
  officialSources: [
    {
      title: 'Geografi untuk SMA/MA Kelas XI (Edisi Revisi)',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Budi Handoyo & Nisa Maulia)',
      description: 'Buku siswa resmi Edisi Revisi Kurikulum Merdeka (TA 2026–2027) materi Posisi Strategis, SDA, Keragaman Hayati, Kependudukan, Perubahan Iklim, dan Mitigasi Bencana.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Badan Informasi Geospasial (BIG) & BNPB — Spasial dan Mitigasi Bencana',
      publisher: 'BIG & BNPB Republik Indonesia',
      description: 'Portal resmi data spasial kepulauan, zona waktu, batas laut UNCLOS, serta panduan siklus mitigasi bencana nasional.',
      url: 'https://www.big.go.id',
    },
    {
      title: 'Zenius & BNPB — Edukasi Dinamika Penduduk & Penanggulangan Bencana',
      publisher: 'Zenius.net & BNPB',
      description: 'Panduan mudah piramida penduduk, rasio ketergantungan, Garis Wallace–Weber, serta langkah mitigasi prabencana–pascabencana.',
      url: 'https://bnpb.go.id',
    },
    {
      title: 'BPS Kabupaten Sidoarjo — Data Geografi, Iklim, Kependudukan & Perikanan Daerah',
      publisher: 'Badan Pusat Statistik Kabupaten Sidoarjo',
      description: 'Statistik resmi luas wilayah kecamatan, curah hujan, kependudukan, dan produksi tambak di Sidoarjo.',
      url: 'https://sidoarjokab.bps.go.id',
    },
  ],
  questions: [
    {
      id: 'geo-q1',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Secara astronomis, wilayah Indonesia terletak pada posisi 6° LU – 11° LS dan 95° BT – 141° BT. Dampak langsung dari letak lintang tersebut bagi kondisi iklim Indonesia adalah ....',
      options: [
        'Beriklim tropis dengan penyinaran matahari sepanjang tahun',
        'Mengalami empat musim tetap termasuk musim dingin bersalju',
        'Memiliki suhu udara ekstrem di bawah nol derajat setiap malam',
        'Terbagi menjadi lima zona waktu berbeda di setiap pulau',
      ],
      correctIndex: 0,
      explanation: 'Rentang lintang 6° LU – 11° LS berada di sekitar garis khatulistiwa (zona tropis), sehingga Indonesia mendapat penyinaran matahari sepanjang tahun dan curah hujan tinggi.',
    },
    {
      id: 'geo-q2',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Pesawat terbang berangkat dari Makassar (WITA) pukul 09.00 WITA dan tiba di Jakarta (WIB) setelah menempuh penerbangan selama 2 jam 30 menit. Pukul berapakah pesawat tersebut mendarat menurut waktu Jakarta?',
      options: ['11.30 WIB', '10.30 WIB', '12.30 WIB', '09.30 WIB'],
      correctIndex: 1,
      explanation: '09.00 WITA sama dengan 08.00 WIB (selisih -1 jam). Ditambah durasi terbang 2 jam 30 menit, pesawat mendarat pada pukul 10.30 WIB.',
    },
    {
      id: 'geo-q3',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Berdasarkan letak geologisnya, Pulau Sumatra, Jawa, dan Nusa Tenggara memiliki deretan gunung api aktif serta tanah vulkanik yang subur karena berada pada jalur tumbukan lempeng ....',
      options: [
        'Lempeng Nazca dan Lempeng Amerika Selatan',
        'Lempeng Afrika dan Lempeng Antarktika',
        'Lempeng Indo-Australia dengan Lempeng Eurasia',
        'Lempeng Karibia dengan Lempeng Atlantik Utara',
      ],
      correctIndex: 2,
      explanation: 'Subduksi Lempeng Indo-Australia ke bawah Lempeng Eurasia di sepanjang selatan Sumatra–Jawa–Nusa Tenggara membentuk jalur busur vulkanik yang subur namun rawan gempa.',
    },
    {
      id: 'geo-q4',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Perhatikan tabel pembagian zona laut menurut Konvensi Hukum Laut PBB (UNCLOS 1982) berikut ini.',
      questionTable: {
        title: 'Klasifikasi Batas Wilayah Laut Indonesia',
        headers: ['Zona Laut', 'Lebar Maksimum', 'Hak Negara Pantai'],
        rows: [
          ['Laut Teritorial', '12 mil laut dari garis pangkal', 'Kedaulatan penuh atas air, dasar laut, dan ruang udara'],
          ['Zona Tambahan', '24 mil laut dari garis pangkal', 'Pengawasan bea cukai, fiskal, imigrasi, dan sanitasi'],
          ['Zona Ekonomi Eksklusif (ZEE)', '200 mil laut dari garis pangkal', 'Hak berdaulat eksplorasi & eksploitasi SDA laut'],
        ],
      },
      options: [
        'Kapal asing bebas mengebor minyak bumi di Laut Teritorial tanpa izin',
        'Batas ZEE Indonesia hanya diukur sejauh 24 mil laut dari garis pantai',
        'Ruang udara di atas ZEE mutlak tertutup bagi penerbangan sipil dunia',
        'Indonesia berhak menindak penangkapan ikan ilegal di dalam radius 200 mil laut',
      ],
      correctIndex: 3,
      explanation: 'Di Zona Ekonomi Eksklusif (200 mil laut), negara pantai memiliki hak berdaulat penuh atas pengelolaan dan penegakan hukum sumber daya hayati maupun nonhayati.',
    },
    {
      id: 'geo-q5',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Jalur pelayaran Alur Laut Kepulauan Indonesia I (ALKI I) yang menghubungkan Laut Tiongkok Selatan menuju Samudra Hindia melintasi perairan strategis yaitu ....',
      options: [
        'Selat Karimata dan Selat Sunda',
        'Selat Makassar dan Selat Lombok',
        'Laut Maluku dan Laut Halmahera',
        'Selat Torres dan Laut Arafuru',
      ],
      correctIndex: 0,
      explanation: 'ALKI I melewati Laut Natuna/Tiongkok Selatan -> Selat Karimata -> Laut Jawa -> Selat Sunda -> Samudra Hindia.',
    },
    {
      id: 'geo-q6',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Program Tol Laut yang menghubungkan pelabuhan-pelabuhan utama dari barat hingga timur Indonesia merupakan implementasi pilar Poros Maritim Dunia khususnya di bidang ....',
      options: [
        'Ekspor tenaga kerja kelautan',
        'Infrastruktur dan konektivitas maritim',
        'Pencegahan letusan gunung api bawah laut',
        'Peralihan sektor agraris menjadi gurun industri',
      ],
      correctIndex: 1,
      explanation: 'Tol Laut memperkuat konektivitas logistik antarpulau melalui pembangunan pelabuhan laut dalam dan jadwal pelayaran reguler untuk menekan disparitas harga barang.',
    },
    {
      id: 'geo-q7',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Keuntungan utama posisi geografis Indonesia yang terletak di antara Benua Asia dan Benua Australia serta Samudra Hindia dan Samudra Pasifik dalam sektor ekonomi adalah ....',
      options: [
        'Bebas dari seluruh ancaman perubahan musim angin monsun',
        'Memiliki cadangan es abadi di seluruh wilayah dataran rendah',
        'Menjadi simpul jalur perdagangan internasional yang strategis',
        'Terhindar sepenuhnya dari aktivitas gempa bumi tektonik',
      ],
      correctIndex: 2,
      explanation: 'Posisi silang geografis menjadikan perairan Indonesia jalur lalu lintas pelayaran dan perdagangan global yang ramai.',
    },
    {
      id: 'geo-q8',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Perubahan arah angin Monsun Barat yang bertiup dari Asia menuju Australia pada bulan Oktober hingga April pada umumnya membawa dampak bagi sebagian besar wilayah Indonesia berupa ....',
      options: [
        'Musim kemarau panjang di seluruh Sumatera dan Jawa',
        'Membekunya permukaan perairan Selat Malaka',
        'Terhentinya seluruh curah hujan di wilayah Kalimantan',
        'Musim penghujan karena angin membawa banyak uap air',
      ],
      correctIndex: 3,
      explanation: 'Angin Monsun Barat melewati perairan luas Samudra Pasifik/Tiongkok Selatan sehingga kaya uap air dan memicu musim penghujan di sebagian besar Indonesia.',
    },
    {
      id: 'geo-q9',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Upaya diplomasi maritim yang tepat dilakukan Indonesia dalam menjaga kedaulatan perairan Natuna Utara dari pelanggaran kapal penangkap ikan asing adalah ....',
      options: [
        'Mengutamakan hukum laut UNCLOS 1982 dan patroli terpadu',
        'Menutup seluruh pelabuhan ekspor bagi negara tetangga',
        'Membiarkan kapal asing beroperasi demi persahabatan regional',
        'Menyerahkan pengelolaan zona laut kepada perusahaan swasta',
      ],
      correctIndex: 0,
      explanation: 'Penegakan kedaulatan maritim berlandaskan hukum internasional UNCLOS 1982 diperkuat patroli Bakamla/TNI AL dan diplomasi damai.',
    },
    {
      id: 'geo-q10',
      chapterId: 'geo-bab-1',
      chapterTitle: 'Posisi Strategis Indonesia dan Poros Maritim Dunia',
      prompt: 'Selain menimbulkan risiko bencana geologis, keberadaan Indonesia di pertemuan tiga lempeng tektonik memberi keuntungan besar bagi sektor ketenagalistrikan terbarukan berupa ....',
      options: [
        'Cadangan salju pegunungan sepanjang garis khatulistiwa',
        'Potensi energi panas bumi (geotermal) terbesar di dunia',
        'Energi pasang surut es kutub di pesisir selatan Jawa',
        'Tambang batu bara muda di setiap kawah gunung berapi',
      ],
      correctIndex: 1,
      explanation: 'Aktivitas magmatik dan vulkanik di jalur pertemuan lempeng menghasilkan potensi energi panas bumi (geotermal) yang melimpah dan ramah lingkungan.',
    },
    {
      id: 'geo-q11',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Kelompok sumber daya alam berikut yang seluruhnya termasuk Sumber Daya Alam Tak Terbarukan (Non-renewable) adalah ....',
      options: [
        'Hutan jati, angin laut, dan energi surya',
        'Air sungai, ikan tuna, dan panas bumi',
        'Nikel, batu bara, dan minyak bumi',
        'Terumbu karang, biomassa, dan pasang surut',
      ],
      correctIndex: 2,
      explanation: 'Mineral logam (nikel) serta bahan bakar fosil (batu bara dan minyak bumi) membutuhkan jutaan tahun untuk terbentuk sehingga tergolong SDA tak terbarukan.',
    },
    {
      id: 'geo-q12',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Perhatikan tabel persebaran barang tambang utama di Indonesia berikut ini.',
      questionTable: {
        title: 'Pemetaan Daerah Penghasil Tambang Strategis',
        headers: ['Nomor', 'Jenis Tambang', 'Lokasi Utama di Indonesia'],
        rows: [
          ['1', 'Timah', 'Pulau Bangka, Belitung, dan Singkep'],
          ['2', 'Nikel', 'Sorowako (Sulsel), Morowali (Sulteng), Halmahera'],
          ['3', 'Tembaga & Emas', 'Grasberg / Tembagapura (Papua Tengah)'],
          ['4', 'Batu Bara', 'Kutai Kartanegara (Kaltim) & Tanjung Enim (Sumsel)'],
        ],
      },
      options: [
        'Penghasil utama timah nasional berada di wilayah Papua Tengah',
        'Tanjung Enim merupakan pusat pertambangan emas lepas pantai',
        'Sorowako dan Morowali merupakan sentra pengolahan gas alam cair',
        'Seluruh pasangan barang tambang dan lokasi pada tabel sudah tepat',
      ],
      correctIndex: 3,
      explanation: 'Keempat baris tabel menunjukkan sebaran resmi tambang strategis Indonesia: Timah (Babel), Nikel (Sulawesi & Halmahera), Tembaga-Emas (Papua), Batu Bara (Kaltim & Sumsel).',
    },
    {
      id: 'geo-q13',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Tujuan wajib disusunnya dokumen Analisis Mengenai Dampak Lingkungan (AMDAL) sebelum pembangunan pabrik atau kawasan tambang baru adalah ....',
      options: [
        'Mengkaji dampak penting lingkungan dan menyiapkan pencegahannya',
        'Memastikan proyek bebas dari seluruh kewajiban pajak daerah',
        'Mempercepat penebangan hutan lindung tanpa pengawasan publik',
        'Menghilangkan peran masyarakat sekitar dalam menjaga ekosistem',
      ],
      correctIndex: 0,
      explanation: 'AMDAL berfungsi sebagai instrumen pencegahan pencemaran dan kerusakan lingkungan sejak tahap perencanaan proyek.',
    },
    {
      id: 'geo-q14',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Prinsip pengelolaan sumber daya alam berprinsip ekoefisiensi dalam industri pertambangan dan manufaktur diwujudkan dengan cara ....',
      options: [
        'Meningkatkan jumlah limbah cair agar produksi makin cepat',
        'Menghemat bahan baku dan energi serta mendaur ulang limbah',
        'Memindahkan seluruh limbah pabrik ke sungai desa terdekat',
        'Mengabaikan reklamasi lahan setelah cadangan tambang habis',
      ],
      correctIndex: 1,
      explanation: 'Ekoefisiensi menekankan penggunaan sumber daya seminimal mungkin untuk menghasilkan nilai ekonomi maksimal sambil menekan limbah dan emisi.',
    },
    {
      id: 'geo-q15',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Fungsi ekologis hutan mangrove yang tumbuh subur di kawasan pesisir Indonesia antara lain adalah ....',
      options: [
        'Mempercepat pengikisan pantai akibat gelombang pasang',
        'Menurunkan kadar oksigen di sekitar perairan muara sungai',
        'Menahan abrasi gelombang laut dan tempat memijah biota laut',
        'Menggantikan seluruh fungsi lahan persawahan irigasi desa',
      ],
      correctIndex: 2,
      explanation: 'Akar mangrove yang rapat efektif meredam gelombang laut/tsunami kecil, mencegah abrasi dan intrusi air laut, serta menjadi habitat pemijahan ikan dan kepiting.',
    },
    {
      id: 'geo-q16',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Kegiatan menimbun kembali lubang bekas galian tambang terbuka lalu menanaminya dengan tanaman penutup tanah dan pohon lokal termasuk tahap ....',
      options: [
        'Eksplorasi awal geofisika',
        'Pengolahan smelter primer',
        'Eksploitasi bahan galian C',
        'Reklamasi dan revegetasi pascatambang',
      ],
      correctIndex: 3,
      explanation: 'Reklamasi dan revegetasi wajib dilakukan perusahaan tambang untuk memulihkan kondisi lahan dan mencegah lubang tambang menjadi ancaman ekologis.',
    },
    {
      id: 'geo-q17',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Pemanfaatan hutan produksi secara lestari menggunakan sistem Tebang Pilih Tanam Indonesia (TPTI) memiliki tujuan utama agar ....',
      options: [
        'Pohon dewasa saja yang ditebang sementara pohon muda tetap tumbuh',
        'Seluruh pepohonan di kawasan hutan lindung ditebang serentak',
        'Lahan hutan diubah seluruhnya menjadi kawasan permukiman padat',
        'Kayu berdiameter kecil habis dipanen sebelum mencapai usia matang',
      ],
      correctIndex: 0,
      explanation: 'TPTI menebang pohon yang memenuhi batas diameter panen tertentu sambil menanam kembali dan merawat pohon muda agar regenerasi hutan terjaga.',
    },
    {
      id: 'geo-q18',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Menurut klasifikasi barang tambang di Indonesia, bahan galian berupa minyak bumi, gas alam, batu bara, dan nikel yang sangat strategis bagi pertahanan dan perekonomian nasional digolongkan ke dalam ....',
      options: [
        'Bahan galian golongan C (industri)',
        'Bahan galian golongan A (strategis)',
        'Bahan galian golongan D (nonlogam)',
        'Bahan galian organik terbarukan',
      ],
      correctIndex: 1,
      explanation: 'Bahan galian Golongan A (strategis) meliputi minyak bumi, gas bumi, batu bara, nikel, dan uranium; Golongan B (vital) meliputi emas, perak, tembaga; Golongan C meliputi pasir dan batu gamping.',
    },
    {
      id: 'geo-q19',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Pengolahan bijih nikel di dalam negeri melalui fasilitas pemurnian (smelter) sebelum diekspor termasuk strategi pengelolaan SDA yang disebut ....',
      options: [
        'Eksploitasi bahan mentah',
        'Deindustrialisasi sektor tambang',
        'Hilirisasi untuk meningkatkan nilai tambah',
        'Privatisasi tambang rakyat',
      ],
      correctIndex: 2,
      explanation: 'Hilirisasi mineral mengolah bahan mentah menjadi produk setengah jadi/jadi (seperti bahan baku baterai kendaraan listrik) agar nilai ekonomi dan lapangan kerja tumbuh di dalam negeri.',
    },
    {
      id: 'geo-q20',
      chapterId: 'geo-bab-2',
      chapterTitle: 'Potensi dan Pengelolaan Sumber Daya Alam Berkelanjutan',
      prompt: 'Salah satu daya tarik unggulan wisata bahari Indonesia yang masuk dalam kawasan Segitiga Terumbu Karang Dunia (Coral Triangle) terdapat di perairan ....',
      options: [
        'Danau Toba dan Sungai Musi',
        'Pegunungan Jayawijaya dan Kawah Ijen',
        'Dataran Tinggi Dieng dan Gunung Bromo',
        'Raja Ampat, Bunaken, dan Wakatobi',
      ],
      correctIndex: 3,
      explanation: 'Raja Ampat (Papua Barat Daya), Taman Laut Bunaken (Sulut), dan Wakatobi (Sultra) merupakan pusat keanekaragaman terumbu karang dunia.',
    },
    {
      id: 'geo-q21',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Garis khayal yang membentang melalui Selat Makassar hingga Selat Lombok dan memisahkan wilayah persebaran fauna Asiatis dengan fauna Peralihan adalah ....',
      options: ['Garis Wallace', 'Garis Weber', 'Garis Khatulistiwa', 'Garis Lydekker'],
      correctIndex: 0,
      explanation: 'Alfred Russel Wallace menarik garis batas di Selat Makassar–Selat Lombok yang memisahkan fauna Paparan Sunda (Asiatis) dari zona Wallacea (Peralihan).',
    },
    {
      id: 'geo-q22',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Kelompok fauna endemik Indonesia yang menghuni zona Peralihan (Wallacea) antara Pulau Sulawesi, Kepulauan Nusa Tenggara, dan Maluku adalah ....',
      options: [
        'Orangutan, gajah sumatra, dan badak jawa',
        'Komodo, anoa, babirusa, dan burung maleo',
        'Kanguru pohon, kasuari, dan cenderawasih',
        'Harimau sumatra, tapir, dan bekantan',
      ],
      correctIndex: 1,
      explanation: 'Zona Peralihan (Wallacea) memiliki fauna endemik khas yang tidak ditemukan di Asia maupun Australia, seperti komodo (NTT), anoa, babirusa, dan maleo (Sulawesi).',
    },
    {
      id: 'geo-q23',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Perhatikan tabel karakteristik flora Indonesia berikut untuk mencocokkan wilayah persebarannya.',
      questionTable: {
        title: 'Perbandingan Karakteristik Flora Tiga Zona Indonesia',
        headers: ['Zona', 'Jenis Vegetasi Khas', 'Curah Hujan / Iklim'],
        rows: [
          ['Paparan Sunda (Barat)', 'Meranti, rotan, Rafflesia arnoldii, kantong semar', 'Curah hujan tinggi sepanjang tahun'],
          ['Peralihan (Tengah)', 'Cendana, lontar, padang sabana', 'Relatif lebih kering di Nusa Tenggara'],
          ['Paparan Sahul (Timur)', 'Matoa, sagu, eukaliptus (kayu putih)', 'Tropis basah hingga musim di Papua'],
        ],
      },
      options: [
        'Rafflesia arnoldii banyak tumbuh alami di padang sabana NTT',
        'Kayu cendana dan lontar mendominasi hutan lebat Kalimantan',
        'Matoa dan eukaliptus merupakan ciri flora zona Paparan Sahul',
        'Pohon meranti dan rotan termasuk vegetasi khas Pulau Komodo',
      ],
      correctIndex: 2,
      explanation: 'Sesuai tabel dan geografi tumbuhan Indonesia, matoa, sagu, dan eukaliptus merupakan flora khas zona timur (Paparan Sahul).',
    },
    {
      id: 'geo-q24',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Pada masa zaman es (Pleistosen), permukaan air laut surut drastis sehingga wilayah Sumatra, Jawa, dan Kalimantan menyatu dengan daratan Benua Asia membentuk ....',
      options: [
        'Paparan Sahul',
        'Palung Jawa Dalam',
        'Busur Laut Banda',
        'Paparan Sunda',
      ],
      correctIndex: 3,
      explanation: 'Paparan Sunda (Sundaland) menyatukan Indonesia bagian barat dengan daratan Asia, menjelaskan mengapa fauna seperti gajah dan harimau bermigrasi ke Indonesia barat.',
    },
    {
      id: 'geo-q25',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Bioma daratan di kawasan lintang tinggi dekat Lingkar Arktik yang tidak dapat ditumbuhi pepohonan tinggi karena lapisan tanah beku abadi (permafrost) dan hanya ditumbuhi lumut kerak serta semak kerdil disebut ....',
      options: ['Bioma Tundra', 'Bioma Sabana', 'Bioma Hutan Gugur', 'Bioma Stepa'],
      correctIndex: 0,
      explanation: 'Bioma Tundra terletak di sekitar kutub utara dengan musim dingin panjang dan permafrost sehingga tidak ada pohon tinggi, didominasi lumut (lichen) dan perdu pendek.',
    },
    {
      id: 'geo-q26',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Perhatikan ciri bioma berikut: curah hujan musiman sedang, didominasi padang rumput luas yang diselingi pohon akasia atau palem yang tersebar, cocok bagi herbivora besar seperti zebra atau rusa. Bioma tersebut adalah ....',
      options: ['Bioma Taiga', 'Bioma Sabana', 'Bioma Gurun', 'Bioma Stepa'],
      correctIndex: 1,
      explanation: 'Sabana adalah padang rumput yang diselingi pepohonan berkelompok/tersebar, ditemukan di Afrika Timur dan sebagian wilayah Nusa Tenggara Timur Indonesia.',
    },
    {
      id: 'geo-q27',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Penangkaran badak bercula satu di dalam kawasan Taman Nasional Ujung Kulon, Banten termasuk jenis pelestarian keanekaragaman hayati ....',
      options: [
        'Konservasi eksportasi',
        'Konservasi ex-situ',
        'Konservasi in-situ',
        'Konservasi sintetis',
      ],
      correctIndex: 2,
      explanation: 'Konservasi in-situ adalah pelestarian flora dan fauna langsung di dalam habitat alaminya, seperti Taman Nasional, Cagar Alam, dan Suaka Margasatwa.',
    },
    {
      id: 'geo-q28',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Contoh upaya pelestarian keanekaragaman hayati secara ex-situ di Indonesia adalah ....',
      options: [
        'Taman Nasional Gunung Leuser di Aceh',
        'Taman Nasional Lorentz di Papua',
        'Cagar Alam Pulau Sempu di Jawa Timur',
        'Kebun Raya Bogor dan Taman Safari',
      ],
      correctIndex: 3,
      explanation: 'Kebun Raya Bogor dan Taman Safari memelihara tumbuhan serta satwa langka di luar habitat asli alaminya sehingga tergolong konservasi ex-situ.',
    },
    {
      id: 'geo-q29',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Mengapa fauna di wilayah Papua dan Kepulauan Aru seperti kuskus, walabi, dan burung cenderawasih memiliki kemiripan kekerabatan dengan fauna Benua Australia?',
      options: [
        'Papua dahulu terhubung dengan Australia melalui Paparan Sahul',
        'Seluruh burung cenderawasih dibawa oleh pelaut Eropa abad ke-18',
        'Iklim Papua bersalju sama persis dengan gurun di Australia tengah',
        'Garis Wallace memisahkan Pulau Papua langsung dari Laut Maluku',
      ],
      correctIndex: 0,
      explanation: 'Pada zaman es Pleistosen, Papua dan Australia bersatu dalam daratan Paparan Sahul sehingga terjadi persebaran fauna berkantung dan burung khas Australis.',
    },
    {
      id: 'geo-q30',
      chapterId: 'geo-bab-3',
      chapterTitle: 'Keragaman Hayati di Indonesia dan Dunia (Garis Wallace, Weber & Bioma)',
      prompt: 'Tanaman teh tumbuh subur pada daerah dataran tinggi bersuhu sejuk di atas 1.000 mdpl dengan tanah andosol gembur, sedangkan bakau tumbuh di pantai berlumpur pasang surut. Faktor persebaran flora yang paling menonjol pada perbedaan habitat ketinggian dan kondisi tanah tersebut adalah ....',
      options: [
        'Faktor astronomis dan batas wilayah laut',
        'Faktor fisiografis dan edafik (kondisi tanah)',
        'Faktor pergeseran lempeng benua tunggal',
        'Faktor rotasi zona waktu nasional daerah',
      ],
      correctIndex: 1,
      explanation: 'Ketinggian tempat/lereng termasuk faktor fisiografis (topografi), sedangkan jenis/kesuburan/kelembapan tanah termasuk faktor edafik dalam persebaran flora-fauna.',
    },
  ],
};
