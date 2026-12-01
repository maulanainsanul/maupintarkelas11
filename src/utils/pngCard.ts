import type { ExamSubmission, Subject } from '../types';
import { compute9x9Matrix } from './securitySeal';

const LOGO_URL = '/assets/aistudio/logo_maupintar_282e2273.png';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 3
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
      if (lines.length >= maxLines) break;
    } else {
      current = test;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function drawBevelBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  bg: string,
  border: string,
  light: string,
  dark: string
): void {
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);

  ctx.fillStyle = light;
  ctx.fillRect(x, y, w, 5);
  ctx.fillRect(x, y, 5, h);

  ctx.fillStyle = dark;
  ctx.fillRect(x, y + h - 5, w, 5);
  ctx.fillRect(x + w - 5, y, 5, h);

  ctx.strokeStyle = border;
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, w, h);
}

function drawCurvedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  topHalf: boolean
): void {
  ctx.save();
  const chars = text.split('');
  const totalSpan = endAngle - startAngle;
  const step = chars.length > 1 ? totalSpan / (chars.length - 1) : 0;

  chars.forEach((ch, idx) => {
    const angle = startAngle + idx * step;
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
    ctx.rotate(angle + (topHalf ? Math.PI / 2 : -Math.PI / 2));
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  });
  ctx.restore();
}

function drawGuillocheWaves(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.lineWidth = 1.1;
  for (let row = y; row <= y + h; row += 22) {
    ctx.strokeStyle = row % 44 === 0 ? 'rgba(29, 60, 120, 0.09)' : 'rgba(163, 31, 36, 0.08)';
    ctx.beginPath();
    for (let px = x; px <= x + w; px += 8) {
      const py = row + Math.sin((px + row) * 0.035) * 6;
      if (px === x) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawOfficialStamp(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  logoImg: HTMLImageElement | null,
  sealCode: string,
  submittedAt: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.14);
  ctx.globalAlpha = 0.88;

  // 48-tooth serrated outer gear border
  const teeth = 48;
  const outerR = 138;
  const innerR = 127;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const angle = (i * Math.PI) / teeth;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(255, 250, 236, 0.78)';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#a31f24';
  ctx.stroke();

  // Concentric multi-color anti-AI security rings
  ctx.beginPath();
  ctx.arc(0, 0, 118, 0, Math.PI * 2);
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#1d3c78';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, 110, 0, Math.PI * 2);
  ctx.setLineDash([6, 4]);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#c58c12';
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.beginPath();
  ctx.arc(0, 0, 74, 0, Math.PI * 2);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#a31f24';
  ctx.stroke();

  // Curved stamp texts
  ctx.fillStyle = '#a31f24';
  ctx.font = 'bold 14.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  drawCurvedText(ctx, '★ STEMPEL RESMI MAUPINTAR ★', 0, 0, 93, -Math.PI * 0.88, -Math.PI * 0.12, true);

  ctx.fillStyle = '#1d3c78';
  ctx.font = 'bold 12.5px "IBM Plex Mono", monospace';
  drawCurvedText(ctx, 'ANTI-EDIT • KELAS 11 IPS', 0, 0, 95, Math.PI * 0.86, Math.PI * 0.14, false);

  // Center logo inside stamp
  if (logoImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, -10, 38, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(logoImg, -38, -48, 76, 76);
    ctx.restore();
  }

  // Seal code + timestamp inside stamp
  const timeShort = new Date(submittedAt).toLocaleString('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
  ctx.fillStyle = '#1d3c78';
  ctx.font = 'bold 12px "IBM Plex Mono", monospace';
  ctx.fillText(sealCode, 0, 38);
  ctx.fillStyle = '#a31f24';
  ctx.font = 'bold 11px "IBM Plex Mono", monospace';
  ctx.fillText(timeShort, 0, 54);

  ctx.restore();
}

export async function generateResultPngCard(
  submission: ExamSubmission,
  subject?: Subject
): Promise<string> {
  const width = 1400;
  const height = 1140;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const logoImg = await loadImage(LOGO_URL);
  const accent = subject?.accentHex || '#3b8526';

  // Dark frame background
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(0, 0, width, height);

  // Grass + dirt top voxel border
  for (let x = 0; x < width; x += 28) {
    ctx.fillStyle = (x / 28) % 2 === 0 ? '#4fa834' : '#3b8526';
    ctx.fillRect(x, 0, 28, 16);
    ctx.fillStyle = (x / 28) % 2 === 0 ? '#7c5131' : '#59381f';
    ctx.fillRect(x, 16, 28, 12);
  }

  // Outer Parchment Card
  drawBevelBox(ctx, 28, 42, width - 56, height - 70, '#f4f1ea', '#3a352c', '#ffffff', '#b8ae97');

  // Subtle central MauPintar logo security watermark behind content
  if (logoImg) {
    ctx.save();
    ctx.globalAlpha = 0.085;
    ctx.drawImage(logoImg, width / 2 - 220, 300, 440, 440);
    ctx.restore();
  }

  // Guilloche security wave mesh across whole parchment
  drawGuillocheWaves(ctx, 34, 48, width - 68, height - 82);

  // Diagonal Anti-AI Repeating Watermark across parchment (including score & violation area)
  ctx.save();
  ctx.beginPath();
  ctx.rect(34, 48, width - 68, height - 82);
  ctx.clip();
  ctx.rotate(-0.32);
  ctx.fillStyle = 'rgba(24, 26, 31, 0.07)';
  ctx.font = 'bold 19px "IBM Plex Mono", monospace';
  const wmText = `${submission.studentName.toUpperCase()} • NILAI ${submission.score} • PELANGGARAN ${submission.violationCount} • ${submission.sealCode}`;
  for (let wy = -320; wy < height + 520; wy += 88) {
    for (let wx = -540; wx < width + 540; wx += 740) {
      ctx.fillText(wmText, wx, wy);
    }
  }
  ctx.restore();

  // Subject Header Banner
  ctx.fillStyle = accent;
  ctx.fillRect(46, 60, width - 92, 134);
  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 4;
  ctx.strokeRect(46, 60, width - 92, 134);

  // Subtle pixel grid overlay on header
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  for (let gx = 46; gx < width - 46; gx += 32) {
    for (let gy = 60; gy < 194; gy += 32) {
      if (((gx + gy) / 32) % 2 === 0) {
        ctx.fillRect(gx, gy, 32, 32);
      }
    }
  }

  // Brand + Logo in Header
  if (logoImg) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(66, 76, 102, 102);
    ctx.strokeStyle = '#181a1f';
    ctx.lineWidth = 3;
    ctx.strokeRect(66, 76, 102, 102);
    ctx.drawImage(logoImg, 71, 81, 92, 92);
  }

  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 19px "IBM Plex Mono", monospace';
  ctx.fillText('KARTU BUKTI HASIL UJIAN SAS • MAUPINTAR BIMBINGAN BELAJAR', 190, 96);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 37px "Plus Jakarta Sans", sans-serif';
  const subjectTitleLines = wrapLines(ctx, submission.subjectName, 760, 1);
  ctx.fillText(subjectTitleLines[0] || submission.subjectName, 190, 140);

  ctx.fillStyle = '#f2f0e8';
  ctx.font = 'bold 19px "DM Sans", sans-serif';
  ctx.fillText(
    `Kelas 11 IPS • Kurikulum Merdeka Fase F • Mode ${submission.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat'} (Soal & Opsi Teracak)`,
    190,
    174
  );

  // Top-right Attempt Slot
  drawBevelBox(ctx, width - 296, 78, 226, 98, '#1e2128', '#0e1014', '#353b47', '#0d0f13');
  ctx.fillStyle = '#a5adba';
  ctx.font = 'bold 15px "IBM Plex Mono", monospace';
  ctx.fillText('PERCOBAAN KE', width - 274, 108);
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 42px "IBM Plex Mono", monospace';
  ctx.fillText(`#${submission.attemptNumber}`, width - 274, 156);

  // Left Column: Student Identity & Quick Honesty Summary
  drawBevelBox(ctx, 46, 214, 820, 290, 'rgba(234, 228, 214, 0.92)', '#3a352c', '#ffffff', '#c8beaa');

  ctx.fillStyle = '#524d42';
  ctx.font = 'bold 16px "IBM Plex Mono", monospace';
  ctx.fillText('IDENTITAS PESERTA UJIAN & PENGAMAN SESI', 72, 248);

  ctx.fillStyle = '#181a1f';
  ctx.font = 'bold 34px "Plus Jakarta Sans", sans-serif';
  const nameLines = wrapLines(ctx, submission.studentName, 750, 1);
  ctx.fillText(nameLines[0] || submission.studentName, 72, 292);

  ctx.fillStyle = '#3b8526';
  ctx.font = 'bold 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Jenjang: Kelas 11 IPS (Semester Ganjil)', 72, 328);

  const submittedFormatted = new Date(submission.submittedAt).toLocaleString('id-ID', {
    dateStyle: 'full',
    timeStyle: 'medium',
  });
  ctx.fillStyle = '#3a352c';
  ctx.font = '600 17px "DM Sans", sans-serif';
  ctx.fillText(`Waktu Submit: ${submittedFormatted}`, 72, 366);

  const mins = Math.floor(submission.durationSeconds / 60);
  const secs = submission.durationSeconds % 60;
  ctx.fillText(
    `Durasi Pengerjaan: ${mins} menit ${secs} detik   |   ID Sesi: ${submission.sessionId.slice(0, 14)}`,
    72,
    396
  );

  // Honesty Status Banner inside left panel
  const cleanHonesty = submission.violationCount === 0;
  drawBevelBox(
    ctx,
    72,
    420,
    768,
    66,
    cleanHonesty ? '#d9f0d2' : '#fce0dd',
    cleanHonesty ? '#2f6c1e' : '#a31f24',
    '#ffffff',
    cleanHonesty ? '#a7d69a' : '#e6a5a1'
  );
  ctx.fillStyle = cleanHonesty ? '#1d4d12' : '#8a171b';
  ctx.font = 'bold 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    cleanHonesty
      ? 'REKAM KEJUJURAN: BERSIH (0 PELANGGARAN TERDETEKSI)'
      : `PERINGATAN KEJUJURAN: ${submission.violationCount} PELANGGARAN TERDETEKSI`,
    92,
    449
  );
  ctx.font = '600 15px "DM Sans", sans-serif';
  ctx.fillText(
    cleanHonesty
      ? 'Pengawasan ketat aktif sepanjang sesi tanpa indikasi pindah tab, salin teks, atau DevTools.'
      : 'Rincian lengkap setiap pelanggaran tercetak permanen di panel lampiran di bawah ini.',
    92,
    473
  );

  // Right Column: Big Score Box
  drawBevelBox(ctx, 890, 214, width - 936, 290, '#1e2128', '#0e1014', '#353b47', '#0d0f13');
  ctx.fillStyle = '#b9c0cc';
  ctx.font = 'bold 16px "IBM Plex Mono", monospace';
  ctx.fillText('NILAI AKHIR SAS', 922, 248);

  ctx.fillStyle = submission.score >= 80 ? '#5ee048' : submission.score >= 65 ? '#ffd84d' : '#ff6b6b';
  ctx.font = 'bold 116px "IBM Plex Mono", monospace';
  ctx.fillText(String(submission.score), 920, 364);

  // Fine anti-edit micro-lines across the score box
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1;
  for (let ly = 264; ly <= 376; ly += 14) {
    ctx.beginPath();
    ctx.moveTo(906, ly);
    ctx.lineTo(width - 62, ly - 10);
    ctx.stroke();
  }
  ctx.restore();

  ctx.fillStyle = '#f8f6f0';
  ctx.font = 'bold 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `Benar: ${submission.correctCount}/${submission.totalQuestions}   |   Salah: ${submission.wrongCount}`,
    922,
    414
  );

  const readyColor =
    submission.score >= 80 && submission.violationCount === 0
      ? '#3b8526'
      : submission.score >= 65
        ? '#c28e15'
        : '#a31f24';
  ctx.fillStyle = readyColor;
  ctx.fillRect(922, 438, width - 1000, 44);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.strokeRect(922, 438, width - 1000, 44);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(submission.readiness.toUpperCase(), 936, 466);

  // Middle Section: Permanent Cheating / Violation Log Attachment inside the Photo
  drawBevelBox(
    ctx,
    46,
    522,
    width - 92,
    220,
    cleanHonesty ? '#eef7eb' : '#fff0ee',
    cleanHonesty ? '#2f6c1e' : '#a31f24',
    '#ffffff',
    cleanHonesty ? '#b6d9ad' : '#e6b2ae'
  );

  ctx.fillStyle = cleanHonesty ? '#1d4d12' : '#8a171b';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    cleanHonesty
      ? 'LAMPIRAN PENGAWASAN KEJUJURAN: SEMUA PEMERIKSAAN KEAMANAN LOLOS'
      : `LAMPIRAN BUKTI PELANGGARAN UJIAN (TERCATAT OTOMATIS OLEH SISTEM PENGAWAS)`,
    72,
    555
  );

  if (cleanHonesty) {
    ctx.fillStyle = '#244a1b';
    ctx.font = '600 16px "DM Sans", sans-serif';
    const passedChecks = [
      '✓ Pengacakan Kriptografis: Urutan soal dan posisi opsi A/B/C/D diacak penuh per peserta.',
      '✓ Fokus Jendela & Tab: Tidak terdeteksi perpindahan tab, aplikasi lain, atau layar terbelah (split-screen).',
      '✓ Blokir Salin, Klik Kanan & DevTools: Tidak ada percobaan copy/paste, seleksi teks, inspect element, atau screenshot.',
      '✓ Integritas Sesi: Tidak ada muat ulang halaman (refresh) di tengah ujian dan jawaban dinilai server.',
    ];
    passedChecks.forEach((line, i) => {
      ctx.fillText(line, 72, 590 + i * 32);
    });
  } else {
    const maxListed = 5;
    const items = submission.violations.slice(0, maxListed);
    ctx.font = '600 15.5px "IBM Plex Mono", monospace';
    items.forEach((v, idx) => {
      const timeStr = new Date(v.timestamp).toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      const rowText = `${idx + 1}. [${timeStr}] ${v.label.toUpperCase()} — ${v.detail}`;
      const clipped = wrapLines(ctx, rowText, width - 170, 1)[0] || rowText;
      ctx.fillStyle = idx % 2 === 0 ? '#8a171b' : '#5e1013';
      ctx.fillText(clipped, 72, 588 + idx * 27);
    });
    if (submission.violations.length > maxListed) {
      ctx.fillStyle = '#a31f24';
      ctx.font = 'bold 15px "IBM Plex Mono", monospace';
      ctx.fillText(
        `+ ${submission.violations.length - maxListed} pelanggaran tambahan tersimpan di Panel Guru & arsip server.`,
        72,
        724
      );
    }
  }

  // Bottom Section: Cryptographic Seal, Verification Matrix, and Anti-AI Tamper Protection
  drawBevelBox(ctx, 46, 760, width - 92, 326, 'rgba(234, 228, 214, 0.94)', '#3a352c', '#ffffff', '#c8beaa');

  ctx.fillStyle = '#181a1f';
  ctx.font = 'bold 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SEGEL KRIPTOGRAFI ANTI-EDIT AI & VALIDASI SERVER', 72, 798);

  ctx.fillStyle = '#1d3c78';
  ctx.font = 'bold 33px "IBM Plex Mono", monospace';
  ctx.fillText(submission.sealCode, 72, 842);

  if (submission.serverAuthSig) {
    ctx.fillStyle = '#2f6c1e';
    ctx.font = 'bold 16px "IBM Plex Mono", monospace';
    ctx.fillText(`Tanda Tangan Server (HMAC): ${submission.serverAuthSig}`, 455, 840);
  }

  ctx.fillStyle = '#3a352c';
  ctx.font = '600 15.5px "IBM Plex Mono", monospace';
  ctx.fillText(`SHA-256 Digest: ${submission.sealHash.slice(0, 48)}`, 72, 876);
  ctx.fillText(`Fingerprint   : ${submission.sealHash.slice(48)}`, 72, 900);

  ctx.fillStyle = '#524d42';
  ctx.font = '600 15.5px "DM Sans", sans-serif';
  const noteLines = [
    '• Foto kartu ini langsung terunduh otomatis dan dilindungi Logo MauPintar, Stempel Gerigi 48-Gigi, & Matriks 9x9.',
    '• Seluruh catatan pelanggaran terikat ke tanda tangan kriptografi; mengedit angka/teks lewat AI membatalkan segel.',
    '• Guru memverifikasi keaslian foto ini lewat Panel Guru -> Rekap Nilai -> Uji Segel Anti-Edit.',
  ];
  noteLines.forEach((line, idx) => {
    ctx.fillText(line, 72, 944 + idx * 27);
  });

  // Footer strip inside card
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(72, 1032, 860, 36);
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 14.5px "IBM Plex Mono", monospace';
  ctx.fillText('SAS PINTAR - MAUPINTAR BIMBINGAN BELAJAR • DOKUMEN BUKTI RESMI ANTI-PALSU', 88, 1055);

  // 9x9 Verification Pixel Matrix in Bottom-Right
  const matrix = compute9x9Matrix(submission.sealHash);
  const matBoxX = width - 270;
  const matBoxY = 796;
  const cellSize = 20;
  drawBevelBox(ctx, matBoxX - 16, matBoxY - 16, 212, 232, '#ffffff', '#181a1f', '#ffffff', '#b8ae97');
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      ctx.fillStyle = matrix[r][c] ? '#181a1f' : '#f4f1ea';
      ctx.fillRect(matBoxX + c * cellSize, matBoxY + r * cellSize, cellSize - 1, cellSize - 1);
    }
  }
  ctx.fillStyle = '#181a1f';
  ctx.font = 'bold 12px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('MATRIKS VERIFIKASI 9x9', matBoxX + 90, matBoxY + 198);
  ctx.textAlign = 'left';

  // Official Overlapping MauPintar Anti-AI Stamp touching score, violations & seal area
  drawOfficialStamp(ctx, 880, 680, logoImg, submission.sealCode, submission.submittedAt);

  return canvas.toDataURL('image/png');
}

export function triggerPngDownload(dataUrl: string, filename: string): void {
  if (!dataUrl || typeof document === 'undefined') return;
  try {
    const parts = dataUrl.split(',');
    const byteString = atob(parts[1] || '');
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : 'image/png';
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([ab], { type: mime });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 15000);
  } catch {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

export async function sharePngCard(
  dataUrl: string,
  filename: string,
  title: string
): Promise<'shared' | 'downloaded'> {
  if (typeof navigator !== 'undefined' && 'share' in navigator && 'canShare' in navigator) {
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], filename, { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          title,
          text: `Bukti Hasil Ujian SAS Pintar - MauPintar (${title})`,
          files: [file],
        });
        return 'shared';
      }
    } catch {
      // Fallback to direct download if share cancelled or unsupported
    }
  }
  triggerPngDownload(dataUrl, filename);
  return 'downloaded';
}
