import type { VeterinaryCase } from '@/types';

// الحالات بتتقرأ من ملف src/data/cases.json.
// الفاليديشن ده بيشتغل وقت البناء: لو حقل مطلوب فاضي أو JSON مكسور، البناء بيفشل
// وبيقولك رقم الحالة والحقل الناقص، بدل ما صفحة ناقصة تنشر على الموقع.

const SPECIES = ['dog', 'cat', 'cattle', 'buffalo', 'sheep', 'goat', 'horse', 'camel', 'bird', 'rabbit', 'exotic', 'other'];
const SYSTEMS = [
  'Urinary System',
  'Musculoskeletal System',
  'Integumentary System',
  'Digestive System',
  'Endocrine System',
  'Auditory System',
  'Reproductive System',
  'Respiratory System',
  'Cardiovascular System',
  'Nervous System',
  'Ocular System',
  'Haemopoietic System',
];
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const GENDERS = ['male', 'female', 'unknown'];
const ORIGINS = ['egypt', 'international'];

// الحقول اللي لازم تكون موجودة ومش فاضية في كل حالة.
const REQUIRED_TEXT = [
  'id',
  'title',
  'titleEn',
  'animalTypeAr',
  'breed',
  'age',
  'historyEn',
  'diagnosisEn',
  'treatmentProtocolEn',
  'outcomeEn',
  'category',
  'categoryEn',
  'system',
  'systemEn',
  'date',
  'sourceTitle',
  'sourceJournal',
  'sourceYear',
  'sourceUrl',
] as const;

const REQUIRED_ARRAYS = ['clinicalSignsEn'] as const;

type Problem = string;

export function validateCases(raw: unknown): VeterinaryCase[] {
  if (!Array.isArray(raw)) {
    throw new Error('cases.json: الملف لازم يبدأ بقوس مربع [ ويحتوي على قائمة حالات. | cases.json must be a JSON array of cases.');
  }

  const problems: Problem[] = [];
  const seen = new Set<string>();

  raw.forEach((item, index) => {
    const at = `#${index + 1}`;
    if (!item || typeof item !== 'object') {
      problems.push(`cases.json ${at}: العنصر مش كائن JSON صحيح. | item is not an object.`);
      return;
    }
    const c = item as Record<string, unknown>;
    const id = typeof c.id === 'string' ? c.id.trim() : '';
    const label = `cases.json — الحالة ${id ? `"${id}"` : at}${c.titleEn ? ` (${String(c.titleEn).slice(0, 60)})` : ''}`;

    if (!id) problems.push(`${label}: الحقل "id" مطلوب. | field "id" is required.`);
    else if (seen.has(id)) problems.push(`${label}: رقم الحالة "${id}" مكرر، كل حالة لازم رقم مختلف. | duplicate id "${id}".`);
    else seen.add(id);

    for (const field of REQUIRED_TEXT) {
      const v = c[field];
      if (typeof v !== 'string' || v.trim() === '') {
        problems.push(`${label}: الحقل "${field}" مطلوب وفاضي. | required field "${field}" is empty.`);
      }
    }
    for (const field of REQUIRED_ARRAYS) {
      const v = c[field];
      if (!Array.isArray(v) || v.filter((x) => typeof x === 'string' && x.trim() !== '').length === 0) {
        problems.push(`${label}: الحقل "${field}" لازم يكون قائمة فيها عنصر واحد على الأقل. | "${field}" must be a non-empty list.`);
      }
    }

    if (typeof c.animalType === 'string' && !SPECIES.includes(c.animalType)) {
      problems.push(`${label}: animalType "${String(c.animalType)}" غير معروف. المسموح: ${SPECIES.join(', ')}.`);
    }
    if (typeof c.system === 'string' && !SYSTEMS.includes(c.system)) {
      problems.push(`${label}: system "${String(c.system)}" غير معروف. المسموح: ${SYSTEMS.join(', ')}.`);
    }
    if (typeof c.difficulty === 'string' && !LEVELS.includes(c.difficulty)) {
      problems.push(`${label}: difficulty "${String(c.difficulty)}" غير معروف. المسموح: ${LEVELS.join(', ')}.`);
    }
    if (typeof c.gender === 'string' && !GENDERS.includes(c.gender)) {
      problems.push(`${label}: gender "${String(c.gender)}" غير معروف. المسموح: ${GENDERS.join(', ')}.`);
    }
    if (c.origin !== undefined && (typeof c.origin !== 'string' || !ORIGINS.includes(c.origin))) {
      problems.push(`${label}: origin لازم يكون "egypt" أو "international". | origin must be "egypt" or "international".`);
    }
    if (typeof c.date === 'string' && c.date.trim() !== '' && !/^\d{4}(-\d{2}-\d{2})?$/.test(c.date)) {
      problems.push(`${label}: date "${String(c.date)}" لازم تكون سنة 2024 أو تاريخ كامل 2024-05-01. | date must be YYYY or YYYY-MM-DD.`);
    }
    if (typeof c.sourceUrl === 'string' && c.sourceUrl.trim() !== '' && !/^https:\/\/\S+$/.test(c.sourceUrl)) {
      problems.push(`${label}: sourceUrl لازم يبدأ بـ https:// ويكون لينك صحيح. | sourceUrl must be a full https:// link.`);
    }
    if (typeof c.images !== 'undefined' && !Array.isArray(c.images)) {
      problems.push(`${label}: images لازم تكون قائمة (فاضية [] لو مفيش صور). | images must be a list.`);
    }
  });

  if (problems.length > 0) {
    throw new Error(
      `\n\n❌ فيه ${problems.length} مشكلة في src/data/cases.json ومحتاجة تتصلح قبل النشر:\n` +
        problems.map((p, i) => `  ${i + 1}) ${p}`).join('\n') +
        `\n\nراجع docs/ADD-A-CASE.md، أو انسخ src/data/case-template.json وعدّل عليه.\n`,
    );
  }

  return raw as VeterinaryCase[];
}
