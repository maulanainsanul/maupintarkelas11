import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  Home,
  Maximize2,
  RotateCcw,
  Share2,
  ShieldAlert,
  X,
  XCircle,
} from 'lucide-react';
import type { ExamSubmission, Subject } from '../types';
import { QuestionTableGraphic } from './QuestionTableGraphic';
import {
  generateResultPngCard,
  sharePngCard,
  triggerPngDownload,
} from '../utils/pngCard';
import { mcSound } from '../utils/sound';

interface ResultViewProps {
  submission: ExamSubmission;
  subject?: Subject;
  autoDownloadOnMount: boolean;
  onBackHome: () => void;
  onOpenStudy: (subjectId: string) => void;
  onRetryExam: (subjectId: string) => void;
}

export function ResultView({
  submission,
  subject,
  autoDownloadOnMount,
  onBackHome,
  onOpenStudy,
  onRetryExam,
}: ResultViewProps) {
  const [pngDataUrl, setPngDataUrl] = useState<string>('');
  const [autoDownloaded, setAutoDownloaded] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [filterMode, setFilterMode] = useState<'all' | 'wrong'>('all');
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const didAutoTriggerRef = useRef<string>('');

  const safeSlugName = submission.studentName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const filename = `Kartu-SAS-${submission.subjectId}-${safeSlugName || 'siswa'}-${submission.sealCode}.png`;

  useEffect(() => {
    let cancelled = false;
    generateResultPngCard(submission, subject).then((url) => {
      if (cancelled || !url) return;
      setPngDataUrl(url);
      if (autoDownloadOnMount && didAutoTriggerRef.current !== submission.sessionId) {
        didAutoTriggerRef.current = submission.sessionId;
        triggerPngDownload(url, filename);
        setAutoDownloaded(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [submission, subject, autoDownloadOnMount, filename]);

  const filteredAnswers =
    filterMode === 'wrong'
      ? submission.answers.filter((a) => !a.isCorrect)
      : submission.answers;

  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Score & Status Summary Panel */}
      <section className="mc-panel p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#c8beaa] pb-4">
          <div>
            <div className="font-mono text-xs font-bold text-[#3b8526]">
              HASIL SIMULASI SAS · {submission.gradeLabel.toUpperCase()} · PERCOBAAN #{submission.attemptNumber}
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#181a1f]">
              {submission.subjectName} — {submission.studentName}
            </h1>
            <div className="font-mono text-xs text-[#524d42] mt-1">
              Kode Segel SHA-256: <strong className="text-[#1f4896]">{submission.sealCode}</strong>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                mcSound.click();
                onOpenStudy(submission.subjectId);
              }}
              className="mc-btn mc-btn-stone px-3.5 py-2 text-xs sm:text-sm"
            >
              <BookOpen className="w-4 h-4" />
              <span>Baca Materi Inti</span>
            </button>
            <button
              type="button"
              onClick={() => {
                mcSound.click();
                onRetryExam(submission.subjectId);
              }}
              className="mc-btn mc-btn-emerald px-3.5 py-2 text-xs sm:text-sm"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Simulasi</span>
            </button>
            <button
              type="button"
              onClick={() => {
                mcSound.click();
                onBackHome();
              }}
              className="mc-btn mc-btn-dark px-3.5 py-2 text-xs sm:text-sm"
            >
              <Home className="w-4 h-4" />
              <span>Beranda</span>
            </button>
          </div>
        </div>

        {/* 4 Slot Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="mc-slot p-4">
            <div className="font-mono text-[11px] text-[#9ea7b8]">NILAI AKHIR</div>
            <div
              className={`font-mono font-bold text-4xl mt-1 tabular-nums ${
                submission.score >= 80
                  ? 'text-[#5ee048]'
                  : submission.score >= 65
                    ? 'text-[#ffd84d]'
                    : 'text-[#ff6b6b]'
              }`}
            >
              {submission.score}
            </div>
            <div className="text-xs text-[#d5dbe6] mt-1">{submission.readiness}</div>
          </div>

          <div className="mc-slot p-4">
            <div className="font-mono text-[11px] text-[#9ea7b8]">JAWABAN BENAR</div>
            <div className="font-mono font-bold text-3xl text-[#5ee048] mt-1 tabular-nums">
              {submission.correctCount}/{submission.totalQuestions}
            </div>
            <div className="text-xs text-[#d5dbe6] mt-1">Salah: {submission.wrongCount} soal</div>
          </div>

          <div className="mc-slot p-4">
            <div className="font-mono text-[11px] text-[#9ea7b8]">REKAM KEJUJURAN</div>
            <div
              className={`font-mono font-bold text-3xl mt-1 tabular-nums ${
                submission.violationCount === 0 ? 'text-[#5ee048]' : 'text-[#ff6b6b]'
              }`}
            >
              {submission.violationCount}
            </div>
            <div className="text-xs text-[#d5dbe6] mt-1">
              {submission.violationCount === 0
                ? 'Bersih tanpa pelanggaran'
                : 'Pelanggaran pengawas tercatat'}
            </div>
          </div>

          <div className="mc-slot p-4">
            <div className="font-mono text-[11px] text-[#9ea7b8]">DURASI PENGERJAAN</div>
            <div className="font-mono font-bold text-3xl text-[#ffd84d] mt-1 tabular-nums">
              {Math.floor(submission.durationSeconds / 60)}m {submission.durationSeconds % 60}s
            </div>
            <div className="text-xs text-[#d5dbe6] mt-1">
              Mode {submission.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat'}
            </div>
          </div>
        </div>

        {/* Auto-Download Confirmation + PNG Card Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-[#eae4d6] border-2 border-[#b8ae97] p-4">
          <div className="lg:col-span-7">
            {pngDataUrl ? (
              <div className="border-3 border-[#181a1f] bg-[#181a1f] overflow-hidden shadow-[6px_6px_0_rgba(24,26,31,0.3)]">
                <img
                  src={pngDataUrl}
                  alt={`Kartu Bukti Ujian ${submission.studentName}`}
                  className="w-full h-auto block cursor-pointer"
                  onClick={() => setZoomOpen(true)}
                />
              </div>
            ) : (
              <div className="mc-slot p-8 text-center font-mono text-xs text-[#ffd84d]">
                Membuat kartu bukti PNG berstempel MauPintar...
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="font-display font-extrabold text-base text-[#181a1f]">
              Kartu Bukti Resmi Berstempel Anti-Edit AI
            </div>
            <p className="text-xs sm:text-sm text-[#3a352c] leading-relaxed">
              {autoDownloaded
                ? 'Kartu bukti PNG telah otomatis diunduh ke folder Download perangkatmu. Simpan baik-baik untuk dikirim ke guru.'
                : 'Klik tombol di bawah untuk mengunduh, memperbesar, atau membagikan kartu bukti PNG bersegel SHA-256 ini.'}
            </p>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                disabled={!pngDataUrl}
                onClick={() => {
                  mcSound.click();
                  triggerPngDownload(pngDataUrl, filename);
                }}
                className="mc-btn mc-btn-emerald py-2.5 px-4 text-xs sm:text-sm w-full"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Kartu (.PNG)</span>
              </button>

              <button
                type="button"
                disabled={!pngDataUrl}
                onClick={() => {
                  mcSound.click();
                  setZoomOpen(true);
                }}
                className="mc-btn mc-btn-stone py-2.5 px-4 text-xs sm:text-sm w-full"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Perbesar Kartu</span>
              </button>

              <button
                type="button"
                disabled={!pngDataUrl}
                onClick={async () => {
                  mcSound.click();
                  const status = await sharePngCard(
                    pngDataUrl,
                    filename,
                    `${submission.subjectName} - ${submission.studentName}`
                  );
                  setShareFeedback(
                    status === 'shared'
                      ? 'Kartu berhasil dibuka di menu berbagi HP/perangkat.'
                      : 'Menu berbagi tidak tersedia di browser ini; file PNG langsung diunduh.'
                  );
                }}
                className="mc-btn mc-btn-gold py-2.5 px-4 text-xs sm:text-sm w-full"
              >
                <Share2 className="w-4 h-4" />
                <span>Kirim / Simpan ke HP</span>
              </button>
            </div>

            {shareFeedback && (
              <div className="text-xs font-semibold text-[#1f4896] bg-[#fffdf8] border border-[#1f4896] p-2">
                {shareFeedback}
              </div>
            )}

            {submission.violations.length > 0 && (
              <div className="bg-[#fce0dd] border-2 border-[#a31f24] p-3 space-y-1">
                <div className="font-mono text-xs font-bold text-[#8a171b] flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>LOG PELANGGARAN ({submission.violations.length})</span>
                </div>
                <ul className="text-[11px] text-[#6d1215] space-y-0.5 max-h-24 overflow-y-auto">
                  {submission.violations.map((v) => (
                    <li key={v.id}>
                      • {v.label} ({new Date(v.timestamp).toLocaleTimeString('id-ID')})
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Question-by-Question Review */}
      <section className="mc-panel p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#c8beaa] pb-3">
          <div>
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#181a1f]">
              Pembahasan Lengkap Setiap Soal
            </h2>
            <p className="text-xs text-[#524d42]">
              Pelajari alasan jawaban benar agar tidak mengulangi kesalahan pada ujian besok.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                mcSound.click();
                setFilterMode('all');
              }}
              className={`mc-btn px-3 py-1.5 text-xs ${
                filterMode === 'all' ? 'mc-btn-emerald' : 'mc-btn-stone'
              }`}
            >
              Semua Soal ({submission.answers.length})
            </button>
            <button
              type="button"
              onClick={() => {
                mcSound.click();
                setFilterMode('wrong');
              }}
              className={`mc-btn px-3 py-1.5 text-xs ${
                filterMode === 'wrong' ? 'mc-btn-crimson' : 'mc-btn-stone'
              }`}
            >
              Yang Salah Saja ({submission.wrongCount})
            </button>
          </div>
        </div>

        {filteredAnswers.length === 0 ? (
          <div className="mc-panel-subtle p-6 text-center space-y-1">
            <CheckCircle2 className="w-8 h-8 text-[#3b8526] mx-auto" />
            <div className="font-display font-bold text-base text-[#181a1f]">
              Sempurna! Tidak ada soal yang salah pada sesi ini.
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAnswers.map((ans, idx) => (
              <article
                key={`${ans.questionId}-${idx}`}
                className="bg-[#fffdf8] border-2 border-[#3a352c] p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold bg-[#181a1f] text-[#ffd84d] px-2 py-0.5">
                      {ans.questionId.toUpperCase()}
                    </span>
                    <span className="font-mono text-xs text-[#524d42]">
                      {ans.chapterTitle}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-xs font-bold px-2.5 py-0.5 inline-flex items-center gap-1 ${
                      ans.isCorrect
                        ? 'bg-[#d9f0d2] text-[#1d4d12] border border-[#2f6c1e]'
                        : 'bg-[#fce0dd] text-[#8a171b] border border-[#a31f24]'
                    }`}
                  >
                    {ans.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>BENAR</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        <span>SALAH</span>
                      </>
                    )}
                  </span>
                </div>

                {ans.questionTable && <QuestionTableGraphic table={ans.questionTable} compact />}

                <p className="font-display font-bold text-sm sm:text-base text-[#181a1f]">
                  {ans.prompt}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm">
                  {ans.options.map((opt, oIdx) => {
                    const isCorrectOpt = oIdx === ans.correctIndex;
                    const isUserPick = oIdx === ans.selectedIndex;

                    let boxStyle = 'bg-[#f4f1ea] border-[#c8beaa] text-[#3a352c]';
                    if (isCorrectOpt) {
                      boxStyle = 'bg-[#d9f0d2] border-[#2f6c1e] text-[#1d4d12] font-bold';
                    } else if (isUserPick && !isCorrectOpt) {
                      boxStyle = 'bg-[#fce0dd] border-[#a31f24] text-[#8a171b] font-bold';
                    }

                    return (
                      <div key={oIdx} className={`p-2.5 border-2 flex items-start gap-2 ${boxStyle}`}>
                        <span className="font-mono font-bold shrink-0">
                          {optionLabels[oIdx]}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {isCorrectOpt && (
                          <span className="font-mono text-[10px] shrink-0">[KUNCI]</span>
                        )}
                        {isUserPick && !isCorrectOpt && (
                          <span className="font-mono text-[10px] shrink-0">[JAWABANMU]</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="bg-[#eae4d6] border-2 border-[#7f7460] p-3 text-xs sm:text-sm text-[#181a1f] leading-relaxed">
                  <strong className="text-[#1f4896]">Pembahasan: </strong>
                  {ans.explanation}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Zoom Modal */}
      {zoomOpen && pngDataUrl && (
        <div
          className="fixed inset-0 z-50 bg-[#0d0f14]/90 flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="max-w-5xl w-full space-y-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="mc-btn mc-btn-gold px-3 py-1.5 text-xs"
              >
                <X className="w-4 h-4" />
                <span>Tutup Pratinjau</span>
              </button>
            </div>
            <img
              src={pngDataUrl}
              alt="Kartu Bukti Besar"
              className="w-full h-auto border-4 border-[#ffd84d]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
