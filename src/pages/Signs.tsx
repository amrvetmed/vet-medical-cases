import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft, Info, Stethoscope } from 'lucide-react';
import { SIGN_CASES, SIGN_CAVEAT, SIGN_LINE_TOTAL, groupedTerms, termsWithCases } from '@/lib/signs';

// الصفحة دي كانت أداة بحث لوحدها، وبقت جزء من قسم الحالات: الحيوان الأول،
// وبعده فلتر العَرَض الاختياري. العنوان لسه شغال عشان أي لينك قديم ما يبوظش،
// وبيعمل واحد من اتنين:
// - لو اللينك جاي بفلتر (?sign=... أو ?q=...) بيودّي على صفحة الحالات بنفس الفلتر.
// - غير كده بيعرض صفحة قصيرة بتشرح إن المكان بقى في الحالات، وبتنقل هناك،
//   ومعاها قايمة الأعراض كمداخل مباشرة على الفلتر.
export function Signs() {
  const [params] = useSearchParams();
  const sign = params.get('sign');
  const q = params.get('q');
  const animal = params.get('animal');

  if (sign || q) {
    const next = new URLSearchParams();
    if (sign) next.set('sign', sign);
    if (q) next.set('q', q);
    if (animal) next.set('animal', animal);
    return <Navigate to={`/cases?${next.toString()}`} replace />;
  }

  const groups = groupedTerms();
  const total = termsWithCases().length;

  return (
    <div className="min-h-screen pt-20 pb-24">
      <section className="bg-[var(--brand)] text-white py-8">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">بحث بالعَرَض</h1>
          <p className="text-sm text-white/80 leading-relaxed mb-4">
            بقى جوّه صفحة الحالات: اختار الحيوان، شوف حالاته، وبعدين ضيّق بالعَرَض لو حبيت.
          </p>
          <Link
            to="/cases"
            className="inline-flex items-center gap-2 rounded-lg bg-[#49c48c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3db37d] transition-colors"
          >
            <Stethoscope className="w-4 h-4" />
            افتح الحالات
            <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-6">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs text-[var(--muted-ink)] mb-4">
            أو ابدأ من عَرَض مباشرة: {total} عَرَض من {SIGN_CASES.length} حالة في المكتبة.
          </p>

          <div className="space-y-6">
            {groups.map(({ group, terms }) => (
              <div key={group.id}>
                <h2 className="text-sm font-bold text-[var(--ink)] mb-2">{group.ar}</h2>
                <div className="flex flex-wrap gap-2">
                  {terms.map((t) => (
                    <Link
                      key={t.id}
                      to={`/cases?sign=${t.id}`}
                      className="flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm hover:border-[#49c48c] hover:bg-[var(--tint)] transition-colors"
                      title={t.en}
                    >
                      <span className="text-[var(--ink)] font-medium">{t.ar}</span>
                      <span className="text-[11px] text-[var(--muted-ink)] tabular-nums">
                        {SIGN_CASES.filter((c) => c.signs.some((l) => l.k.includes(t.id))).length}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-2 rounded-lg bg-[var(--tint)] p-3">
            <Info className="w-4 h-4 text-[var(--accent-ink)] mt-0.5 shrink-0" />
            <p className="text-[11px] leading-relaxed text-[var(--accent-ink)]">
              {SIGN_CAVEAT} كل عَرَض هنا منقول من نص الحالة نفسه ({SIGN_LINE_TOTAL} سطر عَرَض من{' '}
              {SIGN_CASES.length} حالة)، والأعراض بالنص الإنجليزي زي ما الحالة نشرتها.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
