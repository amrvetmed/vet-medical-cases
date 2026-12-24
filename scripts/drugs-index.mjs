// فهرس الأدوية البيطرية المصرية: بيتبني وقت البناء من src/data/drugs.json
// اللي اتنسخ من قاعدة المجلس التصديري للصناعات الطبية (الرابط في source تحت).
// كل صف هنا زي ما المصدر كتبه: اسم تجاري، والمادة الفعالة بتركيزها، والشكل
// الدوائي، والشركة. مفيش أي جرعة في الملف ده، ومفيش أي معلومة مضافة من عندنا.
//
// المخرَج public/data/drugs-index.json بيتحمّل مع صفحة /drugs بس، فمش بيكلّف
// أي صفحة تانية داتا.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const rows = JSON.parse(readFileSync(path.join(root, "src/data/drugs.json"), "utf-8"));

// أسماء الأشكال الدوائية بالإنجليزي زي ما المصدر كتبها، ومعاها الاسم العربي
// عشان الصفحة تعرض شكل مفهوم. الشكل اللي مش موجود هنا بيتعرض بالإنجليزي.
const FORM_AR = {
  Powder: "بودرة",
  "Solution for injection": "محلول للحقن",
  "Oral Solution": "محلول فموي",
  "Powder for oral solution": "بودرة لمحلول فموي",
  "Oral Suspension": "معلّق فموي",
  Premix: "بريمكس (خلط في العلف)",
  "Water Soluble Powder": "بودرة قابلة للذوبان في الماء",
  Bolus: "أقراص كبيرة (بولس)",
  "Powder for injection": "بودرة للحقن",
  Tablets: "أقراص",
  "Powder for Oral Suspension": "بودرة لمعلّق فموي",
  "Oral Granules": "حبيبات فموية",
  "Oral Drench": "جرعة فموية سائلة (درنش)",
  "Intramammary Infusion": "حقن في الضرع",
  Vial: "فيال",
  "Oral Powder": "بودرة فموية",
  "Concentrate for oral solution": "مركّز لمحلول فموي",
  Emulsion: "مستحلب",
  Solution: "محلول",
  "Oral Spray": "سبراي فموي",
  "Cutaneous Solution": "محلول للجلد",
  "Emulsion For Injection": "مستحلب للحقن",
  "intra uterine Device": "جهاز داخل الرحم",
  "Solution for Intravascular Injection": "محلول للحقن في الوريد",
  "Suspension for injection": "معلّق للحقن",
  liquid: "سائل",
  "Granules for Oral Solution": "حبيبات لمحلول فموي",
  "granules in sachet for oral solution": "حبيبات في كيس لمحلول فموي",
  "Oral Liquid": "سائل فموي",
  "Solution for I.M Injection": "محلول للحقن العضلي",
  "Topical Lotion": "لوشن للجلد",
};

const items = rows.map((r) => ({
  id: r.id,
  t: r.tradeName,
  g: r.ingredients.map((i) => ({ n: i.n, s: i.s })),
  f: r.dosageForm,
  m: r.manufacturer,
}));

const formCounts = new Map();
for (const r of rows) formCounts.set(r.dosageForm, (formCounts.get(r.dosageForm) ?? 0) + 1);
const forms = [...formCounts.entries()]
  .map(([f, n]) => ({ f, ar: FORM_AR[f] ?? "", n }))
  .sort((a, b) => b.n - a.n || a.f.localeCompare(b.f));

const makers = [...new Set(rows.map((r) => r.manufacturer))].sort((a, b) => a.localeCompare(b));

const payload = {
  generated: new Date().toISOString().slice(0, 10),
  source: {
    name: "ECMI Veterinary Database — المجلس التصديري للصناعات الطبية",
    url: "https://www.ecmi-eg.org/ecmi-veterinary-database/",
    note: "صناعة، مش سجل رسمي، والصفحة مش مؤرخة.",
  },
  counts: { rowsInSource: 949, products: items.length },
  forms,
  makers,
  items,
};

const outDir = path.join(root, "public/data");
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, "drugs-index.json"), JSON.stringify(payload), "utf-8");
console.log(`drugs index: ${items.length} products, ${forms.length} forms → public/data/drugs-index.json`);
