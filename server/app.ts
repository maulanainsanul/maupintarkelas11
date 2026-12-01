import {
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';
import express, { type NextFunction, type Request, type Response } from 'express';
import { google } from 'googleapis';
import { SUBJECTS, getSubjectById } from '../src/data/subjects';
import type { ExamSubmission, ReadinessStatus, SubmittedAnswerDetail } from '../src/types';
import {
  buildCanonicalSealInput,
  generateSecuritySeal,
  verifySecuritySeal,
} from '../src/utils/securitySeal';

const PRIMARY_STORAGE = path.resolve(process.cwd(), 'data', 'submissions.json');
const FALLBACK_STORAGE = '/tmp/sas-pintar-submissions.json';
const DRIVE_FOLDER_NAME = 'SAS Pintar Kelas 11 IPS - MauPintar';

const AUTH_SECRET =
  process.env.TEACHER_AUTH_SECRET || randomBytes(32).toString('hex');
const PASSCODE_SALT = randomBytes(16).toString('hex');

function computeServerAuthSig(input: string): string {
  const hex = createHmac('sha256', AUTH_SECRET).update(input).digest('hex').toUpperCase();
  return `SRV-${hex.slice(0, 4)}-${hex.slice(4, 8)}-${hex.slice(8, 12)}`;
}

function getExpectedPasscode(): string {
  return process.env.TEACHER_PASSCODE || 'mausan9502';
}

function verifyPasscodeTimingSafe(candidate: string): boolean {
  const expected = getExpectedPasscode();
  const a = scryptSync(candidate, PASSCODE_SALT, 32);
  const b = scryptSync(expected, PASSCODE_SALT, 32);
  return timingSafeEqual(a, b);
}

function signTeacherToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + 12 * 60 * 60 * 1000; // 12 hours
  const payload = Buffer.from(
    JSON.stringify({ role: 'teacher', exp: expiresAt })
  ).toString('base64url');
  const sig = createHmac('sha256', AUTH_SECRET).update(payload).digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifyTeacherToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = createHmac('sha256', AUTH_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { role?: string; exp?: number };
    return decoded.role === 'teacher' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireTeacherAuth(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token || !verifyTeacherToken(token)) {
    res.status(401).json({ error: 'Sesi guru tidak valid atau sudah kedaluwarsa.' });
    return;
  }
  next();
}

function resolveStorageFile(): string {
  try {
    const dir = path.dirname(PRIMARY_STORAGE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(PRIMARY_STORAGE)) {
      fs.writeFileSync(PRIMARY_STORAGE, '[]', 'utf8');
    }
    fs.accessSync(PRIMARY_STORAGE, fs.constants.W_OK);
    return PRIMARY_STORAGE;
  } catch {
    if (!fs.existsSync(FALLBACK_STORAGE)) {
      fs.writeFileSync(FALLBACK_STORAGE, '[]', 'utf8');
    }
    return FALLBACK_STORAGE;
  }
}

function readSubmissions(): ExamSubmission[] {
  const file = resolveStorageFile();
  try {
    const raw = fs.readFileSync(file, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ExamSubmission[]) : [];
  } catch {
    return [];
  }
}

function writeSubmissions(items: ExamSubmission[]): string {
  const file = resolveStorageFile();
  fs.writeFileSync(file, JSON.stringify(items, null, 2), 'utf8');
  return file;
}

async function syncViaServiceAccount(
  submissions: ExamSubmission[]
): Promise<{ folderId: string; syncedSheets: number; totalRows: number }> {
  const rawJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!rawJson) {
    throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON belum diset di environment server.');
  }
  const credentials = JSON.parse(rawJson) as {
    client_email: string;
    private_key: string;
  };
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: [
      'https://www.googleapis.com/auth/drive.file',
      'https://www.googleapis.com/auth/spreadsheets',
    ],
  });

  const drive = google.drive({ version: 'v3', auth });
  const sheets = google.sheets({ version: 'v4', auth });

  // Find or create Drive folder
  const folderList = await drive.files.list({
    q: `name='${DRIVE_FOLDER_NAME}' and mimeType='application/vnd.google-apps.folder' and trashed=false`,
    fields: 'files(id, name)',
  });
  let folderId = folderList.data.files?.[0]?.id;
  if (!folderId) {
    const folderCreate = await drive.files.create({
      requestBody: {
        name: DRIVE_FOLDER_NAME,
        mimeType: 'application/vnd.google-apps.folder',
      },
      fields: 'id',
    });
    folderId = folderCreate.data.id || '';
  }

  const bySubject = new Map<string, ExamSubmission[]>();
  for (const sub of submissions) {
    const arr = bySubject.get(sub.subjectId) || [];
    arr.push(sub);
    bySubject.set(sub.subjectId, arr);
  }

  let syncedSheets = 0;
  let totalRows = 0;

  for (const [subjectId, rows] of bySubject.entries()) {
    const subjectName = rows[0]?.subjectName || subjectId;
    const title = `Rekap SAS 11 IPS - ${subjectName}`;
    const safeTitle = title.replace(/'/g, "\\'");
    const fileList = await drive.files.list({
      q: `name='${safeTitle}' and '${folderId}' in parents and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`,
      fields: 'files(id, name)',
    });
    let spreadsheetId = fileList.data.files?.[0]?.id;
    if (!spreadsheetId) {
      const created = await drive.files.create({
        requestBody: {
          name: title,
          mimeType: 'application/vnd.google-apps.spreadsheet',
          parents: [folderId],
        },
        fields: 'id',
      });
      spreadsheetId = created.data.id || '';
    }

    const meta = await sheets.spreadsheets.get({
      spreadsheetId,
      fields: 'sheets.properties.title',
    });
    const tabTitle = meta.data.sheets?.[0]?.properties?.title || 'Sheet1';

    const sorted = [...rows].sort((a, b) => {
      const cmp = a.studentName.localeCompare(b.studentName, 'id');
      return cmp !== 0 ? cmp : a.attemptNumber - b.attemptNumber;
    });

    const values: (string | number)[][] = [
      [
        'Nama Siswa',
        'Jenjang',
        'Mata Pelajaran',
        'Mode',
        'Percobaan Ke',
        'Nilai',
        'Benar',
        'Salah',
        'Total Soal',
        'Durasi (Detik)',
        'Pelanggaran',
        'Status Kesiapan',
        'Kode Segel SHA-256',
        'Waktu Submit',
      ],
      ...sorted.map((s) => [
        s.studentName,
        s.gradeLabel,
        s.subjectName,
        s.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat',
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
      ]),
    ];

    await sheets.spreadsheets.values.clear({
      spreadsheetId,
      range: `'${tabTitle}'!A1:N${values.length + 10}`,
    });

    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `'${tabTitle}'!A1`,
      valueInputOption: 'USER_ENTERED',
      requestBody: { values },
    });

    syncedSheets += 1;
    totalRows += sorted.length;
  }

  return { folderId, syncedSheets, totalRows };
}

export function createApp() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      app: 'SAS Pintar - MauPintar Bimbingan Belajar',
      grade: 'Kelas 11 IPS',
      totalSubjects: SUBJECTS.length,
    });
  });

  app.post('/api/submit-exam', async (req, res) => {
    try {
      const body = req.body as Partial<ExamSubmission>;
      if (
        !body ||
        typeof body.sessionId !== 'string' ||
        typeof body.studentName !== 'string' ||
        typeof body.subjectId !== 'string' ||
        typeof body.submittedAt !== 'string'
      ) {
        res.status(400).json({ error: 'Payload pengumpulan ujian tidak lengkap.' });
        return;
      }

      const subject = getSubjectById(body.subjectId);
      if (!subject) {
        res.status(400).json({ error: 'Mata pelajaran tidak valid.' });
        return;
      }

      const mode: 'full' | 'quick' = body.mode === 'quick' ? 'quick' : 'full';
      const submittedAnswers = Array.isArray(body.answers) ? body.answers : [];
      const violations = Array.isArray(body.violations) ? body.violations : [];
      const questionById = new Map(subject.questions.map((q) => [q.id, q]));

      // Re-grade authoritatively against the official question bank on server
      let correctCount = 0;
      const seenQuestionIds = new Set<string>();
      const authoritativeAnswers: SubmittedAnswerDetail[] = [];

      for (const ans of submittedAnswers) {
        if (!ans || typeof ans.questionId !== 'string' || seenQuestionIds.has(ans.questionId)) {
          continue;
        }
        const official = questionById.get(ans.questionId);
        if (!official) continue;
        seenQuestionIds.add(ans.questionId);

        const selectedIndex =
          typeof ans.selectedIndex === 'number' &&
          ans.selectedIndex >= 0 &&
          ans.selectedIndex <= 3
            ? ans.selectedIndex
            : null;
        const isCorrect = selectedIndex !== null && selectedIndex === official.correctIndex;
        if (isCorrect) correctCount += 1;

        authoritativeAnswers.push({
          questionId: official.id,
          chapterTitle: official.chapterTitle,
          prompt: official.prompt,
          questionTable: official.questionTable,
          options: [...official.options],
          selectedIndex,
          correctIndex: official.correctIndex,
          isCorrect,
          explanation: official.explanation,
        });
      }

      const totalQuestions = authoritativeAnswers.length || (mode === 'quick' ? 10 : subject.questions.length);
      const wrongCount = Math.max(0, totalQuestions - correctCount);
      const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
      const violationCount = violations.length;
      const attemptNumber = Math.max(1, Math.floor(Number(body.attemptNumber ?? 1)));
      const durationSeconds = Math.max(1, Math.floor(Number(body.durationSeconds ?? 1)));
      const cleanStudentName = body.studentName.trim().slice(0, 120);

      const readiness: ReadinessStatus =
        score >= 80 && violationCount === 0
          ? 'Sudah Siap Ujian Besok'
          : score >= 65
            ? 'Nilai Cukup, Jaga Kejujuran Besok'
            : 'Harus Belajar Lagi';

      const sealPayload = {
        sessionId: body.sessionId,
        studentName: cleanStudentName,
        subjectId: subject.id,
        score,
        correctCount,
        totalQuestions,
        attemptNumber,
        violationCount,
        submittedAt: body.submittedAt,
      };
      const { sealCode, sealHash } = await generateSecuritySeal(sealPayload);
      const serverAuthSig = computeServerAuthSig(buildCanonicalSealInput(sealPayload));

      const record: ExamSubmission = {
        sessionId: body.sessionId,
        studentName: cleanStudentName,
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
        violations,
        readiness,
        submittedAt: body.submittedAt,
        sealCode,
        sealHash,
        serverAuthSig,
        answers: authoritativeAnswers,
      };

      const existing = readSubmissions().filter(
        (item) => item.sessionId !== record.sessionId
      );
      existing.unshift(record);
      writeSubmissions(existing.slice(0, 500));

      res.json({ ok: true, submission: record });
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Gagal menyimpan hasil ujian.',
      });
    }
  });

  app.post('/api/teacher/login', (req, res) => {
    const passcode = String((req.body as { passcode?: string })?.passcode || '');
    if (!passcode || !verifyPasscodeTimingSafe(passcode)) {
      res.status(401).json({ error: 'Kode akses guru salah.' });
      return;
    }
    const { token, expiresAt } = signTeacherToken();
    res.json({ ok: true, token, expiresAt });
  });

  app.get('/api/teacher/status', requireTeacherAuth, (_req, res) => {
    const subs = readSubmissions();
    const storagePath = resolveStorageFile();
    res.json({
      ok: true,
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
      serviceAccountConfigured: Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_JSON),
      appsScriptConfigured: Boolean(process.env.GOOGLE_APPS_SCRIPT_URL),
      submissionCount: subs.length,
      storagePath,
    });
  });

  app.get('/api/submissions', requireTeacherAuth, (_req, res) => {
    const subs = readSubmissions();
    res.json({ ok: true, submissions: subs });
  });

  app.post('/api/teacher/verify-seal', requireTeacherAuth, async (req, res) => {
    try {
      const body = req.body as {
        sessionId: string;
        studentName: string;
        subjectId: string;
        score: number;
        correctCount: number;
        totalQuestions: number;
        attemptNumber: number;
        violationCount: number;
        submittedAt: string;
        sealCode: string;
        serverAuthSig?: string;
      };
      if (!body.sessionId || !body.studentName || !body.sealCode) {
        res.status(400).json({ error: 'Data verifikasi segel belum lengkap.' });
        return;
      }
      const result = await verifySecuritySeal(body, body.sealCode);
      const expectedServerSig = computeServerAuthSig(buildCanonicalSealInput(body));
      const serverSigMatch = body.serverAuthSig
        ? body.serverAuthSig.trim().toUpperCase() === expectedServerSig
        : true;
      res.json({
        ok: true,
        valid: result.valid && serverSigMatch,
        computedCode: result.computedCode,
        computedHash: result.computedHash,
        expectedServerSig,
        serverSigMatch,
      });
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Gagal memverifikasi segel.',
      });
    }
  });

  app.post('/api/drive/sync', requireTeacherAuth, async (req, res) => {
    try {
      const body = req.body as {
        appsScriptUrl?: string;
        submissions?: ExamSubmission[];
      };
      const items =
        Array.isArray(body.submissions) && body.submissions.length > 0
          ? body.submissions
          : readSubmissions();

      if (items.length === 0) {
        res.status(400).json({ error: 'Belum ada data hasil ujian untuk disinkronkan.' });
        return;
      }

      const scriptUrl = body.appsScriptUrl || process.env.GOOGLE_APPS_SCRIPT_URL;
      if (scriptUrl) {
        const resp = await fetch(scriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ submissions: items }),
        });
        const txt = await resp.text();
        let parsed: { ok?: boolean; syncedSheets?: number; totalRows?: number; error?: string } = {};
        try {
          parsed = JSON.parse(txt);
        } catch {
          parsed = { ok: resp.ok };
        }
        if (!resp.ok || parsed.ok === false) {
          res.status(502).json({
            error: parsed.error || `Apps Script merespons status ${resp.status}.`,
          });
          return;
        }
        res.json({
          ok: true,
          message: `Sinkron Apps Script berhasil (${parsed.syncedSheets ?? '?'} spreadsheet, ${parsed.totalRows ?? items.length} baris).`,
        });
        return;
      }

      if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
        const result = await syncViaServiceAccount(items);
        res.json({
          ok: true,
          message: `Sinkron Service Account berhasil (${result.syncedSheets} spreadsheet, ${result.totalRows} baris).`,
        });
        return;
      }

      res.status(400).json({
        error:
          'Isi URL Apps Script Web App atau gunakan tombol "Sign in with Google" di Metode 1.',
      });
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Sinkronisasi Drive gagal.',
      });
    }
  });

  app.post('/api/drive/test', requireTeacherAuth, async (req, res) => {
    const body = req.body as { appsScriptUrl?: string };
    const scriptUrl = body.appsScriptUrl || process.env.GOOGLE_APPS_SCRIPT_URL;
    if (scriptUrl) {
      try {
        const check = await fetch(scriptUrl, { method: 'GET' });
        res.json({
          ok: check.ok,
          message: check.ok
            ? `URL Apps Script dapat dijangkau (HTTP ${check.status}).`
            : `URL Apps Script merespons HTTP ${check.status}.`,
        });
        return;
      } catch (err) {
        res.status(502).json({
          error: err instanceof Error ? err.message : 'Gagal menghubungi URL Apps Script.',
        });
        return;
      }
    }
    if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
      res.json({
        ok: true,
        message: 'Kredensial Google Service Account terdeteksi siap digunakan di server.',
      });
      return;
    }
    res.json({
      ok: true,
      message:
        'Server siap. Gunakan "Sign in with Google" pada Tab 3 atau tempel URL Apps Script Web App.',
    });
  });

  app.post('/api/assistant', async (req, res) => {
    const body = req.body as {
      route?: string;
      subjectName?: string;
      chapterTitle?: string;
      message?: string;
    };

    const route = String(body.route || 'home');
    const message = String(body.message || '').trim();

    // Strict exam integrity rule: NEVER provide exam answers or hints during active exam
    if (route === 'exam') {
      res.json({
        reply:
          'Mode Pengawas Ujian aktif: Kak Pintar dilarang keras memberikan jawaban, pilihan benar, atau bocoran soal selama ujian berlangsung. Tarik napas, baca kembali kata kunci soal, dan selesaikan secara jujur!',
      });
      return;
    }

    if (!message) {
      res.status(400).json({ error: 'Pertanyaan tidak boleh kosong.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.json({
        reply: `Kak Pintar mencatat pertanyaanmu tentang ${body.subjectName || 'materi SAS Kelas 11 IPS'}. Saat ini kunci Gemini server belum aktif, silakan buka tab "Materi Inti" lalu perhatikan kotak Aturan Emas Bab dan Tabel Perbandingan untuk menemukan konsep kuncinya.`,
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        config: {
          systemInstruction:
            'Kamu adalah Kak Pintar, tutor bimbingan belajar MauPintar yang ramah dan tegas untuk siswa Kelas 11 SMA Jurusan IPS (Kurikulum Merdeka Fase F). Jelaskan konsep materi dengan bahasa Indonesia baku (EYD V) secara ringkas, terstruktur, dan mudah dipahami dalam maksimal 4 kalimat pendek.',
          temperature: 0.4,
        },
        contents: `Konteks halaman: ${route}. Mata pelajaran: ${body.subjectName || 'Umum 11 IPS'}. Bab: ${body.chapterTitle || '-'}.\nPertanyaan siswa: ${message}`,
      });
      const text = response.text?.trim();
      res.json({
        reply:
          text ||
          'Silakan pelajari poin bernomor dan Aturan Emas pada Materi Inti agar lebih siap menghadapi soal SAS.',
      });
    } catch {
      res.json({
        reply:
          'Layanan tutor AI sedang padat. Gunakan fitur "Rangkuman Kilat Poin Wajib Hafal" dan "Rumus & Aturan Inti" di halaman Materi Inti untuk belajar cepat.',
      });
    }
  });

  return app;
}
