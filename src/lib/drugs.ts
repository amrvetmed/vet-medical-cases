// بيانات الأدوية: الفهرس بيتحمّل وقت ما حد يفتح صفحة /drugs بس، والجرعات
// بتيجي من ملف تاني لوحده (public/data/drug-doses.json) عشان تتضاف من غير
// ما الفهرس أو الكود يتلمسوا.
//
// الفهرس فيه مصدرين: القايمة القديمة (ECMI) وسجل هيئة الدواء المصرية (EDA).
// الملف اللي بيتحمّل مضغوط شوية (الشركات والأشكال بأرقام)، وبيتفك هنا مرة
// واحدة عند التحميل، فباقي الصفحة بتشتغل على الشكل العادي ده.

export interface DrugIngredient {
  n: string;
  s: string;
}

// سبب إن التركيز اللي المصدر كتبه مش سليم. الصفحة هي اللي بتكتب النص.
export type DrugSuspectReason = "zero" | "missing" | "implausible";

export interface DrugProduct {
  id: string;
  t: string;
  g: DrugIngredient[];
  f: string;
  m: string;
  // رقم الشركة في قايمة المصدر: بيفرّق بين شركتين اسمهم بيتسلّج لنفس الشكل.
  mi?: number;
  // مصدر الصف: القايمة القديمة أو سجل هيئة الدواء.
  src: "ecmi" | "eda";
  // التركيز في السجل مكسور (٠ جم/كجم أو فاضي). القيمة اللي معروضة هي اللي
  // المصدر كتبها بالحرف، مش تصحيح.
  suspect?: boolean;
  suspectReason?: DrugSuspectReason;
  // التركيب اللي سجل هيئة الدواء بيكتبه، لما يختلف عن التركيب اللي عندنا
  // للمنتج نفسه. بيتعرض جنب التركيب الأول، مش بدله.
  reg?: string;
}

export interface DrugForm {
  f: string;
  ar: string;
  n: number;
}

export interface DrugSource {
  id: "ecmi" | "eda";
  name: string;
  url: string;
  note: string;
  rows: number | null;
  products: number;
}

export interface DrugIndex {
  generated: string;
  sources: DrugSource[];
  counts: {
    products: number;
    bySource: Record<string, number>;
    suspectStrength: number;
  };
  forms: DrugForm[];
  makers: string[];
  items: DrugProduct[];
}

// الشكل اللي في الملف: الشركة والشكل الدوائي أرقام في makers وforms.
interface RawDrugItem {
  id: string;
  t: string;
  g: { n: string; s?: string }[];
  f: number;
  m: number;
  src: "ecmi" | "eda";
  suspect?: boolean;
  suspectReason?: DrugSuspectReason;
  reg?: string;
}

interface RawDrugIndex extends Omit<DrugIndex, "items"> {
  items: RawDrugItem[];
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

// الشبكة الأول، والنسخة المحفوظة بديل. كده أي رد بايظ ما يثبتش على الجهاز
// للأبد زي ما كان بيحصل مع force-cache، والأوفلاين بيفضل شغال من نفس النسخة
// اللي الـ service worker حفظها.
async function fetchJson(url: string): Promise<unknown> {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`http ${res.status}`);
    return await res.json();
  } catch (error) {
    if (typeof caches !== "undefined") {
      const hit = await caches.match(url);
      if (hit) return await hit.json();
    }
    throw error;
  }
}

export async function loadDrugIndex(): Promise<DrugIndex> {
  const raw = (await fetchJson(`${BASE}data/drugs-index.json`)) as RawDrugIndex;
  return {
    ...raw,
    items: raw.items.map((it) => ({
      id: it.id,
      t: it.t,
      g: it.g.map((i) => ({ n: i.n, s: i.s ?? "" })),
      f: raw.forms[it.f]?.f ?? "",
      m: raw.makers[it.m] ?? "",
      mi: it.m,
      src: it.src,
      ...(it.suspect ? { suspect: true, suspectReason: it.suspectReason ?? "missing" } : {}),
      ...(it.reg ? { reg: it.reg } : {}),
    })),
  };
}

// الشركات: مفتاح الشركة = اسمها مسلّج + رقمها في القايمة. الرقم لوحده مش كفاية
// (بيتغيّر لو القايمة اتعادت)، والاسم لوحده مش كفاية كمان (١٨ شركة في القايمة
// اسمهم بيتسلّج لنفس الشكل)، فالاتنين مع بعض بيدوا مفتاح ثابت ومش متكرر.
export function companySlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^\w\u0600-\u06FF]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function companyKey(name: string, makerIndex: number): string {
  return `${companySlug(name)}-${makerIndex}`;
}

export type DrugCompany = { key: string; name: string; makerIndex: number; count: number };

// قايمة الشركات بتتبني من المنتجات نفسها، فالأعداد دايمًا مطابقة للقايمة.
export function listCompanies(items: DrugProduct[]): DrugCompany[] {
  const map = new Map<number, DrugCompany>();
  for (const p of items) {
    const makerIndex = p.mi ?? -1;
    if (makerIndex < 0) continue;
    const found = map.get(makerIndex);
    if (found) {
      found.count += 1;
    } else {
      map.set(makerIndex, {
        key: companyKey(p.m, makerIndex),
        name: p.m,
        makerIndex,
        count: 1,
      });
    }
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, "en"));
}

export function findCompanyByKey(items: DrugProduct[], key: string): DrugCompany | null {
  const companies = listCompanies(items);
  const exact = companies.find((c) => c.key === key);
  if (exact) return exact;
  // لو الرقم في العنوان اتغيّر مع تحديث القايمة، بندور بالاسم المسلّج.
  const slug = key.replace(/-\d+$/, "");
  return companies.find((c) => companySlug(c.name) === slug) ?? null;
}

export function productsOfCompany(items: DrugProduct[], makerIndex: number): DrugProduct[] {
  return items.filter((p) => p.mi === makerIndex);
}

// حقول زيادة من صفحة المنتج في سجل هيئة الدواء (مدة الصلاحية، طريقة
// الاستخدام، العبوة، التخزين، الخواص، الأنواع المستهدفة، وحالات التسجيل
// والتسعير). الملف ده بيتحمّل في صفحة المنتج بس، مش مع فهرس الأدوية، عشان
// اللي بيفتح القايمة ما ينزّلوش.
export interface DrugDetailExtra {
  sl?: string;
  rt?: string;
  pk?: string;
  st?: string;
  ph?: string;
  sp?: string;
  rg?: string;
  mk?: string;
  ls?: string;
  ps?: string;
}

interface RawDrugDetails {
  s?: string[];
  products?: Record<string, Record<string, number>>;
}

// حقول السجل مقسومة ملف لكل حرف من أول حرف في رقم المنتج: صفحة المنتج
// بتجيب ملف الحرف بتاعها بس (حوالي ٢٠ كيلو مضغوط) بدل ما تجيب الكتالوج كله.
// كل حرف بيتحفظ في الذاكرة بعد أول تحميل، فالتنقل بين منتجات نفس الحرف مش
// بيعمل طلب تاني. ولو الملف مش موجود، الصفحة بتشتغل من غيره.
const detailLetters = new Map<string, Promise<RawDrugDetails | null>>();

function detailLetter(id: string): string {
  const first = (id || "").charAt(0).toLowerCase();
  return first >= "a" && first <= "z" ? first : "_";
}

function loadDetailLetter(letter: string): Promise<RawDrugDetails | null> {
  let pending = detailLetters.get(letter);
  if (!pending) {
    pending = fetchJson(`${BASE}data/drug-details/${letter}.json`)
      .then((raw) => raw as RawDrugDetails)
      .catch(() => null);
    detailLetters.set(letter, pending);
  }
  return pending;
}

export async function loadDrugDetailExtra(id: string): Promise<DrugDetailExtra | undefined> {
  if (!id) return undefined;
  const raw = await loadDetailLetter(detailLetter(id));
  const rec = raw?.products?.[id];
  if (!rec) return undefined;
  const strings = raw?.s ?? [];
  const fields: Record<string, string> = {};
  for (const [key, at] of Object.entries(rec)) {
    const value = strings[at];
    if (value) fields[key] = value;
  }
  return Object.keys(fields).length ? (fields as DrugDetailExtra) : undefined;
}

// ملف الجرعات اختياري: لو مش موجود أو فاضي، الصفحة بتعرض خانة فاضية
// بتقول إن مفيش جرعة مسجلة، ومش بتفشل.
export async function loadDrugDoses(): Promise<Record<string, DrugDose>> {
  try {
    const data = (await fetchJson(`${BASE}data/drug-doses.json`)) as DrugDoseFile;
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

// القايمة بقت ٥٦٠٠+ منتج، فمفتاح البحث بيتحسب مرة واحدة لكل منتج وبيتخزن،
// بدل ما يتحسب من الأول مع كل حرف بيكتبه المستخدم.
const keyCache = new WeakMap<DrugProduct, string>();

export function searchKey(p: DrugProduct): string {
  const cached = keyCache.get(p);
  if (cached !== undefined) return cached;
  const key = normalize(`${p.t} ${p.g.map((i) => i.n).join(" ")}`);
  keyCache.set(p, key);
  return key;
}

// الفلترة بفلتر الشكل وبفلتر الشركة (رقم الشركة في القايمة)، والبحث الحر
// فوقهم. company = null معناها كل الشركات.
export function matchProducts(
  items: DrugProduct[],
  query: string,
  form: string,
  company: number | null = null
): DrugProduct[] {
  const terms = normalize(query).split(" ").filter(Boolean);
  return items.filter((p) => {
    if (company !== null && p.mi !== company) return false;
    if (form && form !== "all" && p.f !== form) return false;
    if (!terms.length) return true;
    const key = searchKey(p);
    return terms.every((t) => key.includes(t));
  });
}

export function formLabel(forms: DrugForm[], form: string): string {
  return forms.find((x) => x.f === form)?.ar || form;
}

// نص سبب التركيز المكسور، زي ما السجل كتبه بالحرف.
export function suspectLabel(reason?: DrugSuspectReason): string {
  if (reason === "zero") return "السجل مكتوب فيه تركيز صفر";
  if (reason === "implausible") return "التركيز بالوحدات في السجل مش منطقي";
  return "مفيش تركيز رقمي في السجل";
}
