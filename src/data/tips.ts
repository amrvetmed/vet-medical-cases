import type { ContentImage } from '@/types';

// نصائح من الميدان: نصوص بيبعتها طبيب بيطري شغال في العيادة، وبتنشر هنا زي ما هي.
// القسم بيفضل فاضي لحد ما توصل نصيحة حقيقية — مفيش محتوى بيتألف.
export type Tip = {
  slug: string;
  title: string;
  // نص النصيحة كما وصل، ممكن يكون أكتر من فقرة.
  body: string;
  // التاريخ اللي وصلت فيه النصيحة، YYYY-MM-DD.
  date: string;
  // اختياري: اسم صاحب النصيحة لو حب يظهر.
  author?: string;
  photo?: ContentImage;
};

export const tips: Tip[] = [];

// فحص بسيط: أي نصيحة ناقصة عنوان أو نص أو بتاريخ غلط بتوقف البناء،
// عشان ما ينشرش نص ناقص.
export function validateTips(list: Tip[]): Tip[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  list.forEach((tip, i) => {
    const label = tip.slug || `#${i + 1}`;
    if (!/^[a-z0-9-]+$/.test(tip.slug)) problems.push(`${label}: slug لازم حروف إنجليزية صغيرة وأرقام وشُرَط.`);
    if (seen.has(tip.slug)) problems.push(`${label}: slug مكرر.`);
    seen.add(tip.slug);
    if (tip.title.trim().length < 4) problems.push(`${label}: العنوان ناقص.`);
    if (tip.body.trim().length < 20) problems.push(`${label}: نص النصيحة ناقص.`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(tip.date)) problems.push(`${label}: التاريخ لازم يكون YYYY-MM-DD.`);
  });
  if (problems.length > 0) {
    throw new Error(`\n\n❌ مشاكل في نصائح الميدان:\n  ${problems.join("\n  ")}\n`);
  }
  return list;
}

export const fieldTips: Tip[] = validateTips(tips);
