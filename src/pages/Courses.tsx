import { Link } from 'react-router-dom';
import { ChevronLeft, BookOpen, GraduationCap, Layers, Stethoscope } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { animals } from '@/data/courses';
import { coursesOfAnimal, lessonsCountOfAnimal } from '@/data/courses-index';

export function Courses() {
  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-[var(--brand)] text-white">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="bg-white/10 text-white mb-4">الكورسات</Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">كورسات بالترتيب</h1>
            <p className="text-base md:text-lg text-white/80 leading-relaxed">
              ملازم المحاضرات مقسّمة دروس، حيوان بمحاضرة بمحاضرة. اختار الحيوان الأول، وبعدين الكورس،
              وبعدين الدرس.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding pb-0">
        <div className="container-custom mx-auto">
          <Link to="/bank" className="group block">
            <Card className="border border-[var(--line)] hover:border-[#49c48c] hover:shadow-lg transition-all duration-300">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[var(--tint)] flex items-center justify-center text-[var(--ink)] group-hover:bg-[#49c48c] group-hover:text-white transition-colors shrink-0">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-[var(--ink)]">بنك الأسئلة</h2>
                  <p className="text-xs text-[var(--muted-ink)] leading-relaxed">
                    أسئلة الكورسات بالنوع وبالجهاز، وأي سؤال تغلط فيه بيرجع تاني لحد ما تجاوبه صح.
                  </p>
                </div>
                <ChevronLeft className="w-5 h-5 text-[#49c48c] ms-auto shrink-0" />
              </CardContent>
            </Card>
          </Link>

          <Link to="/cards" className="group block mt-3">
            <Card className="border border-[var(--line)] hover:border-[#49c48c] hover:shadow-lg transition-all duration-300">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[var(--tint)] flex items-center justify-center text-[var(--ink)] group-hover:bg-[#49c48c] group-hover:text-white transition-colors shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-[var(--ink)]">تحدي الحالة</h2>
                  <p className="text-xs text-[var(--muted-ink)] leading-relaxed">
                    حالة من غير تشخيص: قول التشخيص، ولو مش عارف الصفحة تشرحلك من الأعراض، وبعدها أسئلة. تشتغل من غير نت بعد أول فتح.
                  </p>
                </div>
                <ChevronLeft className="w-5 h-5 text-[#49c48c] ms-auto shrink-0" />
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {animals.map((animal) => {
              const animalCourses = coursesOfAnimal(animal.slug);
              const lessonsCount = lessonsCountOfAnimal(animal.slug);
              return (
                <Link key={animal.slug} to={`/courses/${animal.slug}`} className="group">
                  <Card className="h-full border border-[var(--line)] hover:border-[#49c48c] hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-12 h-12 rounded-xl bg-[var(--tint)] flex items-center justify-center text-[var(--ink)] group-hover:bg-[#49c48c] group-hover:text-white transition-colors">
                          <GraduationCap className="w-6 h-6" />
                        </div>
                        <ChevronLeft className="w-5 h-5 text-[#49c48c] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <h2 className="text-xl font-bold text-[var(--ink)] mb-1">{animal.nameAr}</h2>
                      <p className="text-sm text-[var(--muted-ink)] mb-4 leading-relaxed">{animal.descriptionAr}</p>
                      <div className="flex items-center gap-4 text-xs text-[var(--muted-ink)]">
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4 text-[#49c48c]" />
                          {animalCourses.length} كورس
                        </span>
                        <span>{lessonsCount} درس</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
