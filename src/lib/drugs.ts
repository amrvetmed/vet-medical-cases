// بيانات الأدوية: الفهرس بيتحمّل وقت ما حد يفتح صفحة /drugs بس، والجرعات
// بتيجي من ملف تاني لوحده (public/data/drug-doses.json) عشان تتضاف من غير
// ما الفهرس أو الكود يتلمسوا.

export interface DrugIngredient {
  n: string;
  s: string;
}

export interface DrugProduct {
  id: string;
  t: string;
  g: DrugIngredient[];
  f: string;
  m: string;
}

export interface DrugForm {
  f: string;
  ar: string;
  n: number;
}

export interface DrugIndex {
  generated: string;
  source: { name: string; url: string; note: string };
  counts: { rowsInSource: number; products: number };
  forms: DrugForm[];
  makers: string[];
  items: DrugProduct[];
}

// الجرعة بتيجي هنا لما مصدر منشور ينص عليها، ومعاها سطر المصدر.
export interface DrugDose {
  text: string;
  mgPerKg?: string;
  source?: { title?: string; url?: string; caseId?: string };
}

export interface DrugDoseFile {
  updated?: string | null;
  doses?: Record<string, DrugDose>;
}

const BASE = import.meta.env.BASE_URL.replace(/\/?$/, "/");

export async function loadDrugIndex(): Promise<DrugIndex> {
  const res = await fetch(`${BASE}data/drugs-index.json`, { cache: "force-cache" });
  if (!res.ok) throw new Error(`drugs index ${res.status}`);
  return (await res.json()) as DrugIndex;
}

// ملف الجرعات اختياري: لو مش موجود أو فاضي، الصفحة بتعرض خانة فاضية
// بتقول إن مفيش جرعة مسجلة، ومش بتفشل.
export async function loadDrugDoses(): Promise<Record<string, DrugDose>> {
  try {
    const res = await fetch(`${BASE}data/drug-doses.json`, { cache: "no-cache" });
    if (!res.ok) return {};
    const data = (await res.json()) as DrugDoseFile;
    return data.doses ?? {};
  } catch {
    return {};
  }
}

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const EXTENDED_ARABIC_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

// تطبيع البحث: حروف عربية متكافئة، وشكل الأرقام، وعلامات الترقيم. المصدر
// إنجليزي بالكامل، فالتطبيع هنا بيخلّي الكتابة العربية ما تكسرش البحث،
// واللي بيفتح الباب بعد كده لأسماء عربية تتضاف في ملف لوحدها.
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[٠-٩]/g, (d) => ARABIC_DIGITS.indexOf(d) >= 0 ? String(ARABIC_DIGITS.indexOf(d)) : d)
    .replace(/[۰-۹]/g, (d) => EXTENDED_ARABIC_DIGITS.indexOf(d) >= 0 ? String(EXTENDED_ARABIC_DIGITS.indexOf(d)) : d)
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function searchKey(p: DrugProduct): string {
  return normalize(`${p.t} ${p.g.map((i) => i.n).join(" ")}`);
}

export function matchProducts(items: DrugProduct[], query: string, form: string): DrugProduct[] {
  const terms = normalize(query).split(" ").filter(Boolean);
  return items.filter((p) => {
    if (form && form !== "all" && p.f !== form) return false;
    if (!terms.length) return true;
    const key = searchKey(p);
    return terms.every((t) => key.includes(t));
  });
}

export function formLabel(forms: DrugForm[], form: string): string {
  return forms.find((x) => x.f === form)?.ar || form;
}
