import type { ExamQuestion } from './exam-types';

// التحقق من امتحان الكورس وقت البناء.
// الأسئلة إنجليزي بس، كل سؤال ٤ اختيارات وواحد صح (متخزن hash)، ومربوط بدرس موجود.

const ARABIC = /[\u0600-\u06FF]/;
const HEX64 = /^[a-f0-9]{64}$/;
const DEFAULT_EXPECTED_QUESTIONS = 20;
const MAX_PER_LESSON = 2;
const DEFAULT_MIN_LESSONS = 12;

const decode = (b64: string) => {
  try {
    const binary = atob(b64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return '';
  }
};

export function validateExam(
  questions: ExamQuestion[],
  lessonSlugs: string[],
  options: { expectedQuestions?: number; minLessons?: number } = {},
): ExamQuestion[] {
  const problems: string[] = [];
  const EXPECTED_QUESTIONS = options.expectedQuestions ?? DEFAULT_EXPECTED_QUESTIONS;
  const MIN_LESSONS = options.minLessons ?? DEFAULT_MIN_LESSONS;
  const known = new Set(lessonSlugs);

  if (questions.length !== EXPECTED_QUESTIONS) {
    problems.push(`عدد الأسئلة ${questions.length}، والمطلوب ${EXPECTED_QUESTIONS}.`);
  }

  const ids = new Set<string>();
  const perLesson = new Map<string, number>();

  questions.forEach((q, i) => {
    const label = `سؤال ${i + 1} (${q.id})`;
    if (!q.id) problems.push(`${label}: من غير id.`);
    if (ids.has(q.id)) problems.push(`${label}: id مكرر.`);
    ids.add(q.id);

    if (!q.prompt || q.prompt.trim().length < 10) problems.push(`${label}: نص السؤال قصير أو فاضي.`);
    if (q.options.length !== 4) problems.push(`${label}: ${q.options.length} اختيارات بدل ٤.`);
    if (new Set(q.options.map((o) => o.trim())).size !== q.options.length) {
      problems.push(`${label}: فيه اختيار مكرر.`);
    }
    if (q.options.some((o) => !o.trim())) problems.push(`${label}: فيه اختيار فاضي.`);
    if (!HEX64.test(q.answerHash)) problems.push(`${label}: answerHash مش SHA-256 hex.`);

    const explanation = decode(q.explanationB64);
    if (explanation.trim().length < 20) problems.push(`${label}: الشرح فاضي أو قصير.`);

    for (const text of [q.prompt, ...q.options, explanation]) {
      if (ARABIC.test(text)) problems.push(`${label}: فيه عربي في نص الامتحان: "${text.slice(0, 40)}…"`);
    }

    if (!known.has(q.lesson)) problems.push(`${label}: مربوط بدرس مش موجود: "${q.lesson}".`);
    perLesson.set(q.lesson, (perLesson.get(q.lesson) ?? 0) + 1);
  });

  for (const [slug, n] of perLesson) {
    if (n > MAX_PER_LESSON) problems.push(`الدرس "${slug}" عليه ${n} أسئلة (الحد ${MAX_PER_LESSON}).`);
  }
  if (perLesson.size < MIN_LESSONS) {
    problems.push(`الأسئلة مغطية ${perLesson.size} درس بس (الحد الأدنى ${MIN_LESSONS}).`);
  }

  if (problems.length > 0) {
    throw new Error(
      `\n\n❌ فيه ${problems.length} مشكلة في src/data/exam.ts:\n` +
        problems.map((p, i) => `  ${i + 1}) ${p}`).join('\n') +
        '\n',
    );
  }

  return questions;
}
