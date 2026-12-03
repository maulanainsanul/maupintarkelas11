interface StructuredTextProps {
  text: string;
  compact?: boolean;
  className?: string;
}

const HEADER_ONLY_RE = /^[A-Za-z0-9À-ÿ/().,&+ -]{2,55}:$/;
const INLINE_LABEL_RE =
  /^(Pengertian|Definisi|Ciri-ciri|Ciri|Karakteristik|Perbedaan|Jenis|Macam|Macam-macam|Rumus|Contoh|Syarat|Unsur|Struktur|Faktor|Langkah|Tahapan|Fungsi|Prinsip|Tujuan|Kunci|Kunci Ulangan|Kunci SAS|Dampak|Upaya|Indikator|Hukum|Rukun|Cara|Kelebihan|Kekurangan|Peran|Bentuk|Penyebab|Solusi|Strategi|Aspek|Komponen|Elemen|Aturan|Nilai|Kaidah|Kewajiban|Hak|Tipe|Klasifikasi|Sumber|Manfaat|Cakupan|Dimensi|Wujud|Metode|Teknik|Penerapan|Konteks|Catatan|Formula|Pattern|Meaning|Structure|Example|Usage|Difference|Characteristics|Notes):\s+(.+)$/i;
const NUMBERED_OR_BULLET_RE = /^(\d+[.)]|[a-zA-Z][.)]|[-*▸•])\s+(.+)$/;

export function StructuredText({
  text,
  compact = false,
  className = '',
}: StructuredTextProps) {
  const rawLines = text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (rawLines.length <= 1 && !HEADER_ONLY_RE.test(rawLines[0] || '')) {
    const single = rawLines[0] || '';
    const inlineMatch = single.match(INLINE_LABEL_RE);
    if (inlineMatch) {
      return (
        <div className={`leading-snug ${className}`}>
          <span className="font-bold text-[#181a1f]">{inlineMatch[1]}:</span>{' '}
          <span>{inlineMatch[2]}</span>
        </div>
      );
    }
    return <span className={className}>{text}</span>;
  }

  return (
    <div className={`${compact ? 'space-y-0.5' : 'space-y-1'} leading-snug ${className}`}>
      {rawLines.map((line, idx) => {
        if (HEADER_ONLY_RE.test(line)) {
          return (
            <div
              key={idx}
              className={`font-bold text-[#181a1f] ${idx > 0 ? 'pt-1' : ''}`}
            >
              {line}
            </div>
          );
        }

        const inlineMatch = line.match(INLINE_LABEL_RE);
        if (inlineMatch) {
          return (
            <div key={idx} className={idx > 0 ? 'pt-0.5' : ''}>
              <span className="font-bold text-[#181a1f]">{inlineMatch[1]}:</span>{' '}
              <span>{inlineMatch[2]}</span>
            </div>
          );
        }

        const itemMatch = line.match(NUMBERED_OR_BULLET_RE);
        if (itemMatch) {
          const marker = itemMatch[1] === '-' || itemMatch[1] === '*' ? '•' : itemMatch[1];
          return (
            <div key={idx} className="flex items-start gap-1.5 pl-1">
              <span className="font-mono font-bold text-[#2f6c1e] shrink-0">
                {marker}
              </span>
              <span>{itemMatch[2]}</span>
            </div>
          );
        }

        return <div key={idx}>{line}</div>;
      })}
    </div>
  );
}
