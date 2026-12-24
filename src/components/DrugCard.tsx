import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { formLabel, suspectLabel, type DrugDose, type DrugForm, type DrugProduct } from '@/lib/drugs';

// كارت المنتج: كله لينك لصفحة المنتج، مش زرار صغير في الجنيه. الكارت بيستخدم
// في قايمة الأدوية وفي صفحة الشركة، فالشكل واحد في المكانين.
export function DrugCard({
  product,
  dose,
  forms,
}: {
  product: DrugProduct;
  dose?: DrugDose;
  forms: DrugForm[];
}) {
  return (
    <Link
      to={`/drugs/${product.id}`}
      className="block rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 transition-colors hover:border-[#49c48c]/60 hover:bg-[var(--surface-2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#49c48c]"
      aria-label={`${product.t} — تفاصيل المنتج`}
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-base font-bold text-[var(--ink)] leading-snug" dir="ltr">
          {product.t}
        </h2>
        <span className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--surface-2)] px-2 py-0.5 text-[10px] text-[var(--muted-ink)]">
          {product.src === 'eda' ? 'سجل هيئة الدواء' : 'قايمة ECMI'}
        </span>
      </div>

      <dl className="mt-2 space-y-1 text-xs">
        <div className="flex gap-1.5">
          <dt className="shrink-0 text-[var(--muted-ink)]">المادة الفعالة:</dt>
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
          <div className="flex items-start gap-1.5 rounded-lg border border-[var(--warn-line)] bg-[var(--warn-bg)] px-2 py-1.5">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--warn-ink)]" />
            <p className="text-[11px] leading-relaxed text-[var(--warn-ink)]">
              تركيز غير موثّق: {suspectLabel(product.suspectReason)}. اللي مكتوب فوق هو اللي السجل
              كتبه بالحرف، من غير تصحيح.
            </p>
          </div>
        )}
        <div className="flex gap-1.5">
          <dt className="shrink-0 text-[var(--muted-ink)]">الشكل:</dt>
          <dd className="text-[var(--ink)]">
            {formLabel(forms, product.f)}
            {formLabel(forms, product.f) !== product.f && (
              <span className="block text-[11px] text-[var(--muted-ink)]" dir="ltr">
                {product.f}
              </span>
            )}
          </dd>
        </div>
        <div className="flex gap-1.5">
          <dt className="shrink-0 text-[var(--muted-ink)]">الشركة:</dt>
          <dd className="text-[var(--ink)]" dir="ltr">
            {product.m}
          </dd>
        </div>
      </dl>

      {product.reg && (
        <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted-ink)]">
          سجل هيئة الدواء بيكتب التركيب:{' '}
          <span className="text-[var(--ink)]" dir="ltr">
            {product.reg}
          </span>
        </p>
      )}

      {dose ? (
        <div className="mt-3 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] p-2.5">
          <div className="text-[11px] font-semibold text-[var(--ink)] mb-0.5">الجرعة</div>
          <p className="text-xs text-[var(--ink)] leading-relaxed">{dose.text}</p>
          {(dose.source?.title || dose.source?.url || dose.source?.caseId) && (
            <p className="mt-1 text-[11px] text-[var(--muted-ink)]">
              المصدر:{' '}
              {dose.source?.url ? (
                <a
                  className="underline decoration-dotted"
                  href={dose.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dose.source?.title || dose.source.url}
                </a>
              ) : (
                dose.source?.title
              )}
              {dose.source?.caseId && (
                <>
                  {' '}
                  ·{' '}
                  <a className="underline decoration-dotted" href={`/cases/${dose.source.caseId}`}>
                    الحالة {dose.source.caseId}
                  </a>
                </>
              )}
            </p>
          )}
        </div>
      ) : (
        <div className="mt-3 rounded-lg border border-dashed border-[var(--line)] bg-[var(--surface-2)] p-2.5">
          <div className="text-[11px] font-semibold text-[var(--muted-ink)]">الجرعة</div>
          <p className="text-[11px] text-[var(--muted-ink)] leading-relaxed">
            مفيش جرعة مسجلة من مصدر منشور للمنتج ده.
          </p>
        </div>
      )}
    </Link>
  );
}
