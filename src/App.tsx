import { useCallback, useEffect, useMemo, useState } from 'react';
import { ExamView } from './components/ExamView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { HonestyModal } from './components/HonestyModal';
import { LearningAssistant } from './components/LearningAssistant';
import { ResultView } from './components/ResultView';
import { StudyView } from './components/StudyView';
import { TeacherPanel } from './components/TeacherPanel';
import { SUBJECTS, getSubjectById } from './data/subjects';
import type { AppRoute, ExamSubmission } from './types';
import { generateResultPngCard, triggerPngDownload } from './utils/pngCard';
import { downloadAllSubjectsPdf } from './utils/printoutPdf';

const STUDENT_NAME_KEY = 'saspintar_11ips_student_name';
const HISTORY_KEY = 'saspintar_11ips_history';

function loadStudentName(): string {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem(STUDENT_NAME_KEY) || '';
}

function loadHistory(): ExamSubmission[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ExamSubmission[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [studentName, setStudentName] = useState<string>(() => loadStudentName());
  const [history, setHistory] = useState<ExamSubmission[]>(() => loadHistory());
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(SUBJECTS[0]?.id || 'pabp-11');

  // Honesty Modal + Exam State
  const [pendingExamSubjectId, setPendingExamSubjectId] = useState<string | null>(null);
  const [activeExamConfig, setActiveExamConfig] = useState<{
    subjectId: string;
    mode: 'full' | 'quick';
    useFullscreen: boolean;
    attemptNumber: number;
  } | null>(null);

  // Result State
  const [activeResult, setActiveResult] = useState<{
    submission: ExamSubmission;
    autoDownload: boolean;
  } | null>(null);

  // Context for LearningAssistant
  const [studyChapterTitle, setStudyChapterTitle] = useState<string>('');
  const [examQuestionPrompt, setExamQuestionPrompt] = useState<string>('');
  const [pdfToast, setPdfToast] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STUDENT_NAME_KEY, studentName);
    }
  }, [studentName]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 80)));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [history]);

  const activeSubject = useMemo(
    () => getSubjectById(selectedSubjectId) || SUBJECTS[0],
    [selectedSubjectId]
  );

  const pendingExamSubject = useMemo(
    () => (pendingExamSubjectId ? getSubjectById(pendingExamSubjectId) : undefined),
    [pendingExamSubjectId]
  );

  const handleDownloadAllPdf = useCallback(() => {
    const pages = downloadAllSubjectsPdf(SUBJECTS);
    setPdfToast(
      `Berhasil mengunduh 1 file PDF lengkap (${SUBJECTS.length} mapel · 11pt Spasi 1 · ${pages} halaman A4).`
    );
    window.setTimeout(() => setPdfToast(null), 5000);
  }, []);

  const handleOpenStudy = useCallback((subjectId: string) => {
    setSelectedSubjectId(subjectId);
    setRoute('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRequestExam = useCallback(
    (subjectId: string) => {
      if (studentName.trim().length < 2) {
        setRoute('home');
        return;
      }
      setSelectedSubjectId(subjectId);
      setPendingExamSubjectId(subjectId);
    },
    [studentName]
  );

  const handleConfirmExamStart = useCallback(
    (mode: 'full' | 'quick', useFullscreen: boolean) => {
      if (!pendingExamSubjectId) return;
      const priorAttempts = history.filter(
        (h) =>
          h.subjectId === pendingExamSubjectId &&
          h.studentName.trim().toLowerCase() === studentName.trim().toLowerCase()
      ).length;

      setActiveExamConfig({
        subjectId: pendingExamSubjectId,
        mode,
        useFullscreen,
        attemptNumber: priorAttempts + 1,
      });
      setPendingExamSubjectId(null);
      setRoute('exam');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [history, pendingExamSubjectId, studentName]
  );

  const handleExamComplete = useCallback((submission: ExamSubmission) => {
    setHistory((prev) => [submission, ...prev]);
    setActiveExamConfig(null);
    setActiveResult({ submission, autoDownload: true });
    setRoute('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenHistoryResult = useCallback((submission: ExamSubmission) => {
    setSelectedSubjectId(submission.subjectId);
    setActiveResult({ submission, autoDownload: false });
    setRoute('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleDownloadHistoryPng = useCallback(async (submission: ExamSubmission) => {
    const subj = getSubjectById(submission.subjectId);
    const dataUrl = await generateResultPngCard(submission, subj);
    const slug = submission.studentName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    triggerPngDownload(
      dataUrl,
      `Kartu-SAS-${submission.subjectId}-${slug || 'siswa'}-${submission.sealCode}.png`
    );
  }, []);

  const examLocked = route === 'exam';

  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="mc-world-backdrop" aria-hidden="true" />
      <div className="mc-world-scrim" aria-hidden="true" />

      <Header
        route={route}
        examLocked={examLocked}
        onNavigate={(nextRoute) => {
          setRoute(nextRoute);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onDownloadAllPdf={handleDownloadAllPdf}
      />

      {pdfToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 mc-slot px-4 py-2.5 border-2 border-[#ffd84d] text-xs sm:text-sm font-bold text-[#ffd84d] shadow-lg no-print">
          {pdfToast}
        </div>
      )}

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            subjects={SUBJECTS}
            studentName={studentName}
            onChangeStudentName={setStudentName}
            history={history}
            onOpenStudy={handleOpenStudy}
            onRequestExam={handleRequestExam}
            onDownloadAllPdf={handleDownloadAllPdf}
            onOpenResult={handleOpenHistoryResult}
            onDownloadHistoryPng={handleDownloadHistoryPng}
          />
        )}

        {route === 'study' && activeSubject && (
          <StudyView
            subjects={SUBJECTS}
            subject={activeSubject}
            onSelectSubject={(id) => setSelectedSubjectId(id)}
            onBackHome={() => setRoute('home')}
            onStartExam={handleRequestExam}
            onDownloadAllPdf={handleDownloadAllPdf}
            onChapterChange={setStudyChapterTitle}
          />
        )}

        {route === 'exam' && activeExamConfig && (
          <ExamView
            subject={getSubjectById(activeExamConfig.subjectId) || SUBJECTS[0]}
            studentName={studentName}
            mode={activeExamConfig.mode}
            useFullscreen={activeExamConfig.useFullscreen}
            attemptNumber={activeExamConfig.attemptNumber}
            onComplete={handleExamComplete}
            onQuestionPromptChange={setExamQuestionPrompt}
          />
        )}

        {route === 'result' && activeResult && (
          <ResultView
            submission={activeResult.submission}
            subject={getSubjectById(activeResult.submission.subjectId)}
            autoDownloadOnMount={activeResult.autoDownload}
            onBackHome={() => setRoute('home')}
            onOpenStudy={handleOpenStudy}
            onRetryExam={handleRequestExam}
          />
        )}

        {route === 'teacher' && (
          <TeacherPanel subjects={SUBJECTS} localHistory={history} />
        )}
      </main>

      {route !== 'exam' && (
        <LearningAssistant
          route={route}
          subjectName={activeSubject?.name}
          chapterTitle={route === 'study' ? studyChapterTitle : undefined}
          questionPrompt={undefined}
        />
      )}

      <Footer />

      {pendingExamSubject && (
        <HonestyModal
          subject={pendingExamSubject}
          studentName={studentName}
          onCancel={() => setPendingExamSubjectId(null)}
          onOpenStudyFirst={() => {
            const id = pendingExamSubject.id;
            setPendingExamSubjectId(null);
            handleOpenStudy(id);
          }}
          onConfirmStart={handleConfirmExamStart}
        />
      )}
    </div>
  );
}
