// فهرس الأعراض: بيتبني وقت البناء من نص الحالات نفسه.
// كل سطر عَرَض بيتاخد زي ما هو مكتوب في الحالة (إنجليزي)، ومبيتضافش أي عَرَض
// الحالة مش قايلاه. السطور اللي مش عَرَض ملحوظ (نتايج أشعة، تحاليل، صفة تشريح
// بعد النفوق، أو نفي وجود العَرَض) بتتستبعد، والحالة اللي ملهاش سطور بتساهم
// بأقل، زي ما هي.
// المخرَج: src/data/signs-index.json — ملف صغير بيتحمّل مع صفحة /signs بس،
// فمفيش أي نداء سيرفر وقت البحث والموقع بيشتغل من غير نت.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const cases = JSON.parse(readFileSync(path.join(root, "src/data/cases.json"), "utf-8"));
const vocab = JSON.parse(readFileSync(path.join(root, "src/data/sign-vocabulary.json"), "utf-8"));

// السطور اللي مش علامة سريرية ملحوظة.
const POST_MORTEM = /\b(at |on |during )?(necropsy|post-?mortem)\b|histopatholog/i;
const DIAGNOSTIC_LEAD =
  /^(ultrasonograph|abdominal ultrasonograph|radiograph|ct |endoscopy|ha?ematolog|biochemistr|serolog|cytolog|findings on|confirmed |pooled |lesions first|earlier ct|arterial |blood urea|leukopenia|leucocytosis|creatinine|raised malondialdehyde|left atrial|faecal |fecal |clinically stable|complete blood count|serum biochemistr)/i;
const ABSENCE_LEAD = /^(no |negative for|none |clinically stable)/i;
// تحاليل وأشعة: السطر اللي كله نتيجة تحليل أو صورة مش عَرَض على الحيوان.
const LAB_OR_IMAGING =
  /(haematolog|haematocrit|hematocrit|leucocyto|leukocyto|thrombocyto|neutrophil|eosinophil|lymphocyto|monocyto|hypoalbuminaemia|hyperglycaemia|hypoglycaemia|glucosuria|\bPCV\b|mean corpuscular|blood urea|creatinine|bilirubin|liver enzymes|\bCK\b|\bLDH\b|ultrasound|ultrasonograph|radiograph|echocardiograph|\bCT\b|myelograph)/i;
// كلمات بتدل إن السطر فيه ملاحظة على الحيوان نفسه (مش نتيجة تحليل).
const CLINICAL_TOKEN =
  /\b(rate|temperature|degrees|body condition|weight|pain|swelling|swollen|discharge|lameness|cough|vomit|diarrh|faeces|feces|appetite|anorexia|lesion|mass|nodule|ulcer|distend|pale|jaundice|tremor|seizure|breathing|dyspn|nasal|ocular|salivat|strain|urine|bleeding)\b/i;

function isObservableSign(text) {
  const s = text.trim();
  if (!s) return false;
  if (POST_MORTEM.test(s)) return false;
  if (ABSENCE_LEAD.test(s)) return false;
  if (DIAGNOSTIC_LEAD.test(s) && !CLINICAL_TOKEN.test(s)) return false;
  if (LAB_OR_IMAGING.test(s) && !CLINICAL_TOKEN.test(s)) return false;
  return true;
}

const terms = vocab.terms.map((t) => ({
  id: t.id,
  ar: t.ar,
  en: t.en,
  group: t.group,
  patterns: t.patterns.map((p) => new RegExp(p, "i")),
}));

const ANIMAL_AR = {
  cattle: "أبقار",
  buffalo: "جاموس",
  camel: "جمال",
  sheep: "أغنام",
  goat: "ماعز",
  horse: "خيول",
  dog: "كلاب",
  cat: "قطط",
  bird: "طيور",
  rabbit: "أرانب",
  exotic: "حيوانات غريبة",
};

const termCases = new Map();
const outCases = [];
let signLines = 0;
const unmatched = [];

for (const c of cases) {
  const signs = [];
  for (const raw of c.clinicalSignsEn ?? []) {
    const text = String(raw).trim();
    if (!isObservableSign(text)) continue;
    const ids = [];
    for (const t of terms) {
      if (t.patterns.some((re) => re.test(text))) ids.push(t.id);
    }
    if (ids.length === 0) unmatched.push(`${c.id} :: ${text}`);
    for (const id of ids) {
      if (!termCases.has(id)) termCases.set(id, new Set());
      termCases.get(id).add(c.id);
    }
    signs.push(ids.length ? { t: text, k: ids } : { t: text, k: [] });
    signLines++;
  }
  if (signs.length === 0) continue;
  outCases.push({
    id: c.id,
    title: c.title,
    animal: c.animalType ?? "",
    animalAr: ANIMAL_AR[c.animalType] ?? c.animalTypeAr ?? "",
    cat: c.category ?? "",
    signs,
  });
}

const outTerms = vocab.terms
  .map((t) => ({ id: t.id, n: termCases.get(t.id)?.size ?? 0 }))
  .filter((t) => t.n > 0);

// الملف فيه الحالات وسطور الأعراض بس. العدّادات (كام حالة لكل عَرَض، وكام
// لكل نوع حيوان) بتتحسب في الصفحة من نفس الحالات، فمفيش رقمين ممكن يختلفوا.
const index = {
  v: 1,
  cases: outCases,
};

writeFileSync(path.join(root, "src/data/signs-index.json"), JSON.stringify(index), "utf-8");

const bytes = Buffer.byteLength(JSON.stringify(index));
console.log(`signs-index: ${outCases.length} cases, ${signLines} sign lines, ${outTerms.length}/${vocab.terms.length} terms return something, ${bytes} bytes`);
// السطور اللي مكتبناش لها عَرَض بتتسجل زي ما هي في الفهرس؛ قايمة بالتفصيل
// بتظهر بس لو SIGNS_DEBUG=1، عشان لوج البناء يفضل قصير.
if (unmatched.length) {
  console.log(`signs-index: ${unmatched.length} lines with no vocabulary term`);
  if (process.env.SIGNS_DEBUG === "1") for (const u of unmatched) console.log("  " + u);
}
