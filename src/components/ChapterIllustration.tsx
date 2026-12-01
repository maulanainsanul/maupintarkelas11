interface ChapterIllustrationProps {
  illustrationId: string;
  title: string;
  accentHex: string;
}

export function ChapterIllustration({
  illustrationId,
  title,
  accentHex,
}: ChapterIllustrationProps) {
  const renderDiagram = () => {
    switch (illustrationId) {
      case 'pai-tajwid-iptek':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <rect x="20" y="22" width="175" height="68" fill="#2f7a24" stroke="#ffd84d" strokeWidth="3" />
            <text x="107" y="48" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">Q.S. ALI IMRAN: 190-191</text>
            <text x="107" y="68" textAnchor="middle" fill="#ffffff" fontSize="11">Ulul Albab: Dzikir + Pikir</text>
            <text x="107" y="82" textAnchor="middle" fill="#d9f0d2" fontSize="10">Tafakur Alam Semesta</text>

            <rect x="232" y="22" width="175" height="68" fill="#1f4896" stroke="#ffd84d" strokeWidth="3" />
            <text x="319" y="48" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">Q.S. AR-RAHMAN: 33</text>
            <text x="319" y="68" textAnchor="middle" fill="#ffffff" fontSize="11">Menembus Penjuru Langit</text>
            <text x="319" y="82" textAnchor="middle" fill="#dbe8ff" fontSize="10">Wajib dengan Sulthan (Ilmu)</text>

            <rect x="444" y="22" width="176" height="68" fill="#623787" stroke="#ffd84d" strokeWidth="3" />
            <text x="532" y="48" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">TAJWID KUNCI</text>
            <text x="532" y="68" textAnchor="middle" fill="#ffffff" fontSize="11">Mad Thabi'i · Idgham · Ikhfa</text>
            <text x="532" y="82" textAnchor="middle" fill="#f0dfff" fontSize="10">Qalqalah Sughra & Kubra</text>

            <line x1="107" y1="90" x2="107" y2="122" stroke="#ffd84d" strokeWidth="2.5" />
            <line x1="319" y1="90" x2="319" y2="122" stroke="#ffd84d" strokeWidth="2.5" />
            <line x1="532" y1="90" x2="532" y2="122" stroke="#ffd84d" strokeWidth="2.5" />
            <line x1="107" y1="122" x2="532" y2="122" stroke="#ffd84d" strokeWidth="2.5" />

            <rect x="140" y="132" width="360" height="40" fill="#f4f1ea" stroke="#ffd84d" strokeWidth="3" />
            <text x="320" y="156" textAnchor="middle" fill="#181a1f" fontSize="13" fontWeight="bold">
              ILMU PENGETAHUAN + IMAN = MANFAAT BAGI PERADABAN
            </text>
          </svg>
        );

      case 'pai-akhlak-remaja':
      case 'pai-dakwah-modern':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            {illustrationId === 'pai-akhlak-remaja' ? (
              <>
                {[
                  { x: 24, t: 'MENEPATI JANJI', s: 'Amanah & Tanggung Jawab', c: '#2f7a24' },
                  { x: 174, t: 'SYUKUR NIKMAT', s: 'Hati · Lisan · Perbuatan', c: '#c28e15' },
                  { x: 324, t: 'JAGA LISAN & AIB', s: 'Anti-Ghibah & Fitnah', c: '#1f4896' },
                  { x: 474, t: 'ANTI NARKOBA/TAWURAN', s: 'Q.S. Al-Maidah: 90-91', c: '#8f221d' },
                ].map((b) => (
                  <g key={b.t}>
                    <rect x={b.x} y="34" width="142" height="118" fill={b.c} stroke="#ffffff" strokeWidth="2.5" />
                    <text x={b.x + 71} y="78" textAnchor="middle" fill="#ffd84d" fontSize="11" fontWeight="bold">{b.t}</text>
                    <text x={b.x + 71} y="106" textAnchor="middle" fill="#ffffff" fontSize="10">{b.s}</text>
                  </g>
                ))}
              </>
            ) : (
              <>
                <rect x="30" y="28" width="175" height="134" fill="#2f7a24" stroke="#ffd84d" strokeWidth="2.5" />
                <text x="117" y="54" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">3 METODE DAKWAH</text>
                <text x="117" y="80" textAnchor="middle" fill="#ffffff" fontSize="11">1. Bil-Hikmah (Bijaksana)</text>
                <text x="117" y="102" textAnchor="middle" fill="#ffffff" fontSize="11">2. Mau'idzah Hasanah</text>
                <text x="117" y="124" textAnchor="middle" fill="#ffffff" fontSize="11">3. Mujadalah (Dialog Baik)</text>
                <text x="117" y="146" textAnchor="middle" fill="#d9f0d2" fontSize="10">Q.S. An-Nahl: 125</text>

                <rect x="232" y="28" width="175" height="134" fill="#1f4896" stroke="#ffd84d" strokeWidth="2.5" />
                <text x="319" y="54" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">DAKWAH vs KHUTBAH</text>
                <text x="319" y="84" textAnchor="middle" fill="#ffffff" fontSize="11">Khutbah: Terikat Rukun &</text>
                <text x="319" y="100" textAnchor="middle" fill="#ffffff" fontSize="11">Syarat Ibadah (Jumat/Id)</text>
                <text x="319" y="128" textAnchor="middle" fill="#dbe8ff" fontSize="11">Tablig: Menyampaikan Pesan</text>

                <rect x="434" y="28" width="176" height="134" fill="#a85630" stroke="#ffd84d" strokeWidth="2.5" />
                <text x="522" y="54" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">TOKOH PEMBARU ISLAM</text>
                <text x="522" y="82" textAnchor="middle" fill="#ffffff" fontSize="11">Jamaluddin Al-Afghani</text>
                <text x="522" y="104" textAnchor="middle" fill="#ffffff" fontSize="11">Muhammad Abduh (Mesir)</text>
                <text x="522" y="126" textAnchor="middle" fill="#ffffff" fontSize="11">K.H. Ahmad Dahlan</text>
                <text x="522" y="146" textAnchor="middle" fill="#ffffff" fontSize="11">K.H. Hasyim Asy'ari</text>
              </>
            )}
          </svg>
        );

      case 'pancasila-ideologi-terbuka':
      case 'pancasila-demokrasi-uud':
      case 'pancasila-harmoni-hukum':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            {illustrationId === 'pancasila-ideologi-terbuka' ? (
              <>
                <polygon points="320,16 140,170 500,170" fill="#8f221d" stroke="#ffd84d" strokeWidth="3" />
                <line x1="255" y1="70" x2="385" y2="70" stroke="#ffd84d" strokeWidth="2" />
                <line x1="200" y1="120" x2="440" y2="120" stroke="#ffd84d" strokeWidth="2" />
                <text x="320" y="55" textAnchor="middle" fill="#ffd84d" fontSize="11" fontWeight="bold">NILAI DASAR</text>
                <text x="320" y="102" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">NILAI INSTRUMENTAL (UU / PP)</text>
                <text x="320" y="150" textAnchor="middle" fill="#f4f1ea" fontSize="11" fontWeight="bold">NILAI PRAKSIS (PRAKTIK NYATA)</text>
                <text x="80" y="50" textAnchor="middle" fill="#f8f6f0" fontSize="11" fontWeight="bold">3 DIMENSI</text>
                <text x="80" y="74" textAnchor="middle" fill="#ffd84d" fontSize="10">Idealitas</text>
                <text x="80" y="94" textAnchor="middle" fill="#ffd84d" fontSize="10">Normatif</text>
                <text x="80" y="114" textAnchor="middle" fill="#ffd84d" fontSize="10">Realitas</text>
              </>
            ) : illustrationId === 'pancasila-demokrasi-uud' ? (
              <>
                <rect x="30" y="24" width="580" height="36" fill="#c28e15" stroke="#ffffff" strokeWidth="2" />
                <text x="320" y="47" textAnchor="middle" fill="#181a1f" fontSize="13" fontWeight="bold">UUD NRI TAHUN 1945 (HUKUM DASAR TERTULIS TERTINGGI)</text>
                <rect x="65" y="72" width="510" height="32" fill="#8f221d" stroke="#ffffff" strokeWidth="2" />
                <text x="320" y="92" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">TAP MPR -&gt; UU / PERPPU -&gt; PERATURAN PEMERINTAH (PP)</text>
                <rect x="105" y="116" width="430" height="32" fill="#1f4896" stroke="#ffffff" strokeWidth="2" />
                <text x="320" y="136" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">PERATURAN PRESIDEN -&gt; PERDA PROVINSI -&gt; PERDA KAB/KOTA</text>
                <text x="320" y="172" textAnchor="middle" fill="#ffd84d" fontSize="11" fontWeight="bold">UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022 · Pasal 1(2) &amp; Pasal 1(3)</text>
              </>
            ) : (
              <>
                <rect x="40" y="34" width="170" height="120" fill="#2f7a24" stroke="#ffd84d" strokeWidth="2.5" />
                <text x="125" y="64" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">BHINNEKA TUNGGAL IKA</text>
                <text x="125" y="92" textAnchor="middle" fill="#ffffff" fontSize="11">Toleransi &amp; Dialog</text>
                <text x="125" y="112" textAnchor="middle" fill="#ffffff" fontSize="11">Antargolongan</text>
                <rect x="235" y="34" width="170" height="120" fill="#1f4896" stroke="#ffd84d" strokeWidth="2.5" />
                <text x="320" y="64" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">BUDAYA TAAT HUKUM</text>
                <text x="320" y="92" textAnchor="middle" fill="#ffffff" fontSize="11">Kesadaran Tertib</text>
                <text x="320" y="112" textAnchor="middle" fill="#ffffff" fontSize="11">Tanpa Paksaan</text>
                <rect x="430" y="34" width="170" height="120" fill="#8f221d" stroke="#ffd84d" strokeWidth="2.5" />
                <text x="515" y="64" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">HARMONI SOSIAL</text>
                <text x="515" y="92" textAnchor="middle" fill="#ffffff" fontSize="11">Musyawarah Mufakat</text>
                <text x="515" y="112" textAnchor="middle" fill="#ffffff" fontSize="11">&amp; Keadilan Sosial</text>
              </>
            )}
          </svg>
        );

      case 'bindo-berita-piramida':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <polygon points="100,24 380,24 310,78 170,78" fill="#c28e15" stroke="#ffffff" strokeWidth="2" />
            <polygon points="170,78 310,78 275,126 205,126" fill="#2f7a24" stroke="#ffffff" strokeWidth="2" />
            <polygon points="205,126 275,126 240,170" fill="#1f4896" stroke="#ffffff" strokeWidth="2" />
            <text x="240" y="54" textAnchor="middle" fill="#181a1f" fontSize="11" fontWeight="bold">KEPALA BERITA (TERAS / ADIKSIMBA)</text>
            <text x="240" y="106" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">TUBUH BERITA</text>
            <text x="240" y="150" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">EKOR</text>

            <rect x="405" y="28" width="210" height="134" fill="#f4f1ea" stroke="#ffd84d" strokeWidth="3" />
            <text x="510" y="54" textAnchor="middle" fill="#181a1f" fontSize="12" fontWeight="bold">UNSUR ADIKSIMBA (5W+1H)</text>
            <text x="422" y="78" fill="#181a1f" fontSize="11">• Apa · Di mana · Kapan</text>
            <text x="422" y="98" fill="#181a1f" fontSize="11">• Siapa · Mengapa · Bagaimana</text>
            <text x="422" y="122" fill="#3b8526" fontSize="11" fontWeight="bold">Bahasa Baku, Netral, Fakta</text>
            <text x="422" y="142" fill="#524d42" fontSize="10">Kalimat langsung &amp; konjungsi temporal</text>
          </svg>
        );

      case 'mat-fungsi-invers':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <rect x="48" y="34" width="110" height="122" fill="#1f4896" stroke="#ffd84d" strokeWidth="3" />
            <text x="103" y="58" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">HIMPUNAN A</text>
            <text x="103" y="96" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">x</text>
            <text x="103" y="138" textAnchor="middle" fill="#dbe8ff" fontSize="10">Domain (Daerah Asal)</text>

            <rect x="265" y="34" width="110" height="122" fill="#623787" stroke="#ffd84d" strokeWidth="3" />
            <text x="320" y="58" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">HIMPUNAN B</text>
            <text x="320" y="96" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">g(x)</text>
            <text x="320" y="138" textAnchor="middle" fill="#f0dfff" fontSize="10">Perantara</text>

            <rect x="482" y="34" width="110" height="122" fill="#2f7a24" stroke="#ffd84d" strokeWidth="3" />
            <text x="537" y="58" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">HIMPUNAN C</text>
            <text x="537" y="96" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">f(g(x))</text>
            <text x="537" y="138" textAnchor="middle" fill="#d9f0d2" fontSize="10">Range (Hasil)</text>

            <line x1="158" y1="82" x2="263" y2="82" stroke="#ffd84d" strokeWidth="3" />
            <text x="210" y="72" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">g -&gt;</text>
            <line x1="375" y1="82" x2="480" y2="82" stroke="#ffd84d" strokeWidth="3" />
            <text x="427" y="72" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">f -&gt;</text>

            <path d="M 537 156 L 537 174 L 103 174 L 103 156" fill="none" stroke="#5ee048" strokeWidth="2.5" strokeDasharray="6 4" />
            <text x="320" y="170" textAnchor="middle" fill="#5ee048" fontSize="11" fontWeight="bold">(f o g)(x) = f(g(x))   |   Invers: (f o g)^-1 = g^-1 o f^-1</text>
          </svg>
        );

      case 'mat-lingkaran-singgung':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <circle cx="155" cy="98" r="56" fill="none" stroke="#ffd84d" strokeWidth="3" />
            <circle cx="385" cy="98" r="32" fill="none" stroke="#5ee048" strokeWidth="3" />
            <line x1="155" y1="98" x2="385" y2="98" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
            <line x1="155" y1="42" x2="385" y2="66" stroke="#ff6b6b" strokeWidth="3" />
            <line x1="155" y1="98" x2="155" y2="42" stroke="#60a5fa" strokeWidth="2.5" />
            <line x1="385" y1="98" x2="385" y2="66" stroke="#60a5fa" strokeWidth="2.5" />
            <circle cx="155" cy="98" r="4" fill="#ffd84d" />
            <circle cx="385" cy="98" r="4" fill="#5ee048" />
            <text x="270" y="116" textAnchor="middle" fill="#cbd5e1" fontSize="11">Jarak Pusat (p)</text>
            <text x="275" y="44" textAnchor="middle" fill="#ff8f8f" fontSize="11" fontWeight="bold">GSPL (l)</text>
            <text x="142" y="75" textAnchor="middle" fill="#60a5fa" fontSize="12" fontWeight="bold">R</text>
            <text x="398" y="85" textAnchor="middle" fill="#60a5fa" fontSize="12" fontWeight="bold">r</text>

            <rect x="445" y="28" width="175" height="134" fill="#f4f1ea" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="532" y="54" textAnchor="middle" fill="#181a1f" fontSize="11" fontWeight="bold">RUMUS WAJIB SAS</text>
            <text x="458" y="82" fill="#1f4896" fontSize="11" fontWeight="bold">GSPL: l = akar(p^2 - (R - r)^2)</text>
            <text x="458" y="106" fill="#8f221d" fontSize="11" fontWeight="bold">GSPD: d = akar(p^2 - (R + r)^2)</text>
            <text x="458" y="134" fill="#2f7a24" fontSize="11" fontWeight="bold">Sudut Pusat = 2 x Sudut Keliling</text>
          </svg>
        );

      case 'mat-statistika-regresi':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <line x1="60" y1="158" x2="320" y2="158" stroke="#f8f6f0" strokeWidth="2.5" />
            <line x1="60" y1="24" x2="60" y2="158" stroke="#f8f6f0" strokeWidth="2.5" />
            <line x1="74" y1="146" x2="302" y2="38" stroke="#ffd84d" strokeWidth="3" />
            {[
              [84, 140], [108, 126], [134, 120], [160, 102],
              [190, 94], [218, 76], [248, 66], [282, 48],
            ].map(([cx, cy], i) => (
              <rect key={i} x={cx - 4} y={cy - 4} width="8" height="8" fill="#5ee048" stroke="#ffffff" strokeWidth="1" />
            ))}
            <text x="190" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="11">Variabel Bebas (X)</text>
            <text x="42" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="11">Y</text>

            <rect x="355" y="28" width="260" height="134" fill="#f4f1ea" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="485" y="54" textAnchor="middle" fill="#181a1f" fontSize="12" fontWeight="bold">REGRESI LINEAR &amp; KORELASI</text>
            <text x="370" y="82" fill="#1f4896" fontSize="11" fontWeight="bold">Persamaan: y_topi = a + b.x</text>
            <text x="370" y="106" fill="#2f7a24" fontSize="11" fontWeight="bold">r &gt; 0: Korelasi Positif (searah)</text>
            <text x="370" y="128" fill="#8f221d" fontSize="11" fontWeight="bold">r &lt; 0: Korelasi Negatif (berlawanan)</text>
            <text x="370" y="150" fill="#524d42" fontSize="11">R^2 = Koefisien Determinasi</text>
          </svg>
        );

      case 'eko-pendapatan-nasional':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            {[
              { l: 'PDB / GDP', d: 'Wilayah RI', c: '#2f7a24', x: 18 },
              { l: 'PNB / GNP', d: '+ Netto LN', c: '#1f4896', x: 120 },
              { l: 'NNP', d: '- Penyusutan', c: '#623787', x: 222 },
              { l: 'NNI', d: '- Pajak Tdk Lsg', c: '#a85630', x: 324 },
              { l: 'PI', d: '+ Transfer - Laba', c: '#c28e15', x: 426 },
              { l: 'DI', d: '- Pajak Lsg', c: '#8f221d', x: 528 },
            ].map((s, idx) => (
              <g key={s.l}>
                <rect x={s.x} y="42" width="92" height="82" fill={s.c} stroke="#ffffff" strokeWidth="2" />
                <text x={s.x + 46} y="74" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">{s.l}</text>
                <text x={s.x + 46} y="98" textAnchor="middle" fill="#ffffff" fontSize="9.5">{s.d}</text>
                {idx < 5 && (
                  <text x={s.x + 97} y="86" textAnchor="middle" fill="#ffd84d" fontSize="13" fontWeight="bold">-&gt;</text>
                )}
              </g>
            ))}
            <rect x="48" y="140" width="544" height="32" fill="#f4f1ea" stroke="#ffd84d" strokeWidth="2" />
            <text x="320" y="160" textAnchor="middle" fill="#181a1f" fontSize="11.5" fontWeight="bold">
              3 PENDEKATAN PDB: PRODUKSI · PENDAPATAN (w+r+i+p) · PENGELUARAN (C+I+G+X-M)
            </text>
          </svg>
        );

      case 'geo-wallace-weber':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#16324f" />
            <rect x="28" y="34" width="168" height="118" fill="#2f7a24" stroke="#ffffff" strokeWidth="2" />
            <text x="112" y="64" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">ASIATIS (BARAT)</text>
            <text x="112" y="88" textAnchor="middle" fill="#ffffff" fontSize="10">Sumatra · Jawa · Kalimantan</text>
            <text x="112" y="108" textAnchor="middle" fill="#d9f0d2" fontSize="10">Gajah, Harimau, Orangutan</text>
            <text x="112" y="128" textAnchor="middle" fill="#d9f0d2" fontSize="10">Mamalia Besar &amp; Kera</text>

            <line x1="212" y1="18" x2="212" y2="168" stroke="#ffd84d" strokeWidth="3" strokeDasharray="6 4" />
            <text x="212" y="182" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">GARIS WALLACE</text>

            <rect x="232" y="34" width="176" height="118" fill="#c28e15" stroke="#ffffff" strokeWidth="2" />
            <text x="320" y="64" textAnchor="middle" fill="#181a1f" fontSize="12" fontWeight="bold">PERALIHAN (TENGAH)</text>
            <text x="320" y="88" textAnchor="middle" fill="#181a1f" fontSize="10">Sulawesi · Nusa Tenggara</text>
            <text x="320" y="108" textAnchor="middle" fill="#181a1f" fontSize="10" fontWeight="bold">Endemik: Anoa, Komodo,</text>
            <text x="320" y="128" textAnchor="middle" fill="#181a1f" fontSize="10" fontWeight="bold">Maleo, Babirusa</text>

            <line x1="426" y1="18" x2="426" y2="168" stroke="#ff6b6b" strokeWidth="3" strokeDasharray="6 4" />
            <text x="426" y="182" textAnchor="middle" fill="#ff8f8f" fontSize="10" fontWeight="bold">GARIS WEBER</text>

            <rect x="444" y="34" width="168" height="118" fill="#623787" stroke="#ffffff" strokeWidth="2" />
            <text x="528" y="64" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">AUSTRALIS (TIMUR)</text>
            <text x="528" y="88" textAnchor="middle" fill="#ffffff" fontSize="10">Papua · Kepulauan Maluku</text>
            <text x="528" y="108" textAnchor="middle" fill="#f0dfff" fontSize="10">Cendrawasih, Kasuari,</text>
            <text x="528" y="128" textAnchor="middle" fill="#f0dfff" fontSize="10">Kanguru Pohon, Kuskus</text>
          </svg>
        );

      case 'ant-wujud-budaya':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <circle cx="155" cy="95" r="76" fill="#623787" stroke="#ffd84d" strokeWidth="3" />
            <circle cx="155" cy="95" r="52" fill="#1f4896" stroke="#ffffff" strokeWidth="2" />
            <circle cx="155" cy="95" r="28" fill="#2f7a24" stroke="#ffffff" strokeWidth="2" />
            <text x="155" y="99" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">IDE</text>

            <rect x="260" y="24" width="356" height="142" fill="#f4f1ea" stroke="#ffd84d" strokeWidth="3" />
            <text x="438" y="48" textAnchor="middle" fill="#181a1f" fontSize="12" fontWeight="bold">3 WUJUD KEBUDAYAAN (KOENTJARANINGRAT)</text>
            <text x="278" y="76" fill="#2f7a24" fontSize="11" fontWeight="bold">1. Wujud Ide / Gagasan (Abstrak)</text>
            <text x="292" y="92" fill="#3a352c" fontSize="10">Nilai, norma, hukum adat, keyakinan di benak warga</text>
            <text x="278" y="114" fill="#1f4896" fontSize="11" fontWeight="bold">2. Wujud Aktivitas / Sistem Sosial</text>
            <text x="292" y="130" fill="#3a352c" fontSize="10">Gotong royong, upacara adat, interaksi berpola</text>
            <text x="278" y="152" fill="#623787" fontSize="11" fontWeight="bold">3. Wujud Artefak / Karya Fisik (Konkret)</text>
          </svg>
        );

      case 'inf-rekursi-greedy':
      case 'inf-array-struktur-data':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <rect x="26" y="28" width="275" height="134" fill="#256e67" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="163" y="54" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">STACK (TUMPUKAN · LIFO)</text>
            <rect x="92" y="68" width="142" height="22" fill="#ffd84d" stroke="#181a1f" strokeWidth="2" />
            <text x="163" y="83" textAnchor="middle" fill="#181a1f" fontSize="10" fontWeight="bold">TOP (Push / Pop di sini)</text>
            <rect x="92" y="92" width="142" height="22" fill="#f4f1ea" stroke="#181a1f" strokeWidth="2" />
            <text x="163" y="107" textAnchor="middle" fill="#181a1f" fontSize="10">Data B</text>
            <rect x="92" y="116" width="142" height="22" fill="#eae4d6" stroke="#181a1f" strokeWidth="2" />
            <text x="163" y="131" textAnchor="middle" fill="#181a1f" fontSize="10">Data A (Pertama Masuk)</text>

            <rect x="336" y="28" width="278" height="134" fill="#1f4896" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="475" y="54" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">QUEUE (ANTREAN · FIFO)</text>
            <text x="358" y="106" fill="#5ee048" fontSize="11" fontWeight="bold">Dequeue &lt;-</text>
            <rect x="424" y="84" width="38" height="36" fill="#ffd84d" stroke="#181a1f" strokeWidth="2" />
            <text x="443" y="106" textAnchor="middle" fill="#181a1f" fontSize="11" fontWeight="bold">1</text>
            <rect x="464" y="84" width="38" height="36" fill="#f4f1ea" stroke="#181a1f" strokeWidth="2" />
            <text x="483" y="106" textAnchor="middle" fill="#181a1f" fontSize="11" fontWeight="bold">2</text>
            <rect x="504" y="84" width="38" height="36" fill="#eae4d6" stroke="#181a1f" strokeWidth="2" />
            <text x="523" y="106" textAnchor="middle" fill="#181a1f" fontSize="11" fontWeight="bold">3</text>
            <text x="548" y="106" fill="#ffd84d" fontSize="11" fontWeight="bold">&lt;- Enqueue</text>
            <text x="475" y="146" textAnchor="middle" fill="#dbe8ff" fontSize="10">Rekursi wajib punya Base Case agar tidak Stack Overflow</text>
          </svg>
        );

      case 'sen-perspektif-proyeksi':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <line x1="20" y1="68" x2="620" y2="68" stroke="#ffd84d" strokeWidth="2" strokeDasharray="6 4" />
            <text x="115" y="58" fill="#ffd84d" fontSize="11" fontWeight="bold">GARIS HORIZON (TINGGI MATA)</text>
            <circle cx="320" cy="68" r="6" fill="#ff6b6b" stroke="#ffffff" strokeWidth="2" />
            <text x="320" y="50" textAnchor="middle" fill="#ff8f8f" fontSize="11" fontWeight="bold">TITIK HILANG (TH)</text>

            <line x1="320" y1="68" x2="170" y2="166" stroke="#94a3b8" strokeWidth="1.8" />
            <line x1="320" y1="68" x2="470" y2="166" stroke="#94a3b8" strokeWidth="1.8" />
            <line x1="320" y1="68" x2="225" y2="166" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="320" y1="68" x2="415" y2="166" stroke="#94a3b8" strokeWidth="1.5" />

            <rect x="215" y="96" width="84" height="58" fill="#a85630" stroke="#ffffff" strokeWidth="2.5" />
            <polygon points="299,96 320,82 320,126 299,154" fill="#7d4124" stroke="#ffffff" strokeWidth="2" />
            <text x="505" y="128" textAnchor="middle" fill="#f8f6f0" fontSize="11" fontWeight="bold">1 Titik · 2 Titik · 3 Titik Hilang</text>
            <text x="505" y="148" textAnchor="middle" fill="#cbd5e1" fontSize="10">Proyeksi Ortogonal (Tampak Atas/Depan/Samping)</text>
          </svg>
        );

      case 'pkwu-kerajinan-bep':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <line x1="56" y1="158" x2="318" y2="158" stroke="#ffffff" strokeWidth="2.5" />
            <line x1="56" y1="22" x2="56" y2="158" stroke="#ffffff" strokeWidth="2.5" />
            {/* Fixed Cost */}
            <line x1="56" y1="120" x2="310" y2="120" stroke="#60a5fa" strokeWidth="2" strokeDasharray="5 4" />
            {/* Total Cost */}
            <line x1="56" y1="120" x2="310" y2="54" stroke="#ff6b6b" strokeWidth="3" />
            {/* Total Revenue */}
            <line x1="56" y1="158" x2="310" y2="30" stroke="#5ee048" strokeWidth="3" />
            {/* Intersection */}
            <circle cx="183" cy="87" r="6" fill="#ffd84d" stroke="#181a1f" strokeWidth="2" />
            <text x="183" y="74" textAnchor="middle" fill="#ffd84d" fontSize="11" fontWeight="bold">TITIK BEP (IMPAS)</text>
            <text x="275" y="42" fill="#5ee048" fontSize="10" fontWeight="bold">TR</text>
            <text x="292" y="68" fill="#ff8f8f" fontSize="10" fontWeight="bold">TC</text>
            <text x="285" y="132" fill="#60a5fa" fontSize="10">FC</text>

            <rect x="348" y="28" width="268" height="134" fill="#f4f1ea" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="482" y="54" textAnchor="middle" fill="#181a1f" fontSize="12" fontWeight="bold">RUMUS BREAK EVEN POINT (BEP)</text>
            <text x="364" y="84" fill="#1f4896" fontSize="11.5" fontWeight="bold">BEP Unit = FC / (Harga Jual - VC/unit)</text>
            <text x="364" y="110" fill="#2f7a24" fontSize="11.5" fontWeight="bold">BEP Rupiah = FC / (1 - VC/P)</text>
            <text x="364" y="138" fill="#524d42" fontSize="10.5">Untung terjadi bila Penjualan &gt; Titik BEP</text>
          </svg>
        );

      case 'bjawa-geguritan':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <rect x="26" y="28" width="280" height="134" fill="#8c5a18" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="166" y="54" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">STRUKTUR LAIR GEGURITAN</text>
            <text x="42" y="80" fill="#ffffff" fontSize="11">• Tipografi (Blegere Puisi)</text>
            <text x="42" y="100" fill="#ffffff" fontSize="11">• Imaji / Panyitra (Panca Indera)</text>
            <text x="42" y="120" fill="#ffffff" fontSize="11">• Lelewane Basa (Entar, Saroja)</text>
            <text x="42" y="140" fill="#fff3cc" fontSize="11">• Purwakanthi (Swara, Sastra, Basa)</text>

            <rect x="334" y="28" width="280" height="134" fill="#2f7a24" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="474" y="54" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">STRUKTUR BATIN GEGURITAN</text>
            <text x="350" y="80" fill="#ffffff" fontSize="11">1. Tema (Punika Bakuning Gagasan)</text>
            <text x="350" y="100" fill="#ffffff" fontSize="11">2. Rasa (Sikap Pangripta/Panggurit)</text>
            <text x="350" y="120" fill="#ffffff" fontSize="11">3. Nada (Swasana Marang Pamaos)</text>
            <text x="350" y="140" fill="#d9f0d2" fontSize="11">4. Amanat (Pitutur Luhur)</text>
          </svg>
        );

      case 'bjawa-unggah-ungguh':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            {[
              { x: 24, t: 'NGOKO LUGU', s: 'Sapadha / Luwih Enom', c: '#a85630' },
              { x: 174, t: 'NGOKO ALUS', s: 'Ngoko + Krama Inggil', c: '#c28e15' },
              { x: 324, t: 'KRAMA LUGU', s: 'Tepung Anyar / Madya', c: '#1f4896' },
              { x: 474, t: 'KRAMA ALUS', s: 'Marang Wong Tuwa/Guru', c: '#2f7a24' },
            ].map((b) => (
              <g key={b.t}>
                <rect x={b.x} y="28" width="142" height="84" fill={b.c} stroke="#ffffff" strokeWidth="2" />
                <text x={b.x + 71} y="62" textAnchor="middle" fill="#ffd84d" fontSize="11.5" fontWeight="bold">{b.t}</text>
                <text x={b.x + 71} y="88" textAnchor="middle" fill="#ffffff" fontSize="10">{b.s}</text>
              </g>
            ))}
            <rect x="24" y="126" width="592" height="40" fill="#f4f1ea" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="320" y="150" textAnchor="middle" fill="#181a1f" fontSize="11.5" fontWeight="bold">
              SESORAH (PIDATO): SALAM PAMBUKA -&gt; PURWAKA -&gt; SURASA BASA (ISI) -&gt; DUDUTAN -&gt; WASANA BASA
            </text>
          </svg>
        );

      case 'bjawa-cerkak-aksara':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <rect x="24" y="28" width="186" height="134" fill="#623787" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="117" y="54" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">AKSARA MURDA (8)</text>
            <text x="117" y="80" textAnchor="middle" fill="#ffffff" fontSize="11">Na · Ka · Ta · Sa</text>
            <text x="117" y="102" textAnchor="middle" fill="#ffffff" fontSize="11">Pa · Nya · Ga · Ba</text>
            <text x="117" y="132" textAnchor="middle" fill="#f0dfff" fontSize="10">Tata Tulis Asma, Gelar &amp;</text>
            <text x="117" y="148" textAnchor="middle" fill="#f0dfff" fontSize="10">Kutha (up. Sidoarjo)</text>

            <rect x="227" y="28" width="186" height="134" fill="#1f4896" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="320" y="54" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">AKSARA REKAN (5)</text>
            <text x="320" y="80" textAnchor="middle" fill="#ffffff" fontSize="11">Kha · Dza · Fa/Va</text>
            <text x="320" y="102" textAnchor="middle" fill="#ffffff" fontSize="11">Za · Gha (Titik Telu)</text>
            <text x="320" y="132" textAnchor="middle" fill="#dbe8ff" fontSize="10">Kanggo Tembung Serapan</text>
            <text x="320" y="148" textAnchor="middle" fill="#dbe8ff" fontSize="10">Arab &amp; Manca</text>

            <rect x="430" y="28" width="186" height="134" fill="#8c5a18" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="523" y="54" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">AKSARA SWARA (5)</text>
            <text x="523" y="80" textAnchor="middle" fill="#ffffff" fontSize="11">A · I · U · E · O</text>
            <text x="523" y="108" textAnchor="middle" fill="#fff3cc" fontSize="10">Huruf Vokal Kapital</text>
            <text x="523" y="128" textAnchor="middle" fill="#fff3cc" fontSize="10">Ora Kena Dadi Pasangan</text>
            <text x="523" y="148" textAnchor="middle" fill="#fff3cc" fontSize="10">+ Cerkak Nilai Budaya</text>
          </svg>
        );

      case 'binglanjut-legend':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            {[
              { x: 24, t: '1. ORIENTATION', s: 'Characters, Time & Setting', c: '#2f436e' },
              { x: 174, t: '2. COMPLICATION', s: 'Conflict & Rising Crisis', c: '#8f221d' },
              { x: 324, t: '3. RESOLUTION', s: 'Climax & Problem Solved', c: '#2f7a24' },
              { x: 474, t: '4. CODA / MORAL', s: 'Cultural Heritage Lesson', c: '#c28e15' },
            ].map((b) => (
              <g key={b.t}>
                <rect x={b.x} y="26" width="142" height="86" fill={b.c} stroke="#ffd84d" strokeWidth="2" />
                <text x={b.x + 71} y="60" textAnchor="middle" fill="#ffd84d" fontSize="11" fontWeight="bold">{b.t}</text>
                <text x={b.x + 71} y="86" textAnchor="middle" fill="#ffffff" fontSize="9.5">{b.s}</text>
              </g>
            ))}
            <rect x="24" y="126" width="592" height="40" fill="#f4f1ea" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="320" y="150" textAnchor="middle" fill="#181a1f" fontSize="11.5" fontWeight="bold">
              LEGEND FEATURES: SIMPLE PAST TENSE (V2) · ACTION VERBS · SAYING VERBS · TIME CONNECTIVES
            </text>
          </svg>
        );

      case 'binglanjut-fantasy':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <rect x="26" y="28" width="280" height="134" fill="#623787" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="166" y="54" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">IMAGINATIVE &amp; FANTASY ELEMENTS</text>
            <text x="42" y="80" fill="#ffffff" fontSize="11">• Magical Realm &amp; Portal World</text>
            <text x="42" y="100" fill="#ffffff" fontSize="11">• Supernatural Objects &amp; Creatures</text>
            <text x="42" y="120" fill="#ffffff" fontSize="11">• Hero&apos;s Quest &amp; Moral Choice</text>
            <text x="42" y="140" fill="#f0dfff" fontSize="11">• Vivid Adjectives &amp; Similes</text>

            <rect x="334" y="28" width="280" height="134" fill="#2f436e" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="474" y="54" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">GRAMMAR &amp; REPORTING VERBS</text>
            <text x="350" y="80" fill="#ffffff" fontSize="11">• Past Continuous vs Simple Past</text>
            <text x="350" y="100" fill="#ffffff" fontSize="11">• Direct &amp; Indirect Speech</text>
            <text x="350" y="120" fill="#ffffff" fontSize="11">• Sensory Imagery (Sight/Sound)</text>
            <text x="350" y="140" fill="#dbe8ff" fontSize="11">• Implicit Inference Skills</text>
          </svg>
        );

      case 'binglanjut-exposition':
        return (
          <svg viewBox="0 0 640 190" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="190" fill="#1e2128" />
            <rect x="30" y="28" width="175" height="134" fill="#2f436e" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="117" y="56" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">1. THESIS</text>
            <text x="117" y="86" textAnchor="middle" fill="#ffffff" fontSize="11">Introduces Issue &amp;</text>
            <text x="117" y="104" textAnchor="middle" fill="#ffffff" fontSize="11">Writer&apos;s Clear Stance</text>
            <text x="117" y="136" textAnchor="middle" fill="#dbe8ff" fontSize="10">Simple Present Tense</text>

            <rect x="232" y="28" width="175" height="134" fill="#2f7a24" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="319" y="56" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">2. ARGUMENTS</text>
            <text x="319" y="86" textAnchor="middle" fill="#ffffff" fontSize="11">Elaboration + Empirical</text>
            <text x="319" y="104" textAnchor="middle" fill="#ffffff" fontSize="11">Data &amp; Evidence</text>
            <text x="319" y="136" textAnchor="middle" fill="#d9f0d2" fontSize="10">Firstly · Moreover · Because</text>

            <rect x="434" y="28" width="176" height="134" fill="#8f221d" stroke="#ffd84d" strokeWidth="2.5" />
            <text x="522" y="56" textAnchor="middle" fill="#ffd84d" fontSize="12" fontWeight="bold">3. CLOSING</text>
            <text x="522" y="86" textAnchor="middle" fill="#ffffff" fontSize="11">Analytical: Reiteration</text>
            <text x="522" y="106" textAnchor="middle" fill="#ffffff" fontSize="11">Hortatory: Recommendation</text>
            <text x="522" y="136" textAnchor="middle" fill="#ffd84d" fontSize="10">Should / Ought To / Must</text>
          </svg>
        );

      default:
        // Clean structured MCPE Concept Architecture Diagram tailored with accentHex & title
        return (
          <svg viewBox="0 0 640 165" className="w-full h-auto" role="img" aria-label={title}>
            <rect width="640" height="165" fill="#1e2128" />
            <rect x="20" y="20" width="600" height="44" fill={accentHex || '#3b8526'} stroke="#ffd84d" strokeWidth="2.5" />
            <text x="320" y="47" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="bold">
              PETA KONSEP INTI: {title.toUpperCase().slice(0, 52)}
            </text>
            <line x1="320" y1="64" x2="320" y2="82" stroke="#ffd84d" strokeWidth="2.5" />
            <line x1="115" y1="82" x2="525" y2="82" stroke="#ffd84d" strokeWidth="2.5" />
            <line x1="115" y1="82" x2="115" y2="96" stroke="#ffd84d" strokeWidth="2.5" />
            <line x1="320" y1="82" x2="320" y2="96" stroke="#ffd84d" strokeWidth="2.5" />
            <line x1="525" y1="82" x2="525" y2="96" stroke="#ffd84d" strokeWidth="2.5" />

            <rect x="25" y="96" width="180" height="50" fill="#f4f1ea" stroke="#b8ae97" strokeWidth="2" />
            <text x="115" y="118" textAnchor="middle" fill="#181a1f" fontSize="11" fontWeight="bold">1. KONSEP &amp; DEFINISI</text>
            <text x="115" y="135" textAnchor="middle" fill="#524d42" fontSize="10">Pahami kata kunci materi</text>

            <rect x="230" y="96" width="180" height="50" fill="#eae4d6" stroke="#b8ae97" strokeWidth="2" />
            <text x="320" y="118" textAnchor="middle" fill="#181a1f" fontSize="11" fontWeight="bold">2. ANALISIS DATA &amp; KASUS</text>
            <text x="320" y="135" textAnchor="middle" fill="#524d42" fontSize="10">Uji lewat tabel &amp; contoh</text>

            <rect x="435" y="96" width="180" height="50" fill="#d9f0d2" stroke="#3b8526" strokeWidth="2" />
            <text x="525" y="118" textAnchor="middle" fill="#1d4d12" fontSize="11" fontWeight="bold">3. SIAP SOAL SAS</text>
            <text x="525" y="135" textAnchor="middle" fill="#2f6c1e" fontSize="10">Terapkan aturan emas bab</text>
          </svg>
        );
    }
  };

  return (
    <div className="my-4 border-2 border-[#181a1f] bg-[#1e2128] overflow-hidden shadow-[4px_4px_0_rgba(24,26,31,0.28)]">
      <div className="px-3 py-1.5 bg-[#14161b] border-b border-[#353b47] flex items-center justify-between">
        <span className="font-mono text-[11px] font-bold text-[#ffd84d] uppercase">
          DIAGRAM VISUAL BAB
        </span>
        <span className="font-mono text-[11px] text-[#9ea7b8] truncate max-w-[65%]">
          {title}
        </span>
      </div>
      <div className="p-2">{renderDiagram()}</div>
    </div>
  );
}
