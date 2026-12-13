import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, ChevronLeft, BookOpen, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { getAnimal, getCourse, getLesson, lessonNeighbours } from '@/data/courses-index';
import { headingLabel } from '@/data/course-headings';
import { LessonCell, LessonHeading, LessonList, LessonParagraphs } from '@/components/LessonText';
import { SaveButton } from '@/components/SaveButton';
import { ShareButton } from '@/components/ShareButton';
import { setLessonDone, setResume, useProgressMap } from '@/lib/app-store';

export function LessonDetail() {
  const { animal: animalSlug, course: courseSlug, lesson: lessonSlug } = useParams();
  const animal = getAnimal(animalSlug);
  const course = getCourse(courseSlug);
  const lesson = getLesson(courseSlug, lessonSlug);
  const progressMap = useProgressMap();

  // مكان الوقوف بيتسجّل أول ما الدرس يتفتح، عشان يرجّعه له من غير تدوير.
  useEffect(() => {
    if (animal && course && lesson) {
      setResume(course.slug, {
        lessonSlug: lesson.slug,
        title: lesson.titleAr,
        href: `/courses/${animal.slug}/${course.slug}/${lesson.slug}`,
        at: Date.now(),
      });
    }
  }, [animal, course, lesson]);

  if (!animal || !course || !lesson) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="container-custom mx-auto text-center">
          <h1 className="text-2xl font-bold text-[var(--ink)] mb-4">الدرس ده مش موجود</h1>
          <Link to="/courses" className="text-[#49c48c] hover:underline">رجوع لكل الكورسات</Link>
        </div>
      </div>
    );
  }

  const { position, total, prev, next } = lessonNeighbours(course.slug, lesson.slug);
  const base = `/courses/${animal.slug}/${course.slug}`;

  return (
    <div className="min-h-screen">
      <section className="pt-24 pb-5 md:pt-28 md:pb-6 bg-[var(--brand)] text-white">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="text-sm text-white/60 mb-4 flex items-center gap-1 flex-wrap">
            <Link to="/courses" className="hover:text-white">الكورسات</Link>
            <span>/</span>
            <Link to={`/courses/${animal.slug}`} className="hover:text-white">{animal.nameAr}</Link>
            <span>/</span>
            <Link to={base} className="hover:text-white">{course.titleAr}</Link>
          </nav>
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <Badge className="bg-[#49c48c] text-white">الدرس {position} من {course.lessonsCount ?? total}</Badge>
            <Badge className="bg-white/10 text-white">{lesson.lectureAr}</Badge>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold leading-tight">{lesson.titleAr}</h1>
          {lesson.titleEn && <p className="text-white/70 mt-2 text-sm md:text-base">{lesson.titleEn}</p>}
          {lesson.summaryAr && <p className="text-white/80 mt-4 leading-relaxed">{lesson.summaryAr}</p>}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <SaveButton
              item={{
                type: 'lesson',
                id: `${course.slug}/${lesson.slug}`,
                title: lesson.titleAr,
                href: `${base}/${lesson.slug}`,
                meta: course.titleAr,
              }}
            />
            <ShareButton
              tone="dark"
              title={`${lesson.titleAr} | ${course.titleAr} | VetMed`}
              text={`${lesson.titleAr} — درس على VetMed`}
              path={`courses/${animalSlug}/${course.slug}/${lesson.slug}`}
            />
          </div>
        </div>
      </section>

      <article className="py-8 md:py-12">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          {lesson.sections.map((section, i) => (
            <section key={i} className="mb-8">
              <LessonHeading
                heading={
                  headingLabel(section.headingAr) ?? {
                    ar: section.headingAr,
                    en: section.headingEn ?? null,
                  }
                }
              />
              {section.body.length > 0 && <LessonParagraphs body={section.body} />}
              {section.table && (
                <div className="lesson-table-wrap mt-4 -mx-4 px-4">
                  <table className="w-full border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[var(--tint)]">
                        {section.table.head.map((h, j) => (
                          <th key={j} className="border border-[#dcefe4] px-3 py-2 text-right font-semibold text-[var(--ink)]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, j) => (
                        <tr key={j} className={j % 2 ? 'bg-[var(--surface-2)]' : 'bg-[var(--surface)]'}>
                          {row.map((cell, k) => (
                            <td key={k} dir="auto" className="border border-[#eeeeee] px-3 py-2.5 align-top text-[var(--ink)] leading-[1.85]">
                              <LessonCell text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {lesson.examPoints && lesson.examPoints.length > 0 && (
            <section className="lesson-exam mb-8 rounded-xl border border-[#49c48c] bg-[var(--tint)] p-5">
              <h2 className="lesson-heading !mt-0 !border-b-0 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-[#49c48c]" />
                <span className="lesson-heading-ar">نقاط الامتحان</span>
                <span className="lesson-heading-en">Exam points</span>
              </h2>
              <LessonList
                items={lesson.examPoints.map((p, i) => ({
                  number: i + 1,
                  text: p.replace(/^\d{1,2}[.)]\s*/, ''),
                }))}
              />
            </section>
          )}

          <div className="border-t border-[#eeeeee] pt-6 mt-10">
            <p className="text-xs text-[var(--muted-ink)] flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-[#49c48c]" />
              {course.creditAr}
              {lesson.sourcePages ? ` · ${lesson.sourcePages}` : ''}
            </p>
          </div>

          <nav className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {prev ? (
              <Link to={`${base}/${prev.slug}`} className="group rounded-xl border border-[var(--line)] p-4 hover:border-[#49c48c] transition-colors">
                <span className="flex items-center gap-1 text-xs text-[var(--muted-ink)] mb-1">
                  <ChevronRight className="w-4 h-4" /> الدرس السابق
                </span>
                <span className="text-sm font-semibold text-[var(--ink)]">{prev.titleAr}</span>
              </Link>
            ) : <span className="hidden sm:block" />}
            {next ? (
              <Link to={`${base}/${next.slug}`} className="group rounded-xl border border-[var(--line)] p-4 hover:border-[#49c48c] transition-colors sm:text-left">
                <span className="flex items-center gap-1 text-xs text-[var(--muted-ink)] mb-1 sm:justify-end">
                  الدرس التالي <ChevronLeft className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold text-[var(--ink)] block sm:text-left">{next.titleAr}</span>
              </Link>
            ) : (
              <Link to={`${base}/exam`} className="group rounded-xl border border-[#49c48c] bg-[var(--tint)] p-4 hover:shadow-md transition-colors sm:text-left">
                <span className="flex items-center gap-1 text-xs text-[var(--muted-ink)] mb-1 sm:justify-end">
                  امتحان الكورس · Course exam <ChevronLeft className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold text-[var(--ink)] block sm:text-left">{course.lessonsCount ?? total} سؤال على دروس الكورس</span>
              </Link>
            )}
          </nav>

          <div className="mt-8 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-4">
            {(() => {
              const done = (progressMap[course.slug] ?? []).includes(lesson.slug);
              const doneCount = (progressMap[course.slug] ?? []).length;
              return done ? (
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#49c48c] text-white text-xs">✓</span>
                  <div>
                    <p className="text-sm font-bold text-[var(--ink)]">خلّصت الدرس ده</p>
                    <p className="text-xs text-[var(--muted-ink)] mt-1">
                      {doneCount} من {total} درس في {course.titleAr}. اللي بعده جاهز.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-[var(--ink)] font-medium">خلصت الدرس؟ علّمه عشان تعرف وصلت فين.</p>
                  <button
                    type="button"
                    onClick={() => setLessonDone(course.slug, lesson.slug, true)}
                    className="rounded-lg bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0a5a5d]"
                  >
                    خلّصت الدرس ده
                  </button>
                </div>
              );
            })()}
          </div>

          <div className="mt-6 text-center">
            <Link to={base} className="text-sm text-[var(--ink)] hover:text-[#49c48c]">
              كل دروس {course.titleAr}
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
