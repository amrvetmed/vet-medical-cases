import { Briefcase, MapPin, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { JobForm } from '@/components/JobForm';
import { jobs } from '@/data/jobs';

// صفحة الوظائف: قايمة الوظائف المنشورة (بعد المراجعة) وفورم تقديم وظيفة.
// القايمة بتقرأ من src/data/jobs.ts، ولو فاضية بنقول كده بصراحة بدل ما نعرض
// كروت فاضية أو رقم صفر كإحصائية.
export function Jobs() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-10 md:py-14 bg-[#06474a] text-white">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Badge className="bg-white/10 text-white mb-3">الوظائف</Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">الوظائف البيطرية</h1>
            <p className="text-white/80 leading-relaxed">
              وظائف في العيادات والمستشفيات وشركات الأعلاف والأدوية، لأطباء بيطريين وطلاب
              وخريجين. كل وظيفة بتتراجع قبل ما تتنشر.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-white">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#06474a] mb-6">الوظائف المنشورة</h2>

          {jobs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#dcdcdc] bg-[#f9f9fa] p-8 md:p-10 text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#f0f9f4] flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-7 h-7 text-[#49c48c]" />
              </div>
              <p className="text-[#06474a] font-medium mb-1">مفيش وظائف منشورة لحد الآن</p>
              <p className="text-[#717171] text-sm leading-relaxed">
                أول ما توصل وظيفة وتتراجع، هتظهر هنا.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:gap-5">
              {jobs.map((job) => (
                <Card key={job.id} className="border-[#eaeaea] bg-white">
                  <CardContent className="p-5 md:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-[#06474a] mb-1">{job.title}</h3>
                        <p className="text-sm text-[#717171]">{job.employer}</p>
                      </div>
                      <Badge className="bg-[#f0f9f4] text-[#06474a]">{job.typeAr}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-[#717171] mb-3">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#49c48c]" />
                        {job.city}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#49c48c]" />
                        {job.postedDate}
                      </span>
                    </div>
                    <p className="text-sm text-[#717171] leading-relaxed mb-3">{job.description}</p>
                    <p className="text-sm text-[#06474a] break-words">
                      <span className="font-medium">للتواصل: </span>
                      {job.contact}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-10 md:py-14 bg-[#f9f9fa]">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-[#06474a] mb-2">
              عندك وظيفة تعرضها؟
            </h2>
            <p className="text-[#717171] mb-6 leading-relaxed">
              اكتب تفاصيل الوظيفة تحت، وهنراجعها وننشرها على الصفحة لو مناسبة.
            </p>
            <Card className="border-[#eaeaea]">
              <CardContent className="p-6 md:p-8">
                <JobForm />
              </CardContent>
            </Card>
            <p className="mt-4 text-sm text-[#717171] leading-relaxed">
              الوظائف بتتراجع قبل النشر، فمش بتظهر على الصفحة على طول.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
