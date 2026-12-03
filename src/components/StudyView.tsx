import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileDown,
  Layers,
  Play,
  Printer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Chapter, Subject } from '../types';
import { ChapterIllustration } from './ChapterIllustration';
import { QuestionTableGraphic } from './QuestionTableGraphic';
import { StructuredText } from './StructuredText';
import { downloadSubjectHtmlPrintout } from '../utils/printoutPdf';
import { mcSound } from '../utils/sound';
import { speakText, stopSpeaking } from '../utils/speech';

interface StudyViewProps {
  subjects: Subject[];
  subject: Subject;
  onSelectSubject: (subjectId: string) => void;
  onBackHome: () => void;
  onStartExam: (subjectId: string) => void;
  onDownloadAllPdf: () => void;
  onChapterChange?: (chapterTitle: string) => void;
}

export function StudyView({
  subjects,
  subject,
  onSelectSubject,
  onBackHome,
  onStartExam,
  onDownloadAllPdf,
  onChapterChange,
}: StudyViewProps) {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'focus' | 'all'>('focus');
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    setActiveChapterIdx(0);
    stopSpeaking();
    setIsSpeaking(false);
  }, [subject.id]);

  useEffect(() => {
    const current = subject.chapters[activeChapterIdx];
    if (current && onChapterChange) {
      onChapterChange(`Bab ${current.number}: ${current.title}`);
    }
  }, [subject, activeChapterIdx, onChapterChange]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const chaptersToRender: Chapter[] =
    viewMode === 'focus'
      ? [subject.chapters[activeChapterIdx] || subject.chapters[0]].filter(Boolean)
      : subject.chapters;

  const handleToggleSpeech = () => {
    mcSound.click();
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const ch = subject.chapters[activeChapterIdx] || subject.chapters[0];
    if (!ch) return;
    const script =
      subject.audioLang === 'en-US'
        ? `${subject.name}. Chapter ${ch.number}: ${ch.title}. ${ch.summary}. Key rule: ${ch.goldenRuleText}`
        : `${subject.name}. Bab ${ch.number}: ${ch.title}. ${ch.summary}. ${ch.numberedPoints
            .slice(0, 4)
            .map((p, i) => `Poin ${i + 1}: ${p.heading}. ${p.detail.replace(/\n+/g, '. ')}`)
            .join('. ')} Aturan emas: ${ch.goldenRuleText}`;

    speakText(script, subject.audioLang, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Top Subject Switcher & Actions */}
      <div className="mc-panel p-4 space-y-3 no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              mcSound.click();
              stopSpeaking();
              onBackHome();
            }}
            className="mc-btn mc-btn-stone px-3 py-1.5 text-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSpeech}
              className={`mc-btn px-3 py-1.5 text-xs ${
                isSpeaking ? 'mc-btn-crimson' : 'mc-btn-dark'
              }`}
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isSpeaking ? 'Hentikan Suara' : 'Bacakan Ringkasan Bab'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                mcSound.click();
                window.print();
              }}
              className="mc-btn mc-btn-stone px-3 py-1.5 text-xs"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Halaman</span>
            </button>

            <button
              type="button"
              onClick={() => {
                mcSound.click();
                downloadSubjectHtmlPrintout(subject);
              }}
              className="mc-btn mc-btn-stone px-3 py-1.5 text-xs"
            >
              <FileDown className="w-4 h-4" />
              <span>Unduh HTML {subject.shortName}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                mcSound.click();
                onDownloadAllPdf();
              }}
              className="mc-btn mc-btn-gold px-3 py-1.5 text-xs"
            >
              <FileDown className="w-4 h-4" />
              <span>Unduh Semua ({subjects.length} Mapel · PDF)</span>
            </button>
          </div>
        </div>

        {/* Quick Subject Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {subjects.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                mcSound.click();
                onSelectSubject(item.id);
              }}
              className={`mc-btn px-2.5 py-1 text-[11px] shrink-0 ${
                item.id === subject.id ? 'mc-btn-emerald' : 'mc-btn-dark'
              }`}
            >
              {item.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Banner */}
      <section className="mc-panel overflow-hidden">
        <div className={`${subject.texture} p-5 sm:p-6 border-b-3 border-[#181a1f] text-white`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono text-xs font-bold text-[#ffd84d]">
                MODUL MATERI INTI · {subject.code} · {subject.category.toUpperCase()} · KELAS 11 IPS
              </div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl drop-shadow-[1px_1px_0_#000]">
                {subject.name}
              </h1>
              <p className="text-xs sm:text-sm text-[#f4f1ea] max-w-3xl">
                {subject.description}
              </p>
              <div className="font-mono text-[11px] text-[#ffd84d] pt-1">
                Rujukan Utama: {subject.bookRef}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                mcSound.click();
                stopSpeaking();
                onStartExam(subject.id);
              }}
              className="mc-btn mc-btn-gold px-4 py-2.5 text-xs sm:text-sm shrink-0 no-print"
            >
              <Play className="w-4 h-4" />
              <span>Siap Ujian {subject.shortName}? Mulai Simulasi</span>
            </button>
          </div>
        </div>

        {/* Mode & Chapter Selector */}
        <div className="p-4 bg-[#eae4d6] border-b-2 border-[#b8ae97] flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex flex-wrap items-center gap-2">
            {subject.chapters.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  mcSound.click();
                  setViewMode('focus');
                  setActiveChapterIdx(idx);
                }}
                className={`mc-btn px-3 py-1.5 text-xs ${
                  viewMode === 'focus' && activeChapterIdx === idx
                    ? 'mc-btn-emerald'
                    : 'mc-btn-stone'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>
                  Bab {ch.number}: {ch.title}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              mcSound.click();
              setViewMode(viewMode === 'focus' ? 'all' : 'focus');
            }}
            className={`mc-btn px-3 py-1.5 text-xs ${
              viewMode === 'all' ? 'mc-btn-gold' : 'mc-btn-dark'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{viewMode === 'focus' ? 'Lihat Semua Bab' : 'Mode Fokus Per Bab'}</span>
          </button>
        </div>

        {/* Chapter Bodies */}
        <div className="p-4 sm:p-6 space-y-8">
          {chaptersToRender.map((ch) => (
            <article key={ch.id} className="space-y-5 border-b-2 border-[#c8beaa] pb-7 last:border-b-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#1e2128] text-white px-4 py-3 border-2 border-[#181a1f]">
                <div>
                  <span className="font-mono text-xs text-[#ffd84d] font-bold">
                    BAB {ch.number} DARI {subject.chapters.length}
                  </span>
                  <h2 className="font-display font-extrabold text-lg sm:text-xl text-white">
                    {ch.title}
                  </h2>
                </div>
                {viewMode === 'focus' && (
                  <div className="flex items-center gap-2 no-print">
                    <button
                      type="button"
                      disabled={activeChapterIdx === 0}
                      onClick={() => {
                        mcSound.click();
                        setActiveChapterIdx((p) => Math.max(0, p - 1));
                      }}
                      className="mc-btn mc-btn-stone px-2.5 py-1 text-xs"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Bab Sebelum</span>
                    </button>
                    <button
                      type="button"
                      disabled={activeChapterIdx >= subject.chapters.length - 1}
                      onClick={() => {
                        mcSound.click();
                        setActiveChapterIdx((p) =>
                          Math.min(subject.chapters.length - 1, p + 1)
                        );
                      }}
                      className="mc-btn mc-btn-stone px-2.5 py-1 text-xs"
                    >
                      <span>Bab Berikut</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              <p className="text-sm sm:text-base text-[#181a1f] font-medium leading-relaxed bg-[#eae4d6] p-4 border-2 border-[#b8ae97]">
                {ch.summary}
              </p>

              {ch.readingPassage && (
                <div className="bg-[#fffdf6] border-2 border-[#3a352c] p-4 space-y-2 shadow-[3px_3px_0_rgba(24,26,31,0.16)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d4cbb8] pb-1.5">
                    <span className="font-mono text-[11px] font-bold text-[#8f221d] uppercase">
                      KUTIPAN BACAAN ASLI BUKU PAKET &amp; TEKS ACUAN
                    </span>
                    <span className="font-mono text-[11px] text-[#524d42]">
                      {ch.readingPassage.source}
                    </span>
                  </div>
                  <div className="font-display font-bold text-sm text-[#181a1f]">
                    {ch.readingPassage.title}
                  </div>
                  <p className="text-xs sm:text-sm text-[#2a2722] leading-relaxed whitespace-pre-line">
                    {ch.readingPassage.excerpt}
                  </p>
                </div>
              )}

              <ChapterIllustration
                illustrationId={ch.illustrationId}
                title={ch.title}
                accentHex={subject.accentHex}
              />

              {/* Visual Tables FIRST for Immediate Focus & Easy Memorization */}
              {ch.visualTables.length > 0 && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display font-extrabold text-base text-[#181a1f]">
                      Tabel Hafalan Terstruktur (Pengertian, Ciri, Rumus &amp; Contoh)
                    </h3>
                    <span className="font-mono text-[11px] font-bold bg-[#3b8526] text-white px-2 py-0.5">
                      FOKUS HAFALAN 1 TARIKAN NAPAS
                    </span>
                  </div>
                  {ch.visualTables.map((tbl, tIdx) => (
                    <QuestionTableGraphic
                      key={tIdx}
                      badgeLabel="TABEL HAFALAN"
                      table={{
                        title: tbl.title,
                        headers: tbl.headers,
                        rows: tbl.rows,
                        note: tbl.caption,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Concise 1-Breath Numbered Points */}
              <div className="space-y-3">
                <h3 className="font-display font-extrabold text-base text-[#181a1f]">
                  Ringkasan Poin Wajib Paham (1 Tarikan Napas)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {ch.numberedPoints.map((pt, idx) => (
                    <div key={idx} className="mc-panel-subtle p-3.5 space-y-1.5">
                      <div className="flex items-start gap-2.5">
                        <span className="font-mono font-bold text-xs bg-[#181a1f] text-[#ffd84d] px-2 py-0.5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h4 className="font-display font-bold text-sm text-[#181a1f]">
                          {pt.heading}
                        </h4>
                      </div>
                      <div className="text-xs sm:text-sm text-[#3a352c] leading-snug">
                        <StructuredText text={pt.detail} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {ch.companionNotes && ch.companionNotes.length > 0 && (
                <div className="bg-[#eef6ea] border-2 border-[#2f6c1e] p-4 space-y-2">
                  <div className="font-mono text-xs font-bold text-[#1d4d12] uppercase">
                    MODUL PENDAMPING SISWA &amp; KONTEKS DAERAH SIDOARJO
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#181a1f]">
                    {ch.companionNotes.map((note, nIdx) => (
                      <li key={nIdx} className="flex items-start gap-2">
                        <span className="font-mono font-bold text-[#3b8526]">▸</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Worked Examples */}
              {ch.examples.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-display font-extrabold text-base text-[#181a1f]">
                    Contoh Kasus &amp; Kunci Penalaran SAS
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {ch.examples.map((ex, eIdx) => (
                      <div key={eIdx} className="bg-[#ffffff] border-2 border-[#3a352c] p-4 space-y-2">
                        <div className="font-display font-bold text-sm text-[#1f4896]">
                          {ex.title}
                        </div>
                        <div className="text-xs sm:text-sm text-[#3a352c] leading-relaxed">
                          <StructuredText text={ex.caseText} />
                        </div>
                        <div className="bg-[#d9f0d2] border border-[#2f6c1e] p-2.5 text-xs font-semibold text-[#1d4d12]">
                          Kunci SAS: {ex.sasKey}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Golden Rule Dark Slot */}
              <div className="mc-slot p-4 sm:p-5 space-y-1.5">
                <div className="font-mono text-xs font-bold text-[#ffd84d] uppercase">
                  ATURAN EMAS BAB {ch.number} · {ch.goldenRuleTitle}
                </div>
                <p className="text-sm text-[#f8f6f0] leading-relaxed">
                  {ch.goldenRuleText}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Summary Cards: Quick Review, Core Rules, SAS Tips, Official Sources */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="mc-panel p-5 space-y-3">
          <h3 className="font-display font-extrabold text-base text-[#181a1f] border-b-2 border-[#c8beaa] pb-2">
            Rangkuman Kilat Poin Wajib Hafal
          </h3>
          <ul className="space-y-2">
            {subject.quickReviewPoints.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#181a1f]">
                <span className="font-mono font-bold text-xs bg-[#3b8526] text-white px-1.5 py-0.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mc-panel p-5 space-y-4">
          <div className="space-y-2.5">
            <h3 className="font-display font-extrabold text-base text-[#181a1f] border-b-2 border-[#c8beaa] pb-2">
              Rumus &amp; Aturan Inti
            </h3>
            <div className="space-y-2">
              {subject.coreRules.map((rule, idx) => (
                <div key={idx} className="mc-slot p-3">
                  <div className="font-mono text-xs font-bold text-[#ffd84d]">
                    {rule.title}
                  </div>
                  <div className="font-mono text-xs sm:text-sm text-[#f8f6f0] mt-0.5">
                    {rule.formula}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-extrabold text-base text-[#181a1f] border-b-2 border-[#c8beaa] pb-2">
              Pola Pikir &amp; Trik Menjawab Soal SAS
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#3a352c]">
              {subject.sasTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono font-bold text-[#3b8526]">▸</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Official Sources */}
      <section className="mc-panel p-5 space-y-3">
        <div>
          <h3 className="font-display font-extrabold text-base text-[#181a1f]">
            Buku Paket Terbaru Edisi Revisi (Kemendikdasmen) &amp; Arahan Sidoarjo 2026–2027
          </h3>
          <p className="text-xs text-[#524d42] mt-0.5">
            Gunakan tautan resmi di bawah ini untuk mengunduh buku teks utama Edisi Revisi Kemendikdasmen/Kemenag (SIBI), mengakses panduan Pembelajaran Mendalam TA 2026–2027, serta berlatih bank soal terpercaya yang selaras dengan sekolah SMA di Sidoarjo.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {subject.officialSources.map((src, idx) => (
            <div key={idx} className="mc-panel-subtle p-3.5 flex flex-col justify-between gap-2">
              <div>
                <div className="font-display font-bold text-sm text-[#181a1f]">
                  {src.title}
                </div>
                <div className="font-mono text-[11px] font-bold text-[#3b8526]">
                  {src.publisher}
                </div>
                <p className="text-xs text-[#3a352c] mt-1">{src.description}</p>
              </div>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1f4896] hover:underline break-all"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                <span>{src.url}</span>
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
