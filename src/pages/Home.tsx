import { useEffect, useRef } from 'react';
import { EXAM_SECTION } from '@/lib/exam-section';
import { Link } from 'react-router-dom';
import { ArrowLeft, Stethoscope, BookOpen, Users, Award, ChevronLeft, BookOpen as BookIcon, Lightbulb, ClipboardCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// الصفحة الرئيسية بتعرض أرقام وأحدث ٣ حالات وأحدث ٣ مقالات وقائمة الحيوانات.
// البيانات دي بتتولد وقت البناء من نفس ملفات المحتوى (virtual:content-index)،
// فالصفحة مش بتحتاج تنزّل نص كل الحالات ودروس الكورسات عشان تظهر.
import { contentIndex } from 'virtual:content-index';
// نصائح من الفيلد: الشريط بيعرض مقتطفات من النصائح الحقيقية اللي وصلت.
import { fieldTips } from '@/data/tips';
import { NewSinceStrip } from '@/components/NewSinceStrip';
import { NotifyCard } from '@/components/NotifyCard';
import { DailyChallengeCard } from '@/components/DailyChallengeCard';
import { ContinueCard } from '@/components/ContinueCard';

export function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // الأرقام بتتحسب من المحتوى الفعلي وقت البناء، فبتزيد وتنقص لوحدها مع الحالات والمقالات
  const stats = {
    cases: contentIndex.counts.cases,
    articles: contentIndex.counts.articles,
    lessons: contentIndex.counts.lessons,
  };

  // أحدث الحالات المنشورة، الأحدث الأول (جاهزة من البناء)
  const latestCases = contentIndex.latestCases;
  const latestArticles = contentIndex.latestArticles;
  const animals = contentIndex.animals;

  // الأحدث الأول، وآخر ٨ نصائح بس في الشريط
  const homeTips = [...fieldTips]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          {/* صورة الهيرو كانت 146 كيلوبايت JPEG بتنزل كاملة على الموبايل.
              دلوقتي المتصفح بيختار أصغر مقاس WebP يكفيه (23/34/59 كيلوبايت)،
              والـ JPEG القديم باقي كخطة بديلة للمتصفحات القديمة. */}
          <picture className="block w-full h-full">
            <source
              type="image/webp"
              sizes="100vw"
              srcSet={`${import.meta.env.BASE_URL}hero-vet-540.webp 540w, ${import.meta.env.BASE_URL}hero-vet-720.webp 720w, ${import.meta.env.BASE_URL}hero-vet-1080.webp 1080w`}
            />
            <img
              src={`${import.meta.env.BASE_URL}hero-vet.jpg`}
              alt="Veterinary care"
              width={1200}
              height={1800}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-l from-[#06474a]/90 via-[#06474a]/70 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 container-custom mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <Badge className="bg-[#49c48c]/20 text-[#49c48c] border-[#49c48c]/30 px-4 py-1.5 text-sm">
                منصة تعليمية بيطرية
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                مرجعك في
                <span className="block text-[#49c48c]">الحالات البيطرية</span>
              </h1>
              <p className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed">
                نقدم حالات بيطرية حقيقية مفصلة للطلاب والخريجين، مع بروتوكول
                العلاج كما ورد في المصدر الأصلي ورابطه، ونصائح عملية لتطوير مهاراتك المهنية.
              </p>
              {/* الطالب الراجع بيكمّل آخر درس بضغطة واحدة من هنا */}
              <div className="pt-4">
                <ContinueCard />
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#49c48c] hover:bg-[#3db37d] text-white font-semibold px-8 py-6 text-lg"
                >
                  <Link to="/cases">
                    استكشف الحالات
                    <ArrowLeft className="w-5 h-5 mr-2" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-[#06474a]/30 bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--brand)] hover:text-white font-semibold px-8 py-6 text-lg"
                >
                  <Link to="/about">تعرف علينا</Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-8 border-t border-white/20">
                <div>
                  <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#49c48c]">
                    {stats.cases}
                  </p>
                  <p className="text-white/70 text-xs sm:text-sm leading-snug">حالة بيطرية</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#49c48c]">
                    {stats.articles}
                  </p>
                  <p className="text-white/70 text-xs sm:text-sm leading-snug">مقال تعليمي</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#49c48c]">
                    {stats.lessons}
                  </p>
                  <p className="text-white/70 text-xs sm:text-sm leading-snug">درس تعليمي</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      <NewSinceStrip />

      {/* إشعارات المحتوى الجديد: الاشتراك بيتعمل هنا، والتسليم من GitHub Actions. */}
      <DailyChallengeCard />

      <NotifyCard />

      {/* نصائح من الفيلد: مقتطفات من النصائح الحقيقية اللي وصلت، الأحدث الأول،
          بتتحرك بالسحب بالإصبع. ولو مفيش ولا نصيحة لسه، مفيش شريط فاضي —
          بس لينك هادي للقسم. */}
      {homeTips.length > 0 ? (
        <section className="bg-[var(--surface)] pt-10 md:pt-14">
          <div className="container-custom mx-auto">
            <div className="mb-4 flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--tint)] text-[var(--accent-ink)]">
                  <Lightbulb className="h-4 w-4" />
                </span>
                <h2 className="truncate text-xl font-bold text-[var(--ink)] md:text-2xl">نصائح من الفيلد</h2>
              </div>
              <Link
                to="/tips"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[#49c48c] hover:text-[#3db37d]"
              >
                كل النصائح
                <ChevronLeft className="h-4 w-4" />
              </Link>
            </div>

            <div
              dir="rtl"
              className="tips-strip flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-4 pb-3 sm:px-6 lg:px-8"
            >
              {homeTips.map((tip) => (
                <Link
                  key={tip.slug}
                  to={`/tips/${tip.slug}`}
                  className="flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] p-4 transition-colors hover:border-[#49c48c]"
                >
                  <h3 className="line-clamp-2 font-bold leading-snug text-[var(--ink)]">{tip.title}</h3>
                  <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-[var(--muted-ink)]">{tip.body}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-[var(--accent-ink)]">
                    اقرأ النصيحة
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-[var(--surface)] pt-6">
          <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/tips"
              className="group inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[#49c48c]"
            >
              <Lightbulb className="h-4 w-4 shrink-0 text-[#49c48c]" />
              نصائح من الفيلد
              <ArrowLeft className="h-4 w-4 shrink-0 text-[#49c48c]" />
            </Link>
          </div>
        </section>
      )}

      {/* Services Section */}
      <section className="section-padding bg-[var(--surface)]">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <Badge className="bg-[var(--tint)] text-[var(--ink)] mb-4">ما نقدمه</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)] mb-4">
              خدماتنا التعليمية المتخصصة
            </h2>
            <p className="text-[var(--muted-ink)]">
              نقدم محتوى تعليمي في تخصصات بيطرية متعددة للطلاب والخريجين
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Stethoscope,
                title: 'حالات سريرية',
                description: 'حالات بيطرية حقيقية مع تفاصيل التشخيص والعلاج كما وردت في المصدر',
                href: '/cases',
              },
              {
                icon: BookOpen,
                title: 'محتوى تعليمي',
                description: 'كورسات مرتبة درس ورا درس، ومقالات من أحدث ما نُشر في الأدبيات البيطرية',
                href: '/courses',
                extra: { href: '/articles', label: 'المقالات' },
              },
              {
                icon: ClipboardCheck,
                title: EXAM_SECTION.label,
                description: 'بنك أسئلة الكورسات وتحدي الحالة في صفحة واحدة',
                href: EXAM_SECTION.path,
              },
              {
                icon: Users,
                title: 'نصائح عملية',
                description: 'نصائح عملية من طبيب بيطري شغال في العيادة',
                href: '/tips',
              },
              {
                icon: Award,
                title: 'محتوى متجدد',
                description: 'حالات ومقالات جديدة بتتضاف باستمرار من أحدث ما اتنشر علميًا',
                href: '/articles',
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="reveal card-hover flex flex-col border-[var(--line)] bg-[var(--surface)]"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* الكارت كله لينك واحد: الضغط على أي حاجة فيه بتفتح القسم */}
                <Link
                  to={service.href}
                  aria-label={service.title}
                  className="block flex-1 rounded-xl transition-transform duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49c48c]"
                >
                  <CardContent className={`p-6 text-center ${'extra' in service && service.extra ? 'pb-3' : ''}`}>
                    <div className="w-16 h-16 rounded-2xl bg-[var(--tint)] flex items-center justify-center mx-auto mb-4">
                      <service.icon className="w-8 h-8 text-[#49c48c]" />
                    </div>
                    <h3 className="text-lg font-semibold text-[var(--ink)] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-[var(--muted-ink)] text-sm">{service.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-ink)]">
                      افتح القسم
                      <ChevronLeft className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Link>
                {'extra' in service && service.extra ? (
                  /* صف تاني بعرض الكارت: هدف لمس مريح للتصفح بالمقالات */
                  <Link
                    to={service.extra.href}
                    data-card-extra
                    className="mt-auto flex min-h-[48px] w-full items-center justify-center gap-1 rounded-b-xl border-t border-[var(--line)] px-4 py-3 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--tint)] active:bg-[var(--tint)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49c48c]"
                  >
                    {service.extra.label}
                    <ChevronLeft className="h-4 w-4" />
                  </Link>
                ) : null}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cases Section */}
      <section className="section-padding bg-[var(--page)]">
        <div className="container-custom mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div className="reveal">
              <Badge className="bg-[var(--tint)] text-[var(--ink)] mb-4">حالات مميزة</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)]">
                أحدث الحالات البيطرية
              </h2>
            </div>
            <Link
              to="/cases"
              className="reveal inline-flex items-center gap-2 text-[#49c48c] hover:text-[#3db37d] font-medium mt-4 md:mt-0"
            >
              عرض جميع الحالات
              <ChevronLeft className="w-5 h-5" />
            </Link>
          </div>

          {latestCases.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestCases.map((caseItem) => (
                <Card
                  key={caseItem.id}
                  className="card-hover overflow-hidden border-0 shadow-lg bg-[var(--surface)]"
                >
                  {/* الكارت كله لينك واحد: أي ضغطة جواه بتفتح الحالة */}
                  <Link
                    to={`/cases/${caseItem.id}`}
                    aria-label={caseItem.title}
                    className="block h-full rounded-xl transition-transform duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49c48c]"
                  >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <Badge className="bg-[var(--brand)] text-white">{caseItem.animalTypeAr}</Badge>
                      <Badge variant="outline" className="text-[var(--ink)] border-[#06474a]">
                        {caseItem.system}
                      </Badge>
                      {caseItem.sourceYear && (
                        <Badge variant="outline" className="text-[var(--muted-ink)] border-[var(--line)]">
                          {caseItem.origin === 'egypt' ? 'مصر' : 'دولي'} · {caseItem.sourceYear}
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-[var(--ink)] mb-1 line-clamp-2">
                      {caseItem.title}
                    </h3>
                    <p className="text-sm text-[var(--muted-ink)] mb-3 line-clamp-2 text-right" dir="ltr">
                      {caseItem.titleEn}
                    </p>
                    <span className="text-[#49c48c] text-sm font-medium inline-flex items-center gap-1">
                      عرض التفاصيل
                      <ChevronLeft className="w-4 h-4" />
                    </span>
                  </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-[var(--surface)] rounded-2xl border border-dashed border-[var(--line)]">
              <Stethoscope className="w-16 h-16 text-[#49c48c] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[var(--ink)] mb-2">
                مفيش حالات منشورة
              </h3>
              <p className="text-[var(--muted-ink)]">
                الحالات البيطرية ستظهر هنا بمجرد إضافتها
              </p>
            </div>
          )}
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section-padding bg-[var(--surface)]">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="reveal relative">
              <div className="relative rounded-3xl overflow-hidden bg-[var(--tint)] h-[500px] flex items-center justify-center">
                <Award className="w-32 h-32 text-[#49c48c]" />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#49c48c]/10 rounded-full" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[var(--brand)]/10 rounded-full" />
            </div>

            <div className="reveal space-y-6">
              <Badge className="bg-[var(--tint)] text-[var(--ink)]">من نحن</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)]">
                نحن نسعى لرفع مستوى التعليم البيطري
              </h2>
              <p className="text-[var(--muted-ink)] leading-relaxed">
                VetMed هي منصة تعليمية متخصصة تهدف إلى نشر المعرفة البيطرية للطلاب
                والخريجين. نقدم حالات سريرية حقيقية مع تفاصيل التشخيص والعلاج كما وردت في المصادر،
                بالإضافة إلى نصائح عملية للتعامل مع المواقف السريرية.
              </p>
              <p className="text-[var(--muted-ink)] leading-relaxed">
                نؤمن بأن التعلم العملي هو المفتاح لبناء جيل من الأطباء البيطريين
                المؤهلين القادرين على تقديم أفضل رعاية صحية للحيوانات.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[var(--tint)] flex items-center justify-center">
                    <Award className="w-6 h-6 text-[#49c48c]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--ink)]">محتوى موثوق</p>
                    <p className="text-sm text-[var(--muted-ink)]">من مصادر علمية موثقة</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[var(--tint)] flex items-center justify-center">
                    <Users className="w-6 h-6 text-[#49c48c]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--ink)]">متاح للجميع</p>
                    <p className="text-sm text-[var(--muted-ink)]">مجاني وبدون تسجيل</p>
                  </div>
                </div>
              </div>

              <Button
                asChild
                className="bg-[var(--brand)] hover:bg-[#0a5a5e] text-white font-semibold px-8"
              >
                <Link to="/about">
                  تعرف علينا أكثر
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="section-padding bg-[var(--surface)]">
        <div className="container-custom mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div className="reveal">
              <Badge className="bg-[var(--tint)] text-[var(--ink)] mb-4">المقالات</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)]">
                أحدث المقالات التعليمية
              </h2>
            </div>
            <Link
              to="/articles"
              className="reveal inline-flex items-center gap-2 text-[#49c48c] hover:text-[#3db37d] font-medium mt-4 md:mt-0"
            >
              عرض جميع المقالات
              <ChevronLeft className="w-5 h-5" />
            </Link>
          </div>

          {latestArticles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestArticles.map((article) => (
                <Card key={article.id} className="card-hover border-0 shadow-lg bg-[var(--surface)]">
                  {/* الكارت كله لينك واحد */}
                  <Link
                    to={`/articles/${article.id}`}
                    aria-label={article.title}
                    className="block h-full rounded-xl transition-transform duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49c48c]"
                  >
                  <CardContent className="p-6">
                    <Badge className="bg-[var(--tint)] text-[var(--ink)] mb-3">{article.category}</Badge>
                    <h3 className="text-lg font-semibold text-[var(--ink)] mb-2">{article.title}</h3>
                    <p className="text-xs text-[var(--muted-ink)] mb-2 line-clamp-2" dir="ltr">{article.titleEn}</p>
                    <p className="text-sm text-[var(--muted-ink)] line-clamp-3 text-left" dir="ltr">{article.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-[#49c48c] text-sm font-medium">
                      اقرأ المقال
                      <ChevronLeft className="w-4 h-4" />
                    </span>
                  </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-[var(--page)] rounded-2xl border border-dashed border-[var(--line)]">
              <BookIcon className="w-16 h-16 text-[#49c48c] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[var(--ink)] mb-2">
                مفيش مقالات منشورة
              </h3>
              <p className="text-[var(--muted-ink)]">
                المقالات التعليمية ستظهر هنا بمجرد إضافتها
              </p>
            </div>
          )}
        </div>
      </section>


      {/* Courses Section */}
      <section className="section-padding bg-[var(--page)]">
        <div className="container-custom mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div className="reveal">
              <Badge className="bg-[var(--tint)] text-[var(--ink)] mb-4">الكورسات</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)]">
                كورسات مرتبة بالدروس
              </h2>
              <p className="text-[var(--muted-ink)] mt-3 max-w-2xl leading-relaxed">
                ملخصات محاضرات مرتبة درس ورا درس، من التعريف وطريقة الحدوث لحد التشخيص والعلاج والوقاية،
                مع نقاط الامتحان في آخر كل درس.
              </p>
            </div>
            <Link
              to="/courses"
              className="reveal inline-flex items-center gap-2 text-[#49c48c] hover:text-[#3db37d] font-medium mt-4 md:mt-0"
            >
              عرض جميع الكورسات
              <ChevronLeft className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {animals.map((animal) => {
              return (
                <Card key={animal.slug} className="card-hover border-0 shadow-lg bg-[var(--surface)]">
                  {/* الكارت كله لينك واحد */}
                  <Link
                    to={`/courses/${animal.slug}`}
                    aria-label={animal.nameAr}
                    className="block h-full rounded-xl transition-transform duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49c48c]"
                  >
                  <CardContent className="p-6">
                    <Badge className="bg-[var(--tint)] text-[var(--ink)] mb-3">
                      {animal.courses} كورس · {animal.lessons} درس
                    </Badge>
                    <h3 className="text-lg font-semibold text-[var(--ink)] mb-2">{animal.nameAr}</h3>
                    <p className="text-sm text-[var(--muted-ink)] mb-4 leading-relaxed line-clamp-2">
                      {animal.descriptionAr}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[#49c48c] text-sm font-medium">
                      ابدأ من الكورسات
                      <ChevronLeft className="w-4 h-4" />
                    </span>
                  </CardContent>
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-[var(--tint)]">
        <div className="container-custom mx-auto">
          <div className="reveal bg-[var(--brand)] rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#49c48c]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#49c48c]/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                هل أنت مستعد لتطوير مهاراتك البيطرية؟
              </h2>
              <p className="text-white/80 mb-8 text-lg">
                ابدأ من أول حالة، وتُضاف حالات جديدة بانتظام
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#49c48c] hover:bg-[#3db37d] text-white font-semibold px-8"
                >
                  <Link to="/cases">
                    ابدأ التعلم الآن
                    <ArrowLeft className="w-5 h-5 mr-2" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-[var(--surface)]/10 font-semibold px-8"
                >
                  <Link to="/contact">تواصل معنا</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
