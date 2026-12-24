import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Stethoscope, Activity, Pill, Lightbulb, BookOpen, AlertCircle, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { veterinaryCases } from '@/data/cases';
import { Comments } from '@/components/Comments';
import { LazyMount } from '@/components/LazyMount';
import { ContentFigure } from '@/components/ContentFigure';
import { SaveButton } from '@/components/SaveButton';
import { ShareButton } from '@/components/ShareButton';
import { CaseSteps } from '@/components/CaseSteps';

export function CaseDetail() {
  const { id } = useParams<{ id: string }>();
  const caseItem = veterinaryCases.find((c) => c.id === id);
  // القراءة الكاملة هي الافتراضي: كتير بيفتحوا الحالة يقرأوها، والخطوة
  // بخطوة اختيار بيتقفل ويترجع تاني في نفس الصفحة.
  const [mode, setMode] = useState<'full' | 'steps'>('full');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

  if (!caseItem) {
    return (
      <div className="min-h-screen pt-32 text-center">
        <h1 className="text-2xl font-bold text-[var(--ink)]">الحالة غير موجودة</h1>
        <Button asChild className="mt-4">
          <Link to="/cases">العودة للحالات</Link>
        </Button>
      </div>
    );
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-700';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-700';
      case 'advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'مبتدئ';
      case 'intermediate':
        return 'متوسط';
      case 'advanced':
        return 'متقدم';
      default:
        return difficulty;
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-[var(--page)]">
      {/* Header */}
      <section className="bg-[var(--surface)] border-b border-[var(--line)]">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="reveal">
            <Button
              asChild
              variant="ghost"
              className="mb-4 text-[var(--muted-ink)] hover:text-[var(--ink)]"
            >
              <Link to="/cases">
                <ArrowLeft className="w-4 h-4 ml-2" />
                العودة للحالات
              </Link>
            </Button>

            <div className="mb-4 flex flex-wrap items-center gap-2">
              <SaveButton
                tone="light"
                item={{
                  type: 'case',
                  id: caseItem.id,
                  title: caseItem.title,
                  href: `/cases/${caseItem.id}`,
                  meta: `${caseItem.animalTypeAr} · ${caseItem.category}`,
                }}
              />
              <ShareButton
                title={`${caseItem.title} | VetMed`}
                text={`${caseItem.title} — حالة سريرية على VetMed`}
                path={`cases/${caseItem.id}`}
              />
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <Badge className="bg-[var(--brand)] text-white">{caseItem.animalTypeAr}</Badge>
              <Badge className={getDifficultyColor(caseItem.difficulty)}>
                {getDifficultyLabel(caseItem.difficulty)}
              </Badge>
              <Badge variant="outline" className="text-[#49c48c] border-[#49c48c]">
                {caseItem.category}
              </Badge>
              <Badge variant="outline" className="text-[var(--ink)] border-[#06474a]">
                {caseItem.system}
              </Badge>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-[var(--ink)] mb-2">
              {caseItem.title}
            </h1>
            <p className="text-lg text-[var(--muted-ink)] mb-4 text-left" dir="ltr">
              {caseItem.titleEn}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--muted-ink)]">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span dir="ltr">{caseItem.veterinarian}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span dir="ltr">{caseItem.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4" />
                <span dir="ltr">{caseItem.breed}</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4" />
                <span dir="ltr">{caseItem.age}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* اختيار طريقة القراءة */}
              <div className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1.5">
                <button
                  type="button"
                  onClick={() => setMode('full')}
                  aria-pressed={mode === 'full'}
                  className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    mode === 'full'
                      ? 'bg-[#06474a] text-white'
                      : 'text-[var(--muted-ink)] hover:text-[var(--ink)]'
                  }`}
                >
                  قراءة كاملة
                </button>
                <button
                  type="button"
                  onClick={() => setMode('steps')}
                  aria-pressed={mode === 'steps'}
                  className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    mode === 'steps'
                      ? 'bg-[#06474a] text-white'
                      : 'text-[var(--muted-ink)] hover:text-[var(--ink)]'
                  }`}
                >
                  خطوة بخطوة
                </button>
              </div>

              {mode === 'steps' ? (
                <CaseSteps caseItem={caseItem} onFull={() => setMode('full')} />
              ) : (
                <>
              {/* Case Image */}
              {caseItem.images.length > 0 && (
                <Card className="reveal overflow-hidden border-0 shadow-lg">
                  <img
                    src={caseItem.images[0]}
                    alt={caseItem.title}
                    className="w-full h-64 md:h-96 object-cover"
                  />
                </Card>
              )}

              {/* History */}
              <Card className="reveal border-0 shadow-lg">
                <CardHeader className="bg-[var(--tint)] border-b border-[var(--line)]">
                  <CardTitle className="flex items-center gap-2 text-[var(--ink)]">
                    <BookOpen className="w-5 h-5 text-[#49c48c]" />
                    التاريخ المرضي (History)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-[var(--ink)] leading-relaxed text-left" dir="ltr">
                    {caseItem.historyEn ?? caseItem.history}
                  </p>
                </CardContent>
              </Card>

              {/* Clinical Signs */}
              <Card className="reveal border-0 shadow-lg">
                <CardHeader className="bg-[var(--tint)] border-b border-[var(--line)]">
                  <CardTitle className="flex items-center gap-2 text-[var(--ink)]">
                    <Activity className="w-5 h-5 text-[#49c48c]" />
                    الأعراض السريرية (Clinical Signs)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-2 text-left" dir="ltr">
                    {(caseItem.clinicalSignsEn ?? caseItem.clinicalSigns ?? []).map((sign, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-[var(--ink)]"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#49c48c] mt-2 flex-shrink-0" />
                        {sign}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* صورة أو رسم للحالة */}
              {caseItem.heroImage && (
                <div className="reveal">
                  <ContentFigure image={caseItem.heroImage} />
                </div>
              )}

              {/* Diagnosis */}
              <Card className="reveal border-0 shadow-lg">
                <CardHeader className="bg-[var(--brand)] text-white">
                  <CardTitle className="flex items-center gap-2">
                    <Stethoscope className="w-5 h-5 text-[#49c48c]" />
                    التشخيص (Diagnosis)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-[var(--ink)] leading-relaxed text-left" dir="ltr">
                    {caseItem.diagnosisEn ?? caseItem.diagnosis}
                  </p>
                </CardContent>
              </Card>

              {/* Differential Diagnosis */}
              <Card className="reveal border-0 shadow-lg">
                <CardHeader className="bg-[var(--warn-bg)] border-b border-[#ffe082]">
                  <CardTitle className="flex items-center gap-2 text-[#f57c00]">
                    <AlertCircle className="w-5 h-5" />
                    التشخيص التفريقي (Differential Diagnosis)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-2 text-left" dir="ltr">
                    {(caseItem.differentialDiagnosisEn ?? caseItem.differentialDiagnosis ?? []).map((diff, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-[var(--ink)]"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#f57c00] mt-2 flex-shrink-0" />
                        {diff}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Treatment Protocol */}
              <Card className="reveal border-0 shadow-lg">
                <CardHeader className="bg-[#e8f5e9] border-b border-[#a5d6a7]">
                  <CardTitle className="flex items-center gap-2 text-[#2e7d32]">
                    <Pill className="w-5 h-5" />
                    بروتوكول العلاج (Treatment Protocol)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="bg-[var(--page)] rounded-lg p-4 border border-[var(--line)]">
                    <pre dir="ltr" className="text-[var(--ink)] whitespace-pre-wrap font-sans text-sm leading-relaxed text-left">
                      {caseItem.treatmentProtocolEn ?? caseItem.treatmentProtocol}
                    </pre>
                  </div>
                </CardContent>
              </Card>

              {/* Outcome */}
              {caseItem.outcomeEn && (
                <Card className="reveal border-0 shadow-lg">
                  <CardHeader className="bg-[#e8f5e9] border-b border-[#a5d6a7]">
                    <CardTitle className="flex items-center gap-2 text-[#2e7d32]">
                      <Activity className="w-5 h-5" />
                      النتيجة (Outcome)
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="text-[var(--ink)] leading-relaxed text-left" dir="ltr">{caseItem.outcomeEn}</p>
                  </CardContent>
                </Card>
              )}

              {/* Practical Tips */}
              <Card className="reveal border-0 shadow-lg">
                <CardHeader className="bg-[#e3f2fd] border-b border-[#90caf9] case-box-tips">
                  <CardTitle className="flex items-center gap-2 text-[#1565c0] case-box-title">
                    <Lightbulb className="w-5 h-5" />
                    نصائح عملية للخريجين (Practical Tips for Graduates)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Alert className="bg-[#e3f2fd] border-[#90caf9] case-body-tips">
                    <Lightbulb className="w-5 h-5 text-[#1565c0]" />
                    <AlertDescription className="text-[var(--ink)] leading-relaxed text-left" dir="ltr">
                      {caseItem.practicalTipsEn ?? caseItem.practicalTips}
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              {/* Educational Notes */}
              <Card className="reveal border-0 shadow-lg">
                <CardHeader className="bg-[#f3e5f5] border-b border-[#ce93d8] case-box-notes">
                  <CardTitle className="flex items-center gap-2 text-[#7b1fa2] case-box-title">
                    <BookOpen className="w-5 h-5" />
                    ملاحظات تعليمية للطلاب (Educational Notes for Students)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Alert className="bg-[#f3e5f5] border-[#ce93d8] case-body-notes">
                    <BookOpen className="w-5 h-5 text-[#7b1fa2]" />
                    <AlertDescription className="text-[var(--ink)] leading-relaxed text-left" dir="ltr">
                      {caseItem.educationalNotesEn ?? caseItem.educationalNotes}
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
              {/* Source */}
              <Card className="reveal border-0 shadow-lg">
                <CardHeader className="bg-[var(--page)] border-b border-[var(--line)]">
                  <CardTitle className="flex items-center gap-2 text-[var(--ink)]">
                    <ExternalLink className="w-5 h-5 text-[#49c48c]" />
                    المصدر (Source)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-3">
                  {caseItem.sourceTitle && (
                    <p className="text-[var(--ink)] font-medium leading-relaxed" dir="ltr">
                      {caseItem.sourceTitle}
                    </p>
                  )}
                  {caseItem.sourceAuthors && (
                    <p className="text-sm text-[var(--muted-ink)] leading-relaxed" dir="ltr">
                      {caseItem.sourceAuthors}
                    </p>
                  )}
                  <p className="text-sm text-[var(--muted-ink)]" dir="ltr">
                    {[caseItem.sourceJournal, caseItem.sourceYear].filter(Boolean).join(', ')}
                    {caseItem.sourceDoi ? ` · doi:${caseItem.sourceDoi}` : ''}
                  </p>
                  {caseItem.sourceUrl && (
                    <a
                      href={caseItem.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#49c48c] hover:text-[#3db37d] text-sm font-medium"
                    >
                      <ExternalLink className="w-4 h-4" />
                      اقرأ التقرير الأصلي (Read the original report)
                    </a>
                  )}
                  <Alert className="bg-[var(--warn-bg)] border-[#ffe082]">
                    <AlertCircle className="w-5 h-5 text-[#f57c00]" />
                    <AlertDescription className="text-[var(--ink)] text-sm leading-relaxed">
                      This page is an educational summary written from the published case
                      report linked above. It is not the original article, and it is not
                      medical advice. Read the source before applying anything clinically.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              {/* النقاش قبل الحالات ذات الصلة: الكلام على الحالة جزء منها،
                  والحالات المشابهة دعوة للقراءة بعد ما يخلص. */}
              <div className="reveal mt-8">
                <LazyMount minHeight={200}>
                  <Comments caseId={caseItem.id} />
                </LazyMount>
              </div>

                </>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Case Info */}
              <Card className="reveal border-0 shadow-lg sticky top-28">
                <CardHeader className="bg-[var(--brand)] text-white">
                  <CardTitle>معلومات الحالة</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-[var(--muted-ink)]">نوع الحيوان</p>
                    <p className="font-semibold text-[var(--ink)]">{caseItem.animalTypeAr}</p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm text-[var(--muted-ink)]">السلالة</p>
                    <p className="font-semibold text-[var(--ink)]">
                      <span dir="ltr">{caseItem.breed}</span>
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm text-[var(--muted-ink)]">العمر</p>
                    <p className="font-semibold text-[var(--ink)]">
                      <span dir="ltr">{caseItem.age}</span>
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm text-[var(--muted-ink)]">الجنس</p>
                    <p className="font-semibold text-[var(--ink)]">
                      {caseItem.gender === 'male' ? 'ذكر' : caseItem.gender === 'female' ? 'أنثى' : 'غير محدد'}
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm text-[var(--muted-ink)]">التصنيف</p>
                    <p className="font-semibold text-[var(--ink)]">{caseItem.category}</p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm text-[var(--muted-ink)]">الجهاز</p>
                    <p className="font-semibold text-[var(--ink)]">{caseItem.system}</p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm text-[var(--muted-ink)]">المستوى</p>
                    <Badge className={getDifficultyColor(caseItem.difficulty)}>
                      {getDifficultyLabel(caseItem.difficulty)}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Related Cases */}
              <Card className="reveal border-0 shadow-lg">
                <CardHeader className="bg-[var(--tint)] border-b border-[var(--line)]">
                  <CardTitle className="text-[var(--ink)]">حالات ذات صلة</CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="space-y-4">
                    {veterinaryCases
                      .filter(
                        (c) =>
                          c.id !== caseItem.id &&
                          (c.category === caseItem.category || c.animalType === caseItem.animalType)
                      )
                      .slice(0, 3)
                      .map((relatedCase) => (
                        <Link
                          key={relatedCase.id}
                          to={`/cases/${relatedCase.id}`}
                          className="block p-3 rounded-lg hover:bg-[var(--page)] transition-colors"
                        >
                          <p className="font-medium text-[var(--ink)] text-sm line-clamp-2">
                            {relatedCase.title}
                          </p>
                          <p className="text-xs text-[var(--muted-ink)] mt-1">
                            {relatedCase.category}
                          </p>
                        </Link>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
