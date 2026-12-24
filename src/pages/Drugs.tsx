import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Building2,
  Calculator,
  ChevronDown,
  Info,
  Loader2,
  Pill,
  Search,
  ShieldQuestion,
  X,
} from 'lucide-react';
// الحاسبة بتتحمّل أول ما درجها يتفتح، مش مع فتح الصفحة: الصفحة تفضل خفيفة
// لحد ما حد يطلب الحاسبة فعلاً.
const DoseCalculator = lazy(() =>
  import('@/components/DoseCalculator').then((m) => ({ default: m.DoseCalculator }))
);
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { DrugCard } from '@/components/DrugCard';
import {
  listCompanies,
  loadDrugDoses,
  loadDrugIndex,
  matchProducts,
  type DrugDose,
  type DrugIndex,
} from '@/lib/drugs';

// صفحة الأدوية: بحث بالاسم التجاري أو بالمادة الفعالة في قايمة منتجات
// بيطرية مصرية منشورة. الصفحة دي مش بتقترح جرعات: كل منتج معروض بتركيبه
// وشكله وشركته، وخانة الجرعة فاضية ومكتوب فيها إن مفيش جرعة مسجلة، إلا لو
// مصدر منشور بينص عليها — وساعتها بتظهر مع سطر المصدر.
// الفهرس (القايمة القديمة + سجل هيئة الدواء) بيتحمّل وقت فتح الصفحة دي بس،
// ومش جزء من أي صفحة تانية.

const PAGE_SIZE = 24;

// البحث بالحروف العربية بيلاقي بس اللي متسجل بالعربي، وده بيبان في الرسالة.
const hasArabic = (text: string) => /[\u0600-\u06FF]/.test(text);

export function Drugs() {
  const [index, setIndex] = useState<DrugIndex | null>(null);
  const [doses, setDoses] = useState<Record<string, DrugDose>>({});
  const [error, setError] = useState(false);
  // فشل التحميل ومفيش نت: رسالة مختلفة، عشان الفاضي ما يبقاش شكله إن الدوا مش موجود.
  const [offline, setOffline] = useState(false);
  const [query, setQuery] = useState('');
  const [form, setForm] = useState('all');
  const [visible, setVisible] = useState(PAGE_SIZE);
  // الدرجين مقفولين في الأول، وكل واحد بيتفتح لوحده.
  const [calcOpen, setCalcOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // فلتر الشركة: 'all' معناها كل الشركات، وغير كده مفتاح الشركة المختارة.
  const [companyKey, setCompanyKey] = useState('all');
  const [companyPickerOpen, setCompanyPickerOpen] = useState(false);
  const [companyQuery, setCompanyQuery] = useState('');

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [idx, doseFile] = await Promise.all([loadDrugIndex(), loadDrugDoses()]);
        if (!alive) return;
        setIndex(idx);
        setDoses(doseFile);
      } catch {
        if (alive) {
          setError(true);
          setOffline(typeof navigator !== 'undefined' && navigator.onLine === false);
        }
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, form, companyKey]);

  // الشركات بتيجي من نفس المنتجات المحمّلة، مفيش تحميل زيادة.
  const companies = useMemo(() => (index ? listCompanies(index.items) : []), [index]);
  const selectedCompany = useMemo(
    () => companies.find((c) => c.key === companyKey) ?? null,
    [companies, companyKey]
  );
  const shownCompanies = useMemo(() => {
    const q = companyQuery.trim().toLowerCase();
    if (!q) return companies;
    return companies.filter((c) => c.name.toLowerCase().includes(q));
  }, [companies, companyQuery]);

  const results = useMemo(() => {
    if (!index) return [];
    return matchProducts(index.items, query, form, selectedCompany?.makerIndex ?? null);
  }, [index, query, form, selectedCompany]);

  const shown = results.slice(0, visible);

  const formFiltered = form !== 'all' && form !== '';
  const hasQuery = query.trim().length > 0 || formFiltered || selectedCompany !== null;

  const clearFilters = () => {
    setQuery('');
    setForm('all');
    setCompanyKey('all');
    setCompanyQuery('');
    setCompanyPickerOpen(false);
  };

  return (
    <div className="min-h-screen pt-20 pb-24">
      <section className="bg-[var(--brand)] text-white py-8">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-2">
            <Pill className="w-6 h-6" />
            الأدوية البيطرية
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            ابحث باسم المنتج اللي شايفه على الرف أو بالمادة الفعالة، وتشوف المادة الفعالة بتركيزها
            والشكل الدوائي والشركة.
          </p>

        </div>
      </section>

      <section className="py-6">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6 space-y-4">
          {/* درج حاسبة الجرعة: مقفول في الأول، وبيتفتح لوحده. */}
          <Drawer
            id="dose-panel"
            title="حاسبة الجرعة"
            hint="اكتب الوزن والجرعة والتركيز، والكمية المطلوبة تظهر على طول."
            icon={<Calculator className="w-5 h-5 text-[#49c48c]" />}
            open={calcOpen}
            onToggle={() => setCalcOpen((v) => !v)}
          >
            <Suspense
              fallback={
                <div className="flex items-center justify-center gap-2 py-8 text-sm text-[var(--muted-ink)]">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  بجيب الحاسبة…
                </div>
              }
            >
              <DoseCalculator />
            </Suspense>
          </Drawer>

          {/* درج البحث: مقفول في الأول، ومستقل عن درج الحاسبة. */}
          <Drawer
            id="search-panel"
            title="البحث في الأدوية"
            hint={
              index
                ? `${index.items.length} منتج في القايمة، ${companies.length} شركة. ابحث بالاسم أو بالمادة الفعالة، واضغط على الشركة تحصر البحث فيها`
                : 'ابحث بالاسم التجاري أو بالمادة الفعالة'
            }
            icon={<Search className="w-5 h-5 text-[#49c48c]" />}
            open={searchOpen}
            onToggle={() => setSearchOpen((v) => !v)}
          >
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-ink)]" />
              <Input
                placeholder="اسم المنتج أو المادة الفعالة"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pr-10 pl-9 border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
                aria-label="ابحث باسم المنتج أو المادة الفعالة"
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

            <Select value={form} onValueChange={setForm}>
              <SelectTrigger className="w-full border-[var(--line)]">
                <SelectValue placeholder="كل الأشكال" />
              </SelectTrigger>
              <SelectContent className="max-h-[60vh]">
                <SelectItem value="all">كل الأشكال</SelectItem>
                {index?.forms.map((f) => (
                  <SelectItem key={f.f} value={f.f}>
                    {f.ar || f.f} ({f.n})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* فلتر الشركة: جوّا البحث نفسه، جنب فلتر الشكل. تختار شركة،
                والبحث والنتايج والعدد كلهم يتحصروا عليها، و× بترجّع الكل. */}
            <div className="flex items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-1">
              <button
                type="button"
                onClick={() => setCompanyPickerOpen((v) => !v)}
                aria-expanded={companyPickerOpen}
                aria-controls="company-filter"
                className="flex flex-1 items-center gap-2 px-2 py-2.5 text-sm"
              >
                <Building2 className="w-4 h-4 shrink-0 text-[#49c48c]" />
                <span
                  className={`flex-1 text-start ${selectedCompany ? 'text-[var(--ink)]' : 'text-[var(--muted-ink)]'}`}
                  dir={selectedCompany ? 'ltr' : undefined}
                >
                  {selectedCompany ? selectedCompany.name : 'كل الشركات'}
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-[var(--muted-ink)] transition-transform ${
                    companyPickerOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {selectedCompany && (
                <button
                  type="button"
                  onClick={() => setCompanyKey('all')}
                  aria-label="شيل فلتر الشركة"
                  className="rounded-full p-1.5 text-[var(--muted-ink)] hover:text-[var(--ink)]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {companyPickerOpen && (
              <div
                id="company-filter"
                className="space-y-2 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] p-2"
              >
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-ink)]" />
                  <Input
                    placeholder="ابحث باسم الشركة"
                    value={companyQuery}
                    onChange={(e) => setCompanyQuery(e.target.value)}
                    className="pr-9 border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
                    aria-label="ابحث باسم الشركة"
                  />
                </div>
                <p className="text-[11px] text-[var(--muted-ink)]">
                  {companyQuery.trim()
                    ? `${shownCompanies.length} شركة مطابقة`
                    : `${companies.length} شركة`}
                </p>
                <ul className="max-h-[45vh] space-y-1 overflow-y-auto">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setCompanyKey('all');
                        setCompanyPickerOpen(false);
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm hover:bg-[var(--tint)] ${
                        selectedCompany ? 'text-[var(--ink)]' : 'font-semibold text-[#1f7a55]'
                      }`}
                    >
                      <span>كل الشركات</span>
                      {index && <span className="text-[11px] text-[var(--muted-ink)]">{index.items.length}</span>}
                    </button>
                  </li>
                  {shownCompanies.slice(0, 60).map((c) => (
                    <li key={c.key}>
                      <button
                        type="button"
                        onClick={() => {
                          setCompanyKey(c.key);
                          setCompanyPickerOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm hover:bg-[var(--tint)] ${
                          companyKey === c.key ? 'font-semibold text-[#1f7a55]' : 'text-[var(--ink)]'
                        }`}
                      >
                        <span dir="ltr" className="truncate text-start">
                          {c.name}
                        </span>
                        <span className="shrink-0 text-[11px] text-[var(--muted-ink)]">{c.count}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                {shownCompanies.length > 60 && (
                  <p className="text-[11px] text-[var(--muted-ink)]">
                    بتشوف أول ٦٠ شركة. اكتب حرفين من الاسم توصل أسرع.
                  </p>
                )}
              </div>
            )}

            {index && (
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-ink)]">
                <span>
                  {query.trim() ? `${results.length} منتج مطابق` : `${results.length} منتج`}
                  {selectedCompany ? ` في ${selectedCompany.name}` : ''}
                </span>
                {hasQuery && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[11px] text-[var(--ink)]"
                  >
                    امسح الفلاتر
                  </button>
                )}
              </div>
            )}
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] p-4">
              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
              <div className="text-sm leading-relaxed text-[var(--ink)]">
                {offline
                  ? 'قايمة الأدوية مش محفوظة على الموبايل، ومفيش نت دلوقتي. افتح الصفحة مرة واحدة والنت شغال، وبعد كده البحث هيشتغل من غير نت.'
                  : 'مش قادر أجيب قايمة الأدوية دلوقتي. جرّب تحديث الصفحة.'}
              </div>
            </div>
          )}

          {!index && !error && (
            <div className="flex items-center justify-center gap-2 py-10 text-sm text-[var(--muted-ink)]">
              <Loader2 className="w-4 h-4 animate-spin" />
              بجيب قايمة الأدوية…
            </div>
          )}

          {/* النتايج */}
          {index && shown.length === 0 && (
            <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface-2)] p-6 text-center space-y-2">
              <p className="text-sm text-[var(--ink)]">مفيش منتج بالاسم ده في القايمة.</p>
              <p className="text-xs text-[var(--muted-ink)] leading-relaxed">
                جرّب اسم أقصر، أو اكتب المادة الفعالة بدل الاسم التجاري، أو شيل فلتر الشكل
                أو فلتر الشركة.
              </p>
              {hasArabic(query) && (
                <p className="text-xs text-[var(--muted-ink)] leading-relaxed">
                  أسماء المنتجات والمواد الفعالة في القايمة مكتوبة بالإنجليزي زي ما المصدر نشرها،
                  فالبحث بالحروف العربية مش بيلاقي حاجة إلا لو الاسم نفسه متسجل بالعربي.
                </p>
              )}
            </div>
          )}

          <div className="space-y-3">
            {shown.map((p) => (
              <DrugCard key={p.id} product={p} dose={doses[p.id]} forms={index.forms} />
            ))}
          </div>

          {index && results.length > shown.length && (
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] py-3 text-sm font-medium text-[var(--ink)]"
            >
              شوف {Math.min(PAGE_SIZE, results.length - shown.length)} كمان
            </button>
          )}
          </Drawer>

          {/* التنبيه والمصدر */}
          <div className="flex items-start gap-2 rounded-lg bg-[var(--tint)] p-3">
            <Info className="w-4 h-4 text-[var(--accent-ink)] mt-0.5 shrink-0" />
            <p className="text-[11px] leading-relaxed text-[var(--accent-ink)]">
              دي معلومات منتجات مش وصفة طبية: التركيب والشكل والشركة زي ما المصدر كتبهم، والجرعات
              بتظهر بس لما مصدر منشور ينص عليها.
            </p>
          </div>

          {index && (
            <div className="rounded-lg border border-[var(--line)] bg-[var(--surface-2)] p-3 space-y-1.5">
              <p className="text-[11px] font-semibold text-[var(--ink)] flex items-center gap-1.5">
                <ShieldQuestion className="w-3.5 h-3.5" />
                مصدر البيانات
              </p>
              <p className="text-[11px] leading-relaxed text-[var(--muted-ink)]">
                القايمة دي من مصدرين، وكل حاجة فيها مكتوبة زي ما المصدر كتبها من غير أي تعديل على
                الأسماء ولا التركيزات:
              </p>
              {index.sources.map((s) => (
                <p key={s.id} className="text-[11px] leading-relaxed text-[var(--muted-ink)]">
                  <span className="font-semibold text-[var(--ink)]">{s.name}</span>: {s.products}{' '}
                  منتج
                  {s.rows ? ` من جدول ${s.rows} صف` : ''}. {s.note}{' '}
                  <a
                    className="underline decoration-dotted"
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    صفحة المصدر
                  </a>
                  .
                </p>
              ))}
              <p className="text-[11px] leading-relaxed text-[var(--muted-ink)]">
                المنتجات اللي كانت على الموقع فضلت زي ما هي، وسجل هيئة الدواء اتضاف عليها. اللي
                اتشال بس هو المتكرر: نفس الاسم التجاري ونفس الشركة. الاسم اللي مختلف بيفضل منتج
                تاني حتى لو نفس المادة الفعالة.
              </p>
              <p className="text-[11px] leading-relaxed text-[var(--muted-ink)]">
                السجل صفحة بحث عامة، مفيهاش خانة بتقول المنتج مقبول ولا موقوف، فوجود المنتج هنا
                معناه إنه مكتوب في السجل، مش تأكيد على حاجة تانية، ومفيش هنا أي دلالة على اعتماد
                أو توصية.
              </p>
              <p className="text-[11px] leading-relaxed text-[var(--muted-ink)]">
                {index.counts.suspectStrength} منتج من اللي في السجل خانة التركيز فيهم مكسورة
                (٠ جم/كجم، أو فاضية). القيمة معروضة زي ما السجل كتبها ومعلَّم عليها «تركيز غير
                موثّق»، ومفيش أي رقم اتخمّن أو اتصلّح.
              </p>
              <p className="text-[11px] leading-relaxed text-[var(--muted-ink)]">
                الجرعات مساحة منفصلة: مفيش أي منتج هنا معاه جرعة لحد دلوقتي، وخانة الجرعة بتفضل
                ظاهرة وفاضية لحد ما تتضاف بخط المصدر بتاعها.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

// درج: العنوان ثابت وبيفتح ويقفل المحتوى اللي جواه. نفس الشكل للحاسبة والبحث،
// وكل درج بيتحكم في نفسه من برّه.
function Drawer({
  id,
  title,
  hint,
  icon,
  open,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  hint?: string;
  icon: React.ReactNode;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
      <h2>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center gap-3 px-4 py-3 text-start"
        >
          {icon}
          <span className="flex-1">
            <span className="block text-base font-bold text-[var(--ink)]">{title}</span>
            {hint ? (
              <span className="mt-0.5 block text-[11px] leading-relaxed text-[var(--muted-ink)]">
                {hint}
              </span>
            ) : null}
          </span>
          <ChevronDown
            className={`w-5 h-5 shrink-0 text-[var(--muted-ink)] transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>
      </h2>
      {open ? (
        <div id={id} className="border-t border-[var(--line)] p-4">
          {children}
        </div>
      ) : null}
    </section>
  );
}
