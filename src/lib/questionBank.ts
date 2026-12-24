// بنك الأسئلة: أسئلة الكورسات مجمّعة بالنوع وبالجهاز، والملف بيتحمّل وقت ما
// النوع يتختار بس (ملف لكل نوع)، مش مع الصفحة.
//
// الأسئلة والأجوبة هنا هي نفس أسئلة امتحانات الكورسات اللي على الموقع: نفس
// الصياغة، ونفس هاش الاختيار الصح، ونفس الشرح، وكل سؤال مربوط بالدرس اللي
// جه منه عشان اللي بيقرأ يرجع يتأكد منه.

const BASE = import.meta.env.BASE_URL.replace(/\/?$/, "/");

export interface BankQuestion {
  id: string;
  salt: string;
  prompt: string;
  options: string[];
  answerHash: string;
  explanationB64: string;
  lesson: string;
  lessonTitleAr: string;
  course: string;
}

export interface BankSystem {
  key: string;
  ar: string;
  questions: BankQuestion[];
}

export interface BankFile {
  species: string;
  speciesAr: string;
  updated: string;
  systems: BankSystem[];
}

export const BANK_SPECIES: { slug: string; ar: string }[] = [
  { slug: "cattle", ar: "الأبقار والجاموس" },
  { slug: "horses", ar: "الخيول" },
  { slug: "sheep-goats", ar: "الأغنام والماعز" },
  { slug: "pets", ar: "الكلاب والقطط" },
];

const cache = new Map<string, Promise<BankFile | null>>();

export function loadBank(species: string): Promise<BankFile | null> {
  let pending = cache.get(species);
  if (!pending) {
    pending = fetch(`${BASE}data/questions/${species}.json`)
      .then((res) => (res.ok ? (res.json() as Promise<BankFile>) : null))
      .catch(() => null);
    cache.set(species, pending);
  }
  return pending;
}

async function sha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// زي امتحان الكورس بالظبط: بنهاش كل اختيار ونقارنه بالهاش المحفوظ.
export async function correctIndex(q: BankQuestion): Promise<number> {
  const hashes = await Promise.all(q.options.map((_, i) => sha256Hex(`${q.salt}${q.id}${i}`)));
  return hashes.findIndex((h) => h === q.answerHash);
}

export function decodeExplanation(b64: string): string {
  try {
    const binary = atob(b64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return "";
  }
}

export function lessonHref(q: BankQuestion): string {
  const species = speciesOfCourse(q.course);
  return `/courses/${species}/${q.course}/${q.lesson}`;
}

export function speciesOfCourse(course: string): string {
  if (course === "horse-diseases") return "horses";
  if (course === "sheep-diseases") return "sheep-goats";
  if (course === "pets-diseases") return "pets";
  return "cattle";
}

// ---------------- الحفظ على الجهاز ----------------
// الجلسة بتتحفظ بعد كل سؤال، فلو الصفحة اتقفلت أو الجهاز اتعمله reload،
// الجلسة ترجع زي ما هي: نفس السؤال، ونفس اللي فات غلط ولسه بيرجع.

export interface BankSession {
  species: string;
  // بذرة ترتيب الاختيارات: ثابتة طول الجلسة، وبتتغير مع كل بداية جديدة.
  seed: string;
  system: string;
  queue: string[];
  index: number;
  wrong: string[];
  correct: string[];
  updated: number;
}

const STORE_KEY = "vetmed-bank-session-v1";

export function saveSession(s: BankSession) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(s));
  } catch {
    /* التخزين مش متاح: الجلسة بتكمل في الذاكرة */
  }
}

export function loadSession(): BankSession | null {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as BankSession;
    if (!s || !Array.isArray(s.queue) || typeof s.index !== "number") return null;
    return s;
  } catch {
    return null;
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(STORE_KEY);
  } catch {
    /* مفيش حاجة تتعمل */
  }
}
