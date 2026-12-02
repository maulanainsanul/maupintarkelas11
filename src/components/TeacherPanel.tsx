import { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  ClipboardCheck,
  CloudUpload,
  Copy,
  Database,
  Download,
  FileSpreadsheet,
  KeyRound,
  LogOut,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type { ExamSubmission, Subject } from '../types';
import { QuestionTableGraphic } from './QuestionTableGraphic';
import {
  initGoogleWorkspaceAuth,
  signInWithGoogleWorkspace,
  signOutGoogleWorkspace,
  syncSubmissionsToGoogleDriveClient,
} from '../utils/googleAuth';
import { mcSound } from '../utils/sound';

interface TeacherPanelProps {
  subjects: Subject[];
  localHistory: ExamSubmission[];
}

interface ServerStatus {
  ok: boolean;
  geminiConfigured: boolean;
  serviceAccountConfigured: boolean;
  appsScriptConfigured: boolean;
  submissionCount: number;
  storagePath: string;
}

const APPS_SCRIPT_TEMPLATE = `function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);
    var rows = payload.submissions || [];
    var folderName = 'SAS Pintar Kelas 11 IPS - MauPintar';
    var folders = DriveApp.getFoldersByName(folderName);
    var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);

    var grouped = {};
    rows.forEach(function(item) {
      var key = item.subjectName || item.subjectId;
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(item);
    });

    var updated = 0;
    Object.keys(grouped).forEach(function(subjectName) {
      var title = 'Rekap SAS 11 IPS - ' + subjectName;
      var files = folder.getFilesByName(title);
      var ss = files.hasNext()
        ? SpreadsheetApp.open(files.next())
        : (function() {
            var created = SpreadsheetApp.create(title);
            DriveApp.getFileById(created.getId()).moveTo(folder);
            return created;
          })();

      var sheet = ss.getSheets()[0];
      sheet.clearContents();
      var header = [
        'Nama Siswa', 'Jenjang', 'Mata Pelajaran', 'Mode', 'Percobaan Ke',
        'Nilai', 'Benar', 'Salah', 'Total Soal', 'Durasi (Detik)',
        'Pelanggaran', 'Status Kesiapan', 'Kode Segel SHA-256', 'Waktu Submit'
      ];
      var list = grouped[subjectName].slice().sort(function(a, b) {
        var cmp = String(a.studentName).localeCompare(String(b.studentName), 'id');
        return cmp !== 0 ? cmp : (a.attemptNumber - b.attemptNumber);
      });
      var data = [header].concat(list.map(function(s) {
        return [
          s.studentName, s.gradeLabel, s.subjectName,
          s.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat',
          s.attemptNumber, s.score, s.correctCount, s.wrongCount,
          s.totalQuestions, s.durationSeconds, s.violationCount,
          s.readiness, s.sealCode, s.submittedAt
        ];
      }));
      sheet.getRange(1, 1, data.length, header.length).setValues(data);
      updated++;
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, syncedSheets: updated, totalRows: rows.length }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}`;

export function TeacherPanel({ subjects, localHistory }: TeacherPanelProps) {
  // Teacher session token stored ONLY in React memory (never localStorage/sessionStorage)
  const [teacherToken, setTeacherToken] = useState<string | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'recap' | 'questions' | 'drive' | 'diagnostics'>('recap');
  const [submissions, setSubmissions] = useState<ExamSubmission[]>([]);
  const [loadingSubs, setLoadingSubs] = useState(false);
  const [expandedViolationsId, setExpandedViolationsId] = useState<string | null>(null);

  // Recap filters
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('ALL');

  // Seal Verifier state
  const [verifyForm, setVerifyForm] = useState({
    sessionId: '',
    studentName: '',
    subjectId: subjects[0]?.id || '',
    score: '100',
    correctCount: '30',
    totalQuestions: '30',
    attemptNumber: '1',
    violationCount: '0',
    submittedAt: '',
    sealCode: '',
    serverAuthSig: '',
  });
  const [verifyResult, setVerifyResult] = useState<{
    valid: boolean;
    computedCode: string;
    message: string;
  } | null>(null);

  // Question Bank Map filters
  const [mapSubjectId, setMapSubjectId] = useState(subjects[0]?.id || '');
  const [mapChapterId, setMapChapterId] = useState('ALL');
  const [mapKeyword, setMapKeyword] = useState('');

  // Drive & Diagnostics state
  const [appsScriptUrl, setAppsScriptUrl] = useState('');
  const [driveStatusMsg, setDriveStatusMsg] = useState<string | null>(null);
  const [driveLoading, setDriveLoading] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  // Google Workspace Client OAuth state
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [hasGoogleToken, setHasGoogleToken] = useState(false);

  // Server Diagnostics
  const [serverStatus, setServerStatus] = useState<ServerStatus | null>(null);

  useEffect(() => {
    const unsub = initGoogleWorkspaceAuth((user, tokenReady) => {
      setGoogleUser(user);
      setHasGoogleToken(tokenReady);
    });
    return unsub;
  }, []);

  const fetchTeacherData = useCallback(async (token: string) => {
    setLoadingSubs(true);
    try {
      const [subsRes, statusRes] = await Promise.all([
        fetch('/api/submissions', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('/api/teacher/status', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      if (subsRes.status === 401 || statusRes.status === 401) {
        setTeacherToken(null);
        return;
      }
      if (subsRes.ok) {
        const subsData = (await subsRes.json()) as { submissions?: ExamSubmission[] };
        setSubmissions(subsData.submissions || []);
      }
      if (statusRes.ok) {
        const stData = (await statusRes.json()) as ServerStatus;
        setServerStatus(stData);
      }
    } finally {
      setLoadingSubs(false);
    }
  }, []);

  useEffect(() => {
    if (teacherToken) {
      fetchTeacherData(teacherToken);
    }
  }, [teacherToken, fetchTeacherData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcodeInput.trim()) return;
    mcSound.click();
    setLoginLoading(true);
    setLoginError(null);
    try {
      const res = await fetch('/api/teacher/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        mcSound.violation();
        setLoginError(data.error || 'Kode akses guru tidak valid.');
      } else {
        mcSound.submitSuccess();
        setTeacherToken(data.token);
        setPasscodeInput('');
      }
    } catch {
      setLoginError('Gagal menghubungi server autentikasi.');
    } finally {
      setLoginLoading(false);
    }
  };

  // Merge server submissions with any unsynced local device records
  const mergedSubmissions = useMemo(() => {
    const map = new Map<string, ExamSubmission>();
    for (const s of localHistory) map.set(s.sessionId, s);
    for (const s of submissions) map.set(s.sessionId, s);
    return Array.from(map.values()).sort((a, b) =>
      b.submittedAt.localeCompare(a.submittedAt)
    );
  }, [submissions, localHistory]);

  const filteredSubmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mergedSubmissions.filter((item) => {
      if (subjectFilter !== 'ALL' && item.subjectId !== subjectFilter) return false;
      if (!q) return true;
      return (
        item.studentName.toLowerCase().includes(q) ||
        item.sealCode.toLowerCase().includes(q) ||
        item.subjectName.toLowerCase().includes(q)
      );
    });
  }, [mergedSubmissions, searchQuery, subjectFilter]);

  const activeMapSubject = useMemo(
    () => subjects.find((s) => s.id === mapSubjectId) || subjects[0],
    [subjects, mapSubjectId]
  );

  const filteredMapQuestions = useMemo(() => {
    if (!activeMapSubject) return [];
    const kw = mapKeyword.trim().toLowerCase();
    return activeMapSubject.questions.filter((q) => {
      if (mapChapterId !== 'ALL' && q.chapterId !== mapChapterId) return false;
      if (!kw) return true;
      return (
        q.prompt.toLowerCase().includes(kw) ||
        q.explanation.toLowerCase().includes(kw) ||
        q.options.some((o) => o.toLowerCase().includes(kw))
      );
    });
  }, [activeMapSubject, mapChapterId, mapKeyword]);

  const handleExportCsv = () => {
    mcSound.click();
    const headers = [
      'Nama Siswa',
      'Jenjang',
      'Mata Pelajaran',
      'Mode',
      'Percobaan',
      'Nilai',
      'Benar',
      'Salah',
      'Total Soal',
      'Durasi (Detik)',
      'Pelanggaran',
      'Kesiapan',
      'Segel SHA-256',
      'Waktu Submit',
    ];
    const rows = filteredSubmissions.map((s) => [
      s.studentName,
      s.gradeLabel,
      s.subjectName,
      s.mode,
      s.attemptNumber,
      s.score,
      s.correctCount,
      s.wrongCount,
      s.totalQuestions,
      s.durationSeconds,
      s.violationCount,
      s.readiness,
      s.sealCode,
      s.submittedAt,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Rekap-SAS-11-IPS-MauPintar.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleVerifySeal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherToken) return;
    mcSound.click();
    const res = await fetch('/api/teacher/verify-seal', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${teacherToken}`,
      },
      body: JSON.stringify({
        sessionId: verifyForm.sessionId,
        studentName: verifyForm.studentName,
        subjectId: verifyForm.subjectId,
        score: Number(verifyForm.score),
        correctCount: Number(verifyForm.correctCount),
        totalQuestions: Number(verifyForm.totalQuestions),
        attemptNumber: Number(verifyForm.attemptNumber),
        violationCount: Number(verifyForm.violationCount),
        submittedAt: verifyForm.submittedAt,
        sealCode: verifyForm.sealCode,
        serverAuthSig: verifyForm.serverAuthSig.trim() || undefined,
      }),
    });
    const data = (await res.json()) as {
      valid?: boolean;
      computedCode?: string;
      serverSigMatch?: boolean;
      error?: string;
    };
    if (!res.ok) {
      setVerifyResult({
        valid: false,
        computedCode: '-',
        message: data.error || 'Gagal memeriksa segel.',
      });
      return;
    }
    setVerifyResult({
      valid: Boolean(data.valid),
      computedCode: data.computedCode || '-',
      message: data.valid
        ? 'ASLI & TERVERIFIKASI: Kode segel SHA-256 dan tanda tangan server HMAC cocok 100%.'
        : `TIDAK COCOK / INDIKASI EDITAN: Segel seharusnya ${data.computedCode}${
            data.serverSigMatch === false ? ' (tanda tangan HMAC server tidak cocok)' : ''
          }.`,
    });
  };

  // Passcode Login Gate
  if (!teacherToken) {
    return (
      <div className="max-w-md mx-auto px-4 py-12">
        <form onSubmit={handleLogin} className="mc-panel p-6 space-y-4">
          <div className="flex items-center gap-3 border-b-2 border-[#c8beaa] pb-3">
            <div className="w-11 h-11 bg-[#181a1f] border-2 border-[#ffd84d] flex items-center justify-center text-[#ffd84d] shrink-0">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <div className="font-mono text-[11px] font-bold text-[#3b8526]">
                AUTENTIKASI SERVER-SIDE
              </div>
              <h1 className="font-display font-extrabold text-xl text-[#181a1f]">
                Masuk Panel Guru MauPintar
              </h1>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#3a352c]">
            Masukkan kode akses guru untuk melihat rekap nilai siswa Kelas 11 IPS, bank soal &amp; kunci pembahasan, verifikasi segel anti-edit AI, dan sinkronisasi Google Drive.
          </p>

          <div className="space-y-1.5">
            <label htmlFor="teacher-passcode" className="font-display font-bold text-xs text-[#181a1f]">
              Kode Akses Guru
            </label>
            <input
              id="teacher-passcode"
              type="password"
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value)}
              placeholder="Masukkan kode akses guru..."
              className="mc-input w-full text-sm"
              autoComplete="current-password"
            />
          </div>

          {loginError && (
            <div className="bg-[#fce0dd] border-2 border-[#a31f24] p-2.5 text-xs font-bold text-[#8a171b]">
              {loginError}
            </div>
          )}

          <button
            type="submit"
            disabled={loginLoading || !passcodeInput.trim()}
            className="mc-btn mc-btn-emerald w-full py-2.5 text-sm"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{loginLoading ? 'Memverifikasi...' : 'Buka Panel Guru'}</span>
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-5">
      {/* Teacher Header & Tabs */}
      <section className="mc-panel p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-xs font-bold text-[#3b8526]">
              PANEL GURU · KELAS 11 SMA IPS · KURIKULUM MERDEKA
            </div>
            <h1 className="font-display font-extrabold text-2xl text-[#181a1f]">
              Pusat Kontrol Evaluasi &amp; Sinkronisasi MauPintar
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                mcSound.click();
                fetchTeacherData(teacherToken);
              }}
              className="mc-btn mc-btn-stone px-3 py-1.5 text-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingSubs ? 'animate-spin' : ''}`} />
              <span>Muat Ulang</span>
            </button>
            <button
              type="button"
              onClick={() => {
                mcSound.click();
                setTeacherToken(null);
              }}
              className="mc-btn mc-btn-crimson px-3 py-1.5 text-xs"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t-2 border-[#c8beaa] pt-3">
          <button
            type="button"
            onClick={() => {
              mcSound.click();
              setActiveTab('recap');
            }}
            className={`mc-btn px-3.5 py-2 text-xs ${
              activeTab === 'recap' ? 'mc-btn-gold' : 'mc-btn-dark'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>1. Rekap Nilai &amp; Segel Kejujuran</span>
          </button>

          <button
            type="button"
            onClick={() => {
              mcSound.click();
              setActiveTab('questions');
            }}
            className={`mc-btn px-3.5 py-2 text-xs ${
              activeTab === 'questions' ? 'mc-btn-gold' : 'mc-btn-dark'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>2. Peta Soal &amp; Pembahasan (480)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              mcSound.click();
              setActiveTab('drive');
            }}
            className={`mc-btn px-3.5 py-2 text-xs ${
              activeTab === 'drive' ? 'mc-btn-gold' : 'mc-btn-dark'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>3. Sinkron Google Drive &amp; Sheets</span>
          </button>

          <button
            type="button"
            onClick={() => {
              mcSound.click();
              setActiveTab('diagnostics');
            }}
            className={`mc-btn px-3.5 py-2 text-xs ${
              activeTab === 'diagnostics' ? 'mc-btn-gold' : 'mc-btn-dark'
            }`}
          >
            <Server className="w-4 h-4" />
            <span>4. Pengaturan &amp; Diagnostik Server</span>
          </button>
        </div>
      </section>

      {/* TAB 1: REKAP NILAI & VERIFIKASI SEGEL */}
      {activeTab === 'recap' && (
        <div className="space-y-5">
          <section className="mc-panel p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 flex-1">
                <div className="relative flex-1 min-w-[200px] max-w-sm">
                  <Search className="w-4 h-4 text-[#524d42] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama siswa atau kode segel MP11..."
                    className="mc-input w-full pl-9 py-1.5 text-xs sm:text-sm"
                  />
                </div>
                <select
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  className="mc-input py-1.5 text-xs sm:text-sm"
                >
                  <option value="ALL">Semua {subjects.length} Mata Pelajaran</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleExportCsv}
                className="mc-btn mc-btn-emerald px-3.5 py-2 text-xs"
              >
                <Download className="w-4 h-4" />
                <span>Ekspor CSV ({filteredSubmissions.length})</span>
              </button>
            </div>

            {filteredSubmissions.length === 0 ? (
              <div className="mc-panel-subtle p-6 text-center text-xs sm:text-sm text-[#524d42]">
                Belum ada rekaman hasil ujian yang sesuai filter.
              </div>
            ) : (
              <div className="overflow-x-auto border-2 border-[#181a1f]">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-[#1e2128] text-[#ffd84d]">
                      <th className="p-2.5 border-r border-[#353b47]">Siswa</th>
                      <th className="p-2.5 border-r border-[#353b47]">Mapel</th>
                      <th className="p-2.5 border-r border-[#353b47]">Nilai</th>
                      <th className="p-2.5 border-r border-[#353b47]">Pelanggaran</th>
                      <th className="p-2.5 border-r border-[#353b47]">Segel SHA-256</th>
                      <th className="p-2.5">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSubmissions.map((sub, i) => (
                      <tr
                        key={sub.sessionId}
                        className={i % 2 === 0 ? 'bg-[#ffffff]' : 'bg-[#eae4d6]'}
                      >
                        <td className="p-2.5 border-t border-r border-[#b8ae97]">
                          <div className="font-bold text-[#181a1f]">{sub.studentName}</div>
                          <div className="font-mono text-[10px] text-[#524d42]">
                            #{sub.attemptNumber} ·{' '}
                            {new Date(sub.submittedAt).toLocaleString('id-ID')}
                          </div>
                        </td>
                        <td className="p-2.5 border-t border-r border-[#b8ae97]">
                          <div className="font-semibold">{sub.subjectName}</div>
                          <div className="text-[10px] text-[#524d42]">
                            {sub.correctCount}/{sub.totalQuestions} benar ·{' '}
                            {sub.mode === 'full' ? 'Full' : 'Cepat'}
                          </div>
                        </td>
                        <td className="p-2.5 border-t border-r border-[#b8ae97] font-mono font-bold text-sm">
                          <span
                            className={
                              sub.score >= 80
                                ? 'text-[#2f7a24]'
                                : sub.score >= 65
                                  ? 'text-[#9c6f09]'
                                  : 'text-[#a31f24]'
                            }
                          >
                            {sub.score}
                          </span>
                        </td>
                        <td className="p-2.5 border-t border-r border-[#b8ae97]">
                          <span
                            className={`font-mono font-bold ${
                              sub.violationCount === 0 ? 'text-[#2f7a24]' : 'text-[#a31f24]'
                            }`}
                          >
                            {sub.violationCount}
                          </span>
                          {sub.violationCount > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedViolationsId((prev) =>
                                  prev === sub.sessionId ? null : sub.sessionId
                                )
                              }
                              className="ml-2 underline text-[#1f4896] cursor-pointer"
                            >
                              {expandedViolationsId === sub.sessionId ? 'Tutup' : 'Log'}
                            </button>
                          )}
                          {expandedViolationsId === sub.sessionId && (
                            <div className="mt-1.5 p-2 bg-[#fce0dd] border border-[#a31f24] text-[10px] space-y-0.5">
                              {sub.violations.map((v) => (
                                <div key={v.id}>
                                  • {v.label} ({new Date(v.timestamp).toLocaleTimeString('id-ID')})
                                </div>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="p-2.5 border-t border-r border-[#b8ae97] font-mono text-[11px] text-[#1f4896]">
                          <div>{sub.sealCode}</div>
                          {sub.serverAuthSig && (
                            <div className="text-[10px] text-[#2f6c1e]">{sub.serverAuthSig}</div>
                          )}
                        </td>
                        <td className="p-2.5 border-t border-[#b8ae97]">
                          <button
                            type="button"
                            onClick={() => {
                              mcSound.click();
                              setVerifyForm({
                                sessionId: sub.sessionId,
                                studentName: sub.studentName,
                                subjectId: sub.subjectId,
                                score: String(sub.score),
                                correctCount: String(sub.correctCount),
                                totalQuestions: String(sub.totalQuestions),
                                attemptNumber: String(sub.attemptNumber),
                                violationCount: String(sub.violationCount),
                                submittedAt: sub.submittedAt,
                                sealCode: sub.sealCode,
                                serverAuthSig: sub.serverAuthSig || '',
                              });
                            }}
                            className="mc-btn mc-btn-stone px-2 py-1 text-[10px]"
                          >
                            Uji Segel
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* SHA-256 Seal Verifier */}
          <section className="mc-panel p-5 space-y-4">
            <div>
              <h2 className="font-display font-extrabold text-base sm:text-lg text-[#181a1f]">
                Verifikator Segel Kriptografi Kartu PNG (Anti-Edit AI)
              </h2>
              <p className="text-xs text-[#524d42]">
                Masukkan data yang tertera pada kartu bukti PNG kiriman siswa (atau klik tombol &quot;Uji Segel&quot; pada tabel di atas) untuk memastikan angka nilai tidak diubah secara manual.
              </p>
            </div>

            <form onSubmit={handleVerifySeal} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input
                type="text"
                placeholder="ID Sesi (UUID)"
                value={verifyForm.sessionId}
                onChange={(e) => setVerifyForm((p) => ({ ...p, sessionId: e.target.value }))}
                className="mc-input text-xs"
                required
              />
              <input
                type="text"
                placeholder="Nama Siswa"
                value={verifyForm.studentName}
                onChange={(e) => setVerifyForm((p) => ({ ...p, studentName: e.target.value }))}
                className="mc-input text-xs"
                required
              />
              <select
                value={verifyForm.subjectId}
                onChange={(e) => setVerifyForm((p) => ({ ...p, subjectId: e.target.value }))}
                className="mc-input text-xs"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.shortName}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Nilai"
                value={verifyForm.score}
                onChange={(e) => setVerifyForm((p) => ({ ...p, score: e.target.value }))}
                className="mc-input text-xs"
                required
              />
              <input
                type="number"
                placeholder="Benar"
                value={verifyForm.correctCount}
                onChange={(e) => setVerifyForm((p) => ({ ...p, correctCount: e.target.value }))}
                className="mc-input text-xs"
                required
              />
              <input
                type="number"
                placeholder="Total Soal"
                value={verifyForm.totalQuestions}
                onChange={(e) => setVerifyForm((p) => ({ ...p, totalQuestions: e.target.value }))}
                className="mc-input text-xs"
                required
              />
              <input
                type="number"
                placeholder="Percobaan Ke"
                value={verifyForm.attemptNumber}
                onChange={(e) => setVerifyForm((p) => ({ ...p, attemptNumber: e.target.value }))}
                className="mc-input text-xs"
                required
              />
              <input
                type="number"
                placeholder="Pelanggaran"
                value={verifyForm.violationCount}
                onChange={(e) => setVerifyForm((p) => ({ ...p, violationCount: e.target.value }))}
                className="mc-input text-xs"
                required
              />
              <input
                type="text"
                placeholder="ISO Timestamp Submit"
                value={verifyForm.submittedAt}
                onChange={(e) => setVerifyForm((p) => ({ ...p, submittedAt: e.target.value }))}
                className="mc-input text-xs"
                required
              />
              <input
                type="text"
                placeholder="Kode Segel (MP11-...)"
                value={verifyForm.sealCode}
                onChange={(e) => setVerifyForm((p) => ({ ...p, sealCode: e.target.value }))}
                className="mc-input text-xs font-mono"
                required
              />
              <input
                type="text"
                placeholder="Tanda Tangan Server (SRV-..., opsional)"
                value={verifyForm.serverAuthSig}
                onChange={(e) => setVerifyForm((p) => ({ ...p, serverAuthSig: e.target.value }))}
                className="mc-input text-xs font-mono sm:col-span-2"
              />

              <div className="sm:col-span-2 lg:col-span-5 flex flex-wrap items-center justify-between gap-3">
                <button type="submit" className="mc-btn mc-btn-dark px-4 py-2 text-xs">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verifikasi Kecocokan SHA-256</span>
                </button>

                {verifyResult && (
                  <div
                    className={`px-3 py-2 border-2 text-xs font-bold flex items-center gap-2 ${
                      verifyResult.valid
                        ? 'bg-[#d9f0d2] border-[#2f6c1e] text-[#1d4d12]'
                        : 'bg-[#fce0dd] border-[#a31f24] text-[#8a171b]'
                    }`}
                  >
                    {verifyResult.valid ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{verifyResult.message}</span>
                  </div>
                )}
              </div>
            </form>
          </section>
        </div>
      )}

      {/* TAB 2: PETA SOAL & PEMBAHASAN */}
      {activeTab === 'questions' && activeMapSubject && (
        <section className="mc-panel p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <select
              value={mapSubjectId}
              onChange={(e) => {
                setMapSubjectId(e.target.value);
                setMapChapterId('ALL');
              }}
              className="mc-input text-xs sm:text-sm"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.questions.length} Soal)
                </option>
              ))}
            </select>

            <select
              value={mapChapterId}
              onChange={(e) => setMapChapterId(e.target.value)}
              className="mc-input text-xs sm:text-sm"
            >
              <option value="ALL">Semua Bab ({activeMapSubject.questions.length} Soal)</option>
              {activeMapSubject.chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  Bab {ch.number}: {ch.title}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={mapKeyword}
              onChange={(e) => setMapKeyword(e.target.value)}
              placeholder="Cari kata kunci soal atau pembahasan..."
              className="mc-input text-xs sm:text-sm"
            />
          </div>

          <div className="space-y-4">
            {filteredMapQuestions.map((q, idx) => (
              <div key={q.id} className="bg-[#fffdf8] border-2 border-[#3a352c] p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold bg-[#181a1f] text-[#ffd84d] px-2 py-0.5">
                    #{idx + 1} · {q.id.toUpperCase()}
                  </span>
                  <span className="font-mono text-xs text-[#3b8526] font-bold">
                    {q.chapterTitle}
                  </span>
                </div>

                {q.questionTable && <QuestionTableGraphic table={q.questionTable} compact />}

                <div className="font-display font-bold text-sm text-[#181a1f]">
                  {q.prompt}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                  {q.options.map((opt, oIdx) => (
                    <div
                      key={oIdx}
                      className={`p-2 border-2 ${
                        oIdx === q.correctIndex
                          ? 'bg-[#d9f0d2] border-[#2f6c1e] text-[#1d4d12] font-bold'
                          : 'bg-[#f4f1ea] border-[#c8beaa] text-[#3a352c]'
                      }`}
                    >
                      <span className="font-mono font-bold mr-1.5">
                        {['A', 'B', 'C', 'D'][oIdx]}.
                      </span>
                      {opt}
                      {oIdx === q.correctIndex && (
                        <span className="font-mono text-[10px] ml-2">[KUNCI BENAR]</span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="bg-[#eae4d6] border border-[#7f7460] p-2.5 text-xs text-[#181a1f]">
                  <strong>Pembahasan: </strong>
                  {q.explanation}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: SINKRON GOOGLE DRIVE & SHEETS */}
      {activeTab === 'drive' && (
        <div className="space-y-5">
          {/* Option C: Client-side Google Workspace OAuth */}
          <section className="mc-panel p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#c8beaa] pb-3">
              <div>
                <div className="font-mono text-xs font-bold text-[#1f4896]">
                  METODE 1 (PALING PRAKTIS): MASUK AKUN GOOGLE GURU
                </div>
                <h2 className="font-display font-extrabold text-lg text-[#181a1f]">
                  Sinkron Langsung ke Google Drive &amp; Spreadsheet Pribadi Guru
                </h2>
              </div>

              {!googleUser || !hasGoogleToken ? (
                <button
                  type="button"
                  onClick={async () => {
                    mcSound.click();
                    setDriveLoading(true);
                    setDriveStatusMsg(null);
                    try {
                      const res = await signInWithGoogleWorkspace();
                      setGoogleUser(res.user);
                      setHasGoogleToken(true);
                      setDriveStatusMsg(
                        `Berhasil terhubung sebagai ${res.user.email || res.user.displayName}.`
                      );
                    } catch (err) {
                      setDriveStatusMsg(
                        err instanceof Error ? err.message : 'Gagal masuk ke akun Google.'
                      );
                    } finally {
                      setDriveLoading(false);
                    }
                  }}
                  disabled={driveLoading}
                  className="gsi-material-button"
                >
                  <div className="gsi-material-button-content-wrapper">
                    <div className="gsi-material-button-icon">
                      <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                      </svg>
                    </div>
                    <span>Sign in with Google</span>
                  </div>
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs bg-[#d9f0d2] border-2 border-[#2f6c1e] px-2.5 py-1 text-[#1d4d12]">
                    {googleUser.email || googleUser.displayName}
                  </span>
                  <button
                    type="button"
                    onClick={async () => {
                      mcSound.click();
                      await signOutGoogleWorkspace();
                      setGoogleUser(null);
                      setHasGoogleToken(false);
                    }}
                    className="mc-btn mc-btn-stone px-2.5 py-1 text-xs"
                  >
                    Putuskan Akun
                  </button>
                </div>
              )}
            </div>

            <p className="text-xs sm:text-sm text-[#3a352c]">
              Otomatis membuat folder <strong>SAS Pintar Kelas 11 IPS - MauPintar</strong> di Google Drive Guru dan menyusun spreadsheet per mata pelajaran yang terurut A–Z berdasarkan nama siswa.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={!hasGoogleToken || driveLoading || mergedSubmissions.length === 0}
                onClick={async () => {
                  mcSound.click();
                  setDriveLoading(true);
                  setDriveStatusMsg(null);
                  try {
                    const out = await syncSubmissionsToGoogleDriveClient(mergedSubmissions);
                    mcSound.submitSuccess();
                    setDriveStatusMsg(
                      `Berhasil menyinkronkan ${out.syncedSheets} spreadsheet (${out.totalRows} baris) ke Google Drive Anda.`
                    );
                  } catch (err) {
                    mcSound.violation();
                    setDriveStatusMsg(
                      err instanceof Error ? err.message : 'Gagal menyinkronkan ke Drive.'
                    );
                  } finally {
                    setDriveLoading(false);
                  }
                }}
                className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm"
              >
                <CloudUpload className="w-4 h-4" />
                <span>Sinkron Langsung via Akun Google ({mergedSubmissions.length} Data)</span>
              </button>
            </div>
          </section>

          {/* Option A & B: Apps Script Web App + Service Account Server Sync */}
          <section className="mc-panel p-5 space-y-4">
            <div className="font-mono text-xs font-bold text-[#3b8526]">
              METODE 2 &amp; 3: GOOGLE APPS SCRIPT WEB APP / SERVICE ACCOUNT SERVER
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                value={appsScriptUrl}
                onChange={(e) => setAppsScriptUrl(e.target.value)}
                placeholder="Tempel URL Web App Google Apps Script (https://script.google.com/macros/s/.../exec)"
                className="mc-input flex-1 text-xs sm:text-sm"
              />
              <button
                type="button"
                disabled={driveLoading || mergedSubmissions.length === 0}
                onClick={async () => {
                  mcSound.click();
                  setDriveLoading(true);
                  setDriveStatusMsg(null);
                  try {
                    const res = await fetch('/api/drive/sync', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${teacherToken}`,
                      },
                      body: JSON.stringify({
                        appsScriptUrl: appsScriptUrl.trim() || undefined,
                        submissions: mergedSubmissions,
                      }),
                    });
                    const data = (await res.json()) as {
                      ok?: boolean;
                      message?: string;
                      error?: string;
                    };
                    if (!res.ok || !data.ok) {
                      mcSound.violation();
                      setDriveStatusMsg(data.error || 'Sinkronisasi server gagal.');
                    } else {
                      mcSound.submitSuccess();
                      setDriveStatusMsg(data.message || 'Sinkronisasi server berhasil.');
                    }
                  } catch {
                    setDriveStatusMsg('Gagal terhubung ke endpoint /api/drive/sync.');
                  } finally {
                    setDriveLoading(false);
                  }
                }}
                className="mc-btn mc-btn-gold px-4 py-2 text-xs sm:text-sm shrink-0"
              >
                <CloudUpload className="w-4 h-4" />
                <span>Sinkron via Server</span>
              </button>
            </div>

            {driveStatusMsg && (
              <div className="mc-slot p-3 text-xs font-semibold text-[#ffd84d]">
                {driveStatusMsg}
              </div>
            )}

            <div className="space-y-2 pt-2 border-t border-[#c8beaa]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display font-bold text-xs sm:text-sm text-[#181a1f]">
                  Templat Kode Google Apps Script (.gs) Siap Pakai
                </span>
                <button
                  type="button"
                  onClick={() => {
                    mcSound.click();
                    navigator.clipboard?.writeText(APPS_SCRIPT_TEMPLATE);
                    setCopiedScript(true);
                    setTimeout(() => setCopiedScript(false), 2500);
                  }}
                  className="mc-btn mc-btn-stone px-3 py-1 text-xs"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedScript ? 'Tersalin!' : 'Salin Kode Apps Script'}</span>
                </button>
              </div>
              <pre className="bg-[#181a1f] text-[#d9f0d2] p-3 text-[11px] font-mono overflow-x-auto max-h-56 border-2 border-[#0e1014]">
                {APPS_SCRIPT_TEMPLATE}
              </pre>
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: DIAGNOSTIK SERVER */}
      {activeTab === 'diagnostics' && (
        <section className="mc-panel p-5 space-y-4">
          <h2 className="font-display font-extrabold text-lg text-[#181a1f]">
            Status Konfigurasi &amp; Diagnostik Server
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="mc-slot p-4">
              <div className="font-mono text-[11px] text-[#9ea7b8]">GEMINI ASSISTANT</div>
              <div className="font-mono font-bold text-lg mt-1 text-[#ffd84d]">
                {serverStatus?.geminiConfigured ? 'AKTIF (SERVER)' : 'OFFLINE / FALLBACK'}
              </div>
            </div>
            <div className="mc-slot p-4">
              <div className="font-mono text-[11px] text-[#9ea7b8]">SERVICE ACCOUNT DRIVE</div>
              <div className="font-mono font-bold text-lg mt-1 text-[#ffd84d]">
                {serverStatus?.serviceAccountConfigured ? 'TERKONFIGURASI' : 'BELUM DISET'}
              </div>
            </div>
            <div className="mc-slot p-4">
              <div className="font-mono text-[11px] text-[#9ea7b8]">APPS SCRIPT ENV</div>
              <div className="font-mono font-bold text-lg mt-1 text-[#ffd84d]">
                {serverStatus?.appsScriptConfigured ? 'TERKONFIGURASI' : 'OPSIONAL URL'}
              </div>
            </div>
            <div className="mc-slot p-4">
              <div className="font-mono text-[11px] text-[#9ea7b8]">DATA TERSIMPAN</div>
              <div className="font-mono font-bold text-lg mt-1 text-[#5ee048]">
                {serverStatus?.submissionCount ?? mergedSubmissions.length} Rekap
              </div>
            </div>
          </div>

          {serverStatus?.storagePath && (
            <div className="mc-panel-subtle p-3 font-mono text-xs text-[#3a352c]">
              Lokasi Penyimpanan JSON Persisten: {serverStatus.storagePath}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={async () => {
                mcSound.click();
                const res = await fetch('/api/drive/test', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${teacherToken}`,
                  },
                  body: JSON.stringify({ appsScriptUrl: appsScriptUrl.trim() || undefined }),
                });
                const data = (await res.json()) as { message?: string; error?: string };
                setDriveStatusMsg(data.message || data.error || 'Tes selesai.');
              }}
              className="mc-btn mc-btn-dark px-4 py-2 text-xs"
            >
              <Server className="w-4 h-4" />
              <span>Uji Koneksi Sinkron Drive</span>
            </button>
          </div>

          {driveStatusMsg && (
            <div className="mc-slot p-3 text-xs text-[#ffd84d]">{driveStatusMsg}</div>
          )}
        </section>
      )}
    </div>
  );
}
