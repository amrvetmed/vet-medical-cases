import { Link } from 'react-router-dom';
import { ChevronLeft, Layers, Stethoscope } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { EXAM_SECTION } from '@/lib/exam-section';

// امتحن نفسك: بنك الأسئلة وتحدي الحالة في صفحة لوحدهم، مش فوق الكورسات.
export function ExamYourself() {
  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-[var(--brand)] text-white">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{EXAM_SECTION.label}</h1>
            <p className="text-base md:text-lg text-white/80 leading-relaxed">
              بنك أسئلة الكورسات، وتحدي حالة من غير تشخيص. الاتنين بيتصححوا لك على طول.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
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
    </div>
  );
}
