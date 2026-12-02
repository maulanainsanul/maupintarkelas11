import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Download,
  FileDown,
  History,
  Play,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import type { ExamSubmission, Subject } from '../types';
import { mcSound } from '../utils/sound';

interface HomePageProps {
  subjects: Subject[];
  studentName: string;
  onChangeStudentName: (name: string) => void;
  history: ExamSubmission[];
  onOpenStudy: (subjectId: string) => void;
  onRequestExam: (subjectId: string) => void;
  onDownloadAllPdf: () => void;
  onOpenResult: (submission: ExamSubmission) => void;
  onDownloadHistoryPng: (submission: ExamSubmission) => void;
}

type CategoryFilter =
  | 'Semua'
  | 'Wajib'
  | 'Peminatan IPS'
  | 'Pilihan / Vokasi'
  | 'Muatan Lokal Jatim';

export function HomePage({
  subjects,
  studentName,
  onChangeStudentName,
  history,
  onOpenStudy,
  onRequestExam,
  onDownloadAllPdf,
  onOpenResult,
  onDownloadHistoryPng,
}: HomePageProps) {
  const [filter, setFilter] = useState<CategoryFilter>('Semua');
  const [nameWarning, setNameWarning] = useState(false);

  const totalQuestions = useMemo(
    () => subjects.reduce((sum, s) => sum + s.questions.length, 0),
    [subjects]
  );

  const stats = useMemo(() => {
    const bestBySubject = new Map<string, number>();
    const attemptsBySubject = new Map<string, number>();
    for (const item of history) {
      attemptsBySubject.set(
        item.subjectId,
        (attemptsBySubject.get(item.subjectId) || 0) + 1
      );
      const prev = bestBySubject.get(item.subjectId) ?? -1;
      if (item.score > prev) {
        bestBySubject.set(item.subjectId, item.score);
      }
    }
    const triedCount = bestBySubject.size;
    const bestScores = Array.from(bestBySubject.values());
    const avgBest =
      bestScores.length > 0
        ? Math.round(bestScores.reduce((a, b) => a + b, 0) / bestScores.length)
        : 0;
    return { bestBySubject, attemptsBySubject, triedCount, avgBest };
  }, [history]);

  const filteredSubjects = useMemo(() => {
    if (filter === 'Semua') return subjects;
    return subjects.filter((s) => s.category === filter);
  }, [subjects, filter]);

  const handleStartExamClick = (subjectId: string) => {
    if (studentName.trim().length < 2) {
      setNameWarning(true);
      mcSound.violation();
      document.getElementById('student-name-input')?.focus();
      return;
    }
    setNameWarning(false);
    mcSound.click();
    onRequestExam(subjectId);
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Hero & Student Identity Panel */}
      <section className="mc-panel p-5 sm:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-[#ffffff] border-3 border-[#181a1f] p-1 shrink-0 mc-logo-float shadow-[4px_4px_0_rgba(24,26,31,0.3)]">
                <img
                  src="/assets/aistudio/logo_maupintar_282e2273.png"
                  alt="Logo MauPintar Bimbingan Belajar"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-mono text-xs font-bold text-[#3b8526] uppercase tracking-wider">
                  KURIKULUM MERDEKA FASE F · ARAHAN KEMENDIKDASMEN &amp; SIDOARJO 2026–2027
                </div>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#181a1f] leading-tight">
                  SAS Pintar — Kelas 11 SMA Jurusan IPS
                </h1>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#3a352c] leading-relaxed">
              Belajar mandiri terstruktur dari buku paket terbaru Edisi Revisi Kemendikdasmen (SIBI), Kemenag RI, dan Dinas Pendidikan Jawa Timur / Kabupaten Sidoarjo TA 2026–2027 (Permendikdasmen No. 13/2025 &amp; Pembelajaran Mendalam), lengkap dengan tabel hafalan ringkas, modul pendamping siswa, audio pembaca soal, pengawas ujian super ketat, serta kartu bukti PNG SHA-256 anti-edit.
            </p>

            {/* Student Name Input Box */}
            <div className="mc-panel-subtle p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="student-name-input"
                  className="font-display font-bold text-sm text-[#181a1f] flex items-center gap-2"
                >
                  <UserCheck className="w-4 h-4 text-[#3b8526]" />
                  <span>Nama Lengkap Peserta Didik</span>
                </label>
                <span className="font-mono text-xs font-bold text-[#3b8526]">
                  Jenjang Terkunci: Kelas 11 IPS
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  id="student-name-input"
                  type="text"
                  value={studentName}
                  onChange={(e) => {
                    onChangeStudentName(e.target.value);
                    if (e.target.value.trim().length >= 2) setNameWarning(false);
                  }}
                  placeholder="Ketik nama lengkapmu (contoh: Raka Pratama Putra)..."
                  className={`mc-input flex-1 text-sm sm:text-base ${
                    nameWarning ? 'border-[#b4322a] bg-[#fff5f5]' : ''
                  }`}
                />
                <button
                  type="button"
                  onClick={() => {
                    mcSound.click();
                    onDownloadAllPdf();
                  }}
                  className="mc-btn mc-btn-gold px-4 py-2.5 text-xs sm:text-sm shrink-0"
                >
                  <FileDown className="w-4 h-4 shrink-0" />
                  <span>Print Out PDF ({subjects.length} Mapel)</span>
                </button>
              </div>
              {nameWarning && (
                <p className="text-xs font-bold text-[#a31f24]">
                  Isi nama lengkap minimal 2 huruf terlebih dahulu sebelum memulai simulasi ujian SAS.
                </p>
              )}
            </div>
          </div>

          {/* 4 Dark Inventory Slot Stats */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="mc-slot p-4">
              <div className="font-mono text-[11px] text-[#9ea7b8] uppercase">MATA PELAJARAN</div>
              <div className="font-mono font-bold text-3xl text-[#ffd84d] mt-1 tabular-nums">
                {subjects.length}
              </div>
              <div className="text-xs text-[#d5dbe6] mt-1">Lengkap Kelas 11 IPS</div>
            </div>
            <div className="mc-slot p-4">
              <div className="font-mono text-[11px] text-[#9ea7b8] uppercase">BANK SOAL SAS</div>
              <div className="font-mono font-bold text-3xl text-[#5ee048] mt-1 tabular-nums">
                {totalQuestions}
              </div>
              <div className="text-xs text-[#d5dbe6] mt-1">30 Soal + Pembahasan/Mapel</div>
            </div>
            <div className="mc-slot p-4">
              <div className="font-mono text-[11px] text-[#9ea7b8] uppercase">MAPEL DICOBA</div>
              <div className="font-mono font-bold text-3xl text-[#60a5fa] mt-1 tabular-nums">
                {stats.triedCount}/{subjects.length}
              </div>
              <div className="text-xs text-[#d5dbe6] mt-1">Terekam di perangkat ini</div>
            </div>
            <div className="mc-slot p-4">
              <div className="font-mono text-[11px] text-[#9ea7b8] uppercase">RATA-RATA TERBAIK</div>
              <div className="font-mono font-bold text-3xl text-[#ffd84d] mt-1 tabular-nums">
                {stats.avgBest > 0 ? stats.avgBest : '—'}
              </div>
              <div className="text-xs text-[#d5dbe6] mt-1">Target siap ujian ≥ 80</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="mc-panel p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-extrabold text-lg text-[#181a1f]">
            Daftar {subjects.length} Mata Pelajaran Kelas 11 SMA IPS (Sidoarjo &amp; Nasional)
          </h2>
          <p className="text-xs text-[#524d42]">
            Pelajari Modul Materi Inti, bacaan buku paket, &amp; catatan pendamping lalu uji kemampuanmu lewat Simulasi SAS.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              'Semua',
              'Wajib',
              'Peminatan IPS',
              'Pilihan / Vokasi',
              'Muatan Lokal Jatim',
            ] as CategoryFilter[]
          ).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  mcSound.click();
                  setFilter(cat);
                }}
                className={`mc-btn px-3 py-1.5 text-xs ${
                  filter === cat ? 'mc-btn-emerald' : 'mc-btn-stone'
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>
      </section>

      {/* 3-Column Subject Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSubjects.map((subject) => {
          const attempts = stats.attemptsBySubject.get(subject.id) || 0;
          const best = stats.bestBySubject.get(subject.id);

          return (
            <article
              key={subject.id}
              className="mc-panel mc-card-lift flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Textured MCPE Block Header */}
                <div
                  className={`${subject.texture} p-4 border-b-3 border-[#181a1f] text-white relative`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-xs font-bold bg-[#181a1f] text-[#ffd84d] px-2 py-0.5 border border-[#ffffff]/30">
                      {subject.code}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#ffffff] bg-[#181a1f]/75 px-2 py-0.5">
                      {subject.audioLang === 'en-US' ? 'AUDIO EN-US' : 'AUDIO ID-ID'}
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-lg leading-snug mt-3 drop-shadow-[1px_1px_0_#000]">
                    {subject.name}
                  </h3>
                </div>

                {/* Unboxed clean metadata + description */}
                <div className="p-4 space-y-2.5">
                  <div className="font-mono text-[11px] font-bold text-[#3b8526]">
                    {subject.category} · {subject.chapters.length} Bab · {subject.questions.length} Soal
                  </div>
                  <p className="text-xs sm:text-sm text-[#3a352c] leading-relaxed">
                    {subject.description}
                  </p>
                  <div className="text-[11px] text-[#524d42] pt-1 border-t border-[#d4cbb8]">
                    Rujukan: {subject.bookRef}
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-4 pt-0 space-y-2.5">
                {attempts > 0 && best !== undefined && (
                  <div className="mc-slot px-3 py-1.5 flex items-center justify-between text-xs">
                    <span className="text-[#c4cbd6]">Riwayat: {attempts}x latihan</span>
                    <span className="font-mono font-bold text-[#ffd84d]">
                      Nilai Terbaik: {best}
                    </span>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      mcSound.click();
                      onOpenStudy(subject.id);
                    }}
                    className="mc-btn mc-btn-stone py-2 px-2.5 text-xs"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>Materi Inti</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStartExamClick(subject.id)}
                    className="mc-btn mc-btn-emerald py-2 px-2.5 text-xs"
                  >
                    <Play className="w-3.5 h-3.5 shrink-0" />
                    <span>Mulai Ujian</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Local Exam History */}
      <section className="mc-panel p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#c8beaa] pb-3">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-[#3b8526]" />
            <h2 className="font-display font-extrabold text-lg text-[#181a1f]">
              Riwayat Ujian Tersimpan di Perangkat Ini
            </h2>
          </div>
          <span className="font-mono text-xs text-[#524d42]">
            {history.length} sesi tersimpan lokal
          </span>
        </div>

        {history.length === 0 ? (
          <div className="mc-panel-subtle p-5 text-center space-y-1.5">
            <Sparkles className="w-6 h-6 text-[#c28e15] mx-auto" />
            <p className="font-display font-bold text-sm text-[#181a1f]">
              Belum ada simulasi SAS yang dikerjakan
            </p>
            <p className="text-xs text-[#524d42]">
              Masukkan namamu di atas lalu pilih salah satu dari {subjects.length} mata pelajaran untuk mulai belajar atau simulasi ujian.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {history.slice(0, 8).map((item) => (
              <div
                key={item.sessionId}
                className="mc-panel-subtle p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="font-display font-bold text-sm text-[#181a1f]">
                    {item.subjectName}
                  </div>
                  <div className="font-mono text-xs text-[#524d42]">
                    {item.studentName} · Percobaan #{item.attemptNumber} ·{' '}
                    {item.mode === 'full' ? '30 Soal' : '10 Soal'}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`font-mono font-bold px-2 py-0.5 ${
                        item.score >= 80
                          ? 'bg-[#2f7a24] text-white'
                          : item.score >= 65
                            ? 'bg-[#c28e15] text-[#181a1f]'
                            : 'bg-[#a31f24] text-white'
                      }`}
                    >
                      Nilai: {item.score}
                    </span>
                    <span className="font-mono text-[11px] text-[#3a352c]">
                      Segel: {item.sealCode} · Pelanggaran: {item.violationCount}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      mcSound.click();
                      onOpenResult(item);
                    }}
                    className="mc-btn mc-btn-dark px-3 py-1.5 text-xs"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>Pembahasan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      mcSound.click();
                      onDownloadHistoryPng(item);
                    }}
                    className="mc-btn mc-btn-gold px-2.5 py-1.5 text-xs"
                    title="Unduh ulang kartu bukti PNG"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PNG</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
