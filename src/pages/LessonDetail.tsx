import { Link, useParams } from 'react-router-dom';
import { ChevronRight, ChevronLeft, BookOpen, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { getAnimal, getCourse, getLesson, lessonNeighbours } from '@/data/courses-index';

export function LessonDetail() {
  const { animal: animalSlug, course: courseSlug, lesson: lessonSlug } = useParams();
  const animal = getAnimal(animalSlug);
  const course = getCourse(courseSlug);
  const lesson = getLesson(courseSlug, lessonSlug);

  if (!animal || !course || !lesson) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="container-custom mx-auto text-center">
          <h1 className="text-2xl font-bold text-[#06474a] mb-4">الدرس ده مش موجود</h1>
          <Link to="/courses" className="text-[#49c48c] hover:underline">رجوع لكل الكورسات</Link>
        </div>
      </div>
    );
  }

  const { position, total, prev, next } = lessonNeighbours(course.slug, lesson.slug);
  const base = `/courses/${animal.slug}/${course.slug}`;

  return (
    <div className="min-h-screen pt-20">
      <section className="pt-8 pb-10 md:pt-12 md:pb-14 bg-[#06474a] text-white">
        <div className="container-custom mx-auto max-w-3xl">
          <nav className="text-sm text-white/60 mb-4 flex items-center gap-1 flex-wrap">
            <Link to="/courses" className="hover:text-white">الكورسات</Link>
            <span>/</span>
            <Link to={`/courses/${animal.slug}`} className="hover:text-white">{animal.nameAr}</Link>
            <span>/</span>
            <Link to={base} className="hover:text-white">{course.titleAr}</Link>
          </nav>
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <Badge className="bg-[#49c48c] text-white">الدرس {position} من {total}</Badge>
            <Badge className="bg-white/10 text-white">{lesson.lectureAr}</Badge>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold leading-tight">{lesson.titleAr}</h1>
          {lesson.titleEn && <p className="text-white/70 mt-2 text-sm md:text-base">{lesson.titleEn}</p>}
          {lesson.summaryAr && <p className="text-white/80 mt-4 leading-relaxed">{lesson.summaryAr}</p>}
        </div>
      </section>

      <article className="py-8 md:py-12">
        <div className="container-custom mx-auto max-w-3xl">
          {lesson.sections.map((section, i) => (
            <section key={i} className="mb-8">
              <h2 className="text-lg md:text-xl font-bold text-[#06474a] mb-3 pb-2 border-b-2 border-[#f0f9f4]">
                {section.headingAr}
                {section.headingEn && (
                  <span className="text-sm font-normal text-[#717171] mr-2">({section.headingEn})</span>
                )}
              </h2>
              {section.body.length > 0 && (
                <div className="space-y-3">
                  {section.body.map((p, j) => (
                    <p key={j} className="text-[15px] md:text-base leading-8 text-[#2f2f2f]">
                      {p}
                    </p>
                  ))}
                </div>
              )}
              {section.table && (
                <div className="mt-4 -mx-4 px-4 overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#f0f9f4]">
                        {section.table.head.map((h, j) => (
                          <th key={j} className="border border-[#dcefe4] px-3 py-2 text-right font-semibold text-[#06474a]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, j) => (
                        <tr key={j} className={j % 2 ? 'bg-[#fafafa]' : 'bg-white'}>
                          {row.map((cell, k) => (
                            <td key={k} className="border border-[#eeeeee] px-3 py-2 align-top text-[#2f2f2f] leading-7">
                              {cell}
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
            <section className="mb-8 rounded-xl border border-[#49c48c] bg-[#f0f9f4] p-5">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#06474a] mb-3">
                <AlertCircle className="w-5 h-5 text-[#49c48c]" />
                نقاط الامتحان
              </h2>
              <ul className="space-y-2 list-disc pr-5">
                {lesson.examPoints.map((p, i) => (
                  <li key={i} className="text-[15px] leading-8 text-[#2f2f2f]">{p}</li>
                ))}
              </ul>
            </section>
          )}

          <div className="border-t border-[#eeeeee] pt-6 mt-10">
            <p className="text-xs text-[#717171] flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-[#49c48c]" />
              {course.creditAr}
              {lesson.sourcePages ? ` · ${lesson.sourcePages}` : ''}
            </p>
          </div>

          <nav className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {prev ? (
              <Link to={`${base}/${prev.slug}`} className="group rounded-xl border border-[#e6e6e6] p-4 hover:border-[#49c48c] transition-colors">
                <span className="flex items-center gap-1 text-xs text-[#717171] mb-1">
                  <ChevronRight className="w-4 h-4" /> الدرس السابق
                </span>
                <span className="text-sm font-semibold text-[#06474a]">{prev.titleAr}</span>
              </Link>
            ) : <span className="hidden sm:block" />}
            {next ? (
              <Link to={`${base}/${next.slug}`} className="group rounded-xl border border-[#e6e6e6] p-4 hover:border-[#49c48c] transition-colors sm:text-left">
                <span className="flex items-center gap-1 text-xs text-[#717171] mb-1 sm:justify-end">
                  الدرس التالي <ChevronLeft className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold text-[#06474a] block sm:text-left">{next.titleAr}</span>
              </Link>
            ) : <span className="hidden sm:block" />}
          </nav>

          <div className="mt-6 text-center">
            <Link to={base} className="text-sm text-[#06474a] hover:text-[#49c48c]">
              كل دروس {course.titleAr}
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
