// فهرس الأدوية البيطرية المصرية: بيتبني وقت البناء من ملفين.
//
//   src/data/drugs.json      الـ٩٤٣ منتج اللي كانوا على الموقع (قايمة ECMI)
//   src/data/drugs-eda.json  اللي اتضاف من سجل هيئة الدواء المصرية (EDA)
//                            (بيتولّد من scripts/merge-eda-register.mjs)
//
// الملفين بيتجمعوا في فهرس واحد، وكل منتج بيتعلّم عليه مصدره. القيم كلها زي
// ما المصدر كتبها: مفيش تصحيح لتركيز ولا لاسم شركة ولا لشكل دوائي. التركيز
// اللي السجل كتبه مكسور بيتعلّم عليه suspect، والصفحة بتعرضه «غير موثّق».
//
// المخرَج public/data/drugs-index.json بيتحمّل مع صفحة /drugs بس، فمش بيكلّف
// أي صفحة تانية داتا.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const ecmiRows = JSON.parse(readFileSync(path.join(root, "src/data/drugs.json"), "utf-8"));
const eda = JSON.parse(readFileSync(path.join(root, "src/data/drugs-eda.json"), "utf-8"));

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
  // الأشكال اللي ظهرت في سجل هيئة الدواء
  "Powder for use in drinking water": "بودرة للشرب في ماء الشرب",
  "Powder to be mixed with feed": "بودرة تخلط في العلف",
  "Solution for use in drinking water": "محلول في ماء الشرب",
  "Water Soluble Granules": "حبيبات قابلة للذوبان في الماء",
  "Powder for use in drinking water / milk replacer": "بودرة لماء الشرب أو بديل اللبن",
  "Solution for use in drinking water / milk replacer": "محلول لماء الشرب أو بديل اللبن",
  "Sterile powder and solvent for solution for injection": "بودرة معقمة ومذيب لمحلول حقن",
  "Chewable Tablets": "أقراص مضغ",
  "Granules to be mixed with feed": "حبيبات تخلط في العلف",
  "Water Dispersible Powder": "بودرة قابلة للتشتيت في الماء",
  "Soluble Powder for use in drinking water": "بودرة ذوّابة لماء الشرب",
  "sterile intramammary suspension": "معلّق معقم للضرع",
  "Powder for use in drinking water or milk": "بودرة لماء الشرب أو اللبن",
  "Oral Tablet": "قرص فموي",
  "Oral Premix": "بريمكس فموي",
  "Topical Solution": "محلول للجلد",
  "Granules for use in drinking water": "حبيبات لماء الشرب",
  "Film Coated Tablets": "أقراص مغلفة",
  "sterile solution for injection": "محلول معقم للحقن",
  "Sterile soluble powder for injection": "بودرة ذوّابة معقمة للحقن",
  "Water Soluble Microgranules": "حبيبات دقيقة قابلة للذوبان",
  "Premix for medicated feeding stuff": "بريمكس لعلف مدوّى",
  "Premix for medicated feeding stuff (Granular)": "بريمكس لعلف مدوّى (حبيبات)",
  "Premix for medicated feeding stuff (Powder)": "بريمكس لعلف مدوّى (بودرة)",
  "Feed additive granules": "حبيبات إضافات أعلاف",
  "Feed additive premix": "بريمكس إضافات أعلاف",
  "Oral Solution for Use in Drinking Water": "محلول فموي لماء الشرب",
  "Soluble powder": "بودرة ذوّابة",
  Intramammary: "في الضرع",
  "Granular Powder to be mixed with feed": "بودرة حبيبية تخلط في العلف",
  "Injectable emulsion": "مستحلب للحقن",
  "Medicated premix (Powder)": "بريمكس مدوّى (بودرة)",
  "Pour-on solution": "محلول يُسكب على الجلد",
  "Injectable liquid": "سائل للحقن",
  "Oral Powder for addition to drinking water": "بودرة فموية لماء الشرب",
  "Oral Paste": "معجون فموي",
  "cutaneous spray solution": "محلول سبراي للجلد",
  "Powder and Solvent for Solution for injection": "بودرة ومذيب لمحلول حقن",
  "Oral Emulsion": "مستحلب فموي",
  "Feed additive": "إضافة علف",
  "Premix powder": "بريمكس بودرة",
  "Granules and solvent for solution for injection": "حبيبات ومذيب لمحلول حقن",
  "Sterile Aqueous Solution": "محلول مائي معقم",
  "Intrauterine solution for Injection": "محلول للحقن داخل الرحم",
  "Spot On Solution": "محلول سبراي ظهري (سبوت أون)",
  "Ear Drops Suspension": "معلّق قطرة أذن",
  "Micronized Liquid concentrate": "مركّز سائل دقيق",
  "Intramammary ointment": "مرهم للضرع",
  "Effervescent Tablet": "قرص فوار",
  "Oral Gel": "جل فموي",
  "Intramammary Injection": "حقن في الضرع",
  "Intrauterine solution": "محلول داخل الرحم",
  Capsule: "كبسولة",
  "Eye Ointment": "مرهم للعين",
  "Topical Spray": "سبراي للجلد",
  Aerosol: "أيروسول",
};

const allRows = [...ecmiRows, ...eda.products];

// الأشكال والشركات بتتخزن مرة واحدة، وكل منتج بيشاور عليها برقم. الملف ده
// بيتحمّل على نت الموبايل، فالاسم اللي بيتكرر ١٣٤٩ مرة بيتكتب مرة واحدة.
const formCounts = new Map();
for (const r of allRows) formCounts.set(r.dosageForm, (formCounts.get(r.dosageForm) ?? 0) + 1);
const forms = [...formCounts.entries()]
  .map(([f, n]) => ({ f, ar: FORM_AR[f] ?? "", n }))
  .sort((a, b) => b.n - a.n || a.f.localeCompare(b.f));

const makers = [...new Set(allRows.map((r) => r.manufacturer))].sort((a, b) => a.localeCompare(b));

const formIndex = new Map(forms.map((f, i) => [f.f, i]));
const makerIndex = new Map(makers.map((m, i) => [m, i]));

const ingredient = (i) => (i.s ? { n: i.n, s: i.s } : { n: i.n });

// سبب التركيز المكسور بيتخزن كود قصير، والصفحة هي اللي بتكتب النص العربي.
const suspectCode = (reason) => {
  const r = String(reason ?? "");
  if (r.startsWith("zero")) return "zero";
  if (r.startsWith("no numeric")) return "missing";
  return "implausible";
};

const items = [
  ...ecmiRows.map((r) => {
    const item = {
      id: r.id,
      t: r.tradeName,
      g: r.ingredients.map(ingredient),
      f: formIndex.get(r.dosageForm),
      m: makerIndex.get(r.manufacturer),
      src: "ecmi",
    };
    const note = eda.registerNotes?.[r.id];
    if (note) item.reg = note;
    return item;
  }),
  ...eda.products.map((p) => {
    const item = {
      id: p.id,
      t: p.tradeName,
      g: p.ingredients.map(ingredient),
      f: formIndex.get(p.dosageForm),
      m: makerIndex.get(p.manufacturer),
      src: "eda",
    };
    if (p.strengthSuspect) {
      item.suspect = true;
      item.suspectReason = suspectCode(p.suspectReason);
    }
    return item;
  }),
];

const bySource = { ecmi: ecmiRows.length, eda: eda.products.length };

const payload = {
  generated: new Date().toISOString().slice(0, 10),
  sources: [
    {
      id: "ecmi",
      name: "ECMI Veterinary Database — المجلس التصديري للصناعات الطبية",
      url: "https://www.ecmi-eg.org/ecmi-veterinary-database/",
      note: "صناعة، مش سجل رسمي، والصفحة مش مؤرخة.",
      rows: 949,
      products: bySource.ecmi,
    },
    {
      id: "eda",
      name: "سجل هيئة الدواء المصرية للمستحضرات البيطرية (EDA)",
      url: eda.source?.url ?? "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
      note: "سجل عام مفتوح من غير تسجيل، اتمسح في ٢٤ ديسمبر ٢٠٢٦.",
      rows: eda.counts?.rowsConsidered ?? null,
      products: bySource.eda,
    },
  ],
  counts: {
    products: items.length,
    bySource,
    suspectStrength: items.filter((i) => i.suspect).length,
  },
  forms,
  makers,
  items,
};

const outDir = path.join(root, "public/data");
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, "drugs-index.json"), JSON.stringify(payload), "utf-8");
console.log(
  `drugs index: ${items.length} products (${bySource.ecmi} ECMI + ${bySource.eda} EDA), ` +
    `${forms.length} forms, ${payload.counts.suspectStrength} suspect strengths → public/data/drugs-index.json`,
);
