import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, AlertTriangle, ArrowRight, Building2, ClipboardList, Loader2, Pill } from 'lucide-react';
import {
  companyKey,
  formLabel,
  loadDrugDetailExtra,
  loadDrugDoses,
  loadDrugIndex,
  suspectLabel,
  type DrugDetailExtra,
  type DrugDose,
  type DrugIndex,
  type DrugProduct,
} from '@/lib/drugs';

// صفحة منتج واحد: كل حاجة القايمة عارفاها عن المنتج، ومعاها مصدره ولينك
// صفحته. مفيش صورة للعلبة: مفيش صور منتجات مرخّصة، والصفحة بتقول ده بصراحة
// بدل ما تحط صورة مش بتاعت المنتج.
export function DrugDetail() {
  const { id } = useParams();
  const [index, setIndex] = useState<DrugIndex | null>(null);
  const [doses, setDoses] = useState<Record<string, DrugDose>>({});
  // حقول سجل هيئة الدواء: ملف الحرف اللي المنتج تابع له، بيتحمّل هنا بس.
  const [extra, setExtra] = useState<DrugDetailExtra | undefined>(undefined);
  const [error, setError] = useState(false);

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
    let alive = true;
    setExtra(undefined);
    if (!id) return;
    loadDrugDetailExtra(id)
      .then((fields) => {
        if (alive) setExtra(fields);
      })
      .catch(() => {
        /* مفيش حقول للسجل لهذا المنتج: الكارت مش بيظهر */
      });
    return () => {
      alive = false;
    };
  }, [id]);

  const product: DrugProduct | undefined = useMemo(
    () => index?.items.find((p) => p.id === id),
    [index, id]
  );
  const dose = product ? doses[product.id] : undefined;
  const source = product ? index?.sources.find((s) => s.id === product.src) : undefined;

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
          <h1 className="mt-2 text-xl font-bold leading-snug" dir="ltr">
            {product ? product.t : 'المنتج'}
          </h1>
        </div>
      </section>

      <section className="py-5">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6 space-y-4">
          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] p-4">
              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
              <p className="text-sm text-[var(--ink)]">
                مش قادر أجيب بيانات المنتج دلوقتي. جرّب تحديث الصفحة.
              </p>
            </div>
          )}

          {!index && !error && (
            <div className="flex items-center justify-center gap-2 py-10 text-sm text-[var(--muted-ink)]">
              <Loader2 className="w-4 h-4 animate-spin" />
              بجيب بيانات المنتج…
            </div>
          )}

          {index && !product && (
            <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface-2)] p-6 text-center space-y-2">
              <p className="text-sm text-[var(--ink)]">المنتج ده مش في القايمة.</p>
              <Link to="/drugs" className="text-xs text-[var(--accent-ink)] underline decoration-dotted">
                ارجع لقايمة الأدوية وابحث بالاسم
              </Link>
            </div>
          )}

          {product && index && (
            <>
              {/* صورة العلبة: مفيش، والصفحة بتقولها بصراحة */}
              <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface-2)] p-5 text-center">
                <Pill className="mx-auto w-8 h-8 text-[var(--muted-ink)]" />
                <p className="mt-2 text-sm font-semibold text-[var(--ink)] text-center" dir="ltr">
                  {product.t}
                </p>
                <p className="mt-0.5 text-xs text-[var(--muted-ink)]">
                  {formLabel(index.forms, product.f)}
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted-ink)]">
                  مفيش صورة للعلبة. دي بطاقة المنتج من القايمة، مش صورة.
                </p>
              </div>

              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
                <dl className="space-y-2.5 text-sm">
                  <div>
                    <dt className="text-xs text-[var(--muted-ink)]">الاسم التجاري</dt>
                    <dd className="text-[var(--ink)] font-semibold" dir="ltr">
                      {product.t}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--muted-ink)]">المادة الفعالة والتركيز</dt>
                    <dd className="text-[var(--ink)]" dir="ltr">
                      {product.g.map((i, idx) => (
                        <span key={`${product.id}-${idx}`}>
                          {i.n}
                          {i.s ? ` ${i.s}` : ''}
                          {idx < product.g.length - 1 ? ' + ' : ''}
                        </span>
                      ))}
                    </dd>
                  </div>

                  {product.suspect && (
                    <div className="flex items-start gap-1.5 rounded-lg border border-[var(--warn-line)] bg-[var(--warn-bg)] px-2.5 py-2">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--warn-ink)]" />
                      <p className="text-[11px] leading-relaxed text-[var(--warn-ink)]">
                        تركيز غير موثّق: {suspectLabel(product.suspectReason)}. اللي مكتوب فوق هو
                        اللي السجل كتبه بالحرف، من غير تصحيح.
                      </p>
                    </div>
                  )}

                  <div>
                    <dt className="text-xs text-[var(--muted-ink)]">الشكل الدوائي</dt>
                    <dd className="text-[var(--ink)]">
                      {formLabel(index.forms, product.f)}
                      {formLabel(index.forms, product.f) !== product.f && (
                        <span className="block text-[11px] text-[var(--muted-ink)]" dir="ltr">
                          {product.f}
                        </span>
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-[var(--muted-ink)]">الشركة</dt>
                    <dd>
                      <Link
                        to={`/drugs/company/${companyKey(product.m, product.mi ?? -1)}`}
                        className="inline-flex items-center gap-1.5 text-[var(--accent-ink)] underline decoration-dotted"
                        dir="ltr"
                      >
                        <Building2 className="w-3.5 h-3.5" />
                        {product.m}
                      </Link>
                      <span className="block text-[11px] text-[var(--muted-ink)]">
                        تشوف كل منتجات الشركة دي
                      </span>
                    </dd>
                  </div>

                  {product.reg && (
                    <div>
                      <dt className="text-xs text-[var(--muted-ink)]">
                        التركيب كما كتبه سجل هيئة الدواء
                      </dt>
                      <dd className="text-[var(--ink)]" dir="ltr">
                        {product.reg}
                      </dd>
                    </div>
                  )}

                  <div>
                    <dt className="text-xs text-[var(--muted-ink)]">المصدر</dt>
                    <dd className="text-[var(--ink)]">
                      {source ? (
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-dotted"
                        >
                          {source.name}
                        </a>
                      ) : (
                        product.src === 'eda'
                          ? 'سجل هيئة الدواء المصرية'
                          : 'قايمة ECMI'
                      )}
                    </dd>
                  </div>
                </dl>
              </div>

              {extra && Object.keys(extra).length > 0 && (
                <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <ClipboardList className="w-3.5 h-3.5 text-[var(--accent-ink)]" />
                    <span className="text-xs font-semibold text-[var(--ink)]">
                      من صفحة المنتج في سجل هيئة الدواء
                    </span>
                  </div>
                  <dl className="space-y-2.5 text-sm">
                    {extra.sl && (
                      <ExtraRow label="مدة الصلاحية" value={extra.sl} ltr />
                    )}
                    {extra.rt && <ExtraRow label="طريقة الاستخدام" value={extra.rt} ltr />}
                    {extra.pk && <ExtraRow label="العبوة" value={extra.pk} ltr />}
                    {extra.st && <ExtraRow label="شروط التخزين" value={extra.st} ltr />}
                    {extra.ph && <ExtraRow label="الخواص الطبيعية" value={extra.ph} ltr />}
                    {extra.sp && <ExtraRow label="الأنواع المستهدفة" value={extra.sp} ltr />}
                    {extra.rg && <ExtraRow label="نوع التسجيل" value={extra.rg} ltr />}
                    {extra.mk && <ExtraRow label="نوع التسويق" value={extra.mk} ltr />}
                    {extra.ls && <ExtraRow label="حالة الترخيص" value={extra.ls} ltr />}
                    {extra.ps && <ExtraRow label="حالة التسعير" value={extra.ps} ltr />}
                  </dl>
                  <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted-ink)]">
                    الحقول دي من صفحة المنتج في السجل، مكتوبة زي ما السجل كتبها. اللي مش مكتوب
                    هناك مش معروض هنا.
                  </p>
                </div>
              )}

              {dose ? (
                <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-4">
                  <div className="text-xs font-semibold text-[var(--ink)] mb-1">الجرعة</div>
                  <p className="text-sm text-[var(--ink)] leading-relaxed">{dose.text}</p>
                  {dose.source?.url && (
                    <p className="mt-1 text-[11px] text-[var(--muted-ink)]">
                      المصدر:{' '}
                      <a
                        className="underline decoration-dotted"
                        href={dose.source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {dose.source.title || dose.source.url}
                      </a>
                    </p>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface-2)] p-4">
                  <div className="text-xs font-semibold text-[var(--muted-ink)]">الجرعة</div>
                  <p className="text-xs text-[var(--muted-ink)] leading-relaxed">
                    مفيش جرعة مسجلة من مصدر منشور للمنتج ده.
                  </p>
                </div>
              )}

              <div className="flex items-start gap-2 rounded-lg bg-[var(--tint)] p-3">
                <AlertCircle className="w-4 h-4 text-[var(--accent-ink)] mt-0.5 shrink-0" />
                <p className="text-[11px] leading-relaxed text-[var(--accent-ink)]">
                  دي معلومات منتجات مش وصفة طبية: التركيب والشكل والشركة زي ما المصدر كتبهم،
                  والجرعات بتظهر بس لما مصدر منشور ينص عليها.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

// سطر واحد من حقول السجل: التسمية عربي، والقيمة زي ما المصدر كتبها.
function ExtraRow({ label, value, ltr }: { label: string; value: string; ltr?: boolean }) {
  return (
    <div>
      <dt className="text-xs text-[var(--muted-ink)]">{label}</dt>
      <dd className="text-[var(--ink)] leading-relaxed text-start" dir={ltr ? 'ltr' : undefined}>
        {value}
      </dd>
    </div>
  );
}
