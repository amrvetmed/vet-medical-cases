import { addedIndex } from '@/data/added-index';
import { isSaved } from './app-store';

// «إيه اللي نزل جديد من آخر زيارة»: كل حاجة محلية على الجهاز، مفيش سيرفر
// ومفيش إشعارات. بنخزّن وقت آخر زيارة، ونقارنه بتاريخ ظهور كل عنصر على الموقع
// (src/data/added-index.ts، اللي بيتولد من تاريخ git نفسه).
//
// ملاحظة مهمة: التواريخ اللي في البيانات نفسها (تاريخ الحالة، سنة المقال) هي
// تاريخ المصدر أو الدراسة، مش تاريخ النشر، فما ينفعش نقارن بيها هنا.

const LAST_VISIT_KEY = 'vetmed:last-visit:v1';
// نقطة المقارنة بتتثبت أول ما التطبيق يفتح، وتفضل ثابتة طول الفتحة الواحدة.
// من غير كده أول صفحة بتفتح بتبلع الجديد كله، وباقي الصفحات تطلع من غير علامات.
const ANCHOR_KEY = 'vetmed:new-anchor:v1';

export type ContentKind = 'case' | 'article' | 'lesson' | 'tip';

export type NewContentSnapshot = {
  keys: Set<string>;
  counts: Record<ContentKind, number>;
  total: number;
  since: number | null;
};

function readLastVisit(): number | null {
  try {
    const raw = window.localStorage.getItem(LAST_VISIT_KEY);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}

function writeLastVisit(ts: number) {
  try {
    window.localStorage.setItem(LAST_VISIT_KEY, String(ts));
  } catch {
    /* التخزين ممكن يكون مقفول؛ الصفحة بتكمل عادي */
  }
}

function readAnchor(): number | null | undefined {
  try {
    const raw = window.sessionStorage.getItem(ANCHOR_KEY);
    if (raw === null) return undefined; // لسه ما اتثبتتش في الفتحة دي
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return undefined;
  }
}

function writeAnchor(ts: number | null) {
  try {
    window.sessionStorage.setItem(ANCHOR_KEY, ts === null ? '' : String(ts));
  } catch {
    /* التخزين ممكن يكون مقفول؛ الصفحة بتكمل عادي */
  }
}

function compute(): NewContentSnapshot {
  let since = readAnchor();
  if (since === undefined) {
    // أول صفحة في الفتحة دي: نقرا آخر زيارة، وبعدين نثبت النقطة ونحدّث آخر زيارة
    since = readLastVisit();
    writeAnchor(since);
    writeLastVisit(Date.now());
  }
  const keys = new Set<string>();
  const counts: Record<ContentKind, number> = { case: 0, article: 0, lesson: 0, tip: 0 };

  if (since !== null) {
    for (const [key, iso] of Object.entries(addedIndex)) {
      const added = Date.parse(iso);
      if (!Number.isFinite(added) || added <= since) continue;
      const sep = key.indexOf(':');
      const kind = key.slice(0, sep) as ContentKind;
      const id = key.slice(sep + 1);
      if (!(kind in counts)) continue;
      // اللي هو حافظه خلاص مش محتاج علامة «جديد» عليه
      if ((kind === 'case' || kind === 'lesson') && isSaved(kind, id.split('/').pop() ?? id)) continue;
      keys.add(key);
      counts[kind] += 1;
    }
  }

  return { keys, counts, total: keys.size, since };
}

let snapshot: NewContentSnapshot | null = null;

export function newContent(): NewContentSnapshot {
  if (!snapshot) snapshot = compute();
  return snapshot;
}

export function isNew(kind: ContentKind, id: string): boolean {
  return newContent().keys.has(`${kind}:${id}`);
}
