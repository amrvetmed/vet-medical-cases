// كل رياضة حاسبة الجرعة هنا، والصفحة بتعرضها بس. الملف ده مش فيه أي دواء
// ولا أي جرعة جاهزة: الجرعة (مجم/كجم) والتركيز (مجم/مل) أو قوة القرص
// (مجم/قرص) بيدخلوا من برّه، والحساب هنا بيحوّلهم لكمية تتوزن أو تتشال.

export type WeightUnit = 'kg' | 'g' | 'lb';
export type DoseForm = 'liquid' | 'tablet';

export const WEIGHT_UNITS: { value: WeightUnit; label: string; toKg: number; factor: string }[] = [
  { value: 'kg', label: 'كجم', toKg: 1, factor: '1' },
  { value: 'g', label: 'جم', toKg: 0.001, factor: '1000' },
  { value: 'lb', label: 'رطل', toKg: 0.45359237, factor: '0.4536' },
];

export function weightUnitLabel(unit: WeightUnit): string {
  return WEIGHT_UNITS.find((u) => u.value === unit)?.label ?? 'كجم';
}

// أرقام عربية-هندية (٠-٩) وفارسية (۰-۹) وفاصلة عشرية عربية (٫) أو فاصلة
// عادية: كلهم بيتقروا كأرقام لاتينية. حد بيكتب «١٢٫٥» على موبايل عربي،
// ولازم الحاسبة تفهمه بدل ما تقول له «رقم غير صالح».
const ARABIC_INDIC = '٠١٢٣٤٥٦٧٨٩';
const EXTENDED_ARABIC_INDIC = '۰۱۲۳۴۵۶۷۸۹';

export function parseNumber(raw: string): number | null {
  if (!raw) return null;
  const cleaned = raw
    .replace(/[٠-٩]/g, (d) => String(ARABIC_INDIC.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(EXTENDED_ARABIC_INDIC.indexOf(d)))
    .replace(/[٫،,]/g, '.')
    .replace(/[\s\u200f\u200e]/g, '')
    .trim();
  if (!cleaned) return null;
  if (!/^\d*\.?\d+$/.test(cleaned)) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

// تقريب لخطوة معروفة (0.1، 0.5، 1...) بدل تقريب عشوائي، وبنعرض الخطوة نفسها
// في الحساب عشان اللي بيقرأ يقدر يعيدها بنفسه.
export function roundToStep(value: number, step: number): number {
  if (!Number.isFinite(value) || step <= 0) return value;
  return Math.round(value / step) * step;
}

export function formatNumber(value: number, maxDecimals = 3): string {
  if (!Number.isFinite(value)) return '—';
  const rounded = Number(value.toFixed(maxDecimals));
  return String(rounded);
}

export function formatStep(step: number): string {
  return String(Number(step.toFixed(3)));
}

export function defaultRoundStep(form: DoseForm, exact: number, splittable: boolean): number {
  if (form === 'tablet') return splittable ? 0.5 : 1;
  return exact >= 1 ? 0.1 : 0.01;
}

export function roundStepsFor(form: DoseForm, splittable: boolean): number[] {
  return form === 'tablet' ? (splittable ? [0.5, 1] : [1]) : [0.01, 0.05, 0.1, 0.5, 1];
}

export interface DoseInput {
  weight: number;
  weightUnit: WeightUnit;
  dosePerKg: number;
  form: DoseForm;
  concentration: number;
  tabletStrength: number;
  splittable: boolean;
  roundStep: number;
}

export interface DoseStep {
  n: number;
  label: string;
  // المعادلة بتتخزن كأجزاء مرتّبة (رقم، وحدة، علامة) بدل نص واحد: العربي
  // والإنجليزي في سطر واحد بيتقلبوا مع بعض لو الاتجاه اتساب للعرض، والترتيب
  // هنا هو اللي بيضمن إن «5 مجم/كجم» تفضل مقروءة بنفس الترتيب في أي مكان.
  tokens: string[];
  formula: string;
  result: string;
  note?: string;
}

export interface DoseResult {
  weightKg: number;
  totalMg: number;
  exact: number;
  rounded: number;
  unit: string;
  roundStep: number;
  steps: DoseStep[];
}

export function computeDose(input: DoseInput): DoseResult | null {
  const { weight, weightUnit, dosePerKg, form, concentration, tabletStrength, roundStep } = input;
  if (!(weight > 0) || !(dosePerKg > 0)) return null;
  if (form === 'liquid' && !(concentration > 0)) return null;
  if (form === 'tablet' && !(tabletStrength > 0)) return null;

  const unitInfo = WEIGHT_UNITS.find((u) => u.value === weightUnit) ?? WEIGHT_UNITS[0];
  const weightKg = weight * unitInfo.toKg;
  const totalMg = dosePerKg * weightKg;
  const exact = form === 'liquid' ? totalMg / concentration : totalMg / tabletStrength;
  const unit = form === 'liquid' ? 'مل' : 'قرص';
  const step = roundStep > 0 ? roundStep : defaultRoundStep(form, exact, input.splittable);
  let rounded = roundToStep(exact, step);
  // التقريب مش بيرجّع صفر: لو أصغر خطوة في الاختيار بتطلّع صفر (نص قرص على
  // 0.24 قرص مثلًا) بنسيب الرقم زي ما طلع من القسمة ونقول كده بصراحة، بدل ما
  // نعرض «0 قرص» وده رقم غلط قدام اللي بيقرأ.
  const roundedToZero = rounded === 0 && exact > 0;
  if (roundedToZero) rounded = exact;

  const weightTokens =
    weightUnit === 'kg'
      ? [formatNumber(weight), 'كجم']
      : [formatNumber(weight), unitInfo.label, '×', unitInfo.factor, '=', formatNumber(weightKg), 'كجم'];

  const steps: DoseStep[] = [
    {
      n: 1,
      label: 'الوزن بالكيلوجرام',
      tokens: weightTokens,
      formula: weightTokens.join(' '),
      result: `${formatNumber(weightKg)} كجم`,
      note: weightUnit === 'kg' ? 'الوزن داخل بالكيلوجرام أصلاً، مفيش تحويل' : undefined,
    },
    {
      n: 2,
      label: 'الجرعة الكلية',
      tokens: [
        formatNumber(dosePerKg),
        'مجم/كجم',
        '×',
        formatNumber(weightKg),
        'كجم',
        '=',
        formatNumber(totalMg),
        'مجم',
      ],
      formula: `${formatNumber(dosePerKg)} مجم/كجم × ${formatNumber(weightKg)} كجم = ${formatNumber(totalMg)} مجم`,
      result: `${formatNumber(totalMg)} مجم`,
    },
    {
      n: 3,
      label: form === 'liquid' ? 'الحجم المطلوب' : 'عدد الأقراص',
      tokens:
        form === 'liquid'
          ? [formatNumber(totalMg), 'مجم', '÷', formatNumber(concentration), 'مجم/مل', '=', formatNumber(exact), 'مل']
          : [
              formatNumber(totalMg),
              'مجم',
              '÷',
              formatNumber(tabletStrength),
              'مجم/قرص',
              '=',
              formatNumber(exact),
              'قرص',
            ],
      formula:
        form === 'liquid'
          ? `${formatNumber(totalMg)} مجم ÷ ${formatNumber(concentration)} مجم/مل = ${formatNumber(exact)} مل`
          : `${formatNumber(totalMg)} مجم ÷ ${formatNumber(tabletStrength)} مجم/قرص = ${formatNumber(exact)} قرص`,
      result: `${formatNumber(exact)} ${unit}`,
    },
    {
      n: 4,
      label: 'التقريب',
      tokens: roundedToZero
        ? [formatNumber(exact), unit, 'أصغر من', formatStep(step), unit, 'فمفيش تقريب']
        : [formatNumber(exact), unit, 'لأقرب', formatStep(step), '=', formatNumber(rounded), unit],
      formula: roundedToZero
        ? `${formatNumber(exact)} ${unit} أصغر من خطوة ${formatStep(step)} ${unit}، فمفيش تقريب: ${formatNumber(rounded)} ${unit}`
        : `${formatNumber(exact)} ${unit} لأقرب ${formatStep(step)} = ${formatNumber(rounded)} ${unit}`,
      result: `${formatNumber(rounded)} ${unit}`,
      note: roundedToZero
        ? `أصغر خطوة تقريب في الاختيار كانت ${formatStep(step)} ${unit}، والتقريب عليها كان بيطلّع صفر، فسايبين الرقم زي ما طلع من القسمة.`
        : Math.abs(rounded - exact) > 1e-9
          ? `الرقم اتقرّب من ${formatNumber(exact, 4)} لـ ${formatNumber(rounded)}، والفرق ${formatNumber(
              Math.abs(rounded - exact),
              4
            )} ${unit}`
          : 'الرقم زي ما هو، مفيش تغيير من التقريب',
    },
  ];

  return { weightKg, totalMg, exact, rounded, unit, roundStep: step, steps };
}

export function doseSummaryText(
  input: DoseInput,
  result: DoseResult,
  speciesLabel: string
): string {
  const unitInfo = WEIGHT_UNITS.find((u) => u.value === input.weightUnit) ?? WEIGHT_UNITS[0];
  const formLine =
    input.form === 'liquid'
      ? `محلول ${formatNumber(input.concentration)} مجم/مل`
      : `أقراص ${formatNumber(input.tabletStrength)} مجم/قرص${input.splittable ? ' (القرص بيتقسم)' : ''}`;
  const lines = [
    'حساب جرعة — VetMed',
    `الحيوان: ${speciesLabel || 'غير محدد'}`,
    `الوزن: ${formatNumber(input.weight)} ${unitInfo.label}`,
    `الجرعة: ${formatNumber(input.dosePerKg)} مجم/كجم`,
    `الشكل: ${formLine}`,
    '',
    'الحساب:',
    ...result.steps.map((s) => `${s.n}. ${s.label}: ${s.formula}`),
    '',
    `النتيجة: ${formatNumber(result.rounded)} ${result.unit}`,
    'الحساب رياضة على الأرقام اللي فوق، مش توصية علاجية.',
  ];
  return lines.join('\n');
}
