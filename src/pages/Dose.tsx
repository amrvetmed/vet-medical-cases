import { useMemo, useState } from 'react';
import {
  Calculator,
  Check,
  Copy,
  Info,
  Pill,
  RotateCcw,
  Scale,
  Stethoscope,
  Syringe,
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
import { animalTypes } from '@/data/cases';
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

// حاسبة الجرعة: الصفحة دي بتاخد الوزن والحيوان، وبعدين الجرعة (مجم/كجم)
// والتركيز (مجم/مل) أو قوة القرص (مجم/قرص)، وبتطلع الكمية المطلوبة بالحساب
// ظاهر خطوة بخطوة. مفيش هنا أي دواء ولا أي جرعة جاهزة: كل رقم طبي بيدخله
// اللي بيستخدم الصفحة، والصفحة بتحسب بس.
export function Dose() {
  const [species, setSpecies] = useState('');
  const [weightRaw, setWeightRaw] = useState('');
  const [weightUnit, setWeightUnit] = useState<WeightUnit>('kg');
  const [doseRaw, setDoseRaw] = useState('');
  const [form, setForm] = useState<DoseForm>('liquid');
  const [concentrationRaw, setConcentrationRaw] = useState('');
  const [tabletRaw, setTabletRaw] = useState('');
  const [splittable, setSplittable] = useState(true);
  const [roundChoice, setRoundChoice] = useState('auto');
  const [copied, setCopied] = useState(false);

  const speciesLabel = animalTypes.find((a) => a.value === species)?.label ?? '';

  const weight = parseNumber(weightRaw);
  const dosePerKg = parseNumber(doseRaw);
  const concentration = parseNumber(concentrationRaw);
  const tabletStrength = parseNumber(tabletRaw);

  const validWeight = weight !== null && weight > 0;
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

  const reset = () => {
    setSpecies('');
    setWeightRaw('');
    setWeightUnit('kg');
    setDoseRaw('');
    setForm('liquid');
    setConcentrationRaw('');
    setTabletRaw('');
    setSplittable(true);
    setRoundChoice('auto');
    setCopied(false);
  };

  const copySummary = async () => {
    if (!input || !result) return;
    const text = doseSummaryText(input, result, speciesLabel);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const fieldError = (raw: string, ok: boolean) =>
    raw.trim() !== '' && !ok ? 'الرقم ده مش مفهوم، اكتب رقم أكبر من صفر' : '';

  return (
    <div className="min-h-screen pt-20 pb-24">
      <section className="bg-[var(--brand)] text-white py-8">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-2">
            <Calculator className="w-6 h-6" />
            حاسبة الجرعة
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            اكتب الوزن والجرعة والتركيز، والصفحة تحسب الكمية المطلوبة وتوري الحساب كله خطوة
            بخطوة، مش النتيجة بس.
          </p>
        </div>
      </section>

      <section className="py-6">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6 space-y-5">
          {/* المدخلات */}
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-[var(--ink)]">الأرقام اللي بتدخلها</h2>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 text-xs text-[var(--muted-ink)] hover:text-[var(--ink)]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                امسح الكل
              </button>
            </div>

            <div className="space-y-4">
              {/* الحيوان */}
              <div>
                <Label className="text-xs text-[var(--muted-ink)] mb-1.5 flex items-center gap-1.5">
                  <Stethoscope className="w-3.5 h-3.5" />
                  الحيوان
                </Label>
                <Select value={species} onValueChange={setSpecies}>
                  <SelectTrigger className="w-full border-[var(--line)]">
                    <SelectValue placeholder="اختار الحيوان" />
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
                <p className="mt-1 text-[11px] text-[var(--muted-ink)]">
                  الحيوان مش داخل في الحساب نفسه، بيتسجل في الملخص اللي بتنسخه.
                </p>
              </div>

              {/* الوزن */}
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
                    onChange={(e) => setWeightRaw(e.target.value)}
                    className="flex-1 border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
                    aria-label="الوزن"
                  />
                  <Select value={weightUnit} onValueChange={(v) => setWeightUnit(v as WeightUnit)}>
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

              {/* الجرعة */}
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

              {/* الشكل */}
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

              {/* التركيز أو قوة القرص */}
              {form === 'liquid' ? (
                <div>
                  <Label className="text-xs text-[var(--muted-ink)] mb-1.5">
                    تركيز المحلول (مجم لكل مل)
                  </Label>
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
                    <Label className="text-xs text-[var(--muted-ink)] mb-1.5">
                      قوة القرص (مجم لكل قرص)
                    </Label>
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

              {/* التقريب */}
              <div>
                <Label className="text-xs text-[var(--muted-ink)] mb-1.5">
                  تقريب النتيجة
                </Label>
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

          {/* الحساب */}
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
            <h2 className="text-sm font-bold text-[var(--ink)] mb-1">الحساب خطوة بخطوة</h2>
            <p className="text-[11px] text-[var(--muted-ink)] mb-4 leading-relaxed">
              أربع خطوات: الوزن بالكيلوجرام، الجرعة الكلية بالمجم، الحجم أو عدد الأقراص، والتقريب.
            </p>

            {result ? (
              <div className="space-y-3">
                {result.steps.map((step) => (
                  <div
                    key={step.n}
                    className="rounded-lg border border-[var(--line)] bg-[var(--surface-2)] p-3"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--tint)] text-[11px] font-bold text-[var(--accent-ink)] tabular-nums">
                        {step.n}
                      </span>
                      <span className="text-xs font-semibold text-[var(--ink)]">{step.label}</span>
                    </div>
                    <p
                      dir="ltr"
                      className="flex flex-wrap items-baseline gap-x-1 gap-y-1 text-left text-sm text-[var(--ink)] leading-relaxed"
                    >
                      {step.tokens.map((token, i) => (
                        <span
                          key={`${step.n}-${i}`}
                          className={
                            /^[×÷=+−-]$/.test(token)
                              ? 'text-[var(--muted-ink)]'
                              : /^\d/.test(token)
                                ? 'font-semibold tabular-nums'
                                : 'tabular-nums'
                          }
                        >
                          {token}
                        </span>
                      ))}
                    </p>
                    {step.note && (
                      <p className="mt-1.5 text-[11px] text-[var(--muted-ink)]">{step.note}</p>
                    )}
                  </div>
                ))}

                <div className="rounded-lg bg-[var(--brand)] p-4 text-white">
                  <div className="text-[11px] text-white/70 mb-1">النتيجة</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold tabular-nums">
                      {formatNumber(result.rounded)}
                    </span>
                    <span className="text-sm text-white/80">{result.unit}</span>
                  </div>
                  <p className="mt-2 text-[11px] text-white/70 leading-relaxed">
                    الرقم ده ناتج الخطوات الأربعة اللي فوق: {formatNumber(result.totalMg)} مجم على
                    وزن {formatNumber(result.weightKg)} كجم.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={copySummary}
                    className="border-[var(--line)] text-[var(--ink)]"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'اتنسخ' : 'انسخ الحساب'}
                  </Button>
                  {!species && (
                    <span className="text-[11px] text-[var(--muted-ink)]">
                      اختار الحيوان عشان يتكتب في الملخص
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-[var(--line)] bg-[var(--surface-2)] p-6 text-center">
                <p className="text-sm text-[var(--muted-ink)] leading-relaxed">
                  {form === 'liquid'
                    ? 'اكتب الوزن والجرعة وتركيز المحلول، والحساب هيظهر هنا خطوة بخطوة.'
                    : 'اكتب الوزن والجرعة وقوة القرص، والحساب هيظهر هنا خطوة بخطوة.'}
                </p>
              </div>
            )}
          </div>

          {/* التنبيه */}
          <div className="flex items-start gap-2 rounded-lg bg-[var(--tint)] p-3">
            <Info className="w-4 h-4 text-[var(--accent-ink)] mt-0.5 shrink-0" />
            <p className="text-[11px] leading-relaxed text-[var(--accent-ink)]">
              الصفحة دي بتحسب على الأرقام اللي بتكتبها: مفيش فيها أدوية ولا جرعات مقترحة. الجرعة
              نفسها لازم تيجي من مصدر منشور ومراجَع، والقرار العلاجي للطبيب المسؤول.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
