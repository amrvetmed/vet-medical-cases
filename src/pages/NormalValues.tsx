import { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowLeftRight, Droplets, FlaskConical, RotateCcw } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';

const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

type Range = { name: string; unit: string; range: string };
type Source = { id: string; title: string; publisher: string; url: string; url2?: string };
type SpeciesBlock = { key: string; ar: string; en: string; sourceId: string; ranges: Range[] };
type VitalsCell = { v: string; s: string } | null;
type VitalsRow = {
  ar: string;
  en: string;
  temp: VitalsCell;
  hr: VitalsCell;
  rr: VitalsCell;
  rumen: VitalsCell;
  mm: VitalsCell;
  crt: VitalsCell;
};
type RefDoc = {
  note: string;
  noteEn: string;
  sources: Source[];
  species: SpeciesBlock[];
  vitalSources: Source[];
  vitals: { note: string; legend?: string; rows: VitalsRow[] };
};

const PARAM_AR: Record<string, string> = {
  PCV: 'حجم الخلايا المكدسة',
  Hgb: 'الهيموجلوبين',
  RBCs: 'كرات الدم الحمراء',
  WBCs: 'كرات الدم البيضاء',
  Platelets: 'الصفائح الدموية',
  'Neutrophils (segmented)': 'النيوتروفيل المجزأ',
  Lymphocytes: 'اللمفاويات',
  Monocytes: 'الوحيدات',
  Eosinophils: 'الحمضات',
  MCV: 'متوسط حجم الكرية',
  MCH: 'متوسط هيموجلوبين الكرية',
  MCHC: 'متوسط تركيز الهيموجلوبين',
  Glucose: 'الجلكوز',
  'Urea nitrogen': 'نيتروجين اليوريا',
  Creatinine: 'الكرياتينين',
  'Total protein': 'البروتين الكلي',
  Albumin: 'الألبيومين',
  Globulin: 'الجلوبيولين',
  Calcium: 'الكالسيوم',
  Phosphorus: 'الفوسفور',
  Potassium: 'البوتاسيوم',
  Sodium: 'الصوديوم',
  Chloride: 'الكلوريد',
  Magnesium: 'الماغنيسيوم',
  AST: 'إنزيم AST',
  GGT: 'إنزيم GGT',
  'Alk phos': 'الفوسفاتيز القلوي',
  Bilirubin: 'البيليروبين',
  Cholesterol: 'الكوليسترول',
  ALT: 'إنزيم ALT',
  'Creatine kinase': 'كرياتين كيناز',
};

// تحويلات الوحدات اللي بتظهر فعلاً في التحاليل دي. كل واحدة معامل واحد
// ثابت: القيمة × المعامل = القيمة في الوحدة التانية، والعكس قسمة.
type Conversion = {
  key: string;
  label: string;
  from: { unit: string; label: string };
  to: { unit: string; label: string };
  factor: number;
  decimals: number;
};

const CONVERSIONS: Conversion[] = [
  { key: 'glucose', label: 'الجلكوز', from: { unit: 'mg/dL', label: 'mg/dL' }, to: { unit: 'mmol/L', label: 'mmol/L' }, factor: 0.0555, decimals: 2 },
  { key: 'urea', label: 'اليوريا (نيتروجين اليوريا)', from: { unit: 'mg/dL', label: 'mg/dL' }, to: { unit: 'mmol/L', label: 'mmol/L' }, factor: 0.357, decimals: 2 },
  { key: 'creatinine', label: 'الكرياتينين', from: { unit: 'mg/dL', label: 'mg/dL' }, to: { unit: 'µmol/L', label: 'µmol/L' }, factor: 88.4, decimals: 0 },
  { key: 'calcium', label: 'الكالسيوم', from: { unit: 'mg/dL', label: 'mg/dL' }, to: { unit: 'mmol/L', label: 'mmol/L' }, factor: 0.2495, decimals: 2 },
  { key: 'phosphorus', label: 'الفوسفور', from: { unit: 'mg/dL', label: 'mg/dL' }, to: { unit: 'mmol/L', label: 'mmol/L' }, factor: 0.3229, decimals: 2 },
  { key: 'bilirubin', label: 'البيليروبين', from: { unit: 'mg/dL', label: 'mg/dL' }, to: { unit: 'µmol/L', label: 'µmol/L' }, factor: 17.1, decimals: 1 },
  { key: 'protein', label: 'البروتين الكلي والألبيومين', from: { unit: 'g/dL', label: 'g/dL' }, to: { unit: 'g/L', label: 'g/L' }, factor: 10, decimals: 1 },
  { key: 'cholesterol', label: 'الكوليسترول', from: { unit: 'mg/dL', label: 'mg/dL' }, to: { unit: 'mmol/L', label: 'mmol/L' }, factor: 0.0259, decimals: 2 },
  { key: 'temperature', label: 'درجة الحرارة', from: { unit: '°C', label: '°C' }, to: { unit: '°F', label: '°F' }, factor: Number.NaN, decimals: 1 },
  { key: 'weight', label: 'الوزن', from: { unit: 'kg', label: 'kg' }, to: { unit: 'lb', label: 'lb' }, factor: 2.20462, decimals: 1 },
];

function convert(value: number, c: Conversion, reverse: boolean): number {
  if (c.key === 'temperature') {
    return reverse ? ((value - 32) * 5) / 9 : (value * 9) / 5 + 32;
  }
  return reverse ? value / c.factor : value * c.factor;
}

function fmt(n: number, decimals: number): string {
  if (!Number.isFinite(n)) return '—';
  return n.toFixed(decimals).replace(/\.0+$/, '');
}

// حساب السوائل: الوزن × المعدل = الحجم. المعدل بيتكتب بالمليلتر لكل كجم
// في الساعة أو في اليوم، وقطرة المحلول (drop factor) بتحول الحجم لمعدل
// التنقيط. مفيش أي معدل مقترح هنا: الأرقام كلها من اللي بيكتبه المستخدم.
type RateUnit = 'ml/kg/hr' | 'ml/kg/day';

const DROP_FACTORS = [
  { value: '10', label: '10 نقطة/مل (محلول وريدي كبير)' },
  { value: '15', label: '15 نقطة/مل' },
  { value: '20', label: '20 نقطة/مل (المعتاد)' },
  { value: '60', label: '60 نقطة/مل (ميكرو درب)' },
];

export function NormalValues() {
  const [doc, setDoc] = useState<RefDoc | null>(null);
  const [error, setError] = useState('');
  const [species, setSpecies] = useState('');

  useEffect(() => {
    let alive = true;
    fetch(`${BASE}data/reference-ranges.json`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: RefDoc) => {
        if (!alive) return;
        setDoc(d);
        setSpecies(d.species[0]?.key ?? '');
      })
      .catch(() => alive && setError('مش قادر أحمّل القيم الطبيعية دلوقتي. جرّب تحدّث الصفحة.'));
    return () => {
      alive = false;
    };
  }, []);

  // ---------- محوّل الوحدات ----------
  const [convKey, setConvKey] = useState(CONVERSIONS[0].key);
  const [convValue, setConvValue] = useState('');
  const [convReverse, setConvReverse] = useState(false);
  const conv = CONVERSIONS.find((c) => c.key === convKey) ?? CONVERSIONS[0];
  const convResult = useMemo(() => {
    const n = Number(convValue.replace(',', '.'));
    if (!convValue.trim() || !Number.isFinite(n)) return '';
    return fmt(convert(n, conv, convReverse), conv.decimals);
  }, [convValue, conv, convReverse]);

  // ---------- حاسبة السوائل ----------
  const [weight, setWeight] = useState('');
  const [rate, setRate] = useState('');
  const [rateUnit, setRateUnit] = useState<RateUnit>('ml/kg/hr');
  const [dropFactor, setDropFactor] = useState('20');
  const [hours, setHours] = useState('');

  const fluid = useMemo(() => {
    const w = Number(weight.replace(',', '.'));
    const r = Number(rate.replace(',', '.'));
    if (!Number.isFinite(w) || !Number.isFinite(r) || w <= 0 || r <= 0) return null;
    const mlPerDay = rateUnit === 'ml/kg/hr' ? w * r * 24 : w * r;
    const mlPerHour = mlPerDay / 24;
    const dropsPerMin = (mlPerHour * Number(dropFactor)) / 60;
    const h = Number(hours.replace(',', '.'));
    const total = Number.isFinite(h) && h > 0 ? mlPerHour * h : null;
    return { mlPerDay, mlPerHour, dropsPerMin, total, h };
  }, [weight, rate, rateUnit, dropFactor, hours]);

  // حروف المصادر: كل مصدر بياخد حرف، وبيتكتب جنب الرقم اللي جاي منه.
  const vitalLetters = useMemo(() => {
    const map = new Map<string, string>();
    const rows = doc?.vitals.rows ?? [];
    const order: string[] = [];
    for (const r of rows) {
      for (const c of [r.temp, r.hr, r.rr, r.rumen, r.mm, r.crt]) {
        if (c && !order.includes(c.s)) order.push(c.s);
      }
    }
    order.forEach((id, i) => map.set(id, String.fromCharCode(97 + i)));
    return map;
  }, [doc]);

  const block = doc?.species.find((s) => s.key === species);
  const source = doc?.sources.find((s) => s.id === block?.sourceId);

  return (
    <div className="min-h-screen pt-20 pb-24">
      <section className="bg-[var(--brand)] text-white py-8">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-2">
            <FlaskConical className="w-6 h-6" />
            القيم الطبيعية
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            المدى الطبيعي لتحاليل الدم لكل نوع، ومحوّل للوحدات، وحساب معدل السوائل.
          </p>
        </div>
      </section>

      <section className="py-6 space-y-4">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6 space-y-4">
          {/* العلامات الحيوية */}
          {doc && (
            <Card className="border border-[var(--line)]">
              <CardContent className="p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#2f7d5b] dark:text-[#49c48c]" />
                  <h2 className="text-sm font-bold text-[var(--ink)]">العلامات الحيوية</h2>
                </div>
                <p className="text-[11px] leading-relaxed text-[var(--muted-ink)]">{doc.vitals.note}</p>

                <div className="overflow-hidden rounded-lg border border-[var(--line)]">
                  <table className="w-full table-fixed text-[11px]">
                    <thead>
                      <tr className="bg-[var(--surface-2,#f4f6f5)] text-[10px] text-[var(--muted-ink)]">
                        <th className="w-[20%] px-1 py-2 text-start font-medium">النوع</th>
                        <th className="w-[19%] px-1 py-2 text-start font-medium">حرارة °م</th>
                        <th className="w-[15%] px-1 py-2 text-start font-medium">نبض/د</th>
                        <th className="w-[15%] px-1 py-2 text-start font-medium">تنفس/د</th>
                        <th className="w-[13%] px-1 py-2 text-start font-medium">كرش/د</th>
                        <th className="w-[18%] px-1 py-2 text-start font-medium">أغشية · CRT</th>
                      </tr>
                    </thead>
                    <tbody>
                      {doc.vitals.rows.map((r) => (
                        <tr key={r.en} className="border-t border-[var(--line)]">
                          <td className="px-1 py-1.5 text-[11px] font-medium leading-tight text-[var(--ink)]">{r.ar}</td>
                          {[r.temp, r.hr, r.rr, r.rumen].map((c, i) => (
                            <td key={i} className="px-1 py-1.5 text-[var(--ink)]">
                              {c ? (
                                <span dir="ltr" className="inline-block tabular-nums leading-tight">
                                  {c.v}
                                  <sup className="ms-0.5 text-[8px] text-[var(--muted-ink)]">
                                    {vitalLetters.get(c.s)}
                                  </sup>
                                </span>
                              ) : (
                                ''
                              )}
                            </td>
                          ))}
                          <td className="px-1 py-1.5 text-[10px] leading-tight text-[var(--ink)]">
                            {r.mm && (
                              <span className="block">
                                {r.mm.v}
                                <sup className="ms-0.5 text-[8px] text-[var(--muted-ink)]">
                                  {vitalLetters.get(r.mm.s)}
                                </sup>
                              </span>
                            )}
                            {r.crt && (
                              <span dir="ltr" className="block tabular-nums">
                                {r.crt.v}
                                <sup className="ms-0.5 text-[8px] text-[var(--muted-ink)]">
                                  {vitalLetters.get(r.crt.s)}
                                </sup>
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {doc.vitals.legend && (
                  <p className="text-[10px] leading-relaxed text-[var(--muted-ink)]">{doc.vitals.legend}</p>
                )}

                <ul className="space-y-1">
                  {doc.vitalSources.map((src) => (
                    <li key={src.id} className="text-[11px] leading-relaxed text-[var(--muted-ink)]">
                      <span className="font-semibold">{vitalLetters.get(src.id)})</span>{' '}
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[var(--ink)]"
                      >
                        {src.title}
                      </a>{' '}
                      · {src.publisher}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* المدى الطبيعي */}
          <Card className="border border-[var(--line)]">
            <CardContent className="p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-[#2f7d5b] dark:text-[#49c48c]" />
                <h2 className="text-sm font-bold text-[var(--ink)]">المدى الطبيعي</h2>
              </div>

              <p className="text-[11px] leading-relaxed text-[var(--muted-ink)]">
                المدى الطبيعي بيختلف من معمل لمعمل حسب الجهاز وطريقة التحليل، فقارن النتيجة بمدى
                المعمل اللي عمل التحليل نفسه.
              </p>

              {error && <p className="text-sm text-red-600">{error}</p>}
              {!doc && !error && <p className="text-sm text-[var(--muted-ink)]">بيحمّل…</p>}

              {doc && (
                <>
                  <div className="flex flex-wrap gap-2">
                    {doc.species.map((s) => (
                      <button
                        key={s.key}
                        type="button"
                        onClick={() => setSpecies(s.key)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          species === s.key
                            ? 'border-[#49c48c] bg-[#49c48c]/10 text-[var(--ink)]'
                            : 'border-[var(--line)] text-[var(--muted-ink)] hover:border-[#49c48c]'
                        }`}
                      >
                        {s.ar}
                      </button>
                    ))}
                  </div>

                  {block && (
                    <div className="space-y-2">
                      <div className="overflow-hidden rounded-lg border border-[var(--line)]">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="bg-[var(--surface-2,#f4f6f5)] text-[11px] text-[var(--muted-ink)]">
                              <th className="px-3 py-2 text-start font-medium">التحليل</th>
                              <th className="px-3 py-2 text-start font-medium">الوحدة</th>
                              <th className="px-3 py-2 text-start font-medium">المدى</th>
                            </tr>
                          </thead>
                          <tbody>
                            {block.ranges.map((r) => (
                              <tr key={r.name} className="border-t border-[var(--line)]">
                                <td className="px-3 py-2 text-[var(--ink)]">
                                  {PARAM_AR[r.name] ?? r.name}
                                </td>
                                <td className="px-3 py-2 text-[var(--muted-ink)]" dir="ltr">
                                  {r.unit}
                                </td>
                                <td className="px-3 py-2 tabular-nums text-[var(--ink)]" dir="ltr">
                                  {r.range}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {source && (
                        <p className="text-[11px] leading-relaxed text-[var(--muted-ink)]">
                          المصدر:{' '}
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-[var(--ink)]"
                          >
                            {source.title}
                          </a>{' '}
                          · {source.publisher}
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>

          {/* محوّل الوحدات */}
          <Card className="border border-[var(--line)]">
            <CardContent className="p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-2">
                <ArrowLeftRight className="w-4 h-4 text-[#2f7d5b] dark:text-[#49c48c]" />
                <h2 className="text-sm font-bold text-[var(--ink)]">تحويل الوحدات</h2>
              </div>

              <div className="space-y-3">
                <div>
                  <Label className="text-xs text-[var(--muted-ink)]">التحليل</Label>
                  <Select value={convKey} onValueChange={setConvKey}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CONVERSIONS.map((c) => (
                        <SelectItem key={c.key} value={c.key}>
                          {c.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-2 items-end">
                  <div>
                    <Label className="text-xs text-[var(--muted-ink)]">
                      {convReverse ? conv.to.unit : conv.from.unit}
                    </Label>
                    <Input
                      className="mt-1 tabular-nums"
                      dir="ltr"
                      inputMode="decimal"
                      value={convValue}
                      onChange={(e) => setConvValue(e.target.value)}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-[var(--muted-ink)]">
                      {convReverse ? conv.from.unit : conv.to.unit}
                    </Label>
                    <div className="mt-1 rounded-md border border-[var(--line)] px-3 py-2 text-sm tabular-nums text-[var(--ink)]" dir="ltr">
                      {convResult || '—'}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setConvReverse((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--muted-ink)] hover:text-[var(--ink)]"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  اعكس الاتجاه
                </button>
              </div>
            </CardContent>
          </Card>

          {/* حساب السوائل */}
          <Card className="border border-[var(--line)]">
            <CardContent className="p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-[#2f7d5b] dark:text-[#49c48c]" />
                <h2 className="text-sm font-bold text-[var(--ink)]">حساب السوائل</h2>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs text-[var(--muted-ink)]">الوزن (كجم)</Label>
                  <Input
                    className="mt-1 tabular-nums"
                    dir="ltr"
                    inputMode="decimal"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label className="text-xs text-[var(--muted-ink)]">المعدل</Label>
                  <Input
                    className="mt-1 tabular-nums"
                    dir="ltr"
                    inputMode="decimal"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs text-[var(--muted-ink)]">وحدة المعدل</Label>
                  <Select value={rateUnit} onValueChange={(v) => setRateUnit(v as RateUnit)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ml/kg/hr">مل/كجم/ساعة</SelectItem>
                      <SelectItem value="ml/kg/day">مل/كجم/يوم</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs text-[var(--muted-ink)]">قطرة المحلول</Label>
                  <Select value={dropFactor} onValueChange={setDropFactor}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {DROP_FACTORS.map((d) => (
                        <SelectItem key={d.value} value={d.value}>
                          {d.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-xs text-[var(--muted-ink)]">عدد الساعات (اختياري)</Label>
                <Input
                  className="mt-1 tabular-nums"
                  dir="ltr"
                  inputMode="decimal"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  placeholder="24"
                />
              </div>

              <div className="rounded-lg border border-[var(--line)] divide-y divide-[var(--line)]">
                {[
                  ['الحجم في الساعة', fluid ? `${fmt(fluid.mlPerHour, 1)} مل/ساعة` : '—'],
                  ['الحجم في اليوم', fluid ? `${fmt(fluid.mlPerDay, 0)} مل/يوم` : '—'],
                  ['معدل التنقيط', fluid ? `${fmt(fluid.dropsPerMin, 0)} نقطة/دقيقة` : '—'],
                  [
                    fluid?.total != null ? `الحجم في ${fmt(fluid.h, 1)} ساعة` : 'الحجم لعدد ساعات',
                    fluid?.total != null ? `${fmt(fluid.total, 0)} مل` : '—',
                  ],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between px-3 py-2 text-sm">
                    <span className="text-[var(--muted-ink)]">{k}</span>
                    <span className="tabular-nums text-[var(--ink)]" dir="ltr">
                      {v}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <p className="text-[11px] text-[var(--muted-ink)] leading-relaxed">
                  الحاسبة بتحسب على الأرقام اللي بتكتبها، مش بتقترح معدل سوائل.
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="shrink-0"
                  onClick={() => {
                    setWeight('');
                    setRate('');
                    setHours('');
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  مسح
                </Button>
              </div>
            </CardContent>
          </Card>

        </div>
      </section>
    </div>
  );
}
