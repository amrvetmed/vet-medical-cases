import signsIndex from '@/data/signs-index.json';
import vocabulary from '@/data/sign-vocabulary.json';

// منطق بحث الأعراض في مكان واحد، عشان صفحة الحالات (اللي فيها الفلتر دلوقتي)
// وأي صفحة تانية تستخدمه من غير ما يتكرر أو يختلف.
//
// البيانات كلها من src/data/signs-index.json، وده ملف بيتبني وقت البناء من نص
// الحالات نفسه (scripts/signs-index.mjs). مفيش نداء سيرفر، وبيشتغل من غير نت
// بعد أول زيارة لأنه جزء من الـ bundle اللي بيتكاش.

export type SignLine = { t: string; k: string[] };
export type IndexCase = {
  id: string;
  title: string;
  animal: string;
  animalAr: string;
  cat: string;
  signs: SignLine[];
};
export type SignTerm = { id: string; ar: string; en: string; group: string; aliases?: string[] };
export type SignGroup = { id: string; ar: string; en: string };

export const SIGN_CASES = signsIndex.cases as IndexCase[];
export const SIGN_TERMS = vocabulary.terms as SignTerm[];
export const SIGN_GROUPS = vocabulary.groups as SignGroup[];

const TERM_BY_ID = new Map(SIGN_TERMS.map((t) => [t.id, t]));
const CASE_BY_ID = new Map(SIGN_CASES.map((c) => [c.id, c]));

export function termById(id: string): SignTerm | undefined {
  return TERM_BY_ID.get(id);
}

export function caseById(id: string): IndexCase | undefined {
  return CASE_BY_ID.get(id);
}

// كل عَرَض ← مجموعة الحالات اللي نصها فيه.
const TERM_CASES = new Map<string, Set<string>>();
for (const c of SIGN_CASES) {
  for (const line of c.signs) {
    for (const id of line.k) {
      if (!TERM_CASES.has(id)) TERM_CASES.set(id, new Set());
      TERM_CASES.get(id)!.add(c.id);
    }
  }
}

export function casesForTerm(termId: string): Set<string> {
  return TERM_CASES.get(termId) ?? new Set<string>();
}

export function termCount(termId: string, animal = 'all'): number {
  const ids = TERM_CASES.get(termId);
  if (!ids) return 0;
  if (animal === 'all') return ids.size;
  let n = 0;
  for (const id of ids) if (CASE_BY_ID.get(id)?.animal === animal) n += 1;
  return n;
}

// الأعراض اللي بترجّع حالات فعلاً، مقسّمة بالجهاز، ومعاها عدد الحالات.
export function groupedTerms(animal = 'all'): { group: SignGroup; terms: SignTerm[] }[] {
  return SIGN_GROUPS.map((group) => ({
    group,
    terms: SIGN_TERMS.filter((t) => t.group === group.id && termCount(t.id, animal) > 0).sort(
      (a, b) => termCount(b.id, animal) - termCount(a.id, animal) || a.ar.localeCompare(b.ar, 'ar'),
    ),
  })).filter((g) => g.terms.length > 0);
}

export function termsWithCases(animal = 'all'): SignTerm[] {
  return SIGN_TERMS.filter((t) => termCount(t.id, animal) > 0);
}

// نفس التطبيع اللي في البحث السريع: تشكيل وألف ويا وتاء مربوطة.
export function normalizeSignText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const SEARCH_KEYS = SIGN_TERMS.map((t) => ({
  id: t.id,
  keys: [t.ar, t.en, ...(t.aliases ?? [])].map(normalizeSignText).filter(Boolean),
}));

export function matchTermIds(query: string): string[] {
  const q = normalizeSignText(query);
  if (!q) return [];
  return SEARCH_KEYS.filter(({ keys }) =>
    keys.some((k) => k === q || k.includes(q) || (q.length >= 4 && q.includes(k))),
  ).map((t) => t.id);
}

export function animalLabel(animal: string): string {
  const c = SIGN_CASES.find((x) => x.animal === animal);
  return c?.animalAr || animal;
}

export function animalsWithCases(): { key: string; label: string; count: number }[] {
  const seen = new Map<string, { key: string; label: string; count: number }>();
  for (const c of SIGN_CASES) {
    const key = c.animal || 'other';
    if (!seen.has(key)) seen.set(key, { key, label: c.animalAr || key, count: 0 });
    seen.get(key)!.count += 1;
  }
  return [...seen.values()].sort((a, b) => b.count - a.count);
}

export const SIGN_LINE_TOTAL = SIGN_CASES.reduce((n, c) => n + c.signs.length, 0);

// السطر اللي بيوصف الصفحة دي إيه وليه مش أكتر من كده.
export const SIGN_CAVEAT =
  'دي قايمة بالحالات المنشورة اللي نصها بيسجّل العَرَض ده، مش تشخيص ولا ترتيب لأمراض محتملة.';
