import type { Subject } from '../types';
import { pabpSubject } from './pabp';
import { pancasilaSubject } from './pancasila';
import { bindoSubject } from './bindo';
import { binggrisSubject } from './binggris';
import { binggrisLanjutSubject } from './binggrisLanjut';
import { bjawaSubject } from './bjawa';
import { matematikaSubject } from './matematika';
import { sejarahSubject } from './sejarah';
import { ekonomiSubject } from './ekonomi';
import { sosiologiSubject } from './sosiologi';
import { geografiSubject } from './geografi';
import { antropologiSubject } from './antropologi';
import { informatikaSubject } from './informatika';
import { senibudayaSubject } from './senibudaya';
import { pjokSubject } from './pjok';
import { pkwuSubject } from './pkwu';

export const SUBJECTS: Subject[] = [
  pabpSubject,
  pancasilaSubject,
  bindoSubject,
  binggrisSubject,
  binggrisLanjutSubject,
  bjawaSubject,
  matematikaSubject,
  sejarahSubject,
  ekonomiSubject,
  sosiologiSubject,
  geografiSubject,
  antropologiSubject,
  informatikaSubject,
  senibudayaSubject,
  pjokSubject,
  pkwuSubject,
];

export const SUBJECT_MAP: Record<string, Subject> = Object.fromEntries(
  SUBJECTS.map((subject) => [subject.id, subject])
);

export function getSubjectById(id: string): Subject | undefined {
  return SUBJECT_MAP[id];
}
