/**
 * Bilingual section headings.
 *
 * The lecture files mix Arabic headings (التعريف، العلاج …) with a few written in
 * English (The organism، P.M. lesions …). Every lesson heading is displayed as
 * «العربي · English», with the Arabic as the dominant line and the English term
 * smaller and lighter beside it. Nothing here changes lesson content; it only
 * supplies the second half of the label.
 */

export type HeadingLabel = { ar: string; en: string };

/** Keyed by the heading exactly as it appears in the lesson data. */
const LABELS: Record<string, HeadingLabel> = {
  // Arabic headings used in the lecture files
  'التعريف': { ar: 'التعريف', en: 'Definition' },
  'السبب': { ar: 'السبب', en: 'Etiology' },
  'الأسباب': { ar: 'الأسباب', en: 'Etiology' },
  'الميكروب': { ar: 'الميكروب', en: 'The organism' },
  'طريقة الحدوث': { ar: 'طريقة الحدوث', en: 'Pathogenesis' },
  'طرق العدوى': { ar: 'طرق العدوى', en: 'Routes of infection' },
  'الأعراض': { ar: 'الأعراض', en: 'Clinical signs' },
  'العلامات': { ar: 'العلامات', en: 'Signs' },
  'التشخيص': { ar: 'التشخيص', en: 'Diagnosis' },
  'العلاج': { ar: 'العلاج', en: 'Treatment' },
  'التحكم والوقاية': { ar: 'التحكم والوقاية', en: 'Control and prevention' },
  'الوقاية': { ar: 'الوقاية', en: 'Prevention' },
  'نقاط الامتحان': { ar: 'نقاط الامتحان', en: 'Exam points' },
  'الصفة التشريحية': { ar: 'الصفة التشريحية', en: 'P.M. lesions' },
  'الأنواع': { ar: 'الأنواع', en: 'Types' },
  'الأشكال الثلاثة': { ar: 'الأشكال الثلاثة', en: 'Forms' },
  'الأشكال الثلاثة (Forms 3)': { ar: 'الأشكال الثلاثة', en: 'Forms' },
  'الإصابة التجريبية': { ar: 'الإصابة التجريبية', en: 'Experimental infection' },
  'جدول 1: Sporotrichosis vs Epizootic lymphangitis': { ar: 'جدول 1: مقارنة المرضين', en: 'Sporotrichosis vs Epizootic lymphangitis' },
  'جدول 2: Healing time': { ar: 'جدول 2', en: 'Healing time' },

  // Headings the lecture files write in English
  'The organism': { ar: 'الميكروب', en: 'The organism' },
  'History': { ar: 'تاريخ المرض', en: 'History' },
  'History (كما ورد في الملزمة)': { ar: 'تاريخ المرض', en: 'History' },
  'Host range & Cycle of infection': { ar: 'المدى والعدوى', en: 'Host range & cycle of infection' },
  'Pathogenesis': { ar: 'طريقة الحدوث', en: 'Pathogenesis' },
  'Clinical signs': { ar: 'الأعراض', en: 'Clinical signs' },
  'Diagnosis': { ar: 'التشخيص', en: 'Diagnosis' },
  'Treatment': { ar: 'العلاج', en: 'Treatment' },
  'Control': { ar: 'التحكم والوقاية', en: 'Control and prevention' },
  'P.M. lesions': { ar: 'الصفة التشريحية', en: 'P.M. lesions' },
  'Postmortem lesions': { ar: 'الصفة التشريحية', en: 'P.M. lesions' },
  '① Acute / Pulmonary form (Dunkopf)': { ar: 'الشكل الحاد (الرئوي)', en: 'Acute / pulmonary form (Dunkopf)' },
  '② Sub-acute / Cardiac form (Dikkopf)': { ar: 'الشكل تحت الحاد (القلبي)', en: 'Sub-acute / cardiac form (Dikkopf)' },
  '③ Horse sickness fever (Mild form)': { ar: 'الشكل البسيط', en: 'Horse sickness fever (mild form)' },
};

/**
 * The label to render for a heading: Arabic first, English second. When a heading
 * is not in the map it is shown exactly as the lecture file wrote it.
 */
export function headingLabel(heading: string): HeadingLabel | null {
  const key = heading.trim();
  if (LABELS[key]) return LABELS[key];
  const withoutMarks = key.replace(/^[①②③④⑤⑥⑦⑧⑨⑩]\s*/, '');
  if (LABELS[withoutMarks]) return LABELS[withoutMarks];
  return null;
}
