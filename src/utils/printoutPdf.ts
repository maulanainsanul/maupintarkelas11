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
    // Arabic common phrases / verses fallback to clean Latin transliteration if any appear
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
    .replace(/•|▪|●|★/g, '*')
    .replace(/✓|✔/g, '[v]')
    .replace(/…/g, '...');

  // Strip any remaining characters outside printable ASCII + Latin-1 supplement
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

function renderSubjectPageOne(doc: jsPDF, subject: Subject, index: number, total: number): void {
  const pageW = 210;
  const pageH = 297;
  const margin = 10;
  const contentW = pageW - margin * 2;
  const [r, g, b] = hexToRgb(subject.accentHex || '#3b8526');

  // Header Banner
  doc.setFillColor(r, g, b);
  doc.rect(margin, 8, contentW, 20, 'F');
  doc.setDrawColor(24, 26, 31);
  doc.setLineWidth(0.6);
  doc.rect(margin, 8, contentW, 20, 'S');

  doc.setTextColor(255, 216, 77);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text(
    sanitizePdfText(
      `MAPEL ${index + 1}/${total} | ${subject.code} | ${subject.category.toUpperCase()} | KELAS 11 IPS (FASE F)`
    ),
    margin + 3,
    13
  );

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(12.5);
  doc.text(sanitizePdfText(subject.name), margin + 3, 19.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(sanitizePdfText(`Rujukan Resmi: ${subject.bookRef}`), margin + 3, 25);

  // Description strip
  let y = 31;
  doc.setFillColor(244, 241, 234);
  doc.rect(margin, y, contentW, 10, 'F');
  doc.setDrawColor(184, 174, 151);
  doc.rect(margin, y, contentW, 10, 'S');
  doc.setTextColor(30, 32, 40);
  doc.setFontSize(7.5);
  const descLines = doc.splitTextToSize(sanitizePdfText(subject.description), contentW - 6).slice(0, 2);
  doc.text(descLines, margin + 3, y + 4);
  y += 13;

  // Compute adaptive font size so all chapters fit cleanly inside Page 1 (<= 287mm)
  const totalPoints = subject.chapters.reduce((acc, ch) => acc + ch.numberedPoints.length, 0);
  const fontSize = totalPoints > 18 ? 6.7 : totalPoints > 14 ? 7.2 : 7.6;
  const lineH = fontSize * 0.42;
  const maxY = pageH - 10;

  for (const ch of subject.chapters) {
    if (y > maxY - 16) break;

    // Chapter banner
    doc.setFillColor(30, 33, 40);
    doc.rect(margin, y, contentW, 6.2, 'F');
    doc.setTextColor(255, 216, 77);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.text(sanitizePdfText(`BAB ${ch.number}: ${ch.title}`), margin + 2.5, y + 4.4);
    y += 7.5;

    // Summary
    doc.setTextColor(40, 42, 50);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(fontSize);
    const sumLines = doc.splitTextToSize(sanitizePdfText(ch.summary), contentW - 4).slice(0, 2);
    doc.text(sumLines, margin + 2, y + 2.2);
    y += sumLines.length * lineH + 1.8;

    // Numbered points
    doc.setFont('helvetica', 'normal');
    for (let pIdx = 0; pIdx < ch.numberedPoints.length; pIdx++) {
      const pt = ch.numberedPoints[pIdx];
      if (y > maxY - 10) break;
      const lineText = `${pIdx + 1}. ${sanitizePdfText(pt.heading)}: ${sanitizePdfText(pt.detail)}`;
      const wrapped = doc.splitTextToSize(lineText, contentW - 5);
      const allowed = wrapped.slice(0, Math.max(1, Math.floor((maxY - y - 7) / lineH)));
      if (allowed.length === 0) break;

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(24, 26, 31);
      doc.text(allowed[0], margin + 2, y + 2);
      if (allowed.length > 1) {
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(55, 52, 45);
        doc.text(allowed.slice(1), margin + 4.5, y + 2 + lineH);
      }
      y += allowed.length * lineH + 1.1;
    }

    // Golden Rule box if space fits
    if (y + 9 <= maxY - 2) {
      doc.setFillColor(234, 228, 214);
      const grText = sanitizePdfText(`${ch.goldenRuleTitle}: ${ch.goldenRuleText}`);
      const grLines = doc.splitTextToSize(grText, contentW - 6).slice(0, 2);
      const boxH = grLines.length * lineH + 3.2;
      if (y + boxH <= maxY) {
        doc.rect(margin, y, contentW, boxH, 'F');
        doc.setDrawColor(59, 133, 38);
        doc.rect(margin, y, contentW, boxH, 'S');
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(31, 88, 20);
        doc.text(grLines, margin + 2.5, y + 3.2);
        y += boxH + 2.2;
      }
    }
  }

  // Footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.setTextColor(90, 90, 90);
  doc.text(
    sanitizePdfText(`SAS Pintar - MauPintar Bimbingan Belajar | ${subject.name} | Halaman 1/2`),
    margin,
    pageH - 4
  );
}

function renderSubjectPageTwo(doc: jsPDF, subject: Subject): void {
  const pageW = 210;
  const pageH = 297;
  const margin = 10;
  const contentW = pageW - margin * 2;
  const [r, g, b] = hexToRgb(subject.accentHex || '#3b8526');

  // Compact Header Strip
  doc.setFillColor(24, 26, 31);
  doc.rect(margin, 8, contentW, 10, 'F');
  doc.setFillColor(r, g, b);
  doc.rect(margin, 8, 5, 10, 'F');
  doc.setTextColor(255, 216, 77);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text(
    sanitizePdfText(`${subject.name} - Tabel Ringkas, Rumus Inti, Trik SAS & Sumber Resmi`),
    margin + 8,
    14.5
  );

  let y = 21;

  // Render up to 3 visual tables cleanly using autoTable (strictly staying within upper 135mm)
  const allTables = subject.chapters.flatMap((ch) => ch.visualTables).slice(0, 3);
  for (const tbl of allTables) {
    if (y > 142) break;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(24, 26, 31);
    doc.text(sanitizePdfText(tbl.title), margin, y + 2.5);
    y += 4;

    autoTable(doc, {
      startY: y,
      margin: { left: margin, right: margin },
      head: [tbl.headers.map((h) => sanitizePdfText(h))],
      body: tbl.rows.slice(0, 5).map((row) => row.map((cell) => sanitizePdfText(cell))),
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 6.7,
        cellPadding: 1.4,
        textColor: [24, 26, 31],
        lineColor: [120, 114, 102],
        lineWidth: 0.25,
      },
      headStyles: {
        fillColor: [30, 33, 40],
        textColor: [255, 216, 77],
        fontStyle: 'bold',
        fontSize: 6.9,
      },
      alternateRowStyles: {
        fillColor: [244, 241, 234],
      },
      pageBreak: 'avoid',
    });

    const lastAuto = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable;
    y = (lastAuto?.finalY ?? y + 20) + 4;
  }

  // Quick Review 2-column grid
  y = Math.max(y, 148);
  if (y < 210) {
    doc.setFillColor(59, 133, 38);
    doc.rect(margin, y, contentW, 5.8, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('RANGKUMAN KILAT POIN WAJIB HAFAL', margin + 2.5, y + 4.1);
    y += 7.5;

    const colW = (contentW - 4) / 2;
    const pts = subject.quickReviewPoints.slice(0, 6);
    const half = Math.ceil(pts.length / 2);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.9);
    doc.setTextColor(24, 26, 31);

    let leftY = y;
    let rightY = y;
    pts.forEach((pt, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const lines = doc.splitTextToSize(`${num}. ${sanitizePdfText(pt)}`, colW - 2).slice(0, 2);
      if (idx < half) {
        doc.text(lines, margin + 1, leftY + 2);
        leftY += lines.length * 3.1 + 1.2;
      } else {
        doc.text(lines, margin + colW + 4, rightY + 2);
        rightY += lines.length * 3.1 + 1.2;
      }
    });
    y = Math.max(leftY, rightY) + 3;
  }

  // Side-by-side: Core Rules (Left) & SAS Tips (Right)
  const splitY = Math.min(Math.max(y, 202), 214);
  const halfW = (contentW - 4) / 2;

  // Left box: Core Rules
  doc.setFillColor(244, 241, 234);
  doc.rect(margin, splitY, halfW, 44, 'F');
  doc.setDrawColor(58, 53, 44);
  doc.rect(margin, splitY, halfW, 44, 'S');
  doc.setFillColor(30, 33, 40);
  doc.rect(margin, splitY, halfW, 5.5, 'F');
  doc.setTextColor(255, 216, 77);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('RUMUS & ATURAN INTI', margin + 2, splitY + 3.9);

  let ry = splitY + 8.5;
  doc.setTextColor(24, 26, 31);
  doc.setFontSize(6.7);
  for (const rule of subject.coreRules.slice(0, 4)) {
    if (ry > splitY + 41) break;
    const text = `${sanitizePdfText(rule.title)}: ${sanitizePdfText(rule.formula)}`;
    const lines = doc.splitTextToSize(text, halfW - 4).slice(0, 2);
    doc.setFont('helvetica', 'bold');
    doc.text(lines[0], margin + 2, ry);
    if (lines[1]) {
      doc.setFont('helvetica', 'normal');
      doc.text(lines[1], margin + 2, ry + 3);
    }
    ry += lines.length * 3.1 + 1.5;
  }

  // Right box: SAS Tips
  const rightX = margin + halfW + 4;
  doc.setFillColor(234, 228, 214);
  doc.rect(rightX, splitY, halfW, 44, 'F');
  doc.setDrawColor(58, 53, 44);
  doc.rect(rightX, splitY, halfW, 44, 'S');
  doc.setFillColor(r, g, b);
  doc.rect(rightX, splitY, halfW, 5.5, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('POLA PIKIR & TRIK SOAL SAS', rightX + 2, splitY + 3.9);

  let ty = splitY + 8.5;
  doc.setTextColor(24, 26, 31);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.7);
  for (const tip of subject.sasTips.slice(0, 4)) {
    if (ty > splitY + 41) break;
    const lines = doc.splitTextToSize(`* ${sanitizePdfText(tip)}`, halfW - 4).slice(0, 2);
    doc.text(lines, rightX + 2, ty);
    ty += lines.length * 3.1 + 1.5;
  }

  // Official Sources Box at bottom with clickable links
  const srcY = 262;
  doc.setFillColor(250, 248, 242);
  doc.rect(margin, srcY, contentW, 25, 'F');
  doc.setDrawColor(31, 72, 150);
  doc.rect(margin, srcY, contentW, 25, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(31, 72, 150);
  doc.text('SUMBER RESMI KEMENDIKBUDRISTEK / KEMENAG / RUJUKAN AKADEMIK', margin + 2.5, srcY + 4.2);

  let sy = srcY + 8.5;
  doc.setFontSize(6.7);
  for (const src of subject.officialSources.slice(0, 2)) {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(24, 26, 31);
    doc.text(sanitizePdfText(`${src.title} (${src.publisher})`), margin + 2.5, sy);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(24, 82, 180);
    const urlClean = sanitizePdfText(src.url);
    doc.textWithLink(urlClean, margin + 2.5, sy + 3.2, { url: src.url });
    sy += 7.5;
  }

  // Footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.setTextColor(90, 90, 90);
  doc.text(
    sanitizePdfText(`SAS Pintar - MauPintar Bimbingan Belajar | ${subject.name} | Halaman 2/2`),
    margin,
    pageH - 4
  );
}

export function buildAllSubjectsStudyPdf(subjects: Subject[]): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  subjects.forEach((subject, idx) => {
    if (idx > 0) {
      doc.addPage('a4', 'portrait');
    }
    const pageBefore = doc.getNumberOfPages();
    renderSubjectPageOne(doc, subject, idx, subjects.length);

    // Guarantee Page 1 never spilled over; if somehow auto-paged, keep strict 2-page budget
    const afterPageOne = doc.getNumberOfPages();
    if (afterPageOne === pageBefore) {
      doc.addPage('a4', 'portrait');
    }
    renderSubjectPageTwo(doc, subject);

    // Safety guard: ensure at most 2 pages per subject
    while (doc.getNumberOfPages() > (idx + 1) * 2) {
      doc.deletePage(doc.getNumberOfPages());
    }
  });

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

export function downloadSubjectHtmlPrintout(subject: Subject): void {
  const chaptersHtml = subject.chapters
    .map(
      (ch) => `
      <section style="border:2px solid #181a1f; margin-bottom:16px; padding:14px; background:#fff;">
        <h2 style="margin:0 0 6px; background:#1e2128; color:#ffd84d; padding:6px 10px; font-size:15px;">
          Bab ${ch.number}: ${escapeHtml(ch.title)}
        </h2>
        <p style="margin:6px 0 10px; font-style:italic; color:#333;">${escapeHtml(ch.summary)}</p>
        ${
          ch.readingPassage
            ? `<div style="background:#fffdf6; border:1px solid #3a352c; padding:8px; margin-bottom:10px; font-size:12px;">
                <strong>${escapeHtml(ch.readingPassage.title)}</strong> <em>(${escapeHtml(ch.readingPassage.source)})</em>
                <p style="margin:4px 0 0;">${escapeHtml(ch.readingPassage.excerpt)}</p>
              </div>`
            : ''
        }
        <ol style="margin:0 0 10px 18px; padding:0;">
          ${ch.numberedPoints
            .map(
              (p) =>
                `<li style="margin-bottom:5px;"><strong>${escapeHtml(p.heading)}:</strong> ${escapeHtml(p.detail)}</li>`
            )
            .join('')}
        </ol>
        ${
          ch.companionNotes && ch.companionNotes.length > 0
            ? `<div style="background:#eef6ea; border:1px solid #2f6c1e; padding:8px; margin-bottom:10px; font-size:12px;">
                <strong>Catatan Modul Pendamping &amp; Konteks Sidoarjo:</strong>
                <ul style="margin:4px 0 0 16px; padding:0;">
                  ${ch.companionNotes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}
                </ul>
              </div>`
            : ''
        }
        ${ch.visualTables
          .map(
            (t) => `
          <div style="margin:10px 0;">
            <strong style="font-size:13px;">${escapeHtml(t.title)}</strong>
            <table style="width:100%; border-collapse:collapse; margin-top:4px; font-size:12px;">
              <thead>
                <tr>
                  ${t.headers
                    .map(
                      (h) =>
                        `<th style="border:1px solid #181a1f; background:#1e2128; color:#ffd84d; padding:5px; text-align:left;">${escapeHtml(h)}</th>`
                    )
                    .join('')}
                </tr>
              </thead>
              <tbody>
                ${t.rows
                  .map(
                    (row) =>
                      `<tr>${row
                        .map(
                          (c) =>
                            `<td style="border:1px solid #888; padding:5px;">${escapeHtml(c)}</td>`
                        )
                        .join('')}</tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`
          )
          .join('')}
        <div style="background:#eae4d6; border:2px solid #3b8526; padding:8px; margin-top:8px; font-size:13px;">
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
    body { font-family: Arial, sans-serif; margin: 20px; color: #181a1f; line-height: 1.45; }
    @media print { body { margin: 10mm; } }
  </style>
</head>
<body>
  <header style="background:${escapeHtml(subject.accentHex)}; color:#fff; padding:14px; border:3px solid #181a1f; margin-bottom:16px;">
    <div style="font-size:11px; font-weight:bold; color:#ffd84d;">SAS PINTAR - MAUPINTAR BIMBINGAN BELAJAR | KELAS 11 SMA IPS</div>
    <h1 style="margin:4px 0; font-size:22px;">${escapeHtml(subject.name)}</h1>
    <div style="font-size:12px;">Rujukan: ${escapeHtml(subject.bookRef)}</div>
  </header>
  ${chaptersHtml}
  <section style="border:2px solid #181a1f; padding:12px; background:#f4f1ea;">
    <h3 style="margin:0 0 8px;">Rangkuman Kilat &amp; Trik SAS</h3>
    <ul>${subject.quickReviewPoints.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ul>
    <h4>Sumber Resmi</h4>
    <ul>${subject.officialSources
      .map(
        (s) =>
          `<li><strong>${escapeHtml(s.title)}</strong> (${escapeHtml(s.publisher)}) - <a href="${escapeHtml(s.url)}">${escapeHtml(s.url)}</a></li>`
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
