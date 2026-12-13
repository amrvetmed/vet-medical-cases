import { Link } from 'react-router-dom';
import { Lightbulb, ArrowLeft } from 'lucide-react';
import { fieldTips } from '@/data/tips';

// قائمة نصائح الميدان. القسم بيشتغل فاضي: لو مفيش نصائح، بتظهر حالة فاضية
// واضحة بدل أي محتوى مصطنع.
export function Tips() {
  return (
    <div className="min-h-screen">
      <section className="bg-[var(--brand)] text-white pt-24 pb-10 px-4 sm:px-6 lg:px-8 md:pt-28 md:pb-14">
        <div className="container-custom mx-auto max-w-3xl">
          <nav className="mb-4 flex items-center gap-1 text-sm text-white/60">
            <Link to="/" className="hover:text-white">الرئيسية</Link>
            <span>/</span>
            <span className="text-white">نصائح من الفيلد</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">نصائح من الفيلد</h1>
          <p className="text-white/80 leading-relaxed">
            نصائح عملية من طبيب بيطري شغال في العيادة: حاجات بتفرق في الشغل اليومي، مكتوبة زي ما هي من غير تنظير.
          </p>
        </div>
      </section>

      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="container-custom mx-auto max-w-3xl">
          {fieldTips.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#d8e0df] bg-[var(--surface-2)] p-6 text-center">
              <Lightbulb className="mx-auto mb-3 h-9 w-9 text-[#b9c6c2]" />
              <h2 className="mb-2 text-lg font-bold text-[var(--ink)]">القسم لسه فاضي</h2>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-[var(--muted-ink)]">
                أول ما توصل أول نصيحة من الفيلد هتظهر هنا هي وكل اللي بعدها. مفيش نصائح مكتوبة من عندنا.
              </p>
              <Link
                to="/cases"
                className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0a5a5d]"
              >
                تصفح الحالات
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {fieldTips.map((tip) => (
                <li key={tip.slug}>
                  <Link
                    to={`/tips/${tip.slug}`}
                    className="group block rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 transition-all duration-300 hover:border-[#49c48c] hover:shadow-md"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--tint)] text-[var(--ink)] group-hover:bg-[#49c48c] group-hover:text-white">
                        <Lightbulb className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h2 className="font-semibold leading-snug text-[var(--ink)]">{tip.title}</h2>
                        <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-[var(--muted-ink)]">{tip.body}</p>
                        <p className="mt-2 text-xs text-[var(--muted-ink)]">
                          {tip.author ? `${tip.author} · ` : ''}
                          {tip.date}
                        </p>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
