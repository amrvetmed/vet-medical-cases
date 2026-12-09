import type { AnimalGroup, Course, CourseLesson } from './course-types';
import { NEUTRAL_CREDIT } from './course-types';

// التحقق من بيانات الكورسات وقت البناء.
// لو حقل مطلوب فاضي، أو درس مربوط بكورس مش موجود، أو رجع اسم محاضر أو طالب في النص،
// أو درس طلع أقصر من الحد الأدنى (استخراج ناقص)، البناء بيفشل وماينشرش صفحة ناقصة.

// أسماء المحاضرين والطلاب ممنوعة في أي مكان على الموقع. عشان لو حد رجّعها بالغلط البناء يفشل.
const NAME_BLOCKLIST: RegExp[] = [
  /مجدي/,
  /Magdy/i,
  /سلامة/,
  /سالمة/,
  // «د.» لوحدها في أول الكلمة = لقب قبل اسم محاضر
  /(?<![\u0600-\u06FF])د\.\s*[\u0600-\u06FF]/,
  /\bDr\b\.?\s*[A-Z]/,
  /أ\.?\s*د\.\s*[\u0600-\u06FF]/,
  /دكتور\s+[\u0600-\u06FF]{3,}/,
  /الدكتور/,
];

// علامات «غير واضح» ممنوعة في النسخة المنشورة. اللي مش واضح بيتشال، ومكانه بيتسجل في تقرير منفصل.
const PLACEHOLDER_BLOCKLIST: RegExp[] = [/غير واضح/, /غير مقروء/, /\[\.\.\.\]/, /\?\?\?/];

const MIN_LESSON_BODY = 350; // حروف على الأقل في متن الدرس، عشان درس نصه ناقص ماينشرش

export function lessonBodyLength(lesson: CourseLesson): number {
  let n = 0;
  for (const s of lesson.sections) {
    n += s.headingAr.length;
    for (const p of s.body) n += p.trim().length;
    if (s.table) {
      for (const c of s.table.head) n += c.trim().length;
      for (const row of s.table.rows) for (const c of row) n += c.trim().length;
    }
  }
  for (const p of lesson.examPoints ?? []) n += p.trim().length;
  return n;
}

function textFields(item: Record<string, unknown>): string[] {
  const out: string[] = [];
  const walk = (v: unknown) => {
    if (typeof v === 'string') out.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v as Record<string, unknown>).forEach(walk);
  };
  walk(item);
  return out;
}

export function validateCourses(
  rawAnimals: unknown,
  rawCourses: unknown,
  rawLessons: unknown,
): { animals: AnimalGroup[]; courses: Course[]; lessons: CourseLesson[] } {
  const problems: string[] = [];
  const animals = rawAnimals as AnimalGroup[];
  const courses = rawCourses as Course[];
  const lessons = rawLessons as CourseLesson[];

  if (!Array.isArray(animals) || animals.length === 0) {
    problems.push('courses.ts: قائمة الحيوانات فاضية أو مش قائمة.');
  }
  const animalSlugs = new Set<string>();
  for (const a of animals) {
    for (const f of ['slug', 'nameAr', 'nameEn', 'descriptionAr'] as const) {
      if (!a[f] || !String(a[f]).trim()) problems.push(`courses.ts — الحيوان "${a.slug ?? '?'}": الحقل "${f}" مطلوب وفاضي.`);
    }
    if (animalSlugs.has(a.slug)) problems.push(`courses.ts — الحيوان "${a.slug}": مكرر.`);
    animalSlugs.add(a.slug);
  }

  const courseSlugs = new Set<string>();
  for (const c of courses) {
    const label = `courses.ts — الكورس "${c.slug ?? '?'}"`;
    for (const f of ['slug', 'animalSlug', 'titleAr', 'titleEn', 'descriptionAr', 'creditAr'] as const) {
      if (!c[f] || !String(c[f]).trim()) problems.push(`${label}: الحقل "${f}" مطلوب وفاضي.`);
    }
    if (!animalSlugs.has(c.animalSlug)) {
      problems.push(`${label}: animalSlug "${c.animalSlug}" مش موجود في قائمة الحيوانات.`);
    }
    if (c.creditAr !== NEUTRAL_CREDIT) {
      problems.push(`${label}: creditAr لازم يكون بالحرف «${NEUTRAL_CREDIT}».`);
    }
    if (courseSlugs.has(c.slug)) problems.push(`${label}: مكرر.`);
    courseSlugs.add(c.slug);
  }

  const ordersByCourse = new Map<string, Set<number>>();
  for (const l of lessons) {
    const label = `courses.ts — الدرس "${l.slug ?? '?'}"`;
    if (!l.slug || !l.slug.trim()) problems.push(`${label}: الحقل "slug" مطلوب.`);
    if (!courseSlugs.has(l.courseSlug)) problems.push(`${label}: courseSlug "${l.courseSlug}" مش موجود في قائمة الكورسات.`);
    if (!l.titleAr || !l.titleAr.trim()) problems.push(`${label}: titleAr مطلوب.`);
    if (!Number.isInteger(l.order) || l.order < 1) problems.push(`${label}: order لازم يكون رقم صحيح من 1 وطالع.`);
    if (!Array.isArray(l.sections) || l.sections.length === 0) {
      problems.push(`${label}: sections فاضية، الدرس لازم يكون فيه قسم واحد على الأقل.`);
    } else {
      for (const s of l.sections) {
        if (!s.headingAr || !s.headingAr.trim()) problems.push(`${label}: قسم بدون headingAr.`);
        const hasBody = Array.isArray(s.body) && s.body.some((p) => p.trim().length > 0);
        const hasTable = s.table && s.table.rows.length > 0;
        if (!hasBody && !hasTable) problems.push(`${label}: القسم "${s.headingAr}" فاضي (لا متن ولا جدول).`);
        if (s.table) {
          for (const row of s.table.rows) {
            if (row.length !== s.table.head.length) {
              problems.push(`${label}: جدول "${s.headingAr}" فيه صف عدد خلاياه ${row.length} مش ${s.table.head.length}.`);
            }
          }
        }
      }
    }
    const len = lessonBodyLength(l);
    if (len < MIN_LESSON_BODY) {
      problems.push(`${label}: متن الدرس ${len} حرف بس (الحد الأدنى ${MIN_LESSON_BODY}) — يبان استخراج ناقص.`);
    }
    const set = ordersByCourse.get(l.courseSlug) ?? new Set<number>();
    if (set.has(l.order)) problems.push(`${label}: order ${l.order} مكرر جوه الكورس "${l.courseSlug}".`);
    set.add(l.order);
    ordersByCourse.set(l.courseSlug, set);

    for (const text of textFields(l as unknown as Record<string, unknown>)) {
      for (const re of NAME_BLOCKLIST) {
        if (re.test(text)) problems.push(`${label}: فيه اسم محاضر أو طالب في النص (${re}). النص: "${text.slice(0, 60)}…"`);
      }
      for (const re of PLACEHOLDER_BLOCKLIST) {
        if (re.test(text)) problems.push(`${label}: فيه علامة «غير واضح» أو placeholder في النص: "${text.slice(0, 60)}…"`);
      }
      if (/https?:\/\//.test(text)) problems.push(`${label}: ممنوع لينكات جوه متن الدرس: "${text.slice(0, 60)}…"`);
    }
  }

  if (problems.length > 0) {
    throw new Error(
      `\n\n❌ فيه ${problems.length} مشكلة في src/data/courses.ts ومحتاجة تتصلح قبل النشر:\n` +
        problems.slice(0, 60).map((p, i) => `  ${i + 1}) ${p}`).join('\n') +
        (problems.length > 60 ? `\n  … وفيه ${problems.length - 60} مشكلة كمان.` : '') +
        '\n\nراجع src/data/course-types.ts للشكل المطلوب.\n',
    );
  }

  return { animals, courses, lessons };
}
