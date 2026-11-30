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
  ctx.globalAlpha = 0.84;

  // 48-tooth serrated outer gear border
  const teeth = 48;
  const outerR = 136;
  const innerR = 126;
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
  ctx.fillStyle = 'rgba(255, 250, 236, 0.72)';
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
  ctx.font = 'bold 15px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  drawCurvedText(ctx, '★ STEMPEL RESMI MAUPINTAR ★', 0, 0, 93, -Math.PI * 0.88, -Math.PI * 0.12, true);

  ctx.fillStyle = '#1d3c78';
  ctx.font = 'bold 13px "IBM Plex Mono", monospace';
  drawCurvedText(ctx, 'SAS PINTAR • KELAS 11 IPS', 0, 0, 95, Math.PI * 0.86, Math.PI * 0.14, false);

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
  const height = 980;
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

  // Diagonal Anti-AI Repeating Watermark across parchment
  ctx.save();
  ctx.beginPath();
  ctx.rect(34, 48, width - 68, height - 82);
  ctx.clip();
  ctx.rotate(-0.34);
  ctx.fillStyle = 'rgba(58, 53, 44, 0.055)';
  ctx.font = 'bold 20px "IBM Plex Mono", monospace';
  const wmText = `${submission.studentName.toUpperCase()} • ${submission.sealCode} • MAUPINTAR 11 IPS`;
  for (let wy = -300; wy < height + 500; wy += 95) {
    for (let wx = -500; wx < width + 500; wx += 620) {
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
  ctx.font = 'bold 20px "IBM Plex Mono", monospace';
  ctx.fillText('KARTU BUKTI HASIL UJIAN SAS • MAUPINTAR BIMBINGAN BELAJAR', 190, 96);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px "Plus Jakarta Sans", sans-serif';
  const subjectTitleLines = wrapLines(ctx, submission.subjectName, 760, 1);
  ctx.fillText(subjectTitleLines[0] || submission.subjectName, 190, 140);

  ctx.fillStyle = '#f2f0e8';
  ctx.font = 'bold 20px "DM Sans", sans-serif';
  ctx.fillText(
    `Kelas 11 IPS • Kurikulum Merdeka Fase F • Mode ${submission.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat'}`,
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

  // Left Column: Student Identity & Honesty Summary
  drawBevelBox(ctx, 46, 218, 820, 320, '#eae4d6', '#3a352c', '#ffffff', '#c8beaa');

  ctx.fillStyle = '#524d42';
  ctx.font = 'bold 16px "IBM Plex Mono", monospace';
  ctx.fillText('IDENTITAS PESERTA UJIAN', 72, 254);

  ctx.fillStyle = '#181a1f';
  ctx.font = 'bold 34px "Plus Jakarta Sans", sans-serif';
  const nameLines = wrapLines(ctx, submission.studentName, 750, 1);
  ctx.fillText(nameLines[0] || submission.studentName, 72, 298);

  ctx.fillStyle = '#3b8526';
  ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Jenjang: Kelas 11 IPS (Semester Ganjil)', 72, 336);

  const submittedFormatted = new Date(submission.submittedAt).toLocaleString('id-ID', {
    dateStyle: 'full',
    timeStyle: 'medium',
  });
  ctx.fillStyle = '#3a352c';
  ctx.font = '600 18px "DM Sans", sans-serif';
  ctx.fillText(`Waktu Submit: ${submittedFormatted}`, 72, 376);

  const mins = Math.floor(submission.durationSeconds / 60);
  const secs = submission.durationSeconds % 60;
  ctx.fillText(
    `Durasi Pengerjaan: ${mins} menit ${secs} detik   |   ID Sesi: ${submission.sessionId.slice(0, 12)}`,
    72,
    408
  );

  // Honesty Bar inside left panel
  const cleanHonesty = submission.violationCount === 0;
  drawBevelBox(
    ctx,
    72,
    436,
    768,
    78,
    cleanHonesty ? '#d9f0d2' : '#fce0dd',
    cleanHonesty ? '#2f6c1e' : '#a31f24',
    '#ffffff',
    cleanHonesty ? '#a7d69a' : '#e6a5a1'
  );
  ctx.fillStyle = cleanHonesty ? '#1d4d12' : '#8a171b';
  ctx.font = 'bold 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    cleanHonesty
      ? 'REKAM KEJUJURAN: BERSIH (0 PELANGGARAN TERDETEKSI)'
      : `REKAM KEJUJURAN: ${submission.violationCount} PELANGGARAN PENGAWAS TERCATAT`,
    94,
    470
  );
  ctx.font = '600 16px "DM Sans", sans-serif';
  ctx.fillText(
    cleanHonesty
      ? 'Siswa menyelesaikan seluruh sesi dalam fokus penuh tanpa berpindah tab atau menyalin soal.'
      : `Log pelanggaran tersimpan di server & Panel Guru dengan segel ${submission.sealCode}.`,
    94,
    498
  );

  // Right Column: Big Score Box
  drawBevelBox(ctx, 890, 218, width - 936, 320, '#1e2128', '#0e1014', '#353b47', '#0d0f13');
  ctx.fillStyle = '#b9c0cc';
  ctx.font = 'bold 17px "IBM Plex Mono", monospace';
  ctx.fillText('NILAI AKHIR SAS', 922, 256);

  ctx.fillStyle = submission.score >= 80 ? '#5ee048' : submission.score >= 65 ? '#ffd84d' : '#ff6b6b';
  ctx.font = 'bold 124px "IBM Plex Mono", monospace';
  ctx.fillText(String(submission.score), 920, 384);

  ctx.fillStyle = '#f8f6f0';
  ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `Benar: ${submission.correctCount}/${submission.totalQuestions}   |   Salah: ${submission.wrongCount}`,
    922,
    438
  );

  // Readiness Bar
  const readyColor =
    submission.score >= 80 && submission.violationCount === 0
      ? '#3b8526'
      : submission.score >= 65
        ? '#c28e15'
        : '#a31f24';
  ctx.fillStyle = readyColor;
  ctx.fillRect(922, 462, width - 1000, 48);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.strokeRect(922, 462, width - 1000, 48);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(submission.readiness.toUpperCase(), 938, 493);

  // Bottom Section: Cryptographic Seal, Verification Matrix, and Instructions
  drawBevelBox(ctx, 46, 562, width - 92, 340, '#eae4d6', '#3a352c', '#ffffff', '#c8beaa');

  ctx.fillStyle = '#181a1f';
  ctx.font = 'bold 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SEGEL KRIPTOGRAFI ANTI-EDIT AI (SHA-256)', 72, 602);

  ctx.fillStyle = '#1d3c78';
  ctx.font = 'bold 34px "IBM Plex Mono", monospace';
  ctx.fillText(submission.sealCode, 72, 648);

  ctx.fillStyle = '#3a352c';
  ctx.font = '600 16px "IBM Plex Mono", monospace';
  ctx.fillText(`SHA-256 Digest: ${submission.sealHash.slice(0, 44)}...`, 72, 682);
  ctx.fillText(`Fingerprint   : ${submission.sealHash.slice(44)}`, 72, 706);

  ctx.fillStyle = '#524d42';
  ctx.font = '600 16px "DM Sans", sans-serif';
  const noteLines = [
    '• Kartu ini dihasilkan otomatis setelah pengumpulan ujian dan dilindungi hash SHA-256 + matriks 9x9.',
    '• Guru dapat memverifikasi keaslian kartu ini melalui tab Rekap Nilai di Panel Guru MauPintar.',
    '• Mengubah angka nilai, nama, atau status kejujuran secara manual/AI akan membatalkan kecocokan segel.',
  ];
  noteLines.forEach((line, idx) => {
    ctx.fillText(line, 72, 754 + idx * 28);
  });

  // Footer strip inside card
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(72, 846, 860, 36);
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 15px "IBM Plex Mono", monospace';
  ctx.fillText('SAS PINTAR - MAUPINTAR BIMBINGAN BELAJAR • DOKUMEN BUKTI RESMI SISWA', 90, 870);

  // 9x9 Verification Pixel Matrix in Bottom-Right
  const matrix = compute9x9Matrix(submission.sealHash);
  const matBoxX = width - 270;
  const matBoxY = 602;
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

  // Official Overlapping MauPintar Anti-AI Stamp touching score & seal area
  drawOfficialStamp(ctx, 880, 560, logoImg, submission.sealCode, submission.submittedAt);

  return canvas.toDataURL('image/png');
}

export function triggerPngDownload(dataUrl: string, filename: string): void {
  if (!dataUrl || typeof document === 'undefined') return;
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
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
