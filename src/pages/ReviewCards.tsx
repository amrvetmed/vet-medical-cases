import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Layers,
  Loader2,
  RotateCcw,
  Stethoscope,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { loadDailyChallenge, markPlayedToday, playedToday } from '@/lib/daily';
import { newSeed, seededOrder } from '@/lib/shuffle';

// تحدي الحالة: الحالة الأول من غير تشخيص، بعدها سؤال «التشخيص إيه؟» ومعاه
// «مش عارف» كاختيار عادي، وبعد الإجابة بيظهر التشخيص الصح والاستدلال خطوة
// خطوة من أقسام الحالة نفسها، وبعده أسئلة على نفس الحالة.
//
// مفيش نتيجة ولا قفل: اللي بيقرأ يقدر يرجع للحالة في أي وقت. الكروت
// بتتحفظ على الجهاز بعد أول فتح، والمكان اللي وقف عنده بيتحفظ لكل نوع.

const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

interface ChallengeQuestion {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

interface ChallengeStep {
  key: string;
  title: string;
  lines: string[];
}

interface Challenge {
  id: string;
  species: string;
  titleAr: string;
  titleEn?: string;
  animalAr?: string;
  history: string[];
  signs: string[];
  diagnosis: string;
  options: string[];
  steps: ChallengeStep[];
  questions: ChallengeQuestion[];
  source?: { title?: string; journal?: string; year?: string; url?: string };
  caseHref: string;
}

interface ChallengeFile {
  species: string;
  speciesAr: string;
  challenges: Challenge[];
}

const SPECIES: { slug: string; ar: string }[] = [
  { slug: 'cattle', ar: 'الأبقار والجاموس' },
  { slug: 'horses', ar: 'الخيول' },
  { slug: 'donkeys', ar: 'الحمير' },
  { slug: 'sheep-goats', ar: 'الأغنام والماعز' },
  { slug: 'camels', ar: 'الجمال' },
  { slug: 'pets', ar: 'الكلاب والقطط' },
  { slug: 'poultry', ar: 'الدواجن' },
  { slug: 'rabbits', ar: 'الأرانب' },
  { slug: 'wildlife', ar: 'الحياة البرية' },
];

const POSITION_KEY = 'vetmed-challenge-position-v1';

function readPositions(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(POSITION_KEY) || '{}');
  } catch {
    return {};
  }
}

function savePosition(species: string, index: number) {
  try {
    const all = readPositions();
    all[species] = index;
    localStorage.setItem(POSITION_KEY, JSON.stringify(all));
  } catch {
    /* التخزين مش متاح: التحدي بيكمل من غير حفظ المكان */
  }
}

type Stage = 'case' | 'reveal' | 'questions';

export function ReviewCards() {
  const [species, setSpecies] = useState('');
  const [file, setFile] = useState<ChallengeFile | null>(null);
  const [loading, setLoading] = useState(false);
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState<Stage>('case');
  const [picked, setPicked] = useState<number | null>(null);
  const [revealStep, setRevealStep] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [questionPick, setQuestionPick] = useState<number | null>(null);
  const [seed, setSeed] = useState(() => newSeed());

  // لينك الإشعار: /cards/?species=sheep-goats&case=23 بيفتح على الحالة دي.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sp = params.get('species');
    if (sp && SPECIES.some((x) => x.slug === sp)) setSpecies(sp);
  }, []);

  useEffect(() => {
    if (!species) return;
    let alive = true;
    setLoading(true);
    fetch(`${BASE}data/challenges/${species}.json`, { cache: 'no-store' })
      .then((res) => (res.ok ? (res.json() as Promise<ChallengeFile>) : null))
      .then((data) => {
        if (!alive) return;
        setFile(data);
        const wanted = new URLSearchParams(window.location.search).get('case');
        const found = wanted ? (data?.challenges ?? []).findIndex((c) => c.id === wanted) : -1;
        const saved = readPositions()[species] ?? 0;
        const max = Math.max(0, (data?.challenges.length ?? 1) - 1);
        setIndex(found >= 0 ? found : Math.min(saved, max));
        setStage('case');
        setPicked(null);
        setRevealStep(0);
        setQuestionIndex(0);
        setQuestionPick(null);
        setSeed(newSeed());
        setLoading(false);
      })
      .catch(() => {
        if (alive) {
          setFile(null);
          setLoading(false);
        }
      });
    return () => {
      alive = false;
    };
  }, [species]);

  const challenges = useMemo(() => file?.challenges ?? [], [file]);
  const challenge = challenges[index];

  const optionOrder = useMemo(
    () => (challenge ? seededOrder(seed, `${challenge.id}-dx`, challenge.options.length) : []),
    [challenge, seed]
  );
  const questionOrder = useMemo(
    () =>
      challenge
        ? seededOrder(seed, `${challenge.id}-q${questionIndex}`, challenge.questions[questionIndex]?.options.length ?? 0)
        : [],
    [challenge, seed, questionIndex]
  );

  const restartChallenge = (delta: number) => {
    const next = Math.min(challenges.length - 1, Math.max(0, index + delta));
    setIndex(next);
    savePosition(species, next);
    setStage('case');
    setPicked(null);
    setRevealStep(0);
    setQuestionIndex(0);
    setQuestionPick(null);
    setSeed(newSeed());
  };

  // ---------- اختيار النوع ----------
  if (!species) {
    return (
      <div className="min-h-screen pt-20 pb-24">
        <section className="bg-[var(--brand)] text-white py-8">
          <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
            <h1 className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-2">
              <Layers className="w-6 h-6" />
              تحدي الحالة
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              حالة من غير تشخيص، وانت تقول التشخيص إيه. لو مش عارف، الصفحة بتقولك وتشرحلك من الأعراض
              خطوة خطوة، وبعدها أسئلة على الحالة.
            </p>
          </div>
        </section>
        <section className="py-6">
          <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
            <Card className="border border-[var(--line)]">
              <CardContent className="p-4">
                <h2 className="text-sm font-bold text-[var(--ink)] mb-3">النوع</h2>
                <div className="grid grid-cols-2 gap-2">
                  {SPECIES.map((s) => (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => setSpecies(s.slug)}
                      className="rounded-lg border border-[var(--line)] px-3 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[#49c48c] transition-colors"
                    >
                      {s.ar}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
            <p className="mt-3 text-[11px] text-[var(--muted-ink)] leading-relaxed">
              الحالة من الحالات المنشورة على الموقع بمصدرها، والشرح والأسئلة من نصها. أول ما تفتح نوع
              مرة، تحدياته بتشتغل من غير نت، وترجع لنفس الحالة اللي وقفت عندها.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-20 pb-24 flex items-center justify-center">
        <p className="flex items-center gap-2 text-sm text-[var(--muted-ink)]">
          <Loader2 className="w-4 h-4 animate-spin" />
          بجيب الحالات…
        </p>
      </div>
    );
  }

  if (!challenge) {
    return (
      <div className="min-h-screen pt-20 pb-24">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <Card className="border border-[var(--line)]">
            <CardContent className="p-6 text-center space-y-3">
              <p className="text-sm text-[var(--muted-ink)]">مفيش تحديات للنوع ده لسه.</p>
              <Button type="button" variant="outline" onClick={() => setSpecies('')} className="border-[var(--line)]">
                اختار نوع تاني
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }


  // الإجابة على تحدي النهاردة (بما فيها «مش عارف») بتعلّم اليوم كإنه اتلعب،
  // فإشعار الصبح ما يجيش تاني والكارت يختفي من الرئيسية.
  const markPlayedIfToday = () => {
    if (!file || !challenge) return;
    if (playedToday()) return;
    loadDailyChallenge().then((daily) => {
      if (!daily) return;
      if (daily.species === file.species && String(daily.id) === String(challenge.id)) {
        markPlayedToday();
      }
    });
  };

  const dxCorrect = picked !== null && challenge.options[picked] === challenge.diagnosis;
  const question = challenge.questions[questionIndex];
  const qCorrect = questionPick !== null && question && questionPick === question.answer;

  return (
    <div className="min-h-screen pt-20 pb-24">
      <section className="py-6">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6 space-y-4">
          <div className="flex items-center justify-between text-xs text-[var(--muted-ink)]">
            <button
              type="button"
              onClick={() => {
                setSpecies('');
                setFile(null);
              }}
              className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
            >
              <ChevronLeft className="w-4 h-4" />
              {file?.speciesAr ?? ''}
            </button>
            <span className="tabular-nums">
              حالة {index + 1} من {challenges.length}
            </span>
          </div>

          {/* الحالة نفسها: ظاهرة في كل المراحل */}
          <Card className="border border-[var(--line)]">
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center gap-2 text-[11px] text-[var(--muted-ink)]">
                <Stethoscope className="w-3.5 h-3.5" />
                {challenge.animalAr}
              </div>
              {/* عنوان الحالة كتير بيبقى فيه التشخيص نفسه، فبيظهر بعد الإجابة بس. */}
              {stage !== 'case' && (
                <h1 className="text-lg font-bold text-[var(--ink)] leading-snug">{challenge.titleAr}</h1>
              )}

              <div>
                <p className="text-[11px] font-semibold text-[#2f7d5b] dark:text-[#49c48c] mb-1">التاريخ المرضي</p>
                <ul className="space-y-1 text-sm text-[var(--ink)] leading-relaxed" dir="ltr">
                  {challenge.history.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[11px] font-semibold text-[#2f7d5b] dark:text-[#49c48c] mb-1">الأعراض</p>
                <ul className="space-y-1 text-sm text-[var(--ink)] leading-relaxed" dir="ltr">
                  {challenge.signs.map((line, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#49c48c] mt-2 shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* السؤال الأول: التشخيص */}
          {stage === 'case' && (
            <Card className="border border-[var(--line)]">
              <CardContent className="p-5 space-y-3">
                <h2 className="text-sm font-bold text-[var(--ink)]">التشخيص إيه؟</h2>
                <div className="space-y-2">
                  {optionOrder.map((oi) => (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => {
                        setPicked(oi);
                        setStage('reveal');
                        setRevealStep(0);
                        markPlayedIfToday();
                      }}
                      className="w-full text-start rounded-lg border border-[var(--line)] px-3 py-2.5 text-sm text-[var(--ink)] hover:border-[#49c48c] transition-colors"
                    >
                      {challenge.options[oi]}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setPicked(null);
                      setStage('reveal');
                      setRevealStep(0);
                      markPlayedIfToday();
                    }}
                    className="w-full text-start rounded-lg border border-dashed border-[var(--line-strong)] px-3 py-2.5 text-sm text-[var(--muted-ink)] hover:border-[#49c48c] transition-colors"
                  >
                    مش عارف — وريني التشخيص والشرح
                  </button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* الكشف: التشخيص الصح ثم الاستدلال خطوة خطوة */}
          {stage === 'reveal' && (
            <div className="space-y-3">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-5 space-y-2">
                  <p className="text-[11px] text-[var(--muted-ink)]">التشخيص</p>
                  <p className="text-base font-bold text-[var(--ink)] leading-snug">{challenge.diagnosis}</p>
                  {picked !== null && (
                    <p
                      className={`flex items-center gap-1.5 text-xs ${
                        dxCorrect ? 'text-[#2f7d5b] dark:text-[#49c48c]' : 'text-[var(--muted-ink)]'
                      }`}
                    >
                      {dxCorrect ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {dxCorrect ? 'إجابتك صح' : `إجابتك كانت: ${challenge.options[picked]}`}
                    </p>
                  )}
                  {picked === null && (
                    <p className="text-xs text-[var(--muted-ink)]">عادي، دي حاجة بتتعلم بالتكرار.</p>
                  )}
                </CardContent>
              </Card>

              {challenge.steps.slice(0, revealStep + 1).map((step) => (
                <Card key={step.key} className="border border-[var(--line)]">
                  <CardContent className="p-5 space-y-2">
                    <p className="text-[11px] font-semibold text-[#2f7d5b] dark:text-[#49c48c]">{step.title}</p>
                    <ul className="space-y-1 text-sm text-[var(--ink)] leading-relaxed" dir="ltr">
                      {step.lines.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}

              <div className="flex flex-wrap items-center gap-2">
                {revealStep < challenge.steps.length - 1 ? (
                  <Button
                    type="button"
                    onClick={() => setRevealStep((s) => s + 1)}
                    className="bg-[#06474a] text-white hover:bg-[#0a5b5f]"
                  >
                    الخطوة اللي بعدها
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={() => setStage('questions')}
                    className="bg-[#06474a] text-white hover:bg-[#0a5b5f]"
                  >
                    أسئلة على الحالة
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                )}
                <button
                  type="button"
                  onClick={() => setStage('case')}
                  className="inline-flex items-center gap-1 text-xs text-[var(--muted-ink)] hover:text-[var(--ink)]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  رجّعني للحالة
                </button>
              </div>
            </div>
          )}

          {/* أسئلة على نفس الحالة */}
          {stage === 'questions' && question && (
            <Card className="border border-[var(--line)]">
              <CardContent className="p-5 space-y-3">
                <div className="flex items-center justify-between text-[11px] text-[var(--muted-ink)]">
                  <span>
                    سؤال {questionIndex + 1} من {challenge.questions.length}
                  </span>
                  <button type="button" onClick={() => setStage('case')} className="hover:text-[var(--ink)]">
                    اقرا الحالة تاني
                  </button>
                </div>
                <p className="text-base font-semibold text-[var(--ink)] leading-relaxed" dir="ltr">
                  {question.prompt}
                </p>
                <div className="space-y-2">
                  {questionOrder.map((oi) => {
                    const isAnswer = questionPick !== null && oi === question.answer;
                    const isWrongPick = questionPick !== null && questionPick === oi && oi !== question.answer;
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={questionPick !== null}
                        onClick={() => setQuestionPick(oi)}
                        className={`w-full text-start rounded-lg border px-3 py-2.5 text-sm leading-relaxed transition-colors ${
                          isAnswer
                            ? 'border-[#49c48c] bg-[var(--tint)] text-[var(--ink)]'
                            : isWrongPick
                              ? 'border-red-500 bg-red-50 text-red-900 dark:bg-red-950/30 dark:text-red-200'
                              : 'border-[var(--line)] text-[var(--ink)]'
                        }`}
                      >
                        <span dir="ltr" className="block">
                          {question.options[oi]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {questionPick !== null && (
                  <div className="space-y-1">
                    <p
                      className={`flex items-center gap-1.5 text-xs font-semibold ${
                        qCorrect ? 'text-[#2f7d5b] dark:text-[#49c48c]' : 'text-[var(--muted-ink)]'
                      }`}
                    >
                      {qCorrect ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {qCorrect ? 'صح' : 'الإجابة الصح مظللة'}
                    </p>
                    <p className="text-xs text-[var(--ink)] leading-relaxed" dir="ltr">
                      {question.explanation}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  {questionPick !== null && questionIndex < challenge.questions.length - 1 && (
                    <Button
                      type="button"
                      onClick={() => {
                        setQuestionIndex((i) => i + 1);
                        setQuestionPick(null);
                      }}
                      className="bg-[#06474a] text-white hover:bg-[#0a5b5f]"
                    >
                      السؤال اللي بعده
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                  )}
                  {questionPick !== null && questionIndex >= challenge.questions.length - 1 && (
                    <>
                      {index < challenges.length - 1 && (
                        <Button
                          type="button"
                          onClick={() => restartChallenge(1)}
                          className="bg-[#06474a] text-white hover:bg-[#0a5b5f]"
                        >
                          الحالة اللي بعدها
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => restartChallenge(0)}
                        className="border-[var(--line)] text-[var(--ink)]"
                      >
                        <RotateCcw className="w-4 h-4" />
                        من الأول
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--muted-ink)]">
            <Link to={challenge.caseHref} className="inline-flex items-center gap-1.5 hover:underline">
              <BookOpen className="w-3.5 h-3.5" />
              الحالة كاملة على الموقع
            </Link>
            {/* عنوان المصدر كمان بيكشف التشخيص، فبيبان بعد الإجابة. */}
            {stage !== 'case' && challenge.source?.journal && (
              <span dir="ltr">
                {challenge.source.title ? `${challenge.source.title} · ` : ''}
                {[challenge.source.journal, challenge.source.year].filter(Boolean).join(', ')}
              </span>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
