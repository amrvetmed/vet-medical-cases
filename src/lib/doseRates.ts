// جرعات الحاسبة: الملف public/data/dose-rates.json، مفتاحه id المنتج.
//
// القاعدة اللي الملف ده بيخدمها: مفيش جرعة بتتعرض على الموقع إلا لو مصدر
// منشور كتبها (نشرة علبة المنتج مثلًا) والمصدر متسجل معاها. المدخل هنا
// بيوصف اللي النشرة قالته بالحرف: الجرعة على أساس إيه (مجم/كجم مثلًا)،
// والطريق، وقوة المستحضر لو الجرعة محتاجة تحويل لكمية تشال.
//
// الحساب هنا بيحوّل الرقم اللي النشرة كتبته لكمية بناءً على الوزن بس. مفيش
// جرعة افتراضية ومفيش جرعة من منتج تاني.

import { WEIGHT_UNITS, defaultRoundStep, formatNumber, formatStep, roundToStep, type WeightUnit } from "@/lib/dose";

// أساس الجرعة زي ما المصدر كتبه.
export type DoseRateUnit = "mg/kg" | "µg/kg" | "iu/kg" | "ml/kg";

export const RATE_UNITS: { value: DoseRateUnit; label: string }[] = [
  { value: "mg/kg", label: "مجم/كجم" },
  { value: "µg/kg", label: "ميكروجرام/كجم" },
  { value: "iu/kg", label: "وحدة دولية/كجم" },
  { value: "ml/kg", label: "مل/كجم" },
];

export interface DoseSource {
  // نوع المصدر: نشرة العلبة في الأغلب.
  kind?: string;
  title?: string;
  // تاريخ إضافة الجرعة (يوم ما النشرة اتقرت).
  date?: string;
}

export interface DoseRateEntry {
  rate: number;
  rateUnit: DoseRateUnit;
  // الطريق زي ما المصدر كتبه: عضل، وريد، تحت الجلد، فم...
  route?: string;
  // قوة المستحضر لما الجرعة محتاجة تتحوّل لكمية: مجم/مل أو مجم/قرص.
  form?: "liquid" | "tablet";
  strength?: number;
  strengthUnit?: "mg/ml" | "mg/tablet" | "iu/ml";
  // تحذير النشرة، لو فيه.
  warning?: string;
  // ملاحظة النشرة (مدة العلاج، إعادة الجرعة، حد أقصى...).
  note?: string;
}

export interface DoseEntry {
  source?: DoseSource;
  // مفتاح النوع هو value من src/lib/animals.ts.
  species?: Record<string, DoseRateEntry>;
}

export interface DoseRateFile {
  updated?: string | null;
  doses?: Record<string, DoseEntry>;
}

const BASE = import.meta.env.BASE_URL.replace(/\/?$/, "/");

export async function loadDoseRates(): Promise<Record<string, DoseEntry>> {
  try {
    const res = await fetch(`${BASE}data/dose-rates.json`, { cache: "no-store" });
    if (!res.ok) return {};
    const data = (await res.json()) as DoseRateFile;
    return data.doses ?? {};
  } catch {
    // الملف لسه بيتجمع أو مش موجود: الحاسبة بتشتغل بالتحويل اليدوي.
    return {};
  }
}

export function rateUnitLabel(unit: DoseRateUnit): string {
  return RATE_UNITS.find((u) => u.value === unit)?.label ?? unit;
}

export interface SourcedDoseResult {
  // الكمية اللي تتشال أو تتوزن.
  amount: number;
  unit: string;
  exact: number;
  roundNote: string;
  // الكمية الفعالة الكلية لما الأساس مجم أو ميكروجرام أو وحدة دولية.
  activeTotal: number | null;
  activeUnit: string;
}

// تحويل الجرعة المسجلة + الوزن لكمية. بيرجع null لو المدخل ناقص حاجة
// التحويل محتاجها، عشان الصفحة تقول الحقيقة بدل ما تخمّن.
export function computeSourcedDose(
  entry: DoseRateEntry,
  weight: number,
  weightUnit: WeightUnit
): SourcedDoseResult | null {
  if (!(weight > 0) || !(entry.rate > 0)) return null;
  const kg = weight * (WEIGHT_UNITS.find((u) => u.value === weightUnit)?.toKg ?? 1);

  if (entry.rateUnit === "ml/kg") {
    const exact = entry.rate * kg;
    const step = defaultRoundStep("liquid", exact, true);
    const rounded = roundToStep(exact, step) || exact;
    return {
      amount: rounded,
      unit: "مل",
      exact,
      roundNote:
        Math.abs(rounded - exact) > 1e-9
          ? `اتقرّب لأقرب ${formatStep(step)} مل، والناتج قبل التقريب ${formatNumber(exact, 3)} مل.`
          : "",
      activeTotal: null,
      activeUnit: "",
    };
  }

  // أساس بالوحدات الفعالة: محتاج قوة المستحضر عشان يتحوّل لكمية.
  if (!(entry.strength && entry.strength > 0) || !entry.form) return null;
  const factor = entry.rateUnit === "µg/kg" ? 0.001 : 1;
  const activeTotal = entry.rate * factor * kg;
  const activeUnit = entry.rateUnit === "iu/kg" ? "وحدة دولية" : "مجم";
  const isTablet = entry.form === "tablet";
  const exact = isTablet ? activeTotal / entry.strength : activeTotal / entry.strength;
  const step = defaultRoundStep(entry.form, exact, isTablet);
  const rounded = roundToStep(exact, step) || exact;
  const unit = isTablet ? "قرص" : "مل";
  return {
    amount: rounded,
    unit,
    exact,
    roundNote:
      Math.abs(rounded - exact) > 1e-9
        ? `اتقرّب لأقرب ${formatStep(step)} ${unit}، والناتج قبل القسمة ${formatNumber(exact, 3)} ${unit}.`
        : "",
    activeTotal,
    activeUnit,
  };
}

// نص المصدر اللي بيتكتب تحت النتيجة.
export function sourceLine(source?: DoseSource): string {
  const title = source?.title?.trim() || "نشرة العلبة";
  const date = source?.date?.trim();
  return date ? `${title} — اتضافت ${date}` : title;
}
