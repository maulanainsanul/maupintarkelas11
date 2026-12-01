import { SUBJECTS } from '../data/subjects';

export function Footer() {
  const totalQuestions = SUBJECTS.reduce((sum, s) => sum + s.questions.length, 0);
  return (
    <footer className="mt-12 bg-[#181a1f] border-t-4 border-[#3b8526] text-[#d5dbe6] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#f4f1ea] border-2 border-[#ffd84d] p-0.5 shrink-0">
            <img
              src="/assets/aistudio/logo_maupintar_282e2273.png"
              alt="MauPintar"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <div className="font-display font-bold text-sm text-[#ffd84d]">
              SAS Pintar - MauPintar Bimbingan Belajar
            </div>
            <div className="text-xs text-[#9ea7b8]">
              Platform Persiapan Sumatif Akhir Semester · Kelas 11 SMA IPS · Kurikulum Merdeka Fase F (Sidoarjo &amp; Nasional)
            </div>
          </div>
        </div>
        <div className="font-mono text-xs text-[#9ea7b8]">
          {SUBJECTS.length} Mata Pelajaran · {totalQuestions} Soal Terverifikasi · Kartu Bukti SHA-256 Anti-Edit
        </div>
      </div>
    </footer>
  );
}
