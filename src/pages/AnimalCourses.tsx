import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { coursesOfAnimal, getAnimal, lessonsCountOfCourse } from '@/data/courses-index';

export function AnimalCourses() {
  const { animal: animalSlug } = useParams();
  const animal = getAnimal(animalSlug);
  const courses = coursesOfAnimal(animalSlug);

  if (!animal) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="container-custom mx-auto text-center">
          <h1 className="text-2xl font-bold text-[var(--ink)] mb-4">الحيوان ده مش موجود</h1>
          <Link to="/courses" className="text-[#49c48c] hover:underline">رجوع لكل الكورسات</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-[var(--brand)] text-white">
        <div className="container-custom mx-auto">
          <nav className="text-sm text-white/60 mb-4 flex items-center gap-1 flex-wrap">
            <Link to="/courses" className="hover:text-white">الكورسات</Link>
            <span>/</span>
            <span className="text-white">{animal.nameAr}</span>
          </nav>
          <Badge className="bg-white/10 text-white mb-4">{animal.nameEn}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">{animal.nameAr}</h1>
          <p className="text-white/80 leading-relaxed max-w-2xl">{animal.descriptionAr}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom mx-auto">
          <h2 className="text-xl font-bold text-[var(--ink)] mb-6">الكورسات</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {courses.map((course) => (
              <Link key={course.slug} to={`/courses/${animal.slug}/${course.slug}`} className="group">
                <Card className="h-full border border-[var(--line)] hover:border-[#49c48c] hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl bg-[var(--tint)] flex items-center justify-center text-[var(--ink)] group-hover:bg-[#49c48c] group-hover:text-white transition-colors">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <ChevronLeft className="w-5 h-5 text-[#49c48c] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--ink)] mb-1">{course.titleAr}</h3>
                    <p className="text-xs text-[var(--muted-ink)] mb-3">{course.titleEn}</p>
                    <p className="text-sm text-[var(--muted-ink)] leading-relaxed mb-4">{course.descriptionAr}</p>
                    <span className="text-xs text-[#49c48c] font-medium">
                      {lessonsCountOfCourse(course.slug)} درس
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/courses" className="inline-flex items-center gap-1 text-sm text-[var(--ink)] hover:text-[#49c48c]">
              <ChevronRight className="w-4 h-4" />
              كل الحيوانات
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
