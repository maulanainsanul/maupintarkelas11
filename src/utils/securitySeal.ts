export interface SealPayload {
  sessionId: string;
  studentName: string;
  subjectId: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  attemptNumber: number;
  violationCount: number;
  submittedAt: string;
}

export function buildCanonicalSealInput(payload: SealPayload): string {
  return [
    payload.sessionId.trim(),
    payload.studentName.trim().toUpperCase(),
    payload.subjectId.trim().toLowerCase(),
    String(payload.score),
    String(payload.correctCount),
    String(payload.totalQuestions),
    String(payload.attemptNumber),
    String(payload.violationCount),
    payload.submittedAt.trim(),
  ].join('|');
}

export function formatSealCode(hexHash: string): string {
  const clean = hexHash.toUpperCase().replace(/[^0-9A-F]/g, '').padEnd(16, '0');
  return `MP11-${clean.slice(0, 4)}-${clean.slice(4, 8)}-${clean.slice(8, 12)}`;
}

export async function computeSha256Hex(input: string): Promise<string> {
  if (typeof globalThis.crypto !== 'undefined' && globalThis.crypto.subtle) {
    const encoded = new TextEncoder().encode(input);
    const buffer = await globalThis.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  const { createHash } = await import('node:crypto');
  return createHash('sha256').update(input).digest('hex');
}

export async function generateSecuritySeal(
  payload: SealPayload
): Promise<{ sealHash: string; sealCode: string }> {
  const canonical = buildCanonicalSealInput(payload);
  const sealHash = await computeSha256Hex(canonical);
  return {
    sealHash,
    sealCode: formatSealCode(sealHash),
  };
}

export async function verifySecuritySeal(
  payload: SealPayload,
  expectedSealCode: string
): Promise<{ valid: boolean; computedCode: string; computedHash: string }> {
  const { sealHash, sealCode } = await generateSecuritySeal(payload);
  return {
    valid: sealCode.toUpperCase() === expectedSealCode.trim().toUpperCase(),
    computedCode: sealCode,
    computedHash: sealHash,
  };
}

/**
 * Menghasilkan matriks piksel verifikasi 9x9 dari digest SHA-256
 * untuk dicetak di pojok kartu bukti PNG sebagai segel visual anti-edit AI.
 */
export function compute9x9Matrix(sealHash: string): boolean[][] {
  const hex = sealHash.toLowerCase().replace(/[^0-9a-f]/g, '').padEnd(64, '0');
  const bits: boolean[] = [];
  for (let i = 0; i < hex.length; i++) {
    const nibble = parseInt(hex[i], 16);
    bits.push((nibble & 8) !== 0, (nibble & 4) !== 0, (nibble & 2) !== 0, (nibble & 1) !== 0);
  }
  const matrix: boolean[][] = [];
  for (let r = 0; r < 9; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < 9; c++) {
      // Corner finder anchor blocks for visual alignment
      const isCornerAnchor =
        (r <= 1 && c <= 1) || (r <= 1 && c >= 7) || (r >= 7 && c <= 1);
      if (isCornerAnchor) {
        row.push(true);
      } else {
        const bitIdx = (r * 9 + c) % bits.length;
        row.push(bits[bitIdx]);
      }
    }
    matrix.push(row);
  }
  return matrix;
}
