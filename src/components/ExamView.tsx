import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Maximize2,
  Send,
  ShieldAlert,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  ExamSubmission,
  Question,
  ReadinessStatus,
  Subject,
  SubmittedAnswerDetail,
  ViolationRecord,
  ViolationType,
} from '../types';
import { QuestionTableGraphic } from './QuestionTableGraphic';
import { generateSecuritySeal } from '../utils/securitySeal';
import { isSfxMuted, mcSound, setSfxMuted } from '../utils/sound';
import { shuffleCryptographic, speakText, stopSpeaking } from '../utils/speech';

interface ExamViewProps {
  subject: Subject;
  studentName: string;
  mode: 'full' | 'quick';
  useFullscreen: boolean;
  attemptNumber: number;
  onComplete: (submission: ExamSubmission) => void;
  onQuestionPromptChange?: (prompt: string) => void;
}

interface ShuffledQuestion {
  original: Question;
  shuffledOptions: [string, string, string, string];
  displayToOrigIdx: [number, number, number, number];
  shuffledCorrectIndex: number;
}

function buildShuffledExam(questions: Question[], mode: 'full' | 'quick'): ShuffledQuestion[] {
  const picked =
    mode === 'quick'
      ? shuffleCryptographic(questions).slice(0, Math.min(10, questions.length))
      : shuffleCryptographic(questions);

  return picked.map((q) => {
    let order = shuffleCryptographic([0, 1, 2, 3]) as [number, number, number, number];
    // Guarantee option order differs from original [0, 1, 2, 3]
    if (order[0] === 0 && order[1] === 1 && order[2] === 2 && order[3] === 3) {
      order = [order[1], order[0], order[3], order[2]];
    }
    const shuffledOptions: [string, string, string, string] = [
      q.options[order[0]],
      q.options[order[1]],
      q.options[order[2]],
      q.options[order[3]],
    ];
    const shuffledCorrectIndex = order.indexOf(q.correctIndex);
    return {
      original: q,
      shuffledOptions,
      displayToOrigIdx: order,
      shuffledCorrectIndex,
    };
  });
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(Math.max(0, totalSeconds) / 60);
  const secs = Math.max(0, totalSeconds) % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ExamView({
  subject,
  studentName,
  mode,
  useFullscreen,
  attemptNumber,
  onComplete,
  onQuestionPromptChange,
}: ExamViewProps) {
  const totalDurationSec = mode === 'full' ? 45 * 60 : 15 * 60;
  const sessionIdRef = useRef<string>(
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `sess-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
  );
  const startTimeRef = useRef<number>(Date.now());
  const submittingRef = useRef<boolean>(false);
  const lastViolationTsRef = useRef<Record<string, number>>({});

  const examQuestions = useMemo(
    () => buildShuffledExam(subject.questions, mode),
    [subject, mode]
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(() =>
    Array(examQuestions.length).fill(null)
  );
  const [flagged, setFlagged] = useState<boolean[]>(() =>
    Array(examQuestions.length).fill(false)
  );
  const [remainingSec, setRemainingSec] = useState(totalDurationSec);
  const [violations, setViolations] = useState<ViolationRecord[]>([]);
  const [warningToast, setWarningToast] = useState<string | null>(null);
  const [needsFullscreenResume, setNeedsFullscreenResume] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sfxMuted, setLocalSfxMuted] = useState(() => isSfxMuted());
  const [autoDubbing, setAutoDubbing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const violationsRef = useRef<ViolationRecord[]>(violations);
  violationsRef.current = violations;
  const selectedRef = useRef<(number | null)[]>(selectedAnswers);
  selectedRef.current = selectedAnswers;

  const recordViolation = useCallback(
    (type: ViolationType, label: string, detail: string) => {
      if (submittingRef.current) return;
      const now = Date.now();
      const last = lastViolationTsRef.current[type] || 0;
      if (now - last < 1200) return;
      lastViolationTsRef.current[type] = now;

      mcSound.violation();
      const entry: ViolationRecord = {
        id: `viol-${now}-${Math.random().toString(36).slice(2, 6)}`,
        type,
        label,
        timestamp: new Date(now).toISOString(),
        detail,
      };
      setViolations((prev) => [...prev, entry]);
      setWarningToast(`Peringatan Kejujuran: ${label} (${detail})`);
    },
    []
  );

  // Enter fullscreen on start if requested
  useEffect(() => {
    if (!useFullscreen || typeof document === 'undefined') return;
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {
        // Ignore if browser rejects programmatic fullscreen
      });
    }
  }, [useFullscreen]);

  // Honesty Monitor Listeners
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        recordViolation('tab_switch', 'Berpindah Tab / Aplikasi', 'Tab browser disembunyikan saat ujian');
      }
    };
    const onBlur = () => {
      recordViolation('window_blur', 'Jendela Kehilangan Fokus', 'Pengguna beralih ke jendela/aplikasi lain');
    };
    const onFullscreenChange = () => {
      if (useFullscreen && !document.fullscreenElement && !submittingRef.current) {
        setNeedsFullscreenResume(true);
        recordViolation('fullscreen_exit', 'Keluar Layar Penuh', 'Mode fullscreen dimatikan sebelum ujian selesai');
      } else if (document.fullscreenElement) {
        setNeedsFullscreenResume(false);
      }
    };
    const onResize = () => {
      if (
        typeof window !== 'undefined' &&
        window.screen?.availWidth >= 900 &&
        window.innerWidth < window.screen.availWidth * 0.56
      ) {
        recordViolation(
          'split_screen',
          'Indikasi Layar Terbelah',
          `Lebar jendela menyusut ke ${window.innerWidth}px (split-screen)`
        );
      }
    };
    const onCopyPaste = (e: ClipboardEvent) => {
      e.preventDefault();
      recordViolation('copy_paste', 'Aksi Salin/Tempel Diblokir', `Percobaan ${e.type} teks ujian`);
    };
    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      recordViolation('context_menu', 'Klik Kanan Diblokir', 'Membuka menu konteks saat ujian');
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      const blockedModKeys = ['c', 'v', 'x', 'u', 's', 'p', 'a'];
      const isDevTools =
        key === 'f12' || (mod && e.shiftKey && ['i', 'j', 'c'].includes(key));
      if (isDevTools || key === 'printscreen' || (mod && blockedModKeys.includes(key))) {
        e.preventDefault();
        recordViolation(
          'shortcut_blocked',
          'Pintasan Terlarang Diblokir',
          `Tombol pintasan (${e.key}) diblokir oleh pengawas`
        );
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('resize', onResize);
    document.addEventListener('copy', onCopyPaste);
    document.addEventListener('cut', onCopyPaste);
    document.addEventListener('paste', onCopyPaste);
    document.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('copy', onCopyPaste);
      document.removeEventListener('cut', onCopyPaste);
      document.removeEventListener('paste', onCopyPaste);
      document.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [recordViolation, useFullscreen]);

  const handleFinalSubmit = useCallback(async () => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setIsSubmitting(true);
    setShowSubmitModal(false);
    stopSpeaking();

    if (typeof document !== 'undefined' && document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    }

    const currentSelected = selectedRef.current;
    const currentViolations = violationsRef.current;
    let correctCount = 0;

    const answerDetails: SubmittedAnswerDetail[] = examQuestions.map((item, idx) => {
      const selDisplayIdx = currentSelected[idx];
      const isCorrect = selDisplayIdx !== null && selDisplayIdx === item.shuffledCorrectIndex;
      if (isCorrect) correctCount += 1;

      const origSelectedIndex =
        selDisplayIdx !== null ? item.displayToOrigIdx[selDisplayIdx] : null;

      return {
        questionId: item.original.id,
        chapterTitle: item.original.chapterTitle,
        prompt: item.original.prompt,
        questionTable: item.original.questionTable,
        options: [...item.original.options],
        selectedIndex: origSelectedIndex,
        correctIndex: item.original.correctIndex,
        isCorrect,
        explanation: item.original.explanation,
      };
    });

    const totalQuestions = examQuestions.length;
    const wrongCount = totalQuestions - correctCount;
    const score = Math.round((correctCount / totalQuestions) * 100);
    const violationCount = currentViolations.length;
    const durationSeconds = Math.max(
      1,
      Math.round((Date.now() - startTimeRef.current) / 1000)
    );
    const submittedAt = new Date().toISOString();

    const readiness: ReadinessStatus =
      score >= 80 && violationCount === 0
        ? 'Sudah Siap Ujian Besok'
        : score >= 65
          ? 'Nilai Cukup, Jaga Kejujuran Besok'
          : 'Harus Belajar Lagi';

    const { sealCode, sealHash } = await generateSecuritySeal({
      sessionId: sessionIdRef.current,
      studentName: studentName.trim(),
      subjectId: subject.id,
      score,
      correctCount,
      totalQuestions,
      attemptNumber,
      violationCount,
      submittedAt,
    });

    const submission: ExamSubmission = {
      sessionId: sessionIdRef.current,
      studentName: studentName.trim(),
      gradeLabel: 'Kelas 11 IPS',
      subjectId: subject.id,
      subjectName: subject.name,
      mode,
      score,
      correctCount,
      wrongCount,
      totalQuestions,
      durationSeconds,
      attemptNumber,
      violationCount,
      violations: currentViolations,
      readiness,
      submittedAt,
      sealCode,
      sealHash,
      answers: answerDetails,
    };

    try {
      await fetch('/api/submit-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      });
    } catch {
      // Even if network is offline, local submission + PNG generation remain intact
    }

    mcSound.submitSuccess();
    onComplete(submission);
  }, [attemptNumber, examQuestions, mode, onComplete, studentName, subject]);

  // Countdown Timer
  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          handleFinalSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [handleFinalSubmit]);

  const currentItem = examQuestions[currentIdx];

  useEffect(() => {
    if (currentItem && onQuestionPromptChange) {
      onQuestionPromptChange(currentItem.original.prompt);
    }
  }, [currentItem, onQuestionPromptChange]);

  const speakCurrentQuestion = useCallback(() => {
    if (!currentItem) return;
    const q = currentItem.original;
    const labels = ['A', 'B', 'C', 'D'];
    const optionsSpeech = currentItem.shuffledOptions
      .map((opt, idx) =>
        subject.audioLang === 'en-US'
          ? `Option ${labels[idx]}: ${opt}`
          : `Pilihan ${labels[idx]}: ${opt}`
      )
      .join('. ');

    const tablePrefix = q.questionTable
      ? subject.audioLang === 'en-US'
        ? `Please inspect the data table titled: ${q.questionTable.title}. `
        : `Perhatikan tabel data berikut: ${q.questionTable.title}. `
      : '';

    const fullSpeech =
      subject.audioLang === 'en-US'
        ? `Question ${currentIdx + 1}. ${tablePrefix}${q.prompt}. ${optionsSpeech}`
        : `Soal nomor ${currentIdx + 1}. ${tablePrefix}${q.prompt}. ${optionsSpeech}`;

    speakText(fullSpeech, subject.audioLang, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  }, [currentIdx, currentItem, subject.audioLang]);

  useEffect(() => {
    if (autoDubbing) {
      speakCurrentQuestion();
    }
    return () => {
      stopSpeaking();
    };
  }, [autoDubbing, currentIdx, speakCurrentQuestion]);

  const answeredCount = selectedAnswers.filter((v) => v !== null).length;
  const flaggedCount = flagged.filter(Boolean).length;
  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 space-y-4 select-none">
      {/* Top Exam Control Bar */}
      <div className="mc-panel p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono text-[11px] font-bold text-[#3b8526]">
            SIMULASI SAS AKTIF · {studentName.toUpperCase()} · PERCOBAAN #{attemptNumber}
          </div>
          <h1 className="font-display font-extrabold text-base sm:text-xl text-[#181a1f]">
            {subject.name} ({mode === 'full' ? '30 Soal' : '10 Soal Acak'})
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Honesty Counter */}
          <div
            className={`px-3 py-1.5 border-2 font-mono text-xs font-bold flex items-center gap-1.5 ${
              violations.length === 0
                ? 'bg-[#d9f0d2] border-[#2f6c1e] text-[#1d4d12]'
                : 'bg-[#fce0dd] border-[#a31f24] text-[#8a171b]'
            }`}
          >
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>Pelanggaran: {violations.length}</span>
          </div>

          {/* Timer */}
          <div
            className={`mc-slot px-3.5 py-1.5 font-mono font-bold text-sm flex items-center gap-2 ${
              remainingSec <= 120 ? 'text-[#ff6b6b]' : 'text-[#ffd84d]'
            }`}
          >
            <Clock className="w-4 h-4 shrink-0" />
            <span className="tabular-nums">{formatClock(remainingSec)}</span>
          </div>

          {/* SFX Mute Toggle */}
          <button
            type="button"
            onClick={() => {
              const next = !sfxMuted;
              setSfxMuted(next);
              setLocalSfxMuted(next);
              if (!next) mcSound.click();
            }}
            className="mc-btn mc-btn-stone px-2.5 py-1.5 text-xs"
            title={sfxMuted ? 'Aktifkan efek suara klik' : 'Bisukan efek suara klik'}
          >
            {sfxMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{sfxMuted ? 'SFX Off' : 'SFX On'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              mcSound.click();
              setShowSubmitModal(true);
            }}
            className="mc-btn mc-btn-emerald px-3.5 py-1.5 text-xs sm:text-sm"
          >
            <Send className="w-4 h-4" />
            <span>Kumpulkan</span>
          </button>
        </div>
      </div>

      {/* Warning Toast / Fullscreen Prompt */}
      {(warningToast || needsFullscreenResume) && (
        <div className="bg-[#8f221d] border-3 border-[#181a1f] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
            <AlertTriangle className="w-5 h-5 text-[#ffd84d] shrink-0" />
            <span>
              {warningToast ||
                'Mode layar penuh keluar. Klik tombol di kanan untuk kembali masuk layar penuh.'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {needsFullscreenResume && (
              <button
                type="button"
                onClick={() => {
                  document.documentElement.requestFullscreen?.().catch(() => undefined);
                  setNeedsFullscreenResume(false);
                }}
                className="mc-btn mc-btn-gold px-3 py-1 text-xs"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Masuk Fullscreen</span>
              </button>
            )}
            {warningToast && (
              <button
                type="button"
                onClick={() => setWarningToast(null)}
                className="mc-btn mc-btn-dark px-2.5 py-1 text-xs"
              >
                Tutup
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main 2-Column Exam Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Question Card (Left 8 cols) */}
        <section className="lg:col-span-8 mc-panel p-4 sm:p-6 space-y-5">
          {/* Question Header + Audio Tools */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#c8beaa] pb-3">
            <div>
              <span className="font-mono text-xs font-bold bg-[#181a1f] text-[#ffd84d] px-2.5 py-1">
                SOAL {currentIdx + 1} / {examQuestions.length}
              </span>
              <span className="ml-2 font-mono text-xs text-[#524d42]">
                {currentItem.original.chapterTitle}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  mcSound.click();
                  if (isSpeaking) {
                    stopSpeaking();
                    setIsSpeaking(false);
                  } else {
                    speakCurrentQuestion();
                  }
                }}
                className={`mc-btn px-3 py-1.5 text-xs ${
                  isSpeaking ? 'mc-btn-crimson' : 'mc-btn-dark'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{isSpeaking ? 'Stop Audio' : 'Bacakan Soal'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  mcSound.click();
                  setAutoDubbing((v) => !v);
                }}
                className={`mc-btn px-3 py-1.5 text-xs ${
                  autoDubbing ? 'mc-btn-gold' : 'mc-btn-stone'
                }`}
              >
                <span>Auto-Dubbing: {autoDubbing ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>

          {/* Optional Data Table */}
          {currentItem.original.questionTable && (
            <QuestionTableGraphic table={currentItem.original.questionTable} />
          )}

          {/* Question Prompt */}
          <div className="text-base sm:text-lg font-display font-bold text-[#181a1f] leading-relaxed">
            {currentItem.original.prompt}
          </div>

          {/* 4 Shuffled Options */}
          <div className="space-y-2.5">
            {currentItem.shuffledOptions.map((optText, oIdx) => {
              const isSelected = selectedAnswers[currentIdx] === oIdx;
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() => {
                    mcSound.select();
                    setSelectedAnswers((prev) => {
                      const next = [...prev];
                      next[currentIdx] = oIdx;
                      return next;
                    });
                  }}
                  className={`w-full text-left p-3.5 sm:p-4 border-3 flex items-start gap-3 transition-transform cursor-pointer ${
                    isSelected
                      ? 'bg-[#d9f0d2] border-[#2f6c1e] shadow-[4px_4px_0_#181a1f] -translate-y-0.5'
                      : 'bg-[#fffdf8] border-[#3a352c] hover:bg-[#eae4d6]'
                  }`}
                >
                  <span
                    className={`font-mono font-bold text-sm w-7 h-7 flex items-center justify-center border-2 shrink-0 ${
                      isSelected
                        ? 'bg-[#3b8526] text-white border-[#181a1f]'
                        : 'bg-[#1e2128] text-[#ffd84d] border-[#181a1f]'
                    }`}
                  >
                    {optionLabels[oIdx]}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#181a1f] leading-snug pt-0.5">
                    {optText}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Question Footer Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-[#c8beaa]">
            <button
              type="button"
              onClick={() => {
                mcSound.flag();
                setFlagged((prev) => {
                  const next = [...prev];
                  next[currentIdx] = !next[currentIdx];
                  return next;
                });
              }}
              className={`mc-btn px-3.5 py-2 text-xs sm:text-sm ${
                flagged[currentIdx] ? 'mc-btn-gold' : 'mc-btn-stone'
              }`}
            >
              <Flag className="w-4 h-4" />
              <span>{flagged[currentIdx] ? 'Ragu-Ragu (Aktif)' : 'Tandai Ragu-Ragu'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => {
                  mcSound.click();
                  setCurrentIdx((i) => Math.max(0, i - 1));
                }}
                className="mc-btn mc-btn-stone px-3.5 py-2 text-xs sm:text-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              {currentIdx < examQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    mcSound.click();
                    setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1));
                  }}
                  className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    mcSound.click();
                    setShowSubmitModal(true);
                  }}
                  className="mc-btn mc-btn-gold px-4 py-2 text-xs sm:text-sm"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Selesai &amp; Kumpulkan</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Navigator Grid (Right 4 cols) */}
        <aside className="lg:col-span-4 mc-panel p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b-2 border-[#c8beaa] pb-2.5">
            <h2 className="font-display font-extrabold text-base text-[#181a1f]">
              Navigasi Nomor Soal
            </h2>
            <span className="font-mono text-xs font-bold text-[#3b8526]">
              {answeredCount}/{examQuestions.length} Terjawab
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
            {examQuestions.map((_, idx) => {
              const isAnswered = selectedAnswers[idx] !== null;
              const isFlag = flagged[idx];
              const isCurrent = idx === currentIdx;

              let btnClass = 'bg-[#d8d0bf] text-[#1e2028]';
              if (isFlag) btnClass = 'bg-[#ffd84d] text-[#181a1f]';
              else if (isAnswered) btnClass = 'bg-[#3b8526] text-white';

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    mcSound.click();
                    setCurrentIdx(idx);
                  }}
                  className={`font-mono font-bold text-xs py-2 border-2 transition-transform cursor-pointer ${btnClass} ${
                    isCurrent
                      ? 'border-[#181a1f] ring-2 ring-[#ff6b6b] scale-105'
                      : 'border-[#3a352c]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mc-panel-subtle p-3 space-y-1.5 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-[#3b8526] border border-[#181a1f] inline-block" />
              <span>Sudah dijawab ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-[#ffd84d] border border-[#181a1f] inline-block" />
              <span>Ditandai ragu-ragu ({flaggedCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-[#d8d0bf] border border-[#181a1f] inline-block" />
              <span>Belum dijawab ({examQuestions.length - answeredCount})</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-[#0d0f14]/80 flex items-center justify-center p-4">
          <div className="mc-panel max-w-md w-full p-5 space-y-4">
            <h3 className="font-display font-extrabold text-lg text-[#181a1f]">
              Konfirmasi Pengumpulan Ujian
            </h3>
            <div className="mc-slot p-3.5 space-y-1 text-xs sm:text-sm">
              <div>
                Soal terjawab:{' '}
                <strong className="text-[#5ee048]">
                  {answeredCount} dari {examQuestions.length}
                </strong>
              </div>
              <div>
                Soal kosong:{' '}
                <strong className="text-[#ffd84d]">
                  {examQuestions.length - answeredCount}
                </strong>
              </div>
              <div>
                Soal ragu-ragu: <strong className="text-[#ffd84d]">{flaggedCount}</strong>
              </div>
              <div>
                Pelanggaran tercatat:{' '}
                <strong
                  className={violations.length === 0 ? 'text-[#5ee048]' : 'text-[#ff6b6b]'}
                >
                  {violations.length}
                </strong>
              </div>
            </div>
            <p className="text-xs text-[#3a352c]">
              Setelah dikumpulkan, nilai akhir dihitung otomatis dan kartu bukti PNG berstempel SHA-256 akan langsung diunduh ke perangkatmu.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  mcSound.click();
                  setShowSubmitModal(false);
                }}
                className="mc-btn mc-btn-stone px-3.5 py-2 text-xs"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleFinalSubmit}
                className="mc-btn mc-btn-emerald px-4 py-2 text-xs"
              >
                {isSubmitting ? 'Memproses Segel...' : 'Ya, Kumpulkan Sekarang'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
