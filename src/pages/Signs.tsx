import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search as SearchIcon, X, Stethoscope, Info } from 'lucide-react';
import signsIndex from '@/data/signs-index.json';
import vocabulary from '@/data/sign-vocabulary.json';

// صفحة البحث بالعَرَض. الفكرة بسيطة: الطالب شايف حاجة على الحيوان، بيكتبها
// بالعربي، والصفحة بتجيب الحالات اللي فيها نفس العَرَض بالنص الإنجليزي زي ما
// الحالة قالته بالحرف.
//
// البيانات كلها من src/data/signs-index.json، وده ملف بيتبني وقت البناء من نص
// الحالات نفسها (scripts/signs-index.mjs). مفيش نداء سيرفر، والصفحة بتشتغل من
// غير نت بعد أول زيارة لأن الملف جزء من الـ bundle اللي بيتكاش.

type SignLine = { t: string; k: string[] };
type IndexCase = {
  id: string;
  title: string;
  animal: string;
  animalAr: string;
  cat: string;
  signs: SignLine[];
};
type Term = { id: string; ar: string; en: string; group: string; aliases?: string[] };
type Group = { id: string; ar: string; en: string };

const CASES = signsIndex.cases as IndexCase[];
const TERMS = vocabulary.terms as Term[];
const GROUPS = vocabulary.groups as Group[];

// نفس التطبيع اللي في صفحة البحث السريع: تشكيل وألف ويا وتاء مربوطة.
function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// كل عَرَض وليه مفاتيح بحث: اسمه العربي، الإنجليزي، والمرادفات اللي بيكتبها
// الناس فعلاً (عرج / بيعرج / مش قادر يحط رجله...).
const SEARCH_KEYS = TERMS.map((t) => ({
  id: t.id,
  keys: [t.ar, t.en, ...(t.aliases ?? [])].map(normalize).filter(Boolean),
}));

const TERM_BY_ID = new Map(TERMS.map((t) => [t.id, t]));

// عدّاد كل عَرَض: كام حالة فيها العَرَض ده فعلاً. بيتحسب من الحالات نفسها،
// فالصفحة ما تعرضش عَرَض مالوش نتيجة.
const TERM_CASES = new Map<string, Set<string>>();
for (const c of CASES) {
  for (const line of c.signs) {
    for (const id of line.k) {
      if (!TERM_CASES.has(id)) TERM_CASES.set(id, new Set());
      TERM_CASES.get(id)!.add(c.id);
    }
  }
}

const ANIMALS = (() => {
  const seen = new Map<string, { key: string; label: string; count: number }>();
  for (const c of CASES) {
    const key = c.animal || 'other';
    if (!seen.has(key)) seen.set(key, { key, label: c.animalAr || key, count: 0 });
    seen.get(key)!.count += 1;
  }
  return [...seen.values()].sort((a, b) => b.count - a.count);
})();

function countFor(termId: string, animal: string): number {
  const ids = TERM_CASES.get(termId);
  if (!ids) return 0;
  if (animal === 'all') return ids.size;
  let n = 0;
  for (const id of ids) {
    const c = CASES.find((x) => x.id === id);
    if (c && c.animal === animal) n += 1;
  }
  return n;
}

function matchTermIds(query: string): string[] {
  const q = normalize(query);
  if (!q) return [];
  return SEARCH_KEYS.filter(({ keys }) =>
    keys.some((k) => k === q || k.includes(q) || (q.length >= 4 && q.includes(k))),
  ).map((t) => t.id);
}

type Hit = {
  caseItem: IndexCase;
  lines: string[];
  termIds: string[];
  score: number;
};

function search(query: string, animal: string): { hits: Hit[]; termIds: string[] } {
  const q = normalize(query);
  if (!q) return { hits: [], termIds: [] };
  const termIds = matchTermIds(query);
  const latin = /[a-z]/.test(q);
  const hits: Hit[] = [];

  for (const c of CASES) {
    if (animal !== 'all' && c.animal !== animal) continue;
    const lines: string[] = [];
    const hitTerms = new Set<string>();
    let score = 0;
    c.signs.forEach((line, i) => {
      const byTerm = line.k.filter((id) => termIds.includes(id));
      const byText = latin && normalize(line.t).includes(q);
      if (byTerm.length === 0 && !byText) return;
      lines.push(line.t);
      byTerm.forEach((id) => hitTerms.add(id));
      // العَرَض اللي الحالة بدأت بيه أهم من اللي اتذكر في الآخر.
      const weight = i === 0 ? 3 : i < 3 ? 2 : 1;
      score += weight + (byTerm.length > 1 ? 0.5 : 0);
    });
    if (lines.length > 0) {
      hits.push({ caseItem: c, lines, termIds: [...hitTerms], score });
    }
  }

  hits.sort((a, b) => b.score - a.score || a.caseItem.title.localeCompare(b.caseItem.title, 'ar'));
  return { hits, termIds };
}

// أقرب الأعراض الموجودة لما مفيش نتيجة: اللي اسمه بيشبه اللي اتكتب، وإلا
// الأكثر تكراراً في المكتبة.
function closestTerms(query: string, animal: string, limit = 6): { terms: Term[]; close: boolean } {
  const q = normalize(query);
  const scored = TERMS.map((t) => {
    const keys = [t.ar, t.en, ...(t.aliases ?? [])].map(normalize);
    let score = 0;
    if (q) {
      for (const k of keys) {
        if (k === q) score += 100;
        else if (k.startsWith(q)) score += 60;
        else if (k.includes(q)) score += 30;
        else if (q.length >= 3 && q.includes(k)) score += 20;
        // تشابه أول حرفين: بيساعد لو الكلمة مكتوبة بلهجة تانية
        else if (k.slice(0, 2) === q.slice(0, 2)) score += 8;
      }
    }
    return { term: t, score, count: countFor(t.id, animal) };
  })
    .filter((x) => x.count > 0)
    .sort((a, b) => b.score - a.score || b.count - a.count);
  const strong = scored.filter((x) => x.score >= 20);
  return {
    terms: (strong.length ? strong : scored).slice(0, limit).map((x) => x.term),
    close: strong.length > 0,
  };
}

export function Signs() {
  const [query, setQuery] = useState('');
  const [animal, setAnimal] = useState('all');

  const { hits, termIds } = useMemo(() => search(query, animal), [query, animal]);
  const typed = normalize(query).length > 0;
  const suggestion = useMemo(
    () => (typed && hits.length === 0 ? closestTerms(query, animal) : { terms: [], close: false }),
    [typed, hits.length, query, animal],
  );
  // العَرَض ممكن يكون في القاموس ومحصلش في أي حالة منشورة. ده مش زي عَرَض
  // غريب عن القاموس، والكلام لازم يفرّق بينهم.
  const knownTerms = useMemo(
    () => termIds.map((id) => TERM_BY_ID.get(id)).filter((t): t is Term => Boolean(t)),
    [termIds],
  );

  // قبل الكتابة: الأعراض المتاحة بس، مقسّمة بالجهاز، ومعاها عدد الحالات.
  const grouped = useMemo(() => {
    return GROUPS.map((g) => ({
      group: g,
      terms: TERMS.filter((t) => t.group === g.id && countFor(t.id, animal) > 0).sort(
        (a, b) => countFor(b.id, animal) - countFor(a.id, animal) || a.ar.localeCompare(b.ar, 'ar'),
      ),
    })).filter((x) => x.terms.length > 0);
  }, [animal]);

  const totalSigns = useMemo(() => CASES.reduce((n, c) => n + c.signs.length, 0), []);
  const shownAnimals = animal === 'all' ? CASES.length : CASES.filter((c) => c.animal === animal).length;
  const availableTerms = useMemo(
    () => TERMS.filter((t) => countFor(t.id, animal) > 0).length,
    [animal],
  );

  return (
    <div className="min-h-screen pt-20 pb-24">
      <section className="bg-[var(--brand)] text-white py-8">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">ابحث بالعَرَض</h1>
          <p className="text-sm text-white/80 mb-4 leading-relaxed">اكتب اللي شايفه على الحيوان.</p>
          <div className="relative">
            <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-ink)]" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="مثال: عرج، إسهال، حرارة، كحة..."
              className="w-full rounded-xl bg-[var(--surface)] text-[#1f2937] pr-12 pl-10 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#49c48c]"
              aria-label="ابحث بالعَرَض"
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
          {/* سطر واحد بيقول الصفحة دي إيه وليه مش أكتر من كده: قايمة حالات،
              مش تشخيص ولا ترتيب لأمراض محتملة. */}
          <p className="text-xs text-white/70 mt-2 leading-relaxed">
            الصفحة دي بتعرض الحالات المنشورة اللي نصها بيسجّل العَرَض ده، ودي مش تشخيص ولا ترتيب
            لأمراض محتملة.
          </p>
        </div>
      </section>

      {/* فلتر الحيوان */}
      <div className="border-b border-[var(--line)] bg-[var(--surface)]">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <div className="flex flex-wrap gap-2 py-3">
            <button
              type="button"
              onClick={() => setAnimal('all')}
              aria-pressed={animal === 'all'}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                animal === 'all'
                  ? 'border-[#49c48c] bg-[var(--tint)] text-[var(--ink)] font-semibold'
                  : 'border-[var(--line)] text-[var(--muted-ink)] hover:text-[var(--ink)]'
              }`}
            >
              كل الحيوانات
            </button>
            {ANIMALS.map((a) => (
              <button
                key={a.key}
                type="button"
                onClick={() => setAnimal(a.key)}
                aria-pressed={animal === a.key}
                className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                  animal === a.key
                    ? 'border-[#49c48c] bg-[var(--tint)] text-[var(--ink)] font-semibold'
                    : 'border-[var(--line)] text-[var(--muted-ink)] hover:text-[var(--ink)]'
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-6">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs text-[var(--muted-ink)] mb-4 leading-relaxed" aria-live="polite">
            {typed
              ? hits.length > 0
                ? `${hits.length} ${hits.length === 1 ? 'حالة' : 'حالة'} فيها العَرَض ده`
                : 'مفيش حالة مسجّلة العَرَض ده'
              : `${availableTerms} عَرَض من ${shownAnimals} حالة في المكتبة`}
          </p>

          {!typed && (
            <div className="space-y-6">
              {grouped.map(({ group, terms }) => (
                <div key={group.id}>
                  <h2 className="text-sm font-bold text-[var(--ink)] mb-2">{group.ar}</h2>
                  <div className="flex flex-wrap gap-2">
                    {terms.map((t) => {
                      const n = countFor(t.id, animal);
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setQuery(t.ar)}
                          className="group flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm hover:border-[#49c48c] hover:bg-[var(--tint)] transition-colors text-right"
                          title={t.en}
                        >
                          <span className="text-[var(--ink)] font-medium">{t.ar}</span>
                          <span className="text-[11px] text-[var(--muted-ink)] tabular-nums">
                            {n}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {typed && hits.length > 0 && (
            <ul className="space-y-3">
              {hits.map((hit) => (
                <li key={hit.caseItem.id}>
                  <Link
                    to={`/cases/${hit.caseItem.id}`}
                    className="block rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 hover:border-[#49c48c] transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      <Stethoscope className="w-4 h-4 text-[#49c48c] mt-0.5 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-[var(--ink)] leading-snug">
                          {hit.caseItem.title}
                        </h3>
                        <p className="text-xs text-[var(--muted-ink)] mt-0.5">
                          {hit.caseItem.animalAr}
                          {hit.caseItem.cat ? ` · ${hit.caseItem.cat}` : ''}
                        </p>
                        <ul className="mt-2 space-y-1">
                          {hit.lines.slice(0, 2).map((line) => (
                            <li
                              key={line}
                              dir="ltr"
                              className="text-[12px] leading-snug text-[var(--muted-ink)] border-l-2 border-[#49c48c]/40 pl-2 text-left"
                            >
                              {line}
                            </li>
                          ))}
                        </ul>
                        {hit.lines.length > 2 && (
                          <p className="text-[11px] text-[var(--muted-ink)] mt-1">
                            +{hit.lines.length - 2} سطر تاني في نفس الحالة
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {/* نتيجة فاضية: إجابة عادية مش خطأ. بنقول الحقيقة ونقترح أقرب عَرَض
              موجود بدل ما نسيب الشاشة فاضية. */}
          {typed && hits.length === 0 && (
            <div className="rounded-xl border border-[var(--line)] bg-[var(--page)] p-4">
              <p className="text-sm font-semibold text-[var(--ink)]">
                {knownTerms.length > 0
                  ? `«${query.trim()}» عَرَض معروف، بس مفيش حالة منشورة مسجّلة فيه لسه`
                  : `«${query.trim()}» لسه مش في مكتبة الحالات`}
              </p>
              <p className="text-xs text-[var(--muted-ink)] mt-1 leading-relaxed">
                {knownTerms.length > 0
                  ? 'المكتبة بتكبر مع كل حالة جديدة، وأول ما حالة تنشر العَرَض ده هيظهر هنا.'
                  : 'المكتبة بتكبر مع كل حالة جديدة، والحالة اللي مش بتوصف أعراضها بالنص مش بتظهر هنا.'}{' '}
                {suggestion.close
                  ? 'جرّب عَرَض قريب من اللي شايفه:'
                  : 'مفيش عَرَض قريب من اللي كتبته عندنا، ودي أعراض موجودة فعلاً في المكتبة:'}
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {suggestion.terms.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setQuery(t.ar)}
                    className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--ink)] hover:border-[#49c48c] hover:bg-[var(--tint)] transition-colors"
                  >
                    {t.ar}
                    <span className="text-[11px] text-[var(--muted-ink)] mr-2 tabular-nums">
                      {countFor(t.id, animal)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex items-start gap-2 rounded-lg bg-[var(--tint)] p-3">
            <Info className="w-4 h-4 text-[var(--accent-ink)] mt-0.5 shrink-0" />
            <p className="text-[11px] leading-relaxed text-[var(--accent-ink)]">
              كل عَرَض هنا منقول من نص الحالة نفسه. مفيش عَرَض مضاف من عندنا، والعدّاد بيقول كام
              حالة فيها العَرَض ده فعلاً ({totalSigns} سطر عَرَض من {CASES.length} حالة). الأعراض
              بالنص الإنجليزي زي ما الحالة نشرتها، والاسم العربي للعَرَض بس.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
