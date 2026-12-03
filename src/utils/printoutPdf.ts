import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Subject } from '../types';

/**
 * Mengonversi karakter non-Latin-1 (panah, simbol matematika, kutip lengkung,
 * aksara Arab/transliterasi) ke ASCII/Latin-1 bersih agar PDF Helvetica
 * tidak pernah mencetak kotak kosong atau karakter rusak.
 */
export function sanitizePdfText(input: string): string {
  if (!input) return '';
  let text = input
    .replace(/[\u0600-\u06FF]+/g, (m) => `[Teks Arab: ${m.length} huruf]`)
    .replace(/→|⇒|➔/g, '->')
    .replace(/←|⇐/g, '<-')
    .replace(/↔|⇔/g, '<->')
    .replace(/≠/g, '!=')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/≈/g, '~=')
    .replace(/±/g, '+/-')
    .replace(/×/g, 'x')
    .replace(/÷/g, '/')
    .replace(/∞/g, 'tak hingga')
    .replace(/√/g, 'akar ')
    .replace(/Δ/g, 'Delta ')
    .replace(/Σ/g, 'Sigma ')
    .replace(/ρ/g, 'rho')
    .replace(/π/g, 'pi')
    .replace(/α/g, 'alfa')
    .replace(/β/g, 'beta')
    .replace(/θ/g, 'teta')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/₁/g, '1')
    .replace(/₂/g, '2')
    .replace(/₃/g, '3')
    .replace(/°/g, ' deg')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[—–]/g, '-')
    .replace(/•|▪|●|★|▸/g, '*')
    .replace(/✓|✔/g, '[v]')
    .replace(/…/g, '...');

  text = text.replace(/[^\x20-\x7E\xA0-\xFF\n]/g, ' ');
  return text.replace(/[ \t]{2,}/g, ' ').trim();
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0');
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 12;
const CONTENT_W = PAGE_W - MARGIN * 2;
const MAX_Y = PAGE_H - 14;
const BODY_FONT = 11;
const LINE_STEP = 4.1; // ~11pt single spacing (spasi 1)

function ensureSpace(doc: jsPDF, y: number, needed: number): number {
  if (y + needed <= MAX_Y) return y;
  doc.addPage('a4', 'portrait');
  doc.setLineHeightFactor(1.0);
  return 13;
}

function renderWrappedLines(
  doc: jsPDF,
  lines: string[],
  x: number,
  y: number,
  fontStyle: 'normal' | 'bold' | 'italic' = 'normal',
  color: [number, number, number] = [24, 26, 31],
  fontSize: number = BODY_FONT
): number {
  doc.setFont('helvetica', fontStyle);
  doc.setFontSize(fontSize);
  doc.setTextColor(...color);
  doc.setLineHeightFactor(1.0);

  let curY = y;
  for (const line of lines) {
    curY = ensureSpace(doc, curY, LINE_STEP + 1);
    doc.text(line, x, curY);
    curY += LINE_STEP;
  }
  return curY;
}

function renderSubjectSections(
  doc: jsPDF,
  subject: Subject,
  index: number,
  total: number
): void {
  const [r, g, b] = hexToRgb(subject.accentHex || '#3b8526');
  let y = 12;

  // Subject Header Banner (clear & concise)
  doc.setFillColor(r, g, b);
  doc.rect(MARGIN, y, CONTENT_W, 20, 'F');
  doc.setDrawColor(24, 26, 31);
  doc.setLineWidth(0.5);
  doc.rect(MARGIN, y, CONTENT_W, 20, 'S');

  doc.setTextColor(255, 216, 77);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text(
    sanitizePdfText(
      `MAPEL ${index + 1}/${total} | ${subject.code} | ${subject.category.toUpperCase()} | KELAS 11 IPS`
    ),
    MARGIN + 3,
    y + 5.5
  );

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(13.5);
  doc.text(sanitizePdfText(subject.name), MARGIN + 3, y + 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const refLines = doc.splitTextToSize(
    sanitizePdfText(`Rujukan: ${subject.bookRef}`),
    CONTENT_W - 6
  );
  doc.text(refLines[0] || '', MARGIN + 3, y + 17.5);
  y += 23;

  // Subject concise overview at 11pt spasi 1
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(BODY_FONT);
  doc.setLineHeightFactor(1.0);
  const descLines = doc.splitTextToSize(sanitizePdfText(subject.description), CONTENT_W - 2);
  y = renderWrappedLines(doc, descLines, MARGIN, y + 3, 'normal', [30, 32, 40]);
  y += 2;

  // Render every chapter cleanly: Header -> Summary -> Structured Tables FIRST -> 1-Breath Points -> Golden Rule
  for (const ch of subject.chapters) {
    y = ensureSpace(doc, y, 18);

    doc.setFillColor(30, 33, 40);
    doc.rect(MARGIN, y, CONTENT_W, 7.5, 'F');
    doc.setTextColor(255, 216, 77);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    const chTitleLines = doc.splitTextToSize(
      sanitizePdfText(`BAB ${ch.number}: ${ch.title}`),
      CONTENT_W - 5
    );
    doc.text(chTitleLines[0] || '', MARGIN + 2.5, y + 5.2);
    y += 10.5;

    // Concise 1-breath summary
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(BODY_FONT);
    const sumLines = doc.splitTextToSize(sanitizePdfText(ch.summary), CONTENT_W - 2);
    y = renderWrappedLines(doc, sumLines, MARGIN, y, 'italic', [45, 42, 36]);
    y += 1.5;

    // Structured Memorization Tables (11pt · spasi 1)
    for (const tbl of ch.visualTables) {
      y = ensureSpace(doc, y, 24);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(BODY_FONT);
      doc.setTextColor(24, 26, 31);
      const tblTitleLines = doc.splitTextToSize(sanitizePdfText(tbl.title), CONTENT_W);
      y = renderWrappedLines(doc, tblTitleLines, MARGIN, y, 'bold', [24, 26, 31]);

      autoTable(doc, {
        startY: y,
        margin: { top: 13, bottom: 14, left: MARGIN, right: MARGIN },
        head: [tbl.headers.map((h) => sanitizePdfText(h))],
        body: tbl.rows.map((row) => row.map((cell) => sanitizePdfText(cell))),
        theme: 'grid',
        styles: {
          font: 'helvetica',
          fontSize: BODY_FONT,
          cellPadding: { top: 1.2, right: 1.6, bottom: 1.2, left: 1.6 },
          textColor: [24, 26, 31],
          lineColor: [110, 104, 92],
          lineWidth: 0.25,
          valign: 'top',
        },
        headStyles: {
          fillColor: [30, 33, 40],
          textColor: [255, 216, 77],
          fontStyle: 'bold',
          fontSize: BODY_FONT,
        },
        alternateRowStyles: {
          fillColor: [244, 241, 234],
        },
        rowPageBreak: 'avoid',
        showHead: 'everyPage',
      });

      const lastAuto = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable;
      y = (lastAuto?.finalY ?? y + 18) + 4;
    }

    // Concise 1-breath points (11pt · spasi 1, no truncation)
    if (ch.numberedPoints.length > 0) {
      y = ensureSpace(doc, y, 10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(BODY_FONT);
      doc.setTextColor(31, 72, 150);
      doc.text('Poin Wajib Paham (1 Tarikan Napas):', MARGIN, y);
      y += LINE_STEP + 0.5;

      for (let pIdx = 0; pIdx < ch.numberedPoints.length; pIdx++) {
        const pt = ch.numberedPoints[pIdx];
        const detailLines = sanitizePdfText(pt.detail)
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(BODY_FONT);
        const headingLines = doc.splitTextToSize(
          `${pIdx + 1}. ${sanitizePdfText(pt.heading)}:`,
          CONTENT_W - 2
        );
        y = renderWrappedLines(doc, headingLines, MARGIN + 1, y, 'bold', [24, 26, 31]);

        for (const dLine of detailLines) {
          const isSubHeading =
            /^[A-Za-z0-9À-ÿ/().,&+ -]{2,55}:$/.test(dLine);
          doc.setFont('helvetica', isSubHeading ? 'bold' : 'normal');
          doc.setFontSize(BODY_FONT);
          const wrapped = doc.splitTextToSize(dLine, CONTENT_W - 6);
          y = renderWrappedLines(
            doc,
            wrapped,
            MARGIN + 4,
            y,
            isSubHeading ? 'bold' : 'normal',
            [24, 26, 31]
          );
        }
        y += 0.8;
      }
      y += 1.5;
    }

    // Golden rule highlight at 11pt spasi 1
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(BODY_FONT);
    const grText = sanitizePdfText(`${ch.goldenRuleTitle}: ${ch.goldenRuleText}`);
    const grLines = doc.splitTextToSize(grText, CONTENT_W - 6);
    const boxH = grLines.length * LINE_STEP + 3.5;
    y = ensureSpace(doc, y, boxH + 3);
    doc.setFillColor(234, 228, 214);
    doc.rect(MARGIN, y - 3.2, CONTENT_W, boxH, 'F');
    doc.setDrawColor(59, 133, 38);
    doc.rect(MARGIN, y - 3.2, CONTENT_W, boxH, 'S');
    y = renderWrappedLines(doc, grLines, MARGIN + 2.5, y + 0.5, 'bold', [29, 77, 18]);
    y += 4;
  }

  // Quick Review + Core Rules + SAS Tips + Official Sources (all 11pt spasi 1)
  y = ensureSpace(doc, y, 22);
  doc.setFillColor(59, 133, 38);
  doc.rect(MARGIN, y, CONTENT_W, 7, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(BODY_FONT);
  doc.text('RANGKUMAN KILAT, RUMUS INTI & TRIK SAS', MARGIN + 2.5, y + 4.9);
  y += 10.5;

  for (let i = 0; i < subject.quickReviewPoints.length; i++) {
    const line = `${i + 1}. ${sanitizePdfText(subject.quickReviewPoints[i])}`;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(BODY_FONT);
    const wrapped = doc.splitTextToSize(line, CONTENT_W - 2);
    y = renderWrappedLines(doc, wrapped, MARGIN, y, 'normal', [24, 26, 31]);
  }
  y += 2;

  for (const rule of subject.coreRules) {
    const line = `* ${sanitizePdfText(rule.title)}: ${sanitizePdfText(rule.formula)}`;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(BODY_FONT);
    const wrapped = doc.splitTextToSize(line, CONTENT_W - 2);
    y = renderWrappedLines(doc, wrapped, MARGIN, y, 'bold', [30, 33, 40]);
  }
  y += 2;

  for (const tip of subject.sasTips) {
    const line = `Trik SAS: ${sanitizePdfText(tip)}`;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(BODY_FONT);
    const wrapped = doc.splitTextToSize(line, CONTENT_W - 2);
    y = renderWrappedLines(doc, wrapped, MARGIN, y, 'normal', [55, 50, 42]);
  }
  y += 3;

  // Official sources
  y = ensureSpace(doc, y, 16);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(BODY_FONT);
  doc.setTextColor(31, 72, 150);
  doc.text('Sumber Buku Paket Resmi & Portal Terpercaya:', MARGIN, y);
  y += LINE_STEP + 0.5;

  for (const src of subject.officialSources) {
    const srcText = sanitizePdfText(`${src.title} (${src.publisher}) - ${src.url}`);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    const wrapped = doc.splitTextToSize(srcText, CONTENT_W - 2);
    y = renderWrappedLines(doc, wrapped, MARGIN, y, 'normal', [24, 82, 180], 10.5);
  }
}

export function buildAllSubjectsStudyPdf(subjects: Subject[]): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  doc.setLineHeightFactor(1.0);

  subjects.forEach((subject, idx) => {
    if (idx > 0) {
      doc.addPage('a4', 'portrait');
      doc.setLineHeightFactor(1.0);
    }
    renderSubjectSections(doc, subject, idx, subjects.length);
  });

  // Stamp clean page footer on every page
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(95, 95, 95);
    doc.text(
      `SAS Pintar - MauPintar | Kelas 11 IPS TA 2026-2027 (Kemendikdasmen & Sidoarjo) | 11pt Spasi 1 | Hal ${p}/${totalPages}`,
      MARGIN,
      PAGE_H - 6
    );
  }

  return doc;
}

export function downloadAllSubjectsPdf(subjects: Subject[]): number {
  const doc = buildAllSubjectsStudyPdf(subjects);
  const pageCount = doc.getNumberOfPages();
  doc.save('Printout-Seluruh-Materi-SAS-Kelas-11-IPS-MauPintar.pdf');
  return pageCount;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatHtmlStructuredText(text: string): string {
  return text
    .split('\n')
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((line) => {
      const escaped = escapeHtml(line);
      if (/^[A-Za-z0-9À-ÿ/().,&+ -]{2,55}:$/.test(line)) {
        return `<strong>${escaped}</strong>`;
      }
      const m = line.match(
        /^(Pengertian|Definisi|Ciri-ciri|Ciri|Karakteristik|Perbedaan|Jenis|Macam|Macam-macam|Rumus|Contoh|Syarat|Unsur|Struktur|Faktor|Langkah|Tahapan|Fungsi|Prinsip|Tujuan|Kunci|Dampak|Upaya|Indikator|Hukum|Rukun|Cara|Kelebihan|Kekurangan|Peran|Bentuk|Penyebab|Solusi|Strategi|Aspek|Komponen|Elemen|Aturan|Nilai|Kaidah|Kewajiban|Hak|Tipe|Klasifikasi):\s+(.+)$/i
      );
      if (m) {
        return `<strong>${escapeHtml(m[1])}:</strong> ${escapeHtml(m[2])}`;
      }
      return escaped;
    })
    .join('<br/>');
}

export function downloadSubjectHtmlPrintout(subject: Subject): void {
  const chaptersHtml = subject.chapters
    .map(
      (ch) => `
      <section style="border:1.5px solid #181a1f; margin-bottom:10px; padding:8px 10px; background:#fff;">
        <h2 style="margin:0 0 4px; background:#1e2128; color:#ffd84d; padding:4px 8px; font-size:12pt; line-height:1.1;">
          Bab ${ch.number}: ${escapeHtml(ch.title)}
        </h2>
        <p style="margin:3px 0 6px; font-style:italic; color:#222; font-size:11pt; line-height:1;">${escapeHtml(ch.summary)}</p>
        ${ch.visualTables
          .map(
            (t) => `
          <div style="margin:5px 0 7px;">
            <strong style="font-size:11pt; line-height:1;">${escapeHtml(t.title)}</strong>
            <table style="width:100%; border-collapse:collapse; margin-top:3px; font-size:11pt; line-height:1;">
              <thead>
                <tr>
                  ${t.headers
                    .map(
                      (h) =>
                        `<th style="border:1px solid #181a1f; background:#1e2128; color:#ffd84d; padding:4px 5px; text-align:left; font-size:11pt; line-height:1;">${escapeHtml(h)}</th>`
                    )
                    .join('')}
                </tr>
              </thead>
              <tbody>
                ${t.rows
                  .map(
                    (row, idx) =>
                      `<tr style="background:${idx % 2 === 0 ? '#ffffff' : '#f4f1ea'}; break-inside:avoid;">${row
                        .map(
                          (c) =>
                            `<td style="border:1px solid #666; padding:4px 5px; font-size:11pt; line-height:1; vertical-align:top;">${formatHtmlStructuredText(c)}</td>`
                        )
                        .join('')}</tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`
          )
          .join('')}
        <ol style="margin:4px 0 6px 18px; padding:0; font-size:11pt; line-height:1;">
          ${ch.numberedPoints
            .map(
              (p) =>
                `<li style="margin-bottom:4px; font-size:11pt; line-height:1;"><strong>${escapeHtml(p.heading)}:</strong><br/>${formatHtmlStructuredText(p.detail)}</li>`
            )
            .join('')}
        </ol>
        ${
          ch.companionNotes && ch.companionNotes.length > 0
            ? `<div style="background:#eef6ea; border:1px solid #2f6c1e; padding:5px 8px; margin-bottom:5px; font-size:11pt; line-height:1;">
                <strong>Modul Pendamping &amp; Konteks Sidoarjo:</strong>
                <ul style="margin:3px 0 0 16px; padding:0; font-size:11pt; line-height:1;">
                  ${ch.companionNotes.map((n) => `<li style="margin-bottom:2px;">${escapeHtml(n)}</li>`).join('')}
                </ul>
              </div>`
            : ''
        }
        <div style="background:#eae4d6; border:1.5px solid #3b8526; padding:5px 8px; margin-top:4px; font-size:11pt; line-height:1;">
          <strong>${escapeHtml(ch.goldenRuleTitle)}:</strong> ${escapeHtml(ch.goldenRuleText)}
        </div>
      </section>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>Printout ${escapeHtml(subject.name)} - SAS Pintar MauPintar</title>
  <style>
    @page { size: A4; margin: 12mm; }
    body { font-family: Arial, Helvetica, sans-serif; margin: 14px; color: #181a1f; font-size: 11pt; line-height: 1; }
    p, li, td, th, div { font-size: 11pt; line-height: 1; }
    @media print { body { margin: 0; } }
  </style>
</head>
<body>
  <header style="background:${escapeHtml(subject.accentHex)}; color:#fff; padding:10px 12px; border:2px solid #181a1f; margin-bottom:10px;">
    <div style="font-size:10pt; font-weight:bold; color:#ffd84d; line-height:1;">SAS PINTAR - MAUPINTAR BIMBINGAN BELAJAR | KELAS 11 SMA IPS</div>
    <h1 style="margin:3px 0; font-size:15pt; line-height:1.1;">${escapeHtml(subject.name)}</h1>
    <div style="font-size:10.5pt; line-height:1;">Rujukan: ${escapeHtml(subject.bookRef)}</div>
  </header>
  ${chaptersHtml}
  <section style="border:1.5px solid #181a1f; padding:8px 10px; background:#f4f1ea; font-size:11pt; line-height:1;">
    <h3 style="margin:0 0 5px; font-size:12pt; line-height:1.1;">Rangkuman Kilat, Rumus Inti &amp; Trik SAS</h3>
    <ul style="margin:0 0 6px 18px; padding:0;">${subject.quickReviewPoints.map((q) => `<li style="margin-bottom:2px;">${escapeHtml(q)}</li>`).join('')}</ul>
    <ul style="margin:0 0 6px 18px; padding:0;">${subject.coreRules.map((r) => `<li style="margin-bottom:2px;"><strong>${escapeHtml(r.title)}:</strong> ${escapeHtml(r.formula)}</li>`).join('')}</ul>
    <h4 style="margin:4px 0 3px; font-size:11pt; line-height:1;">Sumber Resmi</h4>
    <ul style="margin:0 0 0 18px; padding:0;">${subject.officialSources
      .map(
        (s) =>
          `<li style="margin-bottom:2px;"><strong>${escapeHtml(s.title)}</strong> (${escapeHtml(s.publisher)}) - <a href="${escapeHtml(s.url)}">${escapeHtml(s.url)}</a></li>`
      )
      .join('')}</ul>
  </section>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Printout-${subject.id}-SAS-11-IPS-MauPintar.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
