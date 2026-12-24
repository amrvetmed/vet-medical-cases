import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Loader2,
  RefreshCw,
  Stethoscope,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { newSeed, seededOrder } from '@/lib/shuffle';
import {
  BANK_SPECIES,
  clearSession,
  correctIndex,
  decodeExplanation,
  lessonHref,
  loadBank,
  loadSession,
  saveSession,
  type BankFile,
  type BankQuestion,
  type BankSystem,
  type BankSession,
} from '@/lib/questionBank';

// بنك الأسئلة: اختار النوع والجهاز، وجاوب. أي سؤال بيغلط فيه بيرجع تاني في
// نفس الجلسة لحد ما يجاوبه صح، والجلسة محفوظة على الجهاز فبتكمل بعد الـ reload.
export function QuestionBank() {
  const [species, setSpecies] = useState('');
  const [file, setFile] = useState<BankFile | null>(null);
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState<BankSession | null>(null);
  const [chosen, setChosen] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answerIndex, setAnswerIndex] = useState<number>(-1);
  // السؤال الحالي اتغلط فيه: بيتأجل رجوعه لحد ما «اللي بعده» تتضغط، عشان لو
  // الصفحة اتعملها reload قبل كده ميتكررش في الطابور مرتين.
  const [lastWrong, setLastWrong] = useState(false);

  // عند فتح الصفحة: لينك إشعار (?species=&system=&q=) بيبدأ النوع من اللينك
  // وبيلغي أي جلسة قديمة عشان يفتح على السؤال المطلوب، وغير كده بنكمّل جلسة
  // محفوظة لو فيه.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sp = params.get('species');
    if (sp && BANK_SPECIES.some((x) => x.slug === sp)) {
      clearSession();
      setSpecies(sp);
      return;
    }
    const saved = loadSession();
    if (saved) {
      setSpecies(saved.species);
      setSession(saved);
    }
  }, []);

  useEffect(() => {
    if (!species) return;
    let alive = true;
    setLoading(true);
    loadBank(species).then((f) => {
      if (!alive) return;
      setFile(f);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [species]);

  const systems: BankSystem[] = file?.systems ?? [];

  // لينك من الإشعار: /bank/?species=cattle&system=digestive&q=cbq5
  const deepStart = useRef(false);
  useEffect(() => {
    if (!file || deepStart.current) return;
    const params = new URLSearchParams(window.location.search);
    const sp = params.get('species');
    const sys = params.get('system');
    if (!sp || sp !== file.species || !sys) return;
    if (!file.systems.some((x) => x.key === sys)) return;
    deepStart.current = true;
    start(sys, params.get('q') ?? undefined);
  }, [file]);

  const questionsById = useMemo(() => {
    const map = new Map<string, BankQuestion>();
    for (const sys of systems) for (const q of sys.questions) map.set(q.id, q);
    return map;
  }, [systems]);

  const current = session ? questionsById.get(session.queue[session.index]) : undefined;

  useEffect(() => {
    setChosen(null);
    setChecked(false);
    setAnswerIndex(-1);
    if (!current) return;
    let alive = true;
    correctIndex(current).then((i) => {
      if (alive) setAnswerIndex(i);
    });
    return () => {
      alive = false;
    };
  }, [current?.id]);

  const start = (systemKey: string, focusId?: string) => {
    if (!file) return;
    const sys = file.systems.find((s) => s.key === systemKey);
    if (!sys) return;
    // لينك إشعار اليوم: السؤال المطلوب بيبدأ بيه، والباقي بعده.
    const ids = sys.questions.map((q) => q.id);
    const ordered = focusId && ids.includes(focusId)
      ? [focusId, ...ids.filter((x) => x !== focusId)]
      : ids;
    const s: BankSession = {
      species: file.species,
      seed: newSeed(),
      system: systemKey,
      queue: ordered,
      index: 0,
      wrong: [],
      correct: [],
      updated: Date.now(),
    };
    setSession(s);
    saveSession(s);
    setChosen(null);
    setChecked(false);
  };

  const check = async () => {
    if (!session || !current || chosen === null) return;
    const right = chosen === answerIndex;
    const next: BankSession = { ...session };
    if (right) {
      if (!next.correct.includes(current.id)) next.correct = [...next.correct, current.id];
      next.wrong = next.wrong.filter((id) => id !== current.id);
    } else {
      // السؤال بيرجع آخر الطابور في نفس الجلسة (الرجوع نفسه في next)
      if (!next.wrong.includes(current.id)) next.wrong = [...next.wrong, current.id];
    }
    next.updated = Date.now();
    setChecked(true);
    setLastWrong(!right);
    setSession(next);
    saveSession(next);
  };

  // التقدّم للسؤال اللي بعده بعد ما النتيجة تتقرا، مش قبلها.
  const next = () => {
    if (!session) return;
    const advanced: BankSession = { ...session, index: session.index + 1, updated: Date.now() };
    const id = session.queue[session.index];
    if (lastWrong && id && !advanced.queue.slice(advanced.index + 1).includes(id)) {
      advanced.queue = [...advanced.queue, id];
    }
    setChecked(false);
    setChosen(null);
    setLastWrong(false);
    setSession(advanced);
    saveSession(advanced);
  };

  const restart = () => {
    if (!file || !session) return;
    clearSession();
    start(session.system);
  };

  const finished = session ? session.index >= session.queue.length : false;
  const total = session ? new Set(session.queue).size : 0;

  // ---------- الاختيار ----------
  if (!session) {
    return (
      <div className="min-h-screen pt-20 pb-24">
        <section className="bg-[var(--brand)] text-white py-8">
          <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
            <h1 className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-2">
              <Stethoscope className="w-6 h-6" />
              بنك الأسئلة
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              اختار النوع والجهاز، وجاوب. أي سؤال تغلط فيه بيرجع تاني لحد ما تجاوبه صح.
            </p>
          </div>
        </section>

        <section className="py-6">
          <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6 space-y-4">
            <Card className="border border-[var(--line)]">
              <CardContent className="p-4">
                <h2 className="text-sm font-bold text-[var(--ink)] mb-3">النوع</h2>
                <div className="grid grid-cols-2 gap-2">
                  {BANK_SPECIES.map((s) => (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => setSpecies(s.slug)}
                      aria-pressed={species === s.slug}
                      className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                        species === s.slug
                          ? 'border-[#49c48c] bg-[var(--tint)] text-[var(--accent-ink)]'
                          : 'border-[var(--line)] text-[var(--muted-ink)]'
                      }`}
                    >
                      {s.ar}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {species && (
              <Card className="border border-[var(--line)]">
                <CardContent className="p-4">
                  <h2 className="text-sm font-bold text-[var(--ink)] mb-3">الجهاز</h2>
                  {loading && (
                    <p className="flex items-center gap-2 text-sm text-[var(--muted-ink)] py-3">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      بجيب الأسئلة…
                    </p>
                  )}
                  {!loading && systems.length === 0 && (
                    <p className="text-sm text-[var(--muted-ink)] py-3">
                      مفيش أسئلة للنوع ده لسه.
                    </p>
                  )}
                  <div className="grid grid-cols-2 gap-2">
                    {systems.map((sys) => (
                      <button
                        key={sys.key}
                        type="button"
                        onClick={() => start(sys.key)}
                        className="rounded-lg border border-[var(--line)] px-3 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[#49c48c] transition-colors text-start"
                      >
                        <span className="block">{sys.ar}</span>
                        <span className="block text-[11px] text-[var(--muted-ink)] mt-0.5">
                          {sys.questions.length} سؤال
                        </span>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <p className="text-[11px] text-[var(--muted-ink)] leading-relaxed">
              الأسئلة من امتحانات الكورسات اللي على الموقع، وكل سؤال مكتوب جنبه الدرس اللي جه منه.
            </p>
          </div>
        </section>
      </div>
    );
  }

  // ---------- خلص ----------
  if (finished) {
    return (
      <div className="min-h-screen pt-20 pb-24">
        <section className="py-8">
          <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
            <Card className="border border-[var(--line)]">
              <CardContent className="p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 mx-auto text-[#49c48c]" />
                <h1 className="text-xl font-bold text-[var(--ink)]">خلصت المجموعة</h1>
                <p className="text-sm text-[var(--muted-ink)] leading-relaxed">
                  {session.wrong.length > 0
                    ? `جاوبت ${total - session.wrong.length} من ${total} صح، وفاضل ${session.wrong.length} لسه بيرجع.`
                    : `جاوبت ${total} سؤال صح، ومفيش سؤال فاضل.`}
                </p>
                <div className="flex items-center justify-center gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={restart} className="border-[var(--line)] text-[var(--ink)]">
                    <RefreshCw className="w-4 h-4" />
                    ابدأ من الأول
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      clearSession();
                      setSession(null);
                    }}
                    className="border-[var(--line)] text-[var(--ink)]"
                  >
                    <ArrowRight className="w-4 h-4" />
                    اختار حاجة تانية
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  // ---------- سؤال ----------
  // الجلسة المحفوظة بترجع قبل ما ملف الأسئلة يوصل: بنستنى بدل ما نعرض سؤال فاضي.
  if (!current) {
    return (
      <div className="min-h-screen pt-20 pb-24 flex items-center justify-center">
        <p className="flex items-center gap-2 text-sm text-[var(--muted-ink)]">
          <Loader2 className="w-4 h-4 animate-spin" />
          بجيب الأسئلة…
        </p>
      </div>
    );
  }

  const systemAr = systems.find((s) => s.key === session.system)?.ar ?? session.system;
  // ترتيب عرض الاختيارات: القيمة هي رقم الاختيار في البيانات، والتصحيح
  // بيفضل على الرقم الأصلي.
  const order = seededOrder(session.seed || session.species, current.id, current.options.length);
  const right = checked && chosen === answerIndex;
  const explanation = current ? decodeExplanation(current.explanationB64) : '';

  return (
    <div className="min-h-screen pt-20 pb-24">
      <section className="py-6">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6 space-y-4">
          <div className="flex items-center justify-between text-xs text-[var(--muted-ink)]">
            <button
              type="button"
              onClick={() => {
                clearSession();
                setSession(null);
              }}
              className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
            >
              <ChevronLeft className="w-4 h-4" />
              {file?.speciesAr ?? ''} · {systemAr}
            </button>
            <span className="tabular-nums">
              سؤال {session.index + 1} من {session.queue.length}
              {session.wrong.length > 0 ? ` · ${session.wrong.length} هيرجع` : ''}
            </span>
          </div>

          <Card className="border border-[var(--line)]">
            <CardContent className="p-5 space-y-4">
              <p className="text-base font-semibold text-[var(--ink)] leading-relaxed" dir="ltr">
                {current?.prompt}
              </p>

              <div className="space-y-2">
                {order.map((i) => {
                  const opt = current.options[i];
                  const isChosen = chosen === i;
                  const isAnswer = checked && i === answerIndex;
                  const isWrongPick = checked && isChosen && i !== answerIndex;
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={checked}
                      onClick={() => setChosen(i)}
                      className={`w-full text-start rounded-lg border px-3 py-2.5 text-sm leading-relaxed transition-colors ${
                        isAnswer
                          ? 'border-[#49c48c] bg-[var(--tint)] text-[var(--ink)]'
                          : isWrongPick
                            ? 'border-red-500 bg-red-50 text-red-900 dark:bg-red-950/30 dark:text-red-200'
                            : isChosen
                              ? 'border-[#49c48c] text-[var(--ink)]'
                              : 'border-[var(--line)] text-[var(--ink)]'
                      }`}
                    >
                      <span dir="ltr" className="block">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {checked && (
                <div className="space-y-2">
                  <p className={`flex items-center gap-2 text-sm font-semibold ${right ? 'text-[#2f7d5b] dark:text-[#49c48c]' : 'text-red-600 dark:text-red-400'}`}>
                    {right ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    {right ? 'صح' : 'غلط، والسؤال هيرجع تاني في المجموعة'}
                  </p>
                  {explanation && (
                    <p className="text-xs text-[var(--ink)] leading-relaxed" dir="ltr">
                      {explanation}
                    </p>
                  )}
                  {current && (
                    <Link
                      to={lessonHref(current)}
                      className="inline-flex items-center gap-1.5 text-xs text-[#2f7d5b] dark:text-[#49c48c] hover:underline"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      الدرس: {current.lessonTitleAr}
                    </Link>
                  )}
                </div>
              )}

              <div className="flex items-center gap-2">
                {!checked ? (
                  <Button
                    type="button"
                    onClick={() => void check()}
                    disabled={chosen === null || answerIndex < 0}
                    className="w-full bg-[#06474a] text-white hover:bg-[#0a5b5f] disabled:opacity-50"
                  >
                    تحقق
                  </Button>
                ) : (
                  <Button type="button" onClick={next} className="w-full bg-[#06474a] text-white hover:bg-[#0a5b5f]">
                    اللي بعده
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
