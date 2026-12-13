import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ListOrdered } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { NewBadge } from '@/components/NewBadge';
import { isNew } from '@/lib/new-content';
import { ResumeCard } from '@/components/ResumeCard';
import { useProgressMap } from '@/lib/app-store';
import { Card, CardContent } from '@/components/ui/card';
import { getAnimal, getCourse, lessonsOfCourse } from '@/data/courses-index';

export function CourseLessons() {
  const { animal: animalSlug, course: courseSlug } = useParams();
  const animal = getAnimal(animalSlug);
  const course = getCourse(courseSlug);
  const lessons = lessonsOfCourse(courseSlug);
  const progressMap = useProgressMap();

  if (!animal || !course) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="container-custom mx-auto text-center">
          <h1 className="text-2xl font-bold text-[var(--ink)] mb-4">الكورس ده مش موجود</h1>
          <Link to="/courses" className="text-[#49c48c] hover:underline">رجوع لكل الكورسات</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="bg-[var(--brand)] text-white pt-24 pb-10 px-4 sm:px-6 lg:px-8 md:pt-28 md:pb-14">
        <div className="container-custom mx-auto">
          <nav className="text-sm text-white/60 mb-4 flex items-center gap-1 flex-wrap">
            <Link to="/courses" className="hover:text-white">الكورسات</Link>
            <span>/</span>
            <Link to={`/courses/${animal.slug}`} className="hover:text-white">{animal.nameAr}</Link>
            <span>/</span>
            <span className="text-white">{course.titleAr}</span>
          </nav>
          <Badge className="bg-white/10 text-white mb-4">{course.titleEn}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">{course.titleAr}</h1>
          <p className="text-white/80 leading-relaxed max-w-2xl">{course.descriptionAr}</p>
          <p className="text-white/60 text-sm mt-3">{lessons.length} من {course.lessonsCount ?? lessons.length} درس بالترتيب</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom mx-auto max-w-3xl">
          <ResumeCard courseSlug={course.slug} />
          {(() => {
            const done = (progressMap[course.slug] ?? []).length;
            const pct = Math.round((done / Math.max(1, lessons.length)) * 100);
            return (
              <div className="mb-6">
                <div className="mb-1 flex items-center justify-between text-xs text-[var(--muted-ink)]">
                  <span>خلّصت {done} من {lessons.length} درس</span>
                  <span>{pct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#eef2f1]">
                  <div className="h-full rounded-full bg-[#49c48c]" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })()}
          <h2 className="text-xl font-bold text-[var(--ink)] mb-6 flex items-center gap-2">
            <ListOrdered className="w-5 h-5 text-[#49c48c]" />
            الدروس
          </h2>
          <ol className="space-y-3">
            {lessons.map((lesson) => {
              const done = (progressMap[course.slug] ?? []).includes(lesson.slug);
              return (
              <li key={lesson.slug}>
                <Link to={`/courses/${animal.slug}/${course.slug}/${lesson.slug}`} className="group block">
                  <Card className="border border-[var(--line)] hover:border-[#49c48c] hover:shadow-md transition-all duration-300">
                    <CardContent className="p-4 flex items-center gap-4">
                      <span
                        aria-label={done ? 'درس مكتمل' : `الدرس ${lesson.order}`}
                        className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                          done
                            ? 'bg-[#49c48c] text-white'
                            : 'bg-[var(--tint)] text-[var(--ink)] group-hover:bg-[#49c48c] group-hover:text-white'
                        }`}
                      >
                        {done ? '✓' : lesson.order}
                      </span>
                      <div className="min-w-0 flex-1">
                        {isNew('lesson', `${course.slug}/${lesson.slug}`) && <NewBadge className="mb-1" />}
                        <p className="font-semibold text-[var(--ink)] leading-snug">{lesson.titleAr}</p>
                        <p className="text-xs text-[var(--muted-ink)] mt-0.5">
                          {lesson.lectureAr}
                          {lesson.titleEn ? ` · ${lesson.titleEn}` : ''}
                        </p>
                      </div>
                      {done && <span className="shrink-0 text-xs font-semibold text-[var(--accent-ink)]">تم</span>}
                      <ChevronLeft className="w-5 h-5 shrink-0 text-[#49c48c] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </CardContent>
                  </Card>
                </Link>
              </li>
              );
            })}
          </ol>
          <Link to={`/courses/${animal.slug}/${course.slug}/exam`} className="group block mt-6">
            <Card className="border border-[#49c48c] bg-[var(--tint)] hover:shadow-md transition-all duration-300">
              <CardContent className="p-4 flex items-center gap-4">
                <span className="w-9 h-9 shrink-0 rounded-full bg-[#49c48c] text-white flex items-center justify-center text-sm font-bold">★</span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[var(--ink)] leading-snug">امتحان الكورس · Course exam</p>
                  <p className="text-xs text-[var(--muted-ink)] mt-0.5">٢٠ سؤال اختيار من متعدد على الدروس الخمستاشر</p>
                </div>
                <ChevronLeft className="w-5 h-5 shrink-0 text-[#49c48c]" />
              </CardContent>
            </Card>
          </Link>
          <div className="mt-8 flex items-center justify-between text-sm">
            <Link to={`/courses/${animal.slug}`} className="inline-flex items-center gap-1 text-[var(--ink)] hover:text-[#49c48c]">
              <ChevronRight className="w-4 h-4" />
              كل كورسات {animal.nameAr}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
