import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  Check,
  Copy,
  Pill,
  RotateCcw,
  Scale,
  Search,
  Stethoscope,
  Syringe,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { animalTypes } from '@/lib/animals';
import {
  WEIGHT_UNITS,
  computeDose,
  defaultRoundStep,
  doseSummaryText,
  formatNumber,
  formatStep,
  parseNumber,
  roundStepsFor,
  type DoseForm,
  type DoseInput,
  type WeightUnit,
} from '@/lib/dose';
import {
  computeSourcedDose,
  loadDoseRates,
  rateUnitLabel,
  sourceLine,
  type DoseEntry,
} from '@/lib/doseRates';
import {
  formLabel,
  loadDrugIndex,
  matchProducts,
  type DrugIndex,
  type DrugProduct,
} from '@/lib/drugs';

// حاسبة الجرعة: الدواء الأول، وبعده النوع والوزن، والنتيجة.
//
// لو للمنتج جرعة مسجلة من مصدر منشور للنوع اللي اتختار، النتيجة بتتحسب من
// الجرعة دي وبتظهر لوحدها: الكمية، والجرعة اللي جت منها، والطريق، والتحذير
// أو الملاحظة اللي المصدر كتبها، والمصدر باسمه وتاريخ إضافته.
//
// ولو مفيش جرعة مسجلة، الصفحة بتقول كده بصراحة وبترجع للتحويل اليدوي اللي
// كان شغال قبل كده: الأرقام بيدخلها اللي بيقرأ والحاسبة بتحوّلها بس.
export function DoseCalculator() {
  const [index, setIndex] = useState<DrugIndex | null>(null);
  const [rates, setRates] = useState<Record<string, DoseEntry>>({});

  const [productId, setProductId] = useState('');
  const [productQuery, setProductQuery] = useState('');
  const [listOpen, setListOpen] = useState(false);
  const [species, setSpecies] = useState('');
  const [weightRaw, setWeightRaw] = useState('');
  const [weightUnit, setWeightUnit] = useState<WeightUnit>('kg');
  const [calculated, setCalculated] = useState(false);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement | null>(null);

  // التحويل اليدوي: نفس حقول الحاسبة القديمة بالظبط.
  const [doseRaw, setDoseRaw] = useState('');
  const [form, setForm] = useState<DoseForm>('liquid');
  const [concentrationRaw, setConcentrationRaw] = useState('');
  const [tabletRaw, setTabletRaw] = useState('');
  const [splittable, setSplittable] = useState(true);
  const [roundChoice, setRoundChoice] = useState('auto');

  useEffect(() => {
    let alive = true;
    (async () => {
      const [idx, rateFile] = await Promise.all([
        loadDrugIndex().catch(() => null),
        loadDoseRates(),
      ]);
      if (!alive) return;
      if (idx) setIndex(idx);
      setRates(rateFile);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const product: DrugProduct | undefined = useMemo(
    () => index?.items.find((p) => p.id === productId),
    [index, productId]
  );

  const matches = useMemo(() => {
    if (!index) return [];
    const q = productQuery.trim();
    if (!q) return index.items.slice(0, 6);
    return matchProducts(index.items, q, 'all').slice(0, 6);
  }, [index, productQuery]);

  const speciesLabel = animalTypes.find((a) => a.value === species)?.label ?? '';
  const entry = productId && species ? rates[productId]?.species?.[species] : undefined;
  const doseSource = rates[productId]?.source;

  const weight = parseNumber(weightRaw);
  const validWeight = weight !== null && weight > 0;
  const canCalculate = Boolean(product) && Boolean(species) && validWeight;

  const sourced = useMemo(() => {
    if (!entry || !validWeight) return null;
    return computeSourcedDose(entry, weight!, weightUnit);
  }, [entry, validWeight, weight, weightUnit]);

  // أنواع ليها جرعة مسجلة لنفس المنتج: بتتقال في سطر واحد لما النوع المختار
  // مفيهوش جرعة، عشان اللي بيقرأ يعرف إن فيه أنواع تانية مسجلة.
  const otherSpecies = useMemo(() => {
    const map = rates[productId]?.species ?? {};
    return Object.keys(map)
      .filter((k) => k !== species)
      .map((k) => animalTypes.find((a) => a.value === k)?.label ?? k);
  }, [rates, productId, species]);

  const dosePerKg = parseNumber(doseRaw);
  const concentration = parseNumber(concentrationRaw);
  const tabletStrength = parseNumber(tabletRaw);

  const validDose = dosePerKg !== null && dosePerKg > 0;
  const validConcentration = concentration !== null && concentration > 0;
  const validTablet = tabletStrength !== null && tabletStrength > 0;

  const formReady = form === 'liquid' ? validConcentration : validTablet;

  const previewExact = useMemo(() => {
    if (!validWeight || !validDose) return null;
    const kg = weight! * (WEIGHT_UNITS.find((u) => u.value === weightUnit)?.toKg ?? 1);
    const totalMg = dosePerKg! * kg;
    if (form === 'liquid') return validConcentration ? totalMg / concentration! : null;
    return validTablet ? totalMg / tabletStrength! : null;
  }, [validWeight, validDose, validConcentration, validTablet, weight, dosePerKg, weightUnit, form, concentration, tabletStrength]);

  const autoStep = previewExact !== null ? defaultRoundStep(form, previewExact, splittable) : 0;
  const roundStep = roundChoice === 'auto' ? autoStep : Number(roundChoice);

  const input: DoseInput | null =
    validWeight && validDose && formReady
      ? {
          weight: weight!,
          weightUnit,
          dosePerKg: dosePerKg!,
          form,
          concentration: concentration ?? 0,
          tabletStrength: tabletStrength ?? 0,
          splittable,
          roundStep,
        }
      : null;

  const result = input ? computeDose(input) : null;
  const roundOptions = roundStepsFor(form, splittable);

  // الحالة اللي بتتعرض: جرعة من المصدر، ولا تحويل يدوي.
  const sourcedMode = Boolean(entry && sourced);
  const showManual = calculated && !sourcedMode;

  const pickProduct = (p: DrugProduct) => {
    setProductId(p.id);
    setProductQuery(p.t);
    setListOpen(false);
    setCalculated(false);
  };

  const clearProduct = () => {
    setProductId('');
    setProductQuery('');
    setListOpen(false);
    setCalculated(false);
  };

  const reset = () => {
    clearProduct();
    setSpecies('');
    setWeightRaw('');
    setWeightUnit('kg');
    setDoseRaw('');
    setForm('liquid');
    setConcentrationRaw('');
    setTabletRaw('');
    setSplittable(true);
    setRoundChoice('auto');
    setCalculated(false);
    setCopied(false);
  };

  const calculate = () => {
    setCalculated(true);
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const copySourced = () => {
    if (!sourced || !entry || !product) return;
    const lines = [
      'حساب جرعة — VetMed',
      `الدواء: ${product.t}`,
      `الحيوان: ${speciesLabel || 'غير محدد'}`,
      `الوزن: ${formatNumber(weight!)} ${WEIGHT_UNITS.find((u) => u.value === weightUnit)?.label ?? 'كجم'}`,
      `الجرعة: ${formatNumber(entry.rate)} ${rateUnitLabel(entry.rateUnit)}`,
      entry.route ? `الطريق: ${entry.route}` : '',
      '',
      `الكمية المطلوبة: ${formatNumber(sourced.amount)} ${sourced.unit}`,
      `المصدر: ${sourceLine(doseSource)}`,
    ].filter(Boolean);
    void copyText(lines.join('\n'));
  };

  const fieldError = (raw: string, ok: boolean) =>
    raw.trim() !== '' && !ok ? 'الرقم ده مش مفهوم، اكتب رقم أكبر من صفر' : '';

  return (
    <div className="space-y-5">
      {/* الدواء */}
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-[var(--ink)] flex items-center gap-1.5">
            <Pill className="w-4 h-4 text-[#49c48c]" />
            الدواء
          </h2>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-xs text-[var(--muted-ink)] hover:text-[var(--ink)]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            امسح الكل
          </button>
        </div>

        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-ink)]" />
          <Input
            value={productQuery}
            onChange={(e) => {
              setProductQuery(e.target.value);
              setListOpen(true);
              if (productId) setProductId('');
            }}
            onFocus={() => setListOpen(true)}
            placeholder="اسم المنتج أو المادة الفعالة"
            className="pr-9 pl-9 border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
            aria-label="اختار الدواء"
          />
          {(productQuery || productId) && (
            <button
              type="button"
              onClick={clearProduct}
              aria-label="امسح الدواء"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--muted-ink)] hover:text-[var(--ink)]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {listOpen && matches.length > 0 && (
          <ul className="mt-2 divide-y divide-[var(--line)] rounded-lg border border-[var(--line)] overflow-hidden">
            {matches.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => pickProduct(p)}
                  className="w-full text-start px-3 py-2.5 hover:bg-[var(--tint)] transition-colors"
                >
                  <span className="block text-sm font-semibold text-[var(--ink)]">{p.t}</span>
                  <span className="block text-[11px] text-[var(--muted-ink)] mt-0.5">
                    {[p.g.map((g) => `${g.n} ${g.s}`.trim()).join(' + '), index ? formLabel(index.forms, p.f) : '', index?.makers[p.mi ?? p.m] ?? '']
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {product && (
          <p className="mt-2 text-[11px] text-[var(--muted-ink)]">
            اتختار: <span className="font-semibold text-[var(--ink)]">{product.t}</span>
          </p>
        )}
      </div>

      {/* النوع والوزن */}
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 space-y-4">
        <div>
          <Label className="text-xs text-[var(--muted-ink)] mb-1.5 flex items-center gap-1.5">
            <Stethoscope className="w-3.5 h-3.5" />
            النوع
          </Label>
          <Select
            value={species}
            onValueChange={(v) => {
              setSpecies(v);
              setCalculated(false);
            }}
          >
            <SelectTrigger className="w-full border-[var(--line)]">
              <SelectValue placeholder="اختار النوع" />
            </SelectTrigger>
            <SelectContent className="max-h-[50vh]">
              {animalTypes
                .filter((a) => a.value !== 'all')
                .map((a) => (
                  <SelectItem key={a.value} value={a.value}>
                    {a.label}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-xs text-[var(--muted-ink)] mb-1.5 flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5" />
            الوزن
          </Label>
          <div className="flex gap-2">
            <Input
              inputMode="decimal"
              placeholder="مثال: 12"
              value={weightRaw}
              onChange={(e) => {
                setWeightRaw(e.target.value);
                setCalculated(false);
              }}
              className="flex-1 border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
              aria-label="الوزن"
            />
            <Select
              value={weightUnit}
              onValueChange={(v) => {
                setWeightUnit(v as WeightUnit);
                setCalculated(false);
              }}
            >
              <SelectTrigger className="w-[92px] border-[var(--line)]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {WEIGHT_UNITS.map((u) => (
                  <SelectItem key={u.value} value={u.value}>
                    {u.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {fieldError(weightRaw, validWeight) && (
            <p className="mt-1 text-[11px] text-red-600 dark:text-red-400">
              {fieldError(weightRaw, validWeight)}
            </p>
          )}
        </div>

        <Button
          type="button"
          onClick={calculate}
          disabled={!canCalculate}
          className="w-full bg-[#06474a] text-white hover:bg-[#0a5b5f] disabled:opacity-50"
        >
          <Calculator className="w-4 h-4" />
          احسب الجرعة
        </Button>
      </div>

      {/* النتيجة */}
      <div ref={resultRef} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
        <h2 className="text-sm font-bold text-[var(--ink)] mb-3">النتيجة</h2>

        {!calculated ? (
          <div className="rounded-lg border border-dashed border-[var(--line)] bg-[var(--surface-2)] p-6 text-center">
            <p className="text-sm text-[var(--muted-ink)] leading-relaxed">
              اختار الدواء والنوع، اكتب الوزن، واضغط «احسب الجرعة».
            </p>
          </div>
        ) : sourced && entry && product ? (
          <div className="space-y-3">
            <div className="rounded-lg bg-[var(--brand)] p-5 text-white">
              <div className="text-[11px] text-white/70 mb-1">الكمية المطلوبة</div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold tabular-nums">{formatNumber(sourced.amount)}</span>
                <span className="text-sm text-white/80">{sourced.unit}</span>
              </div>
              {sourced.roundNote && (
                <p className="mt-2 text-[11px] text-white/70 leading-relaxed">{sourced.roundNote}</p>
              )}
            </div>

            <dl className="space-y-1.5 text-sm">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[var(--muted-ink)] text-xs">الجرعة</dt>
                <dd className="font-semibold text-[var(--ink)] text-end">
                  <span dir="ltr">{formatNumber(entry.rate)}</span> {rateUnitLabel(entry.rateUnit)}
                </dd>
              </div>
              {sourced.activeTotal !== null && (
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-[var(--muted-ink)] text-xs">الكمية الفعالة</dt>
                  <dd className="font-semibold text-[var(--ink)] text-end">
                    <span dir="ltr">{formatNumber(sourced.activeTotal)}</span> {sourced.activeUnit}
                  </dd>
                </div>
              )}
              {entry.route && (
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-[var(--muted-ink)] text-xs">الطريق</dt>
                  <dd className="font-semibold text-[var(--ink)] text-end">{entry.route}</dd>
                </div>
              )}
            </dl>

            {entry.warning && (
              <p className="flex items-start gap-2 rounded-lg bg-[var(--surface-2)] p-3 text-xs text-[var(--ink)] leading-relaxed">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  <span className="font-semibold">تحذير النشرة: </span>
                  {entry.warning}
                </span>
              </p>
            )}

            {entry.note && (
              <p className="text-xs text-[var(--ink)] leading-relaxed">
                <span className="font-semibold">ملاحظة النشرة: </span>
                {entry.note}
              </p>
            )}

            <p className="text-[11px] text-[var(--muted-ink)] leading-relaxed">
              المصدر: {sourceLine(doseSource)}
            </p>

            <Button
              type="button"
              variant="outline"
              onClick={copySourced}
              className="border-[var(--line)] text-[var(--ink)]"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'اتنسخ' : 'انسخ النتيجة'}
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {product && !sourced && (
              <div className="space-y-2">
                <p className="text-sm text-[var(--ink)] leading-relaxed">
                  {entry
                    ? 'الجرعة مسجلة للمنتج ده، بس المصدر مش مذكور فيه تركيز المستحضر اللي يحوّلها لكمية.'
                    : 'مفيش جرعة مسجلة من مصدر منشور للمنتج ده للنوع ده.'}
                </p>
                {otherSpecies.length > 0 && (
                  <p className="text-[11px] text-[var(--muted-ink)] leading-relaxed">
                    الجرعة المسجلة للمنتج ده موجودة لـ: {otherSpecies.join('، ')}.
                  </p>
                )}
              </div>
            )}
            {result ? (
              <div className="space-y-3">
                <div className="rounded-lg bg-[var(--brand)] p-5 text-white">
                  <div className="text-[11px] text-white/70 mb-1">الكمية المطلوبة</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold tabular-nums">{formatNumber(result.rounded)}</span>
                    <span className="text-sm text-white/80">{result.unit}</span>
                  </div>
                  {result.roundNote && (
                    <p className="mt-2 text-[11px] text-white/70 leading-relaxed">{result.roundNote}</p>
                  )}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => input && result && void copyText(doseSummaryText(input, result, speciesLabel))}
                  className="border-[var(--line)] text-[var(--ink)]"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'اتنسخ' : 'انسخ النتيجة'}
                </Button>
              </div>
            ) : (
              !product && (
                <p className="text-sm text-[var(--muted-ink)] leading-relaxed">
                  اكتب الجرعة والتركيز تحت، والنتيجة تظهر هنا.
                </p>
              )
            )}
          </div>
        )}
      </div>

      {/* التحويل اليدوي: بيظهر لما مفيش جرعة مسجلة للمنتج والنوع. */}
      {showManual && (
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
          <h2 className="text-sm font-bold text-[var(--ink)] mb-1">تحويل الأرقام اللي بتدخلها</h2>
          <p className="text-[11px] text-[var(--muted-ink)] leading-relaxed mb-4">
            الحاسبة بتحوّل الوزن والجرعة والتركيز لكمية، ومش بتضيف أي جرعة من عندها.
          </p>

          <div className="space-y-4">
            <div>
              <Label className="text-xs text-[var(--muted-ink)] mb-1.5 flex items-center gap-1.5">
                <Syringe className="w-3.5 h-3.5" />
                الجرعة (مجم لكل كجم)
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  inputMode="decimal"
                  placeholder="مثال: 5"
                  value={doseRaw}
                  onChange={(e) => setDoseRaw(e.target.value)}
                  className="flex-1 border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
                  aria-label="الجرعة بالمجم لكل كجم"
                />
                <span className="text-xs text-[var(--muted-ink)] whitespace-nowrap">مجم/كجم</span>
              </div>
              {fieldError(doseRaw, validDose) && (
                <p className="mt-1 text-[11px] text-red-600 dark:text-red-400">
                  {fieldError(doseRaw, validDose)}
                </p>
              )}
            </div>

            <div>
              <Label className="text-xs text-[var(--muted-ink)] mb-1.5 flex items-center gap-1.5">
                <Pill className="w-3.5 h-3.5" />
                الشكل
              </Label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setForm('liquid');
                    setRoundChoice('auto');
                  }}
                  aria-pressed={form === 'liquid'}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                    form === 'liquid'
                      ? 'border-[#49c48c] bg-[var(--tint)] text-[var(--accent-ink)]'
                      : 'border-[var(--line)] text-[var(--muted-ink)]'
                  }`}
                >
                  محلول
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setForm('tablet');
                    setRoundChoice('auto');
                  }}
                  aria-pressed={form === 'tablet'}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                    form === 'tablet'
                      ? 'border-[#49c48c] bg-[var(--tint)] text-[var(--accent-ink)]'
                      : 'border-[var(--line)] text-[var(--muted-ink)]'
                  }`}
                >
                  أقراص
                </button>
              </div>
            </div>

            {form === 'liquid' ? (
              <div>
                <Label className="text-xs text-[var(--muted-ink)] mb-1.5">تركيز المحلول (مجم لكل مل)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    inputMode="decimal"
                    placeholder="مثال: 50"
                    value={concentrationRaw}
                    onChange={(e) => setConcentrationRaw(e.target.value)}
                    className="flex-1 border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
                    aria-label="تركيز المحلول"
                  />
                  <span className="text-xs text-[var(--muted-ink)] whitespace-nowrap">مجم/مل</span>
                </div>
                {fieldError(concentrationRaw, validConcentration) && (
                  <p className="mt-1 text-[11px] text-red-600 dark:text-red-400">
                    {fieldError(concentrationRaw, validConcentration)}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <div>
                  <Label className="text-xs text-[var(--muted-ink)] mb-1.5">قوة القرص (مجم لكل قرص)</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      inputMode="decimal"
                      placeholder="مثال: 250"
                      value={tabletRaw}
                      onChange={(e) => setTabletRaw(e.target.value)}
                      className="flex-1 border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
                      aria-label="قوة القرص"
                    />
                    <span className="text-xs text-[var(--muted-ink)] whitespace-nowrap">مجم/قرص</span>
                  </div>
                  {fieldError(tabletRaw, validTablet) && (
                    <p className="mt-1 text-[11px] text-red-600 dark:text-red-400">
                      {fieldError(tabletRaw, validTablet)}
                    </p>
                  )}
                </div>
                <label className="flex items-center gap-2 text-xs text-[var(--muted-ink)]">
                  <input
                    type="checkbox"
                    checked={splittable}
                    onChange={(e) => {
                      setSplittable(e.target.checked);
                      setRoundChoice('auto');
                    }}
                    className="h-4 w-4 accent-[#49c48c]"
                  />
                  القرص بيتقسم لنص، فالتقريب ينفع لأقرب نص قرص
                </label>
              </div>
            )}

            <div>
              <Label className="text-xs text-[var(--muted-ink)] mb-1.5">تقريب النتيجة</Label>
              <Select value={roundChoice} onValueChange={setRoundChoice}>
                <SelectTrigger className="w-full border-[var(--line)]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">
                    تلقائي
                    {autoStep > 0 ? ` (لأقرب ${formatStep(autoStep)})` : ''}
                  </SelectItem>
                  {roundOptions.map((s) => (
                    <SelectItem key={s} value={String(s)}>
                      لأقرب {formatStep(s)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
