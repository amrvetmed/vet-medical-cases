// دمج سجل هيئة الدواء المصرية (EDA) على قايمة الأدوية الموجودة.
//
// بيقرا:
//   data-sources/eda-vet-register-2026-12-24.json  السحب الخام لتاب «Veterinary»
//   src/data/drugs.json                            الـ٩٤٣ منتج الموجودين (ECMI)
// وبيكتب:
//   src/data/drugs-eda.json                        المنتجات الجديدة + ملاحظات التسجيل
//
// القاعدة (كلام المستخدم): مفيش حذف ولا استبدال. القايمة القديمة تفضل زي ما
// هي، والسجل بيتضاف عليها. المتكرر بس هو اللي بيتشال، وبمعنى واحد: نفس الاسم
// التجاري + نفس الشركة. الاسم اللي مختلف بيفضل منتج تاني حتى لو نفس المادة
// الفعالة، ومفيش أي دمج بالمادة الفعالة.
//
// مطابقة الشركة: السجل بيكتب الاسم القانوني الكامل، والقايمة القديمة بتكتب
// الاسم المختصر (Pharma Swede / pharma swede - egypt). فبنتعامل معاهم كشركة
// واحدة لما الاسم المختصر يبقى جوه الاسم الكامل. مفيش مطابقة بالكلمة الأولى
// ولا بالتشابه، عشان ما ندمجش شركتين مختلفين.
//
// اللي مش بنلمسه: أي قيمة كتبها المصدر. التركيز المكسور (٠ جم/كجم، أو فاضي)
// بيفضل زي ما هو، والمنتج بيتعلّم عليه strengthSuspect، والصفحة بتعرضه
// «غير موثّق» بدل ما تخمّن رقم.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const ecmi = JSON.parse(readFileSync(path.join(root, "src/data/drugs.json"), "utf-8"));
const raw = JSON.parse(
  readFileSync(path.join(root, "data-sources/eda-vet-register-2026-12-24.json"), "utf-8"),
);

const norm = (s) =>
  String(s ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9%./]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
// نفس التطبيع من غير النقطة والشرطة، عشان «Adwia.» و«Adwia» يبقوا واحد.
const normSoft = (s) => norm(s).replace(/[.,/]/g, " ").replace(/\s+/g, " ").trim();

const compEcmi = (e) =>
  e.ingredients
    .map((i) => norm(`${i.n} ${i.s}`))
    .sort()
    .join(" ; ");
const compEda = (r) =>
  String(r.generics ?? "")
    .split(";")
    .map((s) => norm(s))
    .filter(Boolean)
    .sort()
    .join(" ; ");

// الأرقام بس: بيفرّق بين اختلاف ترتيب أو تنسيق (40.000 = 40) واختلاف حقيقي
// في التركيز (100 مجم/جم مقابل 84.8 مجم/جم).
const numbers = (s) =>
  (String(s).match(/\d+(?:\.\d+)?/g) || [])
    .map((x) => String(parseFloat(x)))
    .sort()
    .join(",");

const slug = (s) =>
  String(s ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

const usedIds = new Set(ecmi.map((e) => e.id));
const uniqueId = (base) => {
  const b = base || "product";
  if (!usedIds.has(b)) {
    usedIds.add(b);
    return b;
  }
  let i = 2;
  while (usedIds.has(`${b}-${i}`)) i += 1;
  usedIds.add(`${b}-${i}`);
  return `${b}-${i}`;
};

// فهرس القايمة القديمة بالاسم التجاري
const ecmiByName = new Map();
for (const e of ecmi) {
  const k = normSoft(e.tradeName);
  if (!ecmiByName.has(k)) ecmiByName.set(k, []);
  ecmiByName.get(k).push(e);
}

const sameCompany = (a, b) => {
  const x = normSoft(a);
  const y = normSoft(b);
  if (!x || !y) return null;
  if (x === y) return "exact";
  const short = x.length <= y.length ? x : y;
  const long = x.length <= y.length ? y : x;
  if (short.length >= 4 && long.includes(short)) return "short-name";
  return null;
};

// الصفوف اللي اتزحزحت أعمدتها في السحب: الشكل بيتقرا «View»، والشركة بتبقى
// في خانة التركيب. مش بنضيفها ومش بنصلّحها بالتخمين، بنبلّغ عنها بس.
const misaligned = raw.products.filter((r) => norm(r.dosage_form) === "view");
const rows = raw.products.filter((r) => norm(r.dosage_form) !== "view");

// المتكرر جوه السجل نفسه: نفس الاسم + نفس الشركة + نفس الشكل.
// (الاسم والشركة بس مش كفاية: Tylofort بودرة وحقن منتجين مختلفين فعلاً.)
const seenInRegister = new Map();
const registerRepeats = [];
const candidates = [];
for (const r of rows) {
  const k = [normSoft(r.trade_name), normSoft(r.applicant), norm(r.dosage_form)].join("|");
  const prev = seenInRegister.get(k);
  if (!prev) {
    seenInRegister.set(k, r);
    candidates.push(r);
    continue;
  }
  // بنسيب الصف السليم ونشيل المعلّم عليه لو الاتنين بنفس المفتاح
  if (prev.strength_suspect && !r.strength_suspect) {
    candidates[candidates.indexOf(prev)] = r;
    seenInRegister.set(k, r);
    registerRepeats.push({ trade_name: prev.trade_name, kept: r.generics, dropped: prev.generics });
  } else {
    registerRepeats.push({ trade_name: r.trade_name, kept: prev.generics, dropped: r.generics });
  }
}

const products = [];
const registerNotes = {}; // id منتج قديم → التركيب اللي السجل بيكتبه، لما يختلف
let mergedExact = 0;
let mergedShortName = 0;
let notesWritten = 0;

for (const r of candidates) {
  const byName = ecmiByName.get(normSoft(r.trade_name)) || [];
  let match = null;
  let how = null;
  for (const e of byName) {
    const k = sameCompany(e.manufacturer, r.applicant);
    if (k === "exact") {
      match = e;
      how = k;
      break;
    }
    if (k === "short-name" && !match) {
      match = e;
      how = k;
    }
  }

  if (match) {
    if (how === "exact") mergedExact += 1;
    else mergedShortName += 1;
    // لو السجل بيكتب تركيز مختلف فعلاً عن اللي عندنا، بنحفظ اللي السجل كتبه
    // عشان الصفحة تعرضه، بدل ما نختار واحد منهم من غير ما نقول.
    if (numbers(compEda(r)) !== numbers(compEcmi(match))) {
      registerNotes[match.id] = String(r.generics ?? "").trim();
      notesWritten += 1;
    }
    continue;
  }

  products.push({
    id: uniqueId(`${slug(r.trade_name)}-${slug(r.applicant)}`),
    tradeName: r.trade_name,
    // التركيب زي ما السجل كتبه بالحرف، في خانة الاسم، والتركيز جوّاه. مفيش
    // تقسيم ولا تصحيح: اللي بيتعرض هو نفس السطر اللي في السجل.
    ingredients: String(r.generics ?? "")
      .split(";")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((clause) => ({ n: clause, s: "" })),
    dosageForm: r.dosage_form,
    manufacturer: r.applicant,
    sourcePage: r.source_page,
    source: "eda",
    strengthSuspect: Boolean(r.strength_suspect),
    suspectReason: r.suspect_reason ?? null,
  });
}

const out = {
  source: {
    name: "سجل هيئة الدواء المصرية للمستحضرات البيطرية (EDA)",
    url: raw.source?.url ?? "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    scraped: raw.source?.scraped_at ?? "2026-12-24",
    note: "سجل عام، مفتوح من غير تسجيل. الصفحة بتسأل كود صورة واحد في أول البحث بس.",
  },
  counts: {
    rawRows: raw.products.length,
    misalignedDropped: misaligned.length,
    registerRepeatsDropped: registerRepeats.length,
    rowsConsidered: candidates.length,
    mergedIntoExisting: mergedExact + mergedShortName,
    mergedExactCompany: mergedExact,
    mergedShortCompanyName: mergedShortName,
    added: products.length,
    suspectStrength: products.filter((p) => p.strengthSuspect).length,
    registerNotes: notesWritten,
  },
  products,
  registerNotes,
  skipped: misaligned.map((r) => ({
    tradeName: r.trade_name,
    reason: "أعمدة الصف اتزحزحت في السحب: الشكل مكتوب «View» والشركة في خانة التركيب",
    fields: { generics: r.generics, applicant: r.applicant, dosageForm: r.dosage_form },
    sourcePage: r.source_page,
  })),
  registerRepeats,
};

writeFileSync(
  path.join(root, "src/data/drugs-eda.json"),
  JSON.stringify(out, null, 0) + "\n",
  "utf-8",
);

const c = out.counts;
console.log(
  `EDA merge: ${c.rawRows} rows → ${c.added} added, ${c.mergedIntoExisting} merged into existing ` +
    `(${c.mergedExactCompany} same company name, ${c.mergedShortCompanyName} short name), ` +
    `${c.registerRepeatsDropped} register repeats, ${c.misalignedDropped} misaligned skipped, ` +
    `${c.suspectStrength} suspect strengths, ${c.registerNotes} register notes → src/data/drugs-eda.json`,
);
