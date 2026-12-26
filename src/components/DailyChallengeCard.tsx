import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { loadDailyChallenge, playedToday, type DailyChallenge } from '@/lib/daily';

// تحدي النهاردة على الصفحة الرئيسية: بيظهر أول ما تفتح التطبيق لو لسه
// ما اتلعبش النهاردة، وبيفتح على الحالة نفسها اللي الإشعار بيوصلها.
// بعد ما يتلعب بيختفي لآخر اليوم، ولو النت مقطوع بيشتغل من آخر نسخة محفوظة.
export function DailyChallengeCard() {
  const [challenge, setChallenge] = useState<DailyChallenge | null>(null);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    let alive = true;
    if (playedToday()) {
      setHidden(true);
      return () => {
        alive = false;
      };
    }
    loadDailyChallenge().then((c) => {
      if (!alive) return;
      setChallenge(c);
      setHidden(!c);
    });
    return () => {
      alive = false;
    };
  }, []);

  if (hidden || !challenge) return null;

  return (
    <section className="bg-[var(--surface)] pt-6">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border border-[#49c48c]/40 bg-[var(--tint)]">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand)] text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold text-[var(--accent-ink)]">تحدي النهاردة</p>
                <h2 className="mt-0.5 line-clamp-2 text-base font-bold leading-snug text-[var(--ink)]">
                  {challenge.titleAr}
                </h2>
                <p className="mt-1 text-xs text-[var(--muted-ink)]">
                  {challenge.speciesAr} · اقرا الحالة وقول التشخيص، ولو مش عارف الصفحة تشرحلك.
                </p>
              </div>
            </div>
            <Link
              to={`/cards/?species=${encodeURIComponent(challenge.species)}&case=${encodeURIComponent(challenge.id)}`}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-sm font-medium text-white"
            >
              ابدأ تحدي النهاردة
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
