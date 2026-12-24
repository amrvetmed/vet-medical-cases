import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowRight, Building2, Loader2, Search, X } from 'lucide-react';
import { DrugCard } from '@/components/DrugCard';
import { Input } from '@/components/ui/input';
import {
  findCompanyByKey,
  loadDrugDoses,
  loadDrugIndex,
  matchProducts,
  productsOfCompany,
  type DrugDose,
  type DrugIndex,
} from '@/lib/drugs';

const PAGE_SIZE = 24;

// صفحة شركة: منتجاتها من نفس الفهرس اللي الصفحة محمّلة، وبحث جوّه منتجات
// الشركة بس. مفيش أي تحميل زيادة.
export function DrugCompany() {
  const { key } = useParams();
  const [index, setIndex] = useState<DrugIndex | null>(null);
  const [doses, setDoses] = useState<Record<string, DrugDose>>({});
  const [error, setError] = useState(false);
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [idx, doseFile] = await Promise.all([loadDrugIndex(), loadDrugDoses()]);
        if (!alive) return;
        setIndex(idx);
        setDoses(doseFile);
      } catch {
        if (alive) setError(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, key]);

  const company = useMemo(
    () => (index && key ? findCompanyByKey(index.items, key) : null),
    [index, key]
  );

  const companyProducts = useMemo(
    () => (index && company ? productsOfCompany(index.items, company.makerIndex) : []),
    [index, company]
  );

  const results = useMemo(
    () => matchProducts(companyProducts, query, 'all'),
    [companyProducts, query]
  );

  const shown = results.slice(0, visible);

  return (
    <div className="min-h-screen pt-20 pb-24">
      <section className="bg-[var(--brand)] text-white py-6">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            to="/drugs"
            className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white"
          >
            <ArrowRight className="w-4 h-4" />
            كل الأدوية
          </Link>
          <h1 className="mt-2 text-xl font-bold flex items-center gap-2" dir="ltr">
            <Building2 className="w-5 h-5" />
            {company ? company.name : 'شركة'}
          </h1>
          {company && (
            <p className="mt-1 text-xs text-white/80">{company.count} منتج في القايمة</p>
          )}
        </div>
      </section>

      <section className="py-5">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6 space-y-3">
          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] p-4">
              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
              <p className="text-sm text-[var(--ink)]">
                مش قادر أجيب قايمة منتجات الشركة دلوقتي. جرّب تحديث الصفحة.
              </p>
            </div>
          )}

          {!index && !error && (
            <div className="flex items-center justify-center gap-2 py-10 text-sm text-[var(--muted-ink)]">
              <Loader2 className="w-4 h-4 animate-spin" />
              بجيب القايمة…
            </div>
          )}

          {index && !company && (
            <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface-2)] p-6 text-center space-y-2">
              <p className="text-sm text-[var(--ink)]">الشركة دي مش في القايمة.</p>
              <Link to="/drugs" className="text-xs text-[var(--accent-ink)] underline decoration-dotted">
                ارجع لقايمة الأدوية
              </Link>
            </div>
          )}

          {company && (
            <>
              {/* بحث جوّه منتجات الشركة بس */}
              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-ink)]" />
                  <Input
                    placeholder="ابحث في منتجات الشركة دي"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="pr-10 pl-9 border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
                    aria-label="ابحث في منتجات الشركة"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="امسح البحث"
                      className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--muted-ink)] hover:text-[var(--ink)]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <p className="mt-2 text-xs text-[var(--muted-ink)]">
                  {query.trim()
                    ? `${results.length} منتج مطابق من ${company.count}`
                    : `${company.count} منتج`}
                </p>
              </div>

              {shown.length === 0 && (
                <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface-2)] p-6 text-center">
                  <p className="text-sm text-[var(--ink)]">مفيش منتج بالاسم ده عند الشركة دي.</p>
                </div>
              )}

              <div className="space-y-3">
                {shown.map((p) => (
                  <DrugCard key={p.id} product={p} dose={doses[p.id]} forms={index.forms} />
                ))}
              </div>

              {results.length > shown.length && (
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + PAGE_SIZE)}
                  className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] py-3 text-sm font-medium text-[var(--ink)]"
                >
                  شوف {Math.min(PAGE_SIZE, results.length - shown.length)} كمان
                </button>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
