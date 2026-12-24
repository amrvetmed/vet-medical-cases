// إجابات امتحان الكورس محفوظة على جهاز الطالب.
// قبل كده كانت في الذاكرة بس: لو الموبايل قفل الشاشة أو الطالب فتح لينك تاني،
// الإجابات كلها بتضيع ويبدأ من الأول. مفيش حساب ومفيش سيرفر — localStorage بس.
export type ExamAnswer = { picked: number; correct: number };
export type ExamRecord = {
  answers: Record<string, ExamAnswer>;
  best?: { score: number; total: number; at: number };
  // بذرة ترتيب الاختيارات لهذه المحاولة: ثابتة طول المحاولة، وبتتغير لما
  // الطالب يبدأ من جديد.
  seed?: string;
};

const KEY = 'vetmed:exam:v1';

type Store = Record<string, ExamRecord>;

function readAll(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Store) : {};
  } catch {
    return {};
  }
}

function writeAll(store: Store) {
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* التخزين ممتلئ أو مقفول؛ الامتحان بيفضل شغال في الذاكرة */
  }
}

export function loadExam(courseSlug: string): ExamRecord {
  const rec = readAll()[courseSlug];
  if (!rec || typeof rec !== 'object' || typeof rec.answers !== 'object') return { answers: {} };
  return { answers: { ...rec.answers }, best: rec.best, seed: rec.seed };
}

export function saveExam(courseSlug: string, rec: ExamRecord) {
  const store = readAll();
  store[courseSlug] = rec;
  writeAll(store);
}

export function clearExamAnswers(courseSlug: string, seed?: string) {
  const store = readAll();
  const prev = store[courseSlug];
  store[courseSlug] = { answers: {}, best: prev?.best, seed };
  writeAll(store);
}
