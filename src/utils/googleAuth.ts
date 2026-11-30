import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import type { ExamSubmission } from '../types';

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export const WORKSPACE_SCOPES = [
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/spreadsheets',
];

const provider = new GoogleAuthProvider();
WORKSPACE_SCOPES.forEach((scope) => provider.addScope(scope));

// In-memory only token cache (never localStorage/sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export function initGoogleWorkspaceAuth(
  onAuthChange: (user: User | null, hasToken: boolean) => void
): () => void {
  return onAuthStateChanged(auth, (user) => {
    if (!user) {
      cachedAccessToken = null;
      onAuthChange(null, false);
    } else if (!isSigningIn) {
      onAuthChange(user, Boolean(cachedAccessToken));
    }
  });
}

export async function signInWithGoogleWorkspace(): Promise<{
  user: User;
  accessToken: string;
}> {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Token akses Google Drive & Sheets tidak diterima dari jendela masuk.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export function getCachedGoogleAccessToken(): string | null {
  return cachedAccessToken;
}

export async function signOutGoogleWorkspace(): Promise<void> {
  cachedAccessToken = null;
  await signOut(auth);
}

const DRIVE_FOLDER_NAME = 'SAS Pintar Kelas 11 IPS - MauPintar';

async function findOrCreateFolder(accessToken: string, folderName: string): Promise<string> {
  const q = encodeURIComponent(
    `name='${folderName}' and mimeType='application/vnd.google-apps.folder' and trashed=false`
  );
  const searchRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!searchRes.ok) {
    throw new Error(`Gagal memeriksa folder Drive (${searchRes.status}).`);
  }
  const searchJson = (await searchRes.json()) as { files?: { id: string; name: string }[] };
  if (searchJson.files && searchJson.files.length > 0) {
    return searchJson.files[0].id;
  }

  const createRes = await fetch('https://www.googleapis.com/drive/v3/files', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: folderName,
      mimeType: 'application/vnd.google-apps.folder',
    }),
  });
  if (!createRes.ok) {
    throw new Error(`Gagal membuat folder Drive (${createRes.status}).`);
  }
  const created = (await createRes.json()) as { id: string };
  return created.id;
}

async function findOrCreateSpreadsheetInFolder(
  accessToken: string,
  folderId: string,
  title: string
): Promise<string> {
  const safeTitle = title.replace(/'/g, "\\'");
  const q = encodeURIComponent(
    `name='${safeTitle}' and '${folderId}' in parents and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`
  );
  const searchRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!searchRes.ok) {
    throw new Error(`Gagal mencari spreadsheet ${title} (${searchRes.status}).`);
  }
  const searchJson = (await searchRes.json()) as { files?: { id: string }[] };
  if (searchJson.files && searchJson.files.length > 0) {
    return searchJson.files[0].id;
  }

  const createFileRes = await fetch('https://www.googleapis.com/drive/v3/files', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: title,
      mimeType: 'application/vnd.google-apps.spreadsheet',
      parents: [folderId],
    }),
  });
  if (!createFileRes.ok) {
    throw new Error(`Gagal membuat spreadsheet ${title} (${createFileRes.status}).`);
  }
  const created = (await createFileRes.json()) as { id: string };
  return created.id;
}

export async function syncSubmissionsToGoogleDriveClient(
  submissions: ExamSubmission[]
): Promise<{ folderId: string; syncedSheets: number; totalRows: number }> {
  const accessToken = getCachedGoogleAccessToken();
  if (!accessToken) {
    throw new Error('Silakan masuk dengan akun Google Guru terlebih dahulu.');
  }

  const folderId = await findOrCreateFolder(accessToken, DRIVE_FOLDER_NAME);

  // Group by subjectId
  const bySubject = new Map<string, ExamSubmission[]>();
  for (const sub of submissions) {
    const arr = bySubject.get(sub.subjectId) || [];
    arr.push(sub);
    bySubject.set(sub.subjectId, arr);
  }

  let syncedSheets = 0;
  let totalRows = 0;

  for (const [subjectId, rows] of bySubject.entries()) {
    const subjectTitle = rows[0]?.subjectName || subjectId;
    const sheetName = `Rekap SAS 11 IPS - ${subjectTitle}`;
    const spreadsheetId = await findOrCreateSpreadsheetInFolder(accessToken, folderId, sheetName);

    // Fetch actual first sheet tab title (never hardcode "Sheet1")
    const metaRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=sheets.properties.title`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    if (!metaRes.ok) {
      throw new Error(`Gagal membaca tab spreadsheet ${sheetName}.`);
    }
    const metaJson = (await metaRes.json()) as {
      sheets?: { properties?: { title?: string } }[];
    };
    const tabTitle = metaJson.sheets?.[0]?.properties?.title || 'Sheet1';

    // Sort A-Z by studentName, then attemptNumber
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

    const range = encodeURIComponent(`'${tabTitle}'!A1:N${values.length + 5}`);
    await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:clear`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    const updateRange = encodeURIComponent(`'${tabTitle}'!A1`);
    const updateRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${updateRange}?valueInputOption=USER_ENTERED`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ values }),
      }
    );
    if (!updateRes.ok) {
      throw new Error(`Gagal menulis data ke ${sheetName}.`);
    }

    syncedSheets += 1;
    totalRows += sorted.length;
  }

  return { folderId, syncedSheets, totalRows };
}
