import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EXAM_SALT, HORSES_EXAM } from '../data/exam';
import { SHEEP_EXAM, SHEEP_EXAM_SALT } from '../data/sheep-exam';
import { PETS_EXAM, PETS_EXAM_SALT } from '../data/pets-exam';
import { CATTLE_BACTERIAL_EXAM, CATTLE_BACTERIAL_EXAM_SALT } from '../data/cattle-bacterial-exam';
import { CATTLE_VIRAL_EXAM, CATTLE_VIRAL_EXAM_SALT } from '../data/cattle-viral-exam';
import { CATTLE_PARASITIC_EXAM, CATTLE_PARASITIC_EXAM_SALT } from '../data/cattle-parasitic-exam';
import { CALF_EXAM, CALF_EXAM_SALT } from '../data/calf-exam';
import type { ExamQuestion } from '../data/exam-types';
import { getAnimal, getCourse } from '@/data/courses-index';
import { clearExamAnswers, loadExam, saveExam, type ExamAnswer } from '@/lib/exam-store';
import { newSeed, seededOrder } from '@/lib/shuffle';

/**
 * One exam for the whole course.
 *
 * The correct option is not in the data as an index: each question carries a
 * SHA-256 hash of salt + id + correct index, and the page hashes the option the
 * reader picked. Nothing in the shipped bundle says which option is right until
 * the reader answers. Explanations are base64 for the same reason.
 */

const sha256Hex = async (text: string) => {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

const decodeExplanation = (b64: string) => {
  try {
    const binary = atob(b64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return '';
  }
};

export function CourseExam() {
  const { animal = 'horses', course = 'horse-diseases' } = useParams();
  const base = `/courses/${animal}/${course}`;
  const exams: Record<string, { questions: ExamQuestion[]; salt: string }> = {
    'horse-diseases': { questions: HORSES_EXAM, salt: EXAM_SALT },
    'sheep-diseases': { questions: SHEEP_EXAM, salt: SHEEP_EXAM_SALT },
    'pets-diseases': { questions: PETS_EXAM, salt: PETS_EXAM_SALT },
    'cattle-bacterial': { questions: CATTLE_BACTERIAL_EXAM, salt: CATTLE_BACTERIAL_EXAM_SALT },
    'cattle-viral': { questions: CATTLE_VIRAL_EXAM, salt: CATTLE_VIRAL_EXAM_SALT },
    'cattle-parasitic': { questions: CATTLE_PARASITIC_EXAM, salt: CATTLE_PARASITIC_EXAM_SALT },
    'calf-diseases': { questions: CALF_EXAM, salt: CALF_EXAM_SALT },
  };
  const exam = exams[course] ?? exams['horse-diseases'];
  const questions = exam.questions;
  const salt = exam.salt;
  const animalRec = getAnimal(animal);
  const courseRec = getCourse(course);

  // الإجابات اللي اتجاوبت قبل كده على الجهاز، لو فيه. بتتفلتر على أسئلة
  // الامتحان الحالية عشان لو المحتوى اتغير ما تظهرش إجابات لأسئلة مش موجودة.
  const [answers, setAnswers] = useState<Record<string, ExamAnswer>>(() => {
    const saved = loadExam(course).answers;
    const valid: Record<string, ExamAnswer> = {};
    for (const q of exam.questions) {
      const a = saved[q.id];
      if (a && typeof a.picked === 'number' && typeof a.correct === 'number') valid[q.id] = a;
    }
    return valid;
  });
  const [best, setBest] = useState(() => loadExam(course).best);
  // ترتيب الاختيارات لكل سؤال في المحاولة دي. البذرة محفوظة مع إجابات
  // المحاولة، فالترتيب ما بيتغيرش لو الصفحة اتعملها reload أو الشاشة قفلت.
  const [seed, setSeed] = useState(() => {
    const rec = loadExam(course);
    if (rec.seed) return rec.seed;
    const fresh = newSeed();
    saveExam(course, { answers: rec.answers, best: rec.best, seed: fresh });
    return fresh;
  });
  const [busy, setBusy] = useState<string | null>(null);
  const [showScore, setShowScore] = useState(false);

  const answered = Object.keys(answers).length;
  const score = useMemo(
    () => Object.values(answers).filter((a) => a.picked === a.correct).length,
    [answers],
  );
  const missed = questions.filter((q) => {
    const a = answers[q.id];
    return a && a.picked !== a.correct;
  });

  // أحسن نتيجة بتتسجل لما الطالب يجاوب الامتحان كله ويشوف نتيجته، مش نصّه،
  // عشان الرقم يبقى نتيجة امتحان حقيقي ويقدر يقارن بيه المرة الجاية.
  const revealScore = () => {
    setShowScore(true);
    if (answered === questions.length && (!best || score > best.score)) {
      const nextBest = { score, total: questions.length, at: Date.now() };
      setBest(nextBest);
      saveExam(course, { answers, best: nextBest, seed });
    }
  };

  // بعد ما يشوف نتيجته: يرجع بس الأسئلة اللي غلط فيها، والإجابات الصح تفضل
  // زي ما هي. الطالب بيراجع غلطه بدل ما يعيد العشرين سؤال كلهم.
  const retryMissed = () => {
    const keep: Record<string, ExamAnswer> = {};
    for (const [id, a] of Object.entries(answers)) {
      if (a.picked === a.correct) keep[id] = a;
    }
    const fresh = newSeed();
    setAnswers(keep);
    setShowScore(false);
    setSeed(fresh);
    saveExam(course, { answers: keep, best, seed: fresh });
  };

  const restart = () => {
    if (!window.confirm('تحب تمسح الإجابات اللي جاوبتها وتبدأ الامتحان من الأول؟')) return;
    const fresh = newSeed();
    setAnswers({});
    setShowScore(false);
    setSeed(fresh);
    clearExamAnswers(course, fresh);
  };

  const pick = async (id: string, index: number) => {
    if (answers[id] || busy) return;
    const question = questions.find((q) => q.id === id);
    if (!question) return;
    setBusy(id);
    const hashes = await Promise.all(
      question.options.map((_, i) => sha256Hex(`${salt}${id}${i}`)),
    );
    const correct = hashes.findIndex((h) => h === question.answerHash);
    setAnswers((prev) => {
      const next = { ...prev, [id]: { picked: index, correct } };
      saveExam(course, { answers: next, best, seed });
      return next;
    });
    setBusy(null);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 pt-24 pb-10 md:pt-28">
      <nav className="mb-6 text-sm text-[var(--muted-ink)]">
        <Link to="/courses" className="hover:underline">الكورسات</Link>
        <span className="mx-2">/</span>
        <Link to={`/courses/${animal}`} className="hover:underline">{animalRec?.nameAr ?? animal}</Link>
        <span className="mx-2">/</span>
        <Link to={base} className="hover:underline">{courseRec?.titleAr ?? course}</Link>
      </nav>

      <h1 className="mb-2 text-2xl font-bold text-[var(--ink)]">
        امتحان كورس {courseRec?.titleAr ?? ''}
        <span className="ms-2 text-sm font-normal text-[var(--muted-ink)]">Course exam</span>
      </h1>
      <p className="mb-8 text-sm text-[var(--muted-ink)]" dir="rtl">
        {questions.length} سؤال اختيار من متعدد، إنجليزي. كل سؤال بيتجاوب مرة واحدة، وبعدها
        بيظهر الاختيار الصح وشرح قصير بيرجّعك للدرس. النتيجة في الآخر ومعاها الدروس اللي
        محتاجة مراجعة.
      </p>

      {answered > 0 && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
          <span className="text-sm text-[var(--muted-ink)]">
            إجاباتك محفوظة على الجهاز: جاوبت {answered} من {questions.length}.
            {best ? ` أحسن نتيجة ${best.score} من ${best.total}.` : ''}
          </span>
          <button
            type="button"
            onClick={restart}
            className="rounded-lg border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[#49c48c]"
          >
            ابدأ من جديد
          </button>
        </div>
      )}

      <ol className="space-y-8" dir="ltr">
        {questions.map((q, qi) => {
          const state = answers[q.id];
          // الترتيب اللي بيتعرض بيه: القيمة هي رقم الاختيار الأصلي.
          const order = seededOrder(seed, q.id, q.options.length);
          return (
            <li key={q.id} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5" dir="ltr">
              <p className="mb-4 text-base font-semibold text-[var(--ink)]" dir="ltr">
                {qi + 1}. {q.prompt}
              </p>
              <ul className="space-y-2">
                {order.map((oi, shown) => {
                  const option = q.options[oi];
                  const isPicked = state?.picked === oi;
                  const isCorrect = state && state.correct === oi;
                  const locked = Boolean(state);
                  return (
                    <li key={oi}>
                      <button
                        type="button"
                        onClick={() => pick(q.id, oi)}
                        disabled={locked}
                        dir="ltr"
                        className={[
                          'w-full rounded-lg border px-4 py-2.5 text-left text-sm transition',
                          locked && isCorrect
                            ? 'border-[#49c48c] bg-[var(--tint)] font-semibold text-[var(--ok-ink)]'
                            : isPicked
                              ? 'border-[var(--danger-line)] bg-[var(--danger-bg)] text-[var(--danger-ink)]'
                              : locked
                                ? 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted-ink)]'
                                : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[#49c48c] hover:bg-[var(--tint)]',
                        ].join(' ')}
                      >
                        <span className="me-2 font-mono text-xs text-[var(--muted-ink)]">
                          {String.fromCharCode(65 + shown)}.
                        </span>
                        {option}
                        {locked && isCorrect && <span className="ms-2 text-xs">correct</span>}
                        {isPicked && !isCorrect && <span className="ms-2 text-xs">your answer</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {state && (
                <div className="mt-4 rounded-lg bg-[var(--page)] p-3 text-sm text-[var(--ink)]" dir="ltr">
                  <p>{decodeExplanation(q.explanationB64)}</p>
                  <Link
                    to={`${base}/${q.lesson}`}
                    className="mt-2 inline-block text-xs font-semibold text-[var(--accent-ink)] hover:underline"
                    dir="ltr"
                  >
                    Read the lesson: {q.lessonTitleAr}
                  </Link>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-10 rounded-xl border border-[#49c48c] bg-[var(--tint)] p-5">
        {!showScore ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[var(--ok-ink)]">
              Answered {answered} of {questions.length}.
            </p>
            <button
              type="button"
              onClick={revealScore}
              disabled={answered === 0}
              className="rounded-lg bg-[#1f6f4f] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
            >
              Show my score
            </button>
          </div>
        ) : (
          <div dir="ltr">
            <p className="text-lg font-bold text-[var(--ok-ink)]">
              Score: {score} / {questions.length}
            </p>
            {missed.length === 0 ? (
              <p className="mt-2 text-sm text-[var(--ok-ink)]">Nothing missed.</p>
            ) : (
              <>
                <button
                  type="button"
                  onClick={retryMissed}
                  className="mt-3 rounded-lg border border-[var(--danger-ink)] px-4 py-2 text-sm font-semibold text-[var(--danger-ink)]"
                >
                  Retry the {missed.length} I missed
                </button>
                <p className="mt-4 text-sm font-semibold text-[var(--danger-ink)]">Reread these lessons:</p>
                <ul className="mt-2 space-y-1 text-sm text-[var(--ink)]">
                  {missed.map((q) => (
                    <li key={q.id}>
                      Question {questions.findIndex((x) => x.id === q.id) + 1} —{' '}
                      <Link to={`${base}/${q.lesson}`} className="text-[var(--accent-ink)] hover:underline">
                        {q.lessonTitleAr}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>

      <p className="mt-8 text-center text-sm">
        <Link to={base} className="text-[var(--accent-ink)] hover:underline">
          رجوع لكورس {courseRec?.titleAr ?? ''}
        </Link>
      </p>
    </div>
  );
}
