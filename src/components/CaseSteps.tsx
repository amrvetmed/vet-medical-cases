import { useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ExternalLink,
  Lightbulb,
  Pill,
  Stethoscope,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// القراءة خطوة بخطوة: نفس أقسام الحالة بترتيبها، واحدة واحدة، والتشخيص
// والعلاج ما بيظهروش غير لما اللي بيقرأ يطلبهم.
//
// المحتوى نفسه هو نفسه اللي في صفحة الحالة كاملة: مفيش نص جديد ومفيش قسم
// بيتعمل لو الحالة مش فيه.

type CaseLike = {
  historyEn?: string;
  history?: string;
  clinicalSignsEn?: string[];
  clinicalSigns?: string[];
  diagnosisEn?: string;
  diagnosis?: string;
  differentialDiagnosisEn?: string;
  differentialDiagnosis?: string;
  treatmentProtocolEn?: string;
  treatmentProtocol?: string;
  outcomeEn?: string;
  outcome?: string;
  practicalTipsEn?: string;
  practicalTips?: string;
  educationalNotesEn?: string;
  educationalNotes?: string;
  sourceTitle?: string;
  sourceAuthors?: string;
  sourceJournal?: string;
  sourceYear?: string;
  sourceDoi?: string;
  sourceUrl?: string;
};

interface Step {
  key: string;
  title: string;
  icon: React.ReactNode;
  body: React.ReactNode;
  // الخطوات اللي بتتكشف بضغطة صريحة من اللي بيقرأ.
  reveal?: string;
}

function paragraph(text?: string) {
  if (!text) return null;
  return (
    <p className="text-[var(--ink)] leading-relaxed text-left" dir="ltr">
      {text}
    </p>
  );
}

export function CaseSteps({ caseItem, onFull }: { caseItem: CaseLike; onFull: () => void }) {
  const [index, setIndex] = useState(0);

  const steps = useMemo<Step[]>(() => {
    const out: Step[] = [];
    const history = caseItem.historyEn ?? caseItem.history;
    if (history) {
      out.push({
        key: 'history',
        title: 'التاريخ المرضي (History)',
        icon: <BookOpen className="w-5 h-5 text-[#49c48c]" />,
        body: paragraph(history),
      });
    }
    const signs = caseItem.clinicalSignsEn ?? caseItem.clinicalSigns ?? [];
    if (signs.length) {
      out.push({
        key: 'signs',
        title: 'الأعراض السريرية (Clinical Signs)',
        icon: <Activity className="w-5 h-5 text-[#49c48c]" />,
        body: (
          <ul className="space-y-2 text-left" dir="ltr">
            {signs.map((sign, i) => (
              <li key={i} className="flex items-start gap-2 text-[var(--ink)]">
                <span className="w-2 h-2 rounded-full bg-[#49c48c] mt-2 flex-shrink-0" />
                {sign}
              </li>
            ))}
          </ul>
        ),
      });
    }
    const diagnosis = caseItem.diagnosisEn ?? caseItem.diagnosis;
    if (diagnosis) {
      out.push({
        key: 'diagnosis',
        title: 'التشخيص (Diagnosis)',
        icon: <Stethoscope className="w-5 h-5 text-[#49c48c]" />,
        body: paragraph(diagnosis),
        reveal: 'اكشف التشخيص',
      });
    }
    const differential = caseItem.differentialDiagnosisEn ?? caseItem.differentialDiagnosis;
    if (differential) {
      out.push({
        key: 'differential',
        title: 'التشخيص التفريقي (Differential Diagnosis)',
        icon: <AlertCircle className="w-5 h-5 text-[#f57c00]" />,
        body: paragraph(differential),
      });
    }
    const treatment = caseItem.treatmentProtocolEn ?? caseItem.treatmentProtocol;
    if (treatment) {
      out.push({
        key: 'treatment',
        title: 'العلاج (Treatment)',
        icon: <Pill className="w-5 h-5 text-[#49c48c]" />,
        body: paragraph(treatment),
        reveal: 'اكشف العلاج',
      });
    }
    const outcome = caseItem.outcomeEn ?? caseItem.outcome;
    if (outcome) {
      out.push({
        key: 'outcome',
        title: 'النتيجة (Outcome)',
        icon: <CheckCircle2 className="w-5 h-5 text-[#49c48c]" />,
        body: paragraph(outcome),
      });
    }
    const tips = caseItem.practicalTipsEn ?? caseItem.practicalTips;
    if (tips) {
      out.push({
        key: 'tips',
        title: 'نقاط عملية (Practical Tips)',
        icon: <Lightbulb className="w-5 h-5 text-[#f9a825]" />,
        body: paragraph(tips),
      });
    }
    const notes = caseItem.educationalNotesEn ?? caseItem.educationalNotes;
    if (notes) {
      out.push({
        key: 'notes',
        title: 'ملاحظات تعليمية للطلاب (Educational Notes for Students)',
        icon: <BookOpen className="w-5 h-5 text-[#7b1fa2]" />,
        body: paragraph(notes),
      });
    }
    return out;
  }, [caseItem]);

  if (!steps.length) {
    return (
      <Card className="border border-[var(--line)]">
        <CardContent className="p-6">
          <p className="text-sm text-[var(--muted-ink)]">
            الحالة دي مش فيها أقسام تتقرا خطوة بخطوة، اقراها كاملة.
          </p>
        </CardContent>
      </Card>
    );
  }

  const current = steps[Math.min(index, steps.length - 1)];
  const isLast = index >= steps.length - 1;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-[var(--muted-ink)] tabular-nums">
          خطوة {index + 1} من {steps.length}
        </span>
        <button
          type="button"
          onClick={onFull}
          className="text-xs text-[var(--accent-ink)] hover:underline"
        >
          اقرا الحالة كاملة
        </button>
      </div>

      <Card className="border-0 shadow-lg">
        <CardHeader className="bg-[var(--tint)] border-b border-[var(--line)]">
          <CardTitle className="flex items-center gap-2 text-[var(--ink)]">
            {current.icon}
            {current.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">{current.body}</CardContent>
      </Card>

      <div className="flex flex-wrap items-center gap-2">
        {!isLast ? (
          <Button
            type="button"
            onClick={() => setIndex((i) => i + 1)}
            className="bg-[#06474a] text-white hover:bg-[#0a5b5f]"
          >
            {steps[index + 1]?.reveal ?? 'الخطوة اللي بعدها'}
            <ChevronLeft className="w-4 h-4" />
          </Button>
        ) : (
          <Button type="button" onClick={onFull} className="bg-[#06474a] text-white hover:bg-[#0a5b5f]">
            اقرا الحالة كاملة
            <ArrowLeft className="w-4 h-4" />
          </Button>
        )}
        {index > 0 && (
          <button
            type="button"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="text-xs text-[var(--muted-ink)] hover:text-[var(--ink)]"
          >
            رجوع خطوة
          </button>
        )}
      </div>

      {/* المصدر: ظاهر من أول خطوة، مش جزء من التسلسل */}
      {(caseItem.sourceTitle || caseItem.sourceUrl) && (
        <Card className="border border-[var(--line)]">
          <CardHeader className="bg-[var(--page)] border-b border-[var(--line)]">
            <CardTitle className="flex items-center gap-2 text-sm text-[var(--ink)]">
              <ExternalLink className="w-4 h-4 text-[#49c48c]" />
              المصدر (Source)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2">
            {caseItem.sourceTitle && (
              <p className="text-sm text-[var(--ink)] font-medium leading-relaxed" dir="ltr">
                {caseItem.sourceTitle}
              </p>
            )}
            {caseItem.sourceAuthors && (
              <p className="text-xs text-[var(--muted-ink)] leading-relaxed" dir="ltr">
                {caseItem.sourceAuthors}
              </p>
            )}
            <p className="text-xs text-[var(--muted-ink)]" dir="ltr">
              {[caseItem.sourceJournal, caseItem.sourceYear].filter(Boolean).join(', ')}
              {caseItem.sourceDoi ? ` · doi:${caseItem.sourceDoi}` : ''}
            </p>
            {caseItem.sourceUrl && (
              <a
                href={caseItem.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-semibold text-[var(--accent-ink)] hover:underline"
                dir="ltr"
              >
                {caseItem.sourceUrl}
              </a>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
