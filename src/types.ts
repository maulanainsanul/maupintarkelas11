export type AudioLang = 'id-ID' | 'en-US';

export type SubjectTexture =
  | 'mc-tex-emerald'
  | 'mc-tex-gold'
  | 'mc-tex-lapis'
  | 'mc-tex-redstone'
  | 'mc-tex-diamond'
  | 'mc-tex-copper'
  | 'mc-tex-oak'
  | 'mc-tex-amethyst'
  | 'mc-tex-moss'
  | 'mc-tex-terracotta'
  | 'mc-tex-quartz'
  | 'mc-tex-obsidian'
  | 'mc-tex-iron'
  | 'mc-tex-prismarine'
  | 'mc-tex-amber'
  | 'mc-tex-slate';

export interface VisualTable {
  title: string;
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface ChapterPoint {
  heading: string;
  detail: string;
}

export interface ChapterExample {
  title: string;
  caseText: string;
  sasKey: string;
}

export interface ReadingPassage {
  title: string;
  source: string;
  excerpt: string;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  illustrationId: string;
  summary: string;
  readingPassage?: ReadingPassage;
  numberedPoints: ChapterPoint[];
  companionNotes?: string[];
  visualTables: VisualTable[];
  examples: ChapterExample[];
  goldenRuleTitle: string;
  goldenRuleText: string;
}

export interface QuestionTable {
  title: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface Question {
  id: string;
  chapterId: string;
  chapterTitle: string;
  prompt: string;
  questionTable?: QuestionTable;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface OfficialSource {
  title: string;
  publisher: string;
  description: string;
  url: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  shortName: string;
  category: 'Wajib' | 'Peminatan IPS' | 'Pilihan / Vokasi' | 'Muatan Lokal Jatim';
  audioLang: AudioLang;
  texture: SubjectTexture;
  accentHex: string;
  bookRef: string;
  description: string;
  chapters: Chapter[];
  quickReviewPoints: string[];
  coreRules: { title: string; formula: string }[];
  sasTips: string[];
  officialSources: OfficialSource[];
  questions: Question[];
}

export type ViolationType =
  | 'tab_switch'
  | 'window_blur'
  | 'fullscreen_exit'
  | 'split_screen'
  | 'copy_paste'
  | 'context_menu'
  | 'shortcut_blocked'
  | 'devtools_open'
  | 'screenshot_attempt'
  | 'page_reload'
  | 'drag_select';

export interface ViolationRecord {
  id: string;
  type: ViolationType;
  label: string;
  timestamp: string;
  detail: string;
}

export type ReadinessStatus =
  | 'Sudah Siap Ujian Besok'
  | 'Nilai Cukup, Jaga Kejujuran Besok'
  | 'Harus Belajar Lagi';

export interface SubmittedAnswerDetail {
  questionId: string;
  chapterTitle: string;
  prompt: string;
  questionTable?: QuestionTable;
  options: string[];
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string;
}

export interface ExamSubmission {
  sessionId: string;
  studentName: string;
  gradeLabel: 'Kelas 11 IPS';
  subjectId: string;
  subjectName: string;
  mode: 'full' | 'quick';
  score: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  durationSeconds: number;
  attemptNumber: number;
  violationCount: number;
  violations: ViolationRecord[];
  readiness: ReadinessStatus;
  submittedAt: string;
  sealCode: string;
  sealHash: string;
  serverAuthSig?: string;
  answers: SubmittedAnswerDetail[];
}

export type AppRoute = 'home' | 'study' | 'exam' | 'result' | 'teacher';
