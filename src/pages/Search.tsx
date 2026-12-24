import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, Stethoscope, FileText, GraduationCap, X } from 'lucide-react';
import { veterinaryCases } from '@/data/cases';
import { articles } from '@/data/articles';
import { animals, courses, lessons } from '@/data/courses';

type Hit = {
  type: 'case' | 'article' | 'lesson';
  id: string;
  title: string;
  meta: string;
  href: string;
  haystack: string;
};

// بحث سريع محلي: كل البيانات محمّلة مع الموقع، فالبحث بيشتغل من غير نت.
function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

const index: Hit[] = [
  ...veterinaryCases.map((c) => ({
    type: 'case' as const,
    id: c.id,
    title: c.title,
    meta: `${c.animalTypeAr} · ${c.category}`,
    href: `/cases/${c.id}`,
    haystack: normalize(`${c.title} ${c.titleEn} ${c.animalTypeAr} ${c.category} ${c.systemAr ?? ''} ${c.diagnosisEn ?? ''}`),
  })),
  ...articles.map((a) => ({
    type: 'article' as const,
    id: a.id,
    title: a.title,
    meta: `${a.category} · مقال`,
    href: `/articles/${a.id}`,
    haystack: normalize(`${a.title} ${a.titleEn} ${a.excerpt} ${a.category}`),
  })),
  ...lessons.map((l) => {
    const course = courses.find((c) => c.slug === l.courseSlug);
    const animal = animals.find((a) => a.slug === course?.animalSlug);
    return {
      type: 'lesson' as const,
      id: `${l.courseSlug}/${l.slug}`,
      title: l.titleAr,
      meta: `${animal?.nameAr ?? ''} · ${course?.titleAr ?? ''} · ${l.lectureAr}`,
      href: `/courses/${animal?.slug}/${l.courseSlug}/${l.slug}`,
      haystack: normalize(`${l.titleAr} ${l.titleEn ?? ''} ${l.summaryAr ?? ''} ${course?.titleAr ?? ''} ${animal?.nameAr ?? ''}`),
    };
  }),
];

const typeLabel = { case: 'حالة', article: 'مقال', lesson: 'درس' } as const;
const TypeIcon = { case: Stethoscope, article: FileText, lesson: GraduationCap } as const;

export function Search() {
  // كلمة البحث في العنوان نفسه: لما حد يفتح حالة من النتايج ويرجع، بيلاقي
  // نفس البحث زي ما سابه بالظبط، مش صفحة فاضية.
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const setQuery = (value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set('q', value);
    else next.delete('q');
    setParams(next, { replace: true });
  };
  const terms = useMemo(() => normalize(query).split(' ').filter(Boolean), [query]);
  const results = useMemo(() => {
    if (terms.length === 0) return [];
    return index
      .filter((hit) => terms.every((t) => hit.haystack.includes(t)))
      .sort((a, b) => {
        const at = normalize(a.title).includes(terms[0]) ? 0 : 1;
        const bt = normalize(b.title).includes(terms[0]) ? 0 : 1;
        return at - bt;
      })
      .slice(0, 40);
  }, [terms]);

  return (
    <div className="min-h-screen pt-20 pb-24">
      <section className="bg-[var(--brand)] text-white py-8">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-2xl md:text-3xl font-bold mb-4">بحث سريع</h1>
          <div className="relative">
            <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-ink)]" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="اكتب اسم المرض أو الحالة أو الدرس..."
              className="w-full rounded-xl bg-[var(--surface)] text-[#1f2937] pr-12 pl-10 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#49c48c]"
              aria-label="بحث"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="مسح البحث"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-ink)] hover:text-[var(--ink)]"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="py-6">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          {terms.length === 0 ? (
            <p className="text-sm text-[var(--muted-ink)]">
              ابحث في {veterinaryCases.length} حالة و{articles.length} مقال و{lessons.length} درس. البحث بيشتغل من غير نت.
            </p>
          ) : results.length === 0 ? (
            <p className="text-sm text-[var(--muted-ink)]">مفيش نتائج لـ «{query}». جرّب كلمة أقصر أو بالإنجليزي.</p>
          ) : (
            <>
              <p className="text-xs text-[var(--muted-ink)] mb-3">{results.length} نتيجة</p>
              <ul className="divide-y divide-[#f0f0f0]">
                {results.map((hit) => {
                  const Icon = TypeIcon[hit.type];
                  return (
                    <li key={`${hit.type}-${hit.id}`}>
                      <Link to={hit.href} className="flex items-start gap-3 py-3 hover:bg-[var(--tint)] -mx-2 px-2 rounded-lg">
                        <Icon className="w-5 h-5 text-[#49c48c] mt-0.5 shrink-0" />
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-[var(--ink)] leading-snug">{hit.title}</span>
                          <span className="block text-xs text-[var(--muted-ink)] mt-0.5">
                            {typeLabel[hit.type]} · {hit.meta}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
