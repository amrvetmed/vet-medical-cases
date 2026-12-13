import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { newContent } from '@/lib/new-content';

function caseWord(n: number) {
  return n === 1 ? 'حالة جديدة' : n === 2 ? 'حالتين جديدتين' : n <= 10 ? `${n} حالات جديدة` : `${n} حالة جديدة`;
}
function articleWord(n: number) {
  return n === 1 ? 'مقال جديد' : n === 2 ? 'مقالين جداد' : n <= 10 ? `${n} مقالات جديدة` : `${n} مقال جديد`;
}
function lessonWord(n: number) {
  return n === 1 ? 'درس جديد' : n === 2 ? 'درسين جداد' : n <= 10 ? `${n} دروس جديدة` : `${n} درس جديد`;
}

// الشريط العلوي: يقول إن فيه جديد من غير ما يدوّر، وبيفتح على القسم اللي فيه الجديد.
export function NewSinceStrip() {
  const { counts, total } = newContent();
  if (total === 0) return null;

  const parts = [
    { n: counts.case, label: caseWord(counts.case), to: '/cases' },
    { n: counts.article, label: articleWord(counts.article), to: '/articles' },
    { n: counts.lesson, label: lessonWord(counts.lesson), to: '/courses' },
  ].filter((p) => p.n > 0);

  return (
    <section className="bg-[var(--surface)] pt-4">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-[#49c48c]/50 bg-[var(--surface-2)] px-4 py-3">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)]">
            <Sparkles className="h-4 w-4 shrink-0 text-[#49c48c]" />
            جديد من آخر زيارة
          </span>
          {parts.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[#49c48c]"
            >
              {p.label}
              <ArrowLeft className="h-3 w-3 shrink-0 text-[#49c48c]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
